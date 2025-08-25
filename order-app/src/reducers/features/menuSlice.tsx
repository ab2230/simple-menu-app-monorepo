import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

interface MenuItem {
  id: string;
  title: string;
  price: number;
  imgUrl: string;
  description: string;
}

interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

interface MenuState {
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  categories: MenuCategory[];
}

const initialState: MenuState = {
  status: 'idle',
  error: null,
  categories: [],
};

export const fetchMenu = createAsyncThunk<MenuCategory[], void, { rejectValue: string }>(
  'menu/fetchMenu',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(process.env.EXPO_PUBLIC_API_BASE_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching menu:', error);
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch menu');
    }
  }
);

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenu.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMenu.fulfilled, (state, action: PayloadAction<MenuCategory[]>) => {
        state.status = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchMenu.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch menu';
      });
  },
});

export const selectMenuCategories = (state: { menu: MenuState }) => state.menu.categories;
export const selectMenuStatus = (state: { menu: MenuState }) => state.menu.status;
export const selectMenuError = (state: { menu: MenuState }) => state.menu.error;

export default menuSlice.reducer;
