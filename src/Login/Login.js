import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
// import '../login/Login.css';
import { useHistory } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "../Login/Login.css";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import "react-toastify/dist/ReactToastify.css";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import $ from "jquery";
function Login() {
  //toast
  useEffect(() => {
    if (localStorage.getItem("token")) localStorage.removeItem("token");
    const tokenVar = localStorage.getItem("token");
    if (!tokenVar) {
      CentralLogin();
    } else {
      var loginApiCallUrl = window.location.href;
      const parameters = getParameters(loginApiCallUrl);
      debugger
      setTimeout(function () {
        history.push("/dashboard");
      }, 1000);
    }
  }, []);
  const headers = {
    "Content-Type": "application/json",
  };

  const CentralLogin = async (Data) => {
    //debugger;
    var loginApiCallUrl = window.location.href;
    const parameters = getParameters(loginApiCallUrl);
    if(Object.keys(parameters ).length===1){
      var centralLoginToken = loginApiCallUrl.split("?id=");
      if (centralLoginToken.length > 1) {
        const centralUserToken = centralLoginToken[1];
        var dt = {
          tokenid: centralUserToken,
        };
        await instance
          .post("/AnotherApps/DoCentralLogin", dt, { headers })
          .then((res) => {
            if (!res.data.status) {
              localStorage.setItem("token", res.data.token);
              instance.interceptors.request.use(
                function (config) {
                  if (res.data.token) {
                    config.headers["Authorization"] = "Bearer " + res.data.token;
                  }
                  return config;
                },
                function (error) {
                  return Promise.reject(error);
                }
              );
              localStorage.removeItem("MenuPerm");
              var Token = localStorage.getItem("token");
              var src = ReportBaseURL + "NewItem.aspx?";
              src = src + "SVN=" + Token;
              //Create a dynamic iframe here and append this to div tag
              var iframe =
                '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
                src + '" allowfullscreen></iframe>';
              $("#divReport").html(iframe);
              setTimeout(function () {
                history.push("/dashboard");
              }, 1000);
            } else {
              toast.error("Invalid User");
              console.clear();
            }
          })
          .catch((err) => {
            if (err) {
              toast.error("Invalid User");
              console.clear();
            }
          });
      }
    }else{

      if(parameters && parameters.eid && parameters.url){
        var Data = {
          employeeid: parameters.eid,
        };
        const param1 = parameters.param1;
        const param2 = parameters.param2;
        const param3 = parameters.param3;
        await instance
          .post("/AnotherApps/AnotherUserCheck", Data, { headers })
          .then((res) => {
            if (!res.data.status) {
              localStorage.setItem("token", res.data.token);
              localStorage.setItem("MenuPerm", "Y");
              instance.interceptors.request.use(
                function (config) {
                  if (res.data.token) {
                    config.headers["Authorization"] = "Bearer " + res.data.token;
                  }
                  return config;
                },
                function (error) {
                  return Promise.reject(error);
                }
              );
              var Token = localStorage.getItem("token");
              // var src = ReportBaseURL + "NewItem.aspx?";
              // src = src + "SVN=" + Token;
              // //Create a dynamic iframe here and append this to div tag
              // var iframe =
              //   '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
              //   src + '" allowfullscreen></iframe>';
              // $("#divReport").html(iframe);

              if(parameters.url==="planning"){
                setTimeout(function () {
                  history.push("/planning-board-view/Planningdashboardview");
                }, 1000);
              }else if(parameters.url==="buyer_wise_planning"){
                setTimeout(function () {
                  history.push("/planning-board-view/planning-board-buyerwise");
                }, 1000);

              }else if(parameters.url==="param_wise_planning"){
                setTimeout(function () {
                  history.push(`/planning-board-view/Planningdashboardparamsview/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`);
                }, 1000);

              }else if(parameters.url==="sample_planning_view"){
                setTimeout(function () {
                  history.push("/sample/planning/plan-board-view");
                }, 1000);

              }
              else{
                setTimeout(function () {
                  history.push("/dashboard");
                }, 1000);
              }

              
            } else {
              toast.error("Invalid User");
              console.clear();
            }
          })
          .catch((err) => {
            if (err) {
              toast.error("Invalid User");
              console.clear();
            }
          });
  
      }else{
        //toast.error("Invalid User");
        console.clear();
      }
 


    }
   
  };










  const getParameters=(url) =>{
    // Split the URL at the question mark to separate the base URL from the parameters
    const queryString = url.split('?')[1];

    // If there's no query string, return an empty object
    if (!queryString) {
        return {};
    }

    // Split the query string into key-value pairs
    const params = queryString.split('&');

    // Initialize an empty object to store the parameters
    const paramObject = {};

    // Iterate over each key-value pair
    params.forEach(param => {
        // Split each key-value pair at '=' to separate key from value
        const keyValue = param.split('=');
        // Decode URI component to handle URL encoding (if needed)
        const key = decodeURIComponent(keyValue[0]);
        const value = decodeURIComponent(keyValue[1]);

        // Add key-value pair to the object
        paramObject[key] = value;
    });

    return paramObject;
}
  //
  const schema = yup.object().shape({
    username: yup.string().required(),
    password: yup.string().required(),
  });
  const { register, handleSubmit, errors } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema),
  });

  const history = useHistory();

  const onSubmit = async (data) => {

    await instance
      .post("/Login/DoLogin", data, { headers })
      .then((res) => {
        if (!res.data.status) {
          localStorage.setItem("token", res.data.token);
          instance.interceptors.request.use(
            function (config) {
              if (res.data.token) {
                config.headers["Authorization"] = "Bearer " + res.data.token;
              }
              return config;
            },
            function (error) {
              return Promise.reject(error);
            }
          );
          var Token = localStorage.getItem("token");
          var src = ReportBaseURL + "NewItem.aspx?";
          src = src + "SVN=" + Token;
          //Create a dynamic iframe here and append this to div tag
          var iframe =
            '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
            src +
            '" allowfullscreen></iframe>';
          $("#divReport").html(iframe);
          setTimeout(function () {
            history.push("/dashboard");
          }, 1000);
        } else {
          toast.error("Invalid User");
          console.clear();
        }
      })
      .catch((err) => {
        if (err) {
          toast.error("Invalid User");
          console.clear();
        }
      });
  };

  return (
    <div className="log_in_div">
      <ToastLoad />
      <div className="row" id="divReport" style={{ display: "none" }}></div>

      <div className="login-box">
        <div className="login-logo text-center">
          <h1 className="text-uppercase gradient-text typing-demo">
            Snowtex Erp
          </h1>
        </div>

        <div className="login-box-body">
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <p className="login-box-msg">
              <strong style={{ fontSize: "15px" }}>
                Be Happy, Make Happy!
              </strong>
            </p>
            <div className="form-group  inputWithIcon">
              <input
                type="text"
                className="form-control "
                name="username"
                placeholder="Enter User Name"
                ref={register}
              />
              <i className="fa fa-user fa-lg fa-fw" aria-hidden="true"></i>
              {errors.username?.type === "required" && (
                <span className="text-danger">User name is required!</span>
              )}
            </div>
            <div className="form-group  inputWithIcon">
              <input
                type="password"
                className="form-control "
                name="password"
                placeholder="Enter Password"
                ref={register}
              />
              <i className="fa fa-lock fa-lg fa-fw" aria-hidden="true"></i>
              {errors.password?.type === "required" && (
                <span className="text-danger">Password is required!</span>
              )}
            </div>
            <div className="form-group login-box-footer wrap">
              <button type="submit" className="btn button">
                Sign In
              </button>
            </div>
            <div className="form-group register-span"></div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
