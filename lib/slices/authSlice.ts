import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

interface AuthState {
  token: string | null
  email: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
  email: typeof window !== "undefined" ? localStorage.getItem("email") : null,
  loading: false,
  error: null,
}

export const loginUser = createAsyncThunk("auth/loginUser", async (email: string, { rejectWithValue }) => {
  try {
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })

    if (!response.ok) {
      throw new Error("Login failed")
    }

    const data = await response.json()
    return { token: data.token, email }
  } catch (error) {
    return rejectWithValue((error as Error).message)
  }
})

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null
      state.email = null
      localStorage.removeItem("token")
      localStorage.removeItem("email")
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.email = action.payload.email
        localStorage.setItem("token", action.payload.token)
        localStorage.setItem("email", action.payload.email)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
