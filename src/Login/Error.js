import React, {  useEffect } from "react";
import { useHistory } from "react-router-dom";

function Error() {
  useEffect(() => {
    var logOutApiCallUrl = window.location.href;
        var centralLogOutToken = logOutApiCallUrl.split("?id=");
        if(centralLogOutToken[1]==="20200803"){
          window.localStorage.clear(); //clear all localstorage
          window.localStorage.removeItem("token");
          history.push("/login");
        }
  }, []);
  const history = useHistory();
  debugger;
  window.localStorage.clear(); //clear all localstorage
  window.localStorage.removeItem("token");
  history.push("/login");
  return <div>hi</div>;
}

export default Error;
