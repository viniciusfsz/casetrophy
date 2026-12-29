const SUPABASE_URL = "https://gqkwgewrrkeqjtdxfbjx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_5qyXR_WmWqBvjonPgMzBbQ_Z1M34TYM";
const STORAGE_MEDIA_BUCKET = "post-media";

const STORAGE_USERS_KEY = "trophycase_users_v2";
const STORAGE_SESSION_KEY = "trophycase_session_v2";
const STORAGE_FORCE_LOCAL_KEY = "trophycase_force_local_v1";
const STORAGE_ACTIVE_TAB_KEY = "trophycase_active_tab_v1";
const STORAGE_USER_CACHE_KEY = "trophycase_user_cache_v1";
const STORAGE_POSTS_KEY = "trophycase_posts_v1";

const EMOTE_LIST = ["🏆", "🔥", "🎮", "💀", "😂", "👏", "💯", "⚡", "👑", "🤯", "🫡", "❤️", "🎯", "🕹️", "💎", "😮‍💨"];

const COMPLETED_STATUSES = new Set(["PLATINUM", "STORY", "HUNDRED"]);

const STATUS_LABELS = {
  PLATINUM: "🏆 Platina",
  STORY: "✅ Zerado (História)",
  FUN: "⭐ Apenas Favorito",
  HUNDRED: "💯 100% Conquistas",
};

function makeCharFallback(initials, bg1, bg2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="240" height="240" rx="28" fill="url(#g)"/><circle cx="120" cy="92" r="42" fill="rgba(255,255,255,0.22)"/><path d="M44 218c8-44 40-68 76-68s68 24 76 68" fill="rgba(255,255,255,0.22)"/><text x="120" y="212" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#fff">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const AVATAR_PRESETS = [
  { key: "JOEL", label: "Joel (TLOU I)", gameKey: "TLOU1", src: "assets/chars/joel.png", fallback: makeCharFallback("JM", "#2d4a3e", "#0e1915") },
  { key: "ELLIE", label: "Ellie (TLOU II)", gameKey: "TLOU2", src: "assets/chars/ellie.png", fallback: makeCharFallback("EW", "#59222b", "#1d0b0e") },
  { key: "ARTHUR", label: "Arthur (RDR 2)", gameKey: "RDR2", src: "assets/chars/arthur.png", fallback: makeCharFallback("AM", "#6b3e1e", "#1f1209") },
  { key: "JOHN", label: "John (RDR 1)", gameKey: "RDR1", src: "assets/chars/john.png", fallback: makeCharFallback("JM", "#4f3422", "#1a1009") },
  { key: "CJ", label: "CJ (GTA SA)", gameKey: "GTASA", src: "assets/chars/cj.png", fallback: makeCharFallback("CJ", "#22577a", "#0d1f2d") },
  { key: "TOMMY", label: "Tommy (Vice City)", gameKey: "GTAVC", src: "assets/chars/tommy.png", fallback: makeCharFallback("TV", "#b5179e", "#2b0933") },
  { key: "CLAUDE", label: "Claude (GTA III)", gameKey: "GTA3", src: "assets/chars/claude.png", fallback: makeCharFallback("CL", "#3b4252", "#11141a") },
  { key: "NIKO", label: "Niko (GTA IV)", gameKey: "GTA4", src: "assets/chars/niko.png", fallback: makeCharFallback("NB", "#4c566a", "#141820") },
  { key: "MICHAEL", label: "Michael (GTA V)", gameKey: "GTA5", src: "assets/chars/michael.png", fallback: makeCharFallback("MD", "#2b5876", "#0f1c26") },
  { key: "GERALT", label: "Geralt (Witcher 3)", gameKey: "WITCHER3", src: "assets/chars/geralt.png", fallback: makeCharFallback("GW", "#3a3f4b", "#13161c") },
  { key: "V", label: "V (Cyberpunk)", gameKey: "CP2077", src: "assets/chars/v.png", fallback: makeCharFallback("V", "#f7d51d", "#292204") },
  { key: "KRATOS", label: "Kratos (GoW)", gameKey: "GOWR", src: "assets/chars/kratos.png", fallback: makeCharFallback("KR", "#8b1e24", "#240709") },
  { key: "PETER", label: "Peter Parker", gameKey: "SPIDERMAN2", src: "assets/chars/peter.png", fallback: makeCharFallback("PP", "#b91c1c", "#1d0707") },
  { key: "JIN", label: "Jin (Tsushima)", gameKey: "GOT", src: "assets/chars/jin.png", fallback: makeCharFallback("JS", "#991b1b", "#1c0808") },
  { key: "LEON", label: "Leon (RE4)", gameKey: "RE4", src: "assets/chars/leon.png", fallback: makeCharFallback("LK", "#1f2937", "#0b0f17") },
  { key: "DOVAHKIIN", label: "Dovahkiin (Skyrim)", gameKey: "SKYRIM", src: "assets/chars/dovahkiin.png", fallback: makeCharFallback("DB", "#374151", "#111827") },
];

const AVATAR_MAP = Object.fromEntries(AVATAR_PRESETS.map((a) => [a.key, a]));

const GAME_CATALOG = [
  { key: "CS2", label: "Counter-Strike 2", steamId: 730, local: "assets/cs2.png" },
  { key: "DOTA2", label: "Dota 2", steamId: 570, local: "assets/dota2.png" },
  { key: "PUBG", label: "PUBG: BATTLEGROUNDS", steamId: 578080, local: "assets/pubg.png" },
  { key: "POE2", label: "Path of Exile 2", steamId: 2694490, local: "assets/poe2.png" },
  { key: "REQ9", label: "Resident Evil Requiem", steamId: 3764200, local: "assets/req9.png" },
  { key: "BF6", label: "Battlefield 6", steamId: 2807960, local: "assets/bf6.png" },
  { key: "MHWILDS", label: "Monster Hunter Wilds", steamId: 2246340, local: "assets/mhwilds.png" },
  {
    key: "FH6",
    label: "Forza Horizon 6",
    steamId: 2483190,
    local: "assets/fh6.png",
    fallback: "https://cdn.cloudflare.steamstatic.com/steam/apps/2483190/header.jpg",
    fallback2: "https://cdn.cloudflare.steamstatic.com/steam/apps/2483190/capsule_616x353.jpg",
  },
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
  { key: "UNCHARTED_LOTC", label: "UNCHARTED: Legacy of Thieves Collection", steamId: 1659420, local: "assets/uncharted_lotc.png" },
  { key: "UNCHARTED_1", label: "Uncharted: Drake's Fortune", steamId: null, local: "assets/uncharted1.png" },
  { key: "UNCHARTED_2", label: "Uncharted 2: Among Thieves", steamId: null, local: "assets/uncharted2.png" },
  { key: "UNCHARTED_3", label: "Uncharted 3: Drake's Deception", steamId: null, local: "assets/uncharted3.png" },
  { key: "UNCHARTED_4", label: "Uncharted 4: A Thief's End", steamId: 1659420, local: "assets/uncharted4.png" },
  { key: "UNCHARTED_LL", label: "Uncharted: The Lost Legacy", steamId: 1659420, local: "assets/uncharted_ll.png" },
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
  { key: "TEAM_FORTRESS_2", label: "Team Fortress 2", steamId: 440, local: "assets/tf2.png" },
  { key: "LEFT4DEAD2", label: "Left 4 Dead 2", steamId: 550, local: "assets/l4d2.png" },
  { key: "PORTAL2", label: "Portal 2", steamId: 620, local: "assets/portal2.png" },
  { key: "GARRYS_MOD", label: "Garry's Mod", steamId: 4000, local: "assets/gmod.png" },
  { key: "PAYDAY2", label: "PAYDAY 2", steamId: 218620, local: "assets/payday2.png" },
  { key: "OVERWATCH2", label: "Overwatch 2", steamId: 2357570, local: "assets/ow2.png" },
  { key: "COD_HQ", label: "Call of Duty", steamId: 1938090, local: "assets/cod.png" },
  { key: "DOOM_ETERNAL", label: "DOOM Eternal", steamId: 782330, local: "assets/doom_eternal.png" },
  { key: "DOOM_DARK_AGES", label: "DOOM: The Dark Ages", steamId: 3017860, local: "assets/doom_dark_ages.png" },
  { key: "HALO_MCC", label: "Halo: The Master Chief Collection", steamId: 976730, local: "assets/halo_mcc.png" },
  { key: "ULTRAKILL", label: "ULTRAKILL", steamId: 1229490, local: "assets/ultrakill.png" },
  { key: "READY_OR_NOT", label: "Ready or Not", steamId: 1144200, local: "assets/ready_or_not.png" },
  { key: "ESCAPE_FROM_DUCKOV", label: "Escape from Duckov", steamId: 3167020, local: "assets/duckov.png" },
  { key: "FALLOUT_NV", label: "Fallout: New Vegas", steamId: 22380, local: "assets/fnv.png" },
  { key: "FALLOUT4", label: "Fallout 4", steamId: 377160, local: "assets/fo4.png" },
  { key: "CIV6", label: "Sid Meier's Civilization VI", steamId: 289070, local: "assets/civ6.png" },
  { key: "CIV7", label: "Sid Meier's Civilization VII", steamId: 1295660, local: "assets/civ7.png" },
  { key: "HOI4", label: "Hearts of Iron IV", steamId: 394360, local: "assets/hoi4.png" },
  { key: "RIMWORLD", label: "RimWorld", steamId: 294100, local: "assets/rimworld.png" },
  { key: "FACTORIO", label: "Factorio", steamId: 427520, local: "assets/factorio.png" },
  { key: "SATISFACTORY", label: "Satisfactory", steamId: 526870, local: "assets/satisfactory.png" },
  { key: "PROJECT_ZOMBOID", label: "Project Zomboid", steamId: 108600, local: "assets/pz.png" },
  { key: "SUBNAUTICA", label: "Subnautica", steamId: 264710, local: "assets/subnautica.png" },
  { key: "NO_MANS_SKY", label: "No Man's Sky", steamId: 275850, local: "assets/nms.png" },
  { key: "YAKUZA0", label: "Yakuza 0", steamId: 638970, local: "assets/yakuza0.png" },
  { key: "LIKE_A_DRAGON_IW", label: "Like a Dragon: Infinite Wealth", steamId: 2072450, local: "assets/lad_iw.png" },
  { key: "METAPHOR", label: "Metaphor: ReFantazio", steamId: 2679460, local: "assets/metaphor.png" },
  { key: "TEKKEN8", label: "TEKKEN 8", steamId: 1778820, local: "assets/tekken8.png" },
  { key: "SF6", label: "Street Fighter 6", steamId: 1364780, local: "assets/sf6.png" },
  { key: "MK1", label: "Mortal Kombat 1", steamId: 1971870, local: "assets/mk1.png" },
  { key: "ASSETTO_CORSA", label: "Assetto Corsa", steamId: 244210, local: "assets/ac.png" },
  { key: "FH5", label: "Forza Horizon 5", steamId: 1551360, local: "assets/fh5.png" },
  { key: "EA_FC_26", label: "EA SPORTS FC 26", steamId: 3405690, local: "assets/fc26.png" },
  { key: "SILKSONG", label: "Hollow Knight: Silksong", steamId: 1030300, local: "assets/silksong.png" },
  { key: "CELESTE", label: "Celeste", steamId: 504230, local: "assets/celeste.png" },
  { key: "OUTER_WILDS", label: "Outer Wilds", steamId: 753640, local: "assets/outer_wilds.png" },
  { key: "IT_TAKES_TWO", label: "It Takes Two", steamId: 1426210, local: "assets/it_takes_two.png" },
  { key: "CUPHEAD", label: "Cuphead", steamId: 268910, local: "assets/cuphead.png" },
  { key: "REPO", label: "R.E.P.O.", steamId: 3241660, local: "assets/repo.png" },
  { key: "PEAK", label: "PEAK", steamId: 3527290, local: "assets/peak.png" },
  { key: "SCHEDULE1", label: "Schedule I", steamId: 3164500, local: "assets/schedule1.png" },
  { key: "BLUE_PRINCE", label: "Blue Prince", steamId: 1569580, local: "assets/blue_prince.png" },
].map((g) => {
  const steamHeader = g.steamId
    ? `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${g.steamId}/header.jpg`
    : "";
  const fallback = g.fallback || steamHeader;
  const fallback2 = g.fallback2 || "";
  return {
    ...g,
    fallback,
    fallback2,
    cover: g.local || fallback,
  };
});

