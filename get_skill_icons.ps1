# get_skill_icons.ps1
# Download the 152 unique student skill icons used by data/skills.js from
# SchaleDB (schaledb.com/images/skill/) into Icons\skill\.
# NOTE: schaledb.com rejects requests without a browser User-Agent (403),
# and its GitHub repo lags behind (50 newer icons missing there), so this
# script always fetches from the website. Existing valid files are skipped.
# Invalid files are MOVED to _old\skill_icons\ first - nothing is deleted.
# Log: get_skill_icons.log. Run from the repo root:
#   powershell -ExecutionPolicy Bypass -File .\get_skill_icons.ps1

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root    = $PSScriptRoot
$logFile = Join-Path $root 'get_skill_icons.log'
$destDir = Join-Path $root 'Icons\skill'
$oldDir  = Join-Path $root '_old\skill_icons'
New-Item -ItemType Directory -Force -Path $destDir | Out-Null
New-Item -ItemType Directory -Force -Path $oldDir  | Out-Null
$headers = @{ 'User-Agent' = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'; 'Referer' = 'https://schaledb.com/' }

function Log($msg) {
    $line = ('{0}  {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg)
    Write-Host $line
    Add-Content -Path $logFile -Value $line -Encoding ASCII
}

function Test-Webp($path) {
    try {
        $b = [System.IO.File]::ReadAllBytes($path)
        if ($b.Length -lt 500) { return $false }
        $h1 = [System.Text.Encoding]::ASCII.GetString($b, 0, 4)
        $h2 = [System.Text.Encoding]::ASCII.GetString($b, 8, 4)
        return (($h1 -eq 'RIFF') -and ($h2 -eq 'WEBP'))
    } catch { return $false }
}

$files = @(
    'COMMON_SKILLICON_ACCUMULATE.webp',
    'COMMON_SKILLICON_AlWAYSCRITICAL.webp',
    'COMMON_SKILLICON_BARRIEROBSTACLE.webp',
    'COMMON_SKILLICON_BATTLEITEM.webp',
    'COMMON_SKILLICON_BEAM.webp',
    'COMMON_SKILLICON_BOUNCEPROJECTILE.webp',
    'COMMON_SKILLICON_BULLETTYPEBUFF.webp',
    'COMMON_SKILLICON_BURNNIG.webp',
    'COMMON_SKILLICON_CHILL.webp',
    'COMMON_SKILLICON_CIRCLE.webp',
    'COMMON_SKILLICON_CIRCLERADIUSINCREASE.webp',
    'COMMON_SKILLICON_CLOUD.webp',
    'COMMON_SKILLICON_CONFUSION.webp',
    'COMMON_SKILLICON_COSTDECREASE.webp',
    'COMMON_SKILLICON_COSTOVERLOAD.webp',
    'COMMON_SKILLICON_CROSS.webp',
    'COMMON_SKILLICON_DAMAGEBYHIT_DAMAGED.webp',
    'COMMON_SKILLICON_DAMAGEOVERTIMEINCREASEDEBUFF.webp',
    'COMMON_SKILLICON_DISPEL.webp',
    'COMMON_SKILLICON_DONUT.webp',
    'COMMON_SKILLICON_DOTHEAL.webp',
    'COMMON_SKILLICON_DUALBUFF.webp',
    'COMMON_SKILLICON_EVASION.webp',
    'COMMON_SKILLICON_EXSKILLCARDREDRAWGAUGE.webp',
    'COMMON_SKILLICON_EXTRADAMAGE.webp',
    'COMMON_SKILLICON_FAN.webp',
    'COMMON_SKILLICON_FEAR.webp',
    'COMMON_SKILLICON_FOODDEBUFF.webp',
    'COMMON_SKILLICON_FORMCHANGE.webp',
    'COMMON_SKILLICON_FURY.webp',
    'COMMON_SKILLICON_HEAL.webp',
    'COMMON_SKILLICON_IGNOREDELAY.webp',
    'COMMON_SKILLICON_IMMORTAL.webp',
    'COMMON_SKILLICON_LINE.webp',
    'COMMON_SKILLICON_MARK.webp',
    'COMMON_SKILLICON_OBSTACLE.webp',
    'COMMON_SKILLICON_POISON.webp',
    'COMMON_SKILLICON_PROVOKE.webp',
    'COMMON_SKILLICON_RECZONE.webp',
    'COMMON_SKILLICON_REGENCOST.webp',
    'COMMON_SKILLICON_RELOAD.webp',
    'COMMON_SKILLICON_SHIELD.webp',
    'COMMON_SKILLICON_SKILLCARDCOPY.webp',
    'COMMON_SKILLICON_STATBUFF.webp',
    'COMMON_SKILLICON_STATCONVERT.webp',
    'COMMON_SKILLICON_STATDEBUFF.webp',
    'COMMON_SKILLICON_STUNNED.webp',
    'COMMON_SKILLICON_TARGET.webp',
    'COMMON_SKILLICON_TRUCK.webp',
    'COMMON_SKILLICON_WEAPONBUFF.webp',
    'COMMON_SKILLICON_WEAPONDEBUFF.webp',
    'COMMON_SKILLICON_WEAPONDUALEFFECT.webp',
    'COMMON_SKILLICON_ZONE.webp',
    'SKILLICON_AIRI_EXSKILL.webp',
    'SKILLICON_ARIS_EXTRAPASSIVESKILL.webp',
    'SKILLICON_ARIS_PUBLICSKILL.webp',
    'SKILLICON_ARUNEWYEAR_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0058_EXSKILL.webp',
    'SKILLICON_CH0066_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0069_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0089_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0110_EXSKILL.webp',
    'SKILLICON_CH0113_EXTRAPASSIVE.webp',
    'SKILLICON_CH0114_EXSKILL.webp',
    'SKILLICON_CH0137_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0156_EXSKILL.webp',
    'SKILLICON_CH0161_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0164_EXSKILL.webp',
    'SKILLICON_CH0166_SELECTEXSKILL.webp',
    'SKILLICON_CH0173_EXSKILL.webp',
    'SKILLICON_CH0175_PUBLICSKILL.webp',
    'SKILLICON_CH0176_EXSKILL.webp',
    'SKILLICON_CH0181_EXSKILL.webp',
    'SKILLICON_CH0187_EXSKILL.webp',
    'SKILLICON_CH0193_EXSKILL.webp',
    'SKILLICON_CH0198_EXSKILL.webp',
    'SKILLICON_CH0200_EXTRAPASSIVE.webp',
    'SKILLICON_CH0209_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0220_PUBLICSKILL.webp',
    'SKILLICON_CH0221_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0224_PUBLICSKILL.webp',
    'SKILLICON_CH0225_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0230_EXSKILL.webp',
    'SKILLICON_CH0231_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0233_ExtraPassive.webp',
    'SKILLICON_CH0239_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0242_EXSKILL.webp',
    'SKILLICON_CH0242_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0243_EXSKILL.webp',
    'SKILLICON_CH0243_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0245_PUBLICSKILL.webp',
    'SKILLICON_CH0247_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0250_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0251_EXSKILL.webp',
    'SKILLICON_CH0252_EXSKILL.webp',
    'SKILLICON_CH0258_01_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0258_PUBLICSKILL.webp',
    'SKILLICON_CH0259_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0263_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0280_EXSKILL.webp',
    'SKILLICON_CH0280_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0285_PUBLICSKILL.webp',
    'SKILLICON_CH0286_EXSKILL.webp',
    'SKILLICON_CH0291_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0293_EXSKILL.webp',
    'SKILLICON_CH0294_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0294_SELECTEXSKILL.webp',
    'SKILLICON_CH0300_EXSKILL.webp',
    'SKILLICON_CH0301_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0302_PUBLICSKILL.webp',
    'SKILLICON_CH0309_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0309_PUBLICSKILL.webp',
    'SKILLICON_CH0317_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0322_PUBLICSKILL.webp',
    'SKILLICON_CH0325_EXSKILL.webp',
    'SKILLICON_CH0326_EXSKILL.webp',
    'SKILLICON_CH0327_PUBLICSKILL.webp',
    'SKILLICON_CH0332_EXSKILL.webp',
    'SKILLICON_CH0333_EXSKILL.webp',
    'SKILLICON_CH0334_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0334_SELECTEXSKILL.webp',
    'SKILLICON_CH0335_PUBLICSKILL.webp',
    'SKILLICON_CH0339_EXSKILL.webp',
    'SKILLICON_CH0344_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0345_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0346_EXSKILL.webp',
    'SKILLICON_CH0346_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0347_EXSKILL.webp',
    'SKILLICON_CH0347_PUBLICSKILL.webp',
    'SKILLICON_CH0355_01_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0368_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0369_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0379_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH0380_EXSKILL.webp',
    'SKILLICON_CH9996_EXSKILL.webp',
    'SKILLICON_CH9997_EXSKILL.webp',
    'SKILLICON_CH9998_EXSKILL.webp',
    'SKILLICON_CH9998_PUBLICSKILL.webp',
    'SKILLICON_CH9999_EXSKILL.webp',
    'SKILLICON_CH9999_EXTRAPASSIVESKILL.webp',
    'SKILLICON_CH9999_PUBLICSKILL.webp',
    'SKILLICON_CHERINO_EXSKILL.webp',
    'SKILLICON_CHERINO_EXTRAPASSIVESKILL.webp',
    'SKILLICON_HIHUMI_EXSKILL.webp',
    'SKILLICON_KOHARU_EXSKILL.webp',
    'SKILLICON_MIDORI_EXTRAPASSIVESKILL.webp',
    'SKILLICON_MOMOI_EXTRAPASSIVESKILL.webp',
    'SKILLICON_MUSTUKINEWYEAR_EXTRAPASSIVESKILL.webp',
    'SKILLICON_MUTSUKI_EXSKILL.webp',
    'SKILLICON_SHIROKO_EXSKILL.webp',
    'SKILLICON_UTAHA_EXSKILL.webp',
    'SKILLICON_WAKAMO_EXSKILL.webp'
)

Log '=== Skill icons: start ==='
$ok = 0; $skip = 0; $fail = 0
foreach ($file in $files) {
    $dest = Join-Path $destDir $file
    if (Test-Path $dest) {
        if (Test-Webp $dest) { $skip++; continue }
        $bak = Join-Path $oldDir ($file + '.' + (Get-Date -Format 'yyyyMMddHHmmss') + '.bak')
        Move-Item -Path $dest -Destination $bak -Force
        Log ('MOVED invalid existing file to _old: ' + $file)
    }
    try {
        $tmp = Join-Path $env:TEMP ('skill_' + $file + '.tmp')
        Invoke-WebRequest -Uri ('https://schaledb.com/images/skill/' + $file) -Headers $headers -OutFile $tmp -UseBasicParsing -TimeoutSec 60
        if (-not (Test-Webp $tmp)) { throw 'Downloaded content is not a valid WebP file.' }
        Move-Item -Path $tmp -Destination $dest -Force
        $ok++
    } catch {
        Log ('FAIL: ' + $file + ' - ' + $_.Exception.Message)
        $fail++
    }
}
Log ('DONE. Downloaded: ' + $ok + ' | Skipped: ' + $skip + ' | Failed: ' + $fail)
Log '=== Skill icons: end ==='
