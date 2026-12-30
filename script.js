const SUPABASE_URL = "https://gqkwgewrrkeqjtdxfbjx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_5qyXR_WmWqBvjonPgMzBbQ_Z1M34TYM";

const CEO_EMAIL = "vinicius15pb@hotmail.com";
const CEO_NICK = "ViniFSZ";

const STORAGE_MEDIA_BUCKET = "post-media";
const STORAGE_USERS_KEY = "trophycase_users_v2";
const STORAGE_SESSION_KEY = "trophycase_session_v2";
const STORAGE_FORCE_LOCAL_KEY = "trophycase_force_local_v1";
const STORAGE_ACTIVE_TAB_KEY = "trophycase_active_tab_v1";
const STORAGE_PROFILE_SECTION_KEY = "trophycase_profile_section_v1";
const STORAGE_USER_CACHE_KEY = "trophycase_user_cache_v1";
const STORAGE_POSTS_LOCAL_KEY = "trophycase_posts_v1";
const STORAGE_REACTIONS_LOCAL_KEY = "trophycase_post_reactions_v1";
const STORAGE_COMMENTS_LOCAL_KEY = "trophycase_post_comments_v1";
const STORAGE_FRIENDS_LOCAL_KEY = "trophycase_friends_v1";
const STORAGE_FRIEND_REQUESTS_LOCAL_KEY = "trophycase_friend_requests_v1";
const STORAGE_NOTIFS_LOCAL_KEY = "trophycase_notifications_v1";

const FEED_PAGE_SIZE = 20;

const EMOJI_PRESETS = ["🏆", "🔥", "🎮", "⭐", "💯", "👏", "😂", "💀", "🚀", "❤️"];

const REACTIONS = [
  { key: "like", label: "Curtir", emoji: "👍" },
  { key: "love", label: "Amei", emoji: "❤️" },
  { key: "haha", label: "Haha", emoji: "😂" },
  { key: "wow", label: "Uau", emoji: "😮" },
  { key: "sad", label: "Triste", emoji: "😢" },
  { key: "angry", label: "Grr", emoji: "😡" },
];
const REACTION_MAP = Object.fromEntries(REACTIONS.map((r) => [r.key, r]));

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

function buildSteamUrls(steamId) {
  if (!steamId) return [];
  const primary = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${steamId}/header.jpg`;
  return [
    primary,
    `https://cdn.akamai.steamstatic.com/steam/apps/${steamId}/header.jpg`,
    `https://cdn.cloudflare.steamstatic.com/steam/apps/${steamId}/header.jpg`,
    `https://steamcdn-a.akamaihd.net/steam/apps/${steamId}/header.jpg`,
    `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${steamId}/capsule_616x353.jpg`,
    `https://wsrv.nl/?url=${encodeURIComponent(primary)}&w=460&output=jpg`,
  ];
}

const RAW_GAME_CATALOG = [
  { key: "RDR2", label: "Red Dead Redemption 2", steamId: 1174180, local: "assets/rdr2.png" },
  { key: "RDR1", label: "Red Dead Redemption", steamId: 2668510, local: "assets/rdr1.png" },
  { key: "GTA5", label: "Grand Theft Auto V", steamId: 271590, local: "assets/gta5.png" },
  { key: "GTA4", label: "Grand Theft Auto IV: Complete Edition", steamId: 12210, local: "assets/gta4.png" },
  { key: "GTASA", label: "GTA: San Andreas (Definitive)", steamId: 1547000, local: "assets/gtasa.png" },
  { key: "GTAVC", label: "GTA: Vice City (Definitive)", steamId: 1546990, local: "assets/gtavc.png" },
  { key: "GTA3", label: "GTA III (Definitive)", steamId: 1546970, local: "assets/gta3.png" },
  { key: "TLOU1", label: "The Last of Us Part I", steamId: 1888930, local: "assets/tlou1.png" },
  { key: "TLOU2", label: "The Last of Us Part II Remastered", steamId: 2531310, local: "assets/tlou2.png" },
  { key: "UNCHARTED4", label: "Uncharted: Legacy of Thieves Collection", steamId: 1659420, local: "assets/uncharted4.png" },
  { key: "GOW2018", label: "God of War (2018)", steamId: 1593500, local: "assets/gow2018.png" },
  { key: "GOWR", label: "God of War Ragnarök", steamId: 2322010, local: "assets/gowr.png" },
  { key: "GOT", label: "Ghost of Tsushima Director's Cut", steamId: 2215430, local: "assets/got.png" },
  { key: "SPIDERMAN", label: "Marvel's Spider-Man Remastered", steamId: 1817070, local: "assets/spiderman.png" },
  { key: "SPIDERMANMM", label: "Marvel's Spider-Man: Miles Morales", steamId: 1817190, local: "assets/spidermanmm.png" },
  { key: "SPIDERMAN2", label: "Marvel's Spider-Man 2", steamId: 2651280, local: "assets/spiderman2.png" },
  { key: "BATMANAA", label: "Batman: Arkham Asylum", steamId: 35140, local: "assets/batmana.png" },
  { key: "BATMANAC", label: "Batman: Arkham City", steamId: 200260, local: "assets/batmanc.png" },
  { key: "BATMANAK", label: "Batman: Arkham Knight", steamId: 208650, local: "assets/batmank.png" },
  { key: "DAYS", label: "Days Gone", steamId: 1259420, local: "assets/daysgone.png" },
  { key: "DETROIT", label: "Detroit: Become Human", steamId: 1222140, local: "assets/detroit.png" },
  { key: "DEATHSTRANDING", label: "Death Stranding Director's Cut", steamId: 1850570, local: "assets/deathstranding.png" },
  { key: "TOMB", label: "Tomb Raider", steamId: 203160, local: "assets/tombraider.png" },
  { key: "RISETR", label: "Rise of the Tomb Raider", steamId: 391220, local: "assets/risetr.png" },
  { key: "SHADOWTR", label: "Shadow of the Tomb Raider", steamId: 750920, local: "assets/shadowtr.png" },
  { key: "AC2", label: "Assassin's Creed II", steamId: 33230, local: "assets/ac2.png" },
  { key: "ACBF", label: "Assassin's Creed IV: Black Flag", steamId: 242050, local: "assets/acbf.png" },
  { key: "ACOD", label: "Assassin's Creed Odyssey", steamId: 812140, local: "assets/acod.png" },
  { key: "ACV", label: "Assassin's Creed Valhalla", steamId: 2208920, local: "assets/acv.png" },
  { key: "MGS5", label: "Metal Gear Solid V: The Phantom Pain", steamId: 287700, local: "assets/mgs5.png" },
  { key: "MAFIA1", label: "Mafia: Definitive Edition", steamId: 1030840, local: "assets/mafia1.png" },
  { key: "MAFIA2", label: "Mafia II: Definitive Edition", steamId: 1030830, local: "assets/mafia2.png" },
  { key: "CP2077", label: "Cyberpunk 2077", steamId: 1091500, local: "assets/cp2077.png" },
  { key: "WITCHER3", label: "The Witcher 3: Wild Hunt", steamId: 292030, local: "assets/witcher3.png" },
  { key: "ELDENRING", label: "Elden Ring", steamId: 1245620, local: "assets/eldenring.png" },
  { key: "DS1", label: "Dark Souls: Remastered", steamId: 570940, local: "assets/ds1.png" },
  { key: "DS3", label: "Dark Souls III", steamId: 374320, local: "assets/ds3.png" },
  { key: "SEKIRO", label: "Sekiro: Shadows Die Twice", steamId: 814380, local: "assets/sekiro.png" },
  { key: "LIESOFP", label: "Lies of P", steamId: 1627720, local: "assets/liesofp.png" },
  { key: "WUKONG", label: "Black Myth: Wukong", steamId: 2358720, local: "assets/wukong.png" },
  { key: "BG3", label: "Baldur's Gate 3", steamId: 1086940, local: "assets/bg3.png" },
  { key: "SKYRIM", label: "The Elder Scrolls V: Skyrim SE", steamId: 489830, local: "assets/skyrim.png" },
  { key: "FALLOUT4", label: "Fallout 4", steamId: 377160, local: "assets/fallout4.png" },
  { key: "FALLOUTNV", label: "Fallout: New Vegas", steamId: 22380, local: "assets/falloutnv.png" },
  { key: "PERSONA5R", label: "Persona 5 Royal", steamId: 1687950, local: "assets/persona5r.png" },
  { key: "HORIZONZD", label: "Horizon Zero Dawn Remastered", steamId: 2561580, local: "assets/horizonzd.png" },
  { key: "HORIZONFW", label: "Horizon Forbidden West", steamId: 2420110, local: "assets/horizonfw.png" },
  { key: "STARFIELD", label: "Starfield", steamId: 1716740, local: "assets/starfield.png" },
  { key: "RE2", label: "Resident Evil 2", steamId: 883710, local: "assets/re2.png" },
  { key: "RE3", label: "Resident Evil 3", steamId: 952060, local: "assets/re3.png" },
  { key: "RE4", label: "Resident Evil 4", steamId: 2050650, local: "assets/re4.png" },
  { key: "RE7", label: "Resident Evil 7 Biohazard", steamId: 418370, local: "assets/re7.png" },
  { key: "RE8", label: "Resident Evil Village", steamId: 1196590, local: "assets/re8.png" },
  { key: "SH2", label: "Silent Hill 2", steamId: 2124490, local: "assets/sh2.png" },
  { key: "ALANWAKE", label: "Alan Wake", steamId: 108710, local: "assets/alanwake.png" },
  { key: "DEADSPACE", label: "Dead Space", steamId: 1693980, local: "assets/deadspace.png" },
  { key: "DYINGLIGHT", label: "Dying Light", steamId: 239140, local: "assets/dyinglight.png" },
  { key: "DYINGLIGHT2", label: "Dying Light 2 Stay Human", steamId: 534380, local: "assets/dyinglight2.png" },
  { key: "SUBNAUTICA", label: "Subnautica", steamId: 264710, local: "assets/subnautica.png" },
  { key: "CS2", label: "Counter-Strike 2", steamId: 730, local: "assets/cs2.png" },
  { key: "DOOME", label: "DOOM Eternal", steamId: 782330, local: "assets/doometernal.png" },
  { key: "METROEX", label: "Metro Exodus", steamId: 412020, local: "assets/metroexodus.png" },
  { key: "FARCRY3", label: "Far Cry 3", steamId: 220240, local: "assets/farcry3.png" },
  { key: "FARCRY4", label: "Far Cry 4", steamId: 298110, local: "assets/farcry4.png" },
  { key: "FARCRY5", label: "Far Cry 5", steamId: 552520, local: "assets/farcry5.png" },
  { key: "R6", label: "Tom Clancy's Rainbow Six Siege", steamId: 359550, local: "assets/r6.png" },
  { key: "APEX", label: "Apex Legends", steamId: 1172470, local: "assets/apex.png" },
  { key: "PUBG", label: "PUBG: BATTLEGROUNDS", steamId: 578080, local: "assets/pubg.png" },
  { key: "RL", label: "Rocket League", steamId: 252950, local: "assets/rl.png" },
  { key: "ITTAKESTWO", label: "It Takes Two", steamId: 1426210, local: "assets/ittakestwo.png" },
  { key: "HOLLOWKNIGHT", label: "Hollow Knight", steamId: 367520, local: "assets/hollowknight.png" },
  { key: "CUPHEAD", label: "Cuphead", steamId: 268910, local: "assets/cuphead.png" },
  { key: "CELESTE", label: "Celeste", steamId: 504230, local: "assets/celeste.png" },
  { key: "HADES", label: "Hades", steamId: 1145360, local: "assets/hades.png" },
  { key: "STARD", label: "Stardew Valley", steamId: 413150, local: "assets/stardew.png" },
  { key: "TERRARIA", label: "Terraria", steamId: 105600, local: "assets/terraria.png" },
  { key: "STRAY", label: "Stray", steamId: 1332010, local: "assets/stray.png" },
  { key: "EUROTRUCK2", label: "Euro Truck Simulator 2", steamId: 227300, local: "assets/ets2.png" },
  { key: "FH5", label: "Forza Horizon 5", steamId: 1551360, local: "assets/fh5.png" },
  { key: "MK1", label: "Mortal Kombat 1", steamId: 1971870, local: "assets/mk1.png" },
  { key: "MK11", label: "Mortal Kombat 11", steamId: 976310, local: "assets/mk11.png" },
  { key: "EAFC25", label: "EA SPORTS FC 25", steamId: 2669320, local: "assets/eafc25.png" },
];

