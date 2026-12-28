const SUPABASE_URL = "https://gqkwgewrrkeqjtdxfbjx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_5qyXR_WmWqBvjonPgMzBbQ_Z1M34TYM";

const STORAGE_USERS_KEY = "trophycase_users_v2";
const STORAGE_SESSION_KEY = "trophycase_session_v2";
const STORAGE_FORCE_LOCAL_KEY = "trophycase_force_local_v1";

const STATUS_LABELS = {
  PLATINUM: "🏆 Platina",
  STORY: "✅ Zerado (História)",
  FUN: "😄 Zerado por diversão",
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
  { key: "GERALT", label: "Geralt (Witcher 3)", gameKey: "Witcher3", src: "assets/chars/geralt.png", fallback: makeCharFallback("GW", "#3a3f4b", "#13161c") },
  { key: "V", label: "V (Cyberpunk)", gameKey: "CP2077", src: "assets/chars/v.png", fallback: makeCharFallback("V", "#f7d51d", "#292204") },
  { key: "KRATOS", label: "Kratos (GoW)", gameKey: "GOWR", src: "assets/chars/kratos.png", fallback: makeCharFallback("KR", "#8b1e24", "#240709") },
  { key: "PETER", label: "Peter Parker", gameKey: "SPIDERMAN2", src: "assets/chars/peter.png", fallback: makeCharFallback("PP", "#b91c1c", "#1d0707") },
  { key: "JIN", label: "Jin (Tsushima)", gameKey: "GOT", src: "assets/chars/jin.png", fallback: makeCharFallback("JS", "#991b1b", "#1c0808") },
  { key: "LEON", label: "Leon (RE4)", gameKey: "RE4", src: "assets/chars/leon.png", fallback: makeCharFallback("LK", "#1f2937", "#0b0f17") },
  { key: "DOVAHKIIN", label: "Dovahkiin (Skyrim)", gameKey: "SKYRIM", src: "assets/chars/dovahkiin.png", fallback: makeCharFallback("DB", "#374151", "#111827") },
];

const AVATAR_MAP = Object.fromEntries(AVATAR_PRESETS.map((a) => [a.key, a]));

const GAME_CATALOG = [
  { key: "RDR2", label: "Red Dead Redemption 2", steamId: 1174180, local: "assets/rdr2.png" },
  { key: "TLOU1", label: "The Last of Us Part I", steamId: 1888930, local: "assets/tlou1.png" },
  { key: "TLOU2", label: "The Last of Us Part II Remastered", steamId: 2531310, local: "assets/tlou2.png" },
  { key: "Witcher3", label: "The Witcher 3: Wild Hunt", steamId: 292030, local: "assets/witcher3.png" },
  { key: "CS2", label: "Counter-Strike 2", steamId: 730, local: "assets/cs2.png" },
  { key: "Valorant", label: "Valorant", steamId: 1091500, local: "assets/valorant.png" },
  { key: "GTA5", label: "Grand Theft Auto V", steamId: 271590, local: "assets/gta5.png" },
  { key: "GTASA", label: "Grand Theft Auto: San Andreas", steamId: 1547000, local: "assets/gtasa.png" },
  { key: "RDR1", label: "Red Dead Redemption", steamId: 2668510, local: "assets/rdr1.png" },
  { key: "GTA4", label: "Grand Theft Auto IV", steamId: 12210, local: "assets/gta4.png" },
  { key: "CP2077", label: "Cyberpunk 2077", steamId: 1091500, local: "assets/cp2077.png" },
  { key: "GOWR", label: "God of War Ragnarök", steamId: 2322010, local: "assets/gowr.png" },
  { key: "GOW2018", label: "God of War (2018)", steamId: 1593500, local: "assets/gow2018.png" },
  { key: "GOT", label: "Ghost of Tsushima Director's Cut", steamId: 2215430, local: "assets/got.png" },
  { key: "SPIDERMAN2", label: "Marvel's Spider-Man 2", steamId: 2651280, local: "assets/spiderman2.png" },
  { key: "RE6", label: "Resident Evil 6", steamId: 221040, local: "assets/re6.png" },
  { key: "RE5", label: "Resident Evil 5", steamId: 21690, local: "assets/re5.png" },
  { key: "RE4", label: "Resident Evil 4", steamId: 2050650, local: "assets/re4.png" },
  { key: "RE3R", label: "Resident Evil 3", steamId: 952060, local: "assets/re3r.png" },
  { key: "RE2R", label: "Resident Evil 2", steamId: 883710, local: "assets/re2r.png" },
  { key: "ELDENRING", label: "Elden Ring", steamId: 1245620, local: "assets/eldenring.png" },
  { key: "BG3", label: "Baldur's Gate 3", steamId: 1086940, local: "assets/bg3.png" },
  { key: "SKYRIM", label: "The Elder Scrolls V: Skyrim Special Edition", steamId: 489830, local: "assets/skyrim.png" },
  { key: "HOLLOWKNIGHT", label: "Hollow Knight", steamId: 367520, local: "assets/hollowknight.png" },
  { key: "HADES2", label: "Hades II", steamId: 1145350, local: "assets/hades2.png" },
  { key: "SEKIRO", label: "Sekiro: Shadows Die Twice", steamId: 814380, local: "assets/sekiro.png" },
  { key: "DS3", label: "Dark Souls III", steamId: 374320, local: "assets/ds3.png" },
  { key: "DEATHSTRANDING", label: "Death Stranding Director's Cut", steamId: 1850570, local: "assets/deathstranding.png" },
  { key: "ALANWAKE2", label: "Alan Wake 2", steamId: 108710, local: "assets/alanwake2.png" },
  { key: "CONTROL", label: "Control Ultimate Edition", steamId: 870780, local: "assets/control.png" },
  { key: "MHWILDS", label: "Monster Hunter Wilds", steamId: 2246340, local: "assets/mhwilds.png" },
  { key: "APEX", label: "Apex Legends", steamId: 1172470, local: "assets/apex.png" },
  { key: "ROCKETLEAGUE", label: "Rocket League", steamId: 252950, local: "assets/rocketleague.png" },
].map((g) => ({
  ...g,
  fallback: `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${g.steamId}/header.jpg`,
  cover: g.local || `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${g.steamId}/header.jpg`,
}));

