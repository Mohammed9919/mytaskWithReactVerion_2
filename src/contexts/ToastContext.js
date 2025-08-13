import { createContext, useState, useContext, useRef } from "react";
import MySnackBar from "../TodoListPoject/MySnackBar";

export const ToastContext = createContext({});

export const ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setmessage] = useState("");
  const timerRef = useRef(null);
  function showHideToast(message) {
    setTimeout(() => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setmessage(message);
      setOpen(true);
      setTimeout(() => {
        setOpen(false);
      }, 3000);
    }, 0);
  }
  return (
    <ToastContext.Provider value={{ showHideToast }}>
      <MySnackBar open={open} message={message} />
      {children}
    </ToastContext.Provider>
  );
};

// * Custom Hook
// * any hook use can't be in top level , must be inside main function (component) or inside anthor function
export const useToast = () => {
    // must return Context value
  return useContext(ToastContext);
};

/* 
 In React, {children} isn’t automatic — you must explicitly place it inside your component to render whatever was passed between its opening and closing tags.
In ToastProvider, it’s not repetition but a placeholder telling React where to insert the wrapped components along with your shared UI (like MySnackBar).

*/