const GAME_CATALOG = RAW_GAME_CATALOG.map((g) => {
  const urls = [...buildSteamUrls(g.steamId), g.local].filter(Boolean);
  return {
    ...g,
    urls,
    fallback: urls[0] || "",
    cover: urls[0] || g.local || "",
  };
});
const GAME_MAP = Object.fromEntries(GAME_CATALOG.map((g) => [g.key, g]));

const GAME_ALIASES = {
  SPIDERMANREMASTERED: "SPIDERMAN",
  MILESMORALES: "SPIDERMANMM",
  UNCHARTED: "UNCHARTED4",
  RESIDENTEVIL2: "RE2",
  RESIDENTEVIL3: "RE3",
  RESIDENTEVIL4: "RE4",
  RESIDENTEVIL7: "RE7",
  BIOHAZARD7: "RE7",
  RE7BIOHAZARD: "RE7",
  RESIDENTEVIL8: "RE8",
  RESIDENTEVILVILLAGE: "RE8",
  VILLAGE: "RE8",
};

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

let activeSessionState = { mode: getActiveSupabase() ? "supabase" : "local", user: null, games: [] };
let communityProfiles = [];
let friendIds = new Set();
let incomingRequestIds = new Set();
let outgoingRequestIds = new Set();
let communitySubtab = "suggested";
let communitySearchText = "";
let feedPosts = [];
let feedHasMore = false;
let isLoadingMorePosts = false;
let feedFilterMode = "foryou";
let postReactions = {};
let postComments = {};
let openCommentsPostIds = new Set();
let openPickerPostId = null;
let editingPostId = null;
let editingCommentId = null;
let pendingHighlightPostId = null;
let postsChannel = null;
let notifications = [];
let notificationsChannel = null;
let friendRequestsChannel = null;
let selectedStoryProfileId = null;
let pendingDraftRegister = null;
let pendingPostMedia = { file: null, previewUrl: "", type: "" };
let isSubmittingGame = false;
let isSubmittingPost = false;
let isSyncingAuth = false;

let currentAdminRole = null; // 'ceo' | 'admin' | null
let adminRolesList = [];

function setAdminFeedback(msg, type = "error") {
  setFeedback("admin-feedback", msg, type);
}

async function loadMyAdminRole() {
  const user = activeSessionState.user;
  currentAdminRole = null;
  if (!user) {
    updateAdminNavVisibility();
    return;
  }

  const email = String(user.email || "").trim().toLowerCase();
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { data, error } = await sb.rpc("rpc_get_my_admin_role");
    if (!error && (data === "ceo" || data === "admin")) {
      currentAdminRole = data;
    } else if (email === CEO_EMAIL) {
      currentAdminRole = "ceo";
    }
  } else if (email === CEO_EMAIL) {
    currentAdminRole = "ceo";
  }

  updateAdminNavVisibility();
}

function updateAdminNavVisibility() {
  const btn = document.getElementById("nav-btn-admin");
  const badge = document.getElementById("admin-role-badge");
  const addForm = document.getElementById("admin-add-form");
  const isAllowed = currentAdminRole === "ceo" || currentAdminRole === "admin";
  if (btn) btn.classList.toggle("hidden", !isAllowed);
  if (badge) badge.textContent = currentAdminRole === "ceo" ? "CEO" : "ADMIN";
  if (addForm) addForm.classList.toggle("hidden", currentAdminRole !== "ceo");
}

async function loadAdminPanelData() {
  if (!currentAdminRole) return;
  if (!communityProfiles.length) await loadCommunityProfiles();

  const select = document.getElementById("admin-notif-target");
  if (select) {
    const opts = communityProfiles
      .filter((p) => !p.isMe)
      .map((p) => `<option value="${escapeAttr(p.id)}">${escapeHtml(p.nick)}</option>`)
      .join("");
    select.innerHTML = `<option value="">Todos os jogadores (Global)</option>${opts}`;
  }

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { data } = await sb
      .from("admin_roles")
      .select("user_id, email, nick, role, created_at")
      .order("role", { ascending: false });
    adminRolesList = Array.isArray(data) ? data : [];
  } else {
    adminRolesList = [
      { user_id: activeSessionState.user?.id || "ceo", email: CEO_EMAIL, nick: CEO_NICK, role: "ceo" },
    ];
  }
  renderAdminRolesList();
}

function renderAdminRolesList() {
  const el = document.getElementById("admin-roles-list");
  if (!el) return;
  if (!adminRolesList.length) {
    el.innerHTML = `<div class="feed-item"><span>Nenhum administrador listado.</span></div>`;
    return;
  }
  const canRemove = currentAdminRole === "ceo";
  el.innerHTML = adminRolesList
    .map((r) => {
      const isCeo = r.role === "ceo";
      return `
        <div class="member-card">
          <div class="member-info">
            <div>
              <strong>${escapeHtml(r.nick || "Admin")} ${isCeo ? "👑 (CEO)" : "🛡️ (Admin)"}</strong>
              <span>${escapeHtml(r.email || "")}</span>
            </div>
          </div>
          <div class="member-actions">
            ${
              canRemove && !isCeo
                ? `<button type="button" class="nav-btn logout-btn" onclick="handleAdminRemoveMember('${escapeAttr(String(r.user_id))}')">Remover</button>`
                : ""
            }
          </div>
        </div>
      `;
    })
    .join("");
}

async function handleAdminSendNotification(event) {
  event.preventDefault();
  if (!currentAdminRole) return;
  setAdminFeedback("");
  const targetId = (document.getElementById("admin-notif-target")?.value || "").trim() || null;
  const message = (document.getElementById("admin-notif-message")?.value || "").trim();
  if (!message) return setAdminFeedback("Digite uma mensagem.", "warn");

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { data, error } = await sb.rpc("rpc_admin_send_notification", {
      p_message: message,
      p_target_user_id: targetId,
    });
    if (error) return setAdminFeedback(`Erro ao enviar: ${error.message}`, "error");
    document.getElementById("admin-notif-message").value = "";
    setAdminFeedback(`Notificação enviada (${data ?? 1} destinatário(s))!`, "warn");
  } else {
    setAdminFeedback("Notificação global requer Supabase ativo.", "warn");
  }
}

async function handleAdminAddMember(event) {
  event.preventDefault();
  if (currentAdminRole !== "ceo") return;
  setAdminFeedback("");
  const email = (document.getElementById("admin-new-email")?.value || "").trim().toLowerCase();
  if (!email) return;

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.rpc("rpc_admin_add_admin", { p_email: email });
    if (error) return setAdminFeedback(`Erro ao adicionar admin: ${error.message}`, "error");
    document.getElementById("admin-new-email").value = "";
    setAdminFeedback("Novo administrador adicionado com sucesso!", "warn");
    await loadAdminPanelData();
  }
}

async function handleAdminRemoveMember(userId) {
  if (currentAdminRole !== "ceo") return;
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.rpc("rpc_admin_remove_admin", { p_target_user_id: userId });
    if (error) return setAdminFeedback(`Erro ao remover admin: ${error.message}`, "error");
    setAdminFeedback("Administrador removido.", "warn");
    await loadAdminPanelData();
  }
}

function toggleMobileMenu(forceState) {
  const nav = document.getElementById("nav-actions");
  const btn = document.getElementById("mobile-menu-toggle");
  if (!nav) return;
  const shouldOpen = typeof forceState === "boolean" ? forceState : !nav.classList.contains("mobile-open");
  nav.classList.toggle("mobile-open", shouldOpen);
  if (btn) btn.setAttribute("aria-expanded", String(shouldOpen));
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && activeSessionState.user) {
    loadCommunityProfiles();
    loadFeedPosts({ reset: true });
    loadNotifications();
    loadMyAdminRole();
  }
});

document.addEventListener("click", (e) => {
  if (openPickerPostId && !e.target.closest(".reaction-wrapper")) {
    const pid = openPickerPostId;
    openPickerPostId = null;
    patchPostCard(pid);
  }
  const nav = document.getElementById("nav-actions");
  if (nav?.classList.contains("mobile-open") && !e.target.closest("#nav-actions") && !e.target.closest("#mobile-menu-toggle")) {
    toggleMobileMenu(false);
  }
});

function writeUserCache(mode, user) {
  if (user) localStorage.setItem(STORAGE_USER_CACHE_KEY, JSON.stringify({ mode, user }));
}
function readUserCache() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USER_CACHE_KEY) || "null");
  } catch {
    return null;
  }
}
function clearBootClasses() {
  document.documentElement.classList.remove(
    "tc-boot-auth",
    "tc-boot-guest",
    "tc-boot-social",
    "tc-boot-community",
    "tc-boot-notifications",
    "tc-boot-profile",
    "tc-boot-admin"
  );
}
function isCompletedGame(g) {
  return COMPLETED_STATUSES.has(g?.status);
}