const GAME_MAP = Object.fromEntries(GAME_CATALOG.map((g) => [g.key, g]));

const hasSupabaseConfig =
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.trim().length > 0 &&
  Boolean(window.supabase?.createClient);

const sbClient = hasSupabaseConfig
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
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

let pendingDraftRegister = null;
let steamSearchTimer = null;
let selectedGameEntry = GAME_CATALOG[0] || null;
let lastSearchResults = [];
let isSubmittingGame = false;

function extractSteamAppId(input) {
  if (!input) return null;
  const trimmed = String(input).trim();
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  const match = trimmed.match(/\/app\/(\d+)/i);
  return match ? Number(match[1]) : null;
}

function buildSteamGameEntry(steamId, customTitle = "") {
  const id = Number(steamId);
  const fallback = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${id}/header.jpg`;
  return {
    key: `STEAM_${id}`,
    label: customTitle.trim() || `Steam App #${id}`,
    steamId: id,
    local: null,
    fallback,
    cover: fallback,
  };
}

function resolveGameEntry(gameKey, title = "", cover = "") {
  if (GAME_MAP[gameKey]) return GAME_MAP[gameKey];
  const steamId = String(gameKey || "").match(/^STEAM_(\d+)$/)?.[1];
  if (steamId) {
    const entry = buildSteamGameEntry(steamId, title);
    if (cover) entry.cover = cover;
    return entry;
  }
  return { key: gameKey || "GAME", fallback: cover };
}

function setAuthFeedback(message, type = "error", showLocalFallback = false) {
  const el = document.getElementById("auth-feedback");
  const fallbackBtn = document.getElementById("btn-local-fallback");
  if (fallbackBtn) fallbackBtn.classList.toggle("hidden", !showLocalFallback);
  if (!el) return;
  if (!message) {
    el.textContent = "";
    el.className = "auth-feedback hidden";
    return;
  }
  el.textContent = message;
  el.className = `auth-feedback ${type}`;
}

