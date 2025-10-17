export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = searchParams.get("page") || "1"
    const search = searchParams.get("search") || ""

    // Mock products data
    const allProducts = [
      {
        id: "1",
        name: "Laptop Pro",
        description: "High-performance laptop for professionals",
        price: 1299.99,
        category: "Electronics",
        image: "/modern-laptop-workspace.png",
      },
      {
        id: "2",
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with precision tracking",
        price: 49.99,
        category: "Accessories",
        image: "/field-mouse.png",
      },
      {
        id: "3",
        name: "USB-C Cable",
        description: "Fast charging USB-C cable",
        price: 19.99,
        category: "Cables",
        image: "/tangled-cables.png",
      },
      {
        id: "4",
        name: "Mechanical Keyboard",
        description: "RGB mechanical keyboard with custom switches",
        price: 149.99,
        category: "Accessories",
        image: "/mechanical-keyboard.png",
      },
      {
        id: "5",
        name: "4K Monitor",
        description: "27-inch 4K UHD monitor",
        price: 599.99,
        category: "Electronics",
        image: "/computer-monitor.png",
      },
      {
        id: "6",
        name: "Webcam HD",
        description: "1080p HD webcam with microphone",
        price: 79.99,
        category: "Accessories",
        image: "/classic-webcam.png",
      },
    ]

    // Filter by search
    let filtered = allProducts
    if (search) {
      filtered = allProducts.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    }

    // Pagination
    const pageNum = Number.parseInt(page)
    const pageSize = 6
    const totalPages = Math.ceil(filtered.length / pageSize)
    const start = (pageNum - 1) * pageSize
    const products = filtered.slice(start, start + pageSize)

    return Response.json({ products, totalPages })
  } catch (error) {
    return Response.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Mock create - in real app, save to database
    const newProduct = {
      id: Date.now().toString(),
      ...data,
    }

    return Response.json(newProduct, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create product" }, { status: 500 })
  }
}
