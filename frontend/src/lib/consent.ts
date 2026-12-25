/**
 * Zero-dependency client-side cookie consent manager for KADIT.ai.
 *
 * Built directly on document.cookie rather than `nookies` because:
 * - `nookies` (v2.5.2, last published Jan 2021) is unmaintained and targets Next.js Pages Router.
 * - KADIT.ai runs Next.js 15 App Router with `output: "export"` (static HTML on Cloudflare Pages),
 *   so there is no server request/response cookie runtime.
 */

export const CONSENT_COOKIE_NAME = "kadit_cookie_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

export const CONSENT_CHANGE_EVENT = "kadit:consent-change";
export const OPEN_PREFERENCES_EVENT = "kadit:open-cookie-preferences";

export type ConsentCategory = "necessary" | "analytics" | "preferences";

export interface ConsentState {
  version: number;
  updatedAt: string;
  necessary: true;
  analytics: boolean;
  preferences: boolean;
}

export interface ConsentChoices {
  analytics: boolean;
  preferences: boolean;
}

export const DEFAULT_CONSENT_CHOICES: ConsentChoices = {
  analytics: false,
  preferences: false,
};

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function readRawCookie(name: string): string | null {
  if (!isBrowser()) return null;
  const prefix = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

function writeRawCookie(
  name: string,
  value: string,
  maxAgeSeconds: number = CONSENT_MAX_AGE_SECONDS
): void {
  if (!isBrowser()) return;
  const segments = [
    `${encodeURIComponent(name)}=${encodeURIComponent(value)}`,
    `Max-Age=${Math.floor(maxAgeSeconds)}`,
    "Path=/",
    "SameSite=Lax",
  ];
  if (window.location.protocol === "https:") {
    segments.push("Secure");
  }
  document.cookie = segments.join("; ");
}

export function clearStoredConsent(): void {
  writeRawCookie(CONSENT_COOKIE_NAME, "", 0);
}

export function getStoredConsent(): ConsentState | null {
  const raw = readRawCookie(CONSENT_COOKIE_NAME);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (
      parsed.version !== CONSENT_VERSION ||
      parsed.necessary !== true ||
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.preferences !== "boolean" ||
      typeof parsed.updatedAt !== "string"
    ) {
      return null;
    }
    return {
      version: parsed.version,
      updatedAt: parsed.updatedAt,
      necessary: true,
      analytics: parsed.analytics,
      preferences: parsed.preferences,
    };
  } catch {
    return null;
  }
}

export function saveConsent(choices: ConsentChoices): ConsentState {
  const state: ConsentState = {
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    necessary: true,
    analytics: Boolean(choices.analytics),
    preferences: Boolean(choices.preferences),
  };

  writeRawCookie(CONSENT_COOKIE_NAME, JSON.stringify(state));

  if (isBrowser()) {
    window.dispatchEvent(
      new CustomEvent<ConsentState>(CONSENT_CHANGE_EVENT, { detail: state })
    );
  }

  return state;
}

export function hasConsent(category: ConsentCategory): boolean {
  if (category === "necessary") return true;
  const stored = getStoredConsent();
  if (!stored) return false;
  return stored[category];
}

export function openCookiePreferences(): void {
  if (!isBrowser()) return;
  window.dispatchEvent(new CustomEvent(OPEN_PREFERENCES_EVENT));
}
