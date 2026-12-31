export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  return Response.json({ id, status: id.toUpperCase().includes("OOS") ? "Delivered" : "Processing" });
}
