import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import $, { map } from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Table from "react-bootstrap/Table";

function ScanSampleRequisition() {
  const history = useHistory();
  const inputStyle = {
    width: "90%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "18px",
  };
  const iconStyle = {
    fontSize: "30px",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);

  const [scannedCode, setScannedCode] = useState("");
  const [scannedData, setScannedData] = useState({});

  useEffect(() => {
    let timer;
    if (scannedCode) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        handleBarcodeInput();
      }, 100);
    }
    return () => clearTimeout(timer);
  }, [scannedCode]);

  function handleBarcodeInput() {
    handleKeyDown({ key: "Enter", preventDefault: () => {} });
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      setScannedData({});
      //-------------------
      var masterData = {};
      masterData.scannedcode = scannedCode.split("/")[0] || "";
      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "MaterialsRequisition/get_data_by_scanned_code",
          JSON.stringify(master)
        )
        .then((res) => {
          if (res.data.res[0].menujson) {
            debugger;
            let a = JSON.parse(res.data.res[0].menujson);
            setScannedData(JSON.parse(res.data.res[0].menujson)[0]);
            console.log(scannedData);
            console.log(a[0]);
          } else {
            toast.error(`QrCode not found`);
          }
        });
      //-------------------
      console.log("QR-Code: ", scannedCode);
      setScannedCode("");
    }
  }

  const resetForm = (e) => {
    setScannedData({});
  };

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div
              className="form-group col-md-8 p-4"
              // style={{
              //   backgroundColor: "#44B7E1",
              //   color: "blue",
              //   borderRadius: "4px",
              // }}
            >
              <div className="row d-flex">
                <div className="col-lg-4 text-right">
                  <label className="control-label ">{/* Go For Scan: */}</label>
                </div>

                <div className="col-lg-8">
                  <div className="input-group mb-3 " style={{ overflow: "hidden" }}>
                    <input
                      autoFocus
                      autoComplete="off"
                      type="text"
                      id="scannedCode"
                      className="form-control border-0 rounded-0"
                      style={inputStyle}
                      name="scannedCode"
                      placeholder="Scan Here..."
                      aria-label="Recipient's username"
                      aria-describedby="basic-addon2"
                      value={scannedCode}
                      onChange={(e) => {
                        setScannedCode(e.target.value);
                      }}
                    />
                    <span
                      className="input-group-text bg-white border-0 rounded-0"
                      style={iconStyle}
                      // id="basic-addon2"
                    >
                      <i className="fa fa-barcode  fa-lg"></i>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* </div>

            <div className="form-row"> */}
            <div className="form-group col-md-4  p-3">
              <div className="form-row justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  {/* <button
                      id="find"
                      className="btn btn-primary"
                      onClick={getCartonlistForSending}
                      style={{
                        marginLeft: "2.5em",
                        display: "none",
                        borderRadius: "5px",
                      }}
                    >
                      {" "}
                      <i className="fa fa-search"></i>Find
                    </button> */}

                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {scannedData.qrcode && (
        <div className="card mt-5">
          <div>
            <div className="card-body" style={{ paddingTop: "5px" }}>
              <div className="row">
                <div className="form-row col-md-12 d-flex justify-content-center ">
                  <img
                    className="border border-2 border-success"
                    src={`https://chart.googleapis.com/chart?chs=150x150&cht=qr&chl=${
                      scannedData?.qrcode
                        ? scannedData?.qrcode
                        : "No Data Found"
                    }`}
                  />
                </div>
                <div className="form-row col-md-12">
                  <div className="card-body">
                    <Table
                      striped
                      bordered
                      hover
                      variant="light"
                      className="newClass"
                    >
                      <thead>
                        <tr>
                          <th width="100px"></th>
                          <th width="200px"></th>
                          <th width="100px"></th>
                          <th width="200px"></th>
                        </tr>
                      </thead>
                      <tbody id="tableId">
                        <tr>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              fontWeight: "500",
                            }}
                          >
                            QR-Code
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.qrcode}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Requisiton No:
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.RequisitionNo}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Company
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Company}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Buyer
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Buyer}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            {" "}
                            Brand
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Brand}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Season
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Season}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Style
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Style}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Article
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Article}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Model
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Model}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Stage
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Stage}
                          </td>
                        </tr>

                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Gmt Type
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.GmtType}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Gmt Sub Type
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.GmtSubType}
                          </td>
                        </tr>

                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Stock Type
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.StockType}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Style Type
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.StyleType}
                          </td>
                        </tr>

                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Style Status
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.StyleStatus}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Size
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.Size}
                          </td>
                        </tr>

                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Pattern Verification
                          </td>

                          <td style={{ fontSize: "1.5rem" }}>
                            {" "}
                            <span className="pr-5">:</span>
                            <span
                              className={`${
                                scannedData?.IsPatternVerified == 1
                                  ? "text-success"
                                  : "text-danger"
                              } p-2 rounded pl-4 pr-4 `}
                              style={{
                                backgroundColor: `${
                                  scannedData?.IsPatternVerified == 1
                                    ? "#C1F2B0"
                                    : "#FFC3C3"
                                }`,
                                fontWeight: "500",
                              }}
                            >
                              {scannedData?.IsPatternVerified == 1
                                ? "Verified"
                                : "Not Verified"}
                            </span>{" "}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Issue Line
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.IssueLineNo}
                          </td>
                        </tr>

                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Issue Date
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.IssueDate}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Material Date
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.MaterialDate}
                          </td>
                        </tr>

                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Trim Card Date
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.TrimCardDate}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Assigned Person
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            <span className="pr-5">:</span>
                            {scannedData?.AssignedPerson}
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default ScanSampleRequisition;
