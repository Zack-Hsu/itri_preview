import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import useSaveToLocalStorage from '../../utils/localStorage/useSaveToLocalStorage';
let sliceName = 'exhibit'
const slice = createSlice({
    name: sliceName,
    initialState: {
        activeExhibit:{
            alias:"" as string
        },
        activeArea:{
            alias:"" as string
        }
    },
    reducers: {
        /** 設定預設點 */
        setActiveExhibitAlias: (
            state,//previous state
            action
        ) => {
            //state.spot_id = action.payload
            useSaveToLocalStorage("activeExhibit",action.payload)
            state.activeExhibit.alias = action.payload
            return state
        },
        /** 設定預設區域 */
        setActiveArea:(
            state,
            action
        )=>{
            useSaveToLocalStorage("activeArea",action.payload)
            state.activeArea.alias = action.payload
            return state
        }
    },
});

export const {
    setActiveExhibitAlias,
    setActiveArea
} = slice.actions;

export default slice.reducer;
