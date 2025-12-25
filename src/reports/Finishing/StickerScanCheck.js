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
import $ from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";

function StickerScanCheck() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
    fontSize: "20px",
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

  const [data, setData] = useState([]);
  const [ScanCodeTable, setScanCodeTable] = useState([]);
  const [ScanCodeTable1, setScanCodeTable1] = useState([]);
  const [ScanCode, setScanCode] = useState("");
  const [AllScanCode, setAllScanCode] = useState();

  const goForScanFieldAutofocus = React.useRef(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  useEffect(() => {
    goForScanFieldAutofocus.current.focus();
  }, []);

  useEffect(() => {
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 200);
    }
  }, [ScanCode]);

  const getCartonlistForSending = () => {
    var vScanCode = ScanCode;
    if (vScanCode) {
      instance
        .post(`Packing/get_packing_stickerscan_check/${
          encodeURIComponent(vScanCode)}`)
        .then((res) => {
          var vResult = JSON.parse(res.data.res);
          if (vResult) {
            var vStatus = 0;
            //data added check
            data.map((e) => {
              if (e.ScanCode === vResult[0].ScanCode) {
                vStatus = 1;
              }
            });

            if (parseInt(vStatus) === 1) {
              toast.error(`Sticker Already Checked`);
            } else {
              vResult[0].customSl = data.length + 1;
              data.push(vResult[0]);
              setData((data) => [...data]);
              //state refresh
              ScanCodeTable.push(vResult.ScanCode);
              ScanCodeTable1.push(vResult.ScanCode);
            }
          } else {
            toast.error(`Data not found!!!`);
          }
        });
      setScanCode("");
    }
  };

  var columns = [
    {
      title: "SL",
      field: "customSl",
      defaultSort: "desc",
      render: (rowData) => (
        <div
          style={{
            color: "Blue",
            backgroundColor: "#FFF8DC",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.customSl}
        </div>
      ),
    },
    {
      title: "SCAN CODE",
      field: "ScanCode",
    },
    {
      title: "Packing Type",
      field: "PackingType",
      render: (rowData) => (
        <div
          style={{
            color: rowData.PackingType == "Assort" ? "#DA1884" : "Blue",
            fontSize: "15px",
          }}
        >
          {rowData.PackingType}
        </div>
      ),
    },
    {
      title: "Send Status",
      field: "SendScanStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.SendScanStatus == "Not Send" ? "Red" : "green",
            fontSize: "15px",
            fontWeight: "Bold",
            backgroundColor: "#F6D9A9",
          }}
        >
          {rowData.SendScanStatus}
        </div>
      ),
    },
    {
      title: "Send By",
      field: "SendBy",
    },
    {
      title: "Send User Id",
      field: "SendUserId",
    },
    {
      title: "Scan Time",
      field: "SendTime",
    },
    {
      title: "Received Status",
      field: "ReceivedScanStatus",
      render: (rowData) => (
        <div
          style={{
            color:
              rowData.ReceivedScanStatus == "Not Reveived" ? "Red" : "green",
            fontSize: "15px",
            fontWeight: "Bold",
            backgroundColor: "#F6D9A9",
          }}
        >
          {rowData.ReceivedScanStatus}
        </div>
      ),
    },
    {
      title: "Received By",
      field: "ReceivedBy",
    },
    {
      title: "Received User Id",
      field: "ReceivedUserId",
    },
    {
      title: "Received Scan Time",
      field: "ReceivedTime",
    },
    {
      title: "Buyer",
      field: "BuyerName",
    },
    {
      title: "Style",
      field: "StyleName",
    },
    {
      title: "Po",
      field: "Po",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "SizeName",
    },
  ];

  const resetForm = (e) => {
    setData([]);
    setScanCodeTable([]);
    setScanCode("");
    setAllScanCode();
    goForScanFieldAutofocus.current.focus();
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
            <div className="form-row">
              <div
                className="form-group col-md-3 p-4"
                style={{ backgroundColor: "#44B7E1", color: "blue" }}
              >
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Go For Scan:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      ref={goForScanFieldAutofocus}
                      type="text"
                      id="ScanCode"
                      style={inputStyle}
                      name="ScanCode"
                      value={ScanCode}
                      onChange={(e) => {
                        setScanCode(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              {data.length > 0 ? (
                <div
                  className="form-group col-md-3 p-4 ml-2"
                  style={{ backgroundColor: "#EDEDED" }}
                >
                  <div className="row ml-3">
                    <div className="col-lg-6 text-right">
                      <label className="control-label">
                        Total Check Carton:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        // value={totalBalance}
                        value={data.length}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="form-group col-md-3"></div>
              )}
              <div className="form-group col-md-3"></div>
              <div className="form-group col-md-2">
                <div className="row justify-content-end">
                  <div className="pull-right">
                    <button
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
                    </button>

                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
              title=""
              // onSelectionChange={handleSelectChange}
              columns={columns}
              data={data}
              icons={tableIcons}
              style={{
                // whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
              }}
              options={{
                // sorting: true,
                selection: false,
                showTitle: false,
                toolbar: false,
                search: true,
                paging: false,
                headerStyle: {
                  position: "static",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  color: "#fff",
                  // <--- ADD THIS AND IT WILL WORK
                  height: 10,
                  width: 10,
                  fontSize: "12px",
                  overflow: "hidden",
                  textAlign: "center",
                  position: "sticky",
                  paddingTop: "1px",
                  paddingBottom: "1px",
                  textTransform: "Uppercase",
                },
                cellStyle: {
                  backgroundColor: "white",
                  color: "black",
                  height: "13px",
                  padding: "1px",
                  textAlign: "center",
                },
                rowStyle: {
                  fontSize: "13px",
                  border: "none",
                  height: "10px",
                  padding: "1px",
                },
                width: "600px",
                maxBodyHeight: "600px",
                minBodyHeight: "600px",
                overflowY: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
          </Grid>
        </Grid>
      )}
    </>
  );
}
export default StickerScanCheck;
