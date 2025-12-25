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
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import PendingList from "./DeliveryPendingList.jsx";
import CompleteList from "./DeliveryCompleteList.jsx";
import LoaderBar from "src/reusable/LoaderBar.js";
import { ColumnValueShowHide } from "src/CommonFunction";

function MultiDeliveryGrid() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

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
  const theme = useTheme();
  const [value, setValue] = React.useState(0);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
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
  const [isCheck, setIsCheck] = useState(0);
  const [delGatePassNo, setDelGatePassNo] = useState();

  const [showModalSendTo, setShowModalSendTo] = useState(false);
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [pendingBuyerOption, setPendingBuyerOption] = useState();
  const [pendingSelectedBuyer, setPendingSelectedBuyer] = useState({
    label: "",
    value: 0,
  });
  const [pendingReqOption, setPendingReqOption] = useState();
  const [pendingSelectedReq, setPendingSelectedReq] = useState({
    label: "",
    value: 0,
  });
  const [pendingSeasonOption, setPendingSeasonOption] = useState([]);
  const [pendingSelectedSeason, setPendingSelectedSeason] = useState({
    label: "",
    value: 0,
  });
  const [pendingStyleOption, setPendingStyleOption] = useState([]);
  const [pendingSelectedStyle, setPendingSelectedStyle] = useState({
    label: "",
    value: 0,
  });
  const [pendingFromdate, setPendingFromDate] = useState(null);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);

  const [reqList, setReqList] = useState(null);
  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const [comments, setComments] = useState();
  const [deliveryType, setDeliveryType] = useState("Inside");

  const loadReqOptions = (date) => {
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

  const loadPendingReqOptions = (date) => {
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
      .then((res) => setPendingReqOption(res.data.res));
  };

  const loadPendingBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setPendingBuyerOption(res.data.res));
  };

  const handleChangePendingBuyer = (val) => {
    setPendingSelectedSeason({ label: "", value: 0 });
    setPendingSelectedStyle({ label: "", value: 0 });
    setPendingStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setPendingSeasonOption(res.data.res));
  };

  const handleChangePendingSeason = (season) => {
    setPendingSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          pendingSelectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setPendingStyleOption(res.data.res));
  };

  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);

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

  var fromDB = {
    nameofsendto: "",
    addressofsendto: "",
    mobileofsendto: "",
    attentionofsendto: "",
    serial: null,
  };

  const [editdata, seteditdata] = useState(fromDB);
  const [page, setPage] = useState(1);
  const [selectedRowsSingleSubmit, setSelectedRowsSingleSubmit] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [countPerPage, setCountPerPage] = useState(15);
  const [getStatus, setGetStatus] = useState(0);

  useEffect(() => {
    loadUserOptions("0");
    loadBuyerOptions();
    loadReqOptions();
    loadPendingBuyerOptions();
    loadPendingReqOptions();
    loadPendingDataList();
  }, []);

  useEffect(() => {
    if (value !== 0) loadDataList("Complete");
  }, [page]);

  // useEffect(() => {
  //   if (value == 0 && getStatus == 0) {
  //     loadDataList("Pending");
  //   } else if (value >= 0 && getStatus == 0) {
  //     loadDataList("Complete");
  //   }
  // }, [page]);

  const handleTypeChange = (e) => {
    setDeliveryType(e.target.value);
  };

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
      .then((res) => {
        setRefMobileOption(res.data.res);
      });
  };

  const handleCloseSendTo = () => {
    setSelectedUser({ label: "", value: "" });
    setMobileNo();
    setAddress();
    setReqList(null);
    setShowModalSendTo(false);
    setComments("");
  };

  const handleSendTo = async () => {
    debugger;

    var DetailArray = [];

    selectedRows.forEach((e) => {
      DetailArray.push({
        id: 0,
        requisitionid: e.requisitionid,
        deliveryno: e.deliveryno,
        deliveryid: e.deliveryid,
      });
    });

    let sendData = {
      id: 0,
      NameOfSendTo: selectedNameOfTo.label || "",
      MobileOfSendTo: selectedRefMobile.label || "",
      AddressOfSendTo: selectedAddress.label || "",
      AttentionOfSendTo: selectedAttention.label || "",

      ResponsiblePersonId: selectedUser.value,
      MobileNo: mobileNo,
      Address: address ? address : "",
      //RequisitionId: requisitionId,
      deliveryno: deliveryno,
      WorkFlowName: workFlow.name,
      WorkFlowId: workFlow.id,
      GatePass: delGatePassNo ? delGatePassNo : null,
      deliverytype: deliveryType,
      sendcomments: comments,
      detailsData: DetailArray,
      adloginid: globalValue.adloginid,
      userid: globalValue.userid,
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
              "MaterialsRequisition/CreateUpdateSampleMultiDelivery",
              JSON.stringify(sendData)
            )
            .then((res) => {
              setSelectedUser({ label: "", value: "" });
              setMobileNo();
              setAddress();
              setComments("");

              setTimeout(function () {
                setData([]);
                setSelectedRows([]);
                setCheckLengthForData(0);
                loadDataList("Complete");
                setValue(1);
                toast.success(`Successfully Delivered`);
              }, 2000);
            })
            .catch((err) => {
              console.log(err);
            });

          setShowModalSendTo(false);
        }
      }
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const handleDelivery = () => {
    setReqList(
      selectedRows
        .map((e) => e.requisitionno + " (DN:" + e.deliveryno + ")")
        .join(", ")
    );
    setShowModalSendTo(true);
  };

  const handleDeliveryEdit = (row) => {
    setRequisitionId(row.requisitionid);
    setDeliveryNo(row.deliveryno);
    // setDeliveryId(row.deliveryid);
    setDelGatePassNo(row.gatepass);
    setShowModalSendTo(true);
    setRowData({ ...rowData, ...row });
    loadNameOfToOption();
    loadAddressOption();
    loadRefMobileOption();
    loadAttentionOption();
    setSelectedNameOfTo({
      label: row.nameOfSendTo,
      value: row.nameOfSendTo,
    });
    setSelectedAddress({
      label: row.addressOfSendTo,
      value: row.addressOfSendTo,
    });
    setReqList(row.requisitionno.trim().replace(/\n/g, " "));
    setSelectedAttention({
      label: row.attentionOfSendTo,
      value: row.attentionOfSendTo,
    });
    setSelectedRefMobile({
      label: row.mobileOfSendTo,
      value: row.mobileOfSendTo,
    });
    setSelectedUser({
      label: row.itemholdby,
      value: row.itemholdbyid,
    });
    setIsCheck(row.ischecked);
    setComments(row.sendComments);
    // setSelectedRefMobile({
    //   label: row.itemholdbymobile,
    //   value: row.itemholdbymobile,
    // });
    // setAddress(row.itemholdbyaddress);

    fromDB.nameofsendto = row.nameOfSendTo;
    fromDB.addressofsendto = row.addressOfSendTo;
    fromDB.mobileofsendto = row.mobileOfSendTo;
    fromDB.attentionofsendto = row.attentionOfSendTo;
    fromDB.serial = row.serial;
    seteditdata(fromDB);
  };

  const handleEdit = (row) => {
    const win = window.open(
      "/#/sample/smp-requisition-view/" + row.requisitionid,
      "_blank"
    );
    win.focus();
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setData({});
    if (newValue == 0) {
      loadPendingDataList();
      // setData([]);
      // setCheckLengthForData(0);
      // setGetStatus(1);
    } else {
      loadDataListForTabChange("Complete", "");
    }
  };

  const loadDataList = async (status) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = fromdate ? fromdate : 0;
    var param2 = selectedReq.value ? selectedReq.value : 0;
    var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value ? selectedSeason.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param6 = globalValue.userid;

    var vGetMethodName;

    if (status == "Pending") {
      vGetMethodName = "SampleMultiDeliveryList";
    } else if (status == "Complete") {
      vGetMethodName = "SampleMultiDeliveryCompleteList";
    }

    console.log(data);

    await instance
      .post(
        "MaterialsRequisition/" +
          vGetMethodName +
          "/?param1=" +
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
        debugger;
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const loadPendingDataList = async () => {
    setData([]);
    setCheckLengthForData(0);
    setGetStatus(1);

    var param1 = pendingFromdate ? pendingFromdate : 0;
    var param2 = pendingSelectedReq.value ? pendingSelectedReq.value : 0;
    var param3 = pendingSelectedBuyer.value ? pendingSelectedBuyer.value : 0;
    var param4 = pendingSelectedSeason.value ? pendingSelectedSeason.value : 0;
    var param5 = pendingSelectedStyle.value ? pendingSelectedStyle.value : 0;
    var param6 = globalValue.userid;

    var vGetMethodName = "SampleMultiDeliveryPendingList";

    await instance
      .post(
        "MaterialsRequisition/" +
          vGetMethodName +
          "/?param1=" +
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
          param6
      )
      .then((res) => {
        var data = JSON.parse(res.data.res);
        if (data) {
          setData(data);
          setCheckLengthForData(data ? data.length : 0);
        } else {
          toast.error("No Data found!");
        }
      })
      .catch((err) => {
        toast.error("No Data found!");
        setData([]);
      });
    setGetStatus(0);
  };

  const loadDataListForTabChange = async (status, findStatus) => {
    setData([]);
    setCheckLengthForData(0);
    setGetStatus(1);
    setPage(1);

    var data = {
      skip: 1,
      take: countPerPage,
    };

    var param1 = fromdate ? fromdate : 0;
    var param2 = selectedReq.value ? selectedReq.value : 0;
    var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value ? selectedSeason.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param6 = globalValue.userid;

    if (findStatus == "Reset") {
      param1 = "0";
      param2 = "0";
      param3 = "0";
      param4 = "0";
      param5 = "0";
      param6 = "0";
    } else {
      var param1 = fromdate ? fromdate : 0;
      var param2 = selectedReq.value ? selectedReq.value : 0;
      var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
      var param4 = selectedSeason.value ? selectedSeason.value : 0;
      var param5 = selectedStyle.value ? selectedStyle.value : 0;
      var param6 = globalValue.userid;
    }

    var vGetMethodName;

    if (status == "Pending") {
      vGetMethodName = "SampleMultiDeliveryList";
      setValue(0);
    } else if (status == "Complete") {
      vGetMethodName = "SampleMultiDeliveryCompleteList";
      setValue(1);
    }

    await instance
      .post(
        "MaterialsRequisition/" +
          vGetMethodName +
          "/?param1=" +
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
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
        setGetStatus(0);
      })
      .catch((err) => {
        setData([]);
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

  const addToList = () => {
    //var arr = [];
    var isExist = false;
    selectedRowsSingleSubmit.map((val) => {
      if (
        selectedRows.some(
          (row) =>
            row.deliveryno === val.deliveryno &&
            row.requisitionid === val.requisitionid
        )
      ) {
        //arr.push(val);
        isExist = true;
      }
    });
    if (isExist) {
      toast.error("Value Already Exist in Selected List !");
      return;
    }
    setSelectedRows([...selectedRows, ...selectedRowsSingleSubmit]);
    var newData = data.filter((obj) => {
      return !selectedRowsSingleSubmit.some(
        (delObj) =>
          delObj.deliveryno === obj.deliveryno &&
          delObj.requisitionid === obj.requisitionid
      );
    });
    setData(newData);
    setSelectedRowsSingleSubmit([]);
  };

  const handlePendingRowSelected = (selected) => {
    setSelectedRowsSingleSubmit(selected);
  };

  const gatePassReport = (gatepassno, from, gatepasstype) => {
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

  const columnsPending = [
    {
      title: "Req. No",
      field: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      title: "deli. no",
      field: "deliveryno",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      title: "Com.",
      field: "company",
      sortable: true,
      // wrap: true,
      grow: 1,
    },
    { title: "Buyer", field: "buyer", sortable: true, wrap: true, grow: 3 },
    { title: "Season", field: "season", sortable: true, wrap: true, grow: 3 },
    { title: "Style", field: "style", sortable: true, wrap: true, grow: 3 },
    {
      title: "Sample Type",
      field: "sampletyp",
      // sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      title: "Style Status",
      field: "stylestatus",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    {
      title: "Article",
      field: "article",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      title: "Buyer Delivery Date",
      field: "buyerdate",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      title: "Assumes SMV",
      field: "assumedsmv",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      title: "Tot Qty",
      field: "qty",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      title: "Action",
      // width: "150px",
      wrap: true,
      center: "left",
      grow: 3,
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {/* <button
              className={`btn ${
                parseInt(row.workFlowId) === 17 ? "btn-info" : "btn-warning"
              }`}
              onClick={() => handleDelivery(row)}
              // onClick={() => handleFinalQc(row)}
              type="button"
              style={{ borderRadius: "4px" }}
            >
              Delivery
            </button> */}
            <button
              className="btn btn-outline-primary btn-md"
              onClick={() => handleEdit(row)}
              type="button"
              // data-toggle="tooltip"
              // data-placement="top"
              // title="Report"
              style={{ borderRadius: "4px" }}
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
    },
  ];

  const columnsComplete = [
    {
      name: "Action",
      // width: "150px",
      wrap: false,
      center: "left",
      grow: 6,
      selector: (row) => (
        <ul className="list-inline ">
          <li className="list-inline-item" style={{ marginLeft: "-7px" }}>
            <button
              style={{
                fontSize: "8px",
                fontWeight: "bold",
                borderRadius: "4px",
              }}
              className="btn btn-outline-primary btn-md"
              onClick={() => handleDeliveryEdit(row)}
            >
              <i className="fa fa-location-arrow" aria-hidden="true"></i>
              delivery
            </button>
            <button
              style={{
                fontSize: "9px",
                fontWeight: "bold",
                borderRadius: "4px",
              }}
              className="btn btn-outline-primary btn-md"
              onClick={() =>
                gatePassReport(
                  row.gatepass,
                  "SampleRequisition",
                  "Sample Delivery"
                )
              }
            >
              Gate Pass
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "gate pass",
      selector: "gatepass",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Req. No",
      //selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 4,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.requisitionno} InitialShowDigit="15" />
      ),
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 2 },
    {
      name: "Season",
      // selector: "season",
      sortable: true,
      wrap: true,
      grow: 3,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.season} InitialShowDigit="15" />
      ),
    },
    {
      name: "Style",
      // selector: "style",
      sortable: true,
      wrap: true,
      grow: 3,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.style} InitialShowDigit="15" />
      ),
    },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 4,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.article} InitialShowDigit="15" />
      ),
    },
    {
      name: "Deli. Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "create Date",
      selector: "deliveryreqdate",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "create by",
      selector: "createby",
      sortable: true,
      wrap: true,
      grow: 2,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.createby} InitialShowDigit="5" />
      ),
    },
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    //loadDataListForTabChange("Pending", "Reset");
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="form-row" style={{ backgroundColor: "#EEF7FF" }}>
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              // indicatorColor="string"
              textColor="primary"
              variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab
                style={{
                  backgroundColor: "#E1F0DA",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="Pending List"
                {...a11yProps(0)}
              />
              <Tab
                style={{
                  backgroundColor: "#F7EEDD",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="Complete List"
                {...a11yProps(1)}
              />{" "}
            </Tabs>
          </AppBar>

          <TabPanel
            value={value}
            index={0}
            dir={theme.direction}
            overflowY="hidden"
            style={{ width: "100%" }}
          >
            <>
              <div className="card">
                <div>
                  <div
                    className="card-body"
                    style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                  >
                    <div className="form-row pt-2">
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
                              name="pendingfromdate"
                              id="pendingfromdate"
                              defaultValue={pendingFromdate}
                              // value={fromdate}
                              onChange={(e) => {
                                setPendingFromDate(e.target.value);
                                loadReqOptions(e.target.value);
                                setPendingSelectedReq({
                                  label: "",
                                  value: 0,
                                });
                                setPendingSelectedBuyer({
                                  label: "",
                                  value: 0,
                                });
                                setPendingSelectedSeason({
                                  label: "",
                                  value: 0,
                                });
                                setPendingSelectedStyle({
                                  label: "",
                                  value: 0,
                                });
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
                                    setPendingSelectedReq({
                                      label: e.label,
                                      value: e.value,
                                    });
                                    setPendingSelectedBuyer({
                                      label: "",
                                      value: 0,
                                    });
                                    setPendingSelectedSeason({
                                      label: "",
                                      value: 0,
                                    });
                                    setPendingSelectedStyle({
                                      label: "",
                                      value: 0,
                                    });
                                  }}
                                  value={{
                                    value: pendingSelectedReq.value,
                                    label: pendingSelectedReq.label,
                                  }}
                                />
                              )}
                              name="Pendingreqno"
                              control={control}
                              ref={register({ required: true })}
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
                                  options={pendingBuyerOption}
                                  onChange={(e) => {
                                    handleChangePendingBuyer(e.value);
                                    setPendingSelectedBuyer({
                                      label: e.label,
                                      value: e.value,
                                    });
                                  }}
                                  value={{
                                    value: pendingSelectedBuyer.value,
                                    label: pendingSelectedBuyer.label,
                                  }}
                                />
                              )}
                              name="Pendingbuyerid"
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
                            <label className="col-md-4  control-label">
                              Season:
                            </label>
                            <div className="col-md-8">
                              <Controller
                                control={control}
                                name="Pendingseasonid"
                                render={() => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    options={pendingSeasonOption}
                                    onChange={(e) => {
                                      setPendingSelectedSeason({
                                        label: e.label,
                                        value: e.value,
                                      });
                                      handleChangePendingSeason(e.value);
                                    }}
                                    value={{
                                      value: pendingSelectedSeason.value,
                                      label: pendingSelectedSeason.label,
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
                            <label className="col-md-4  control-label">
                              Style :
                            </label>
                            <div className="col-md-8">
                              <Controller
                                control={control}
                                name="Pendingstyle"
                                render={() => (
                                  <Select
                                    styles={{
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    options={pendingStyleOption}
                                    onChange={(e) => {
                                      setPendingSelectedStyle({
                                        label: e.label,
                                        value: e.value,
                                      });
                                    }}
                                    value={{
                                      value: pendingSelectedStyle.value,
                                      label: pendingSelectedStyle.label,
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
                        <button
                          style={{ borderRadius: "5px" }}
                          type="button"
                          className="btn btn-info ml-3"
                          onClick={() => {
                            loadPendingDataList();
                          }}
                          data-toggle="tooltip"
                          data-placement="Find"
                          title="Find"
                        >
                          <i className="fa fa-search"> </i>
                        </button>
                        <button
                          style={{ borderRadius: "5px" }}
                          type="button"
                          className="btn btn-danger ml-3"
                          onClick={resetForm}
                          data-toggle="tooltip"
                          data-placement="Reset"
                          title="Reset"
                        >
                          <i className="fa fa-repeat"> </i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {data ? (
                <PendingList
                  key={1}
                  checkLengthForData={checkLengthForData}
                  data={data}
                  setPage={setPage}
                  page={page}
                  getStatus={getStatus}
                  columnsPending={columnsPending}
                  handleDelivery={handleDelivery}
                  handlePendingRowSelected={handlePendingRowSelected}
                  addToList={addToList}
                  selectedRows={selectedRows}
                ></PendingList>
              ) : (
                <LoaderBar />
              )}
            </>
          </TabPanel>
          <TabPanel
            value={value}
            index={1}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            <>
              <div className="card">
                <div>
                  <div
                    className="card-body"
                    style={{ backgroundColor: "#EEDC82", paddingTop: "5px" }}
                  >
                    <div className="form-row pt-2">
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
                                    setSelectedReq({
                                      label: e.label,
                                      value: e.value,
                                    });
                                    setSelectedBuyer({ label: "", value: 0 });
                                    setSelectedSeason({
                                      label: "",
                                      value: 0,
                                    });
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
                            <label className="col-md-4  control-label">
                              Season:
                            </label>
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
                            <label className="col-md-4  control-label">
                              Style :
                            </label>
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
                        <button
                          style={{ borderRadius: "5px" }}
                          type="button"
                          className="btn btn-info ml-3"
                          onClick={() => {
                            loadDataListForTabChange("Complete", "");
                          }}
                          data-toggle="tooltip"
                          data-placement="Find"
                          title="Find"
                        >
                          <i className="fa fa-search"> </i>
                        </button>
                        <button
                          style={{ borderRadius: "5px" }}
                          type="button"
                          className="btn btn-danger ml-3"
                          onClick={resetForm}
                          data-toggle="tooltip"
                          data-placement="Reset"
                          title="Reset"
                        >
                          <i className="fa fa-repeat"> </i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {data.items ? (
                <CompleteList
                  key={2}
                  checkLengthForData={checkLengthForData}
                  data={data}
                  setPage={setPage}
                  page={page}
                  columnsComplete={columnsComplete}
                  handleDelivery={handleDelivery}
                  handleDeliveryEdit={handleDeliveryEdit}
                  //handleRowSelected={handleRowSelected}
                  selectedRows={selectedRows}
                  countPerPage={countPerPage}
                ></CompleteList>
              ) : (
                <LoaderBar />
              )}
            </>
          </TabPanel>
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
            &nbsp;&nbsp;&nbsp;&nbsp; <b>SEND TO</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          <div>
            <Grid container spacing={1}>
              <div className="form-row">
                <div className="row col-md-6">
                  <div className="form-group col-md-12">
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
                              id={"combo-box-demo"}
                              // disabled={
                              //   parseInt(editdata?.serial) > 0 ? true : false
                              // }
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
                  <div className="form-group col-md-12">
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
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                  width: 400,
                                }),
                              }}
                              options={userList ? userList : []}
                              onInputChange={(val) => {
                                if (typeof val === "string") {
                                  loadUserOptions(val);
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
                          type="text"
                          style={inputStyle}
                          name="mobileno"
                          id="mobileno"
                          defaultValue={mobileNo}
                          onChange={(e) => {
                            setMobileNo(e.target.value);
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
              <div className="form-row w-100">
                <div className="row w-100">
                  <div className="col-lg-2 text-right">
                    <label className="control-label">Requisitions:</label>
                  </div>
                  <div className="col-lg-10">
                    <textarea
                      readOnly
                      rows="4"
                      style={{
                        width: "96%",
                        borderRadius: "4px",
                        color: "black",
                      }}
                      value={reqList}
                      // onChange={(e) => {
                      //   setRemarks(e.target.value);
                      // }}
                    ></textarea>
                  </div>
                </div>
              </div>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseSendTo()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          {parseInt(isCheck) == 0 && (
            <Button
              Button
              variant="success"
              onClick={() => handleSendTo()}
              style={{ borderRadius: "4px" }}
            >
              Send
            </Button>
          )}
        </Modal.Footer>
      </Modal>
      {/* ------------End Delivery Modal------------------------------------ */}
    </>
  );
}
export default MultiDeliveryGrid;
