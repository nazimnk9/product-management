export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return Response.json({ error: "Email is required" }, { status: 400 })
    }

    // Mock authentication - replace with actual API call
    const token = Buffer.from(email).toString("base64")

    return Response.json({ token, email })
  } catch (error) {
    return Response.json({ error: "Authentication failed" }, { status: 500 })
  }
}
