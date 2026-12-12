# get_all_boss_icons.ps1
# Download boss mechanic icons for ALL 18 bosses and ALL difficulties
# (Normal - Extreme, Insane, Torment, Lunatic) from the Blue Archive Wiki (Fandom)
# into Icons\boss\<Boss>\ using the exact file names the site uses.
# Every URL below was verified server-side: content is real WebP (RIFF/WEBP header)
# and skill icons were matched to the repo files pixel-by-pixel.
# NOTE on Set: Fandom only hosts the framed 1000x1000 versions of Set skill icons,
# paired by number; existing valid files are skipped anyway, so Set is only
# filled in where a file is actually missing.
# Existing valid files are skipped. Invalid files are MOVED to _old\boss_icons\
# first - nothing is ever deleted. Log: get_all_boss_icons.log.

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root    = $PSScriptRoot
$logFile = Join-Path $root 'get_all_boss_icons.log'
$oldDir  = Join-Path $root '_old\boss_icons'
New-Item -ItemType Directory -Force -Path $oldDir | Out-Null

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

$items = @(
    # --- Binah ---
    @{ Path = 'Icons\boss\Binah\SKILLICON_BINAH_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/51/BINAH_EX-SKILL_1.png/revision/latest?cb=20211016170532' }
    ,@{ Path = 'Icons\boss\Binah\SKILLICON_BINAH_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/6a/BINAH_EX-SKILL_2.png/revision/latest?cb=20211016170534' }
    ,@{ Path = 'Icons\boss\Binah\SKILLICON_BINAH_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/31/BINAH_EX-SKILL_3.png/revision/latest?cb=20211016170537' }
    ,@{ Path = 'Icons\boss\Binah\SKILLICON_BINAH_Lunatic_PASSIVESKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/77/BINAH_PASSIVE_SKILL_2.png/revision/latest?cb=20260710145341' }
    ,@{ Path = 'Icons\boss\Binah\SKILLICON_BINAH_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/4/46/BINAH_PASSIVE_SKILL_1.png/revision/latest?cb=20220317144431' }
    ,@{ Path = 'Icons\boss\Binah\Binah_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/af/Binah_Icon.png/revision/latest?cb=20210815152034' }
    ,@{ Path = 'Icons\boss\Binah\Binah_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/a3/Binah_Icon_2.png/revision/latest?cb=20220525140249' }
    # --- Chesed ---
    ,@{ Path = 'Icons\boss\Chesed\SKILLICON_CHESED_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/20/CHESED_EX-SKILL_1.png/revision/latest?cb=20211016170936' }
    ,@{ Path = 'Icons\boss\Chesed\SKILLICON_CHESED_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/5d/CHESED_EX-SKILL_2.png/revision/latest?cb=20211016170938' }
    ,@{ Path = 'Icons\boss\Chesed\SKILLICON_CHESED_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/84/CHESED_EX-SKILL_3.png/revision/latest?cb=20211016170940' }
    ,@{ Path = 'Icons\boss\Chesed\SKILLICON_CHESED_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b8/CHESED_PASSIVE_SKILL_1.png/revision/latest?cb=20211016170943' }
    ,@{ Path = 'Icons\boss\Chesed\Chesed_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/9b/Chesed_Icon.png/revision/latest?cb=20210815152035' }
    ,@{ Path = 'Icons\boss\Chesed\Chesed_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/6a/Chesed_Icon_2.png/revision/latest?cb=20220413164749' }
    # --- Chokmah ---
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/1/19/CHOKMAH_EX-SKILL_1.png/revision/latest?cb=20241028043458' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/bd/CHOKMAH_EX-SKILL_2.png/revision/latest?cb=20241028043459' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c6/CHOKMAH_EX-SKILL_3.png/revision/latest?cb=20241028043459' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e0/CHOKMAH_EX-SKILL_4.png/revision/latest?cb=20241028043500' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_NormalSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e0/CHOKMAH_EX-SKILL_5.png/revision/latest?cb=20241028043501' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_Objext_A_PublicSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/93/CHOKMAH_BALLISTA_PASSIVE_SKILL_2.png/revision/latest?cb=20241028043456' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_Objext_B_PassiveSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b9/CHOKMAH_BALLISTA_PASSIVE_SKILL_1.png/revision/latest?cb=20241028043457' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_PassiveSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c5/CHOKMAH_PASSIVE_SKILL_3.png/revision/latest?cb=20241028043502' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_PassiveSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/7a/CHOKMAH_PASSIVE_SKILL_1.png/revision/latest?cb=20241028043503' }
    ,@{ Path = 'Icons\boss\Chokmah\SKILLICON_EN0009_PassiveSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/26/CHOKMAH_PASSIVE_SKILL_2.png/revision/latest?cb=20241028043504' }
    ,@{ Path = 'Icons\boss\Chokmah\Chokmah_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f1/Chokmah_Icon.png/revision/latest?cb=20241028033939' }
    # --- Drum ---
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_1P_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/09/DRUMBARKA_PHASE_1_EX-SKILL_1.png/revision/latest?cb=20260709155537' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_1P_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/ca/DRUMBARKA_PHASE_1_EX-SKILL_2.png/revision/latest?cb=20260709155538' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_1P_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/5e/DRUMBARKA_PHASE_1_EX-SKILL_3.png/revision/latest?cb=20260709155539' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_1P_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d5/DRUMBARKA_PHASE_1_EX-SKILL_4.png/revision/latest?cb=20260709155539' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_2P_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/5e/DRUMBARKA_PHASE_1_EX-SKILL_3.png/revision/latest?cb=20260709155539' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_2P_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/ba/DRUMBARKA_PHASE_2_EX-SKILL_2.png/revision/latest?cb=20260709155546' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_2P_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/99/DRUMBARKA_PHASE_2_EX-SKILL_3.png/revision/latest?cb=20260709155547' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_2P_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/28/DRUMBARKA_PHASE_2_EX-SKILL_4.png/revision/latest?cb=20260709155548' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_COMMON_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/1/1c/DRUMBARKA_COMMON_PASSIVE_SKILL_1.png/revision/latest?cb=20260709155534' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_P1_CONTROLLER_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f9/DRUMBARKA_PHASE_1_CONTROL_PANEL_PASSIVE_SKILL_1.png/revision/latest?cb=20260709155536' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_P1_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/8e/DRUMBARKA_PHASE_1_PASSIVE_SKILL_1.png/revision/latest?cb=20260709155542' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_P2_CRANE_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/a9/DRUMBARKA_PHASE_2_CRANE_PASSIVE_SKILL_1.png/revision/latest?cb=20260709155544' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_P2_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/4/42/DRUMBARKA_PHASE_2_PASSIVE_SKILL_1.png/revision/latest?cb=20260709155549' }
    ,@{ Path = 'Icons\boss\Drum\SKILLICON_EN0022_P2_STEELDRUM_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e0/DRUMBARKA_PHASE_2_STEEL_DRUM_PASSIVE_SKILL_1.png/revision/latest?cb=20260709155802' }
    ,@{ Path = 'Icons\boss\Drum\Drum_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d5/Drumbarka_Icon.png/revision/latest?cb=20260603031311' }
    ,@{ Path = 'Icons\boss\Drum\Drum_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/66/Drumbarka_Icon_2.png/revision/latest?cb=20260603031310' }
    # --- Geburah ---
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/5e/GEBURAH_EX-SKILL_1.png/revision/latest?cb=20250131174152' }
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/72/GEBURAH_EX-SKILL_2.png/revision/latest?cb=20250131174153' }
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/26/GEBURAH_EX-SKILL_3.png/revision/latest?cb=20250131174154' }
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/bc/GEBURAH_EX-SKILL_4.png/revision/latest?cb=20250131174155' }
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_GROUND_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/36/GEBURAH_PASSIVE_SKILL_1.png/revision/latest?cb=20250131174158' }
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_HEATER_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/9c/GEBURAH_RADIATOR_PASSIVE_SKILL_1.png/revision/latest?cb=20250131174159' }
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_HEATER_PASSIVE02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/72/GEBURAH_RADIATOR_PASSIVE_SKILL_2.png/revision/latest?cb=20250131174200' }
    ,@{ Path = 'Icons\boss\Geburah\SKILLICON_EN0010_ICEPROP_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/93/GEBURAH_ICEPILLAR_PASSIVE_SKILL_1.png/revision/latest?cb=20250131174156' }
    ,@{ Path = 'Icons\boss\Geburah\Geburah_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/7e/Geburah_Icon.png/revision/latest?cb=20241028033959' }
    ,@{ Path = 'Icons\boss\Geburah\Geburah_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f5/Geburah_Icon_2.png/revision/latest?cb=20250124223543' }
    # --- Goz ---
    ,@{ Path = 'Icons\boss\Goz\SKILLICON_GOZ_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/7a/GOZ_EX-SKILL_1.png/revision/latest?cb=20221102073135' }
    ,@{ Path = 'Icons\boss\Goz\SKILLICON_GOZ_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e2/GOZ_EX-SKILL_2.png/revision/latest?cb=20221102073136' }
    ,@{ Path = 'Icons\boss\Goz\SKILLICON_GOZ_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/62/GOZ_EX-SKILL_3.png/revision/latest?cb=20221102073137' }
    ,@{ Path = 'Icons\boss\Goz\SKILLICON_GOZ_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/1/17/GOZ_EX-SKILL_4.png/revision/latest?cb=20221102073138' }
    ,@{ Path = 'Icons\boss\Goz\SKILLICON_GOZ_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/3c/GOZ_EX-SKILL_5.png/revision/latest?cb=20221102073139' }
    ,@{ Path = 'Icons\boss\Goz\SKILLICON_GOZ_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/3a/GOZ_EX-SKILL_6.png/revision/latest?cb=20221102073140' }
    ,@{ Path = 'Icons\boss\Goz\Goz_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e6/Goz_Icon.png/revision/latest?cb=20221026123521' }
    ,@{ Path = 'Icons\boss\Goz\Goz_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/7a/Goz_Icon_2.png/revision/latest?cb=20221026123518' }
    # --- Gregorius ---
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/5a/GREGORIUS_EX-SKILL_3.png/revision/latest?cb=20230707134740' }
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f0/GREGORIUS_EX-SKILL_2.png/revision/latest?cb=20230707134739' }
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/ac/GREGORIUS_EX-SKILL_1.png/revision/latest?cb=20230707134738' }
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/9a/GREGORIUS_EX-SKILL_4.png/revision/latest?cb=20230707134740' }
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/86/GREGORIUS_PASSIVE_SKILL_1.png/revision/latest?cb=20230707134745' }
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_PASSIVESKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/05/GREGORIUS_PASSIVE_SKILL_2.png/revision/latest?cb=20230707134746' }
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_PASSIVESKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/35/GREGORIUS_PASSIVE_SKILL_3.png/revision/latest?cb=20230707134747' }
    ,@{ Path = 'Icons\boss\Gregorius\SKILLICON_EN0005_PASSIVESKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/1/17/GREGORIUS_PASSIVE_SKILL_4.png/revision/latest?cb=20230707134748' }
    ,@{ Path = 'Icons\boss\Gregorius\Gregorius_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f0/Gregorius_Icon.png/revision/latest?cb=20230705154510' }
    ,@{ Path = 'Icons\boss\Gregorius\Gregorius_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e1/Gregorius_Icon_2.png/revision/latest?cb=20230705154509' }
    # --- Hieronymus ---
    ,@{ Path = 'Icons\boss\Hieronymus\SKILLICON_HIERONYMUS_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/6f/HIERONYMUS_EX-SKILL_1.png/revision/latest?cb=20211016171836' }
    ,@{ Path = 'Icons\boss\Hieronymus\SKILLICON_HIERONYMUS_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/51/HIERONYMUS_EX-SKILL_2.png/revision/latest?cb=20211016171838' }
    ,@{ Path = 'Icons\boss\Hieronymus\SKILLICON_HIERONYMUS_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/83/HIERONYMUS_EX-SKILL_3.png/revision/latest?cb=20211016171841' }
    ,@{ Path = 'Icons\boss\Hieronymus\SKILLICON_HIERONYMUS_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f3/HIERONYMUS_EX-SKILL_4.png/revision/latest?cb=20211016171843' }
    ,@{ Path = 'Icons\boss\Hieronymus\SKILLICON_HIERONYMUS_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/02/HIERONYMUS_PASSIVE_SKILL_1.png/revision/latest?cb=20211016171845' }
    ,@{ Path = 'Icons\boss\Hieronymus\SKILLICON_HIERONYMUS_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/bb/HIERONYMUS_PASSIVE_SKILL_2.png/revision/latest?cb=20230315125237' }
    ,@{ Path = 'Icons\boss\Hieronymus\Hieronymus_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/5f/Hieronymus_Icon.png/revision/latest?cb=20210815152036' }
    ,@{ Path = 'Icons\boss\Hieronymus\Hieronymus_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/4/41/Hieronymus_Icon_2.png/revision/latest?cb=20220524122433' }
    # --- Hod ---
    ,@{ Path = 'Icons\boss\Hod\SKILLICON_HOD_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/37/HOD_EX-SKILL_1.png/revision/latest?cb=20220202060032' }
    ,@{ Path = 'Icons\boss\Hod\SKILLICON_HOD_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/4/4b/HOD_EX-SKILL_2.png/revision/latest?cb=20220202060033' }
    ,@{ Path = 'Icons\boss\Hod\SKILLICON_HOD_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d9/HOD_EX-SKILL_3.png/revision/latest?cb=20220202060034' }
    ,@{ Path = 'Icons\boss\Hod\SKILLICON_HOD_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/30/HOD_EX-SKILL_4.png/revision/latest?cb=20220202060035' }
    ,@{ Path = 'Icons\boss\Hod\SKILLICON_HOD_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/6c/HOD_EX-SKILL_5.png/revision/latest?cb=20220202060036' }
    ,@{ Path = 'Icons\boss\Hod\SKILLICON_HOD_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/ec/HOD_PASSIVE_SKILL_1.png/revision/latest?cb=20220202060037' }
    ,@{ Path = 'Icons\boss\Hod\SKILLICON_HOD_PASSIVESKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/ad/HOD_PASSIVE_SKILL_2.png/revision/latest?cb=20220202060038' }
    ,@{ Path = 'Icons\boss\Hod\Hod_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/87/Hod_Icon.png/revision/latest?cb=20220202055218' }
    ,@{ Path = 'Icons\boss\Hod\Hod_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/fb/Hod_Icon_2.png/revision/latest?cb=20220413164750' }
    # --- Hovercraft ---
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_AAGUN_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/89/HOVERCRAFT_PASSIVE_SKILL_2.png/revision/latest?cb=20230830143744' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFTMISSILE01_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/cf/HOVERCRAFT_EX-SKILL_4.png/revision/latest?cb=20220623144952' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFTMISSILE02_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/0d/HOVERCRAFT_EX-SKILL_5.png/revision/latest?cb=20220623144952' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFTMISSILE04_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/ac/HOVERCRAFT_EX-SKILL_6.png/revision/latest?cb=20220623144953' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFTMISSILE05_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/21/HOVERCRAFT_EX-SKILL_7.png/revision/latest?cb=20220623144954' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFT_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/83/HOVERCRAFT_EX-SKILL_1.png/revision/latest?cb=20220623144949' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFT_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/60/HOVERCRAFT_EX-SKILL_2.png/revision/latest?cb=20220623144950' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFT_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e0/HOVERCRAFT_EX-SKILL_3.png/revision/latest?cb=20220623144951' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_HOVERCRAFT_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/3f/HOVERCRAFT_PASSIVE_SKILL_1.png/revision/latest?cb=20230830143744' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_WAKAMOSWIMSUIT_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/97/WAKAMO_SWIMSUIT_EX-SKILL_1.png/revision/latest?cb=20220623144956' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_WAKAMOSWIMSUIT_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/8f/WAKAMO_SWIMSUIT_EX-SKILL_2.png/revision/latest?cb=20220623144957' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_WAKAMOSWIMSUIT_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/55/WAKAMO_SWIMSUIT_EX-SKILL_3.png/revision/latest?cb=20220623144958' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_WAKAMOSWIMSUIT_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c7/WAKAMO_SWIMSUIT_PASSIVE_SKILL_1.png/revision/latest?cb=20220623145000' }
    ,@{ Path = 'Icons\boss\Hovercraft\SKILLICON_WAKAMOSWIMSUIT_PASSIVE02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/3c/WAKAMO_SWIMSUIT_EX-SKILL_4.png/revision/latest?cb=20220623144959' }
    ,@{ Path = 'Icons\boss\Hovercraft\Hovercraft_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/03/Hovercraft_Icon.png/revision/latest?cb=20220624144523' }
    ,@{ Path = 'Icons\boss\Hovercraft\Hovercraft_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c8/Hovercraft_Icon_2.png/revision/latest?cb=20230830130930' }
    # --- Kaiten ---
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/0b/KAITEN_EX-SKILL_1.png/revision/latest?cb=20211016172902' }
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c7/KAITEN_EX-SKILL_2.png/revision/latest?cb=20211016172904' }
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/63/KAITEN_EX-SKILL_3.png/revision/latest?cb=20211016172906' }
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e4/KAITEN_EX-SKILL_4.png/revision/latest?cb=20211016172908' }
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/56/KAITEN_EX-SKILL_5.png/revision/latest?cb=20220317144433' }
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_EXSKILL06.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/69/KAITEN_EX-SKILL_6.png/revision/latest?cb=20260710084411' }
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_PASSIVE01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/77/KAITEN_PASSIVE_SKILL_1.png/revision/latest?cb=20211016172910' }
    ,@{ Path = 'Icons\boss\Kaiten\SKILLICON_KAITENFXMK0_PASSIVE02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/4/47/KAITEN_PASSIVE_SKILL_2.png/revision/latest?cb=20260710084415' }
    ,@{ Path = 'Icons\boss\Kaiten\Kaiten_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/23/Kaiten_FX_MK.0_Icon.png/revision/latest?cb=20210815152037' }
    ,@{ Path = 'Icons\boss\Kaiten\Kaiten_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b1/Kaiten_FX_MK.0_Icon_2.png/revision/latest?cb=20221031114638' }
    # --- Kurokage ---
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b1/KUROKAGE_EX-SKILL_1.png/revision/latest?cb=20231129054904' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/90/KUROKAGE_EX-SKILL_2.png/revision/latest?cb=20231129054905' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/ff/KUROKAGE_EX-SKILL_3.png/revision/latest?cb=20231129054906' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/4/41/KUROKAGE_EX-SKILL_4.png/revision/latest?cb=20231129054907' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/da/KUROKAGE_EX-SKILL_5.png/revision/latest?cb=20231129054907' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/92/KUROKAGE_PASSIVE_SKILL_3.png/revision/latest?cb=20231129054910' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_PASSIVESKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/89/KUROKAGE_PASSIVE_SKILL_4.png/revision/latest?cb=20231129054910' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_PASSIVESKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e5/KUROKAGE_PASSIVE_SKILL_2.png/revision/latest?cb=20231129054909' }
    ,@{ Path = 'Icons\boss\Kurokage\SKILLICON_EN0006_PASSIVESKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d0/KUROKAGE_PASSIVE_SKILL_1.png/revision/latest?cb=20231129054908' }
    ,@{ Path = 'Icons\boss\Kurokage\Kurokage_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/39/Kurokage_Icon.png/revision/latest?cb=20231127053632' }
    ,@{ Path = 'Icons\boss\Kurokage\Kurokage_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/65/Kurokage_Icon_2.png/revision/latest?cb=20231127053631' }
    # --- Nightmare ---
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_BrakeLever_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/bd/NIGHTMARE_TRAIN_CORE_BRAKE_LEVER_PASSIVE_SKILL_1.png/revision/latest?cb=20261106150335' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_Core_Ex01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b6/NIGHTMARE_TRAIN_CORE_EX-SKILL_1.png/revision/latest?cb=20261106150336' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_Core_Ex02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/76/NIGHTMARE_TRAIN_CORE_EX-SKILL_2.png/revision/latest?cb=20261106150337' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_Core_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/66/NIGHTMARE_TRAIN_CORE_PASSIVE_SKILL_1.png/revision/latest?cb=20261106150337' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_EkibenDrone_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/ba/NIGHTMARE_TRAIN_COMMON_BENTO_PASSIVE_SKILL_1.png/revision/latest?cb=20261106150332' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_Monkey_Ex01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/7f/NIGHTMARE_TRAIN_MONKEY_EX-SKILL_1.png/revision/latest?cb=20261106150339' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_Monkey_Ex02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/de/NIGHTMARE_TRAIN_MONKEY_EX-SKILL_2.png/revision/latest?cb=20261106150340' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_Monkey_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e9/NIGHTMARE_TRAIN_MONKEY_PASSIVE_SKILL_1.png/revision/latest?cb=20261106150341' }
    ,@{ Path = 'Icons\boss\Nightmare\SKILLICON_EN0023_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/2a/NIGHTMARE_TRAIN_COMMON_PASSIVE_SKILL_1.png/revision/latest?cb=20261106150333' }
    ,@{ Path = 'Icons\boss\Nightmare\Nightmare_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b0/Nightmare_Train_Core_Icon.png/revision/latest?cb=20261106144517' }
    ,@{ Path = 'Icons\boss\Nightmare\Nightmare_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/52/Nightmare_Train_Core_Icon_2.png/revision/latest?cb=20261106144515' }
    # --- Perorodzilla ---
    ,@{ Path = 'Icons\boss\Perorodzilla\SKILLICON_PEROROZILLA_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/de/PEROROZILLA_EX-SKILL_1.png/revision/latest?cb=20211027164625' }
    ,@{ Path = 'Icons\boss\Perorodzilla\SKILLICON_PEROROZILLA_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f3/PEROROZILLA_EX-SKILL_2.png/revision/latest?cb=20211027164626' }
    ,@{ Path = 'Icons\boss\Perorodzilla\SKILLICON_PEROROZILLA_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/89/PEROROZILLA_EX-SKILL_3.png/revision/latest?cb=20211027164627' }
    ,@{ Path = 'Icons\boss\Perorodzilla\SKILLICON_PEROROZILLA_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/a3/PEROROZILLA_EX-SKILL_4.png/revision/latest?cb=20211027164628' }
    ,@{ Path = 'Icons\boss\Perorodzilla\SKILLICON_PEROROZILLA_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/97/PEROROZILLA_EX-SKILL_5.png/revision/latest?cb=20211027164629' }
    ,@{ Path = 'Icons\boss\Perorodzilla\SKILLICON_PEROROZILLA_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f2/PEROROZILLA_PASSIVE_SKILL_1.png/revision/latest?cb=20260405184148' }
    ,@{ Path = 'Icons\boss\Perorodzilla\Perorodzilla_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/ca/Perorodzilla_Icon.png/revision/latest?cb=20211124160136' }
    ,@{ Path = 'Icons\boss\Perorodzilla\Perorodzilla_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d0/Perorodzilla_Icon_2.png/revision/latest?cb=20220501180706' }
    # --- Set ---
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f0/SET_EX-SKILL_1.png/revision/latest?cb=20240331050300' }
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d1/SET_EX-SKILL_2.png/revision/latest?cb=20240331050311' }
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/69/SET_EX-SKILL_3.png/revision/latest?cb=20240331050321' }
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/1/18/SET_EX-SKILL_4.png/revision/latest?cb=20240331050332' }
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/07/SET_EX-SKILL_5.png/revision/latest?cb=20240331050343' }
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/75/SET_PASSIVE_SKILL_1.png/revision/latest?cb=20240331050354' }
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_Passive02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/08/SET_PASSIVE_SKILL_2.png/revision/latest?cb=20240331050405' }
    ,@{ Path = 'Icons\boss\Set\SKILLICON_EN0008_Passive03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/7e/SET_PASSIVE_SKILL_3.png/revision/latest?cb=20240331050415' }
    ,@{ Path = 'Icons\boss\Set\Set_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b4/Set_Icon.png/revision/latest?cb=20240329110501' }
    ,@{ Path = 'Icons\boss\Set\Set_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/72/Set_Icon_2.png/revision/latest?cb=20240329110502' }
    ,@{ Path = 'Icons\boss\Set\Set_Icon_3.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/1/1a/Set_Icon_3.png/revision/latest?cb=20240329110503' }
    # --- Shiro ---
    ,@{ Path = 'Icons\boss\Shiro\SKILLICON_SHIROKURO_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/df/SHIRO_%26_KURO_EX-SKILL_1.png/revision/latest?cb=20211016060934' }
    ,@{ Path = 'Icons\boss\Shiro\SKILLICON_SHIROKURO_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d0/SHIRO_%26_KURO_EX-SKILL_2.png/revision/latest?cb=20211016060935' }
    ,@{ Path = 'Icons\boss\Shiro\SKILLICON_SHIROKURO_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/52/SHIRO_%26_KURO_EX-SKILL_3.png/revision/latest?cb=20211016060937' }
    ,@{ Path = 'Icons\boss\Shiro\SKILLICON_SHIROKURO_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e9/SHIRO_%26_KURO_EX-SKILL_4.png/revision/latest?cb=20231101073907' }
    ,@{ Path = 'Icons\boss\Shiro\SKILLICON_SHIROKURO_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/3/33/SHIRO_%26_KURO_PASSIVE_SKILL_1.png/revision/latest?cb=20231101073907' }
    ,@{ Path = 'Icons\boss\Shiro\Shiro_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f1/Shiro_Icon.png/revision/latest?cb=20210815152038' }
    ,@{ Path = 'Icons\boss\Shiro\Shiro_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/fa/Shiro_Icon_2.png/revision/latest?cb=20220315163846' }
    # --- Tiphareth ---
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b3/TIPHARETH_EX-SKILL_1.png/revision/latest?cb=20250505164953' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c0/TIPHARETH_EX-SKILL_3.png/revision/latest?cb=20250505164954' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_EXSKILL04.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/0c/TIPHARETH_EX-SKILL_4.png/revision/latest?cb=20250505164955' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_EXSKILL05.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c2/TIPHARETH_EX-SKILL_5.png/revision/latest?cb=20250505164956' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_EXSKILL06.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/5/59/TIPHARETH_EX-SKILL_6.png/revision/latest?cb=20250505164957' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_PassiveSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/4/4f/TIPHARETH_PASSIVE_SKILL_1.png/revision/latest?cb=20250505164958' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_PassiveSKILL01_SubCore.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/03/TIPHARETH_SUBCORE_PASSIVE_SKILL_1.png/revision/latest?cb=20250505165001' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_PassiveSKILL02_SubCore.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/bb/TIPHARETH_SUBCORE_PASSIVE_SKILL_2.png/revision/latest?cb=20250505165002' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_PassiveSKILL03_SubCore.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/82/TIPHARETH_SUBCORE_PASSIVE_SKILL_3.png/revision/latest?cb=20250505165003' }
    ,@{ Path = 'Icons\boss\Tiphareth\SKILLICON_EN0011_PassiveSKILL99.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/62/TIPHARETH_PASSIVE_SKILL_2.png/revision/latest?cb=20250505164959' }
    ,@{ Path = 'Icons\boss\Tiphareth\Tiphareth_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/88/Tiphareth_Icon.png/revision/latest?cb=20250423031102' }
    # --- Yesod ---
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_BlueCore_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/6a/YESOD_BLUE_CORE_PASSIVE_SKILL_1.png/revision/latest?cb=20251107064157' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/66/YESOD_EX-SKILL_1.png/revision/latest?cb=20251107064158' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_EXSKILL02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/eb/YESOD_EX-SKILL_2.png/revision/latest?cb=20251107064159' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_EXSKILL03.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/89/YESOD_EX-SKILL_3.png/revision/latest?cb=20251107064200' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_Insane_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f1/YESOD_INSANE_PASSIVE_SKILL_1.png/revision/latest?cb=20251107064201' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_Insane_Passive02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/7/7d/YESOD_INSANE_PASSIVE_SKILL_2.png/revision/latest?cb=20251107064202' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/0/06/YESOD_PASSIVE_SKILL_1.png/revision/latest?cb=20251107064203' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_Passive02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/b7/YESOD_PASSIVE_SKILL_2.png/revision/latest?cb=20251107064204' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_RedCore_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/e/e7/YESOD_RED_CORE_PASSIVE_SKILL_1.png/revision/latest?cb=20251107064205' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_RightHand_EXSKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/2/29/YESOD_RIGHT_HAND_EX-SKILL_1.png/revision/latest?cb=20251107064206' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_RightHand_Passive01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/6/61/YESOD_RIGHT_HAND_PASSIVE_SKILL_1.png/revision/latest?cb=20251107064207' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_RightHand_Passive02.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/93/YESOD_RIGHT_HAND_PASSIVE_SKILL_2.png/revision/latest?cb=20251107064208' }
    ,@{ Path = 'Icons\boss\Yesod\SKILLICON_EN0013_SupportDrone.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/b/bf/YESOD_SUPPORT_DRONE.png/revision/latest?cb=20251107064209' }
    ,@{ Path = 'Icons\boss\Yesod\Yesod_Icon.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c1/Yesod_Icon.png/revision/latest?cb=20251030095414' }
    ,@{ Path = 'Icons\boss\Yesod\Yesod_Icon_2.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/c4/Yesod_Icon_2.png/revision/latest?cb=20251030095451' }
)

