import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import useSaveToLocalStorage from '../../utils/localStorage/useSaveToLocalStorage';
let sliceName = 'guide'
const slice = createSlice({
    name: sliceName,
    initialState: {
        activeAreaAlias: "",
        activeExhibitAlias: "",
    },
    reducers: {
        /** 設定點位 */
        setActiveExhibitAlias: (
            state,//previous state
            action
        ) => {
            //state.spot_id = action.payload
            return state
        },
    },
});

export const {
    setActiveExhibitAlias
} = slice.actions;

export default slice.reducer;
