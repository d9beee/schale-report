# get_students.ps1 - Schale Report (c) 2026 d9beee
# Lists every student released on JP (SchaleDB data), marks which ones the site does not have yet,
# and downloads their avatar (collection) + full-body portrait into a STAGING folder (_src\new\).
# Nothing is moved into Avatar_Collection / Portrait_Full and nothing is deleted:
# the names are checked first (SchaleDB names can differ from the site's, e.g. outfit names).
#
# Sources (checked 04/12/2026, not guessed):
#   data   : https://schaledb.com/data/en/students.min.json
#   avatar : https://schaledb.com/images/student/collection/<Id>.webp
#   full   : https://schaledb.com/images/student/portrait/<Id>.webp
#
# Output (all inside _src\, do not push):
#   _src\students_en.json        raw SchaleDB data
#   _src\students_check.csv      one row per JP student: Id, Name, JP, Global, InApp, HasAvatar, HasPortrait, File
#   _src\students_missing.txt    summary + the missing list + local avatars that match no SchaleDB name
#   _src\new\Avatar_Collection\  downloaded avatars of the missing students (site file names)
#   _src\new\Portrait_Full\      downloaded portraits of the missing students
#   _src\new_stat.txt            role/ammo/armor/slot + position codes of the missing students for js/app.js,
#                                with a check of the code mapping against the students the site already has
#   get_students.log             every step
#
# Run: powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\D9BEE\Documents\schale_report\get_students.ps1"

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$log  = Join-Path $root 'get_students.log'
$src  = Join-Path $root '_src'
$newA = Join-Path $src 'new\Avatar_Collection'
$newP = Join-Path $src 'new\Portrait_Full'
$base = 'https://schaledb.com'
$ua   = @{ 'User-Agent' = 'Mozilla/5.0 (SchaleReport fan site; d9beee)' }

