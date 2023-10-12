import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import useSaveToLocalStorage from '../../utils/localStorage/useSaveToLocalStorage';
let sliceName = 'expoRoute'
const slice = createSlice({
  name: sliceName,
  initialState: {
    spot_id:1
  },
  reducers: {
    /** 設定點位 */
    setSpotID: (
      state,//previous state
      action
    ) => {
        state.spot_id = action.payload
        useSaveToLocalStorage(slice.name,state)
        return state
    },
  },
});

export const {
  setSpotID
} = slice.actions;

export default slice.reducer;
