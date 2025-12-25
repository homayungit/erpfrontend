import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function ViberPhotoReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [data, setData] = useState([]);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    // loadBuyerOptions();
  }, []);

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setFromDates("");
    setToDates("");
    setData([]);
  };

  const handleViews = () => {
    const fromDate = fromdates;
    const toDate = todates;
    setData([]);
    debugger;
    if (fromDate) {
      return instance
        .post(`PackingList/Rpt_Viber_photo/${
          encodeURIComponent(fromDate)}/${
            encodeURIComponent("0")}`)
        .then((res) => {
          if (res.data.res) {
            var result = res.data.res;
            // JSON.parse(res.data.res);
            // setData(result);
            var newData = [];
            result.map(function (e) {
              newData.push({
                buyerid: e.buyerid,
                buyername: e.buyername,
                ctnQty: e.ctnQty,
                cbm: e.cbm,
                pcsQty: e.pcsQty,
                shipmentMode: e.shipmentMode,
                driverDetails: JSON.parse(e.driverDetails),
              });
            });
            setData(newData);
            console.log(data);
          } else {
            toast.error("No Data Found ...!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  const copyFull = (myInput) => {
    var range = document.createRange();
    range.selectNode(document.getElementById(myInput));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand("copy");
    window.getSelection().removeAllRanges();
  };

  const copyBuyer = (myInput) => {
    debugger;
    var range = document.createRange();
    range.selectNode(document.getElementById(myInput));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand("copy");
    window.getSelection().removeAllRanges();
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Challan Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      // value={fromdate}
                      onChange={(e) => {
                        setData([]);
                        setFromDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div hidden className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      // value={fromdate}
                      onChange={(e) => {
                        setToDates(e.target.value);
                      }}
                      ref={register}
                    />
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
      {data.length > 0 && (
        <div className="card-body">
          <div className="form-row pt-2">
            <div id="myInput" className="form-group col-md-4">
              <button
                style={{ height: "30px", width: "100%" }}
                className="btn btn-info"
                onClick={(e) => {
                  copyFull("myInput");
                }}
              >
                <i className="fa fa-clone"> </i>
                <span style={{ marginLeft: "10px", width: "100%" }}>
                  {" "}
                  Click Copy Button and Past Anywhere
                </span>
              </button>

              <div
                style={{
                  backgroundColor: "white",
                  paddingTop: "5px",
                  paddingLeft: "7px",
                }}
              >
                <label style={{ fontWeight: "500" }}>
                  DATE: {fromdates} <br /> Dear Sir, Please See The Below
                  Information.
                  <br /> {fromdates}, SOL Shipment - All Covered Van Details.
                  <br />
                </label>{" "}
                <br />
              </div>

              <table
                style={{ backgroundColor: "white", paddingTop: "5px" }}
                className="table table-bordered table-hover"
              >
                {data.map((element, idx) => (
                  <tr>
                    <div style={{ paddingLeft: "7px" }}>
                      <button
                        className="btn btn-info rounded"
                        onClick={(e) => {
                          copyBuyer(idx);
                        }}
                      >
                        <i className="fa fa-clone"> </i>
                        <span>Copy</span>
                      </button>
                      <br />
                      <label style={{ fontWeight: "400" }} id={idx}>
                        BUYER:{element.buyername} <br /> TOTAL CHALLAN:
                        {element.driverDetails.length}
                        <br />
                        PCS QTY:{element.pcsQty}
                        <br />
                        CTN QTY:{element.ctnQty}
                        <br />
                        CBM:{element.cbm}
                        <br />
                        SHIPMENT MODE:{element.shipmentMode}
                        <br />
                        <span
                          style={{
                            fontWeight: "bolder",
                            textDecoration: "underline",
                          }}
                        >
                          COVER VAN INFO:
                        </span>{" "}
                        <br />
                        {element.driverDetails.map((ax, b) => (
                          <tr>
                            <label>
                              #{b + 1}. {ax.coverVanInfo} <br />
                            </label>
                          </tr>
                        ))}
                        ................................................
                      </label>
                    </div>
                  </tr>
                ))}
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ViberPhotoReport;
