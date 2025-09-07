import { FormData, FormDataSignin, FormErrors } from "@/types";
import toast from "react-hot-toast";

// Validation logic for register
export const validate = (formData: FormData) => {
  const errors: FormErrors = {};
  if (formData.username.length < 3) {
    errors.username = "Username must be at least 3 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = "Invalid email format.";
  }
  if (formData.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }
  return errors;
};

// Validation logic for signin 
export const validateSignin = (formData: FormDataSignin) => {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    toast.error("Invalid email format.");
    return false;
  }
  if (formData.password.length < 8) {
    toast.error("Password must be at least 8 characters.");
    return false;
  }
  return true;
};