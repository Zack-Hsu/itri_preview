import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import useSaveToLocalStorage from '../../utils/localStorage/useSaveToLocalStorage';
let sliceName = 'audio'
const slice = createSlice({
  name: sliceName,
  initialState: {
    isPlay:false
  },
  reducers: {
    // 設定暫停或撥放
    setIsPlay:(
        state,// previous state
    )=>{
        state.isPlay = !state.isPlay
        return state
    }
  },
});

export const {
    setIsPlay
} = slice.actions;

export default slice.reducer;
