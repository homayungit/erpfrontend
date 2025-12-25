import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory, useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { useForm } from "react-hook-form";
import { clone } from "../../../CommonFunction";
import TextBox from "../PatternCheck/components/TextBox";
import CheckBox from "../PatternCheck/components/CheckBox";
import DateTime from "../PatternCheck/components/DateTime";
import Comments from "../PatternCheck/components/Comments";

function CheckAndVerifyPrintedMarkerAndHardPattern() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { Id, RequisitionNo } = useParams();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const tableStyle = {
    fontSize: "14px",
  };
  const workFlow = {
    name: `Check & Verify Printed Marker & Hard Pattern`,
    id: 9,
  };
  const checkList = {
    name: `Check & Verify Printed Marker & Hard Pattern`,
    id: 3,
  };
  const listClasses = "list-inline-item p-2 text-white rounded";

  const [data, setData] = useState([]);
  const [markerData, setMarkerData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [passFail, setPassFail] = useState(1);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [sampleRequsition, setSampleRequsition] = useState({
    requisitionDate: "",
    SampleType: "",
    ShortName: "",
    RequisitionNo: "",
    buyerId: "",
    buyer: "",
    brand: "",
    Year: "",
    season: "",
    Style: "",
    Article: "",
    smv: "",
    ItemName: "",
    Model: "",
    StyleStatus: "",
    BuyerTentativeDate: "",
    stage: "",
    trimcarddate: "",
    materialdate: "",
    Remarks: "",
    sizeDetails: [],
    printDetails: [],
    washDetails: [],
    embroideryDetails: [],
    pictures: [],
  });
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const backToList = () => {
    history.goBack();
    reset();
  };

  // Handle Checkbox
  const handelChangeIsFinalCheckBox = (e) => {
    debugger;
    if (e.target.id == "flexRadioFail") {
      setPassFail(0);
      document.getElementById("flexRadioPass").checked = false;
    } else if (e.target.id == "flexRadioPass") {
      setPassFail(1);
      document.getElementById("flexRadioFail").checked = false;
    } else {
      setPassFail(null);
    }
  };

  const postAllData = () => {
    debugger;
    if (data.length > 0) {
      var masterData = [];

      data.map((checklist) => {
        checklist.groupsoptions.map((groups, grpIdx) => {
          groups.options.map((option, optnIdx) => {
            var newData = {};
            // debugger;
            if (
              (option.optiontype === "TextBox" && option.text) ||
              (option.optiontype === "TextBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;

              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.datetime = null;
              newData.text = option.text ? option.text : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              // newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "CheckBox" && option.checked) ||
              (option.optiontype === "CheckBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.datetime = null;
              newData.text = null;
              newData.check = option.checked;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              // newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "DateTime" && option.datetime) ||
              (option.optiontype === "DateTime" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.text = null;
              newData.datetime = option.datetime
                ? option.datetime.substring(0, 10)
                : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              //  newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }
          });
        });
      });

      debugger;
      if (masterData.length > 0) {
        instance
          .post(
            "sample/AddUpdatePrintedMarkerAndHardPatternVerify",
            JSON.stringify(masterData)
          )
          .then((res) => {
            var response = res.data.res;

            if (parseInt(response) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                setData([]);
                getPatternDataByID(Id);
                GetAllCheckList();

              }, 2200);
            } else {
              toast.error(`Data not saved!!!`);
              setIsSubmitDisabled(false);
            }
          });
      } else {
        toast.error("Please enter required data first!");
        setIsSubmitDisabled(false);
      }
    } else {
      toast.error("No data found!");
      setIsSubmitDisabled(false);
    }
  };

  useEffect(() => {
    // getCheckList();
    GetUserDeletepermission();
  }, [page]);

  useEffect(() => {
    GetAllCheckList();
    getPatternDataByID(Id);
  }, []);

  const getPatternDataByID = async (Id) => {
    // debugger;
    return instance
      .post(`sample/get_pattern_by_id/${encodeURIComponent(parseInt(Id))}/${encodeURIComponent(2)}`)
      .then((res) => {
        debugger;
        setIsSubmitDisabled(false);
        var result = JSON.parse(res.data.res);

        setSampleRequsition({
          requisitionDate: result[0].requisitionDate,
          SampleType: result[0].SampleType,
          ShortName: result[0].ShortName,
          RequisitionNo: result[0].RequisitionNo,
          buyerId: result[0].buyerid,
          buyer: result[0].buyer,
          brand: result[0].brand,
          Year: result[0].Year,
          season: result[0].season,
          Style: result[0].Style,
          Article: result[0].Article,
          smv: result[0].smv,
          ItemName: result[0].ItemName,
          Model: result[0].Model,
          StyleStatus: result[0].StyleStatus,
          BuyerTentativeDate: result[0].BuyerTentativeDate,
          stage: result[0].stage,
          trimcarddate: result[0].trimcarddate,
          materialdate: result[0].materialdate,
          Remarks: result[0].Remarks,
          sizeDetails: result[0].sizeDetails,
          printDetails: result[0].printDetails,
          washDetails: result[0].washDetails,
          embroideryDetails: result[0].embroideryDetails,
          pictures: result[0].documentDetails,
        });

        // setMarkerData(result);
      });
  };

  const GetAllCheckList = async () => {
    // debugger;
    return instance
      .post(`sample/get_all_checklist/${encodeURIComponent(parseInt(Id))}/${encodeURIComponent(3)}`)
      .then((res) => {
        debugger;
        try {
          var result = JSON.parse(res.data.res);
          result?.forEach((master) => {
            // debugger;
            master.userid = globalValue.userid;
            master.adloginid = globalValue.adloginid;
            master.groupsoptions.forEach((details) => {
              details.options = JSON.parse(details.options);
            });
          });
          setData(clone(result));
          // setPassFail(result[0]?.passfail);
        } catch (err) {
          console.log(err.message);
          //   toast.error("No Checklist found...!");
        }
      });
  };

  const GetUserDeletepermission = async () => {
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

  const Search = (e) => {
    debugger;
    e.preventDefault();
    var param = $("#search").val() === undefined ? 0 : $("#search").val();

    let newArray = data.filter((el) => {
      return param === ""
        ? el
        : el.checklistname.toUpperCase().includes(param.toUpperCase());
      //   if (param === "") {
      //     return el;
      //   } else {
      //     return el.checklistname.toUpperCase().includes(param.toUpperCase());
      //   }
    });
    setFilteredData(newArray);
  };

  const AddNew = () => {
    history.push("/smp/setup/check-list-create");
  };

  const handleEdit = (row) => {
    const id = row.checklistid;
    history.push({
      pathname: "/smp/setup/check-list-edi/" + id,
    });
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div
          className="form-row"
          style={{
            backgroundColor: "#DADBDD",
            borderRadius: "4px",
            marginBottom: "5px",
            paddingTop: "10px",
          }}
        >
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Requisition Date:</label>
              </div>
              <div className="col-md-8">
                <input
                  readOnly
                  type="datetime-local"
                  style={inputStyle}
                  name="requisitionDate"
                  defaultValue={sampleRequsition.requisitionDate}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label">Sample Type:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="requisitionDate"
                  defaultValue={sampleRequsition.SampleType}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Ass. Company:</label>
              </div>
              <div className="col-md-8">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="requisitionDate"
                  defaultValue={sampleRequsition.ShortName}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Requisition No:</label>
              </div>
              <div className="col-md-8">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="requisitionNo"
                  defaultValue={sampleRequsition.RequisitionNo}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label ">Buyer:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="requisitionDate"
                  defaultValue={sampleRequsition.buyer}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label">Brand:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="requisitionDate"
                  defaultValue={sampleRequsition.brand}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label">Year:</label>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.Year}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label">Season:</label>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.season}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-group col-md-6">
            <div className="form-horizontal">
              <div
                className="row form-group"
                style={{
                  backgroundColor: "#e6ccb3",
                  height: "50px",
                  paddingTop: "5px",
                  marginLeft: "1px",
                }}
              >
                <label className="col-md-2  control-label">Style :</label>

                <div className="col-md-4 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.Style}
                  />
                </div>

                <div className="col-md-1 text-right">
                  <label
                    className="control-label"
                    style={{ fontWeight: "bolder", fontSize: "20px" }}
                  >
                    OR
                  </label>
                </div>

                <div className="col-md-1 text-right">
                  <label className="control-label">Article No:</label>
                </div>
                <div className="col-md-4">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="Article"
                    defaultValue={sampleRequsition.Article}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label ">SMV:</label>
              </div>
              <div className="col-md-8">
                <input
                  type="number"
                  style={inputStyle}
                  name="smv"
                  value={sampleRequsition.smv}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label ">Item Name:</label>
              </div>
              <div className="col-md-8 ">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="requisitionDate"
                  defaultValue={sampleRequsition.ItemName}
                />
              </div>
            </div>
          </div>

          {/* <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Model:</label>
              </div>
              <div className="col-md-8">
                <input
                  type="text"
                  style={inputStyle}
                  name="Model"
                  value={sampleRequsition.Model}
                />
              </div>
            </div>
          </div> */}

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label ">Style Type:</label>
              </div>
              <div className="col-md-8 ">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="requisitionDate"
                  defaultValue={sampleRequsition.StyleStatus}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label ">Buyer Delivery Date:</label>
              </div>
              <div className="col-md-8">
                <input
                  readOnly
                  type="datetime-local"
                  style={inputStyle}
                  name="BuyerTentativeDate"
                  defaultValue={sampleRequsition.BuyerTentativeDate}
                />
              </div>
            </div>
          </div>

          <div hidden className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label ">Stage:</label>
              </div>
              <div className="col-md-8">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="stage"
                  value={sampleRequsition.stage}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label ">Trim Card H/O Date:</label>
              </div>
              <div className="col-md-8">
                <input
                  readOnly
                  type="datetime-local"
                  style={inputStyle}
                  name="trimcarddate"
                  value={sampleRequsition.trimcarddate}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label ">Materials H/O Date:</label>
              </div>
              <div className="col-md-8">
                <input
                  readOnly
                  type="datetime-local"
                  style={inputStyle}
                  name="materialdate"
                  value={sampleRequsition.materialdate}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Remarks:</label>
              </div>
              <div className="col-md-8">
                <textarea
                  readOnly
                  rows="4"
                  type="text"
                  style={inputStyle}
                  name="Remarks"
                  defaultValue={sampleRequsition.Remarks}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* <div className="col-md-10">
            <ul className="list-inline m-0 float-left ">
              <li className={`${listClasses} bg-info`}>
                <label className="font-weight-bold pb-0">Requision No :</label>
                <label className="font-weight-bold pl-2 pb-0">
                  {markerData[0]?.RequisitionNo}
                </label>
              </li>

              <li className={`${listClasses} bg-warning`}>
                <label className="font-weight-bold">Company :</label>
                <label className="font-weight-bold  pl-2">
                  {markerData[0]?.Company}
                </label>
              </li>

              <li className={`${listClasses} bg-primary`}>
                <label className="font-weight-bold">Buyer :</label>
                <label className="font-weight-bold  pl-2">
                  {markerData[0]?.Buyer}
                </label>
              </li>

              <li className={`${listClasses} bg-danger`}>
                <label className="font-weight-bold">Season :</label>
                <label className="font-weight-bold  pl-2">
                  {markerData[0]?.Season}
                </label>
              </li>

              <li className={`${listClasses} bg-success`}>
                <label className="font-weight-bold">Style :</label>
                <label className="font-weight-bold  pl-2">
                  {markerData[0]?.Style}
                </label>
              </li>

              <li className={`${listClasses} bg-info`}>
                <label className="font-weight-bold">Article :</label>
                <label className="font-weight-bold  pl-2">
                  {markerData[0]?.Article}
                </label>
              </li>
            </ul>
          </div> */}
          <div className="col-md-12  ">
            <ul className="list-inline m-0 float-right">
              {/* <li className="list-inline-item">
                <label>Search:</label>
              </li>
              <li className="list-inline-item">
                <input
                  type="text"
                  className="form-control p-4"
                  style={inputStyle}
                  id="search"
                  name="Search"
                  placeholder="Search by checklist name...!!!"
                />
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={Search}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                >
                  <i className="fa fa-search"></i>
                </button>
              </li> */}
              <li
                className={`${listClasses} ${data[0]?.passfail === 1
                  ? "bg-success"
                  : data[0]?.passfail === 0
                    ? "bg-danger"
                    : "bg-warning"
                  } bg-danger`}
              >
                <label className="font-weight-bold">Status :</label>
                <label className="font-weight-bold  pl-2">
                  {data[0]?.passfail === 1
                    ? "Pass"
                    : data[0]?.passfail === 0
                      ? "Fail"
                      : "None"}
                </label>
              </li>
              <li className="list-inline-item ">
                {/* <button
                  type="button"
                  className="btn btn-danger"
                  onClick={(e) => {
                    $("#search").val("");
                    Search(e);
                  }}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"></i>
                </button> */}
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={(e) => {
                    backToList();
                  }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Back"
                >
                  <i className="fa fa-arrow-left"> </i>
                </button>
              </li>
            </ul>
          </div>
          <div className="col-md-2"></div>
        </div>
        <br />
        <>
          <div className="table-responsive">
            <table
              className="table table-striped "
              style={{
                display: "block",
                height: "70vh",
                width: "100%",
                overflowY: "auto",
                overflowX: "auto",
                borderBottom: "2px solid gray",
              }}
            >
              {data.length > 0 ? (
                <thead
                  className="table-primary"
                  style={{
                    position: "sticky",
                    top: 0,
                    color: "black",
                  }}
                >
                  <tr>
                    <th style={tableStyle} scope="col">
                      SL
                    </th>
                    <th className="w-auto" style={tableStyle} scope="col">
                      Checklist Name
                    </th>
                    <th className="w-auto" style={tableStyle} scope="col">
                      Type
                    </th>
                    <th className="w-50" style={tableStyle} scope="col">
                      Groups/NON Group
                    </th>

                    {/* <th className="w-auto" style={tableStyle} scope="col">
                    Comments
                  </th> */}
                  </tr>
                </thead>
              ) : (
                ""
              )}
              {data.length > 0 ? (
                <tbody>
                  {data?.map((elem, idx) => {
                    return (
                      <tr>
                        <th style={tableStyle} scope="row">
                          {idx + 1}
                        </th>
                        <td style={tableStyle}>{elem.checklistname}</td>
                        <td style={{ fontSize: "14px" }}>
                          {elem.checklisttype}
                        </td>
                        <td>
                          {elem.groupsoptions.length > 0 &&
                            elem.groupsoptions.map((elm, idx2) => {
                              debugger;
                              if (
                                elm.groupserial === 0 ||
                                elm.groupname === ""
                              ) {
                                return (
                                  <div>
                                    <div className="table-responsive">
                                      <table className="table table-striped table-light">
                                        <tbody>
                                          <tr>
                                            <td className="d-flex align-items-center">
                                              {elm.options.length > 0 &&
                                                elm.options.map((el, idx3) => {
                                                  return (
                                                    <ul className="list-inline m-0 float-right  d-flex align-items-center">
                                                      <li className="list-inline-item pr-1 pl-2 d-flex align-items-center">
                                                        <label
                                                          style={tableStyle}
                                                        >
                                                          {el.optionname ===
                                                            "Default"
                                                            ? ""
                                                            : el.optionname}
                                                        </label>
                                                      </li>
                                                      <li className="list-inline-item pl-1 d-flex align-items-center">
                                                        <label
                                                          style={tableStyle}
                                                        >
                                                          {el.optiontype ===
                                                            "TextBox" ? (
                                                            <TextBox
                                                              key={idx}
                                                              setData={setData}
                                                              data={data}
                                                              idx={idx}
                                                              idx2={idx2}
                                                              idx3={idx3}
                                                            />
                                                          ) : el.optiontype ===
                                                            "CheckBox" ? (
                                                            <CheckBox
                                                              key={idx}
                                                              setData={setData}
                                                              data={data}
                                                              idx={idx}
                                                              idx2={idx2}
                                                              idx3={idx3}
                                                            />
                                                          ) : (
                                                            <DateTime
                                                              key={idx}
                                                              setData={setData}
                                                              data={data}
                                                              idx={idx}
                                                              idx2={idx2}
                                                              idx3={idx3}
                                                            />
                                                          )}
                                                        </label>
                                                      </li>
                                                    </ul>
                                                  );
                                                })}
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                );
                              } else {
                                return (
                                  <div className="table-responsive">
                                    <table className="table table-striped table-secondary">
                                      <tbody>
                                        <tr>
                                          {/* <th scope="row">{idx2 + 1}</th> */}
                                          <td
                                            style={tableStyle}
                                            className="w-25"
                                          >
                                            {elm.groupname}
                                          </td>
                                          {/* <td>{elm.groupserial}</td> */}
                                          <td className="w-75">
                                            <div className="table-responsive">
                                              <table className="table table-striped table-light">
                                                <tbody>
                                                  <tr className="d-flex align-items-center">
                                                    {elm.options.length > 0 &&
                                                      elm.options.map(
                                                        (el, idx3) => {
                                                          return (
                                                            <ul className="list-inline m-0 float-right pt-3  d-flex align-items-center">
                                                              <li className="list-inline-item  pr-1 pl-2">
                                                                <label
                                                                  style={
                                                                    tableStyle
                                                                  }
                                                                >
                                                                  {el.optionname ===
                                                                    "Default"
                                                                    ? ""
                                                                    : el.optionname}
                                                                </label>
                                                              </li>
                                                              <li className="list-inline-item pl-1 pr-2">
                                                                <label
                                                                  style={
                                                                    tableStyle
                                                                  }
                                                                >
                                                                  {el.optiontype ===
                                                                    "TextBox" ? (
                                                                    <TextBox
                                                                      key={idx}
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={idx}
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  ) : el.optiontype ===
                                                                    "CheckBox" ? (
                                                                    <CheckBox
                                                                      key={idx}
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={idx}
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  ) : (
                                                                    <DateTime
                                                                      key={idx}
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={idx}
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  )}
                                                                </label>
                                                              </li>
                                                            </ul>
                                                          );
                                                        }
                                                      )}
                                                  </tr>
                                                </tbody>
                                              </table>
                                            </div>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                );
                              }
                            })}
                        </td>

                        {/* <td>
                          <Comments
                            key={idx}
                            setData={setData}
                            data={data}
                            idx={idx}
                          />
                        </td> */}
                      </tr>
                    );
                  })}
                </tbody>
              ) : (
                // <LoaderBar />
                <h2>
                  No Checklist Found For Verify Printed Marker & Hard Pattern!
                </h2>
              )}
            </table>
          </div>

          <div className="col-md-12  ">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item mr-5">
                <div className="d-flex align-items-center">
                  {/* <div className="mr-3">
                    <label className="font-weight-bold">Pass? </label>
                  </div>
                  <div>
                    <label className="font-weight-bold mt-1">
                      <input
                        style={{
                          height: "20px",
                          width: "20px",
                          border: "2px solid red",
                          cursor: "pointer",
                          display: "inline-block",
                        }}
                        type="radio"
                        id="isFinal"
                        name="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        onChange={(e) => {
                          debugger;
                          handelChangeIsFinalCheckBox(e);
                        }}
                      />
                    </label>
                  </div>
                  <div className="mr-3">
                    <label className="font-weight-bold">Fail? </label>
                  </div>
                  <div>
                    <label className="font-weight-bold mt-1">
                      <input
                        style={{
                          height: "20px",
                          width: "20px",
                          border: "2px solid red",
                          cursor: "pointer",
                          display: "inline-block",
                        }}
                        type="radio"
                        id="isFinal"
                        name="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        onChange={(e) => {
                          debugger;
                          handelChangeIsFinalCheckBox(e);
                        }}
                      />
                    </label>
                  </div> */}
                  <div className="form-check pr-3  d-flex align-items-center">
                    <input

                      className="form-check-input pr-3"
                      style={{
                        transform: "scale(1.5)",
                        accentColor: "green",
                      }}
                      type="radio"
                      name="flexRadioPass"
                      id="flexRadioPass"
                      // onChange={(e) => {
                      //   handelChangeIsFinalCheckBox(e);
                      // }}
                      checked={passFail === 1 ? true : false}
                    />
                    <label
                      className="form-check-label pl-3"
                      style={{
                        fontSize: "20px",
                      }}
                      for="flexRadioPass"
                    >
                      Pass
                    </label>
                  </div>
                  <div className="form-check d-flex align-items-center">
                    <input

                      className="form-check-input pr-3"
                      style={{
                        transform: "scale(1.5)",
                        accentColor: "red",
                      }}
                      type="radio"
                      name="flexRadioFail"
                      id="flexRadioFail"
                      // onChange={(e) => {
                      //   handelChangeIsFinalCheckBox(e);
                      // }}
                      checked={passFail === 0 ? true : false}
                    />
                    <label
                      className="form-check-label  pl-3 "
                      style={{
                        fontSize: "20px",
                      }}
                      for="flexRadioFail"
                    >
                      Fail
                    </label>
                  </div>
                </div>
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                  data-toggle="tooltip"
                  data-placement="Submit"
                  title="Submit"
                >
                  <i className="fa fa-save pr-2"> </i>
                  Submit
                </button>
              </li>
            </ul>
          </div>
        </>

        <br />
      </div>
    </Fragment>
  );
}

export default CheckAndVerifyPrintedMarkerAndHardPattern;
