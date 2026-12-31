export async function POST() {
  return Response.json({ ok: true, message: "Sandbox reset acknowledged. Clear this browser’s ShopFlow data to complete reset." });
}
