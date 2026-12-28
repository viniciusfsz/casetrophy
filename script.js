import fs from "node:fs";

const BASE_GAMES = [
  { key: "CS2", label: "Counter-Strike 2", steamId: 730, local: "assets/cs2.png" },
  { key: "DOTA2", label: "Dota 2", steamId: 570, local: "assets/dota2.png" },
  { key: "PUBG", label: "PUBG: BATTLEGROUNDS", steamId: 578080, local: "assets/pubg.png" },
  { key: "POE2", label: "Path of Exile 2", steamId: 2694490, local: "assets/poe2.png" },
  { key: "REQ9", label: "Resident Evil Requiem", steamId: 3764200, local: "assets/req9.png" },
  { key: "BF6", label: "Battlefield 6", steamId: 2807960, local: "assets/bf6.png" },
  { key: "MHWILDS", label: "Monster Hunter Wilds", steamId: 2246340, local: "assets/mhwilds.png" },
  { key: "FH6", label: "Forza Horizon 6", steamId: 2483190, local: "assets/fh6.png" },
  { key: "PHANTOMBLADE", label: "Phantom Blade Zero", steamId: 3107430, local: "assets/phantomblade.png" },
  { key: "PRAGMATA", label: "PRAGMATA", steamId: 3357950, local: "assets/pragmata.png" },
  { key: "SLAYTHESPIRE2", label: "Slay the Spire 2", steamId: 2868840, local: "assets/slaythespire2.png" },
  { key: "ARCRAIDERS", label: "ARC Raiders", steamId: 1808500, local: "assets/arcraiders.png" },
  { key: "MARVELRIVALS", label: "Marvel Rivals", steamId: 2767030, local: "assets/marvelrivals.png" },
  { key: "HELLDIVERS2", label: "HELLDIVERS 2", steamId: 553850, local: "assets/helldivers2.png" },
  { key: "WUKONG", label: "Black Myth: Wukong", steamId: 2358720, local: "assets/wukong.png" },
  { key: "EXPEDITION33", label: "Clair Obscur: Expedition 33", steamId: 1903340, local: "assets/expedition33.png" },
  { key: "SPLITFICTION", label: "Split Fiction", steamId: 2001120, local: "assets/splitfiction.png" },
  { key: "KCD2", label: "Kingdom Come: Deliverance II", steamId: 1771300, local: "assets/kcd2.png" },
  { key: "BORDERLANDS4", label: "Borderlands 4", steamId: 1285190, local: "assets/borderlands4.png" },
  { key: "DEADLOCK", label: "Deadlock", steamId: 1422450, local: "assets/deadlock.png" },
  { key: "GTA5ENH", label: "Grand Theft Auto V Enhanced", steamId: 3240220, local: "assets/gta5enh.png" },
  { key: "DOW4", label: "Warhammer 40,000: Dawn of War IV", steamId: 2272360, local: "assets/dow4.png" },
  { key: "RDR2", label: "Red Dead Redemption 2", steamId: 1174180, local: "assets/rdr2.png" },
  { key: "RDR1", label: "Red Dead Redemption", steamId: 2668510, local: "assets/rdr1.png" },
  { key: "GTA5", label: "Grand Theft Auto V", steamId: 271590, local: "assets/gta5.png" },
  { key: "GTA4", label: "Grand Theft Auto IV: The Complete Edition", steamId: 12210, local: "assets/gta4.png" },
  { key: "CP2077", label: "Cyberpunk 2077", steamId: 1091500, local: "assets/cp2077.png" },
  { key: "WITCHER3", label: "The Witcher 3: Wild Hunt", steamId: 292030, local: "assets/witcher3.png" },
  { key: "TLOU1", label: "The Last of Us Part I", steamId: 1888930, local: "assets/tlou1.png" },
  { key: "TLOU2", label: "The Last of Us Part II Remastered", steamId: 2531310, local: "assets/tlou2.png" },
  { key: "GOWR", label: "God of War Ragnarök", steamId: 2322010, local: "assets/gowr.png" },
  { key: "GOW2018", label: "God of War (2018)", steamId: 1593500, local: "assets/gow2018.png" },
  { key: "GOT", label: "Ghost of Tsushima Director's Cut", steamId: 2215430, local: "assets/got.png" },
  { key: "SPIDERMAN2", label: "Marvel's Spider-Man 2", steamId: 2651280, local: "assets/spiderman2.png" },
  { key: "SPIDERMAN_REM", label: "Marvel's Spider-Man Remastered", steamId: 1817070, local: "assets/spiderman_rem.png" },
  { key: "MILES_MORALES", label: "Marvel's Spider-Man: Miles Morales", steamId: 1817190, local: "assets/miles_morales.png" },
  { key: "DEATHSTRANDING", label: "Death Stranding Director's Cut", steamId: 1850570, local: "assets/deathstranding.png" },
  { key: "CONTROL", label: "Control Ultimate Edition", steamId: 870780, local: "assets/control.png" },
  { key: "DAYS_GONE", label: "Days Gone", steamId: 1259420, local: "assets/days_gone.png" },
  { key: "HORIZON_FW", label: "Horizon Forbidden West Complete Edition", steamId: 2420110, local: "assets/horizon_fw.png" },
  { key: "RE2R", label: "Resident Evil 2", steamId: 883710, local: "assets/re2r.png" },
  { key: "RE3R", label: "Resident Evil 3", steamId: 952060, local: "assets/re3r.png" },
  { key: "RE4", label: "Resident Evil 4", steamId: 2050650, local: "assets/re4.png" },
  { key: "RE5", label: "Resident Evil 5", steamId: 21690, local: "assets/re5.png" },
  { key: "RE6", label: "Resident Evil 6", steamId: 221040, local: "assets/re6.png" },
  { key: "RE7", label: "Resident Evil 7 Biohazard", steamId: 418370, local: "assets/re7.png" },
  { key: "RE8", label: "Resident Evil Village", steamId: 1196590, local: "assets/re8.png" },
  { key: "SH2R", label: "SILENT HILL 2", steamId: 2124490, local: "assets/sh2r.png" },
  { key: "ALANWAKE2", label: "Alan Wake 2", steamId: 108710, local: "assets/alanwake2.png" },
  { key: "LETHAL_COMPANY", label: "Lethal Company", steamId: 1966720, local: "assets/lethal_company.png" },
  { key: "PHASMOPHOBIA", label: "Phasmophobia", steamId: 739630, local: "assets/phasmophobia.png" },
  { key: "ELDENRING", label: "Elden Ring", steamId: 1245620, local: "assets/eldenring.png" },
  { key: "BG3", label: "Baldur's Gate 3", steamId: 1086940, local: "assets/bg3.png" },
  { key: "SKYRIM", label: "The Elder Scrolls V: Skyrim Special Edition", steamId: 489830, local: "assets/skyrim.png" },
  { key: "SEKIRO", label: "Sekiro: Shadows Die Twice", steamId: 814380, local: "assets/sekiro.png" },
  { key: "DS3", label: "Dark Souls III", steamId: 374320, local: "assets/ds3.png" },
  { key: "DS1R", label: "DARK SOULS: REMASTERED", steamId: 570940, local: "assets/ds1r.png" },
  { key: "LIES_OF_P", label: "Lies of P", steamId: 1627720, local: "assets/lies_of_p.png" },
  { key: "ARMOREDCORE6", label: "ARMORED CORE VI FIRES OF RUBICON", steamId: 1888160, local: "assets/ac6.png" },
  { key: "P5R", label: "Persona 5 Royal", steamId: 1687950, local: "assets/p5r.png" },
  { key: "MH_WORLD", label: "Monster Hunter: World", steamId: 582010, local: "assets/mh_world.png" },
  { key: "HOLLOWKNIGHT", label: "Hollow Knight", steamId: 367520, local: "assets/hollowknight.png" },
  { key: "HADES2", label: "Hades II", steamId: 1145350, local: "assets/hades2.png" },
  { key: "HADES1", label: "Hades", steamId: 1145360, local: "assets/hades1.png" },
  { key: "STARDEW", label: "Stardew Valley", steamId: 413150, local: "assets/stardew.png" },
  { key: "TERRARIA", label: "Terraria", steamId: 105600, local: "assets/terraria.png" },
  { key: "RUST", label: "Rust", steamId: 252490, local: "assets/rust.png" },
  { key: "ARK_ASA", label: "ARK: Survival Ascended", steamId: 2399830, local: "assets/ark_asa.png" },
  { key: "PALWORLD", label: "Palworld", steamId: 1623730, local: "assets/palworld.png" },
  { key: "SONSOFTHEFOREST", label: "Sons Of The Forest", steamId: 1326470, local: "assets/sotf.png" },
  { key: "VALHEIM", label: "Valheim", steamId: 892970, local: "assets/valheim.png" },
  { key: "WARFRAME", label: "Warframe", steamId: 230410, local: "assets/warframe.png" },
  { key: "WARTHUNDER", label: "War Thunder", steamId: 236390, local: "assets/warthunder.png" },
  { key: "APEX", label: "Apex Legends", steamId: 1172470, local: "assets/apex.png" },
  { key: "ROCKETLEAGUE", label: "Rocket League", steamId: 252950, local: "assets/rocketleague.png" },
  { key: "ETS2", label: "Euro Truck Simulator 2", steamId: 227300, local: "assets/ets2.png" },
  { key: "DBD", label: "Dead by Daylight", steamId: 381210, local: "assets/dbd.png" },
  { key: "BALATRO", label: "Balatro", steamId: 2379780, local: "assets/balatro.png" },
  { key: "VAMPIRESURVIVORS", label: "Vampire Survivors", steamId: 1794680, local: "assets/vampire_survivors.png" },
  { key: "DEEP_ROCK", label: "Deep Rock Galactic", steamId: 548430, local: "assets/deep_rock.png" },
  { key: "RAINBOW_SIX", label: "Tom Clancy's Rainbow Six Siege", steamId: 359550, local: "assets/r6.png" },
];

// Se você tiver um arquivo steam_apps.json local (ex: [{ appid, name }]), ele prioriza nomes reais.
let steamDump = [];
if (fs.existsSync("./steam_apps.json")) {
  steamDump = JSON.parse(fs.readFileSync("./steam_apps.json", "utf8"));
}

const catalog = BASE_GAMES.map((g) => ({
  ...g,
  fallback: `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${g.steamId}/header.jpg`,
  cover: g.local || `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${g.steamId}/header.jpg`,
}));

const usedIds = new Set(catalog.map((g) => Number(g.steamId)));

for (const item of steamDump) {
  if (catalog.length >= 1000) break;
  const appId = Number(item.appid ?? item.app_id);
  const name = String(item.name || "").trim();
  if (!appId || !name || usedIds.has(appId)) continue;
  usedIds.add(appId);
  catalog.push({
    key: `STEAM_${appId}`,
    label: name,
    steamId: appId,
    local: null,
    fallback: `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`,
    cover: `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`,
  });
}

fs.writeFileSync("./games-catalog.json", JSON.stringify(catalog, null, 2));
console.log(`Gerados ${catalog.length} jogos em games-catalog.json`);
