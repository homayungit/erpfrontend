import React from "react";
import { ToastContainer } from "react-toastify";
function ToastLoad() {
  return (
    <ToastContainer
      position="top-right"
      hideProgressBar={false}
      // autoClose={false}
      newestOnTop={true}
      closeOnClick={false}
      draggable={false}
      rtl={false}
      autoClose={2000}
    />
  );
}

export default ToastLoad;