const GAME_MAP = Object.fromEntries(GAME_CATALOG.map((g) => [g.key, g]));

const hasSupabaseConfig =
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.trim().length > 0 &&
  Boolean(window.supabase?.createClient);

const sbClient = hasSupabaseConfig
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: window.localStorage,
      },
    })
  : null;

function isLocalForced() {
  return localStorage.getItem(STORAGE_FORCE_LOCAL_KEY) === "1";
}

function getActiveSupabase() {
  return sbClient && !isLocalForced() ? sbClient : null;
}

let activeSessionState = {
  mode: getActiveSupabase() ? "supabase" : "local",
  user: null,
  games: [],
};

let communityProfiles = [];
let selectedStoryProfileId = null;
let pendingDraftRegister = null;
let isSubmittingGame = false;
let isPublishingPost = false;
let feedPosts = [];
let lastFeedSignature = "";
let draftMedia = { type: null, url: "", isDataUrl: false, file: null };

function writeUserCache(mode, user) {
  if (!user) return;
  localStorage.setItem(STORAGE_USER_CACHE_KEY, JSON.stringify({ mode, user }));
}

function readUserCache() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USER_CACHE_KEY) || "null");
  } catch {
    return null;
  }
}

function clearBootClasses() {
  const root = document.documentElement;
  root.classList.remove(
    "tc-boot-auth",
    "tc-boot-guest",
    "tc-boot-social",
    "tc-boot-profile",
    "tc-boot-achievements",
    "tc-boot-settings"
  );
}

function isCompletedGame(g) {
  return COMPLETED_STATUSES.has(g?.status);
}

function resolveGameEntry(gameKey, title = "", cover = "") {
  if (GAME_MAP[gameKey]) return GAME_MAP[gameKey];
  return {
    key: gameKey || "GAME",
    label: title || gameKey || "Jogo",
    local: null,
    fallback: cover || "",
    fallback2: "",
    cover: cover || "",
  };
}

function setFeedback(elId, message, type = "error") {
  const el = document.getElementById(elId);
  if (!el) return;
  if (!message) {
    el.textContent = "";
    el.className = "auth-feedback hidden";
    return;
  }
  el.textContent = message;
  el.className = `auth-feedback ${type}`;
}

function setAuthFeedback(message, type = "error", showLocalFallback = false) {
  setFeedback("auth-feedback", message, type);
  const fallbackBtn = document.getElementById("btn-local-fallback");
  if (fallbackBtn) fallbackBtn.classList.toggle("hidden", !showLocalFallback);
}

function setFeedFeedback(message, type = "error") {
  setFeedback("feed-feedback", message, type);
}

function setSettingsFeedback(message, type = "error") {
  setFeedback("settings-feedback", message, type);
}

function setPostFeedback(message, type = "error") {
  setFeedback("post-feedback", message, type);
}

function isRateLimitError(error) {
  const msg = String(error?.message || error || "").toLowerCase();
  return error?.status === 429 || msg.includes("rate limit") || msg.includes("too many requests");
}

