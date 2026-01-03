import {configureStore} from '@reduxjs/toolkit';
import genericSlice from './modules/genericSlice';
import profileSlice from './modules/profileSlice';
// import seriesSlice from './modules/seriesSlice';

const store = configureStore({
  reducer: {
    generic: genericSlice,
    profile: profileSlice,
    // series: seriesSlice,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});

const dispatch = store.dispatch;
const getStore = store.getState;
export {dispatch, getStore};

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
