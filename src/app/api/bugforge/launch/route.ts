import { NextResponse } from "next/server";
import { RELEASE_COOKIE, signReleaseGrant } from "@/lib/bugforge-release";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const handoff = url.searchParams.get("handoff") ?? "";
  if ((process.env.BUGFORGE_RELEASE_COOKIE_SECRET?.length ?? 0) < 32) return NextResponse.json({ error: "Release launch is not configured on this application." }, { status: 503 });
  if (!/^[a-f0-9]{64}$/.test(handoff)) return NextResponse.json({ error: "Launch authorization is invalid or expired." }, { status: 401 });
  const platform = process.env.BUGFORGE_PLATFORM_URL || "http://localhost:3000";
  try {
    const response = await fetch(new URL("/api/release-handoff/exchange", platform), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ handoff, appCode: "shopflow" }), cache: "no-store", signal: AbortSignal.timeout(8_000) });
    const grant = await response.json() as { releaseId?: string; learnerId?: string; appCode?: string; version?: string; sourceVersion?: string; challengeId?: string; fixes?: string[] };
    if (!response.ok || grant.appCode !== "shopflow" || !grant.releaseId || !grant.learnerId || !grant.version || !Array.isArray(grant.fixes)) return NextResponse.json({ error: "BugForge rejected this release launch." }, { status: 401 });
    const cookie = signReleaseGrant({ appCode: "shopflow", releaseId: grant.releaseId, learnerId: grant.learnerId, version: grant.version, sourceVersion: grant.sourceVersion ?? "1.0.0", challengeId: grant.challengeId ?? "", fixes: grant.fixes });
    const result = NextResponse.redirect(new URL("/", url.origin), { status: 303 });
    result.headers.set("cache-control", "no-store");
    result.headers.set("referrer-policy", "no-referrer");
    result.cookies.set(RELEASE_COOKIE, cookie, { httpOnly: true, secure: url.protocol === "https:", sameSite: "lax", path: "/", maxAge: 4 * 60 * 60 });
    return result;
  } catch {
    return NextResponse.json({ error: "BugForge could not validate this release. Check the platform URL and try again." }, { status: 503 });
  }
}
