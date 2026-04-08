import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProducts, fetchCategories } from '../api/products';

// Async thunks
export const loadProducts = createAsyncThunk(
  'products/loadProducts',
  async (category, { rejectWithValue }) => {
    try {
      return await fetchProducts(category);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const loadCategories = createAsyncThunk(
  'products/loadCategories',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchCategories();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [],
    activeCategory: 'all',
    status: 'idle',   // idle | loading | succeeded | failed
    error: null,
    searchQuery: '',
  },
  reducers: {
    setCategory(state, action) {
      state.activeCategory = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(loadCategories.fulfilled, (state, action) => {
        state.categories = ['all', ...action.payload];
      });
  },
});

export const { setCategory, setSearchQuery } = productsSlice.actions;

// Selectors
export const selectProducts = (state) => state.products.items;
export const selectFilteredProducts = (state) => {
  const { items, searchQuery } = state.products;
  if (!searchQuery.trim()) return items;
  return items.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
};
export const selectCategories = (state) => state.products.categories;
export const selectActiveCategory = (state) => state.products.activeCategory;
export const selectStatus = (state) => state.products.status;
export const selectSearchQuery = (state) => state.products.searchQuery;

export default productsSlice.reducer;