function formatAuthError(error) {
  if (isRateLimitError(error)) {
    return "Limite de envio de e-mails atingido no Supabase. Desative 'Confirm email' em Authentication > Providers > Email ou use o modo local.";
  }
  return error?.message || "Não foi possível concluir a autenticação.";
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

function escapeAttr(text) {
  return escapeHtml(text).replace(/"/g, "&quot;");
}

function isSafeMediaUrl(url) {
  if (!url) return false;
  if (/^(data|blob):(image|video)\//i.test(url)) return true;
  try {
    const parsed = new URL(url, window.location.origin);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function detectMediaTypeFromUrl(url) {
  const clean = String(url || "").split("?")[0].toLowerCase();
  if (/\.(mp4|webm|mov|m4v|ogg)(\b|$)/.test(clean) || /^(data|blob):video\//i.test(url)) {
    return "video";
  }
  return "image";
}

function handleFeedVideoError(videoEl) {
  if (!videoEl) return;
  const src = videoEl.dataset.src || "";
  const retries = Number(videoEl.dataset.retries || "0");

  if (src && !src.startsWith("blob:") && !src.startsWith("data:") && retries < 1) {
    videoEl.dataset.retries = String(retries + 1);
    const sep = src.includes("?") ? "&" : "?";
    videoEl.src = `${src}${sep}_r=${Date.now()}`;
    videoEl.load();
    return;
  }

  const container = videoEl.parentElement;
  if (!container) return;
  const safeHref = src && !src.startsWith("blob:") ? escapeAttr(src) : "";
  container.innerHTML = `
    <div class="post-media-fallback">
      <span>Vídeo indisponível após recarregar a página.</span>
      ${safeHref ? `<a class="nav-btn" href="${safeHref}" target="_blank" rel="noopener noreferrer">Abrir vídeo</a>` : ""}
    </div>
  `;
}

/* ===== PLAYER CUSTOMIZADO DE VÍDEO ===== */
function tcFormatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function tcTogglePlay(video) {
  const player = video.closest("[data-video-player]");
  const btn = player?.querySelector(".tc-play");
  if (video.paused) {
    document.querySelectorAll("[data-video-player] video").forEach((other) => {
      if (other !== video && !other.paused) {
        other.pause();
        const ob = other.closest("[data-video-player]")?.querySelector(".tc-play");
        if (ob) ob.textContent = "▶";
      }
    });
    video.play().catch(() => {});
    if (btn) btn.textContent = "❚❚";
  } else {
    video.pause();
    if (btn) btn.textContent = "▶";
  }
}

function tcTogglePlayBtn(btn) {
  const video = btn.closest("[data-video-player]")?.querySelector("video");
  if (video) tcTogglePlay(video);
}

function tcToggleMute(btn) {
  const video = btn.closest("[data-video-player]")?.querySelector("video");
  if (!video) return;
  video.muted = !video.muted;
  btn.textContent = video.muted ? "🔇" : "🔊";
}

function tcCycleSpeed(btn) {
  const video = btn.closest("[data-video-player]")?.querySelector("video");
  if (!video) return;
  const speeds = [1, 1.25, 1.5, 2];
  const next = speeds[(speeds.indexOf(video.playbackRate) + 1) % speeds.length];
  video.playbackRate = next;
  btn.textContent = `${next}x`;
}

function tcFullscreen(btn) {
  const player = btn.closest("[data-video-player]");
  if (!player) return;
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
  } else {
    player.requestFullscreen?.().catch(() => {});
  }
}

function tcUpdatePlayerTime(video) {
  const player = video.closest("[data-video-player]");
  if (!player) return;
  const seek = player.querySelector(".tc-seek");
  const time = player.querySelector(".tc-time");
  if (seek && video.duration) seek.value = String((video.currentTime / video.duration) * 100);
  if (time) time.textContent = `${tcFormatTime(video.currentTime)} / ${tcFormatTime(video.duration)}`;
}

document.addEventListener("loadedmetadata", (e) => {
  if (e.target instanceof HTMLVideoElement) tcUpdatePlayerTime(e.target);
}, true);

document.addEventListener("timeupdate", (e) => {
  if (e.target instanceof HTMLVideoElement) tcUpdatePlayerTime(e.target);
}, true);

document.addEventListener("ended", (e) => {
  const video = e.target;
  if (!(video instanceof HTMLVideoElement)) return;
  const btn = video.closest("[data-video-player]")?.querySelector(".tc-play");
  if (btn) btn.textContent = "▶";
}, true);

document.addEventListener("input", (e) => {
  const seek = e.target;
  if (!seek.classList?.contains("tc-seek")) return;
  const video = seek.closest("[data-video-player]")?.querySelector("video");
  if (video && video.duration) {
    video.currentTime = (Number(seek.value) / 100) * video.duration;
  }
});

function renderEmotePicker() {
  const picker = document.getElementById("emote-picker");
  if (!picker) return;
  picker.innerHTML = EMOTE_LIST.map(
    (e) => `<button type="button" class="emote-btn" onclick="insertEmote('${escapeAttr(e)}')">${e}</button>`
  ).join("");
}

function toggleEmotePicker() {
  document.getElementById("emote-picker")?.classList.toggle("hidden");
}

function insertEmote(emote) {
  const ta = document.getElementById("post-text");
  if (!ta) return;
  const start = ta.selectionStart ?? ta.value.length;
  const end = ta.selectionEnd ?? ta.value.length;
  ta.value = ta.value.slice(0, start) + emote + ta.value.slice(end);
  ta.focus();
  const nextPos = start + emote.length;
  ta.setSelectionRange(nextPos, nextPos);
}

function renderDraftMediaPreview() {
  const box = document.getElementById("post-media-preview");
  const clearBtn = document.getElementById("btn-clear-media");
  if (!box) return;

  if (!draftMedia.url || !isSafeMediaUrl(draftMedia.url)) {
    box.classList.add("hidden");
    box.innerHTML = "";
    clearBtn?.classList.add("hidden");
    return;
  }

  clearBtn?.classList.remove("hidden");
  box.classList.remove("hidden");
  if (draftMedia.type === "video") {
    box.innerHTML = `<video src="${escapeAttr(draftMedia.url)}" controls playsinline preload="metadata"></video>`;
  } else {
    box.innerHTML = `<img src="${escapeAttr(draftMedia.url)}" alt="Prévia da publicação">`;
  }
}

function handlePostFileChange(kind) {
  setPostFeedback("");
  const input = document.getElementById(kind === "video" ? "post-video-file" : "post-image-file");
  const file = input?.files?.[0];
  if (!file) return;

  const maxBytes = kind === "video" ? 50 * 1024 * 1024 : 8 * 1024 * 1024;
  if (file.size > maxBytes) {
    setPostFeedback(
      kind === "video"
        ? "Vídeo muito grande (máx. 50 MB). Use uma URL de vídeo."
        : "Imagem/GIF muito grande (máx. 8 MB). Use uma URL.",
      "warn"
    );
    input.value = "";
    return;
  }

  const urlInput = document.getElementById("post-media-url");
  if (urlInput) urlInput.value = "";

  if (draftMedia.url && draftMedia.url.startsWith("blob:")) {
    URL.revokeObjectURL(draftMedia.url);
  }

  const objectUrl = URL.createObjectURL(file);
  draftMedia = {
    type: kind === "video" ? "video" : "image",
    url: objectUrl,
    isDataUrl: true,
    file,
  };
  renderDraftMediaPreview();
}

function handlePostUrlChange() {
  const raw = document.getElementById("post-media-url")?.value.trim() || "";
  if (!raw) {
    if (!draftMedia.file) clearPostMedia();
    return;
  }
  const imgInput = document.getElementById("post-image-file");
  const vidInput = document.getElementById("post-video-file");
  if (imgInput) imgInput.value = "";
  if (vidInput) vidInput.value = "";
  if (draftMedia.url && draftMedia.url.startsWith("blob:")) {
    URL.revokeObjectURL(draftMedia.url);
  }
  draftMedia = {
    type: detectMediaTypeFromUrl(raw),
    url: raw,
    isDataUrl: false,
    file: null,
  };
  renderDraftMediaPreview();
}

function clearPostMedia() {
  if (draftMedia.url && draftMedia.url.startsWith("blob:")) {
    URL.revokeObjectURL(draftMedia.url);
  }
  draftMedia = { type: null, url: "", isDataUrl: false, file: null };
  const imgInput = document.getElementById("post-image-file");
  const vidInput = document.getElementById("post-video-file");
  const urlInput = document.getElementById("post-media-url");
  if (imgInput) imgInput.value = "";
  if (vidInput) vidInput.value = "";
  if (urlInput) urlInput.value = "";
  renderDraftMediaPreview();
}

function getLocalPosts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_POSTS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveLocalPosts(posts) {
  try {
    const safePosts = posts.slice(0, 60).map((p) => {
      if (p.mediaUrl && p.mediaUrl.startsWith("blob:")) {
        return { ...p, mediaUrl: "" };
      }
      return p;
    });
    localStorage.setItem(STORAGE_POSTS_KEY, JSON.stringify(safePosts));
  } catch {
    setPostFeedback("Armazenamento local cheio. Remova posts antigos ou use URL de mídia.", "warn");
  }
}

async function uploadPostMediaToSupabase(file, userId) {
  const sb = getActiveSupabase();
  if (!sb || !file) return null;
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(STORAGE_MEDIA_BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) return null;
  const { data } = sb.storage.from(STORAGE_MEDIA_BUCKET).getPublicUrl(path);
  return data?.publicUrl || null;
}

function buildPostsSignature(posts) {
  return (posts || [])
    .map((p) =>
      [
        p.id,
        p.text || "",
        p.mediaType || "",
        p.mediaUrl || "",
        (p.likes || []).length,
        (p.comments || []).length,
      ].join("|")
    )
    .join("||");
}

async function loadFeedPosts(forceRender = false) {
  const sb = getActiveSupabase();
  const localPosts = getLocalPosts();
  let nextPosts = localPosts;

  if (activeSessionState.mode === "supabase" && sb) {
    const { data, error } = await sb
      .from("posts")
      .select("id, author_id, author_nick, author_badge, text, media_type, media_url, likes, comments, created_at")
      .order("created_at", { ascending: false })
      .limit(40);

    if (!error && Array.isArray(data)) {
      nextPosts = data.map((p) => ({
        id: String(p.id),
        authorId: String(p.author_id || ""),
        authorNick: p.author_nick || "Jogador",
        authorBadge: p.author_badge || AVATAR_PRESETS[0].key,
        text: p.text || "",
        mediaType: p.media_type || null,
        mediaUrl: p.media_url || "",
        likes: Array.isArray(p.likes) ? p.likes : [],
        comments: Array.isArray(p.comments) ? p.comments : [],
        createdAt: p.created_at || new Date().toISOString(),
        source: "supabase",
      }));
    }
  }

  const nextSignature = buildPostsSignature(nextPosts);
  const listEl = document.getElementById("posts-feed-list");
  const alreadyHasCards = Boolean(listEl && listEl.querySelector(".post-card"));

  feedPosts = nextPosts;

  if (!forceRender && alreadyHasCards && nextSignature === lastFeedSignature) {
    return;
  }

  lastFeedSignature = nextSignature;
  renderPostsFeed();
}

function getCurrentActorId() {
  const u = activeSessionState.user;
  if (!u) return "";
  return String(activeSessionState.mode === "supabase" ? u.id : u.email || u.nick);
}

async function createPost(event) {
  event.preventDefault();
  if (!activeSessionState.user || isPublishingPost) return;
  setPostFeedback("");

  const text = document.getElementById("post-text")?.value.trim() || "";
  const hasMedia = Boolean(draftMedia.url && isSafeMediaUrl(draftMedia.url));

  if (!text && !hasMedia) {
    setPostFeedback("Escreva algo ou anexe uma foto, GIF ou vídeo.", "warn");
    return;
  }

  const btn = document.getElementById("btn-publish-post");
  isPublishingPost = true;
  if (btn) btn.disabled = true;

  try {
    const user = activeSessionState.user;
    const actorId = getCurrentActorId();
    let finalMediaUrl = hasMedia ? draftMedia.url : "";
    let uploadedToStorage = false;

    const sb = getActiveSupabase();
    if (activeSessionState.mode === "supabase" && sb && draftMedia.file) {
      const publicUrl = await uploadPostMediaToSupabase(draftMedia.file, user.id);
      if (publicUrl) {
        finalMediaUrl = publicUrl;
        uploadedToStorage = true;
      } else {
        setPostFeedback("Crie o bucket público 'post-media' no Supabase Storage para salvar vídeos/fotos na nuvem.", "warn");
      }
    }

    const newPost = {
      id: `post_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      authorId: actorId,
      authorNick: user.nick || "Jogador",
      authorBadge: user.badge || AVATAR_PRESETS[0].key,
      text,
      mediaType: hasMedia ? draftMedia.type : null,
      mediaUrl: finalMediaUrl,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
      source: "local",
    };

    if (activeSessionState.mode === "supabase" && sb && (!draftMedia.file || uploadedToStorage)) {
      const { data, error } = await sb
        .from("posts")
        .insert({
          author_id: user.id,
          author_nick: newPost.authorNick,
          author_badge: newPost.authorBadge,
          text: newPost.text,
          media_type: newPost.mediaType,
          media_url: newPost.mediaUrl,
          likes: [],
          comments: [],
        })
        .select("id")
        .maybeSingle();

      if (!error) {
        if (data?.id) newPost.id = String(data.id);
        newPost.source = "supabase";
        await loadFeedPosts(true);
      } else {
        const posts = [newPost, ...getLocalPosts()];
        saveLocalPosts(posts);
        feedPosts = posts;
        lastFeedSignature = buildPostsSignature(posts);
        renderPostsFeed();
        setPostFeedback("Publicado no modo local (crie a tabela 'posts' no Supabase para sincronizar).", "warn");
      }
    } else {
      const posts = [newPost, ...getLocalPosts()];
      saveLocalPosts(posts);
      feedPosts = posts;
      lastFeedSignature = buildPostsSignature(posts);
      renderPostsFeed();
    }

    const ta = document.getElementById("post-text");
    if (ta) ta.value = "";
    clearPostMedia();
  } finally {
    isPublishingPost = false;
    if (btn) btn.disabled = false;
  }
}

function updatePostLikeDom(postId, likes, actorId) {
  const card = document.querySelector(`[data-post-id="${CSS.escape(String(postId))}"]`);
  const btn = card?.querySelector(".post-like-btn");
  if (!btn) return;
  const liked = Array.isArray(likes) && likes.includes(actorId);
  btn.classList.toggle("active", liked);
  btn.setAttribute("aria-pressed", String(liked));
  btn.textContent = `${liked ? "♥" : "♡"} ${(likes || []).length}`;
}

async function togglePostLike(postId) {
  const actorId = getCurrentActorId();
  if (!actorId) return;
  const post = feedPosts.find((p) => String(p.id) === String(postId));
  if (!post) return;

  const likesSet = new Set(post.likes || []);
  if (likesSet.has(actorId)) likesSet.delete(actorId);
  else likesSet.add(actorId);
  const nextLikes = Array.from(likesSet);

  post.likes = nextLikes;
  lastFeedSignature = buildPostsSignature(feedPosts);
  updatePostLikeDom(postId, nextLikes, actorId);

  const sb = getActiveSupabase();
  if (post.source === "supabase" && sb) {
    await sb.from("posts").update({ likes: nextLikes }).eq("id", post.id);
  } else {
    const localPosts = getLocalPosts().map((p) => (String(p.id) === String(postId) ? { ...p, likes: nextLikes } : p));
    saveLocalPosts(localPosts);
  }
}

function updatePostCommentsDom(postId, comments) {
  const card = document.querySelector(`[data-post-id="${CSS.escape(String(postId))}"]`);
  const listEl = card?.querySelector(".post-comments-list");
  if (!listEl) return;
  listEl.innerHTML = (comments || [])
    .map((c) => `<div class="post-comment-item"><strong>${escapeHtml(c.author || "Jogador")}:</strong> ${escapeHtml(c.text || "")}</div>`)
    .join("");
}

async function addPostComment(event, postId) {
  event.preventDefault();
  const user = activeSessionState.user;
  if (!user) return;
  const input = document.getElementById(`comment-input-${postId}`);
  const text = input?.value.trim() || "";
  if (!text) return;

  const post = feedPosts.find((p) => String(p.id) === String(postId));
  if (!post) return;

  const nextComments = [
    ...(post.comments || []),
    { author: user.nick || "Jogador", text, at: new Date().toISOString() },
  ];
  post.comments = nextComments;
  lastFeedSignature = buildPostsSignature(feedPosts);
  if (input) input.value = "";
  updatePostCommentsDom(postId, nextComments);

  const sb = getActiveSupabase();
  if (post.source === "supabase" && sb) {
    await sb.from("posts").update({ comments: nextComments }).eq("id", post.id);
  } else {
    const localPosts = getLocalPosts().map((p) => (String(p.id) === String(postId) ? { ...p, comments: nextComments } : p));
    saveLocalPosts(localPosts);
  }
}

async function deletePost(postId) {
  const post = feedPosts.find((p) => String(p.id) === String(postId));
  if (!post) return;

  feedPosts = feedPosts.filter((p) => String(p.id) !== String(postId));
  lastFeedSignature = buildPostsSignature(feedPosts);
  renderPostsFeed();

  const sb = getActiveSupabase();
  if (post.source === "supabase" && sb) {
    await sb.from("posts").delete().eq("id", post.id);
  }
  const localPosts = getLocalPosts().filter((p) => String(p.id) !== String(postId));
  saveLocalPosts(localPosts);
}

function formatPostDate(iso) {
  try {
    return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
  } catch {
    return "";
  }
}

function renderPostsFeed() {
  const listEl = document.getElementById("posts-feed-list");
  if (!listEl) return;

  if (!feedPosts.length) {
    listEl.innerHTML = `<div class="feed-item"><span>Nenhuma publicação ainda. Seja o primeiro a postar!</span></div>`;
    return;
  }

  const actorId = getCurrentActorId();
  lastFeedSignature = buildPostsSignature(feedPosts);

  listEl.innerHTML = feedPosts.map((p) => {
    const preset = AVATAR_MAP[p.authorBadge] || AVATAR_PRESETS[0];
    const liked = Array.isArray(p.likes) && p.likes.includes(actorId);
    const isOwner = p.authorId && actorId && String(p.authorId) === String(actorId);
    const safeId = escapeAttr(String(p.id));

    let mediaHtml = "";
    if (p.mediaType === "video") {
      if (p.mediaUrl && isSafeMediaUrl(p.mediaUrl)) {
        mediaHtml = `
          <div class="post-card-media tc-player" data-video-player>
            <video
              src="${escapeAttr(p.mediaUrl)}"
              data-src="${escapeAttr(p.mediaUrl)}"
              playsinline
              preload="metadata"
              onclick="tcTogglePlay(this)"
              onerror="handleFeedVideoError(this)"
            ></video>
            <div class="tc-controls">
              <button type="button" class="tc-btn tc-play" onclick="tcTogglePlayBtn(this)" aria-label="Play">▶</button>
              <input type="range" class="tc-seek" min="0" max="100" value="0" step="0.1" aria-label="Progresso">
              <span class="tc-time">0:00 / 0:00</span>
              <button type="button" class="tc-btn tc-mute" onclick="tcToggleMute(this)" aria-label="Áudio">🔊</button>
              <button type="button" class="tc-btn tc-speed" onclick="tcCycleSpeed(this)">1x</button>
              <button type="button" class="tc-btn tc-fs" onclick="tcFullscreen(this)" aria-label="Tela cheia">⛶</button>
            </div>
          </div>`;
      } else {
        mediaHtml = `
          <div class="post-card-media">
            <div class="post-media-fallback">
              <span>Vídeo não persistido após recarregar a página. Reenvie o arquivo ou use uma URL.</span>
            </div>
          </div>`;
      }
    } else if (p.mediaUrl && isSafeMediaUrl(p.mediaUrl)) {
      mediaHtml = `<div class="post-card-media"><img src="${escapeAttr(p.mediaUrl)}" alt="Mídia da publicação" loading="lazy"></div>`;
    }

    const commentsHtml = (p.comments || [])
      .map((c) => `<div class="post-comment-item"><strong>${escapeHtml(c.author || "Jogador")}:</strong> ${escapeHtml(c.text || "")}</div>`)
      .join("");

    return `
      <article class="post-card" data-post-id="${safeId}">
        <div class="post-card-header">
          <div class="post-author">
            <img
              src="${escapeAttr(preset.src)}"
              alt="${escapeAttr(p.authorNick)}"
              data-fb="${escapeAttr(preset.fallback)}"
              onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}"
            >
            <div>
              <strong>${escapeHtml(p.authorNick)}</strong>
              <span>${escapeHtml(formatPostDate(p.createdAt))}</span>
            </div>
          </div>
          ${isOwner ? `<button type="button" class="nav-btn logout-btn" onclick="deletePost('${safeId}')">Excluir</button>` : ""}
        </div>

        ${p.text ? `<p class="post-text">${escapeHtml(p.text)}</p>` : ""}
        ${mediaHtml}

        <div class="post-actions">
          <button type="button" class="nav-btn post-like-btn ${liked ? "active" : ""}" aria-pressed="${liked}" onclick="togglePostLike('${safeId}')">
            ${liked ? "♥" : "♡"} ${(p.likes || []).length}
          </button>
        </div>

        <div class="post-comments">
          <div class="post-comments-list">${commentsHtml}</div>
          <form class="post-comment-form" onsubmit="addPostComment(event, '${safeId}')">
            <input type="text" id="comment-input-${safeId}" placeholder="Escrever comentário..." maxlength="300" required>
            <button type="submit" class="nav-btn">Enviar</button>
          </form>
        </div>
      </article>
    `;
  }).join("");
}

function selectAvatarPreset(key, prefix = "reg") {
  const preset = AVATAR_MAP[key] || AVATAR_PRESETS[0];
  const hiddenInput = document.getElementById(`${prefix}-avatar`);
  const labelEl = document.getElementById(`${prefix}-avatar-label`);
  if (hiddenInput) hiddenInput.value = preset.key;
  if (labelEl) labelEl.textContent = preset.label;
  document.querySelectorAll(`#${prefix}-avatar-grid .avatar-option`).forEach((btn) => {
    const active = btn.dataset.key === preset.key;
    btn.classList.toggle("selected", active);
    btn.setAttribute("aria-checked", String(active));
  });
}

function renderAvatarPicker(prefix = "reg") {
  const grid = document.getElementById(`${prefix}-avatar-grid`);
  if (!grid) return;
  const currentKey = document.getElementById(`${prefix}-avatar`)?.value || AVATAR_PRESETS[0].key;
  grid.innerHTML = AVATAR_PRESETS.map((a) => {
    const selected = a.key === currentKey;
    return `
      <button type="button" role="radio" aria-checked="${selected}" data-key="${escapeAttr(a.key)}"
        class="avatar-option ${selected ? "selected" : ""}" onclick="selectAvatarPreset('${escapeAttr(a.key)}', '${prefix}')"
        title="${escapeAttr(a.label)}">
        <img src="${escapeAttr(a.src)}" alt="${escapeAttr(a.label)}" loading="lazy"
          data-fb="${escapeAttr(a.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">
        <span>${escapeHtml(a.label)}</span>
      </button>
    `;
  }).join("");
}

function syncSettingsForm() {
  const user = activeSessionState.user;
  if (!user) return;
  const editNick = document.getElementById("edit-nick");
  if (editNick) editNick.value = user.nick || "";
  const presetKey = AVATAR_MAP[user.badge] ? user.badge : AVATAR_PRESETS[0].key;
  selectAvatarPreset(presetKey, "edit");
}

function populateGameSelect(filterText = "") {
  const select = document.getElementById("game-select");
  if (!select) return;

  const previous = select.value;
  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? GAME_CATALOG.filter((g) => g.label.toLowerCase().includes(q) || String(g.steamId || "").includes(q))
    : GAME_CATALOG;

  const list = (filtered.length ? filtered : GAME_CATALOG).slice(0, 150);
  select.innerHTML = list
    .map((g) => `<option value="${escapeAttr(g.key)}">${escapeHtml(g.label)}</option>`)
    .join("");

  if (list.some((g) => g.key === previous)) {
    select.value = previous;
  } else if (list[0]) {
    select.value = list[0].key;
  }
}

function setupManualGameFilter() {
  const filterInput = document.getElementById("game-filter");
  populateGameSelect("");
  if (!filterInput) return;
  filterInput.addEventListener("input", () => {
    populateGameSelect(filterInput.value);
  });
}

async function loadManualCatalogJson() {
  try {
    const res = await fetch("./games-catalog.json", { cache: "no-store" });
    if (!res.ok) return;
    const list = await res.json();
    if (!Array.isArray(list) || !list.length) return;

    GAME_CATALOG.length = 0;
    for (const item of list) {
      if (!item?.key || !item?.label) continue;
      const steamId = item.steamId ? Number(item.steamId) : null;
      const fallback = steamId
        ? `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${steamId}/header.jpg`
        : (item.fallback || "");
      const entry = {
        key: String(item.key),
        label: String(item.label),
        steamId,
        local: item.local || null,
        fallback: item.fallback || fallback,
        fallback2: item.fallback2 || "",
        cover: item.local || item.fallback || fallback,
      };
      GAME_CATALOG.push(entry);
      GAME_MAP[entry.key] = entry;
    }
    populateGameSelect(document.getElementById("game-filter")?.value || "");
  } catch {
    // Mantém o GAME_CATALOG embutido se o JSON não existir
  }
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY)) || []; } catch { return []; }
}
function saveUsers(users) { localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users)); }
function getSessionEmail() { return localStorage.getItem(STORAGE_SESSION_KEY); }
function setSessionEmail(email) {
  if (email) localStorage.setItem(STORAGE_SESSION_KEY, email);
  else localStorage.removeItem(STORAGE_SESSION_KEY);
}

