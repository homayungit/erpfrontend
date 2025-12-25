import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable, { ExpanderComponentProps } from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { parseInt } from "lodash";
import { Button, Modal } from "react-bootstrap";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import LoaderBar from "src/reusable/LoaderBar";

function DeliveryGrid() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const workFlow = {
    name: `Delivery`,
    id: 17,
  };

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [selectedInsideUser, setSelectedInsideUser] = useState({
    label: "",
    value: "",
  });
  const [nameOfToOption, setNameOfToOption] = useState();
  const [selectedNameOfTo, setSelectedNameOfTo] = useState({
    label: "",
    value: "",
  });

  const [addressOption, setAddressOption] = useState();
  const [selectedAddress, setSelectedAddress] = useState({
    label: "",
    value: "",
  });

  const [attentionOption, setAttentionOption] = useState();
  const [selectedAttention, setSelectedAttention] = useState({
    label: "",
    value: "",
  });

  const [refMobileOption, setRefMobileOption] = useState();
  const [selectedRefMobile, setSelectedRefMobile] = useState({
    label: "",
    value: "",
  });

  const [rowData, setRowData] = useState({});
  const [toggleStatus, setToggleStatus] = useState();
  const [mobileNo, setMobileNo] = useState();
  const [address, setAddress] = useState();
  const [requisitionId, setRequisitionId] = useState();
  const [deliveryno, setDeliveryNo] = useState();
  const [deliveryId, setDeliveryId] = useState();
  const [gatePassNo, setGatePassNo] = useState();

  const [showModalSendTo, setShowModalSendTo] = useState(false);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);
  const [comments, setComments] = useState();
  const [deliveryType, setDeliveryType] = useState("Inside");

  const handleTypeChange = (e) => {
    setDeliveryType(e.target.value);
  };

  const loadReqOptions = (date) => {
    // setSelectedReq({ label: "", value: 0 });
    // setSelectedBuyer({ label: "", value: 0 });
    // setSelectedSeason({ label: "", value: 0 });
    // setSeasonOption([]);
    // setSelectedStyle({ label: "", value: 0 });
    // setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);
    debugger;
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  var fromDB = {
    nameofsendto: "",
    addressofsendto: "",
    mobileofsendto: "",
    attentionofsendto: "",
    serial: null,
  };
  const [editdata, seteditdata] = useState(fromDB);

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadUserOptions("0");
    loadDataList();
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
  }, [page]);

  const loadNameOfToOption = (value) => {
    const param = value || "0";
    instance
      .post(`sample/get_name_of_to/${encodeURIComponent(param)}`)
      .then((res) => setNameOfToOption(res.data.res));
  };

  const loadAddressOption = (value) => {
    const param = value || "0";
    instance
      .post(`sample/get_address/${encodeURIComponent(param)}`)
      .then((res) => setAddressOption(res.data.res));
  };

  const loadAttentionOption = (value) => {
    const param = value || "0";
    instance
      .post(`sample/get_attention/${encodeURIComponent(param)}`)
      .then((res) => setAttentionOption(res.data.res));
  };
  const loadRefMobileOption = (value) => {
    const param = value || "0";
    instance
      .post(`sample/get_ref_mobile/${encodeURIComponent(param)}`)
      .then((res) => setRefMobileOption(res.data.res));
  };

  const handleCloseSendTo = () => {
    setSelectedUser({ label: "", value: "" });
    setMobileNo();
    setAddress();
    setShowModalSendTo(false);
    setComments("");
    setDeliveryType("Inside");
  };

  const handleDelivery = (row) => {
    debugger;
    setRequisitionId(row.id);
    setDeliveryNo(row.deliveryno);
    setDeliveryId(row.deliveryid);
    setGatePassNo(row.gatepass);
    setShowModalSendTo(true);
    setRowData({ ...rowData, ...row });
    loadNameOfToOption();
    loadAddressOption();
    loadRefMobileOption();
    loadAttentionOption();
    setSelectedNameOfTo({ label: row.nameOfSendTo, value: row.nameOfSendTo });
    setSelectedAddress({
      label: row.addressOfSendTo,
      value: row.addressOfSendTo,
    });
    setSelectedAttention({
      label: row.attentionOfSendTo,
      value: row.attentionOfSendTo,
    });
    setSelectedRefMobile({
      label: row.mobileOfSendTo,
      value: row.mobileOfSendTo,
    });
    setComments(row.sendcomments);
    setSelectedInsideUser({
      label: row.nameofto,
      value: row.sendtoid,
    });
    // setDeliveryType(row.gatepassstatus);
    setDeliveryType(row.gatepassstatus || "Inside");

    fromDB.nameofsendto = row.nameOfSendTo;
    fromDB.addressofsendto = row.addressOfSendTo;
    fromDB.mobileofsendto = row.mobileOfSendTo;
    fromDB.attentionofsendto = row.attentionOfSendTo;
    fromDB.serial = row.serial;
    seteditdata(fromDB);

    // setSelectedUser({
    //                                 label: val.username,
    //                                 value: val.id,
    //                               })
  };

  const handleSendTo = async () => {
    debugger;
    console.log(rowData);
    let sendData = {
      id: 0,

      sendtoid: selectedInsideUser.value || 0,
      NameOfSendTo: selectedNameOfTo.label || "",
      MobileOfSendTo: selectedRefMobile.label || "",
      AddressOfSendTo: selectedAddress.label || "",
      AttentionOfSendTo: selectedAttention.label || "",

      ResponsiblePersonId: selectedUser.value,
      MobileNo: mobileNo,
      Address: address ? address : "",
      RequisitionId: requisitionId,
      DeliveryNo: deliveryno,
      deliveryid: deliveryId,
      gatepass: gatePassNo,
      WorkFlowName: workFlow.name,
      WorkFlowId: workFlow.id,
      deliverytype: deliveryType,
      adloginid: globalValue.adloginid,
      userid: globalValue.userid,
      sendcomments: comments,
    };

    if (selectedUser.value && mobileNo) {
      if (
        parseInt(rowData.itemholdbyid) &&
        parseInt(rowData.itemholdbyid) === parseInt(selectedUser.value)
      ) {
        toast.error("You can't send to yourself.Please select other user...");
      } else {
        if (
          parseInt(rowData.itemholdbyid) &&
          parseInt(rowData.itemholdbyid) !== parseInt(globalValue.userid)
        ) {
          toast.error(
            `You are not allowed to deliver because this item is in ${rowData.itemholdby}'s hand`
          );
        } else {
          await instance
            .post(
              "MaterialsRequisition/CreateUpdateSampleDelivery",
              JSON.stringify(sendData)
            )
            .then((res) => {
              setSelectedUser({ label: "", value: "" });
              setMobileNo();
              setAddress();
              loadDataList();
              setComments("");
              // if (res.data.res === "false") {
              //   setIsdeletePermit(false);
              // } else {
              //   setIsdeletePermit(true);
              // }
              toast.success(`Successfully Delivered`);
            })
            .catch((err) => {
              // setIsdeletePermit(null);
              console.log(err);
            });

          setShowModalSendTo(false);
        }
      }
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const handleEdit = (row) => {
    // const win = window.open(
    //   "/#/sample/sample-received/" + row.id,
    //   "_blank"
    // );
    // win.focus();
    const win = window.open(
      "/#/sample/smp-requisition-view/" + row.id,
      "_blank"
    );
    win.focus();

    // history.push({
    //   pathname: "/sample/sample-received/" + row.id,
    // });
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate ? fromdate : 0;
    var param2 = selectedReq.value ? selectedReq.value : 0;
    var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value ? selectedSeason.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param6 = globalValue.userid;

    await instance

      .post(
        "MaterialsRequisition/SamplePatternPendingListForDelivery/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
        // console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const loadDataForFind = async () => {
    var data = {
      skip: 1,
      take: 15,
    };

    var param1 = fromdate ? fromdate : 0;
    var param2 = selectedReq.value ? selectedReq.value : 0;
    var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value ? selectedSeason.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param6 = globalValue.userid;
    debugger;
    await instance
      .post(
        "MaterialsRequisition/SamplePatternPendingListForDelivery/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
        // console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const loadDataListForReset = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    var param6 = globalValue.userid;

    await instance

      .post(
        "MaterialsRequisition/SamplePatternPendingListForDelivery/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
        // console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const countPerPage = 15;

  const onRowExpandGetID = (e, row) => {
    debugger;
    //console.log(e, row);
    //setBuyerId(row.buyerId);
    setToggleStatus(row);
  };

  const gatePassReport = (gatepassno, from, gatepasstype) => {
    debugger;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "PPC/LeftoverSecondGoodsGatePass/LeftoverSecondGoodsGatePass.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&gatepassno=" +
      gatepassno +
      "&from=" +
      from +
      "&gatepasstype=" +
      gatepasstype +
      "&userid=" +
      globalValue.userid;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  // data provides access to your row data
  const ExpandedComponent = (props) => {
    debugger;
    // let trackData = JSON.parse(props.data.trackrequisition);

    let trackData = [];
    if (props.data.trackrequisition) {
      trackData.push({ FullName: props.data.trackrequisition });
    }

    return (
      <div
        className={`${trackData.length > 0 ? "bg-success" : "bg-warning"}`}
        style={{ marginLeft: "50px" }}
      >
        <div className=" ml-2 ">
          {trackData.length > 0 ? (
            trackData.map((dt, index) => {
              const isLastElement = index === trackData.length - 1;
              const arrow = isLastElement ? "" : "-->";
              return (
                <>
                  <span className="pt-3 pb-3 pl-2 pr-2 text-white font-weight-bold ">{`${dt.FullName}  ${arrow}`}</span>
                </>
              );
            })
          ) : (
            <span className="p-3 text-black font-weight-bold">
              Not Delivered Yet
            </span>
          )}
        </div>
      </div>
    );
  };
  const columns = [
    {
      name: "Action",
      width: "300px",
      grow: 2,
      wrap: false,
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              disabled={row.gatepass ? false : true}
              className={`btn ${
                row.gatepass !== "" ? "btn-success" : "btn-warning"
              }`}
              onClick={() =>
                gatePassReport(
                  row.gatepass,
                  "SampleRequisition",
                  "Sample Delivery"
                )
              }
              type="button"
            >
              Gate Pass
            </button>

            <button
              className={`btn ${row.gatepass ? "btn-info" : "btn-warning"}`}
              onClick={() => handleDelivery(row)}
              type="button"
            >
              Delivery
            </button>
            <button
              className="btn btn-primary rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "delivery status",
      selector: "deliverystatus",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "GatePass",
      selector: "gatepass",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "delivery no",
      selector: "deliveryno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      title: "Buyer Delivery Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Style Status",
      selector: "stylestatus",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Assumes SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Pattern ?",
      // selector: "acceptedstatus",
      selector: (rowData) =>
        rowData.acceptedstatus == "Yes" ? (
          <div
            style={{
              color: "blue",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Done
          </div>
        ) : (
          <div
            style={{
              color: "Red",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Not Done
          </div>
        ),

      grow: 4,
    },
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    loadDataListForReset();
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card mb-2 ">
          <div
            className="card-body form-row p-0 pt-2 rounded"
            style={{ backgroundColor: "#b6e2b6" }}
          >
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label" for="fromdate">
                    Date:{" "}
                  </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    defaultValue={fromdate}
                    // value={fromdate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      // loadDataList(0, 0, 0, e.target.value, 0);
                      loadReqOptions(e.target.value);
                      setSelectedReq({ label: "", value: 0 });
                      setSelectedBuyer({ label: "", value: 0 });
                      setSelectedSeason({ label: "", value: 0 });
                      setSelectedStyle({ label: "", value: 0 });
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={reqOption}
                        onChange={(e) => {
                          // handleChangeBuyer(e.value);
                          setSelectedReq({
                            label: e.label,
                            value: e.value,
                          });
                          // loadDataList(0, 0, 0, fromdate, e.value);
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        value={{
                          value: selectedReq.value,
                          label: selectedReq.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          // loadDataList(
                          //   e.value,
                          //   0,
                          //   0,
                          //   fromdate,
                          //   selectedReq.value
                          // );
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season:</label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(e.value);
                            // loadDataList(
                            //   selectedBuyer.value,
                            //   e.value,
                            //   0,
                            //   fromdate,
                            //   selectedReq.value
                            // );
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style :</label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            // loadDataList(
                            //   selectedBuyer.value,
                            //   selectedSeason.value,
                            //   e.value,
                            //   fromdate,
                            //   selectedReq.value
                            // );
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="pull-right">
                <button
                  type="button"
                  className="btn btn-info rounded"
                  onClick={() => {
                    setData([]);
                    loadDataForFind();
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search" />
                </button>
                <button
                  type="button"
                  className="btn btn-danger rounded"
                  onClick={resetForm}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
              //   title="Sample Requisition List"
              columns={columns}
              data={data.items}
              highlightOnHover
              pagination
              paginationServer
              expandableRows
              onRowExpandToggled={(e, row) => onRowExpandGetID(e, row)}
              expandableRowsComponent={
                <ExpandedComponent toggle={toggleStatus} />
              }
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          ) : (
            <LoaderBar />
          )}
          <br />
        </div>
      </div>

      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={showModalSendTo}
        onHide={() => handleCloseSendTo()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {/* <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "} */}
            &nbsp;&nbsp;&nbsp;&nbsp; <b>Send To</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid container spacing={1}>
              <div className="form-row">
                <div className="row col-md-6">
                  <div
                    className="form-group col-md-12"
                    hidden={deliveryType == "Outside" ? true : false}
                  >
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                          Send To:{" "}
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="id"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
                              // cacheOptions
                              // defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                  width: 400,
                                }),
                              }}
                              // getOptionLabel={(e) => e.username}
                              // getOptionValue={(e) => e.id}
                              options={userList ? userList : []}
                              onInputChange={(val) => {
                                if (typeof val === "string") {
                                  loadUserOptions(val);
                                  //   setisView(false);
                                }
                              }}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedInsideUser({
                                    label: val.username,
                                    value: val.id,
                                  })
                                )
                              }
                              value={{
                                value: selectedInsideUser.value,
                                label: selectedInsideUser.label,
                              }}
                            />
                          )}
                        />
                        {errors.id && (
                          <span style={{ color: "hotpink" }}>
                            {errors.id.id.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className="form-group col-md-12"
                    hidden={deliveryType == "Outside" ? false : true}
                  >
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                          Name Of To:
                        </label>
                      </div>
                      <div className="col-md-7">
                        <Controller
                          control={control}
                          name="nameoftoid"
                          defaultValue={{
                            value: selectedNameOfTo.value
                              ? selectedNameOfTo.value
                              : "",
                            label: selectedNameOfTo.label
                              ? selectedNameOfTo.label
                              : "",
                          }}
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              freeSolo
                              autoComplete
                              includeInputInList
                              value={{
                                value: selectedNameOfTo.value
                                  ? selectedNameOfTo.value
                                  : "",
                                label: selectedNameOfTo.label
                                  ? selectedNameOfTo.label
                                  : "",
                              }}
                              options={nameOfToOption || []}
                              getOptionLabel={(option) =>
                                option
                                  ? option.label === undefined
                                    ? ""
                                    : option.label
                                  : ""
                              }
                              onChange={(e, value) => {
                                if (e) {
                                  e.preventDefault();
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;

                                  setSelectedNameOfTo({
                                    label: dddd,
                                    value: dddd,
                                  });
                                }
                              }}
                              onInputChange={(e, value) => {
                                if (e) {
                                  loadNameOfToOption(value);
                                  if (value !== "") {
                                    var dddd =
                                      e.target.value === 0
                                        ? e.target.innerText
                                        : e.target.value;
                                    setSelectedNameOfTo({
                                      label: dddd,
                                      value: dddd,
                                    });
                                  }
                                }
                              }}
                              style={{
                                // width: auto,
                                background: "white",
                                color: "black",
                                // fontWeight: 300,
                              }}
                              renderInput={(params) => (
                                <TextField
                                  // type="number"
                                  {...params}
                                  inputProps={{
                                    ...params.inputProps,
                                    style: { fontSize: 14 },
                                  }}
                                  variant="standard"
                                />
                              )}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                          Mobile No:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="refmobileid"
                          defaultValue={{
                            value: selectedRefMobile.value
                              ? selectedRefMobile.value
                              : "",
                            label: selectedRefMobile.label
                              ? selectedRefMobile.label
                              : "",
                          }}
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              // disabled={
                              //   parseInt(editdata?.serial) > 0 ? true : false
                              // }
                              freeSolo
                              autoComplete
                              includeInputInList
                              value={{
                                value: selectedRefMobile.value
                                  ? selectedRefMobile.value
                                  : "",
                                label: selectedRefMobile.label
                                  ? selectedRefMobile.label
                                  : "",
                              }}
                              options={refMobileOption ? refMobileOption : []}
                              getOptionLabel={(option) =>
                                option
                                  ? option.label === undefined
                                    ? ""
                                    : option.label
                                  : ""
                              }
                              onChange={(e, value) => {
                                if (e) {
                                  e.preventDefault();
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;

                                  setSelectedRefMobile({
                                    label: dddd,
                                    value: dddd,
                                  });
                                }
                              }}
                              onInputChange={(e, value) => {
                                if (e) {
                                  loadRefMobileOption(value);
                                  if (value !== "") {
                                    var dddd =
                                      e.target.value === 0
                                        ? e.target.innerText
                                        : e.target.value;
                                    setSelectedRefMobile({
                                      label: dddd,
                                      value: dddd,
                                    });
                                  }
                                }
                              }}
                              style={{
                                // width: auto,
                                background: "white",
                                color: "black",
                                // fontWeight: 300,
                              }}
                              renderInput={(params) => (
                                <TextField
                                  // type="number"
                                  {...params}
                                  inputProps={{
                                    ...params.inputProps,
                                    style: { fontSize: 14 },
                                  }}
                                  variant="standard"
                                />
                              )}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                          Address:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="addressid"
                          defaultValue={{
                            value: selectedAddress.value
                              ? selectedAddress.value
                              : "",
                            label: selectedAddress.label
                              ? selectedAddress.label
                              : "",
                          }}
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              // disabled={
                              //   parseInt(editdata?.serial) > 0 ? true : false
                              // }
                              freeSolo
                              autoComplete
                              includeInputInList
                              value={{
                                value: selectedAddress.value
                                  ? selectedAddress.value
                                  : "",
                                label: selectedAddress.label
                                  ? selectedAddress.label
                                  : "",
                              }}
                              options={addressOption ? addressOption : []}
                              getOptionLabel={(option) =>
                                option
                                  ? option.label === undefined
                                    ? ""
                                    : option.label
                                  : ""
                              }
                              onChange={(e, value) => {
                                if (e) {
                                  e.preventDefault();
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;

                                  setSelectedAddress({
                                    label: dddd,
                                    value: dddd,
                                  });
                                  // setPo();
                                  // setStyle();
                                  // setColor();
                                }
                              }}
                              onInputChange={(e, value) => {
                                if (e) {
                                  loadAddressOption(value);
                                  if (value !== "") {
                                    var dddd =
                                      e.target.value === 0
                                        ? e.target.innerText
                                        : e.target.value;
                                    setSelectedAddress({
                                      label: dddd,
                                      value: dddd,
                                    });
                                  }
                                }
                              }}
                              style={{
                                // width: auto,
                                background: "white",
                                color: "black",
                                // fontWeight: 300,
                              }}
                              renderInput={(params) => (
                                <TextField
                                  // type="number"
                                  {...params}
                                  inputProps={{
                                    ...params.inputProps,
                                    style: { fontSize: 14 },
                                  }}
                                  variant="standard"
                                />
                              )}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="form-group col-md-12"
                    hidden={deliveryType == "Outside" ? false : true}
                  >
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                          Attention:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="attentionid"
                          defaultValue={{
                            value: selectedAttention.value
                              ? selectedAttention.value
                              : "",
                            label: selectedAttention.label
                              ? selectedAttention.label
                              : "",
                          }}
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              // disabled={
                              //   parseInt(editdata?.serial) > 0 ? true : false
                              // }
                              freeSolo
                              autoComplete
                              includeInputInList
                              value={{
                                value: selectedAttention.value
                                  ? selectedAttention.value
                                  : "",
                                label: selectedAttention.label
                                  ? selectedAttention.label
                                  : "",
                              }}
                              options={attentionOption ? attentionOption : []}
                              getOptionLabel={(option) =>
                                option
                                  ? option.label === undefined
                                    ? ""
                                    : option.label
                                  : ""
                              }
                              onChange={(e, value) => {
                                if (e) {
                                  e.preventDefault();
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;

                                  setSelectedAttention({
                                    label: dddd,
                                    value: dddd,
                                  });
                                  // setPo();
                                  // setStyle();
                                  // setColor();
                                }
                              }}
                              onInputChange={(e, value) => {
                                if (e) {
                                  loadAttentionOption(value);
                                  if (value !== "") {
                                    var dddd =
                                      e.target.value === 0
                                        ? e.target.innerText
                                        : e.target.value;
                                    setSelectedAttention({
                                      label: dddd,
                                      value: dddd,
                                    });
                                  }
                                }
                              }}
                              style={{
                                // width: auto,
                                background: "white",
                                color: "black",
                                // fontWeight: 300,
                              }}
                              renderInput={(params) => (
                                <TextField
                                  // type="number"
                                  {...params}
                                  inputProps={{
                                    ...params.inputProps,
                                    style: { fontSize: 14 },
                                  }}
                                  variant="standard"
                                />
                              )}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                          Delivery Type:
                        </label>
                      </div>
                      <div className="col-lg-7 d-flex align-items-center">
                        <input
                          type="radio"
                          value="Inside"
                          checked={deliveryType === "Inside"}
                          onChange={handleTypeChange}
                          style={{
                            width: "18px",
                            height: "18px",
                            accentColor: "green",
                          }}
                        />{" "}
                        <span
                          style={{
                            color: "#ED06ED",
                            fontWeight: "bold",
                            marginLeft: "5px",
                            fontSize: "15px",
                          }}
                        >
                          Inside
                        </span>
                        <input
                          style={{
                            marginLeft: "20px",
                            width: "18px",
                            height: "18px",
                            accentColor: "green",
                          }}
                          type="radio"
                          value="Outside"
                          checked={deliveryType === "Outside"}
                          onChange={handleTypeChange}
                        />{" "}
                        <span
                          style={{
                            color: "#ED06ED",
                            fontWeight: "bold",
                            marginLeft: "5px",
                            fontSize: "15px",
                          }}
                        >
                          Outside
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row col-md-6">
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                          Responsible Person:{" "}
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="id"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
                              // cacheOptions
                              // defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                  width: 400,
                                }),
                              }}
                              // getOptionLabel={(e) => e.username}
                              // getOptionValue={(e) => e.id}
                              options={userList ? userList : []}
                              onInputChange={(val) => {
                                if (typeof val === "string") {
                                  loadUserOptions(val);
                                  //   setisView(false);
                                }
                              }}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedUser({
                                    label: val.username,
                                    value: val.id,
                                  })
                                )
                              }
                              value={{
                                value: selectedUser.value,
                                label: selectedUser.label,
                              }}
                            />
                          )}
                        />
                        {errors.id && (
                          <span style={{ color: "hotpink" }}>
                            {errors.id.id.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-5 text-right pb-0">
                        <label className="control-label required">
                          Mobile No:
                        </label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <input
                          // readOnly

                          // readOnly={fdata.p_START_DATE == null?true:false}
                          type="text"
                          style={inputStyle}
                          name="mobileno"
                          id="mobileno"
                          defaultValue={mobileNo}
                          onChange={(e) => {
                            debugger;
                            setMobileNo(e.target.value);
                            // fdata.p_START_Hour = e.target.value;
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-5 text-right pb-0">
                        <label className="control-label">Address:</label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <input
                          type="text"
                          style={inputStyle}
                          name="address"
                          defaultValue={address}
                          onChange={(e) => {
                            setAddress(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12 pb-0">
                    <div className="row p-0">
                      <div className="col-md-5 text-right pb-0">
                        <label className="control-label">Comments:</label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <textarea
                          rows="3"
                          style={{
                            width: "100%",
                            borderRadius: "4px",
                            color: "black",
                          }}
                          value={comments}
                          onChange={(e) => {
                            setComments(e.target.value);
                          }}
                        ></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button Button variant="danger" onClick={() => handleCloseSendTo()}>
            Close
          </Button>
          <Button Button variant="success" onClick={() => handleSendTo()}>
            Send
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Delivery Modal------------------------------------ */}
    </>
  );
}
export default DeliveryGrid;
