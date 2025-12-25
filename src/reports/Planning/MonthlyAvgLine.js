import React, { useEffect, useState, useContext, Fragment } from "react";
import { Controller, useForm } from "react-hook-form";

import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { Date } from "core-js";
import ReportBaseURL from "src/axios/ReportUrl";



function MonthlyAvgLine() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const { register, handleSubmit, errors, control, reset } = useForm({
      mode: "onTouched",
    });
  
  
  
    const [fromMonth, setFromMonth] = useState();
    const [toMonth, setToMonth] = useState();

    const viewReport = () => {
     
        if (fromMonth && toMonth) {
          var Token = localStorage.getItem("token");
          var src =
            ReportBaseURL +
            "Planning/PPMonthlyAvgLine/PPMonthlyAvgLine.aspx?";
    
          src =
            src +
            "tkcnfrce=" +
            Token  +
            "&fromMonth=" +
            fromMonth +
            "&toMonth=" +
            toMonth ;
          //Create a dynamic iframe here and append this to div tag
          var iframe =
            '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
            src +
            '" allowfullscreen></iframe>';
          window.open(src, "_blank");
          window.focus();
        } else {
          toast.error("Please Select All Required Fields..!!!");
        }
      };
    const inputStyle = {
      width: "100%",
      // height: "30px",
      border: "1px solid #ced4da",
      borderRadius: "0.25rem",
      borderRadius: "0.25rem",
      height: "30px",
      fontSize: "12px",
    };
  
    //MonthName

  
    const dateFunction = () => {
      var date = new Date();
      var year = date.getFullYear();
      var month = date.getMonth() + 1;
      if (month < 10) {
        month = "0" + month.toString();
      } else {
        month = month;
      }
      setFromMonth(year.toString() + "-" + month.toString());
      setToMonth((year + 1).toString() + "-" + month.toString());
    };
  
 

   
    useEffect(() => {
      dateFunction();
    }, []);
  
 
  
    return (
      <div>
        <ToastLoad />
        <div className="row">
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5 control-label required">
                  From Month :
                </label>
                <div className="col-md-7 ">
                  <input
                    style={inputStyle}
                    required
                    className="form-control input"
                    autoComplete="false"
                    name="fromdate"
                    type="month"
                    defaultValue={fromMonth}
                    onChange={(e) => {
                      debugger;
                      // var month = e.target.value;
                      setFromMonth(e.target.value);
                    }}
                    placeholder="Expiration Date (MM / YY)"
                    min={"2018-03"}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5 control-label required">
                  To Month :
                </label>
                <div className="col-md-7 ">
                  <input
                    required
                    style={inputStyle}
                    className="form-control input"
                    autoComplete="false"
                    name="todate"
                    type="month"
                    defaultValue={toMonth}
                    onChange={(e) => {
                      setToMonth(e.target.value);
                    }}
                    placeholder="Expiration Date (MM / YY)"
                    min={"2018-03"}
                  />
                </div>
              </div>
            </div>
          </div>
  
          <div className="col-md-3">
            <button
              type="button"
              className="btn btn-info"
              onClick={viewReport}
              title="Search"
            >
              <i className="fa fa-search"></i>
            </button>
          </div>
          
        </div>
      
      </div>
    );
  }
  
export default MonthlyAvgLine