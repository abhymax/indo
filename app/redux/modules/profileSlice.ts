import {createSlice} from '@reduxjs/toolkit';

interface ProfileState {
  profileData: any;
  userType:
    | null
    | 'exhibitor'
    | 'domestic-importer'
    | 'international-importer'
    | 'delegate'
    | 'visitor'
    | 'vendors';
  remember: any;
}

const initialState: ProfileState = {
  profileData: null,
  userType: null,
  remember: null,
};

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setUserType: (state, action) => {
      state.userType = action.payload;
    },
    userTypeReset: state => {
      state.userType = null;
    },
    setRemember: (state, action) => {
      state.remember = action.payload;
    },
    rememberReset: state => {
      state.remember = null;
    },
    setProfileData: (state, action) => {
      state.profileData = action.payload;
    },
    profileReset: state => {
      state.profileData = null;
    },
  },
});

export const {
  setProfileData,
  profileReset,
  setUserType,
  userTypeReset,
  rememberReset,
  setRemember,
} = profileSlice.actions;

export default profileSlice.reducer;