/* ===== STORIES / PERFIS ACIMA DO FEED ===== */
async function loadCommunityProfiles() {
  const current = activeSessionState.user;
  const sb = getActiveSupabase();
  const list = [];

  if (activeSessionState.mode === "supabase" && sb) {
    const { data, error } = await sb
      .from("profiles")
      .select("id, nick, platform, badge")
      .limit(40);

    if (!error && Array.isArray(data)) {
      data.forEach((p) => {
        list.push({
          id: String(p.id),
          nick: p.nick || "Jogador",
          platform: p.platform || "",
          badge: p.badge || AVATAR_PRESETS[0].key,
          isMe: current && String(p.id) === String(current.id),
        });
      });
    }
  } else {
    const users = getUsers();
    users.forEach((u) => {
      list.push({
        id: String(u.email),
        nick: u.nick || "Jogador",
        platform: u.platform || "",
        badge: u.badge || AVATAR_PRESETS[0].key,
        isMe: current && String(u.email).toLowerCase() === String(current.email || "").toLowerCase(),
      });
    });
  }

  if (current) {
    const myId = String(activeSessionState.mode === "supabase" ? current.id : current.email);
    const hasMe = list.some((p) => p.isMe);
    if (!hasMe) {
      list.unshift({
        id: myId,
        nick: current.nick || "Você",
        platform: current.platform || "",
        badge: current.badge || AVATAR_PRESETS[0].key,
        avatarUrl: current.avatarUrl || "",
        isMe: true,
      });
    }
  }

  list.sort((a, b) => (b.isMe ? 1 : 0) - (a.isMe ? 1 : 0));
  communityProfiles = list;
  renderStoriesBar();
}

