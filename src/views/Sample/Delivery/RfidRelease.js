import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";

function RfidRelease() {
  const [data, setData] = useState([]);
  const [rfIdCode, setRfIdCode] = useState("");
  const [isButtonPressed, setIsButtonPressed] = useState(false);
  const history = useHistory();
  const globalValue = useContext(GlobalValue);

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "4px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    if (isButtonPressed) {
      const timer = setTimeout(() => {
        resetForm();
        setIsButtonPressed(false);
      }, 120000); // Reset after 2 minute

      return () => clearTimeout(timer);
    }
  }, [isButtonPressed]);

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setRfIdCode("");
    setData([]);
  };

  const getRfIdCodeData = () => {
    setData([]);

    if (rfIdCode) {
      instance.post(`sample/get_rfid_release_data/${
        encodeURIComponent(rfIdCode)}`).then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setData([...result]);
          setRfIdCode("");
          setIsButtonPressed(true);
        } else {
          toast.error("RFID not found");
        }
      });
    } else {
      toast.error(`Please select all required field`);
    }
  };

  const getRfIdReleased = () => {
    debugger;
    if (data[0].RfId) {
      instance
        .post(
          `sample/sample_rfid_released/${
            encodeURIComponent(data[0].RfId)}/${
              encodeURIComponent(globalValue.userid)}/${
                encodeURIComponent(globalValue.adloginid)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (parseInt(result[0].ReleaseStatusId) > 0) {
            toast.success("RFID Released");
            setTimeout(function () {
              resetForm();
            }, 1000);
          } else {
            toast.error("RFID not released...");
          }
        });
    } else {
      toast.error(`Please select all required field`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="form-row">
        <div className="form-group col-md-6">
          <div className="card">
            <div>
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row">
                  <div className="form-group col-md-7">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label
                          className="col-md-3 control-label required"
                          style={{ color: "rgb(1 8 6)", fontSize: "14px" }}
                        >
                          RFID:
                        </label>
                        <div className="col-md-9">
                          <input
                            autocomplete="off"
                            type="text"
                            style={inputStyle}
                            value={rfIdCode}
                            onChange={(e) => {
                              setRfIdCode(e.target.value);
                              setData([]);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-5">
                    <div className="pull-left">
                      <button
                        className="btn btn-info"
                        onClick={() => getRfIdCodeData()}
                        style={{ borderRadius: "4px" }}
                      >
                        <i className="fa fa-search"> </i> Find
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={resetForm}
                        style={{ borderRadius: "4px" }}
                      >
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                      <button
                        type="button"
                        onClick={backToList}
                        className="btn btn-info pull-right"
                        style={{ borderRadius: "4px" }}
                      >
                        {" "}
                        <i className="fa fa-arrow-left"> </i> Back
                      </button>
                    </div>
                  </div>
                </div>

                {data.length > 0 && (
                  <div className="form-row">
                    <div className="form-group col-md-12">
                      <div
                        className="card text-black"
                        style={{ borderRadius: "10px" }}
                      >
                        <div className="card-body">
                          <div className="text-center">
                            <h1
                              className="card-title"
                              style={{
                                color:
                                  data.length > 0 &&
                                  data[0].GatePassStatus == "Delivered"
                                    ? "Blue"
                                    : "Red",
                                fontWeight: "bold",
                              }}
                            >
                              {data.length > 0 ? data[0].GatePassStatus : ""}
                            </h1>
                          </div>
                          <hr />
                          <div className="d-flex justify-content-between total font-weight-bold mt-4">
                            <span>RFID STATUS</span>
                            <span>
                              {data.length > 0 ? data[0].RfIdStatus : ""}
                            </span>
                          </div>
                          <div>
                            {/* <div className="d-flex justify-content-between total font-weight-bold mt-4">
                              <span>RFID</span>
                              <span>
                                {data.length > 0 ? data[0].RfCode : ""}
                              </span>
                            </div> */}
                            <hr />
                            <div className="d-flex justify-content-between total font-weight-bold mt-4">
                              <span>QR CODE</span>
                              <span>
                                {data.length > 0 ? data[0].QRCode : ""}
                              </span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between total font-weight-bold mt-4">
                              <span>GATE PASS NO</span>
                              <span>
                                {data.length > 0 ? data[0].GatePassNo : ""}
                              </span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between total font-weight-bold mt-4">
                              <span>CHALLAN NO</span>
                              <span>
                                {data.length > 0 ? data[0].ChallanNo : ""}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {data.length > 0 && data[0].GatePassStatus == "Delivered" && (
                  <div className="form-row">
                    <div className="form-group col-md-12">
                      <div className="pull-right">
                        <button
                          className="btn btn-primary"
                          onClick={() => getRfIdReleased()}
                          style={{ borderRadius: "4px" }}
                        >
                          <i
                            className="fa fa-bolt"
                            aria-hidden="true"
                            style={{ color: "yellow" }}
                          ></i>
                          Released
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default RfidRelease;
