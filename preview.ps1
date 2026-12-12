# Local preview server for Schale Report (local only: *.ps1 is in .gitignore).
# Run ONCE and leave it open, it follows Dia across chats by itself:
#   - files Dia edited come from the NEWEST chat folder ...\AgentServer\contexts\<chat>\work\artifacts\schale-report
#     (re-checked every 3 s, so a new chat is picked up without restarting)
#   - big files Dia only patches (_patch\<repo path>.patch: ### APPEND / ### REPLACE + ### WITH / ### CUT + ### WITH) are served = repo file + patch
#   - everything else (images, BGM, Spine...) comes from the local repo
# No sync / push needed to preview. Stop with Ctrl+C.
param(
  [int]$Port = 8765,
  [string]$Overlay = '',   # pin one chat folder instead of following the newest
  [string]$Repo = 'C:\Users\D9BEE\Documents\GitHub\schale-report'
)

$contexts = Join-Path $env:LOCALAPPDATA 'Packages\TheBrowserCompany.Dia_ttt1ap7aakyb4\LocalCache\Local\Dia\User Data\Profile 2\AgentServer\contexts'
if (-not (Test-Path $Repo)) { Write-Host "Repo not found: $Repo" -ForegroundColor Red; exit 1 }
$rpRoot = [IO.Path]::GetFullPath($Repo).TrimEnd('\') + '\'
$skip = @('sync_out.ps1', 'serve.ps1', 'preview.ps1', '_persist-test.txt')
$utf8 = New-Object Text.UTF8Encoding($false)

# ---- patch: same code as in sync_out.ps1. Returns the patched text; already-applied steps are skipped (safe to run twice)
function Apply-Patch([string]$t, [string]$patchFile) {
  $nl = if ($t.Contains("`r`n")) { "`r`n" } else { "`n" }
  $p = [IO.File]::ReadAllText($patchFile, $utf8) -replace "`r`n", "`n"
  $find = $null; $cut = $null
  foreach ($b in [regex]::Split($p, '(?m)^### ')) {
    if ($b.Trim() -eq '') { continue }
    $k = $b.IndexOf("`n")
    if ($k -lt 0) { $head = $b.Trim(); $body = '' } else { $head = $b.Substring(0, $k).Trim(); $body = $b.Substring($k + 1) }
    $body = $body.TrimEnd("`n").Replace("`n", $nl)
    switch ($head) {
      'APPEND' {
        if ($body.Trim() -ne '' -and -not $t.Contains($body.Trim())) {
          if ($t.Length -gt 0 -and -not $t.EndsWith("`n")) { $t += $nl }
          $t += $body + $nl
        }
      }
      'REPLACE' { $find = $body }
      # CUT = 2 lines: start mark, end mark. WITH replaces start mark .. end mark (both included).
      # The start line may list alternatives split by ' ||| ' (first one found wins): lets one patch work on the original file
      # AND on a file that already has an older version of the same patch.
      'CUT' {
        $ls = @($body -split "\r?\n" | Where-Object { $_ -ne '' })
        if ($ls.Count -ne 2) { throw "CUT needs 2 lines (start, end) in $patchFile" }
        $cut = $ls
      }
      'WITH' {
        if ($null -ne $cut) {
          $i = -1; $s0 = $null
          foreach ($cand in ($cut[0] -split ' \|\|\| ')) { $i = $t.IndexOf($cand); if ($i -ge 0) { $s0 = $cand; break } }
          if ($i -ge 0) {
            if ($t.IndexOf($s0, $i + 1) -ge 0) { throw "CUT start found more than once in $patchFile`n$s0" }
            $j = $t.IndexOf($cut[1], $i + $s0.Length)
            if ($j -lt 0) { throw "CUT end not found in $patchFile`n$($cut[1])" }
            $t = $t.Substring(0, $i) + $body + $t.Substring($j + $cut[1].Length)
          } elseif (-not $t.Contains($body)) { throw "CUT start not found in $patchFile`n$($cut[0])" }
          $cut = $null
        } else {
          if ($null -eq $find) { throw "WITH without REPLACE in $patchFile" }
          $i = $t.IndexOf($find)
          if ($i -ge 0) {
            if ($t.IndexOf($find, $i + 1) -ge 0) { throw "REPLACE text found more than once in $patchFile" }
            $t = $t.Substring(0, $i) + $body + $t.Substring($i + $find.Length)
          } elseif (-not $t.Contains($body)) { throw "REPLACE text not found in $patchFile`n$find" }
          $find = $null
        }
      }
    }
  }
  return $t
}

# newest chat folder = the one whose files were written most recently
function Find-Overlay {
  if ($Overlay) { return $Overlay }
  if (-not (Test-Path $contexts)) { return $null }
  $best = $null; $bestT = [datetime]::MinValue
  foreach ($c in Get-ChildItem $contexts -Directory -ErrorAction SilentlyContinue) {
    $d = Join-Path $c.FullName 'work\artifacts\schale-report'
    if (-not (Test-Path $d)) { continue }
    $t = (Get-ChildItem $d -Recurse -File -ErrorAction SilentlyContinue | Measure-Object LastWriteTimeUtc -Maximum).Maximum
    if ($t -and $t -gt $bestT) { $bestT = $t; $best = $d }
  }
  return $best
}

# self-test: apply every patch of the Dia folder to the repo file once and print the result
# (before, a patch error was only printed on request and the page silently got the UNPATCHED repo file)
function Test-Patches($root) {
  if (-not $root) { Write-Host "  (no Dia folder: repo only)" -ForegroundColor Yellow; return }
  if (Resolve-In $root 'css\ui.css') { Write-Host "  !! a full css\ui.css copy sits in the Dia folder and hides the repo file" -ForegroundColor Red }
  $pd = Join-Path $root '_patch'
  if (-not (Test-Path $pd)) { Write-Host "  (no patches)" -ForegroundColor DarkGray; return }
  foreach ($pf in Get-ChildItem $pd -Recurse -File -Filter *.patch) {
    $rel = $pf.FullName.Substring($pd.TrimEnd('\').Length + 1) -replace '\.patch$', ''
    $rf = Join-Path $Repo $rel
    if (-not (Test-Path $rf)) { Write-Host "  MISSING in repo: $rel" -ForegroundColor Red; continue }
    try {
      $src = [IO.File]::ReadAllText($rf, $utf8)
      $out = Apply-Patch $src $pf.FullName
      Write-Host "  OK    $rel" -ForegroundColor Green
      if ($rel -eq 'css\ui.css') {
        if (-not $src.Contains('Apple Liquid Glass')) { Write-Host "  !! local repo has no AntiGravity popup yet: GitHub Desktop > Fetch origin > Pull" -ForegroundColor Red }
        if ($out.Contains('background:#151b2b!important')) { Write-Host "  !! ui.css still has the OLD dark boss popup" -ForegroundColor Red }
        else { Write-Host "  ui.css: old boss popup copy removed, new popup active" -ForegroundColor Green }
      }
    } catch { Write-Host "  ERROR $rel : $($_.Exception.Message)" -ForegroundColor Red }
  }
}

$mime = @{
  '.html'='text/html; charset=utf-8'; '.htm'='text/html; charset=utf-8'
  '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.mjs'='text/javascript; charset=utf-8'
  '.json'='application/json; charset=utf-8'; '.md'='text/plain; charset=utf-8'; '.txt'='text/plain; charset=utf-8'
  '.atlas'='text/plain; charset=utf-8'; '.skel'='application/octet-stream'; '.wasm'='application/wasm'
  '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.webp'='image/webp'; '.gif'='image/gif'
  '.svg'='image/svg+xml'; '.ico'='image/x-icon'
  '.ogg'='audio/ogg'; '.mp3'='audio/mpeg'; '.wav'='audio/wav'; '.m4a'='audio/mp4'
  '.mp4'='video/mp4'; '.webm'='video/webm'
  '.woff2'='font/woff2'; '.woff'='font/woff'; '.ttf'='font/ttf'
}

# full path if it exists inside root, else $null (blocks ../ tricks)
function Resolve-In($root, $rel) {
  if (-not $root) { return $null }
  $p = [IO.Path]::GetFullPath((Join-Path $root $rel))
  if ($p.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -and [IO.File]::Exists($p)) { return $p }
  return $null
}

$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Port/")
try { $l.Start() } catch {
  Write-Host "Port $Port is busy: the preview is probably already running (it follows new chats, no restart needed)." -ForegroundColor Yellow
  Write-Host "Otherwise run with -Port 8766" -ForegroundColor Yellow; exit 1
}

$url = "http://localhost:$Port/"
Write-Host "Preview: $url" -ForegroundColor Green
Write-Host "Repo: $Repo" -ForegroundColor DarkGray
Write-Host "Ctrl+C to stop. Cyan = file Dia edited, Magenta = repo file + Dia patch." -ForegroundColor DarkGray

# check the patches BEFORE opening the page
$o = Find-Overlay
$ovRoot = if ($o) { [IO.Path]::GetFullPath($o).TrimEnd('\') + '\' } else { $null }
Write-Host "Dia folder: $(if ($ovRoot) { $ovRoot } else { '(none, repo only)' })" -ForegroundColor Green
Test-Patches $ovRoot
$ovAt = Get-Date
Start-Process $url

try {
  while ($l.IsListening) {
    $task = $l.GetContextAsync()
    while (-not $task.AsyncWaitHandle.WaitOne(250)) { }   # lets Ctrl+C through
    $ctx = $task.GetAwaiter().GetResult()
    $req = $ctx.Request; $res = $ctx.Response
    try {
      # follow the newest chat (checked at most every 3 s)
      if (((Get-Date) - $ovAt).TotalSeconds -ge 3) {
        $ovAt = Get-Date
        $o = Find-Overlay
        $n = if ($o) { [IO.Path]::GetFullPath($o).TrimEnd('\') + '\' } else { $null }
        if ($n -ne $ovRoot) { $ovRoot = $n; Write-Host "Dia folder: $(if ($n) { $n } else { '(none, repo only)' })" -ForegroundColor Green; Test-Patches $n }
      }

      $rel = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart('/')
      if ($rel -eq '' -or $rel.EndsWith('/')) { $rel += 'index.html' }
      $rel = $rel -replace '/', '\'

      $file = $null; $from = ''; $bytes = $null
      $own = ($skip -notcontains (Split-Path $rel -Leaf)) -and -not $rel.StartsWith('_patch\', [StringComparison]::OrdinalIgnoreCase)
      if ($own) { $file = Resolve-In $ovRoot $rel; if ($file) { $from = 'work' } }
      if (-not $file) {
        $file = Resolve-In $rpRoot $rel
        $pf = if ($own -and $file) { Resolve-In $ovRoot ('_patch\' + $rel + '.patch') } else { $null }
        if ($pf) {
          try {
            $bytes = $utf8.GetBytes((Apply-Patch ([IO.File]::ReadAllText($file, $utf8)) $pf)); $from = 'patch'
          } catch { Write-Host "PATCH ERROR $rel : $($_.Exception.Message)" -ForegroundColor Red }
        }
      }

      if (-not $file) {
        $res.StatusCode = 404
        $b = [Text.Encoding]::UTF8.GetBytes("404 $rel")
        $res.ContentLength64 = $b.Length; $res.OutputStream.Write($b, 0, $b.Length)
        Write-Host "404   $rel" -ForegroundColor DarkYellow
        continue
      }

      $ct = $mime[[IO.Path]::GetExtension($file).ToLower()]
      if (-not $ct) { $ct = 'application/octet-stream' }
      $res.ContentType = $ct
      $res.AddHeader('Cache-Control', 'no-store')
      $res.AddHeader('Accept-Ranges', 'bytes')

      if (-not $bytes) { $bytes = [IO.File]::ReadAllBytes($file) }
      $len = $bytes.Length; $start = 0; $end = $len - 1
      $range = $req.Headers['Range']
      if ($range -and $range -match '^bytes=(\d*)-(\d*)$' -and $len -gt 0) {
        if ($matches[1] -eq '') { $start = [Math]::Max(0, $len - [long]$matches[2]) }
        else { $start = [long]$matches[1]; if ($matches[2] -ne '') { $end = [Math]::Min($len - 1, [long]$matches[2]) } }
        if ($start -gt $end) { $res.StatusCode = 416; $res.AddHeader('Content-Range', "bytes */$len"); continue }
        $res.StatusCode = 206
        $res.AddHeader('Content-Range', "bytes $start-$end/$len")
      }
      $count = $end - $start + 1
      $res.ContentLength64 = $count
      if ($req.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($bytes, [int]$start, [int]$count) }
      if ($from -eq 'work') { Write-Host "work  $rel" -ForegroundColor Cyan }
      elseif ($from -eq 'patch') { Write-Host "patch $rel" -ForegroundColor Magenta }
    } catch {
      # browser cancelled the request (normal when switching screens): ignore
    } finally {
      try { $res.Close() } catch { }
    }
  }
} finally {
  $l.Stop(); $l.Close()
  Write-Host "Preview stopped." -ForegroundColor DarkGray
}
