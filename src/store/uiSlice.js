import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    toast: null,         // { message, type }
    quickViewProduct: null,
  },
  reducers: {
    showToast(state, action) {
      state.toast = action.payload;
    },
    hideToast(state) {
      state.toast = null;
    },
    setQuickView(state, action) {
      state.quickViewProduct = action.payload;
    },
    clearQuickView(state) {
      state.quickViewProduct = null;
    },
  },
});

export const { showToast, hideToast, setQuickView, clearQuickView } = uiSlice.actions;

export const selectToast = (state) => state.ui.toast;
export const selectQuickView = (state) => state.ui.quickViewProduct;

export default uiSlice.reducer;