function resolveGameEntry(gameKey, title = "", cover = "") {
  const normKey = String(gameKey || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const mappedKey = GAME_ALIASES[normKey] || normKey;
  if (GAME_MAP[mappedKey]) return GAME_MAP[mappedKey];

  const normTitle = String(title || "").toLowerCase().trim();
  if (normTitle) {
    const byTitle = GAME_CATALOG.find(
      (g) =>
        g.label.toLowerCase() === normTitle ||
        g.label.toLowerCase().includes(normTitle) ||
        normTitle.includes(g.label.toLowerCase())
    );
    if (byTitle) return byTitle;
  }

  const steamMatch = String(cover || "").match(/\/apps\/(\d+)\//);
  if (steamMatch) {
    const urls = buildSteamUrls(steamMatch[1]);
    return { key: gameKey || "GAME", label: title || gameKey || "Jogo", local: "", urls, fallback: urls[0] || "", cover: urls[0] || "" };
  }

  const isHttp = typeof cover === "string" && /^https?:\/\//i.test(cover);
  const urls = isHttp ? [cover, `https://wsrv.nl/?url=${encodeURIComponent(cover)}&w=460&output=jpg`] : [];
  return { key: gameKey || "GAME", label: title || gameKey || "Jogo", local: "", urls, fallback: urls[0] || "", cover: cover || "" };
}

function advanceImgFallback(img) {
  if (!img) return;
  const idx = Number(img.dataset.fi || 0);
  const urls = (img.dataset.urls || "").split("|").filter(Boolean);
  if (idx < urls.length) {
    img.dataset.fi = String(idx + 1);
    img.src = urls[idx];
    return;
  }
  img.onerror = null;
  if (img.dataset.svg) img.src = img.dataset.svg;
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
function setAuthFeedback(msg, type = "error", showLocal = false) {
  setFeedback("auth-feedback", msg, type);
  document.getElementById("btn-local-fallback")?.classList.toggle("hidden", !showLocal);
}
function setFeedFeedback(msg, type = "error") {
  setFeedback("feed-feedback", msg, type);
}
function setSettingsFeedback(msg, type = "error") {
  setFeedback("settings-feedback", msg, type);
}
function setPostFeedback(msg, type = "error") {
  setFeedback("post-feedback", msg, type);
}
function setCommunityFeedback(msg, type = "error") {
  setFeedback("community-feedback", msg, type);
}

function escapeHtml(text) {
  const d = document.createElement("div");
  d.textContent = String(text ?? "");
  return d.innerHTML;
}
function escapeAttr(text) {
  return escapeHtml(text).replace(/"/g, "&quot;");
}

function formatPostDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function buildImgTag(game, cls, alt) {
  const urls =
    Array.isArray(game?.urls) && game.urls.length
      ? game.urls
      : [game?.fallback, game?.cover].filter((u) => /^https?:\/\//i.test(String(u || "")));
  const src = urls[0] || "";
  const label = game?.label || game?.key || "GAME";
  const svgFallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="215" viewBox="0 0 460 215"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d2433"/><stop offset="100%" stop-color="#0d111a"/></linearGradient></defs><rect width="460" height="215" rx="12" fill="url(#bg)"/><text x="230" y="114" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#e5b82e">${label}</text></svg>`
  )}`;
  return `<img class="${cls}" src="${escapeAttr(src || svgFallback)}" alt="${escapeAttr(alt)}" loading="lazy" referrerpolicy="no-referrer" data-fi="1" data-urls="${escapeAttr(urls.join("|"))}" data-svg="${escapeAttr(svgFallback)}" onerror="advanceImgFallback(this)">`;
}

function renderEmojiBar() {
  const bar = document.getElementById("emoji-bar");
  const textarea = document.getElementById("post-content");
  if (!bar || !textarea) return;
  bar.innerHTML = EMOJI_PRESETS.map(
    (em) => `<button type="button" class="emoji-btn" onclick="insertEmoji('${em}')" aria-label="Inserir ${em}">${em}</button>`
  ).join("");
}

function insertEmoji(emoji) {
  const ta = document.getElementById("post-content");
  if (!ta) return;
  const start = ta.selectionStart ?? ta.value.length;
  const end = ta.selectionEnd ?? ta.value.length;
  ta.value = ta.value.slice(0, start) + emoji + ta.value.slice(end);
  ta.focus();
  const pos = start + emoji.length;
  ta.setSelectionRange(pos, pos);
}

function clearPostMedia() {
  if (pendingPostMedia.previewUrl && pendingPostMedia.previewUrl.startsWith("blob:")) {
    URL.revokeObjectURL(pendingPostMedia.previewUrl);
  }
  pendingPostMedia = { file: null, previewUrl: "", type: "" };
  const input = document.getElementById("post-media-file");
  const preview = document.getElementById("post-media-preview");
  const badge = document.getElementById("post-media-badge");
  if (input) input.value = "";
  if (preview) {
    preview.innerHTML = "";
    preview.classList.add("hidden");
  }
  if (badge) {
    badge.textContent = "";
    badge.classList.add("hidden");
  }
}

function handlePostMediaChange(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  setPostFeedback("");
  const maxBytes = 25 * 1024 * 1024;
  if (file.size > maxBytes) {
    clearPostMedia();
    return setPostFeedback("Arquivo muito grande (máximo 25 MB).", "error");
  }

  let type = "image";
  if (file.type.startsWith("video/")) type = "video";
  else if (file.type === "image/gif" || file.name.toLowerCase().endsWith(".gif")) type = "gif";

  if (pendingPostMedia.previewUrl && pendingPostMedia.previewUrl.startsWith("blob:")) {
    URL.revokeObjectURL(pendingPostMedia.previewUrl);
  }
  const previewUrl = URL.createObjectURL(file);
  pendingPostMedia = { file, previewUrl, type };

  const preview = document.getElementById("post-media-preview");
  const badge = document.getElementById("post-media-badge");
  if (badge) {
    badge.textContent = type === "video" ? "VÍDEO" : type === "gif" ? "GIF" : "FOTO";
    badge.classList.remove("hidden");
  }
  if (preview) {
    preview.classList.remove("hidden");
    preview.innerHTML =
      type === "video"
        ? `<video src="${escapeAttr(previewUrl)}" controls playsinline muted></video>`
        : `<img src="${escapeAttr(previewUrl)}" alt="Prévia da mídia">`;
  }
}

function readLocalPosts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_POSTS_LOCAL_KEY)) || [];
  } catch {
    return [];
  }
}
function writeLocalPosts(posts) {
  try {
    localStorage.setItem(STORAGE_POSTS_LOCAL_KEY, JSON.stringify(posts.slice(0, 120)));
  } catch {}
}
function readLocalJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function writeLocalJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

async function openAuthorProfile(authorId) {
  if (!authorId) return;
  const tid = String(authorId);
  if (!communityProfiles.some((p) => p.id === tid)) {
    await loadCommunityProfiles();
  }
  selectedStoryProfileId = null;
  switchTab("community");
  await selectStoryProfile(tid);
  const cardEl = document.getElementById("selected-story-card");
  cardEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function openNotificationTarget(notifId) {
  const n = notifications.find((item) => String(item.id) === String(notifId));
  if (!n) return;

  if (!n.isRead) {
    n.isRead = true;
    renderNotifications();
    const sb = getActiveSupabase();
    if (activeSessionState.mode === "supabase" && sb && activeSessionState.user) {
      await sb.from("notifications").update({ is_read: true }).eq("id", n.id).eq("user_id", activeSessionState.user.id);
    } else if (activeSessionState.user) {
      saveLocalNotifications(activeSessionState.user.email, notifications);
    }
  }

  if (n.type === "admin") return;

  if (n.postId) {
    pendingHighlightPostId = String(n.postId);
    switchTab("social");
    await focusPostInFeed(String(n.postId));
    return;
  }

  if (n.actorId) {
    await openAuthorProfile(n.actorId);
  }
}

async function focusPostInFeed(postId) {
  const pid = String(postId);
  let el = document.getElementById(`post-card-${pid}`);
  let guard = 0;
  while (!el && feedHasMore && guard < 3) {
    await loadMoreFeedPosts();
    el = document.getElementById(`post-card-${pid}`);
    guard += 1;
  }
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.add("post-highlight");
  pendingHighlightPostId = null;
  window.setTimeout(() => {
    el?.classList.remove("post-highlight");
  }, 2400);
}

async function loadNotifications() {
  const user = activeSessionState.user;
  if (!user) {
    notifications = [];
    renderNotifications();
    return;
  }
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { data, error } = await sb
      .from("notifications")
      .select("id, actor_id, actor_nick, actor_badge, type, message, post_id, request_id, is_read, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50);

    if (!error && Array.isArray(data)) {
      notifications = data.map((n) => ({
        id: String(n.id),
        actorId: n.type === "admin" ? "" : String(n.actor_id || ""),
        actorNick: n.type === "admin" ? "Equipe de STAFF" : n.actor_nick || "Jogador",
        actorBadge: n.type === "admin" ? "STAFF" : n.actor_badge || AVATAR_PRESETS[0].key,
        type: n.type || "info",
        message: n.message || "",
        postId: n.post_id || "",
        requestId: n.request_id ? String(n.request_id) : "",
        isRead: Boolean(n.is_read),
        createdAt: n.created_at || "",
      }));
      renderNotifications();
      return;
    }
  }
  const myKey = String(activeSessionState.mode === "supabase" ? user.id : user.email);
  const all = readLocalJson(STORAGE_NOTIFS_LOCAL_KEY, {});
  notifications = all[myKey] || [];
  renderNotifications();
}

function saveLocalNotifications(targetUserId, list) {
  const all = readLocalJson(STORAGE_NOTIFS_LOCAL_KEY, {});
  all[String(targetUserId)] = list.slice(0, 50);
  writeLocalJson(STORAGE_NOTIFS_LOCAL_KEY, all);
}

async function createNotification({ targetUserId, type, message, postId = "", requestId = "" }) {
  const actor = activeSessionState.user;
  if (!actor || !targetUserId) return;
  const myId = String(activeSessionState.mode === "supabase" ? actor.id : actor.email);
  if (String(targetUserId) === myId) return;

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    if (type === "reaction" && postId) {
      const { data: existing } = await sb
        .from("notifications")
        .select("id")
        .eq("user_id", targetUserId)
        .eq("actor_id", actor.id)
        .eq("type", "reaction")
        .eq("post_id", String(postId))
        .eq("is_read", false)
        .limit(1);
      if (existing && existing.length) {
        await sb.from("notifications").update({ message, created_at: new Date().toISOString() }).eq("id", existing[0].id);
        return;
      }
    }

    const { error } = await sb.from("notifications").insert({
      user_id: targetUserId,
      actor_id: actor.id,
      actor_nick: actor.nick || "Jogador",
      actor_badge: actor.badge || AVATAR_PRESETS[0].key,
      type,
      message,
      post_id: postId ? String(postId) : null,
      request_id: requestId ? String(requestId) : null,
      is_read: false,
    });
    if (!error) return;
  }

  const all = readLocalJson(STORAGE_NOTIFS_LOCAL_KEY, {});
  const targetList = all[String(targetUserId)] || [];
  targetList.unshift({
    id: String(Date.now() + Math.random()),
    actorId: myId,
    actorNick: actor.nick || "Jogador",
    actorBadge: actor.badge || AVATAR_PRESETS[0].key,
    type,
    message,
    postId: postId ? String(postId) : "",
    requestId: requestId ? String(requestId) : "",
    isRead: false,
    createdAt: new Date().toISOString(),
  });
  saveLocalNotifications(targetUserId, targetList);
}

async function notifyFriendsOfNewPost(postId) {
  const actor = activeSessionState.user;
  if (!actor || !friendIds.size) return;
  const myId = String(activeSessionState.mode === "supabase" ? actor.id : actor.email);
  const targets = [...friendIds].map(String).filter((id) => id && id !== myId);
  if (!targets.length) return;

  const message = `${actor.nick || "Um amigo"} fez uma nova postagem no Feed.`;
  await Promise.allSettled(
    targets.map((targetUserId) =>
      createNotification({
        targetUserId,
        type: "post",
        message,
        postId: String(postId),
      })
    )
  );
}

function subscribeNotificationsRealtime() {
  const sb = getActiveSupabase();
  const user = activeSessionState.user;
  if (!sb || !user) return;

  if (!notificationsChannel) {
    notificationsChannel = sb
      .channel(`public:notifications:${user.id}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "notifications", filter: `user_id=eq.${user.id}` },
        () => loadNotifications()
      )
      .subscribe();
  }

  if (!friendRequestsChannel) {
    friendRequestsChannel = sb
      .channel(`public:friend_requests:${user.id}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "friend_requests" },
        () => {
          loadFriendships().then(() => {
            renderCommunityPanels();
            renderPostsFeed();
          });
        }
      )
      .subscribe();
  }
}

async function markAllNotificationsRead() {
  const user = activeSessionState.user;
  if (!user) return;
  notifications = notifications.map((n) => ({ ...n, isRead: true }));
  renderNotifications();

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    await sb.from("notifications").update({ is_read: true }).eq("user_id", user.id).eq("is_read", false);
  } else {
    saveLocalNotifications(user.email, notifications);
  }
}

async function clearAllNotifications() {
  const user = activeSessionState.user;
  if (!user) return;
  notifications = [];
  renderNotifications();

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    await sb.from("notifications").delete().eq("user_id", user.id);
  } else {
    saveLocalNotifications(user.email, []);
  }
}

function renderNotifications() {
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const badgeText = unreadCount > 99 ? "99+" : String(unreadCount);
  ["notif-badge", "notif-badge-mobile"].forEach((id) => {
    const badge = document.getElementById(id);
    if (badge) {
      badge.textContent = badgeText;
      badge.classList.toggle("hidden", unreadCount === 0);
    }
  });

  const listEl = document.getElementById("notifications-list");
  if (!listEl) return;

  if (!notifications.length) {
    listEl.innerHTML = `<div class="feed-item"><span>Nenhuma notificação por enquanto.</span></div>`;
    return;
  }

  listEl.innerHTML = notifications
    .map((n) => {
      const isAdminNotif = n.type === "admin";
      const preset = AVATAR_MAP[n.actorBadge] || AVATAR_PRESETS[0];
      const icon = isAdminNotif
        ? "🛡️"
        : n.type === "friend_request"
          ? "👋"
          : n.type === "friend_accepted"
            ? "🤝"
            : n.type === "post"
              ? "📰"
              : n.type === "comment"
                ? "💬"
                : "👍";
      const titleText = isAdminNotif ? `Equipe de STAFF: ${n.message}` : n.message;
      const showFriendActions = n.type === "friend_request" && n.actorId && !friendIds.has(n.actorId);

      const adminStyle = isAdminNotif
        ? `style="background: linear-gradient(90deg, rgba(229, 184, 46, 0.22), rgba(229, 184, 46, 0.08)); border: 1px solid rgba(229, 184, 46, 0.55); border-left: 4px solid #e5b82e;"`
        : "";

      const avatarHtml = isAdminNotif
        ? ""
        : `<img src="${escapeAttr(preset.src)}" alt="${escapeAttr(n.actorNick)}" data-fb="${escapeAttr(preset.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">`;

      return `
        <div class="notif-item ${n.isRead ? "" : "unread"}" ${adminStyle}>
          <div class="notif-main" style="cursor:${isAdminNotif ? "default" : "pointer"};" onclick="openNotificationTarget('${escapeAttr(n.id)}')">
            ${avatarHtml}
            <div class="notif-text">
              <strong style="${isAdminNotif ? "color:#f5d061;" : ""}">${icon} ${escapeHtml(titleText)}</strong>
              <span>${escapeHtml(formatPostDate(n.createdAt))}</span>
            </div>
          </div>
          <div class="notif-actions">
            ${
              showFriendActions
                ? `
              <button type="button" class="nav-btn accept-btn" onclick="acceptFriendRequest('${escapeAttr(n.actorId)}', '${escapeAttr(n.requestId)}', '${escapeAttr(n.id)}')">Aceitar</button>
              <button type="button" class="nav-btn logout-btn" onclick="declineFriendRequest('${escapeAttr(n.actorId)}', '${escapeAttr(n.requestId)}', '${escapeAttr(n.id)}')">Recusar</button>
            `
                : isAdminNotif
                  ? ""
                  : n.postId
                    ? `<button type="button" class="nav-btn" onclick="openNotificationTarget('${escapeAttr(n.id)}')">Ver post</button>`
                    : n.actorId
                      ? `<button type="button" class="nav-btn" onclick="openNotificationTarget('${escapeAttr(n.id)}')">Ver perfil</button>`
                      : ""
            }
          </div>
        </div>
      `;
    })
    .join("");
}

async function uploadPostMediaToSupabase(file, userId) {
  const sb = getActiveSupabase();
  if (!sb || !file) return null;
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(STORAGE_MEDIA_BUCKET).upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  const { data } = sb.storage.from(STORAGE_MEDIA_BUCKET).getPublicUrl(path);
  return data?.publicUrl || null;
}

async function loadPostInteractions(targetPostIds = null) {
  const sb = getActiveSupabase();
  const postIds = Array.isArray(targetPostIds) ? targetPostIds : feedPosts.map((p) => p.id);

  if (activeSessionState.mode === "supabase" && sb) {
    if (!postIds.length) {
      if (!targetPostIds) {
        postReactions = {};
        postComments = {};
      }
      return;
    }

    const [{ data: rxData }, { data: cmData }] = await Promise.all([
      sb.from("post_reactions").select("post_id, user_id, reaction").in("post_id", postIds),
      sb
        .from("post_comments")
        .select("id, post_id, author_id, author_nick, author_badge, content, created_at")
        .in("post_id", postIds)
        .order("created_at", { ascending: true }),
    ]);

    const rxMap = targetPostIds ? { ...postReactions } : {};
    const cmMap = targetPostIds ? { ...postComments } : {};
    postIds.forEach((pid) => {
      rxMap[String(pid)] = [];
      cmMap[String(pid)] = [];
    });

    (rxData || []).forEach((r) => {
      const pid = String(r.post_id);
      if (!rxMap[pid]) rxMap[pid] = [];
      rxMap[pid].push({ userId: String(r.user_id), reaction: r.reaction });
    });

    (cmData || []).forEach((c) => {
      const pid = String(c.post_id);
      if (!cmMap[pid]) cmMap[pid] = [];
      cmMap[pid].push({
        id: String(c.id),
        authorId: String(c.author_id || ""),
        authorNick: c.author_nick || "Jogador",
        authorBadge: c.author_badge || AVATAR_PRESETS[0].key,
        content: c.content || "",
        createdAt: c.created_at || "",
      });
    });

    postReactions = rxMap;
    postComments = cmMap;
    return;
  }

  postReactions = readLocalJson(STORAGE_REACTIONS_LOCAL_KEY, {});
  postComments = readLocalJson(STORAGE_COMMENTS_LOCAL_KEY, {});
}

function updateFeedPaginationUI() {
  const box = document.getElementById("feed-pagination-box");
  const btn = document.getElementById("btn-load-more-posts");
  if (!box || !btn) return;
  const show = activeSessionState.mode === "supabase" && feedHasMore;
  box.classList.toggle("hidden", !show);
  btn.disabled = isLoadingMorePosts;
  btn.textContent = isLoadingMorePosts ? "Carregando..." : "Carregar mais postagens";
}

async function loadFeedPosts({ reset = true } = {}) {
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const from = reset ? 0 : feedPosts.length;
    const to = from + FEED_PAGE_SIZE - 1;
    const { data, error } = await sb
      .from("posts")
      .select("id, author_id, author_nick, author_badge, content, media_url, media_type, created_at")
      .order("created_at", { ascending: false })
      .range(from, to);

    if (!error && Array.isArray(data)) {
      const mapped = data.map((p) => ({
        id: String(p.id),
        userId: String(p.author_id || ""),
        authorNick: p.author_nick || "Jogador",
        authorBadge: p.author_badge || AVATAR_PRESETS[0].key,
        content: p.content || "",
        mediaUrl: p.media_url || "",
        mediaType: p.media_type || "",
        createdAt: p.created_at || "",
      }));

      feedHasMore = data.length === FEED_PAGE_SIZE;

      if (reset) {
        feedPosts = mapped;
        await loadPostInteractions();
        renderPostsFeed();
      } else {
        const existingIds = new Set(feedPosts.map((p) => p.id));
        const added = mapped.filter((p) => !existingIds.has(p.id));
        feedPosts = [...feedPosts, ...added];
        await loadPostInteractions(added.map((p) => p.id));
        renderPostsFeed();
      }
      updateFeedPaginationUI();
      return;
    }
  }

  feedPosts = readLocalPosts();
  feedHasMore = false;
  await loadPostInteractions();
  renderPostsFeed();
  updateFeedPaginationUI();
}

async function loadMoreFeedPosts() {
  if (isLoadingMorePosts || !feedHasMore) return;
  isLoadingMorePosts = true;
  updateFeedPaginationUI();
  try {
    await loadFeedPosts({ reset: false });
  } finally {
    isLoadingMorePosts = false;
    updateFeedPaginationUI();
  }
}

function subscribePostsRealtime() {
  const sb = getActiveSupabase();
  if (!sb || postsChannel) return;
  postsChannel = sb
    .channel("public:posts")
    .on("postgres_changes", { event: "*", schema: "public", table: "posts" }, () => loadFeedPosts({ reset: true }))
    .on("postgres_changes", { event: "*", schema: "public", table: "post_reactions" }, (payload) => {
      const pid = payload?.new?.post_id || payload?.old?.post_id;
      loadPostInteractions(pid ? [pid] : null).then(() => (pid ? patchPostCard(pid) : renderPostsFeed()));
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "post_comments" }, (payload) => {
      const pid = payload?.new?.post_id || payload?.old?.post_id;
      loadPostInteractions(pid ? [pid] : null).then(() => (pid ? patchPostCard(pid) : renderPostsFeed()));
    })
    .subscribe();
}

async function handleCreatePost(event) {
  event.preventDefault();
  if (!activeSessionState.user || isSubmittingPost) return;
  setPostFeedback("");

  const content = (document.getElementById("post-content")?.value || "").trim();
  if (!content && !pendingPostMedia.file) {
    return setPostFeedback("Escreva algo ou anexe uma foto, GIF ou vídeo.", "warn");
  }

  isSubmittingPost = true;
  const submitBtn = document.getElementById("btn-publish-post");
  if (submitBtn) submitBtn.disabled = true;

  try {
    const user = activeSessionState.user;
    let mediaUrl = "";
    const mediaType = pendingPostMedia.type || "";
    let createdPostId = "";

    const sb = getActiveSupabase();
    if (activeSessionState.mode === "supabase" && sb) {
      if (pendingPostMedia.file) {
        mediaUrl = await uploadPostMediaToSupabase(pendingPostMedia.file, user.id);
      }
      const { data, error } = await sb
        .from("posts")
        .insert({
          author_id: user.id,
          author_nick: user.nick,
          author_badge: user.badge || AVATAR_PRESETS[0].key,
          content,
          media_url: mediaUrl,
          media_type: mediaType,
        })
        .select("id, author_id, author_nick, author_badge, content, media_url, media_type, created_at")
        .single();
      if (error) throw error;

      const created = {
        id: String(data.id),
        userId: String(data.author_id),
        authorNick: data.author_nick,
        authorBadge: data.author_badge,
        content: data.content || "",
        mediaUrl: data.media_url || "",
        mediaType: data.media_type || "",
        createdAt: data.created_at || new Date().toISOString(),
      };
      createdPostId = created.id;
      feedPosts = [created, ...feedPosts.filter((p) => p.id !== created.id)];
    } else {
      if (pendingPostMedia.file) {
        mediaUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ""));
          reader.onerror = reject;
          reader.readAsDataURL(pendingPostMedia.file);
        });
      }
      const created = {
        id: String(Date.now()),
        userId: String(user.email || user.id),
        authorNick: user.nick,
        authorBadge: user.badge || AVATAR_PRESETS[0].key,
        content,
        mediaUrl,
        mediaType,
        createdAt: new Date().toISOString(),
      };
      createdPostId = created.id;
      feedPosts = [created, ...feedPosts];
      writeLocalPosts(feedPosts);
    }

    await notifyFriendsOfNewPost(createdPostId);

    document.getElementById("post-content").value = "";
    clearPostMedia();
    renderPostsFeed();
    setPostFeedback("Postagem publicada!", "warn");
  } catch (err) {
    setPostFeedback(err?.message || "Erro ao publicar postagem.", "error");
  } finally {
    isSubmittingPost = false;
    if (submitBtn) submitBtn.disabled = false;
  }
}

function startEditPost(postId) {
  editingPostId = String(postId);
  patchPostCard(postId);
  const ta = document.getElementById(`edit-post-textarea-${escapeAttr(String(postId))}`);
  ta?.focus();
}

function cancelEditPost(postId) {
  editingPostId = null;
  patchPostCard(postId);
}

async function saveEditPost(postId) {
  const pid = String(postId);
  const ta = document.getElementById(`edit-post-textarea-${pid}`);
  const nextContent = (ta?.value || "").trim();
  const target = feedPosts.find((p) => String(p.id) === pid);
  if (!target || !activeSessionState.user) return;
  if (!nextContent && !target.mediaUrl) {
    return setPostFeedback("A postagem precisa ter texto ou mídia.", "warn");
  }

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.from("posts").update({ content: nextContent }).eq("id", postId).eq("author_id", activeSessionState.user.id);
    if (error) return setPostFeedback(error.message, "error");
  } else {
    writeLocalPosts(
      feedPosts.map((p) => (String(p.id) === pid ? { ...p, content: nextContent } : p))
    );
  }

  target.content = nextContent;
  editingPostId = null;
  patchPostCard(pid);
  setPostFeedback("Postagem atualizada!", "warn");
}

async function deletePost(postId) {
  const target = feedPosts.find((p) => String(p.id) === String(postId));
  if (!target || !activeSessionState.user) return;

  const isOwner =
    String(target.userId) === String(activeSessionState.user.id) ||
    String(target.userId) === String(activeSessionState.user.email);
  const isStaff = currentAdminRole === "ceo" || currentAdminRole === "admin";

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    if (!isOwner && isStaff) {
      const { error } = await sb.rpc("rpc_admin_delete_post", { p_post_id: postId });
      if (error) return setPostFeedback(error.message, "error");
    } else {
      const { error } = await sb.from("posts").delete().eq("id", postId);
      if (error) return setPostFeedback(error.message, "error");
    }
  } else {
    writeLocalPosts(feedPosts.filter((p) => String(p.id) !== String(postId)));
  }
  feedPosts = feedPosts.filter((p) => String(p.id) !== String(postId));
  delete postReactions[String(postId)];
  delete postComments[String(postId)];
  if (editingPostId === String(postId)) editingPostId = null;
  renderPostsFeed();
}

function toggleReactionPicker(postId) {
  const pid = String(postId);
  openPickerPostId = openPickerPostId === pid ? null : pid;
  patchPostCard(pid);
}

async function setPostReaction(postId, reactionKey) {
  const user = activeSessionState.user;
  if (!user) return;
  const pid = String(postId);
  const myId = String(activeSessionState.mode === "supabase" ? user.id : user.email || user.id);
  openPickerPostId = null;

  const list = postReactions[pid] ? [...postReactions[pid]] : [];
  const existingIdx = list.findIndex((r) => String(r.userId) === myId);
  const isRemoving = existingIdx !== -1 && list[existingIdx].reaction === reactionKey;

  if (isRemoving) list.splice(existingIdx, 1);
  else if (existingIdx !== -1) list[existingIdx] = { userId: myId, reaction: reactionKey };
  else list.push({ userId: myId, reaction: reactionKey });

  postReactions[pid] = list;
  patchPostCard(pid);

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    if (isRemoving) {
      await sb.from("post_reactions").delete().eq("post_id", postId).eq("user_id", user.id);
    } else {
      await sb
        .from("post_reactions")
        .upsert({ post_id: postId, user_id: user.id, reaction: reactionKey }, { onConflict: "post_id,user_id" });
    }
  } else {
    writeLocalJson(STORAGE_REACTIONS_LOCAL_KEY, postReactions);
  }

  if (!isRemoving) {
    const targetPost = feedPosts.find((p) => String(p.id) === pid);
    if (targetPost) {
      await createNotification({
        targetUserId: targetPost.userId,
        type: "reaction",
        message: `${user.nick} reagiu com ${REACTION_MAP[reactionKey]?.emoji || "👍"} à sua postagem.`,
        postId: pid,
      });
    }
  }
}

function toggleCommentsBox(postId) {
  const pid = String(postId);
  if (openCommentsPostIds.has(pid)) openCommentsPostIds.delete(pid);
  else openCommentsPostIds.add(pid);
  patchPostCard(pid);
}

async function handleCreateComment(event, postId) {
  event.preventDefault();
  const user = activeSessionState.user;
  if (!user) return;
  const pid = String(postId);
  const input = document.getElementById(`comment-input-${pid}`);
  const content = (input?.value || "").trim();
  if (!content) return;
  input.value = "";

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { data, error } = await sb
      .from("post_comments")
      .insert({
        post_id: postId,
        author_id: user.id,
        author_nick: user.nick,
        author_badge: user.badge || AVATAR_PRESETS[0].key,
        content,
      })
      .select("id, post_id, author_id, author_nick, author_badge, content, created_at")
      .single();

    if (error) return setPostFeedback(error.message, "error");
    if (!postComments[pid]) postComments[pid] = [];
    postComments[pid].push({
      id: String(data.id),
      authorId: String(data.author_id),
      authorNick: data.author_nick,
      authorBadge: data.author_badge,
      content: data.content,
      createdAt: data.created_at,
    });
  } else {
    if (!postComments[pid]) postComments[pid] = [];
    postComments[pid].push({
      id: String(Date.now()),
      authorId: String(user.email || user.id),
      authorNick: user.nick,
      authorBadge: user.badge || AVATAR_PRESETS[0].key,
      content,
      createdAt: new Date().toISOString(),
    });
    writeLocalJson(STORAGE_COMMENTS_LOCAL_KEY, postComments);
  }

  const targetPost = feedPosts.find((p) => String(p.id) === pid);
  if (targetPost) {
    await createNotification({
      targetUserId: targetPost.userId,
      type: "comment",
      message: `${user.nick} comentou na sua postagem.`,
      postId: pid,
    });
  }

  openCommentsPostIds.add(pid);
  patchPostCard(pid);
}

function startEditComment(postId, commentId) {
  editingCommentId = String(commentId);
  patchPostCard(postId);
  const inp = document.getElementById(`edit-comment-input-${escapeAttr(String(commentId))}`);
  inp?.focus();
}

function cancelEditComment(postId) {
  editingCommentId = null;
  patchPostCard(postId);
}

async function saveEditComment(postId, commentId) {
  const pid = String(postId);
  const cid = String(commentId);
  const inp = document.getElementById(`edit-comment-input-${cid}`);
  const nextContent = (inp?.value || "").trim();
  if (!nextContent) return;

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb && activeSessionState.user) {
    const { error } = await sb
      .from("post_comments")
      .update({ content: nextContent })
      .eq("id", commentId)
      .eq("author_id", activeSessionState.user.id);
    if (error) return setPostFeedback(error.message, "error");
  }

  postComments[pid] = (postComments[pid] || []).map((c) =>
    String(c.id) === cid ? { ...c, content: nextContent } : c
  );
  if (activeSessionState.mode !== "supabase") {
    writeLocalJson(STORAGE_COMMENTS_LOCAL_KEY, postComments);
  }
  editingCommentId = null;
  patchPostCard(pid);
}

async function deleteComment(postId, commentId) {
  const pid = String(postId);
  const cid = String(commentId);
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.from("post_comments").delete().eq("id", commentId);
    if (error) return setPostFeedback(error.message, "error");
  }
  postComments[pid] = (postComments[pid] || []).filter((c) => String(c.id) !== cid);
  if (activeSessionState.mode !== "supabase") {
    writeLocalJson(STORAGE_COMMENTS_LOCAL_KEY, postComments);
  }
  if (editingCommentId === cid) editingCommentId = null;
  patchPostCard(pid);
}

function switchFeedFilter(mode) {
  feedFilterMode = mode === "friends" ? "friends" : "foryou";
  const btnFriends = document.getElementById("feed-tab-friends");
  const btnForYou = document.getElementById("feed-tab-foryou");

  btnFriends?.classList.toggle("active", feedFilterMode === "friends");
  btnFriends?.setAttribute("aria-selected", String(feedFilterMode === "friends"));

  btnForYou?.classList.toggle("active", feedFilterMode === "foryou");
  btnForYou?.setAttribute("aria-selected", String(feedFilterMode === "foryou"));

  renderPostsFeed();
}

function buildPostCardHtml(p, currentUser, myId) {
  const pid = String(p.id);
  const preset = AVATAR_MAP[p.authorBadge] || AVATAR_PRESETS[0];
  const isOwner =
    currentUser &&
    (String(p.userId) === String(currentUser.id) || String(p.userId) === String(currentUser.email));
  const isStaff = currentAdminRole === "ceo" || currentAdminRole === "admin";
  const canDeletePost = Boolean(isOwner || isStaff);

  let mediaHtml = "";
  if (p.mediaUrl) {
    mediaHtml =
      p.mediaType === "video"
        ? `<div class="post-media-box"><video src="${escapeAttr(p.mediaUrl)}" controls playsinline preload="metadata"></video></div>`
        : `<div class="post-media-box"><img src="${escapeAttr(p.mediaUrl)}" alt="Mídia da postagem" loading="lazy"></div>`;
  }

  const isEditingPost = editingPostId === pid;
  const bodyHtml = isEditingPost
    ? `
      <div class="post-edit-box">
        <textarea id="edit-post-textarea-${escapeAttr(pid)}" rows="3" maxlength="600">${escapeHtml(p.content || "")}</textarea>
        <div class="post-edit-actions">
          <button type="button" class="nav-btn" onclick="cancelEditPost('${escapeAttr(pid)}')">Cancelar</button>
          <button type="button" class="cta-btn comment-send-btn" onclick="saveEditPost('${escapeAttr(pid)}')">Salvar</button>
        </div>
      </div>
    `
    : p.content
      ? `<p class="post-text">${escapeHtml(p.content)}</p>`
      : "";

  const reactions = postReactions[pid] || [];
  const myReactionObj = reactions.find((r) => String(r.userId) === myId);
  const myReaction = myReactionObj ? REACTION_MAP[myReactionObj.reaction] : null;
  const uniqueEmojis = [...new Set(reactions.map((r) => REACTION_MAP[r.reaction]?.emoji).filter(Boolean))].slice(0, 3);

  const comments = postComments[pid] || [];
  const commentsOpen = openCommentsPostIds.has(pid);

  const pickerHtml = REACTIONS.map(
    (r) =>
      `<button type="button" class="reaction-option" title="${escapeAttr(r.label)}" onclick="setPostReaction('${escapeAttr(pid)}', '${r.key}')">${r.emoji}</button>`
  ).join("");

  const commentsListHtml = comments.length
    ? comments
        .map((c) => {
          const cid = String(c.id);
          const cp = AVATAR_MAP[c.authorBadge] || AVATAR_PRESETS[0];
          const isCommentOwner = currentUser && String(c.authorId) === myId;
          const canDel = currentUser && (isCommentOwner || isOwner || isStaff);
          const isEditingComment = editingCommentId === cid;

          return `
            <div class="comment-item">
              <img class="comment-avatar" src="${escapeAttr(cp.src)}" alt="${escapeAttr(c.authorNick)}" data-fb="${escapeAttr(cp.fallback)}" onclick="openAuthorProfile('${escapeAttr(c.authorId)}')" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">
              <div class="comment-bubble">
                <div class="comment-head">
                  <strong onclick="openAuthorProfile('${escapeAttr(c.authorId)}')">${escapeHtml(c.authorNick)}</strong>
                  <span>
                    ${escapeHtml(formatPostDate(c.createdAt))}
                    ${isCommentOwner ? ` • <button type="button" class="comment-edit-btn" onclick="startEditComment('${escapeAttr(pid)}', '${escapeAttr(cid)}')">Editar</button>` : ""}
                    ${canDel ? ` • <button type="button" class="comment-del-btn" onclick="deleteComment('${escapeAttr(pid)}', '${escapeAttr(cid)}')">Excluir</button>` : ""}
                  </span>
                </div>
                ${
                  isEditingComment
                    ? `
                  <input type="text" id="edit-comment-input-${escapeAttr(cid)}" class="comment-edit-input" maxlength="400" value="${escapeAttr(c.content)}">
                  <div class="comment-edit-actions">
                    <button type="button" class="nav-btn" onclick="cancelEditComment('${escapeAttr(pid)}')">Cancelar</button>
                    <button type="button" class="cta-btn comment-send-btn" onclick="saveEditComment('${escapeAttr(pid)}', '${escapeAttr(cid)}')">Salvar</button>
                  </div>
                `
                    : `<p class="comment-text">${escapeHtml(c.content)}</p>`
                }
              </div>
            </div>
          `;
        })
        .join("")
    : `<span style="font-size:12px;color:var(--muted);">Nenhum comentário ainda.</span>`;

  return `
    <article class="post-card" id="post-card-${escapeAttr(pid)}">
      <div class="post-card-header">
        <div class="post-author clickable" onclick="openAuthorProfile('${escapeAttr(p.userId)}')" title="Ver perfil de ${escapeAttr(p.authorNick)}">
          <img src="${escapeAttr(preset.src)}" alt="${escapeAttr(p.authorNick)}" data-fb="${escapeAttr(preset.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">
          <div>
            <strong>${escapeHtml(p.authorNick)}</strong>
            <span>${escapeHtml(formatPostDate(p.createdAt))}</span>
          </div>
        </div>
        ${
          canDeletePost
            ? `
          <div class="post-header-actions">
            ${isOwner ? `<button type="button" class="nav-btn" onclick="startEditPost('${escapeAttr(pid)}')">Editar</button>` : ""}
            <button type="button" class="nav-btn logout-btn" onclick="deletePost('${escapeAttr(pid)}')">Excluir</button>
          </div>
        `
            : ""
        }
      </div>

      ${bodyHtml}
      ${mediaHtml}

      ${
        reactions.length || comments.length
          ? `
        <div class="post-stats-bar">
          <div class="post-stats-reactions">
            ${uniqueEmojis.length ? `<span class="post-reaction-bubbles">${uniqueEmojis.join("")}</span><span>${reactions.length}</span>` : ""}
          </div>
          <span>${comments.length ? `${comments.length} ${comments.length === 1 ? "comentário" : "comentários"}` : ""}</span>
        </div>
      `
          : ""
      }

      <div class="post-action-bar">
        <div class="reaction-wrapper ${openPickerPostId === pid ? "open" : ""}">
          <div class="reaction-picker">${pickerHtml}</div>
          <button type="button"
            class="post-action-btn ${myReaction ? `reacted-${myReaction.key}` : ""}"
            onclick="toggleReactionPicker('${escapeAttr(pid)}')">
            <span>${myReaction ? myReaction.emoji : "👍"}</span>
            <span>${myReaction ? myReaction.label : "Curtir"}</span>
          </button>
        </div>
        <button type="button" class="post-action-btn" onclick="toggleCommentsBox('${escapeAttr(pid)}')">
          <span>💬</span>
          <span>Comentar</span>
        </button>
      </div>

      ${
        commentsOpen
          ? `
        <div class="post-comments-box">
          <div class="comments-list">${commentsListHtml}</div>
          <form class="comment-form" onsubmit="handleCreateComment(event, '${escapeAttr(pid)}')">
            <input type="text" id="comment-input-${escapeAttr(pid)}" maxlength="400" placeholder="Escreva um comentário..." required>
            <button type="submit" class="cta-btn comment-send-btn">Enviar</button>
          </form>
        </div>
      `
          : ""
      }
    </article>
  `;
}

function patchPostCard(postId) {
  const pid = String(postId);
  const card = document.getElementById(`post-card-${pid}`);
  const post = feedPosts.find((p) => String(p.id) === pid);
  if (!card || !post) {
    renderPostsFeed();
    return;
  }

  const currentUser = activeSessionState.user;
  const myId = currentUser
    ? String(activeSessionState.mode === "supabase" ? currentUser.id : currentUser.email || currentUser.id)
    : "";

  const commentInput = document.getElementById(`comment-input-${pid}`);
  const hadCommentFocus = document.activeElement === commentInput;
  const draftComment = commentInput?.value || "";

  const temp = document.createElement("div");
  temp.innerHTML = buildPostCardHtml(post, currentUser, myId);
  const nextCard = temp.firstElementChild;
  if (nextCard) {
    card.replaceWith(nextCard);
    if (hadCommentFocus) {
      const nextInput = document.getElementById(`comment-input-${pid}`);
      if (nextInput) {
        nextInput.value = draftComment;
        nextInput.focus();
      }
    }
  }
}

function renderPostsFeed() {
  const list = document.getElementById("posts-feed-list");
  if (!list) return;

  const currentUser = activeSessionState.user;
  const myId = currentUser
    ? String(activeSessionState.mode === "supabase" ? currentUser.id : currentUser.email || currentUser.id)
    : "";

  const visiblePosts =
    feedFilterMode === "friends"
      ? feedPosts.filter((p) => friendIds.has(String(p.userId)))
      : feedPosts;

  if (!visiblePosts.length) {
    const emptyMsg =
      feedFilterMode === "friends"
        ? "Nenhuma publicação dos seus amigos ainda. Envie pedidos de amizade na aba Comunidade!"
        : "Nenhuma postagem ainda. Seja o primeiro a publicar!";
    list.innerHTML = `<div class="feed-item"><span>${emptyMsg}</span></div>`;
    updateFeedPaginationUI();
    return;
  }

  list.innerHTML = visiblePosts.map((p) => buildPostCardHtml(p, currentUser, myId)).join("");
  updateFeedPaginationUI();

  if (pendingHighlightPostId) {
    const targetId = pendingHighlightPostId;
    pendingHighlightPostId = null;
    window.requestAnimationFrame(() => focusPostInFeed(targetId));
  }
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
    return `<button type="button" role="radio" aria-checked="${selected}" data-key="${escapeAttr(a.key)}" class="avatar-option ${selected ? "selected" : ""}" onclick="selectAvatarPreset('${escapeAttr(a.key)}', '${prefix}')" title="${escapeAttr(a.label)}"><img src="${escapeAttr(a.src)}" alt="${escapeAttr(a.label)}" loading="lazy" data-fb="${escapeAttr(a.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}"><span>${escapeHtml(a.label)}</span></button>`;
  }).join("");
}

function syncSettingsForm() {
  const user = activeSessionState.user;
  if (!user) return;
  const editNick = document.getElementById("edit-nick");
  if (editNick) editNick.value = user.nick || "";
  selectAvatarPreset(AVATAR_MAP[user.badge] ? user.badge : AVATAR_PRESETS[0].key, "edit");
}

function populateGameSelect(filterText = "") {
  const select = document.getElementById("game-select");
  if (!select) return;
  const previous = select.value;
  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? GAME_CATALOG.filter((g) => g.label.toLowerCase().includes(q) || String(g.steamId || "").includes(q))
    : GAME_CATALOG;
  const list = filtered.length ? filtered : GAME_CATALOG;
  select.innerHTML = list.map((g) => `<option value="${escapeAttr(g.key)}">${escapeHtml(g.label)}</option>`).join("");
  if (list.some((g) => g.key === previous)) select.value = previous;
  else if (list[0]) select.value = list[0].key;
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY)) || [];
  } catch {
    return [];
  }
}
function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}
function getSessionEmail() {
  return localStorage.getItem(STORAGE_SESSION_KEY);
}
function setSessionEmail(email) {
  email ? localStorage.setItem(STORAGE_SESSION_KEY, email) : localStorage.removeItem(STORAGE_SESSION_KEY);
}

async function loadFriendships() {
  const current = activeSessionState.user;
  if (!current) {
    friendIds = new Set();
    incomingRequestIds = new Set();
    outgoingRequestIds = new Set();
    return;
  }
  const myKey = String(activeSessionState.mode === "supabase" ? current.id : current.email);
  const localFriends = readLocalJson(STORAGE_FRIENDS_LOCAL_KEY, {});
  const localReqs = readLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, []);
  const sb = getActiveSupabase();

  if (activeSessionState.mode === "supabase" && sb) {
    const [{ data: friendsData, error: fErr }, { data: reqData, error: rErr }] = await Promise.all([
      sb.from("friendships").select("friend_id").eq("user_id", current.id),
      sb
        .from("friend_requests")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${current.id},addressee_id.eq.${current.id}`)
        .eq("status", "pending"),
    ]);

    if (!fErr && Array.isArray(friendsData)) {
      friendIds = new Set(friendsData.map((r) => String(r.friend_id)));
    } else if (localFriends[myKey]) {
      friendIds = new Set(localFriends[myKey].map(String));
    }

    if (!rErr && Array.isArray(reqData)) {
      incomingRequestIds = new Set();
      outgoingRequestIds = new Set();
      reqData.forEach((r) => {
        if (String(r.addressee_id) === String(current.id)) incomingRequestIds.add(String(r.requester_id));
        if (String(r.requester_id) === String(current.id)) outgoingRequestIds.add(String(r.addressee_id));
      });
    } else {
      localReqs.forEach((r) => {
        if (r.status !== "pending") return;
        if (String(r.addresseeId) === myKey) incomingRequestIds.add(String(r.requesterId));
        if (String(r.requesterId) === myKey) outgoingRequestIds.add(String(r.addresseeId));
      });
    }
    return;
  }

  friendIds = new Set((localFriends[myKey] || []).map(String));
  incomingRequestIds = new Set();
  outgoingRequestIds = new Set();
  localReqs.forEach((r) => {
    if (r.status !== "pending") return;
    if (String(r.addresseeId) === myKey) incomingRequestIds.add(String(r.requesterId));
    if (String(r.requesterId) === myKey) outgoingRequestIds.add(String(r.addresseeId));
  });
}

