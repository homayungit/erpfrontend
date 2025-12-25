import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import $ from "jquery";

function RecheckIssueCreate() {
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
    height: "33px",
    border: "1px solid red",
    borderRadius: "3px",
    color: "black",
    // backgroundColor: "#00FFFF",
    outline: "none",
    // outline: "0.25px solid red",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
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

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const { Id } = useParams();
  const token = localStorage.getItem("token");
  const globalValue = useContext(GlobalValue);
  // const [buyerOption, setBuyerOption] = useState([]);
  // const [selectedBuyer, setSelectedBuyer] = useState({
  //   label: "DECATHLON",
  //   value: 26,
  // });
  // const [colorOption, setColorOption] = useState(null);
  // const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [data, setData] = useState([]);
  const [detaislData, setDetailData] = useState([]);
  // const [selectedPo, setSelectedPo] = useState(null);
  // const [poOption, setPoOption] = useState([]);
  // const [selectedPoList, setSelectedPoList] = useState(null);
  // const [selectedPoNameList, setSelectedPoNameList] = useState(null);
  const [currentDate, setCurrentDate] = useState(null);
  const [issueDate, setIssueDate] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [TotalQty, setTotalQty] = useState(0);
  const [TotalPcsQty, setTotalPcsQty] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);
  const goForScanFieldAutofocus = React.useRef(null);
  const [ScanCode, setScanCode] = useState("");
  const [ScanCodeTable, setScanCodeTable] = useState([]);
  const [ScanCodeTable1, setScanCodeTable1] = useState([]);
  const [issueData, setIssueData] = useState([]);
  const [issueMasterId, setIssueMasterId] = useState();

  useEffect(() => {
    // getDate();
    GetMasterByID();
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

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(`PackingList/get_issue_data_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setData(result[0].details);
          setIssueDate(result[0].details[0].IssueDate);
          setIssueData(result[0].IssueDetails);
          setIssueMasterId(result[0].id ? result[0].id : 0);

          // *************summation
          setTotalQty(parseInt(result[0].detailSumData[0].AvailableCartonQty));
          setTotalPcsQty(parseInt(result[0].detailSumData[0].AvailablePcsQty));
          // setTotalCbm(
          //   parseFloat(result[0].detailSumData[0].AvailableCbm).toFixed(3)
          // );
        }
      });
  };

  var columns = [
    {
      title: "req no",
      field: "RecheckMasterId",
    },
    {
      title: "req date",
      field: "recheckreqdate",
    },
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "Floor",
      field: "FloorName",
    },
    {
      title: "buyer",
      field: "Buyer",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Po",
      field: "PoNo",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "REQ cnt",
      field: "ReqCartonQty",
    },
    {
      title: "Take cnt",
      field: "TakeCartonQty",
      render: (rowData) => (
        <div
          style={{
            // color: "Blue",
            // fontSize: "16px",
            backgroundColor:
              rowData.AvailableCartonQty && rowData.TakeCartonQty
                ? "rgb(0 255 2)"
                : "white",
            // fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.TakeCartonQty ? rowData.TakeCartonQty : ""}
        </div>
      ),
    },
    {
      title: "avai cnt",
      field: "AvailableCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "Blue",
            // fontSize: "16px",
            backgroundColor:
              rowData.AvailableCartonQty && rowData.TakeCartonQty
                ? "#33BBC5"
                : "white",
            // fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.AvailableCartonQty}
        </div>
      ),
    },
    {
      title: "Pcb",
      field: "PcsPerQty",
    },
    {
      title: "msu",
      field: "CbmName",
    },
    {
      title: "Packing Status",
      field: "PackingStatus",
    },
  ];

  const getRecheckReqIssueData = () => {
    var companyId = 0;
    var floor = 0;
    var buyerId = 0;
    var vScanCode = ScanCode;
    if (vScanCode) {
      instance
        .post(
          `PackingList/get_recheck_req_issue_for_scan/${encodeURIComponent(
            companyId
          )}/${encodeURIComponent(floor)}/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(vScanCode)}`
        )
        .then((res) => {
          var vResult = JSON.parse(res.data.res);
          debugger;
          if (vResult) {
            var vStatus = 0;
            var vDataMatchStatus = 1;
            var vRowNo = 1;
            var vAvailableCartonQty = 0;

            //data added check
            issueData.map((e) => {
              if (e.ScanCode === vResult[0].ScanCode) {
                vStatus = 1;
              }
            });

            //Data matching check between requisition and scan geting data
            data.map((e) => {
              if (
                parseInt(e.CompanyId) === parseInt(vResult[0].CompanyId) &&
                parseInt(e.BuyerId) === parseInt(vResult[0].BuyerId) &&
                parseInt(e.Styleid) === parseInt(vResult[0].Styleid) &&
                parseInt(e.SeasonId) === parseInt(vResult[0].SeasonId) &&
                e.PoNo === vResult[0].PoNo &&
                e.Color === vResult[0].Color &&
                e.Size === vResult[0].Size &&
                parseInt(e.PcbId) === parseInt(vResult[0].PcbId) &&
                parseInt(e.CbmId) === parseInt(vResult[0].CbmId) &&
                e.PackingStatus === vResult[0].PackingStatus
              ) {
                vDataMatchStatus = 0;
                vRowNo = e.RowNo;
                vAvailableCartonQty = e.AvailableCartonQty;
              }
            });

            if (parseInt(vStatus) === 1) {
              toast.dark(`Data Already Added`);
            } else if (parseInt(vDataMatchStatus) === 1) {
              toast.dark(`Carton not matched`);
            } else if (parseInt(vAvailableCartonQty) === 0) {
              toast.error(`Carton quantity not available`);
            } else {
              vResult[0].customSl = issueData.length + 1;
              issueData.push(vResult[0]);
              setIssueData((data) => [...data]);

              //Increment
              data.map((e) => {
                if (parseInt(vRowNo) === parseInt(e.RowNo)) {
                  e.TakeCartonQty = parseInt(e.TakeCartonQty) + 1;
                  e.AvailableCartonQty = parseInt(e.AvailableCartonQty) - 1;
                }
              });
              setData((data) => [...data]);

              //state refresh
              ScanCodeTable.push(vResult.ScanCode);
              ScanCodeTable1.push(vResult.ScanCode);
              // toast.success("Added");
            }
          } else {
            toast.error(`Data not found!!!`);
          }
        });
      setScanCode("");
    }
  };

  var columnsIssue = [
    { title: "id", field: "id", hidden: true },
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
      title: "COMPANY",
      field: "Company",
    },
    {
      title: "FLOOR",
      field: "FloorName",
    },
    {
      title: "BUYER",
      field: "Buyer",
    },
    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },
    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "PCB",
      field: "PcsPerQty",
    },
    {
      title: "TAKE CTN",
      field: "Balance",
      // render: (rowData) => (
      //   <div
      //     style={{
      //       color: rowData.Balance > 0 ? "Blue" : "Red",
      //       fontSize: "16px",
      //       backgroundColor: "rgb(0 255 2)",
      //       fontSize: "20px",
      //       fontWeight: "Bold",
      //     }}
      //   >
      //     {rowData.Balance}
      //   </div>
      // ),
    },
    {
      title: "PER CBM",
      field: "PerCbm",
    },
    // {
    //   title: "PER CARTON WEIGHT",
    //   field: "PerCartonWeight",
    // },
    {
      title: "STATUS",
      field: "PackingStatus",
      render: (rowData) => (
        <div
          style={{
            color: rowData.PackingStatus == "Assort" ? "#DA1884" : "Blue",
          }}
        >
          {rowData.PackingStatus}
        </div>
      ),
    },
    {
      title: "MSU",
      field: "CbmName",
    },
  ];

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    issueData.forEach((elem) => {
      if (parseInt(elem.id) == 0) {
        DetailArray.push({
          id: elem.id ? elem.id : 0,
          issuemasterid: issueMasterId ? issueMasterId : 0,
          scancode: elem.ScanCode,
          recheckmasterid: Id,
          companyid: elem.CompanyId ? elem.CompanyId : 0,
          floorname: elem.FloorName ? elem.FloorName : "",
          buyerid: elem.BuyerId,
          seasonid: elem.SeasonId,
          styleid: elem.Styleid.toString(),
          pono: elem.PoNo,
          color: elem.Color,
          size: elem.Size,
          pcbid: elem.PcbId,
          cbmid: elem.CbmId,
          cartonqty: elem.Balance,
          packingstatus: elem.PackingStatus,
          stocktype: elem.StockType,
          packingmasterid: elem.ShipOutPackingMasterId,
          packingdetailsid: elem.ShipOutPackingDetailsId,
          active: 1,
          ssogno: 0,
          comments: "",
        });
      }
    });

    const masterData = {};
    masterData.id = issueMasterId ? issueMasterId : 0;
    masterData.issuedate = issueDate ? issueDate : null;
    masterData.recheckmasterid = Id;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.comments = "";
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post("PackingList/AddUpdateRecheckIssueMaster", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              resetForm();
              backToList();
            }, 2000);
          } else {
            setIsSubmitDisabled(false);
            toast.error(`Data not save`);
          }
        });
    } else {
      setIsSubmitDisabled(false);
      toast.error(`Details data not found`);
    }
  };

  const resetForm = (e) => {
    window.location.reload(false);
  };

  return (
    <>
      <ToastLoad />
      {data.length > 0 && (
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="REQUISITION DETAILS"
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  headerStyle: {
                    height: 10,
                    width: "10%",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "Uppercase",
                    padding: "2px",
                    // textAlign: "center",
                    textAlign: "left",
                  },
                  cellStyle: {
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "5px",
                    // textAlign: "center",
                    textAlign: "left",
                  },
                  rowStyle: (rowData) => ({
                    backgroundColor: rowData.AvailableCartonQty
                      ? "white"
                      : "#D67BFF",
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    // textAlign: "center",
                    textAlign: "left",
                  }),
                  // rowStyle: {
                  //   // parseInt(props.AvailableCartonQty) === 0
                  //   backgroundColor: "#EEE",
                  //   fontSize: "13px",
                  //   border: "none",
                  //   height: "10px",
                  //   width: "10%",
                  //   padding: "1px",
                  //   // textAlign: "center",
                  //   textAlign: "left",
                  // },
                  width: "900px",
                  maxBodyHeight: "300px",
                  // minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: false,
                }}
              />
            </Grid>
          </Grid>
        </>
      )}
      <br></br>
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Issue Date:</label>
                </div>
                <div className="col-lg-7">
                  <input
                    type="date"
                    style={inputStyle}
                    name="requisitionDate"
                    id="requisitionDate"
                    defaultValue={issueDate}
                    onChange={(e) => {
                      setIssueDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div> */}
            <div
              className="form-group col-md-3"
              style={{
                color: "blue",
                borderRadius: "5px",
              }}
            >
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Go For Scan:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    autocomplete="off"
                    ref={goForScanFieldAutofocus}
                    type="text"
                    id="ScanCode"
                    style={inputStyle1}
                    name="ScanCode"
                    // maxLength={20}
                    value={ScanCode}
                    onChange={(e) => {
                      setScanCode(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3"></div>
            <div className="form-group col-md-4">
              <div
                className="row"
                style={{
                  color: "black",
                  backgroundColor: "#33B5E5",
                  marginLeft: "4px",
                  padding: "4px 0px 4px 0px",
                  borderRadius: "4px",
                }}
              >
                <div className="col-lg-3 text-right">
                  <label className="control-label">Total Req Ctn:</label>
                </div>
                <div className="col-lg-3">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-3 text-right">
                  <label className="control-label">Total PCS Qty:</label>
                </div>
                <div className="col-lg-3">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalPcsQty}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="form-row justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    id="find"
                    className="btn btn-primary"
                    onClick={getRecheckReqIssueData}
                    style={{
                      marginLeft: "1em",
                      display: "none",
                    }}
                  >
                    {" "}
                    <i className="fa fa-search"></i>Find
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    className="btn btn-danger"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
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
          {issueData.length > 0 && (
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title=""
                    // onSelectionChange={handleSelectChange}
                    columns={columnsIssue}
                    data={issueData}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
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
                        paddingTop: "4px",
                        paddingBottom: "4px",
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
                      maxBodyHeight: "450px",
                      // minBodyHeight: "600px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="form-row justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        style={{ borderRadius: "5px" }}
                        onClick={(e) => {
                          setIsSubmitDisabled(true);
                          postAllData();
                        }}
                        disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export default RecheckIssueCreate;
