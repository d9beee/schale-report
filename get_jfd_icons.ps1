# get_jfd_icons.ps1 - downloads the real game icons used on the Joint Firing Drill screen into Icons/
# Sources (URLs read from the wiki pages on 03/12/2026, not guessed):
#   jfd-coin   : bluearchive.wiki  File:Item_Icon_TimeAttackCoin.png (Firepower Exercise Coin)
#   jfd-ticket : bluearchive.fandom.com  MP_Joint_Exercise.png (Joint Firepower Exercise page header)
#   mp-shop    : bluearchive.fandom.com  MP_Shop.png (Shop page header)
#   mp-club    : bluearchive.fandom.com  MP_Circle.png (Circle / Club page header)
# Never deletes anything: an existing file is moved to _old\ first. Writes get_jfd_icons.log next to this script.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$log  = Join-Path $root 'get_jfd_icons.log'
$dst  = Join-Path $root 'Icons'
$old  = Join-Path $root '_old'
function Log($m) { $l = (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + '  ' + $m; Write-Host $l; Add-Content -Path $log -Value $l -Encoding ASCII }
Set-Content -Path $log -Value ('get_jfd_icons.ps1 start ' + (Get-Date)) -Encoding ASCII
if (-not (Test-Path $old)) { New-Item -ItemType Directory -Path $old | Out-Null }
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$list = @(
  @('jfd-coin',   'https://static.wikitide.net/bluearchivewiki/1/1e/Item_Icon_TimeAttackCoin.png'),
  @('jfd-ticket', 'https://static.wikia.nocookie.net/blue-archive/images/8/85/MP_Joint_Exercise.png/revision/latest?cb=20220311145534'),
  @('mp-shop',    'https://static.wikia.nocookie.net/blue-archive/images/3/35/MP_Shop.png/revision/latest?cb=20220114144203'),
  @('mp-club',    'https://static.wikia.nocookie.net/blue-archive/images/3/3e/MP_Circle.png/revision/latest?cb=20210831135258')
)
$ok = 0; $bad = 0
foreach ($it in $list) {
  $name = $it[0]; $url = $it[1]; $out = Join-Path $dst ($name + '.png')
  try {
    if (Test-Path $out) {
      $bk = Join-Path $old ($name + '.backup-' + (Get-Date -Format 'yyyyMMddHHmmss') + '.png')
      Move-Item -Path $out -Destination $bk
      Log ('moved old ' + $name + '.png to _old')
    }
    Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing -Headers @{ 'User-Agent' = 'Mozilla/5.0' }
    $size = (Get-Item $out).Length
    if ($size -lt 200) { throw ('file too small: ' + $size + ' bytes') }
    Log ('OK   ' + $name + '.png  ' + $size + ' bytes')
    $ok++
  } catch {
    Log ('FAIL ' + $name + '  ' + $_.Exception.Message)
    $bad++
  }
}
Log ('done: ' + $ok + ' ok, ' + $bad + ' failed')
