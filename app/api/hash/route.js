import bcrypt from "bcrypt";

export async function GET() {
  const hash = await bcrypt.hash("admin123", 10);
  return Response.json({ hash });
}
