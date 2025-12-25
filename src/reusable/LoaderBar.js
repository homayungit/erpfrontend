import { ImportantDevices } from "@material-ui/icons";
import React from "react";
import Loader from "react-loader-spinner";
function LoaderBar() {
  return (
    <>
      <Loader
        type="Bars"
        color="#00BFFF"
        height={100}
        width={100}
        timeout={0} //3 secs
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: "9999",
        }}
      />
    </>
  );
}

export default LoaderBar;
