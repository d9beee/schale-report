// Luật stylelint riêng của Schale Report (lint1/lint1b, 25/12/2026).
// Core declaration-property-value-disallowed-list không có ignore theo
// selector, nên hai luật dưới đây thay nó. Allowlist neo chặt từng
// selector trong selector list (lọc độc lập lint1 bắt bản regex lỏng
// lọt selector ghép): mỗi selector phải tự khớp mẫu cho phép, một
// selector lạ trong list là cả khai báo đỏ.
import stylelint from 'stylelint';

const { createPlugin, utils } = stylelint;

/* ---------- parse selector (dùng chung với tools/check-rules.mjs) ---------- */

// Tách selector list ở dấu phẩy cấp cao nhất (ngoài (), [], chuỗi).
export function splitSelectorList(sel) {
  const parts = [];
  let depth = 0, bracket = 0, quote = null, cur = '';
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (quote) {
      cur += c;
      if (c === '\\') cur += sel[++i] ?? '';
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") { quote = c; cur += c; continue; }
    if (c === '\\') { cur += c + (sel[++i] ?? ''); continue; }
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === '[') bracket++;
    else if (c === ']') bracket--;
    if (c === ',' && depth === 0 && bracket === 0) { parts.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

// Tách một complex selector thành compounds + combinators cấp cao nhất.
export function parseComplex(sel) {
  const compounds = [], combinators = [];
  let depth = 0, bracket = 0, quote = null, cur = '', pendingDesc = false;
  const flush = () => { if (cur.trim()) { compounds.push(cur.trim()); cur = ''; } };
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (quote) {
      cur += c;
      if (c === '\\') cur += sel[++i] ?? '';
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") { quote = c; cur += c; continue; }
    if (c === '\\') { cur += c + (sel[++i] ?? ''); continue; }
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === '[') bracket++;
    else if (c === ']') bracket--;
    if (depth === 0 && bracket === 0 && (c === '>' || c === '+' || c === '~')) {
      flush(); combinators.push(c); pendingDesc = false; continue;
    }
    if (depth === 0 && bracket === 0 && /\s/.test(c)) {
      if (cur.trim()) pendingDesc = true;
      continue;
    }
    if (pendingDesc) { flush(); combinators.push(' '); pendingDesc = false; }
    cur += c;
  }
  flush();
  return { compounds, combinators };
}

// Chuẩn hoá để so khớp chính xác: gộp khoảng trắng, bỏ khoảng trắng
// quanh combinator/phẩy/dấu =, giữ nguyên chữ hoa thường của class/id.
export function normalizeSelector(sel) {
  const { compounds, combinators } = parseComplex(sel.trim());
  const normCompound = (s) => s
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ',')
    .replace(/\(\s+/g, '(').replace(/\s+\)/g, ')')
    .replace(/\[\s+/g, '[').replace(/\s+\]/g, ']')
    .replace(/\s*([~|^$*]?=)\s*/g, '$1')
    .trim();
  let out = normCompound(compounds[0] ?? '');
  combinators.forEach((comb, i) => {
    out += (comb === ' ' ? ' ' : comb) + normCompound(compounds[i + 1] ?? '');
  });
  return out;
}

// Giải mã escape CSS trong giá trị để 'pol\79gon(' không lọt.
export function unescapeCss(value) {
  return value.replace(/\\([0-9a-fA-F]{1,6})\s?/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/\\(.)/g, '$1');
}

/* ---------- luật align (DESIGN §6) ---------- */

const START_TOKENS = new Set(['start', 'flex-start', 'self-start']);

// Giá trị có đặt trục dọc về start không (kể cả safe/unsafe, hoa thường).
// place-*: thành phần đầu là align, thành phần hai là justify (ngang,
// không cấm); một thành phần thì áp cho cả hai trục.
function alignValueIsStart(prop, rawValue) {
  const tokens = unescapeCss(rawValue).toLowerCase().replace(/!important\s*$/, '')
    .trim().split(/\s+/).filter((t) => t !== 'safe' && t !== 'unsafe');
  if (!tokens.length) return false;
  return START_TOKENS.has(tokens[0]);
}

const alignRuleName = 'schale/align-items-start';
const alignRule = (primary, secondary = {}) => (root, result) => {
  const valid = utils.validateOptions(result, alignRuleName, {
    actual: primary, possible: [true],
  }, {
    actual: secondary,
    possible: {
      allowSelectors: [(v) => typeof v === 'string'],
      allowSelfSelectors: [(v) => typeof v === 'string'],
    },
    optional: true,
  });
  if (!valid) return;
  const allowItems = new Set((secondary.allowSelectors ?? []).map(normalizeSelector));
  const allowSelf = new Set((secondary.allowSelfSelectors ?? []).map(normalizeSelector));
  root.walkDecls((decl) => {
    const prop = decl.prop.toLowerCase();
    if (!['align-items', 'align-self', 'place-items', 'place-self'].includes(prop)) return;
    if (!alignValueIsStart(prop, decl.value)) return;
    const allow = (prop === 'align-self' || prop === 'place-self') ? allowSelf : allowItems;
    const sels = splitSelectorList(decl.parent?.selector ?? '');
    if (sels.length && sels.every((s) => allow.has(normalizeSelector(s)))) return;
    utils.report({
      message: `DESIGN §6 cấm ${prop}:start/flex-start ở hàng khung cạnh nhau (lệch cao); chỗ hợp lệ ngoài hàng thẻ phải thêm selector chính xác vào allowSelectors/allowSelfSelectors trong .stylelintrc.json kèm lý do ở _TEAM_NOTES.md.`,
      node: decl, result, ruleName: alignRuleName,
    });
  });
};
alignRule.ruleName = alignRuleName;
alignRule.messages = utils.ruleMessages(alignRuleName, { rejected: 'align start ngoài allowlist' });
alignRule.meta = { url: 'https://github.com/d9beee/schale-report/blob/main/_TEAM_NOTES.md' };

