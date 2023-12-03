import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import expoRoute from './slices/expo-route';
import audio from './slices/audio';
import exhibit from './slices/exhibit';
const store = configureStore({
  reducer: {
    expoRoute,
    audio,
    exhibit
  },
  devTools: process.env.NEXT_ENV === 'development',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
