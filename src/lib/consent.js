const CONSENT_COOKIE = 'cg_portfolio_consent';
const LANG_COOKIE = 'cg_portfolio_lang';
const THEME_COOKIE = 'cg_portfolio_theme';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

function isSecureContextCookie() {
  return typeof window !== 'undefined' && window.location.protocol === 'https:';
}

function readCookie(name) {
  if (typeof document === 'undefined') return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

function writeCookie(name, value, maxAge = MAX_AGE_SECONDS) {
  if (typeof document === 'undefined') return;
  const secure = isSecureContextCookie() ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

function deleteCookie(name) {
  if (typeof document === 'undefined') return;
  const secure = isSecureContextCookie() ? '; Secure' : '';
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
}

export function getStoredConsent() {
  const raw = readCookie(CONSENT_COOKIE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.preferences === 'boolean' && parsed?.essential === true) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export function saveConsent(preferencesEnabled) {
  const record = {
    essential: true,
    preferences: Boolean(preferencesEnabled),
    updatedAt: new Date().toISOString(),
  };
  writeCookie(CONSENT_COOKIE, JSON.stringify(record));
  if (!record.preferences) {
    deleteCookie(LANG_COOKIE);
    deleteCookie(THEME_COOKIE);
  }
  return record;
}

export function getPreferenceCookie(kind) {
  const consent = getStoredConsent();
  if (!consent?.preferences) return null;
  if (kind === 'lang') {
    const val = readCookie(LANG_COOKIE);
    return val === 'es' || val === 'en' ? val : null;
  }
  if (kind === 'theme') {
    const val = readCookie(THEME_COOKIE);
    return val === 'dark' || val === 'light' ? val : null;
  }
  return null;
}

export function setPreferenceCookie(kind, value) {
  const consent = getStoredConsent();
  if (!consent?.preferences) return;
  if (kind === 'lang' && (value === 'es' || value === 'en')) {
    writeCookie(LANG_COOKIE, value);
  }
  if (kind === 'theme' && (value === 'dark' || value === 'light')) {
    writeCookie(THEME_COOKIE, value);
  }
}