async function addFriend(targetId) {
  const current = activeSessionState.user;
  if (!current || !targetId) return;
  const tid = String(targetId);
  const myKey = String(activeSessionState.mode === "supabase" ? current.id : current.email);
  if (tid === myKey || friendIds.has(tid)) return;

  if (incomingRequestIds.has(tid)) {
    return acceptFriendRequest(tid);
  }

  outgoingRequestIds.add(tid);
  renderCommunityPanels();

  const localReqs = readLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, []);
  const localId = `req_${Date.now()}`;
  if (!localReqs.some((r) => r.status === "pending" && String(r.requesterId) === myKey && String(r.addresseeId) === tid)) {
    localReqs.push({ id: localId, requesterId: myKey, addresseeId: tid, status: "pending" });
    writeLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, localReqs);
  }

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.rpc("rpc_send_friend_request", { p_addressee_id: tid });
    if (error) {
      outgoingRequestIds.delete(tid);
      renderCommunityPanels();
      return setCommunityFeedback(`Erro ao enviar pedido: ${error.message}`, "error");
    }
    setCommunityFeedback("Pedido de amizade enviado!", "warn");
    return;
  }

  await createNotification({
    targetUserId: tid,
    type: "friend_request",
    message: `${current.nick} enviou um pedido de amizade.`,
    requestId: localId,
  });

  setCommunityFeedback("Pedido de amizade enviado!", "warn");
}

