export async function GET() {
  const time = new Date().toLocaleTimeString("fa-IR");
  return Response.json({ time });
}
