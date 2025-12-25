import React, { useState } from "react";
import ReportBaseURL from "src/axios/ReportUrl";
import $ from "jquery";
function Buyer() {
  // $(".RptMaster").show();
  const GetReport = () => {
    debugger;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "WebForm1.aspx?";
    src = src + "tkcnfrce=" + Token;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    $("#divReport").html(iframe);
  };
  const GetReportNewTab = () => {
    debugger;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "WebForm1.aspx?";
    src = src + "tkcnfrce=" + Token;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };
  const reset = () => {};

  return (
    <div className="col-md-12 col-xs-12 RptMaster" id="mainController">
      <div
        className="well well-sm"
        data-toggle="collapse"
        data-target="#finishingMaster"
        style={{ textAlign: "center", marginTop: "-18px" }}
      >
        Report
      </div>
      <div
        className="bs-example RptMaster"
        style={{ backgroundColor: "#99ccff", marginBottom: "5px !important" }}
        id="finishingMaster"
      >
        <div className="row  ">
          <div className="col-md-4">
            <div className="form-horizontal">
              <div className="form-group">
                {/* <label
                  className="col-md-5 col-xs-5 control-label"
                  style={{ paddingRight: "0", paddingTop: "4px" }}
                >
                  Delivery Order No :
                </label>
                <div className="col-md-7 col-xs-7">
                  <input
                    type="text"
                    style={{ width: "100%", height: "22px" }}
                    id="DONo"
                  />
                </div> */}
              </div>
            </div>
          </div>
          <div className="col-md-6" style={{ paddingLeft: "0px" }}>
            <div className="col-md-4">
              {/* <button
                style={{ padding: "2px 10px" }}
                type="button"
                id="btnSearch"
                onClick={() => GetReport()}
                className="btn btn-success"
              >
                Get Report
              </button> */}
              <button
                style={{ padding: "2px 10px" }}
                type="button"
                id="btnSearch"
                onClick={() => GetReportNewTab()}
                className="btn btn-success"
              >
                Get Report New Tab
              </button>
              <button
                style={{ padding: "2px 10px" }}
                type="reset"
                id="btnSearch"
                onClick={() => reset()}
                className="btn btn-danger"
              >
                <i className="fa fa-refresh" aria-hidden="true"></i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row" id="divReport"></div>
    </div>
  );
}

export default Buyer;