async function cancelFriendRequest(targetId) {
  const current = activeSessionState.user;
  if (!current || !targetId) return;
  const tid = String(targetId);
  const myKey = String(activeSessionState.mode === "supabase" ? current.id : current.email);
  outgoingRequestIds.delete(tid);
  renderCommunityPanels();

  const localReqs = readLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, []).filter(
    (r) => !(String(r.requesterId) === myKey && String(r.addresseeId) === tid)
  );
  writeLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, localReqs);

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error: rpcErr } = await sb.rpc("rpc_cancel_friend_request", { p_addressee_id: tid });
    if (rpcErr) {
      await sb.from("friend_requests").delete().eq("requester_id", current.id).eq("addressee_id", tid);
    }
  }
  setCommunityFeedback("Pedido cancelado.", "warn");
}

async function acceptFriendRequest(requesterId, requestId = "", notifId = "") {
  const current = activeSessionState.user;
  if (!current || !requesterId) return;
  const rid = String(requesterId);
  const myKey = String(activeSessionState.mode === "supabase" ? current.id : current.email);

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.rpc("rpc_accept_friend_request", { p_requester_id: rid });
    if (error) {
      return setCommunityFeedback(`Erro ao aceitar pedido: ${error.message}`, "error");
    }
    if (notifId) {
      await sb.from("notifications").update({ is_read: true }).eq("id", notifId);
    }
  } else {
    const localReqs = readLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, []).map((r) =>
      (requestId && r.id === requestId) || (String(r.requesterId) === rid && String(r.addresseeId) === myKey)
        ? { ...r, status: "accepted" }
        : r
    );
    writeLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, localReqs);

    const localFriends = readLocalJson(STORAGE_FRIENDS_LOCAL_KEY, {});
    localFriends[myKey] = [...new Set([...(localFriends[myKey] || []), rid])];
    localFriends[rid] = [...new Set([...(localFriends[rid] || []), myKey])];
    writeLocalJson(STORAGE_FRIENDS_LOCAL_KEY, localFriends);

    await createNotification({
      targetUserId: rid,
      type: "friend_accepted",
      message: `${current.nick} aceitou seu pedido de amizade!`,
    });
  }

  incomingRequestIds.delete(rid);
  outgoingRequestIds.delete(rid);
  friendIds.add(rid);

  notifications = notifications.map((n) => (n.id === notifId ? { ...n, type: "friend_accepted", isRead: true } : n));
  renderNotifications();
  renderCommunityPanels();
  renderPostsFeed();
  setCommunityFeedback("Pedido de amizade aceito!", "warn");
}

