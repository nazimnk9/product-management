import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image?: string
}

interface ProductsState {
  items: Product[]
  loading: boolean
  error: string | null
  currentPage: number
  totalPages: number
  searchQuery: string
}

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
  searchQuery: "",
}

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async ({ token, page, search }: { token: string; page: number; search: string }, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({
        page: page.toString(),
        ...(search && { search }),
      })

      const response = await fetch(`/api/products?${query}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) throw new Error("Failed to fetch products")
      return await response.json()
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  },
)

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async ({ token, product }: { token: string; product: Omit<Product, "id"> }, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(product),
      })

      if (!response.ok) throw new Error("Failed to create product")
      return await response.json()
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  },
)

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ token, id, product }: { token: string; id: string; product: Omit<Product, "id"> }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(product),
      })

      if (!response.ok) throw new Error("Failed to update product")
      return await response.json()
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  },
)

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async ({ token, id }: { token: string; id: string }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) throw new Error("Failed to delete product")
      return id
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  },
)

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
      state.currentPage = 1
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.products
        state.totalPages = action.payload.totalPages
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.currentPage = 1
      })
      .addCase(updateProduct.fulfilled, (state) => {
        state.currentPage = 1
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
  },
})

export const { setSearchQuery, setCurrentPage } = productsSlice.actions
export default productsSlice.reducer
