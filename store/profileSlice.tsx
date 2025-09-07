import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProfileData } from "../types";

interface ProfileState {
  data: ProfileData | null;
}

const initialState: ProfileState = {
  data: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfileData: (state, action: PayloadAction<ProfileData>) => {
      state.data = action.payload;
    },
    clearProfile: (state) => {
      state.data = null;
    },
  },
});

export const { setProfileData, clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