async function declineFriendRequest(requesterId, requestId = "", notifId = "") {
  const current = activeSessionState.user;
  if (!current || !requesterId) return;
  const rid = String(requesterId);
  const myKey = String(activeSessionState.mode === "supabase" ? current.id : current.email);

  incomingRequestIds.delete(rid);

  const localReqs = readLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, []).map((r) =>
    (requestId && r.id === requestId) || (String(r.requesterId) === rid && String(r.addresseeId) === myKey)
      ? { ...r, status: "declined" }
      : r
  );
  writeLocalJson(STORAGE_FRIEND_REQUESTS_LOCAL_KEY, localReqs);

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error: rpcErr } = await sb.rpc("rpc_decline_friend_request", { p_requester_id: rid });
    if (rpcErr) {
      await sb
        .from("friend_requests")
        .update({ status: "declined", updated_at: new Date().toISOString() })
        .eq("requester_id", rid)
        .eq("addressee_id", current.id);
    }
    if (notifId) await sb.from("notifications").update({ is_read: true }).eq("id", notifId);
  }

  notifications = notifications.map((n) => (n.id === notifId ? { ...n, isRead: true } : n));
  renderNotifications();
  renderCommunityPanels();
  setCommunityFeedback("Pedido recusado.", "warn");
}

async function removeFriend(targetId) {
  const current = activeSessionState.user;
  if (!current || !targetId) return;
  const tid = String(targetId);
  const myKey = String(activeSessionState.mode === "supabase" ? current.id : current.email);

  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb.rpc("rpc_remove_friend", { p_friend_id: tid });
    if (error) {
      return setCommunityFeedback(`Erro ao remover amigo: ${error.message}`, "error");
    }
  } else {
    const localFriends = readLocalJson(STORAGE_FRIENDS_LOCAL_KEY, {});
    localFriends[myKey] = (localFriends[myKey] || []).filter((id) => String(id) !== tid);
    localFriends[tid] = (localFriends[tid] || []).filter((id) => String(id) !== myKey);
    writeLocalJson(STORAGE_FRIENDS_LOCAL_KEY, localFriends);
  }

  friendIds.delete(tid);
  renderCommunityPanels();
  renderPostsFeed();
  setCommunityFeedback("Amigo removido da sua lista.", "warn");
}

function switchCommunitySubtab(subtab) {
  selectedStoryProfileId = null;
  communitySubtab = subtab === "friends" ? "friends" : "suggested";
  document.getElementById("subtab-suggested")?.classList.toggle("active", communitySubtab === "suggested");
  document.getElementById("subtab-friends")?.classList.toggle("active", communitySubtab === "friends");
  document.getElementById("community-suggested-panel")?.classList.toggle("hidden", communitySubtab !== "suggested");
  document.getElementById("community-friends-panel")?.classList.toggle("hidden", communitySubtab !== "friends");
  syncCommunityDirectoryVisibility();
}

function syncCommunityDirectoryVisibility() {
  const directoryEl = document.getElementById("community-directory-view");
  const cardEl = document.getElementById("selected-story-card");
  const hasProfile = Boolean(selectedStoryProfileId);
  directoryEl?.classList.toggle("hidden", hasProfile);
  if (!hasProfile && cardEl) {
    cardEl.classList.add("hidden");
    cardEl.innerHTML = "";
  }
}

async function loadCommunityProfiles() {
  const current = activeSessionState.user;
  const sb = getActiveSupabase();
  const list = [];

  if (activeSessionState.mode === "supabase" && sb) {
    const { data, error } = await sb.from("profiles").select("id, nick, platform, badge").limit(60);
    if (!error && Array.isArray(data)) {
      data.forEach((p) =>
        list.push({
          id: String(p.id),
          nick: p.nick || "Jogador",
          platform: p.platform || "",
          badge: p.badge || AVATAR_PRESETS[0].key,
          isMe: current && String(p.id) === String(current.id),
        })
      );
    }
  } else {
    getUsers().forEach((u) =>
      list.push({
        id: String(u.email),
        nick: u.nick || "Jogador",
        platform: u.platform || "",
        badge: u.badge || AVATAR_PRESETS[0].key,
        isMe: current && String(u.email).toLowerCase() === String(current.email || "").toLowerCase(),
      })
    );
  }

  communityProfiles = list;
  await loadFriendships();
  renderCommunityPanels();
}

