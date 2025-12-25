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

function SendFinishedGoodsScanCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "5px",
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
    fontSize: "18px",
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
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [sendDate, setSendDate] = useState(null);
  const [totalBalance, setTotalBalance] = useState(0);
  const [ScanCode, setScanCode] = useState("");
  const [ChallanNo, setChallanNo] = useState();
  const [MasterId, setMasterId] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const [AllScanCode, setAllScanCode] = useState();

  const goForScanFieldAutofocus = React.useRef(null);

  useEffect(() => {
    // const reloadCount = localStorage.getItem("SendFinishedGoodsScanCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem(
    //     "SendFinishedGoodsScanCreate",
    //     String(reloadCount + 1)
    //   );
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("SendFinishedGoodsScanCreate");
    // }
    loadCompany();
    getDate();
  }, []);

  useEffect(() => {
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 500);
    }
  }, [ScanCode]);

  const loadCompany = () => {
    instance
      .post(
        `SendFinishGoods/get_finishing_company/${encodeURIComponent(userId)}`
      )
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_floor/${encodeURIComponent(companyid)}`
      )
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadBuyer = (floor) => {
    var company = selectedCompany.value;
    return instance
      .post(
        `SendFinishGoods/get_finishing_buyer/${encodeURIComponent(
          company
        )}/${encodeURIComponent(floor)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const GetChallanNo = (buyerId) => {
    var vSendDate = sendDate;
    var companyId = selectedCompany.value;
    var floor = selectedFloor.label;

    return instance
      .post(
        `SendFinishGoods/get_challan_no_for_scan_sending/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floor)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(vSendDate)}`
      )
      .then((res) => {
        ////debugger;
        var Result = JSON.parse(res.data.res);

        if (Result == null) {
          toast.error(`Data not found!!!`);
        } else {
          setChallanNo(Result[0].SendChallanNo);
          setMasterId(Result[0].SendMstIdScan);
        }
      });
  };

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setSendDate(today);
    goForScanFieldAutofocus.current.focus();
  };

  const getCartonlistForSending = () => {
    var companyId = 0;
    var floor = 0;
    var buyerId = 0;
    var vScanCode = ScanCode;
    if (vScanCode) {
      instance
        .post(
          `SendFinishGoods/get_cartonlist_for_scan_sending/${encodeURIComponent(
            companyId
          )}/${encodeURIComponent(floor)}/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(vScanCode)}`
        )
        .then((res) => {
          ////debugger;
          var vResult = JSON.parse(res.data.res);
          if (vResult) {
            if (parseInt(vResult[0].SendScanStatus) == 0) {
              var vStatus = 0;
              //data added check
              data.map((e) => {
                ////debugger;
                if (e.ScanCode === vResult[0].ScanCode) {
                  vStatus = 1;
                }
              });

              if (parseInt(vStatus) === 1) {
                toast.error(`Data Already Added`);
              } else {
                vResult[0].customSl = data.length + 1;
                data.push(vResult[0]);
                setData((data) => [...data]);
                //state refresh
                ScanCodeTable.push(vResult.ScanCode);
                ScanCodeTable1.push(vResult.ScanCode);
              }
            } else {
              toast.dark(`Data Already Sended`);
            }
          } else {
            toast.error(`Data not found!!!`);
          }
        });
      setScanCode("");
    }
  };

  var columns = [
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
      title: "POLY STATUS",
      field: "polystatus",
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
      field: "ColorId",
    },
    {
      title: "SIZE",
      field: "SizeId",
    },
    {
      title: "PCB",
      field: "PcsPerCarton",
    },
    {
      title: "TAKE CARTON",
      field: "Balance",
      render: (rowData) => (
        <div
          style={{
            color: rowData.Balance > 0 ? "Blue" : "Red",
            fontSize: "16px",
            backgroundColor: "rgb(0 255 2)",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.Balance}
        </div>
      ),
    },
    {
      title: "PER CBM",
      field: "cbm",
    },
    {
      title: "PER CARTON WEIGHT",
      field: "PerCartonWeight",
    },
    {
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "MEASUREMENT UNIT",
      field: "cbmName",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const postAllData = () => {
    ////debugger;
    var DetailArray = [];

    if (data.length > 0) {
      data.forEach((data) => {
        DetailArray.push({
          id: 0,
          sendingcartonmasterid: 0,
          companyid: data.CompanyId,
          floorname: data.FloorName,
          packingdate: sendDate,
          packingmasterid: data.PackingMasterId ? data.PackingMasterId : 0,
          packingdetailsid: data.PackingDetailsId ? data.PackingDetailsId : 0,
          assortmasterid: data.AssortMasterId ? data.AssortMasterId : 0,
          assortcartonid: data.AssorCartonId ? data.AssorCartonId : 0,
          buyer: data.Buyer,
          season: data.Season,
          style: data.Style,
          po: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          cbm: data.cbm ? data.cbm : 0,
          sendcartonqty: data.Balance,
          pcbid: data.PcbId,
          pcsPerCarton: parseInt(data.PcsPerCarton),
          itemstatus: data.Status,
          cbmId: data.cbmId,
          active: 1,
          comments: "",
          shipdate: data.ShipDate ? data.ShipDate : null,
          pcd: data.PCD ? data.PCD : null,
          buydate: data.BuyDate ? data.BuyDate : null,
          protono: data.ProtoNo ? data.ProtoNo : null,
          setcode: data.SetCode ? data.SetCode : null,
          destinationplace: data.DestinationPlace
            ? data.DestinationPlace
            : null,
          deliveryplace: "",
          itemnumber: data.ItemNumber ? data.ItemNumber : null,
          percartonweight: data.PerCartonWeight
            ? data.PerCartonWeight.toString()
            : "",
          rowscancode: "",
          scancode: data.ScanCode ? data.ScanCode : null,
          seasonid: data.SeasonId.toString(),
          styleid: data.StyleId.toString(),
          polystatus: data.polystatus,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });
    }

    if (sendDate) {
      if (DetailArray.length > 0) {
        const masterData = {};
        masterData.id = 0;
        masterData.sendChallanNo = "";
        masterData.sendingdate = sendDate;
        masterData.totalcartonqty = 0;
        masterData.sentCompany = 0;
        masterData.sentFloor = "";
        masterData.status = 0;
        masterData.comments = "";
        masterData.detailData = DetailArray;
        masterData.allscancode = "";

        const master = { ...masterData, ...globalValue };

        instance
          .post(
            "SendFinishGoods/AddUpdateSendFinishGoodsScanMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            var masterId = res.data.res;

            if (parseInt(masterId) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm();
              }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        toast.error(`Details data not found!!!`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    setSelectedCompany({ label: "", value: "" });
    setSelectedFloor({ label: "", value: "" });
    setFloorOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setBuyerOption([]);
    setTotalBalance(0);
    getDate();
    setData([]);
    setScanCodeTable([]);
    setScanCode("");
    getDate();
    setChallanNo("");
    setMasterId(0);
    setAllScanCode();
    setIsSubmitDisabled(false);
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Send Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={sendDate}
                        value={sendDate}
                        onChange={(e) => {
                          setSendDate(e.target.value);
                          setSelectedCompany({ label: "", value: "" });
                          setSelectedFloor({ label: "", value: "" });
                          setFloorOption([]);
                          setTotalBalance(0);
                          setData([]);
                          setScanCode("");
                          setSelectedBuyer({ label: "", value: "" });
                          setBuyerOption([]);
                          setChallanNo("");
                          setScanCodeTable([]);
                          setAllScanCode();
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="form-group col-md-3 p-4 mr-2"
                style={{
                  backgroundColor: "#44B7E1",
                  color: "blue",
                  borderRadius: "5px",
                }}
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
                      // maxLength={20}
                      value={ScanCode}
                      onChange={(e) => {
                        setScanCode(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div
                className="form-group col-md-3 ml-3"
                style={{ borderRadius: "5px" }}
              >
                {data.length > 0 && (
                  <div
                    className="row  p-4 mr-3 "
                    style={{ backgroundColor: "#F7F7F7" }}
                  >
                    <div className="col-lg-5 text-right">
                      <label className="control-label">
                        Total Send Carton:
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
                        onChange={(e) => { }}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="form-group col-md-2">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1em" }}>
                    <button
                      id="find"
                      className="btn btn-primary"
                      onClick={getCartonlistForSending}
                      style={{
                        marginLeft: "1em",
                        display: "none",
                      }}
                    >
                      {" "}
                      <i className="fa fa-search"></i>Find
                    </button>

                    <button
                      className="btn btn-danger"
                      style={{ borderRadius: "5px" }}
                      onClick={resetForm}
                    >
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
            <div className="form-row">
              <div className="form-group col-md-3">
                {selectedBuyer.value && (
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Challan No:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        readOnly
                        defaultValue={ChallanNo}
                        value={ChallanNo}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <div>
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
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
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
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default SendFinishedGoodsScanCreate;