async function selectStoryProfile(id) {
  if (selectedStoryProfileId === id) {
    selectedStoryProfileId = null;
    renderStoriesBar();
    return;
  }

  selectedStoryProfileId = id;
  renderStoriesBar();

  const cardEl = document.getElementById("selected-story-card");
  const selected = communityProfiles.find((p) => p.id === id);
  if (!cardEl || !selected) return;

  let friendGames = [];
  const sb = getActiveSupabase();

  if (selected.isMe) {
    friendGames = activeSessionState.games || [];
  } else if (activeSessionState.mode === "supabase" && sb) {
    cardEl.classList.remove("hidden");
    cardEl.innerHTML = `<span style="color:var(--muted);font-size:13px;">Carregando perfil de ${escapeHtml(selected.nick)}...</span>`;
    const { data, error } = await sb
      .from("user_games")
      .select("id, game_key, title, cover, status, rating, favorite")
      .eq("user_id", selected.id)
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data)) {
      friendGames = data.map((g) => ({
        id: g.id,
        gameKey: g.game_key,
        title: g.title,
        cover: g.cover,
        status: g.status,
        rating: Number(g.rating),
        favorite: Boolean(g.favorite),
      }));
    }
  } else {
    const localUser = getUsers().find((u) => String(u.email) === String(selected.id));
    friendGames = localUser?.games || [];
  }

  const completed = friendGames.filter(isCompletedGame);
  const favorites = friendGames.filter((g) => g.favorite || g.status === "FUN");
  const avg = completed.length
    ? (completed.reduce((acc, g) => acc + Number(g.rating || 0), 0) / completed.length).toFixed(1)
    : "0";
  const platinas = completed.filter((g) => g.status === "PLATINUM" || g.status === "HUNDRED").length;

  const preset = AVATAR_MAP[selected.badge] || AVATAR_PRESETS[0];
  const src = selected.avatarUrl || preset.src;

  const favHtml = favorites.length
    ? favorites.map((g) => {
        const game = resolveGameEntry(g.gameKey, g.title, g.cover);
        return `
          <div class="cover-tile">
            ${buildImgTag(game, "", `Capa de ${g.title}`)}
            <div class="cover-tile-body"><strong>${escapeHtml(g.title)}</strong></div>
          </div>`;
      }).join("")
    : `<span style="font-size:12px;color:var(--muted);">Nenhum favorito ainda.</span>`;

  const compHtml = completed.length
    ? completed.map((g) => {
        const game = resolveGameEntry(g.gameKey, g.title, g.cover);
        return `
          <div class="cover-tile">
            ${buildImgTag(game, "", `Capa de ${g.title}`)}
            <div class="cover-tile-body">
              <strong>${escapeHtml(g.title)}</strong>
              <span>${escapeHtml(STATUS_LABELS[g.status] || g.status)} • ${g.rating}/10</span>
            </div>
          </div>`;
      }).join("")
    : `<span style="font-size:12px;color:var(--muted);">Nenhum jogo zerado ainda.</span>`;

  cardEl.classList.remove("hidden");
  cardEl.innerHTML = `
    <div style="width:100%;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div class="selected-story-info">
          <img
            src="${escapeAttr(src)}"
            alt="${escapeAttr(selected.nick)}"
            data-fb="${escapeAttr(preset.fallback)}"
            onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}"
          >
          <div>
            <strong>${escapeHtml(selected.nick)}${selected.isMe ? " (Você)" : ""}</strong>
            <span>${escapeHtml(selected.platform || preset.label)}</span>
          </div>
        </div>
        <button type="button" class="nav-btn" onclick="closeSelectedStory()">Fechar</button>
      </div>

      <div class="stats-row" style="margin-bottom:0;">
        <div class="stat-card">
          <span class="stat-val">${completed.length}</span>
          <span class="stat-label">Zerados</span>
        </div>
        <div class="stat-card">
          <span class="stat-val">${avg}</span>
          <span class="stat-label">Nota Média</span>
        </div>
        <div class="stat-card">
          <span class="stat-val">${platinas}</span>
          <span class="stat-label">Platinas</span>
        </div>
      </div>

      <div>
        <strong style="font-size:13px;color:var(--accent);display:block;margin-bottom:8px;">⭐ Favoritos</strong>
        <div class="covers-grid">${favHtml}</div>
      </div>

      <div>
        <strong style="font-size:13px;color:var(--accent);display:block;margin-bottom:8px;">✅ Zerados</strong>
        <div class="covers-grid">${compHtml}</div>
      </div>
    </div>
  `;
}