function renderCommunityPanels() {
  const suggestedEl = document.getElementById("community-suggested-panel");
  const friendsEl = document.getElementById("community-friends-panel");
  if (!suggestedEl || !friendsEl) return;

  const q = communitySearchText.trim().toLowerCase();
  const others = communityProfiles.filter((p) => !p.isMe);
  const filtered = q ? others.filter((p) => p.nick.toLowerCase().includes(q)) : others;

  const friendsList = filtered.filter((p) => friendIds.has(p.id));
  const suggestedList = filtered.filter((p) => !friendIds.has(p.id));

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setTxt("community-count", others.length);
  setTxt("suggested-count", others.filter((p) => !friendIds.has(p.id)).length);
  setTxt("friends-count", others.filter((p) => friendIds.has(p.id)).length);

  const buildCard = (p, isFriend) => {
    const preset = AVATAR_MAP[p.badge] || AVATAR_PRESETS[0];
    const src = p.avatarUrl || preset.src;
    const isIncoming = incomingRequestIds.has(p.id);
    const isOutgoing = outgoingRequestIds.has(p.id);

    const actionHtml = isFriend
      ? `<button type="button" class="nav-btn logout-btn" onclick="removeFriend('${escapeAttr(p.id)}')">Excluir amigo</button>`
      : isIncoming
        ? `
          <button type="button" class="nav-btn accept-btn" onclick="acceptFriendRequest('${escapeAttr(p.id)}')">Aceitar</button>
          <button type="button" class="nav-btn logout-btn" onclick="declineFriendRequest('${escapeAttr(p.id)}')">Recusar</button>
        `
        : isOutgoing
          ? `<button type="button" class="nav-btn" onclick="cancelFriendRequest('${escapeAttr(p.id)}')">Solicitado</button>`
          : `<button type="button" class="nav-btn add-friend-btn" onclick="addFriend('${escapeAttr(p.id)}')">+ Adicionar</button>`;

    return `
      <div class="member-card">
        <div class="member-info">
          <img src="${escapeAttr(src)}" alt="${escapeAttr(p.nick)}" loading="lazy" data-fb="${escapeAttr(preset.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">
          <div>
            <strong>${escapeHtml(p.nick)}</strong>
            <span>${escapeHtml(p.platform || preset.label)}</span>
          </div>
        </div>
        <div class="member-actions">
          <button type="button" class="nav-btn" onclick="selectStoryProfile('${escapeAttr(p.id)}')">Ver perfil</button>
          ${actionHtml}
        </div>
      </div>
    `;
  };

  suggestedEl.innerHTML = suggestedList.length
    ? suggestedList.map((p) => buildCard(p, false)).join("")
    : `<div class="feed-item"><span>Nenhum perfil sugerido encontrado.</span></div>`;

  friendsEl.innerHTML = friendsList.length
    ? friendsList.map((p) => buildCard(p, true)).join("")
    : `<div class="feed-item"><span>Você ainda não adicionou amigos. Veja a aba Sugeridos!</span></div>`;

  syncCommunityDirectoryVisibility();
}

async function selectStoryProfile(id) {
  if (selectedStoryProfileId === id) {
    selectedStoryProfileId = null;
    renderCommunityPanels();
    return;
  }
  selectedStoryProfileId = id;
  syncCommunityDirectoryVisibility();

  const cardEl = document.getElementById("selected-story-card");
  const selected = communityProfiles.find((p) => p.id === id);
  if (!cardEl || !selected) {
    selectedStoryProfileId = null;
    syncCommunityDirectoryVisibility();
    return;
  }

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
        rating: Number(g.rating || 0),
        favorite: Boolean(g.favorite),
      }));
    }
  } else {
    friendGames = getUsers().find((u) => String(u.email) === String(selected.id))?.games || [];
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
    ? favorites
        .map(
          (g) =>
            `<div class="cover-tile">${buildImgTag(resolveGameEntry(g.gameKey, g.title, g.cover), "", g.title)}<div class="cover-tile-body"><strong>${escapeHtml(g.title)}</strong></div></div>`
        )
        .join("")
    : `<span style="font-size:12px;color:var(--muted);">Nenhum favorito ainda.</span>`;
  const compHtml = completed.length
    ? completed
        .map(
          (g) =>
            `<div class="cover-tile">${buildImgTag(resolveGameEntry(g.gameKey, g.title, g.cover), "", g.title)}<div class="cover-tile-body"><strong>${escapeHtml(g.title)}</strong><span>${escapeHtml(STATUS_LABELS[g.status] || g.status)} • ${g.rating}/10</span></div></div>`
        )
        .join("")
    : `<span style="font-size:12px;color:var(--muted);">Nenhum jogo zerado ainda.</span>`;

  cardEl.classList.remove("hidden");
  cardEl.innerHTML = `<div style="width:100%;display:flex;flex-direction:column;gap:14px;"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;"><div class="selected-story-info"><img src="${escapeAttr(src)}" alt="${escapeAttr(selected.nick)}" data-fb="${escapeAttr(preset.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}"><div><strong>${escapeHtml(selected.nick)}</strong><span>${escapeHtml(selected.platform || preset.label)}</span></div></div><button type="button" class="nav-btn" onclick="selectStoryProfile('${escapeAttr(selected.id)}')">← Voltar para Comunidade</button></div><div class="stats-row" style="margin-bottom:0;"><div class="stat-card"><span class="stat-val">${completed.length}</span><span class="stat-label">Zerados</span></div><div class="stat-card"><span class="stat-val">${avg}</span><span class="stat-label">Nota Média</span></div><div class="stat-card"><span class="stat-val">${platinas}</span><span class="stat-label">Platinas</span></div></div><div><strong style="font-size:13px;color:var(--accent);display:block;margin-bottom:8px;">⭐ Favoritos</strong><div class="covers-grid">${favHtml}</div></div><div><strong style="font-size:13px;color:var(--accent);display:block;margin-bottom:8px;">✅ Zerados</strong><div class="covers-grid">${compHtml}</div></div></div>`;
}

function toggleAuth(mode) {
  setAuthFeedback("");
  const isLogin = mode === "login";
  document.getElementById("btn-tab-login")?.classList.toggle("active", isLogin);
  document.getElementById("btn-tab-register")?.classList.toggle("active", !isLogin);
  document.getElementById("form-login")?.classList.toggle("hidden", !isLogin);
  document.getElementById("form-register")?.classList.toggle("hidden", isLogin);
}

function switchProfileSection(section) {
  const valid = ["games", "achievements", "settings"].includes(section) ? section : "games";
  localStorage.setItem(STORAGE_PROFILE_SECTION_KEY, valid);
  document.getElementById("subtab-games")?.classList.toggle("active", valid === "games");
  document.getElementById("subtab-achievements")?.classList.toggle("active", valid === "achievements");
  document.getElementById("subtab-settings")?.classList.toggle("active", valid === "settings");
  document.getElementById("profile-games-panel")?.classList.toggle("hidden", valid !== "games");
  document.getElementById("profile-achievements-panel")?.classList.toggle("hidden", valid !== "achievements");
  document.getElementById("profile-settings-panel")?.classList.toggle("hidden", valid !== "settings");
  if (valid === "settings") syncSettingsForm();
}

function switchTab(tab) {
  toggleMobileMenu(false);
  setFeedFeedback("");
  setSettingsFeedback("");
  setPostFeedback("");
  setCommunityFeedback("");
  setAdminFeedback("");

  let validTab = ["social", "community", "notifications", "profile", "admin"].includes(tab) ? tab : "profile";
  if (validTab === "admin" && !currentAdminRole) {
    validTab = "profile";
  }

  localStorage.setItem(STORAGE_ACTIVE_TAB_KEY, validTab);
  clearBootClasses();

  const authEl = document.getElementById("auth-section");
  if (authEl) {
    authEl.classList.add("hidden");
    authEl.style.display = "none";
  }

  document.getElementById("social-feed-section")?.classList.toggle("hidden", validTab !== "social");
  document.getElementById("community-section")?.classList.toggle("hidden", validTab !== "community");
  document.getElementById("notifications-section")?.classList.toggle("hidden", validTab !== "notifications");
  document.getElementById("admin-section")?.classList.toggle("hidden", validTab !== "admin");
  document.getElementById("profile-section")?.classList.toggle("hidden", validTab !== "profile");

  document.getElementById("nav-btn-social")?.classList.toggle("active", validTab === "social");
  document.getElementById("nav-btn-community")?.classList.toggle("active", validTab === "community");
  document.getElementById("nav-btn-notifications")?.classList.toggle("active", validTab === "notifications");
  document.getElementById("nav-btn-admin")?.classList.toggle("active", validTab === "admin");
  document.getElementById("nav-btn-profile")?.classList.toggle("active", validTab === "profile");

  if (validTab === "profile") {
    const savedSection = localStorage.getItem(STORAGE_PROFILE_SECTION_KEY) || "games";
    switchProfileSection(savedSection);
  }
  if (validTab === "community") {
    selectedStoryProfileId = null;
    syncCommunityDirectoryVisibility();
    loadCommunityProfiles();
  }
  if (validTab === "social") {
    loadFriendships().then(() => renderPostsFeed());
    if (!feedPosts.length) loadFeedPosts({ reset: true });
    else renderPostsFeed();
    subscribePostsRealtime();
  }
  if (validTab === "notifications") {
    loadFriendships().then(() => loadNotifications());
  }
  if (validTab === "admin") {
    loadAdminPanelData();
  }
}

function switchProfileSubtab(subtab) {
  const isFav = subtab === "favorites";
  document.getElementById("subtab-favorites")?.classList.toggle("active", isFav);
  document.getElementById("subtab-completed")?.classList.toggle("active", !isFav);
  document.getElementById("favorites-panel")?.classList.toggle("hidden", !isFav);
  document.getElementById("completed-panel")?.classList.toggle("hidden", isFav);
}

async function continueInLocalMode() {
  localStorage.setItem(STORAGE_FORCE_LOCAL_KEY, "1");
  const d = pendingDraftRegister || { nick: "Jogador", email: "jogador@local.test", pass: "123456", badge: "JOEL" };
  const preset = AVATAR_MAP[d.badge] || AVATAR_PRESETS[0];
  const users = getUsers();
  if (!users.some((u) => u.email === d.email)) {
    users.push({ nick: d.nick, email: d.email, pass: d.pass, platform: preset.label, badge: preset.key, games: [] });
    saveUsers(users);
  }
  setSessionEmail(d.email);
  await syncLocalState();
  renderAuthenticatedUI();
  switchTab("profile");
}

async function handleGoogleLogin() {
  setAuthFeedback("");
  const sb = getActiveSupabase();
  if (!sb) return setAuthFeedback("Supabase não está ativo.", "warn");
  localStorage.removeItem(STORAGE_FORCE_LOCAL_KEY);
  const { error } = await sb.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin + window.location.pathname },
  });
  if (error) setAuthFeedback(error.message, "error");
}

async function handleRegister(event) {
  event.preventDefault();
  setAuthFeedback("");
  const nick = document.getElementById("reg-nick").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const pass = document.getElementById("reg-pass").value;
  const preset = AVATAR_MAP[document.getElementById("reg-avatar").value] || AVATAR_PRESETS[0];
  pendingDraftRegister = { nick, email, pass, badge: preset.key };
  localStorage.removeItem(STORAGE_FORCE_LOCAL_KEY);
  const sb = getActiveSupabase();
  if (sb) {
    const { data, error } = await sb.auth.signUp({
      email,
      password: pass,
      options: { data: { nick, platform: preset.label, badge: preset.key } },
    });
    if (error) return setAuthFeedback(error.message, "error", true);
    const authUser = data.session?.user || data.user;
    if (authUser) {
      await sb.from("profiles").upsert({ id: authUser.id, nick, platform: preset.label, badge: preset.key });
      await syncSupabaseState(authUser);
      renderAuthenticatedUI();
      switchTab("profile");
    }
    return;
  }
  await continueInLocalMode();
}

