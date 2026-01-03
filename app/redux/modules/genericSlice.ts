import {createSlice} from '@reduxjs/toolkit';

interface GenericState {
  isLoading: boolean;
  noInternet: boolean;
  appStateVisible: 'inactive' | 'background' | 'active' | null;
}

const initialState: GenericState = {
  isLoading: false,
  noInternet: false,
  appStateVisible: 'active',
};

export const genericSlice = createSlice({
  name: 'generic',
  initialState,
  reducers: {
    setIsLoading: (state, action) => {
      state.isLoading = action?.payload;
    },
    setNoInternet: (state, action) => {
      state.noInternet = action?.payload;
    },
    setAppStateVisible: (state, action) => {
      state.appStateVisible = action?.payload;
    },
  },
});

export const {setIsLoading, setNoInternet, setAppStateVisible} =
  genericSlice.actions;

export default genericSlice.reducer;