function Write-Log([string]$m) {
  $line = (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + '  ' + $m
  Add-Content -Path $log -Value $line -Encoding UTF8
  Write-Host $line
}

# same rule as avFile() in js/app.js: non-alphanumeric runs -> "_", trim "_"
function Get-SiteFile([string]$n) { (($n -replace '[^A-Za-z0-9]+', '_') -replace '^_+|_+$', '') }

function Save-Url([string]$url, [string]$out) {
  if (Test-Path $out) { Write-Log ('SKIP  exists ' + $out); return $true }
  try {
    Invoke-WebRequest -Uri $url -OutFile $out -Headers $ua -UseBasicParsing -TimeoutSec 60
    Write-Log ('GET   ' + $url + ' -> ' + $out)
    Start-Sleep -Milliseconds 250
    return $true
  } catch {
    Write-Log ('FAIL  ' + $url + '  ' + $_.Exception.Message)
    return $false
  }
}

Write-Log '===== get_students.ps1 start ====='
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
foreach ($d in @($src, $newA, $newP)) { if (-not (Test-Path $d)) { New-Item -ItemType Directory -Path $d | Out-Null; Write-Log ('MKDIR ' + $d) } }

# 1) SchaleDB data (always fetched again so new JP students show up)
$json = Join-Path $src 'students_en.json'
if (Test-Path $json) { $keep = $json + '.' + (Get-Date -Format 'yyyyMMdd-HHmmss'); Move-Item -Path $json -Destination $keep; Write-Log ('KEEP  previous json as ' + $keep) }
if (-not (Save-Url ($base + '/data/en/students.min.json') $json)) { Write-Log 'STOP  could not download the student data'; exit 1 }

# Windows PowerShell 5.1: ConvertFrom-Json can choke on a multi-MB file, so use JavaScriptSerializer when available
$raw = Get-Content -Path $json -Raw -Encoding UTF8
$db = $null
try {
  Add-Type -AssemblyName System.Web.Extensions
  $ser = New-Object System.Web.Script.Serialization.JavaScriptSerializer
  $ser.MaxJsonLength = [int]::MaxValue
  $dict = $ser.DeserializeObject($raw)
  $db = foreach ($k in $dict.Keys) { $s = $dict[$k]; [pscustomobject]@{ Id = [int]$s['Id']; Name = [string]$s['Name']; Rel = @($s['IsReleased'])
    Role = [string]$s['TacticRole']; Ammo = [string]$s['BulletType']; Armor = [string]$s['ArmorType']; Squad = [string]$s['SquadType']; Pos = [string]$s['Position'] } }
} catch {
  $obj = $raw | ConvertFrom-Json
  $db = foreach ($p in $obj.PSObject.Properties) { $s = $p.Value; [pscustomobject]@{ Id = [int]$s.Id; Name = [string]$s.Name; Rel = @($s.IsReleased)
    Role = [string]$s.TacticRole; Ammo = [string]$s.BulletType; Armor = [string]$s.ArmorType; Squad = [string]$s.SquadType; Pos = [string]$s.Position } }
}
Write-Log ('DATA  ' + @($db).Count + ' students in SchaleDB')

# 2) compare with the site
# IsReleased = [JP, Global, CN] (assumed SchaleDB region order; check: Urara must show JP=1 Global=0)
$js = Get-Content -Path (Join-Path $root 'js\app.js') -Raw -Encoding UTF8
# only the roster = the 5 tier arrays (SSP .. BC); the rest of app.js also names banner-only students
$i0 = $js.IndexOf('const SSP=['); $i1 = $js.IndexOf('const WHY={')
if ($i0 -lt 0 -or $i1 -le $i0) { Write-Log 'STOP  tier arrays not found in js/app.js (const SSP=[ .. const WHY={)'; exit 1 }
$app = $js.Substring($i0, $i1 - $i0)
$avDir  = Join-Path $root 'Avatar_Collection'
$porDir = Join-Path $root 'Portrait_Full'
$rows = foreach ($s in ($db | Sort-Object Id)) {
  if (-not $s.Rel[0]) { continue }
  $f = Get-SiteFile $s.Name
  # a name counts as "in the site" when it sits between quotes or "|" in app.js (tier arrays + z() lists)
  $inApp = $app -match ("(?<=['|])" + [regex]::Escape($s.Name) + "(?=['|])")
  [pscustomobject]@{
    Id = $s.Id; Name = $s.Name
    JP = 1; Global = [int][bool]$s.Rel[1]
    InApp = [int]$inApp
    HasAvatar   = [int](Test-Path (Join-Path $avDir ($f + '.webp')))
    HasPortrait = [int](Test-Path (Join-Path $porDir ($f + '.webp')))
    File = $f
  }
}
$rows | Export-Csv -Path (Join-Path $src 'students_check.csv') -NoTypeInformation -Encoding UTF8
$miss = @($rows | Where-Object { $_.InApp -eq 0 })
Write-Log ('CHECK JP students ' + @($rows).Count + ' | in site ' + @($rows | Where-Object InApp -eq 1).Count + ' | missing ' + $miss.Count)

# local avatars that match no SchaleDB name = the site uses another name for that student (alias to review)
$known = @{}; $rows | ForEach-Object { $known[$_.File] = 1 }
$orphan = @()
if (Test-Path $avDir) { $orphan = @(Get-ChildItem -Path $avDir -Filter '*.webp' | Where-Object { -not $known.ContainsKey($_.BaseName) } | ForEach-Object { $_.BaseName }) }

$txt = @()
$txt += 'Schale Report - students check ' + (Get-Date -Format 'yyyy-MM-dd HH:mm')
$txt += 'JP students: ' + @($rows).Count + ' | in site: ' + @($rows | Where-Object InApp -eq 1).Count + ' | missing: ' + $miss.Count
$txt += ''
$txt += '== MISSING (Id | Name | Global released?) =='
$miss | ForEach-Object { $txt += ('{0} | {1} | {2}' -f $_.Id, $_.Name, $(if ($_.Global) { 'Global' } else { 'JP only' })) }
$txt += ''
$txt += '== LOCAL AVATARS WITH NO SCHALEDB NAME (probably a different name, check by hand) =='
$orphan | ForEach-Object { $txt += $_ }
Set-Content -Path (Join-Path $src 'students_missing.txt') -Value $txt -Encoding UTF8
Write-Log ('ALIAS ' + $orphan.Count + ' local avatars match no SchaleDB name')

# 3) download pictures of the missing students into the staging folders only
$ok = 0; $bad = 0
foreach ($s in $miss) {
  $a = Save-Url ($base + '/images/student/collection/' + $s.Id + '.webp') (Join-Path $newA ($s.File + '.webp'))
  $p = Save-Url ($base + '/images/student/portrait/'   + $s.Id + '.webp') (Join-Path $newP ($s.File + '.webp'))
  if ($a -and $p) { $ok++ } else { $bad++ }
}
Write-Log ('DONE  downloaded ' + $ok + ' students, ' + $bad + ' with a failed file (see FAIL lines)')

# 4) site codes for the missing students -> _src\new_stat.txt (lines ready for STAT / position in js/app.js)
# STAT code = role ammo armor slot (see the STAT comment in app.js). Unknown SchaleDB values become "?" and are listed.
$mR = @{ Tanker = 'T'; DamageDealer = 'A'; Healer = 'H'; Supporter = 'S'; Vehicle = 'X' }
$mA = @{ Explosion = 'E'; Pierce = 'P'; Mystic = 'M'; Sonic = 'S' }
$mM = @{ LightArmor = 'l'; HeavyArmor = 'h'; Unarmed = 's'; ElasticArmor = 'e' }
$mS = @{ Main = '1'; Support = '0' }
$mP = @{ Front = 'F'; Middle = 'M'; Back = 'B' }
function Get-Code($s) {
  $c = ''
  foreach ($pair in @(@($mR, $s.Role), @($mA, $s.Ammo), @($mM, $s.Armor), @($mS, $s.Squad))) {
    $v = $pair[0][$pair[1]]; if ($v) { $c += $v } else { $c += '?' }
  }
  $c
}
$byName = @{}; $db | ForEach-Object { if (-not $byName.ContainsKey($_.Name)) { $byName[$_.Name] = $_ } }
$unk = @{}
foreach ($s in $byName.Values) {
  foreach ($f in @(@('Role', $mR), @('Ammo', $mA), @('Armor', $mM), @('Squad', $mS))) {
    if (-not $f[1].ContainsKey($s.($f[0]))) { $unk[$f[0] + '=' + $s.($f[0])] = 1 }
  }
}
# check the mapping on the students the site already has: their STAT code in app.js must match SchaleDB
$stat = @{}
foreach ($m in [regex]::Matches($js, "(?<=['|])([^'|:]+):([THASX][EPMSC][lhsec][01])(?=['|])")) { $stat[$m.Groups[1].Value] = $m.Groups[2].Value }
$same = 0; $diff = @()
foreach ($n in $stat.Keys) {
  if (-not $byName.ContainsKey($n)) { continue }
  $c = Get-Code $byName[$n]
  if ($c -eq $stat[$n]) { $same++ } else { $diff += ($n + '  site ' + $stat[$n] + '  schaledb ' + $c) }
}
$seen = @{}; $nm = @(); $st = @(); $pos = @{ F = @(); M = @(); B = @() }
foreach ($s in $miss) {
  if ($seen.ContainsKey($s.Name)) { continue }; $seen[$s.Name] = 1
  $d = $byName[$s.Name]; $nm += $s.Name; $st += ($s.Name + ':' + (Get-Code $d))
  $p = $mP[$d.Pos]; if ($p) { $pos[$p] += $s.Name }
}
$out = @()
$out += 'Schale Report - codes for the missing students ' + (Get-Date -Format 'yyyy-MM-dd HH:mm')
$out += ('MAPPING CHECK on site students: ' + $same + ' same, ' + $diff.Count + ' different')
$diff | ForEach-Object { $out += ('  DIFF ' + $_) }
$out += ('UNKNOWN SchaleDB values (shown as ?): ' + $(if ($unk.Count) { ($unk.Keys | Sort-Object) -join ', ' } else { 'none' }))
$out += ''
$out += '== NAMES (' + $nm.Count + ') =='
$out += ($nm -join '|')
$out += ''
$out += '== STAT =='
$out += ($st -join '|')
$out += ''
foreach ($k in @('F', 'M', 'B')) { $out += ('== POSITION ' + $k + ' =='); $out += ($pos[$k] -join '|'); $out += '' }
Set-Content -Path (Join-Path $src 'new_stat.txt') -Value $out -Encoding UTF8
Write-Log ('STAT  ' + $nm.Count + ' codes written to _src\new_stat.txt | mapping check ' + $same + ' same, ' + $diff.Count + ' different | unknown ' + $unk.Count)
Write-Log '===== end ====='
