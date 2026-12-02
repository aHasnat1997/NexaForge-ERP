import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';

interface TUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  profileImage?: { url: string; publicId: string } | null;
  isActive?: boolean;
}

interface TAuthState {
  user: TUser | null;
  accessToken: string | null;
}

const initialState: TAuthState = {
  user: null,
  accessToken: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    storeUserInfo: (state, action: PayloadAction<string>) => {
      const decoded = jwtDecode<TUser>(action.payload);
      state.user = decoded;
      state.accessToken = action.payload;
    },
    clearUserInfo: (state) => {
      state.user = null;
      state.accessToken = null;
    },
  },
});

export const { storeUserInfo, clearUserInfo } = authSlice.actions;
export default authSlice.reducer;
