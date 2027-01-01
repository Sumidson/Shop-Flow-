import { createHmac, timingSafeEqual } from "node:crypto";

export type ReleaseGrant = { appCode: "shopflow"; releaseId: string; learnerId: string; version: string; sourceVersion: string; challengeId: string; fixes: string[]; expiresAt: number };
export const RELEASE_COOKIE = "bf_release_shopflow";
export function hasFix(grant: ReleaseGrant | null | undefined, id: string) { return grant?.appCode === "shopflow" && grant.expiresAt > Date.now() && grant.fixes.includes(id); }
export function signReleaseGrant(value: Omit<ReleaseGrant, "expiresAt">) {
  const secret = process.env.BUGFORGE_RELEASE_COOKIE_SECRET;
  if (!secret || secret.length < 32) throw new Error("BUGFORGE_RELEASE_COOKIE_SECRET must contain at least 32 characters.");
  const payload = Buffer.from(JSON.stringify({ ...value, expiresAt: Date.now() + 4 * 60 * 60 * 1000 })).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}
export function verifyReleaseGrant(cookieValue?: string | null): ReleaseGrant | null {
  const secret = process.env.BUGFORGE_RELEASE_COOKIE_SECRET;
  if (!cookieValue || !secret || secret.length < 32) return null;
  const [payload, signature, extra] = cookieValue.split(".");
  if (!payload || !signature || extra) return null;
  const expected = createHmac("sha256", secret).update(payload).digest();
  let supplied: Buffer;
  try { supplied = Buffer.from(signature, "base64url"); } catch { return null; }
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return null;
  try {
    const value = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as ReleaseGrant;
    if (value.appCode !== "shopflow" || !value.releaseId || !value.learnerId || !Array.isArray(value.fixes) || value.fixes.some((fix) => typeof fix !== "string" || !/^SF-\d{3}$/.test(fix)) || !Number.isFinite(value.expiresAt) || value.expiresAt <= Date.now()) return null;
    return value;
  } catch { return null; }
}
export function releaseFromHeader(cookieHeader: string | null) {
  const value = cookieHeader?.split(";").map((item) => item.trim()).find((item) => item.startsWith(`${RELEASE_COOKIE}=`))?.slice(RELEASE_COOKIE.length + 1);
  return verifyReleaseGrant(value ? decodeURIComponent(value) : null);
}