async function handleLogin(event) {
  event.preventDefault();
  setAuthFeedback("");
  const email = document.getElementById("login-identifier").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;
  localStorage.removeItem(STORAGE_FORCE_LOCAL_KEY);
  const sb = getActiveSupabase();
  if (sb) {
    const { data, error } = await sb.auth.signInWithPassword({ email, password: pass });
    if (error) return setAuthFeedback(error.message, "error", true);
    await syncSupabaseState(data.user);
    renderAuthenticatedUI();
    switchTab("profile");
    return;
  }
  const user = getUsers().find((u) => u.email.toLowerCase() === email && u.pass === pass);
  if (!user) return setAuthFeedback("Credenciais inválidas.", "error");
  setSessionEmail(user.email);
  await syncLocalState();
  renderAuthenticatedUI();
  switchTab("profile");
}

async function saveProfileSettings(event) {
  event.preventDefault();
  if (!activeSessionState.user) return;
  const newNick = document.getElementById("edit-nick")?.value.trim();
  const preset = AVATAR_MAP[document.getElementById("edit-avatar")?.value] || AVATAR_PRESETS[0];
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) {
    const { error } = await sb
      .from("profiles")
      .upsert({ id: activeSessionState.user.id, nick: newNick, platform: preset.label, badge: preset.key });
    if (error) return setSettingsFeedback(error.message, "error");
  } else {
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === getSessionEmail());
    if (idx !== -1) {
      users[idx].nick = newNick;
      users[idx].platform = preset.label;
      users[idx].badge = preset.key;
      saveUsers(users);
    }
  }
  activeSessionState.user = { ...activeSessionState.user, nick: newNick, platform: preset.label, badge: preset.key, avatarUrl: "" };
  writeUserCache(activeSessionState.mode, activeSessionState.user);
  renderProfileAndFeed();
  loadCommunityProfiles();
  setSettingsFeedback("Perfil atualizado!", "warn");
}

async function logout() {
  document.getElementById("mobile-header-actions")?.classList.add("hidden");
  toggleMobileMenu(false);

  const sb = getActiveSupabase();
  if (sb) {
    if (postsChannel) {
      await sb.removeChannel(postsChannel);
      postsChannel = null;
    }
    if (notificationsChannel) {
      await sb.removeChannel(notificationsChannel);
      notificationsChannel = null;
    }
    if (friendRequestsChannel) {
      await sb.removeChannel(friendRequestsChannel);
      friendRequestsChannel = null;
    }
    await sb.auth.signOut();
  }
  setSessionEmail(null);
  localStorage.removeItem(STORAGE_ACTIVE_TAB_KEY);
  localStorage.removeItem(STORAGE_PROFILE_SECTION_KEY);
  localStorage.removeItem(STORAGE_USER_CACHE_KEY);
  clearBootClasses();
  document.documentElement.classList.add("tc-boot-guest");
  activeSessionState = { mode: getActiveSupabase() ? "supabase" : "local", user: null, games: [] };
  currentAdminRole = null;
  adminRolesList = [];
  updateAdminNavVisibility();
  communityProfiles = [];
  friendIds = new Set();
  incomingRequestIds = new Set();
  outgoingRequestIds = new Set();
  feedPosts = [];
  feedHasMore = false;
  editingPostId = null;
  editingCommentId = null;
  pendingHighlightPostId = null;
  postReactions = {};
  postComments = {};
  notifications = [];
  selectedStoryProfileId = null;
  syncCommunityDirectoryVisibility();
  ["nav-actions", "social-feed-section", "community-section", "notifications-section", "admin-section", "profile-section"].forEach((id) =>
    document.getElementById(id)?.classList.add("hidden")
  );
  renderNotifications();
  const authEl = document.getElementById("auth-section");
  if (authEl) {
    authEl.classList.remove("hidden");
    authEl.style.display = "";
  }
  toggleAuth("login");
}

async function syncSupabaseState(authUser) {
  const sb = getActiveSupabase();
  if (!sb || !authUser || isSyncingAuth) return;
  isSyncingAuth = true;
  try {
    const { data: profile } = await sb.from("profiles").select("nick, platform, badge").eq("id", authUser.id).maybeSingle();
    const preset = AVATAR_MAP[profile?.badge] || AVATAR_PRESETS[0];
    const nick = profile?.nick || authUser.email?.split("@")[0] || "Jogador";
    const { data: games } = await sb
      .from("user_games")
      .select("id, game_key, title, cover, status, rating, favorite")
      .eq("user_id", authUser.id)
      .order("created_at", { ascending: false });
    const userObj = {
      id: authUser.id,
      email: authUser.email,
      nick,
      platform: profile?.platform || preset.label,
      badge: preset.key,
      avatarUrl: "",
    };
    activeSessionState = {
      mode: "supabase",
      user: userObj,
      games: (games || []).map((g) => ({
        id: g.id,
        gameKey: g.game_key,
        title: g.title,
        cover: g.cover,
        status: g.status,
        rating: Number(g.rating || 0),
        favorite: Boolean(g.favorite),
      })),
    };
    writeUserCache("supabase", userObj);
  } finally {
    isSyncingAuth = false;
  }
}

async function syncLocalState() {
  const email = getSessionEmail();
  const user = email ? getUsers().find((u) => u.email === email) || null : null;
  activeSessionState = { mode: "local", user, games: user ? [...(user.games || [])] : [] };
  if (user) writeUserCache("local", user);
}

async function addGame(event) {
  event.preventDefault();
  if (!activeSessionState.user || isSubmittingGame) return;
  isSubmittingGame = true;
  try {
    const game = GAME_MAP[document.getElementById("game-select")?.value] || GAME_CATALOG[0];
    const status = document.getElementById("game-status").value;
    const rating = Math.min(10, Math.max(1, parseFloat(document.getElementById("game-rating").value) || 8));
    const favorite = status === "FUN" ? true : Boolean(document.getElementById("game-favorite").checked);
    const sb = getActiveSupabase();
    if (activeSessionState.mode === "supabase" && sb) {
      await sb.from("user_games").insert({
        user_id: activeSessionState.user.id,
        game_key: game.key,
        title: game.label,
        cover: game.cover,
        status,
        rating,
        favorite,
      });
      await syncSupabaseState(activeSessionState.user);
    } else {
      const users = getUsers();
      const idx = users.findIndex((u) => u.email === getSessionEmail());
      if (idx !== -1) {
        users[idx].games = [
          { id: String(Date.now()), gameKey: game.key, title: game.label, cover: game.cover, status, rating, favorite },
          ...(users[idx].games || []),
        ];
        saveUsers(users);
        activeSessionState.games = users[idx].games;
      }
    }
    renderProfileAndFeed();
    setFeedFeedback("Jogo adicionado ao perfil!", "warn");
  } finally {
    isSubmittingGame = false;
  }
}

async function toggleFavorite(id) {
  const cur = activeSessionState.games.find((g) => String(g.id) === String(id));
  if (!cur) return;
  cur.favorite = !cur.favorite;
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) await sb.from("user_games").update({ favorite: cur.favorite }).eq("id", id);
  else {
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === getSessionEmail());
    if (idx !== -1) {
      users[idx].games = activeSessionState.games;
      saveUsers(users);
    }
  }
  renderProfileAndFeed();
}

async function removeGame(id) {
  activeSessionState.games = activeSessionState.games.filter((g) => String(g.id) !== String(id));
  const sb = getActiveSupabase();
  if (activeSessionState.mode === "supabase" && sb) await sb.from("user_games").delete().eq("id", id);
  else {
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === getSessionEmail());
    if (idx !== -1) {
      users[idx].games = activeSessionState.games;
      saveUsers(users);
    }
  }
  renderProfileAndFeed();
}

function renderCoverTiles(containerId, list, emptyMsg, mode = "full") {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<div class="feed-item"><span>${escapeHtml(emptyMsg)}</span></div>`;
    return;
  }
  el.innerHTML = list
    .map(
      (g) =>
        `<div class="cover-tile">${buildImgTag(resolveGameEntry(g.gameKey, g.title, g.cover), "", g.title)}<div class="cover-tile-body"><strong>${escapeHtml(g.title)}</strong>${mode === "full" ? `<span>${escapeHtml(STATUS_LABELS[g.status] || g.status)} • ${g.rating}/10</span>` : ""}</div></div>`
    )
    .join("");
}

function renderProfileAndFeed() {
  const user = activeSessionState.user;
  if (!user) return;
  const preset = AVATAR_MAP[user.badge] || AVATAR_PRESETS[0];
  document.getElementById("profile-avatar").innerHTML = `<img src="${escapeAttr(user.avatarUrl || preset.src)}" alt="${escapeAttr(user.nick)}" data-fb="${escapeAttr(preset.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">`;
  document.getElementById("profile-nick-display").textContent = user.nick;
  document.getElementById("profile-platform-display").textContent = user.platform || preset.label;
  syncSettingsForm();

  const games = activeSessionState.games || [];
  const completed = games.filter(isCompletedGame);
  const favs = games.filter((g) => g.favorite || g.status === "FUN");
  const avg = completed.length
    ? (completed.reduce((s, g) => s + Number(g.rating || 0), 0) / completed.length).toFixed(1)
    : "0";
  document.getElementById("stat-zerados").textContent = String(completed.length);
  document.getElementById("stat-nota").textContent = avg;
  document.getElementById("stat-trofeus").textContent = String(
    completed.filter((g) => g.status === "PLATINUM" || g.status === "HUNDRED").length
  );

  renderCoverTiles("favorites-grid", favs, "Nenhum jogo favoritado ainda.", "minimal");
  const filter = document.getElementById("profile-status-filter")?.value || "ALL";
  renderCoverTiles(
    "completed-grid",
    filter === "ALL" ? completed : completed.filter((g) => g.status === filter),
    "Nenhum jogo zerado nesse status.",
    "full"
  );

  const feedList = document.getElementById("feed-list");
  feedList.innerHTML = games.length
    ? games
        .map(
          (g) =>
            `<article class="feed-item"><div class="feed-item-main">${buildImgTag(resolveGameEntry(g.gameKey, g.title, g.cover), "feed-cover", g.title)}<div><strong>${escapeHtml(g.title)}</strong><span>${escapeHtml(STATUS_LABELS[g.status] || g.status)} • ${g.rating}/10</span></div></div><div class="feed-actions"><button type="button" class="nav-btn" onclick="toggleFavorite('${escapeAttr(String(g.id))}')">${g.favorite ? "★ Favorito" : "☆ Favoritar"}</button><button type="button" class="nav-btn logout-btn" onclick="removeGame('${escapeAttr(String(g.id))}')">Remover</button></div></article>`
        )
        .join("")
    : `<div class="feed-item"><span>Nenhum jogo registrado.</span></div>`;
}

function renderAuthenticatedUI() {
  if (!activeSessionState.user) return;
  clearBootClasses();

  const authEl = document.getElementById("auth-section");
  if (authEl) {
    authEl.classList.add("hidden");
    authEl.style.display = "none";
  }

  document.getElementById("mobile-header-actions")?.classList.remove("hidden");

  const navEl = document.getElementById("nav-actions");
  if (navEl) {
    navEl.classList.remove("hidden");
    navEl.style.display = "";
  }

  renderProfileAndFeed();
  loadMyAdminRole();
  loadCommunityProfiles();
  loadFeedPosts({ reset: true });
  subscribePostsRealtime();
  loadNotifications();
  subscribeNotificationsRealtime();
}

document.addEventListener("DOMContentLoaded", async () => {
  renderAvatarPicker("reg");
  renderAvatarPicker("edit");
  renderEmojiBar();
  populateGameSelect("");
  document.getElementById("game-filter")?.addEventListener("input", (e) => populateGameSelect(e.target.value));
  document.getElementById("post-media-file")?.addEventListener("change", handlePostMediaChange);
  document.getElementById("community-search")?.addEventListener("input", (e) => {
    communitySearchText = e.target.value;
    renderCommunityPanels();
  });

  const savedTab = localStorage.getItem(STORAGE_ACTIVE_TAB_KEY) || "profile";
  const cached = readUserCache();
  if (cached?.user && !activeSessionState.user) {
    activeSessionState = { mode: cached.mode || "supabase", user: cached.user, games: [] };
    renderAuthenticatedUI();
    switchTab(savedTab);
  }

  const sb = getActiveSupabase();
  if (sb) {
    const { data } = await sb.auth.getSession();
    if (data.session?.user) {
      await syncSupabaseState(data.session.user);
      renderAuthenticatedUI();
      switchTab(savedTab);
      return;
    }
  }
  await syncLocalState();
  if (activeSessionState.user) {
    renderAuthenticatedUI();
    switchTab(savedTab);
  } else {
    clearBootClasses();
    document.documentElement.classList.add("tc-boot-guest");
    const authEl = document.getElementById("auth-section");
    if (authEl) {
      authEl.classList.remove("hidden");
      authEl.style.display = "";
    }
  }
});