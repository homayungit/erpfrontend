import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
require("../../views/Store/GrnIssue/issue.css");

function RackBinDetails() {
  const [scancode, setScancode] = useState(null);


  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {

  }, []);


  const resetForm = (e) => {
    setScancode("");
  };

  const handleViews = () => {
    debugger;

 var status = '', others = ''
 if(scancode.match(/^RK-.*$/)){
    status = 'GET_RACK'
 }else if(scancode.match(/^PS-.*$/)){
    status = 'GET_POSITION'
 }else if(scancode.match(/^LV-.*$/)){
    status = 'GET_LEVEL'
 }else if(scancode.match(/^BN-.*$/)){
    status = 'GET_BIN'
 }else{
    status = 'GET_NOTHING'
 }

    //debugger;
    if (scancode && status != 'GET_NOTHING') {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "StoreRoom/RackBinScan/StrRackBinDetails.aspx?";
      // var src = ReportBaseURL + "StoreRoom/RequisionList/RequisionList.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&scancode=" +
        scancode +
        "&status=" +
        status +
        "&others=" +
        others;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      //debugger;
      toast.error("Please Enter a code of Rack, Position, Level or Bin");
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              <div className="form-row col-md-3">
                <div className="form-group col-md-12 mt-2">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                    <label className="control-label required">
                          Enter Code:{" "}
                        </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="scancode"
                        id="scancode"
                        value={scancode}
                        onChange={(e) => {
                          setScancode(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                
              </div>

              <div className="form-group col-md-9">
                <div className="pull-left" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>

            </div>

          
          </div>
        </div>
      </div>
    </>
  );
}

export default RackBinDetails;
