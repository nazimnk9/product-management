export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()

    // Mock update - in real app, update in database
    const updatedProduct = {
      id: params.id,
      ...data,
    }

    return Response.json(updatedProduct)
  } catch (error) {
    return Response.json({ error: "Failed to update product" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    // Mock delete - in real app, delete from database
    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: "Failed to delete product" }, { status: 500 })
  }
}