function closeSelectedStory() {
  selectedStoryProfileId = null;
  renderStoriesBar();
}

function renderStoriesBar() {
  const bar = document.getElementById("stories-bar");
  const countEl = document.getElementById("stories-count");
  const cardEl = document.getElementById("selected-story-card");
  if (!bar) return;

  if (countEl) countEl.textContent = String(communityProfiles.length);

  if (!communityProfiles.length) {
    bar.innerHTML = `<span style="font-size:12px;color:var(--muted);">Nenhum perfil encontrado ainda.</span>`;
    cardEl?.classList.add("hidden");
    return;
  }

  bar.innerHTML = communityProfiles.map((p) => {
    const preset = AVATAR_MAP[p.badge] || AVATAR_PRESETS[0];
    const src = p.avatarUrl || preset.src;
    const isActive = selectedStoryProfileId === p.id;
    const safeId = escapeAttr(p.id);
    const labelName = p.isMe ? "Você" : p.nick;

    return `
      <button
        type="button"
        class="story-item ${p.isMe ? "is-me" : ""} ${isActive ? "active" : ""}"
        onclick="selectStoryProfile('${safeId}')"
        title="${escapeAttr(p.nick)}"
      >
        <div class="story-ring">
          <img
            src="${escapeAttr(src)}"
            alt="${escapeAttr(p.nick)}"
            loading="lazy"
            data-fb="${escapeAttr(preset.fallback)}"
            onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}"
          >
        </div>
        <span class="story-name">${escapeHtml(labelName)}</span>
      </button>
    `;
  }).join("");

  if (cardEl && !selectedStoryProfileId) {
    cardEl.classList.add("hidden");
    cardEl.innerHTML = "";
  }
}

function toggleAuth(mode) {
  setAuthFeedback("");
  const isLogin = mode === "login";
  document.getElementById("btn-tab-login")?.classList.toggle("active", isLogin);
  document.getElementById("btn-tab-register")?.classList.toggle("active", !isLogin);
  document.getElementById("form-login")?.classList.toggle("hidden", !isLogin);
  document.getElementById("form-register")?.classList.toggle("hidden", isLogin);
}

function switchTab(tab) {
  setFeedFeedback("");
  setSettingsFeedback("");
  setPostFeedback("");

  const validTab = ["social", "profile", "achievements", "settings"].includes(tab) ? tab : "profile";
  localStorage.setItem(STORAGE_ACTIVE_TAB_KEY, validTab);

  clearBootClasses();

  const sections = {
    social: "social-feed-section",
    profile: "profile-section",
    achievements: "achievements-section",
    settings: "settings-section",
  };

  Object.entries(sections).forEach(([key, id]) => {
    document.getElementById(id)?.classList.toggle("hidden", key !== validTab);
  });

  document.getElementById("nav-btn-social")?.classList.toggle("active", validTab === "social");
  document.getElementById("nav-btn-profile")?.classList.toggle("active", validTab === "profile");
  document.getElementById("bottom-btn-achievements")?.classList.toggle("active", validTab === "achievements");
  document.getElementById("bottom-btn-settings")?.classList.toggle("active", validTab === "settings");

  if (validTab === "settings") {
    syncSettingsForm();
  }
  if (validTab === "social") {
    loadCommunityProfiles();
    loadFeedPosts();
  }
}

function switchProfileSubtab(subtab) {
  const tabs = [
    { key: "favorites", btn: "subtab-favorites", panel: "favorites-panel" },
    { key: "completed", btn: "subtab-completed", panel: "completed-panel" },
  ];

  tabs.forEach(({ key, btn, panel }) => {
    const active = key === subtab;
    const btnEl = document.getElementById(btn);
    if (btnEl) {
      btnEl.classList.toggle("active", active);
      btnEl.setAttribute("aria-selected", String(active));
    }
    document.getElementById(panel)?.classList.toggle("hidden", !active);
  });
}

async function continueInLocalMode() {
  localStorage.setItem(STORAGE_FORCE_LOCAL_KEY, "1");
  const draft = pendingDraftRegister || {
    nick: document.getElementById("reg-nick")?.value.trim() || "Jogador",
    email: (document.getElementById("reg-email")?.value.trim() || "jogador@local.test").toLowerCase(),
    pass: document.getElementById("reg-pass")?.value || "123456",
    badge: document.getElementById("reg-avatar")?.value || AVATAR_PRESETS[0].key,
  };
  const preset = AVATAR_MAP[draft.badge] || AVATAR_PRESETS[0];
  const users = getUsers();
  if (!users.some((u) => u.email === draft.email)) {
    users.push({ nick: draft.nick, email: draft.email, pass: draft.pass, platform: preset.label, badge: preset.key, games: [] });
    saveUsers(users);
  }
  setSessionEmail(draft.email);
  await syncLocalState();
  renderAuthenticatedUI();
  switchTab(localStorage.getItem(STORAGE_ACTIVE_TAB_KEY) || "profile");
}