Log '=== All boss icons: start ==='
$ok = 0; $skip = 0; $fail = 0
foreach ($it in $items) {
    $dest = Join-Path $root $it.Path
    New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
    if (Test-Path $dest) {
        if (Test-Webp $dest) {
            Log ('SKIP (already valid): ' + $it.Path)
            $skip++
            continue
        }
        $bak = Join-Path $oldDir (($it.Path -replace '\\','_') + '.' + (Get-Date -Format 'yyyyMMddHHmmss') + '.bak')
        Move-Item -Path $dest -Destination $bak -Force
        Log ('MOVED invalid existing file to _old: ' + $it.Path)
    }
    try {
        $tmp = Join-Path $env:TEMP ('bossicon_' + [System.IO.Path]::GetRandomFileName() + '.tmp')
        Invoke-WebRequest -Uri $it.Url -OutFile $tmp -UseBasicParsing -TimeoutSec 60
        if (-not (Test-Webp $tmp)) { throw 'Downloaded content is not a valid WebP file.' }
        $size = (Get-Item $tmp).Length
        Move-Item -Path $tmp -Destination $dest -Force
        Log ('OK: ' + $it.Path + ' (' + $size + ' bytes)')
        $ok++
    } catch {
        Log ('FAIL: ' + $it.Path + ' - ' + $_.Exception.Message)
        $fail++
    }
}
Log ('DONE. Downloaded: ' + $ok + ' | Skipped: ' + $skip + ' | Failed: ' + $fail)
Log '=== All boss icons: end ==='