/* ---------- luật clip-path polygon (DESIGN §3, ngoại lệ tab uifix3) ---------- */

const BUTTON_PSEUDOS = new Set([
  'first-of-type', 'last-of-type', 'only-of-type', 'first-child', 'last-child',
  'nth-child', 'nth-of-type', 'nth-last-child', 'nth-last-of-type',
  'hover', 'active', 'focus', 'focus-visible',
]);

// Compound cuối phải là button trần + class/pseudo vị trí (+ ::before/::after).
// Không id, không attribute, không universal, không :is/:not/:where/:has.
function isTabButtonCompound(compound) {
  let rest = compound;
  const tag = rest.match(/^button(?![\w-])/i);
  if (!tag) return false;
  rest = rest.slice(tag[0].length);
  while (rest.length) {
    let m;
    if ((m = rest.match(/^\.[\w-]+/))) { rest = rest.slice(m[0].length); continue; }
    if ((m = rest.match(/^::(before|after)(?![\w-])/i))) {
      return rest.slice(m[0].length) === '';
    }
    if ((m = rest.match(/^:([a-z-]+)(\([^()]*\))?/i))) {
      if (!BUTTON_PSEUDOS.has(m[1].toLowerCase())) return false;
      rest = rest.slice(m[0].length); continue;
    }
    return false;
  }
  return true;
}

// Chuỗi compound trước >button có phải họ tab (kèm scope cho phép) không.
function isTabChain(compounds, combinators, families, scopes) {
  // Bỏ tiền tố scope/theme cho phép (tối đa 2 compound, nối descendant).
  let start = 0;
  while (start < compounds.length - 1
    && scopes.has(normalizeSelector(compounds[start]))
    && combinators[start] === ' ') start++;
  const chain = compounds.slice(start);
  const chainComb = combinators.slice(start);
  if (chain.length === 1) {
    const only = chain[0];
    // :is(...) trần: mọi nhánh phải là họ tab khai sẵn.
    const isMatch = only.match(/^:is\((.*)\)$/is);
    if (isMatch) {
      const args = splitSelectorList(isMatch[1]);
      return args.length > 0 && args.every((a) => families.has(normalizeSelector(a)));
    }
    return families.has(normalizeSelector(only));
  }
  // Chuỗi descendant phải khớp nguyên một họ tab nhiều compound
  // (vd .gtabs .seg, #s-new .nw-tabs, #apop .bxseg).
  if (chainComb.some((c) => c !== ' ')) return false;
  return families.has(normalizeSelector(chain.join(' ')));
}

function isAllowedPolygonSelector(sel, families, scopes, extra) {
  if (extra.has(normalizeSelector(sel))) return true;
  const { compounds, combinators } = parseComplex(sel);
  if (compounds.length < 2) return false;
  const last = compounds[compounds.length - 1];
  if (!isTabButtonCompound(last)) return false;
  const combBeforeLast = combinators[combinators.length - 1];
  if (combBeforeLast === '>') {
    return isTabChain(compounds.slice(0, -1), combinators.slice(0, -1), families, scopes);
  }
  if (combBeforeLast === '+') {
    // Mẫu button+button(::before): compound trước là button, trước nữa > họ tab.
    if (compounds.length < 3) return false;
    if (!isTabButtonCompound(compounds[compounds.length - 2])) return false;
    if (combinators[combinators.length - 2] !== '>') return false;
    return isTabChain(compounds.slice(0, -2), combinators.slice(0, -2), families, scopes);
  }
  return false;
}

const polyRuleName = 'schale/clip-path-polygon';
const polyRule = (primary, secondary = {}) => (root, result) => {
  const valid = utils.validateOptions(result, polyRuleName, {
    actual: primary, possible: [true],
  }, {
    actual: secondary,
    possible: {
      allowTabFamilies: [(v) => typeof v === 'string'],
      allowScopes: [(v) => typeof v === 'string'],
      allowExtraSelectors: [(v) => typeof v === 'string'],
    },
    optional: true,
  });
  if (!valid) return;
  const families = new Set((secondary.allowTabFamilies ?? []).map(normalizeSelector));
  const scopes = new Set((secondary.allowScopes ?? []).map(normalizeSelector));
  const extra = new Set((secondary.allowExtraSelectors ?? []).map(normalizeSelector));
  root.walkDecls((decl) => {
    if (decl.prop.toLowerCase() !== 'clip-path') return;
    if (!/polygon\s*\(/i.test(unescapeCss(decl.value))) return;
    const sels = splitSelectorList(decl.parent?.selector ?? '');
    if (sels.length && sels.every((s) => isAllowedPolygonSelector(s, families, scopes, extra))) return;
    utils.report({
      message: 'DESIGN §3 cấm clip-path:polygon; chỉ họ tab vách nghiêng -12° Sensei duyệt 23/12 (uifix3) dạng <họ tab>>button mới được, khai ở allowTabFamilies/allowScopes trong .stylelintrc.json.',
      node: decl, result, ruleName: polyRuleName,
    });
  });
};
polyRule.ruleName = polyRuleName;
polyRule.messages = utils.ruleMessages(polyRuleName, { rejected: 'polygon ngoài họ tab' });
polyRule.meta = { url: 'https://github.com/d9beee/schale-report/blob/main/_TEAM_NOTES.md' };

export default [
  createPlugin(alignRuleName, alignRule),
  createPlugin(polyRuleName, polyRule),
];