async function handleGoogleLogin() {
  setAuthFeedback("");
  const btn = document.getElementById("btn-google-login");
  const sb = getActiveSupabase();

  if (!sb) {
    setAuthFeedback("Supabase não está ativo. Desative o modo local para entrar com Google.", "warn");
    return;
  }

  if (btn) btn.disabled = true;
  try {
    localStorage.removeItem(STORAGE_FORCE_LOCAL_KEY);
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        queryParams: {
          access_type: "offline",
          prompt: "select_account",
        },
      },
    });
    if (error) setAuthFeedback(formatAuthError(error), "error");
  } catch (err) {
    setAuthFeedback(formatAuthError(err), "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function handleRegister(event) {
  event.preventDefault();
  setAuthFeedback("");
  const submitBtn = document.getElementById("btn-register-submit");
  const nick = document.getElementById("reg-nick").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const pass = document.getElementById("reg-pass").value;
  const preset = AVATAR_MAP[document.getElementById("reg-avatar").value] || AVATAR_PRESETS[0];
  pendingDraftRegister = { nick, email, pass, badge: preset.key };
  if (submitBtn) submitBtn.disabled = true;

  try {
    localStorage.removeItem(STORAGE_FORCE_LOCAL_KEY);
    const sb = getActiveSupabase();
    if (sb) {
      const { data, error } = await sb.auth.signUp({
        email, password: pass, options: { data: { nick, platform: preset.label, badge: preset.key } },
      });
      if (error) {
        setAuthFeedback(formatAuthError(error), "error", isRateLimitError(error));
        return;
      }
      let session = data.session;
      if (!session) {
        const loginRes = await sb.auth.signInWithPassword({ email, password: pass });
        if (loginRes.error) {
          setAuthFeedback("Conta criada. Confirme o e-mail ou desative 'Confirm email' no Supabase.", "warn", false);
          return;
        }
        session = loginRes.data.session;
      }
      const authUser = session?.user || data.user;
      if (authUser) {
        await sb.from("profiles").upsert({ id: authUser.id, nick, platform: preset.label, badge: preset.key });
        await syncSupabaseState(authUser);
        renderAuthenticatedUI();
        switchTab("profile");
      }
      return;
    }
    await continueInLocalMode();
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function handleLogin(event) {
  event.preventDefault();
  setAuthFeedback("");
  const submitBtn = document.getElementById("btn-login-submit");
  const identifier = document.getElementById("login-identifier").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;
  if (submitBtn) submitBtn.disabled = true;

  try {
    localStorage.removeItem(STORAGE_FORCE_LOCAL_KEY);
    const sb = getActiveSupabase();
    if (sb) {
      const { data, error } = await sb.auth.signInWithPassword({ email: identifier, password: pass });
      if (error) {
        setAuthFeedback(formatAuthError(error), "error", isRateLimitError(error));
        return;
      }
      await syncSupabaseState(data.user);
      renderAuthenticatedUI();
      switchTab("profile");
      return;
    }
    const user = getUsers().find((u) => (u.email.toLowerCase() === identifier || u.nick.toLowerCase() === identifier) && u.pass === pass);
    if (!user) return setAuthFeedback("Credenciais inválidas.", "error", false);
    setSessionEmail(user.email);
    await syncLocalState();
    renderAuthenticatedUI();
    switchTab("profile");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function saveProfileSettings(event) {
  event.preventDefault();
  if (!activeSessionState.user) return;
  setSettingsFeedback("");

  const btn = document.getElementById("btn-save-settings");
  const newNick = document.getElementById("edit-nick")?.value.trim();
  const badgeKey = document.getElementById("edit-avatar")?.value || AVATAR_PRESETS[0].key;
  const preset = AVATAR_MAP[badgeKey] || AVATAR_PRESETS[0];

  if (!newNick) {
    setSettingsFeedback("Informe um nickname válido.", "error");
    return;
  }

  if (btn) btn.disabled = true;
  try {
    const sb = getActiveSupabase();
    if (activeSessionState.mode === "supabase" && sb) {
      const { error } = await sb.from("profiles").upsert({
        id: activeSessionState.user.id,
        nick: newNick,
        platform: preset.label,
        badge: preset.key,
      });
      if (error) {
        setSettingsFeedback(`Erro ao salvar: ${error.message}`, "error");
        return;
      }
    } else {
      const email = getSessionEmail();
      const users = getUsers();
      const idx = users.findIndex((u) => u.email === email);
      if (idx !== -1) {
        users[idx].nick = newNick;
        users[idx].platform = preset.label;
        users[idx].badge = preset.key;
        saveUsers(users);
      }
    }

    activeSessionState.user = {
      ...activeSessionState.user,
      nick: newNick,
      platform: preset.label,
      badge: preset.key,
      avatarUrl: "",
    };

    writeUserCache(activeSessionState.mode, activeSessionState.user);
    renderProfileAndFeed();
    loadCommunityProfiles();
    setSettingsFeedback("Perfil atualizado com sucesso!", "warn");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function logout() {
  const sb = getActiveSupabase();
  if (sb) await sb.auth.signOut();
  setSessionEmail(null);
  localStorage.removeItem(STORAGE_ACTIVE_TAB_KEY);
  localStorage.removeItem(STORAGE_USER_CACHE_KEY);
  clearBootClasses();
  activeSessionState = { mode: getActiveSupabase() ? "supabase" : "local", user: null, games: [] };
  communityProfiles = [];
  selectedStoryProfileId = null;
  lastFeedSignature = "";
  document.getElementById("nav-actions")?.classList.add("hidden");
  document.getElementById("bottom-nav")?.classList.add("hidden");
  document.getElementById("auth-section")?.classList.remove("hidden");
  document.getElementById("social-feed-section")?.classList.add("hidden");
  document.getElementById("profile-section")?.classList.add("hidden");
  document.getElementById("achievements-section")?.classList.add("hidden");
  document.getElementById("settings-section")?.classList.add("hidden");
  toggleAuth("login");
}

async function syncSupabaseState(authUser) {
  const sb = getActiveSupabase();
  if (!sb || !authUser) return;

  const { data: profile } = await sb.from("profiles").select("nick, platform, badge").eq("id", authUser.id).maybeSingle();
  const meta = authUser.user_metadata || {};
  const badge = profile?.badge || meta.badge || AVATAR_PRESETS[0].key;
  const preset = AVATAR_MAP[badge] || AVATAR_PRESETS[0];
  const nick = profile?.nick || meta.nick || meta.full_name || meta.name || authUser.email?.split("@")[0] || "Jogador";
  const platform = profile?.platform || meta.platform || preset.label;
  const avatarUrl = profile?.badge ? "" : (meta.avatar_url || meta.picture || "");

  if (!profile) await sb.from("profiles").upsert({ id: authUser.id, nick, platform, badge });

  const { data: games, error } = await sb
    .from("user_games")
    .select("id, game_key, title, cover, status, rating, favorite")
    .eq("user_id", authUser.id)
    .order("created_at", { ascending: false });

  if (error) {
    setFeedFeedback(`Aviso ao carregar jogos do Supabase: ${error.message}`, "warn");
  }

  const userObj = { id: authUser.id, email: authUser.email, nick, platform, badge, avatarUrl };
  activeSessionState = {
    mode: "supabase",
    user: userObj,
    games: (games || []).map((g) => ({
      id: g.id,
      gameKey: g.game_key,
      title: g.title,
      cover: g.cover,
      status: g.status,
      rating: Number(g.rating),
      favorite: Boolean(g.favorite),
    })),
  };
  writeUserCache("supabase", userObj);
}

async function syncLocalState() {
  const email = getSessionEmail();
  const user = email ? getUsers().find((u) => u.email === email) || null : null;
  activeSessionState = { mode: "local", user, games: user ? [...(user.games || [])] : [] };
  if (user) writeUserCache("local", user);
}

function saveGameLocally(entry) {
  const user = activeSessionState.user;
  if (!user) return;
  const email = (user.email || getSessionEmail() || "jogador@local.test").toLowerCase();
  const users = getUsers();
  let idx = users.findIndex((u) => u.email.toLowerCase() === email);
  if (idx === -1) {
    users.push({
      nick: user.nick || "Jogador",
      email,
      pass: "",
      platform: user.platform || AVATAR_PRESETS[0].label,
      badge: user.badge || AVATAR_PRESETS[0].key,
      games: [],
    });
    idx = users.length - 1;
  }
  users[idx].games = [entry, ...(users[idx].games || [])];
  saveUsers(users);
  setSessionEmail(email);
  activeSessionState = {
    mode: "local",
    user: { ...activeSessionState.user, email },
    games: [...users[idx].games],
  };
}

async function addGame(event) {
  event.preventDefault();
  if (!activeSessionState.user || isSubmittingGame) return;

  setFeedFeedback("");
  const submitBtn = event.target.querySelector('button[type="submit"]');
  isSubmittingGame = true;
  if (submitBtn) submitBtn.disabled = true;

  try {
    const gameKey = document.getElementById("game-select")?.value;
    const game = GAME_MAP[gameKey] || GAME_CATALOG[0];
    if (!game) {
      setFeedFeedback("Selecione um jogo da lista.", "warn");
      return;
    }

    const status = document.getElementById("game-status").value;
    const rawRating = parseFloat(document.getElementById("game-rating").value);
    if (Number.isNaN(rawRating)) {
      setFeedFeedback("Informe uma nota entre 1 e 10.", "warn");
      return;
    }
    const rating = Math.min(10, Math.max(1, rawRating));

    const favoriteChecked = Boolean(document.getElementById("game-favorite").checked);
    const favorite = status === "FUN" ? true : favoriteChecked;

    const sb = getActiveSupabase();
    if (activeSessionState.mode === "supabase" && sb) {
      const { error } = await sb.from("user_games").insert({
        user_id: activeSessionState.user.id,
        game_key: game.key,
        title: game.label,
        cover: game.cover,
        status,
        rating,
        favorite,
      });

      if (error) {
        saveGameLocally({
          id: String(Date.now()),
          gameKey: game.key,
          title: game.label,
          cover: game.cover,
          status,
          rating,
          favorite,
        });
        setFeedFeedback(`Supabase recusou (${error.message}). Jogo salvo no modo local.`, "warn");
      } else {
        const { data: authData } = await sb.auth.getUser();
        if (authData.user) await syncSupabaseState(authData.user);
        setFeedFeedback("Jogo adicionado com sucesso!", "warn");
      }
    } else {
      saveGameLocally({
        id: String(Date.now()),
        gameKey: game.key,
        title: game.label,
        cover: game.cover,
        status,
        rating,
        favorite,
      });
      setFeedFeedback("Jogo adicionado no modo local.", "warn");
    }

    document.getElementById("game-rating").value = "";
    document.getElementById("game-favorite").checked = false;
    renderProfileAndFeed();
  } finally {
    isSubmittingGame = false;
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function toggleFavorite(id) {
  const current = activeSessionState.games.find((g) => String(g.id) === String(id));
  if (!current) return;
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.from("user_games").update({ favorite: !current.favorite }).eq("id", id);
    if (error) {
      setFeedFeedback(`Erro ao favoritar: ${error.message}`, "error");
      return;
    }
    const { data: authData } = await sb.auth.getUser();
    if (authData.user) await syncSupabaseState(authData.user);
  } else {
    const email = getSessionEmail();
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === email);
    if (idx !== -1) {
      users[idx].games = (users[idx].games || []).map((g) => String(g.id) === String(id) ? { ...g, favorite: !g.favorite } : g);
      saveUsers(users);
    }
    await syncLocalState();
  }
  renderProfileAndFeed();
}

async function removeGame(id) {
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.from("user_games").delete().eq("id", id);
    if (error) {
      setFeedFeedback(`Erro ao remover: ${error.message}`, "error");
      return;
    }
    const { data: authData } = await sb.auth.getUser();
    if (authData.user) await syncSupabaseState(authData.user);
  } else {
    const email = getSessionEmail();
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === email);
    if (idx !== -1) {
      users[idx].games = (users[idx].games || []).filter((g) => String(g.id) !== String(id));
      saveUsers(users);
    }
    await syncLocalState();
  }
  renderProfileAndFeed();
}

function buildImgTag(game, cls, alt) {
  const src = game?.local || game?.fallback || "";
  const fb = game?.fallback || "";
  const fb2 = game?.fallback2 || "";
  const label = escapeAttr(game?.key || "GAME");
  return `<img class="${cls}" src="${escapeAttr(src)}" alt="${escapeAttr(alt)}" loading="lazy" data-fb="${escapeAttr(fb)}" data-fb2="${escapeAttr(fb2)}" onerror="if(this.dataset.fb && this.src!==this.dataset.fb){this.src=this.dataset.fb;return;}if(this.dataset.fb2 && this.src!==this.dataset.fb2){this.src=this.dataset.fb2;return;}const d=document.createElement('div');d.className='feed-cover-fallback';d.textContent='${label}';this.replaceWith(d);">`;
}

function renderCoverTiles(containerId, list, emptyMsg, mode = "full") {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<div class="feed-item"><span>${escapeHtml(emptyMsg)}</span></div>`;
    return;
  }
  el.innerHTML = list.map((g) => {
    const game = resolveGameEntry(g.gameKey, g.title, g.cover);
    const metaHtml = mode === "full"
      ? `<span>${escapeHtml(STATUS_LABELS[g.status] || g.status)} • ${g.rating}/10</span>`
      : "";
    return `
      <div class="cover-tile">
        ${buildImgTag(game, "", `Capa de ${g.title}`)}
        <div class="cover-tile-body">
          <strong>${escapeHtml(g.title)}</strong>
          ${metaHtml}
        </div>
      </div>
    `;
  }).join("");
}

function renderProfileAndFeed() {
  const user = activeSessionState.user;
  if (!user) return;

  const preset = AVATAR_MAP[user.badge] || AVATAR_PRESETS[0];
  const avatarBox = document.getElementById("profile-avatar");
  if (avatarBox) {
    const primaryAvatar = user.avatarUrl || preset.src;
    avatarBox.innerHTML = `<img src="${escapeAttr(primaryAvatar)}" alt="${escapeAttr(user.nick)}" data-fb="${escapeAttr(preset.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">`;
  }
  document.getElementById("profile-nick-display").textContent = user.nick;
  document.getElementById("profile-platform-display").textContent = user.platform || preset.label;

  const games = activeSessionState.games || [];
  const completedGames = games.filter(isCompletedGame);
  const favoriteGames = games.filter((g) => g.favorite || g.status === "FUN");

  const totalCompleted = completedGames.length;
  const avg = totalCompleted
    ? (completedGames.reduce((acc, g) => acc + Number(g.rating || 0), 0) / totalCompleted).toFixed(1)
    : "0";
  const platinas = completedGames.filter((g) => g.status === "PLATINUM" || g.status === "HUNDRED").length;

  document.getElementById("stat-zerados").textContent = String(totalCompleted);
  document.getElementById("stat-nota").textContent = avg;
  document.getElementById("stat-trofeus").textContent = String(platinas);

  renderCoverTiles("favorites-grid", favoriteGames, "Nenhum jogo favoritado ainda.", "minimal");

  const statusFilter = document.getElementById("profile-status-filter")?.value || "ALL";
  const filteredCompleted =
    statusFilter === "ALL"
      ? completedGames
      : completedGames.filter((g) => g.status === statusFilter);
  renderCoverTiles("completed-grid", filteredCompleted, "Nenhum jogo zerado nesse status ainda.", "full");

  const feedList = document.getElementById("feed-list");
  if (!games.length) {
    feedList.innerHTML = `<div class="feed-item"><span>Nenhum jogo registrado ainda. Selecione um acima.</span></div>`;
    return;
  }

  feedList.innerHTML = games.map((g) => {
    const game = resolveGameEntry(g.gameKey, g.title, g.cover);
    const safeId = escapeAttr(String(g.id));
    const statusText = g.status === "FUN"
      ? "⭐ Apenas Favorito"
      : `${STATUS_LABELS[g.status] || g.status} • Nota ${g.rating}/10`;
    return `
      <article class="feed-item">
        <div class="feed-item-main">
          ${buildImgTag(game, "feed-cover", `Capa de ${g.title}`)}
          <div>
            <strong>${escapeHtml(g.title)}</strong>
            <span>${escapeHtml(statusText)}</span>
          </div>
        </div>
        <div class="feed-actions">
          <button type="button" class="nav-btn" onclick="toggleFavorite('${safeId}')">${g.favorite ? "★ Favorito" : "☆ Favoritar"}</button>
          <button type="button" class="nav-btn logout-btn" onclick="removeGame('${safeId}')">Remover</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderAuthenticatedUI() {
  if (!activeSessionState.user) return;
  document.getElementById("auth-section")?.classList.add("hidden");
  document.getElementById("nav-actions")?.classList.remove("hidden");
  document.getElementById("bottom-nav")?.classList.remove("hidden");
  renderProfileAndFeed();
  syncSettingsForm();
  loadCommunityProfiles();
  loadFeedPosts();
}

document.addEventListener("DOMContentLoaded", async () => {
  renderAvatarPicker("reg");
  renderAvatarPicker("edit");
  renderEmotePicker();
  setupManualGameFilter();
  loadManualCatalogJson();

  const savedTab = localStorage.getItem(STORAGE_ACTIVE_TAB_KEY) || "profile";
  const cached = readUserCache();
  if (cached?.user && !activeSessionState.user) {
    activeSessionState = { mode: cached.mode || "supabase", user: cached.user, games: [] };
    renderAuthenticatedUI();
    switchTab(savedTab);
  }

  const sb = getActiveSupabase();
  if (sb) {
    sb.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await syncSupabaseState(session.user);
        renderAuthenticatedUI();
        switchTab(localStorage.getItem(STORAGE_ACTIVE_TAB_KEY) || "profile");
      } else if (event === "SIGNED_OUT" && !isLocalForced()) {
        logout();
      }
    });

    const { data } = await sb.auth.getSession();
    if (data.session?.user) {
      await syncSupabaseState(data.session.user);
      renderAuthenticatedUI();
      switchTab(localStorage.getItem(STORAGE_ACTIVE_TAB_KEY) || "profile");
    } else if (!cached?.user) {
      clearBootClasses();
      document.getElementById("auth-section")?.classList.remove("hidden");
    }
    return;
  }

  await syncLocalState();
  if (activeSessionState.user) {
    renderAuthenticatedUI();
    switchTab(savedTab);
  } else {
    clearBootClasses();
    document.getElementById("auth-section")?.classList.remove("hidden");
  }
});