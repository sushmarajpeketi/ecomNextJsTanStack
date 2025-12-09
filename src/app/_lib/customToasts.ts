import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './customToast.css'


export const ERROR = "error"
export const SUCCESS = "success"
export const showToast = (type: string, message: string) => {
  if (type === SUCCESS) {
    toast(message, { className: "success-toast" });
  } else {
    toast(message, { className: "error-toast" });
  }
};



