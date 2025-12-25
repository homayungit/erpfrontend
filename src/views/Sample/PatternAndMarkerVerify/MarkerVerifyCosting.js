import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory, useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import Select from "react-select";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { Controller, useForm } from "react-hook-form";
import { clone } from "../../../CommonFunction";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import PatternView from "./CostingComponents/CostingPatternView.jsx";
import TextBox from "../PatternCheck/components/TextBox";
import CheckBox from "../PatternCheck/components/CheckBox";
import DateTime from "../PatternCheck/components/DateTime";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Comments from "../PatternCheck/components/Comments";
import ImageBaseURL from "src/axios/ImageUrl";
//require("./MarkerStyle.css");
require("./styles.css");

function MarkerVerifyCosting() {
  const [value, setValue] = React.useState(0);
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const theme = useTheme();
  const { Id, RequisitionNo } = useParams();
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
  };
  const workFlow = {
    name: `Pattern & Marker Verify`,
    id: 7,
  };
  const checkList = {
    name: `Pattern & Marker Verify`,
    id: 2,
  };
  const tableStyle = {
    fontSize: "14px",
  };
  const inputStyle2 = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
    fontSize: "13px",
  };
  const listClasses = "list-inline-item p-2 text-white rounded";
  const [sizeData, setSizeData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [markerData, setMarkerData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [ratioData, setRatioData] = useState([]);
  const [passFail, setPassFail] = useState(null);
  const [pictures, setPictures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sizeGroupList, setSizeGroupList] = useState([]);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedSizeGroup, setselectedSizeGroup] = useState({
    label: "",
    value: 0,
  });
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });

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
    //debugger;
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
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleDownload = async (fileName) => {
    try {
      const response = await fetch(
        `${
          process.env.REACT_APP_BACKEND_API
        }MerchantConsumption/DownloadFileS/${encodeURIComponent(fileName)}`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();

      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading file ${fileName}:`, error);
    }
  };

  const FindMarkerMakeRatio = async (colorid, sizegroup) => {
    setSizeData([]);
    setPictures([]);
    setRatioData([]);
    if (Id && colorid && sizegroup) {
      instance
        .post(
          `MerchantConsumption/get_costing_group_ratio/${Id}/${colorid}/${sizegroup}`
        )
        .then((response) => {
          var rslt = JSON.parse(response.data.res);
          setRatioData(rslt);
        });

      instance
        .post(
          `MerchantConsumption/get_costing_cons_marker_make_ratio/${Id}/${colorid}/${sizegroup}`
        )
        .then((response) => {
          var rslt = JSON.parse(response.data.res);
          setSizeData(rslt);
          const unique = rslt
            .filter(
              (elem, index) =>
                rslt.findIndex((obj) => obj.itemname == elem.itemname) == index
            )
            .sort((a, b) => a.itemid - b.itemid);
          setUniqueData([...unique]);

          setIsSubmitDisabled(false);
          if (rslt.length > 0) {
            rslt.forEach((elecment) => {
              if (elecment.url) {
                instance
                  .post(
                    `MerchantConsumption/DownloadCostingConsumptionDocumentsFromFtpServer/${encodeURIComponent(
                      Id
                    )}/${encodeURIComponent(elecment.url)}`
                  )
                  .then((response) => {
                    // resetForm();
                    //console.log(response);
                  });
              }
            });
          } else {
            toast.error("No Data Found");
          }
        });
    } else {
      toast.error("Please Select a Color and Size Group");
    }
  };

  const postAllData = () => {
    if (data.length > 0) {
      var masterData = [];

      data.map((checklist) => {
        checklist.groupsoptions.map((groups, grpIdx) => {
          groups.options.map((option, optnIdx) => {
            var newData = {};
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
              masterData.push(Object.assign(newData));
            }
          });
        });
      });

      if (masterData) {
        instance
          .post(
            "MerchantConsumption/AddUpdateCostingVerify",
            JSON.stringify(masterData)
          )
          .then((res) => {
            var response = res.data.res;

            if (parseInt(response) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                setData([]);
                //getPatternDataByID(Id);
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
    //GetUserDeletepermission();
    if (value === 1) {
      loadGarmentsColor(Id);
      loadSizeGroup(Id);
    }
  }, [value]);

  useEffect(() => {
    GetAllCheckList();
    //getPatternDataByID(Id);
  }, []);

  const loadGarmentsColor = (reqid) => {
    instance
      .post(`MerchantConsumption/Get_gmt_color_by_req/${reqid}`)
      .then((res) => {
        var color = res.data.res;
        setGmtColorOption(color);
      });
  };
  const loadSizeGroup = (reqid) => {
    instance
      .post(`MerchantConsumption/Get_size_group_by_req/${reqid}`)
      .then((res) => {
        var sizeGroup = res.data.res;
        setSizeGroupList(sizeGroup);
      });
  };

  const getPatternDataByID = async (Id) => {
    // debugger;
    return instance
      .post(
        `sample/get_pattern_by_id/${encodeURIComponent(
          parseInt(Id)
        )}/${encodeURIComponent(2)}`
      )
      .then((res) => {
        //debugger;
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
    setLoading(true);
    return instance
      .post(
        `MerchantConsumption/get_all_fm_checklist/${encodeURIComponent(
          parseInt(Id)
        )}/${encodeURIComponent(2)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        //console.log(res.data.res);

        if (result) {
          result.forEach((master) => {
            // debugger;
            master.userid = globalValue.userid;
            master.adloginid = globalValue.adloginid;
            master.groupsoptions.forEach((details) => {
              details.options = JSON.parse(details.options);
            });
          });
          setData(clone(result));
          setPassFail(result[0]?.passfail);
        } else {
          toast.error("No Checklist Found...!");
        }
        setLoading(false);
      });
  };

  const GetUserDeletepermission = async () => {
    // debugger;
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

  const customDropdownStyles = {
    control: (provided) => ({
      ...provided,
      paddingTop: "0px",
      minHeight: "38px",
      maxHeight: "38px",
      fontSize: "10px",
      padding: "0px",
      lineHeight: "12px",
    }),
    indicatorsContainer: (provided) => ({
      ...provided,
      height: "15px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      height: "18px",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      height: "5px",
    }),
    menu: (provided) => ({
      ...provided,
      fontSize: "12px",
      overflowY: "auto",
      zIndex: 9999,
    }),
  };
  var Columns = [
    {
      title: "SF/ST Code",
      width: "200px",
      paddingLeft: "5px",
      centre: true,
      field: "stcode",
    },
    {
      title: "Description",
      width: "200px",
      paddingLeft: "5px",
      centre: true,
      field: "component_description",
      cellStyle: {
        minWidth: 300,
        maxWidth: 300,
        padding: "5px",
      },
    },
    {
      title: "PDM Code",
      width: "200px",
      paddingLeft: "5px",
      centre: true,
      field: "pdm_sundrisecode",
    },
    {
      title: "Color Code",
      width: "200px",
      paddingLeft: "5px",
      centre: true,
      field: "color_pantoncode",
    },
    {
      title: "Colorname",
      width: "200px",
      paddingLeft: "5px",
      centre: true,
      field: "colorname",
    },

    {
      title: "Placement",
      width: "200px",
      paddingLeft: "5px",
      centre: true,
      field: "placement",
    },

    {
      title: "file/ photo",
      field: "url",
      width: "250px",
      paddingLeft: "5px",
      centre: true,
      headerStyle: {
        minWidth: 300,
        maxWidth: 300,
        textAlign: "center",
        backgroundColor: "#808000",
        padding: "5px",
      },
      cellStyle: {
        minWidth: 300,
        maxWidth: 300,
        textAlign: "center",
        padding: "5px",
      },

      render: (rowData) => {
        return (
          <div className="form-group col-md-12 d-flex justify-content-center align-items-center">
            <div className="row">
              {rowData.url ? (
                <div className="form-group col-md-4">
                  <img
                    onClick={() => handleDownload(rowData.url)}
                    src={
                      rowData.docId
                        ? ImageBaseURL + "SampleImages/" + rowData.url
                        : rowData.url
                    }
                    alt={rowData.docId ? rowData.url : rowData.docName}
                    width="100"
                    height="90"
                    style={{
                      border: "2px solid black",
                      borderRadius: "4px",
                    }}
                  />
                </div>
              ) : (
                "No file added"
              )}
            </div>
          </div>
        );
      },
    },
    {
      title: "Marker Name",
      field: "markername",
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div>
            <input
              style={inputStyle2}
              name="markername"
              // type="number"
              disabled={true}
              defaultValue={rowData.markername ? rowData.markername : ""}
              // readOnly
            />
          </div>
        );
      },
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Marker length",
      field: "markerlength",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="markerlength"
              type="number"
              disabled={true}
              defaultValue={rowData.markerlength ? rowData.markerlength : ""}
              // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "Marker UOM",
      field: "markeruom",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <Controller
              control={control}
              name="markeruom"
              render={() => (
                <Select
                  styles={customDropdownStyles}
                  isDisabled={true}
                  defaultValue={{
                    value: rowData.markeruomid,
                    label: rowData.markeruom,
                  }}
                />
              )}
              ref={register}
            />
          </div>
        );
      },
    },

    {
      title: "marker efficiency %",
      field: "efficiency",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="efficiency"
              type="number"
              defaultValue={rowData.efficiency ? rowData.efficiency : ""}
              disabled={true}
              // readOnly
            />
          </div>
        );
      },
    },

    {
      title: "no. of parts",
      field: "noofparts",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="noofparts"
              type="number"
              defaultValue={rowData.noofparts ? rowData.noofparts : ""}
              disabled={true}
              // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "consumption / pcs",
      field: "consumptionpcs",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="consumptionpsc"
              type="number"
              defaultValue={
                rowData.consumptionpcs ? rowData.consumptionpcs : ""
              }
              disabled={true}
              // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "consumption / dzn",
      field: "consumptiondzn",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="consumptiondzn"
              type="number"
              defaultValue={
                rowData.consumptiondzn ? rowData.consumptiondzn : ""
              }
              disabled={true}
              // readOnly
            />
          </div>
        );
      },
    },

    {
      title: "Fabric Constr.",
      field: "fabricconstruction",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Composition",
      field: "composition",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Fabric Width",
      field: "fabricwidth",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Cutable Width",
      field: "cutablewidth",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Shrinkage Steam",
      field: "shrinkagesteam",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Shrinkage Wash",
      field: "shrinkagewashwarp",
      width: "200px",
      paddingLeft: "5px",
    },
  ];

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="secondary"
            textColor="primary"
            aria-label="full width tabs example"
          >
            <Tab
              style={{ fontSize: "16px" }}
              label="Marker Checklist"
              {...a11yProps(0)}
              // onClick={getGridList}
            />
            <Tab
              style={{ fontSize: "16px" }}
              label="Marker View"
              {...a11yProps(1)}
            />
          </Tabs>
        </AppBar>

        {loading ? (
          <LoaderBar />
        ) : (
          <TabPanel
            overflowY="hidden"
            value={value}
            index={0}
            dir={theme.direction}
          >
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
                    </tr>
                  </thead>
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
                                  //debugger;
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
                                                    elm.options.map(
                                                      (el, idx3) => {
                                                        return (
                                                          <ul className="list-inline m-0 float-right pt-3 d-flex align-items-center">
                                                            <li className="list-inline-item pr-1 pl-2">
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
                                                            <li className="list-inline-item pl-1">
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
                                                                    data={data}
                                                                    idx={idx}
                                                                    idx2={idx2}
                                                                    idx3={idx3}
                                                                  />
                                                                ) : el.optiontype ===
                                                                  "CheckBox" ? (
                                                                  <CheckBox
                                                                    key={idx}
                                                                    setData={
                                                                      setData
                                                                    }
                                                                    data={data}
                                                                    idx={idx}
                                                                    idx2={idx2}
                                                                    idx3={idx3}
                                                                  />
                                                                ) : (
                                                                  <DateTime
                                                                    key={idx}
                                                                    setData={
                                                                      setData
                                                                    }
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
                                                      }
                                                    )}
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
                                                        {elm.options.length >
                                                          0 &&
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
                                                                          key={
                                                                            idx
                                                                          }
                                                                          setData={
                                                                            setData
                                                                          }
                                                                          data={
                                                                            data
                                                                          }
                                                                          idx={
                                                                            idx
                                                                          }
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
                                                                          key={
                                                                            idx
                                                                          }
                                                                          setData={
                                                                            setData
                                                                          }
                                                                          data={
                                                                            data
                                                                          }
                                                                          idx={
                                                                            idx
                                                                          }
                                                                          idx2={
                                                                            idx2
                                                                          }
                                                                          idx3={
                                                                            idx3
                                                                          }
                                                                        />
                                                                      ) : (
                                                                        <DateTime
                                                                          key={
                                                                            idx
                                                                          }
                                                                          setData={
                                                                            setData
                                                                          }
                                                                          data={
                                                                            data
                                                                          }
                                                                          idx={
                                                                            idx
                                                                          }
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
                    <h2>No Checklist Found For Marker Verify!</h2>
                  )}
                </table>
              </div>

              <div className="col-md-12  ">
                <ul className="list-inline m-0 float-right">
                  <li className="list-inline-item mr-5">
                    <div className="d-flex align-items-center">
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
                          onChange={(e) => {
                            handelChangeIsFinalCheckBox(e);
                          }}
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
                          onChange={(e) => {
                            handelChangeIsFinalCheckBox(e);
                          }}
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
          </TabPanel>
        )}
        <TabPanel
          overflowY="hidden"
          value={value}
          index={1}
          dir={theme.direction}
        >
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
          >
            <PatternView Id={Id} />
            <br></br>

            <div className="form-row col-md-12  pt-4">
              <div className="row col-md-3">
                <div className="col-md-4 text-right">
                  <label className="control-label required">GMT Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={gmtColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            setSelectedGmtColor({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>

              <div className="row col-md-3">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Size Group:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={sizeGroupList}
                        onChange={(e) => {
                          setIsSubmitDisabled(true);
                          setselectedSizeGroup({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        defaultValue={{
                          value: selectedSizeGroup.value,
                          label: selectedSizeGroup.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-left">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      FindMarkerMakeRatio(
                        selectedGmtColor.value,
                        selectedSizeGroup.value
                      );
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                </div>
              </div>
            </div>
            <div style={{ height: "10px" }} />
            {ratioData.length > 0 && (
              <div className="card  col-md-12">
                <table className="table table-bordered border">
                  <thead className="thead  table-primary">
                    <tr>
                      <th
                        scope="col"
                        className="text-center align-items-center"
                      >
                        Is Base
                      </th>
                      {ratioData?.map((sizeDetails, i) => {
                        return (
                          <th
                            scope="col"
                            className="text-center align-items-center"
                          >
                            <div className="d-flex justify-content-around">
                              <span className="d-flex justify-content-around align-items-center">
                                <input
                                  disabled
                                  className="ml-2"
                                  type="checkbox"
                                  id={`isBaseSize${i}`}
                                  name="isBaseSize"
                                  value="isBaseSize"
                                  checked={
                                    sizeDetails.isBaseSize === 0 ? false : true
                                  }
                                />
                              </span>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <thead className="thead-light">
                    <tr>
                      <th
                        scope="col"
                        className="text-center align-items-center"
                      >
                        Size Group
                      </th>
                      {ratioData?.map((sizeDetails, i) => {
                        return (
                          <th
                            scope="col"
                            className="text-center align-items-center"
                          >
                            <div
                              className="d-flex justify-content-around"
                              style={{ fontWeight: "bold" }}
                            >
                              <div className="col-md-12 pb-0">
                                <Controller
                                  render={({ onChange, value }) => (
                                    <Select
                                      // styles={customDropdownStyles}
                                      //options={sizeGroupList}

                                      defaultValue={{
                                        value: sizeDetails.sizeGroupId,
                                        label: sizeDetails.sizeGroup,
                                      }}
                                      isDisabled="true"
                                    />
                                  )}
                                  name="buyerid"
                                  control={control}
                                  ref={register({ required: true })}
                                />
                              </div>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>

                  <thead className="thead-light">
                    <tr>
                      <th
                        scope="col"
                        className="text-center align-items-center"
                      >
                        Size
                      </th>
                      {ratioData?.map((sizeDetails, i) => {
                        return (
                          <th
                            scope="col"
                            className="text-center align-items-center"
                          >
                            <div
                              className="d-flex justify-content-around"
                              style={{ fontWeight: "bold" }}
                            >
                              <span style={{ fontWeight: "bold" }}>
                                {sizeDetails.SizeName}{" "}
                              </span>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>

                  <tbody className="p-1 m-1">
                    <tr className="p-1 m-1">
                      <th
                        scope="row"
                        className="p-1 m-1 text-center align-items-center"
                      >
                        Ratio
                      </th>
                      {ratioData?.map((sizeDetails, i) => {
                        return (
                          <td scope="col" className="p-1 m-1 text-center">
                            <input
                              disabled={true}
                              className="text-center"
                              autoComplete="off"
                              type="number"
                              style={inputStyle}
                              name="ratio"
                              id={`ratio${i}`}
                              defaultValue={sizeDetails.ratio || ""}
                            />
                          </td>
                        );
                      })}
                    </tr>
                    <tr className="table-info">
                      <th
                        scope="row"
                        className="p-1 m-1 text-center  align-items-center"
                      >
                        Qty
                      </th>
                      {ratioData?.map((sizeDetails, i) => {
                        debugger;
                        return (
                          <td scope="col" className="p-1 m-1 text-center">
                            <input
                              disabled
                              className="text-center"
                              autoComplete="off"
                              type="number"
                              style={inputStyle}
                              name="orderQty"
                              id={`orderQty${i}`}
                              value={sizeDetails.Qty}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            {uniqueData.length > 0
              ? uniqueData.map((element, idx, arr) => {
                  return (
                    <div
                      className="form-group col-md-12"
                      // style={{ borderTop: "1px solid black", paddingTop: "10px" }}
                    >
                      <h4>{element.itemname}</h4>
                      <div>
                        <Grid container spacing={1}>
                          <Grid item xs={12}>
                            <MaterialTable
                              icons={tableIcons}
                              columns={Columns}
                              //data={sizeData} //val.c[0].d
                              data={sizeData.filter(
                                (c) => c.itemname == element.itemname
                              )}
                              options={{
                                filtering: false,
                                selection: false,
                                search: false,
                                toolbar: false,
                                paging: false,

                                headerStyle: {
                                  position: "sticky",
                                  top: "0",
                                  backgroundColor: "#3c8dbc",
                                  color: "#fff",
                                  height: 10,

                                  fontSize: "12px",
                                  textAlign: "center",
                                },
                                cellStyle: {
                                  position: "sticky",
                                  color: "#000000",
                                  height: 15,
                                  textAlign: "center",
                                  fontWeight: "boalder",
                                },
                                rowStyle: {
                                  height: 15,
                                  padding: 2,
                                },

                                width: "600px",
                                maxBodyHeight: "600px",
                                overflowY: "inherit",
                                overflowX: "inherit",
                                actionsColumnIndex: -1,
                                addRowPosition: "first",
                              }}
                            />
                          </Grid>
                        </Grid>
                      </div>
                    </div>
                  );
                })
              : ""}
          </div>
        </TabPanel>

        <br />
      </div>
    </Fragment>
  );
}

export default MarkerVerifyCosting;