function setFeedFeedback(message, type = "error") {
  let el = document.getElementById("feed-feedback");
  if (!el) {
    const feedSection = document.getElementById("feed-section");
    const form = feedSection?.querySelector("form");
    if (!feedSection || !form) return;
    el = document.createElement("div");
    el.id = "feed-feedback";
    el.setAttribute("role", "alert");
    feedSection.insertBefore(el, form);
  }
  if (!message) {
    el.textContent = "";
    el.className = "auth-feedback hidden";
    return;
  }
  el.textContent = message;
  el.className = `auth-feedback ${type}`;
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

function selectAvatarPreset(key) {
  const preset = AVATAR_MAP[key] || AVATAR_PRESETS[0];
  document.getElementById("reg-avatar").value = preset.key;
  document.getElementById("reg-avatar-label").textContent = preset.label;
  document.querySelectorAll("#reg-avatar-grid .avatar-option").forEach((btn) => {
    const active = btn.dataset.key === preset.key;
    btn.classList.toggle("selected", active);
    btn.setAttribute("aria-checked", String(active));
  });
}

function renderAvatarPicker() {
  const grid = document.getElementById("reg-avatar-grid");
  if (!grid) return;
  const currentKey = document.getElementById("reg-avatar")?.value || AVATAR_PRESETS[0].key;
  grid.innerHTML = AVATAR_PRESETS.map((a) => {
    const selected = a.key === currentKey;
    return `
      <button type="button" role="radio" aria-checked="${selected}" data-key="${escapeAttr(a.key)}"
        class="avatar-option ${selected ? "selected" : ""}" onclick="selectAvatarPreset('${escapeAttr(a.key)}')"
        title="${escapeAttr(a.label)}">
        <img src="${escapeAttr(a.src)}" alt="${escapeAttr(a.label)}" loading="lazy"
          data-fb="${escapeAttr(a.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">
        <span>${escapeHtml(a.label)}</span>
      </button>
    `;
  }).join("");
}

function setSelectedGame(entry) {
  selectedGameEntry = entry;
  const keyInput = document.getElementById("game-selected-key");
  const searchInput = document.getElementById("game-search");
  const badge = document.getElementById("game-selected-badge");
  const resultsBox = document.getElementById("game-results");

  if (keyInput) keyInput.value = entry ? entry.key : "";
  if (searchInput && entry) searchInput.value = entry.label;
  if (badge) {
    if (entry) {
      badge.textContent = `Selecionado: ${entry.label}${entry.steamId ? ` (App ID ${entry.steamId})` : ""}`;
      badge.classList.remove("hidden");
    } else {
      badge.textContent = "";
      badge.classList.add("hidden");
    }
  }
  if (resultsBox) resultsBox.classList.add("hidden");
}

function renderGameResults(items) {
  lastSearchResults = items;
  const box = document.getElementById("game-results");
  if (!box) return;

  if (!items.length) {
    box.innerHTML = `<div class="game-result-item"><span>Nenhum jogo encontrado. Digite o App ID ou URL abaixo.</span></div>`;
    box.classList.remove("hidden");
    return;
  }

  box.innerHTML = items
    .map((item, idx) => {
      const source = item.local ? "Local" : "Steam";
      return `
        <button type="button" role="option" class="game-result-item" data-idx="${idx}" onclick="pickGameResult(${idx})">
          <span>${escapeHtml(item.label)}</span>
          <span class="game-result-meta">${source}${item.steamId ? ` • #${item.steamId}` : ""}</span>
        </button>
      `;
    })
    .join("");
  box.classList.remove("hidden");
}

function pickGameResult(idx) {
  const item = lastSearchResults[idx];
  if (!item) return;
  GAME_MAP[item.key] = item;
  setSelectedGame(item);
  setFeedFeedback("");
}

async function fetchWithTimeout(url, ms = 4500) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), ms) : null;
  try {
    return await fetch(url, controller ? { signal: controller.signal } : undefined);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function searchSteamAppsRemote(term) {
  const sb = getActiveSupabase();
  const clean = term.trim();
  if (!sb || clean.length < 2) return [];

  try {
    let query = sb.from("steam_apps").select("app_id, name").limit(60);
    query = /^\d+$/.test(clean) ? query.eq("app_id", Number(clean)) : query.ilike("name", `%${clean}%`);
    const { data, error } = await query;
    if (error || !Array.isArray(data)) return [];
    return data.map((row) => buildSteamGameEntry(row.app_id, row.name));
  } catch {
    return [];
  }
}

async function searchSteamStoreFallback(term) {
  const steamUrl = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(term)}&l=brazilian&cc=BR`;
  const endpoints = [
    steamUrl,
    `https://corsproxy.io/?${encodeURIComponent(steamUrl)}`,
  ];

  for (const url of endpoints) {
    try {
      const res = await fetchWithTimeout(url, 4500);
      if (!res.ok) continue;
      const data = await res.json();
      const list = Array.isArray(data?.items) ? data.items : [];
      if (list.length) {
        return list
          .filter((it) => it?.id && it?.name)
          .map((it) => buildSteamGameEntry(it.id, it.name));
      }
    } catch {
      // tenta próximo endpoint
    }
  }
  return [];
}

async function searchAllSteamGames(term) {
  const clean = term.trim();
  const ql = clean.toLowerCase();

  const localMatches = !clean
    ? GAME_CATALOG.slice(0, 25)
    : GAME_CATALOG.filter((g) => g.label.toLowerCase().includes(ql) || String(g.steamId || "").includes(clean));

  if (clean.length < 2) return localMatches;

  let remote = await searchSteamAppsRemote(clean);
  if (!remote.length) {
    remote = await searchSteamStoreFallback(clean);
  }

  const merged = [...localMatches];
  for (const r of remote) {
    if (!merged.some((m) => String(m.steamId) === String(r.steamId) || m.key === r.key)) {
      merged.push(r);
    }
  }
  return merged.slice(0, 60);
}

function setSliceBackground(el, url) {
  if (!url) return;
  el.style.backgroundImage = `linear-gradient(180deg, rgba(8, 9, 12, 0.35), rgba(8, 9, 12, 0.9)), url("${url}")`;
  el.style.backgroundSize = "cover";
  el.style.backgroundPosition = "center";
}

function applyBackgroundCovers() {
  const slices = Array.from(document.querySelectorAll(".bg-collage .game-slice"));
  slices.forEach((el, idx) => {
    const game = GAME_CATALOG[idx % GAME_CATALOG.length];
    if (!game) return;
    const primary = game.local || game.fallback;
    const probe = new Image();
    probe.onload = () => setSliceBackground(el, primary);
    probe.onerror = () => setSliceBackground(el, game.fallback);
    probe.src = primary;
  });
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
  const isProfile = tab === "profile";
  document.getElementById("profile-section")?.classList.toggle("hidden", !isProfile);
  document.getElementById("feed-section")?.classList.toggle("hidden", isProfile);
  const btns = document.querySelectorAll("#nav-actions .nav-btn:not(.logout-btn)");
  btns[0]?.classList.toggle("active", isProfile);
  btns[1]?.classList.toggle("active", !isProfile);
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
  switchTab("profile");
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

async function logout() {
  const sb = getActiveSupabase();
  if (sb) await sb.auth.signOut();
  setSessionEmail(null);
  activeSessionState = { mode: getActiveSupabase() ? "supabase" : "local", user: null, games: [] };
  document.getElementById("nav-actions")?.classList.add("hidden");
  document.getElementById("auth-section")?.classList.remove("hidden");
  document.getElementById("profile-section")?.classList.add("hidden");
  document.getElementById("feed-section")?.classList.add("hidden");
  toggleAuth("login");
}

async function syncSupabaseState(authUser) {
  const sb = getActiveSupabase();
  if (!sb || !authUser) return;

  const { data: profile } = await sb.from("profiles").select("nick, platform, badge").eq("id", authUser.id).maybeSingle();
  const meta = authUser.user_metadata || {};
  const badge = profile?.badge || meta.badge || AVATAR_PRESETS[0].key;
  const preset = AVATAR_MAP[badge] || AVATAR_PRESETS[0];
  const nick = profile?.nick || meta.nick || authUser.email?.split("@")[0] || "Jogador";
  const platform = profile?.platform || meta.platform || preset.label;

  if (!profile) await sb.from("profiles").upsert({ id: authUser.id, nick, platform, badge });

  const { data: games, error } = await sb
    .from("user_games")
    .select("id, game_key, title, cover, status, rating, favorite, steam_app_id")
    .eq("user_id", authUser.id)
    .order("created_at", { ascending: false });

  if (error) {
    setFeedFeedback(`Aviso ao carregar jogos do Supabase: ${error.message}`, "warn");
  }

  activeSessionState = {
    mode: "supabase",
    user: { id: authUser.id, email: authUser.email, nick, platform, badge },
    games: (games || []).map((g) => ({
      id: g.id,
      gameKey: g.game_key,
      title: g.title,
      cover: g.cover,
      status: g.status,
      rating: Number(g.rating),
      favorite: Boolean(g.favorite),
      steamAppId: g.steam_app_id,
    })),
  };
}

async function syncLocalState() {
  const email = getSessionEmail();
  const user = email ? getUsers().find((u) => u.email === email) || null : null;
  activeSessionState = { mode: "local", user, games: user ? [...(user.games || [])] : [] };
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
    const customInput = document.getElementById("game-custom-steam")?.value || "";
    const customSteamId = extractSteamAppId(customInput);
    const typedTitle = document.getElementById("game-search")?.value.trim() || "";

    let game = selectedGameEntry;
    if (customSteamId) {
      game = buildSteamGameEntry(customSteamId, typedTitle && !/^\d+$/.test(typedTitle) ? typedTitle : "");
    } else if (!game && typedTitle) {
      const matches = await searchAllSteamGames(typedTitle);
      game = matches[0] || {
        key: `CUSTOM_${typedTitle.toUpperCase().replace(/[^A-Z0-9]+/g, "_").slice(0, 32) || "GAME"}`,
        label: typedTitle,
        steamId: null,
        local: null,
        fallback: "",
        cover: "",
      };
    }

    if (!game) {
      setFeedFeedback("Selecione um jogo da pesquisa ou informe um Steam App ID / URL.", "warn");
      return;
    }

    GAME_MAP[game.key] = game;
    const gameKey = game.key;
    const status = document.getElementById("game-status").value;
    const rawRating = parseFloat(document.getElementById("game-rating").value);
    if (Number.isNaN(rawRating)) {
      setFeedFeedback("Informe uma nota válida entre 1 e 10.", "warn");
      return;
    }
    const rating = Math.min(10, Math.max(1, rawRating));
    const favorite = Boolean(document.getElementById("game-favorite").checked);

    const sb = getActiveSupabase();
    if (activeSessionState.mode === "supabase" && sb) {
      let { error } = await sb.from("user_games").insert({
        user_id: activeSessionState.user.id,
        game_key: gameKey,
        steam_app_id: game.steamId || null,
        title: game.label,
        cover: game.cover,
        status,
        rating,
        favorite,
      });

      // Fallback caso a tabela no Supabase não tenha a coluna steam_app_id
      if (error && String(error.message || "").toLowerCase().includes("steam_app_id")) {
        const retry = await sb.from("user_games").insert({
          user_id: activeSessionState.user.id,
          game_key: gameKey,
          title: game.label,
          cover: game.cover,
          status,
          rating,
          favorite,
        });
        error = retry.error;
      }

      if (error) {
        saveGameLocally({
          id: String(Date.now()),
          gameKey,
          steamAppId: game.steamId || null,
          title: game.label,
          cover: game.cover,
          status,
          rating,
          favorite,
        });
        setFeedFeedback(`Supabase recusou (${error.message}). Jogo salvo localmente para não perder.`, "warn");
      } else {
        const { data: authData } = await sb.auth.getUser();
        if (authData.user) await syncSupabaseState(authData.user);
        setFeedFeedback("Jogo adicionado com sucesso!", "warn");
      }
    } else {
      saveGameLocally({
        id: String(Date.now()),
        gameKey,
        steamAppId: game.steamId || null,
        title: game.label,
        cover: game.cover,
        status,
        rating,
        favorite,
      });
      setFeedFeedback("Jogo adicionado no modo local.", "warn");
    }

    event.target.reset();
    setSelectedGame(GAME_CATALOG[0] || null);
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
  const label = escapeAttr(game?.key || "GAME");
  return `<img class="${cls}" src="${escapeAttr(src)}" alt="${escapeAttr(alt)}" loading="lazy" data-fb="${escapeAttr(fb)}" onerror="if(this.dataset.fb && this.src!==this.dataset.fb){this.src=this.dataset.fb;return;}const d=document.createElement('div');d.className='feed-cover-fallback';d.textContent='${label}';this.replaceWith(d);">`;
}

function renderCoverTiles(containerId, list, emptyMsg) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<div class="feed-item"><span>${escapeHtml(emptyMsg)}</span></div>`;
    return;
  }
  el.innerHTML = list.map((g) => {
    const game = resolveGameEntry(g.gameKey, g.title, g.cover);
    return `
      <div class="cover-tile">
        ${buildImgTag(game, "", `Capa de ${g.title}`)}
        <div class="cover-tile-body">
          <strong>${g.favorite ? "⭐ " : ""}${escapeHtml(g.title)}</strong>
          <span>${escapeHtml(STATUS_LABELS[g.status] || g.status)} • ${g.rating}/10</span>
        </div>
      </div>
    `;
  }).join("");
}

function renderProfileAndFeed() {
  const user = activeSessionState.user;
  if (!user) return logout();

  const preset = AVATAR_MAP[user.badge] || AVATAR_PRESETS[0];
  const avatarBox = document.getElementById("profile-avatar");
  if (avatarBox) {
    avatarBox.innerHTML = `<img src="${escapeAttr(preset.src)}" alt="${escapeAttr(preset.label)}" data-fb="${escapeAttr(preset.fallback)}" onerror="this.onerror=null;if(this.dataset.fb){this.src=this.dataset.fb;}">`;
  }
  document.getElementById("profile-nick-display").textContent = user.nick;
  document.getElementById("profile-platform-display").textContent = user.platform || preset.label;

  const games = activeSessionState.games || [];
  const total = games.length;
  const avg = total ? (games.reduce((acc, g) => acc + Number(g.rating || 0), 0) / total).toFixed(1) : "0";
  const platinas = games.filter((g) => g.status === "PLATINUM" || g.status === "HUNDRED").length;

  document.getElementById("stat-zerados").textContent = String(total);
  document.getElementById("stat-nota").textContent = avg;
  document.getElementById("stat-trofeus").textContent = String(platinas);

  renderCoverTiles("favorites-grid", games.filter((g) => g.favorite), "Nenhum jogo favoritado ainda.");
  const statusFilter = document.getElementById("profile-status-filter")?.value || "ALL";
  const filtered = statusFilter === "ALL" ? games : games.filter((g) => g.status === statusFilter);
  renderCoverTiles("completed-grid", filtered, "Nenhum jogo nesse status ainda.");

  const feedList = document.getElementById("feed-list");
  if (!games.length) {
    feedList.innerHTML = `<div class="feed-item"><span>Nenhum jogo registrado ainda. Selecione um acima.</span></div>`;
    return;
  }

  feedList.innerHTML = games.map((g) => {
    const game = resolveGameEntry(g.gameKey, g.title, g.cover);
    const safeId = escapeAttr(String(g.id));
    return `
      <article class="feed-item">
        <div class="feed-item-main">
          ${buildImgTag(game, "feed-cover", `Capa de ${g.title}`)}
          <div>
            <strong>${escapeHtml(g.title)}</strong>
            <span>${escapeHtml(STATUS_LABELS[g.status] || g.status)} • Nota ${g.rating}/10</span>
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
  if (!activeSessionState.user) return logout();
  document.getElementById("auth-section")?.classList.add("hidden");
  document.getElementById("nav-actions")?.classList.remove("hidden");
  renderProfileAndFeed();
}

function setupGameFilter() {
  const input = document.getElementById("game-search");
  const resultsBox = document.getElementById("game-results");
  if (!input || !resultsBox) return;

  const runSearch = async () => {
    const items = await searchAllSteamGames(input.value);
    renderGameResults(items);
  };

  input.addEventListener("focus", runSearch);
  input.addEventListener("input", () => {
    selectedGameEntry = null;
    document.getElementById("game-selected-key").value = "";
    clearTimeout(steamSearchTimer);
    steamSearchTimer = setTimeout(runSearch, 220);
  });

  document.addEventListener("click", (ev) => {
    if (!ev.target.closest(".game-picker")) {
      resultsBox.classList.add("hidden");
    }
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  applyBackgroundCovers();
  renderAvatarPicker();
  setSelectedGame(GAME_CATALOG[0] || null);
  setupGameFilter();

  const sb = getActiveSupabase();
  if (sb) {
    sb.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await syncSupabaseState(session.user);
        renderAuthenticatedUI();
      }
    });
    const { data } = await sb.auth.getSession();
    if (data.session?.user) {
      await syncSupabaseState(data.session.user);
      renderAuthenticatedUI();
      switchTab("profile");
    }
    return;
  }

  await syncLocalState();
  if (activeSessionState.user) {
    renderAuthenticatedUI();
    switchTab("profile");
  }
});
