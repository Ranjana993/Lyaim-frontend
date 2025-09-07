// Type definitions  register 
export interface FormData {
  username: string;
  email: string;
  password: string;
  referralCode: string;
}
export interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  referralCode?: string;
  terms?: string;
}

export interface ApiError {
  response?: { data?: { message?: string } };
  message?: string;
}


// type Signin
export interface FormDataSignin {
  email: string;
  password: string;
}

// Profile types
export interface ProfileData {
  id: string;
  username: string;
  email: string;
  referralCode: string;
  role: string;
  referralCount: number;
}
