import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function CheckListSetupCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const globalValue = useContext(GlobalValue);

  const Option = {
    groupAddOption: "groupAddOption",
    withoutGroupAddOption: "withoutGroupAddOption",
  };

  const history = useHistory();
  const [groupBy, setGroupBy] = useState("");
  const [dataWithoutGroup, setDataWithoutGroup] = useState([]);
  const [dataWithoutGroupOption, setDataWithoutGroupOption] = useState([]);
  const [dataGroupOption, setDataGroupOption] = useState([]);
  const [dataGroup, setDataGroup] = useState([]);
  const [finalData, setFinalData] = useState([]);
  const [checklistTypeOption, setChecklistTypeOption] = useState([]);
  const [selectedchecklistType, setSelectedchecklistType] = useState({
    label: "",
    value: "",
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [optionTypeList, setOptionTypeList] = useState([
    {
      label: "CheckBox",
      value: "CheckBox",
    },
    {
      value: "TextBox",
      label: "TextBox",
    },
    {
      label: "DateTime",
      value: "DateTime",
    },
  ]);
  const [selectedOptionTypeList, setSelectedOptionTypeList] = useState({
    label: "",
    value: "",
  });

  const [optionListShow, setOptionListShow] = useState(false);
  const [optionFrom, setOptionFrom] = useState("");
  const [checklistName, setChecklistName] = useState("");
  const [groupName, setGroupName] = useState("");
  const [optionName, setOptionName] = useState("");

  const [checklistSerial, setChecklistSerial] = useState();
  const [groupSerial, setGroupSerial] = useState();
  const [optionSerial, setOptionSerial] = useState();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [isDefaultCheckBox, setIsDefaultCheckBox] = useState(0);

  const [firstLayer, setFirstLayer] = useState(0);
  const [secondLayer, setSecondLayer] = useState(0);

  useEffect(() => {
    checklistType();
  }, []);

  // ====================================== file upload complete =====================

  // const schema = Yup.object().shape({
  //   teamname: Yup.string().required("Team name is required"),
  //   remarks: Yup.string(),
  // });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const backToList = () => {
    history.goBack();
    reset();
  };

  const checklistType = () => {
    return instance.post(`sample/get_checklist_type`).then((res) => {
      setChecklistTypeOption(res.data.res);
    });
  };

  // Handle Checkbox
  const handelChangeOptionCheckBox = (e) => {
    debugger;
    if (e.target.checked == true) {
      setIsDefaultCheckBox(1);
      if (document.getElementById("optionName").value === "") {
        setOptionName("Default");
      } else {
        setOptionName(document.getElementById("optionName").value);
      }
    } else {
      setIsDefaultCheckBox(0);
      setOptionName("");
    }
  };

  // Option Table Data
  const addToOptionList = () => {
    debugger;
    let errorList = [];
    var tableRowData = {};

    // if (isDefaultCheckBox !== 1) {
    //   if (
    //     optionName === "" ||
    //     optionName === "undefined" ||
    //     optionName === undefined
    //   ) {
    //     errorList.push("Please Enter Option name");
    //   }
    // }

    if (isDefaultCheckBox === 1 && optionName === "") {
      setOptionName("Default");
    }
    if (
      optionName === "" ||
      optionName === "undefined" ||
      optionName === undefined
    ) {
      errorList.push("Please Enter Option name");
    }

    if (
      optionSerial === "" ||
      optionSerial === "undefined" ||
      optionSerial === undefined
    ) {
      errorList.push("Please Enter Option Serial");
    }

    if (
      selectedOptionTypeList.label === "" ||
      selectedOptionTypeList.label === "undefined" ||
      selectedOptionTypeList.label === undefined
    ) {
      errorList.push("Please Select Option Type");
    }
    debugger;
    if (errorList.length > 0) {
      toast.error(errorList[0]);
      // toast.error("Please enter option name, serial and type list first!");
      return;
    }
    tableRowData.optionid = 0;
    tableRowData.optionname = optionName;
    tableRowData.optionserial = optionSerial;
    tableRowData.isdefault = isDefaultCheckBox;
    // tableRowData.optionname =
    //   isDefaultCheckBox === 1
    //     ? "Default"
    //     : optionName === "N/A"
    //     ? "NO"
    //     : optionName;
    // tableRowData.optionserial =
    //   isDefaultCheckBox === 1
    //     ? "Default"
    //     : optionSerial === "N/A"
    //     ? "NO"
    //     : optionSerial;
    tableRowData.optiontype = selectedOptionTypeList.label;

    if (groupBy === "withoutgroup") {
      setDataWithoutGroupOption([...dataWithoutGroupOption, tableRowData]);
    } else if (groupBy === "withgroup") {
      setDataGroupOption([...dataGroupOption, tableRowData]);
    } else {
      toast.error("Please select group first!");
    }

    // console.log(dataGroup);
    setOptionName("");
    setOptionSerial("");
    setSelectedOptionTypeList({ label: "", value: "" });
    setIsDefaultCheckBox(0);
    // const masterData = {};
    // toast.success("Successfully Added");
    // // setOptionFrom("");
  };

  // Group Table Data
  const AddWithOptionList = () => {
    debugger;
    let errorList = [];
    var tableRowData1 = {};

    if (groupBy === "withoutgroup") {
      if (dataWithoutGroupOption.length > 0) {
        tableRowData1.groupid = 0;
        tableRowData1.groupname = "";
        // document.getElementById("withoutGroupName").value;
        tableRowData1.groupserial = 0;
        // document.getElementById("withoutGroupSerial").value;
        tableRowData1.options = dataWithoutGroupOption;

        tableRowData1.L2FK = firstLayer;
        tableRowData1.L2PK = secondLayer;

        tableRowData1.options.length > 0 &&
          tableRowData1.options.forEach((option) => {
            option.L3FK = secondLayer;
          });
        setSecondLayer(secondLayer + 1);
        setDataWithoutGroup([...dataWithoutGroup, tableRowData1]);
        resetOptionTable();
      } else {
        toast.error("Please add options first");
      }
    } else if (groupBy === "withgroup") {
      if (
        groupName === "" ||
        groupName === "undefined" ||
        groupName === undefined
      ) {
        errorList.push("Please Enter Group name");
      }

      if (
        groupSerial === "" ||
        groupSerial === "undefined" ||
        groupSerial === undefined
      ) {
        errorList.push("Please Enter Group Serial");
      }
      debugger;
      if (
        Array.isArray(dataGroupOption) === false
        // typeof dataGroupOption !== "object"
        // dataGroupOption.length === "" ||
        // dataGroupOption.length === "undefined" ||
        // dataGroupOption.length === undefined ||
        // dataGroupOption.length < 1
      ) {
        errorList.push("Please Enter Option Data");
      }
      if (errorList.length > 0 || dataGroupOption.length < 1) {
        // toast.error("Please enter option name, option serial first!");
        toast.error(errorList[0]);
        return;
      }
      tableRowData1.groupid = 0;
      tableRowData1.groupname = groupName;
      tableRowData1.groupserial = groupSerial;
      tableRowData1.options = dataGroupOption ? dataGroupOption : [];

      tableRowData1.L2FK = firstLayer;
      tableRowData1.L2PK = secondLayer;

      tableRowData1.options.length > 0 &&
        tableRowData1.options.forEach((option) => {
          option.L3FK = secondLayer;
        });
      setSecondLayer(secondLayer + 1);

      // console.log("Group Data : ", tableRowData1);
      setDataGroup([...dataGroup, tableRowData1]);
      resetOptionTable();
    } else {
      toast.error("Please select group first!");
    }
  };

  // Final Table Data
  const AddToFinalList = () => {
    debugger;
    let errorList = [];
    var tableRowData2 = {};
    if (
      checklistName === "" ||
      checklistName === "undefined" ||
      checklistName === undefined
    ) {
      errorList.push("Please Enter Checklist Name");
    }

    if (
      selectedchecklistType.label === "" ||
      selectedchecklistType.label === "undefined" ||
      selectedchecklistType.label === undefined
    ) {
      errorList.push("Please Enter Checklist Type");
    }
    if (
      checklistSerial === "" ||
      checklistSerial === "undefined" ||
      checklistSerial === undefined
    ) {
      errorList.push("Please Enter Checklist Serial");
    }

    if (groupBy === "withgroup" && dataGroup.length < 1) {
      errorList.push("Please Enter Group Data First");
    }

    if (groupBy === "withoutgroup" && dataWithoutGroup.length < 1) {
      errorList.push("Please Enter Group/NonGroup First");
    }

    // if (
    //   dataGroup.length < 1
    // ) {
    //   errorList.push("Please Enter Group/NonGroup First");
    // }
    if (errorList.length > 0) {
      // toast.error("Please enter checklist name and serial first!");
      toast.error(errorList[0]);
      return;
    }
    tableRowData2.checklistid = 0;
    tableRowData2.userid = globalValue.userid;
    tableRowData2.adloginid = globalValue.adloginid;
    tableRowData2.checklistname = checklistName;
    tableRowData2.checklisttype = selectedchecklistType.label;
    tableRowData2.checklisttypeid = selectedchecklistType.value;
    tableRowData2.checklistserial = checklistSerial;
    tableRowData2.groupsoptions =
      groupBy === "withgroup"
        ? dataGroup
        : groupBy === "withoutgroup"
        ? dataWithoutGroup
        : [];

    // tableRowData2.checklistid = 0;
    // tableRowData2.userid = globalValue.userid;
    // tableRowData2.adloginid = globalValue.adloginid;
    // tableRowData2.checklistname = "checklistName";
    // tableRowData2.checklisttype = "label";
    // tableRowData2.checklisttypeid = 1;
    // tableRowData2.checklistserial = 1;
    // tableRowData2.groupsoptions = dataGroup ? dataGroup : [];

    tableRowData2.L1PK = firstLayer;
    setFirstLayer(firstLayer + 1);

    setFinalData([...finalData, tableRowData2]);
    resetGroupTable();

    // console.log(finalData ? "Final Array: " + finalData : "");
  };

  // Reset Option Table
  const resetOptionTable = () => {
    if (groupBy === "withoutgroup") {
      // document.getElementById("withoutGroupName").value = "";
      // document.getElementById("withoutGroupSerial").value = "";
      setDataWithoutGroupOption([]);
    } else if (groupBy === "withgroup") {
      setGroupName("");
      setGroupSerial("");
      setDataGroupOption([]);
    } else {
      toast.error("Please select group first!");
    }
  };

  // Reset Group Table
  const resetGroupTable = () => {
    resetOptionTable();
    setChecklistName("");
    setSelectedchecklistType({ label: "", value: "" });
    setChecklistSerial("");
    setDataWithoutGroup([]);
    setDataGroup([]);
  };
  // Reset Final Table
  const resetFinalData = () => {
    resetGroupTable();
    setFinalData([]);
  };

  const resetOptionFields = () => {
    setOptionName("");
    setOptionSerial("");
    setSelectedOptionTypeList({ label: "", value: "" });
  };

  const postAllData = () => {
    // console.log(globalValue);
    // // finalData.map(()=>)
    // var masterData = {};

    // masterData.data = finalData;

    // const master = { ...masterData };

    debugger;
    instance
      .post("sample/AddUpdateSampleCheckList", JSON.stringify(finalData))
      .then((res) => {
        var response = res.data.res;

        if (parseInt(response) > 0) {
          toast.success(`Successfully Saved`);
          setTimeout(function () {
            // resetForm();
            resetFinalData();
          }, 2200);
        } else {
          toast.error(`Data not saved!!!`);
          setIsSubmitDisabled(false);
        }
      });
  };

  // Get Radio Values
  const getRadioValue = (e) => {
    debugger;
    if (document.getElementById("withoutgroup").checked) {
      debugger;
      var groupByValue = document.getElementById("withoutgroup").value;
      setGroupBy(groupByValue);
    } else if (document.getElementById("withgroup").checked) {
      var groupByValue = document.getElementById("withgroup").value;
      setGroupBy(groupByValue);
    }
  };
  // Option Table Columns
  var columnsGroupsOption = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      hidden: true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    // {
    //   title: "L3FK",
    //   field: "L3FK",
    // },
    {
      title: "Is Default",
      field: "isdefault",
      editable: "never",
      render: (rowData) => {
        return (
          <div className="row col-md-4">
            <div className="col-md-4">
              <input
                style={{ height: "20px", width: "20px" }}
                type="checkbox"
                id="isDefault"
                checked={rowData.isdefault === 1 ? "checked" : ""}
                onChange={handelChangeOptionCheckBox}
              />
            </div>
          </div>
        );
      },
    },
    {
      title: "Option Name",
      field: "optionname",

      // editComponent: (props) => {
      //   return (
      //     <input
      //       type="text"
      //       style={inputStyle}
      //       defaultValue={
      //         props.rowData.color ? props.rowData.color : props.color
      //       }
      //       onChange={(e) => props.onChange(e.target.value)}
      //     />
      //   );
      // },
    },
    {
      title: "Option Serial",
      field: "optionserial",

      // editComponent: (props) => {
      //   return (
      //     <input
      //       type="text"
      //       style={inputStyle}
      //       defaultValue={
      //         props.rowData.sizeTable
      //           ? props.rowData.sizeTable
      //           : props.sizeTable
      //       }
      //       onChange={(e) => props.onChange(e.target.value)}
      //     />
      //   );
      // },
    },
    {
      title: "Option Type",
      field: "optiontype",
    },
  ];
  // Group Table Columns
  var columnsGroups = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      hidden: true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },

    // {
    //   title: "L2FK",
    //   field: "L2FK",
    // },
    // {
    //   title: "l2PK",
    //   field: "L2PK",
    // },
    {
      title: "Group Name",
      field: "groupname",

      // editComponent: (props) => {
      //   return (
      //     <input
      //       type="text"
      //       style={inputStyle}
      //       defaultValue={
      //         props.rowData.color ? props.rowData.color : props.color
      //       }
      //       onChange={(e) => props.onChange(e.target.value)}
      //     />
      //   );
      // },
    },
    {
      title: "Group Serial",
      field: "groupserial",
      render: (rowData) =>
        rowData.groupserial == 0 ? "" : rowData.groupserial,
    },
    {
      title: "Option Details",
      field: "groupoption",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columnsGroupsOption}
                data={rowData.options}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    // backgroundColor: "black",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },
  ];

  // Final Table Columns
  var columnsFinalData = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      hidden: true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    // {
    //   title: "L1PK",
    //   field: "L1PK",
    // },
    {
      title: "Checklist Name",
      field: "checklistname",

      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.color ? props.rowData.color : props.color
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Checklist Type",
      field: "checklisttype",

      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.sizeTable
                ? props.rowData.sizeTable
                : props.sizeTable
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Checklist Serial",
      field: "checklistserial",
    },
    {
      title: "Details",
      field: "groupsoptions",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columnsGroups}
                data={rowData.groupsoptions}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    // backgroundColor: "black",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },
  ];

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div className="card-body">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5  control-label required">
                        Checklist Name :
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="checklistname"
                          id="checklistname"
                          //placeholder="Enter Checklist Name.."
                          value={checklistName}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setChecklistName(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right required">
                      <label className="control-label">Checklist Type:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={
                              checklistTypeOption ? checklistTypeOption : []
                            }
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedchecklistType({
                                label: e.label,
                                value: e.value,
                                depoAddress: e.text,
                              });
                            }}
                            value={{
                              value: selectedchecklistType.value,
                              label: selectedchecklistType.label,
                            }}
                          />
                        )}
                        name="depo"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5  control-label required">
                        Checklist Serial :
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="number"
                          style={inputStyle}
                          name="checklistSerial"
                          id="checklistSerial"
                          min="0"
                          step="1"
                          placeholder="Enter Serial Number.."
                          value={
                            parseInt(checklistSerial) === 0
                              ? ""
                              : parseInt(checklistSerial)
                          }
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setChecklistSerial(parseInt(e.target.value));
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3 pl-5">
                  <div className="row">
                    <div className="form-group col-md-6">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="group"
                          value="withoutgroup"
                          id="withoutgroup"
                          onChange={(e) => {
                            debugger;
                            getRadioValue(e);
                            // console.log(e);
                          }}
                          checked={groupBy === "withoutgroup"}
                        />
                        <label className="form-check-label pl-5" for="withoutgroup">
                          Without Group
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="group"
                          value="withgroup"
                          id="withgroup"
                          onChange={(e) => {
                            debugger;
                            getRadioValue(e);
                            // console.log(e);
                          }}
                          checked={groupBy === "withgroup"}
                        />
                        <label className="form-check-label pl-5" for="withgroup">
                          With Group
                        </label>
                      </div>
                    </div>
                    <div className="form-group col-md-6 mb-0">
                      <div className="form-group col-md-12 pt-0 mb-0">
                        <div className="form-group  col-md-12 m-0 p-0">
                          <div className="">
                            <button
                              className="btn btn-info"
                              onClick={backToList}
                              // disabled={isSubmitDisabled}
                            >
                              {" "}
                              <i className="fa fa-arrow-left"> </i> Back
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                {/* Without Group */}
                {groupBy === "withoutgroup" && (
                  <div className="form-group border-dark col-md-12 ">
                    <div className="row">
                      <div className="col-lg-12 text-center ">
                        <label className="control-label font-weight-bold fs-1">
                          {" "}
                          Without Group
                        </label>
                        <hr />
                        <div className="form-row">
                          {groupBy === "withoutgroup" ? (
                            ""
                          ) : (
                            <div className="form-group col-md-12">
                              <div className="form-horizontal">
                                <div className="row  align-items-center form-group">
                                  <label className="col-md-2  control-label required">
                                    Group Name :
                                  </label>
                                  <div className="col-md-8 ">
                                    <input
                                      readOnly
                                      autocomplete="off"
                                      type="text"
                                      style={inputStyle}
                                      name="withoutGroupName"
                                      id="withoutGroupName"
                                      value={"N/A"}
                                      ref={register({ required: true })}
                                      // value={
                                      //   parseInt(groupSerial) === 0
                                      //     ? ""
                                      //     : parseInt(groupSerial)
                                      // }
                                      // ref={register({ required: true })}
                                      // onChange={(e) => {
                                      //   setGroupSerial(parseInt(e.target.value));
                                      // }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                          {groupBy === "withoutgroup" ? (
                            ""
                          ) : (
                            <div className="form-group col-md-12">
                              <div className="form-horizontal">
                                <div className="row align-items-center form-group">
                                  <label className="col-md-2  control-label required">
                                    Group Serial :
                                  </label>
                                  <div className="col-md-8 ">
                                    <input
                                      readOnly
                                      autocomplete="off"
                                      type="number"
                                      style={inputStyle}
                                      name="withoutGroupSerial"
                                      id="withoutGroupSerial"
                                      min="1"
                                      step="1"
                                      placeholder="Enter Serial Number.."
                                      value={0}
                                      ref={register({ required: true })}
                                      // value={
                                      //   parseInt(groupSerial) === 0
                                      //     ? ""
                                      //     : parseInt(groupSerial)
                                      // }
                                      // ref={register({ required: true })}
                                      // onChange={(e) => {
                                      //   setGroupSerial(parseInt(e.target.value));
                                      // }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                          <div className="form-group col-md-12 pt-0">
                            <div className="row  align-items-center">
                              <div className="col-lg-2 text-right  required">
                                <label className="control-label ">
                                  Add Option:
                                </label>
                              </div>
                              {/* <div className="col-lg-8"> */}
                              <div className="col-lg-2 text-center">
                                <button
                                  id="withoutGroupAddOption"
                                  name="withoutGroupAddOption"
                                  className="btn btn-info"
                                  onClick={(e) => {
                                    setOptionFrom(Option.withoutGroupAddOption);
                                    setOptionListShow(true);
                                  }}
                                >
                                  {" "}
                                  <i className="fa fa-plus"></i>
                                </button>
                                <button
                                  id="withoutGroupAddOption"
                                  name="withoutGroupAddOption"
                                  className="btn btn-danger"
                                  onClick={resetOptionTable}
                                >
                                  {" "}
                                  <i className="fa fa-repeat"></i>
                                </button>

                                {/* </div> */}
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-4 pt-0">
                            <div className="p-2 d-flex justify-content-center">
                              <Grid container spacing={1}>
                                <Grid item xs={12}>
                                  <MaterialTable
                                    columns={columnsGroupsOption}
                                    title="Option Details"
                                    icons={tableIcons}
                                    data={dataWithoutGroupOption}
                                    style={{
                                      whiteSpace: "pre",
                                      overflowY: "auto",
                                      textOverflow: "ellipsis",
                                      overflow: "hidden",
                                    }}
                                    localization={{
                                      toolbar: {
                                        exportCSVName: "Export Excel",
                                        exportPDFName: "Export PDF",
                                      },
                                    }}
                                    options={{
                                      exportButton: false,
                                      exportAllData: true,
                                      paging: false,
                                      search: false,
                                      headerStyle: {
                                        padding: "10px",
                                        position: "sticky",
                                        top: "0",
                                        backgroundColor: "#3c8dbc",
                                        fontSize: "11px",
                                        textTransform: "uppercase",
                                      },
                                      rowStyle: {
                                        transition: "all 300000ms ease 0s",
                                        backgroundColor: "white",
                                        color: "black",
                                        opacity: "6.2 !important",
                                      },
                                      // row: {
                                      //   transition: "all 300ms ease 0s",
                                      //  backgroundColor: "white",
                                      //  color: "black",
                                      //  opacity: "6.2 !important",
                                      // },

                                      maxBodyHeight: 400,
                                      actionsColumnIndex: -1,
                                      addRowPosition: "last",
                                    }}
                                    editable={
                                      {
                                        // onRowAdd: (newData) =>
                                        //   new Promise((resolve, reject) => {
                                        //     setTimeout(() => {
                                        //       handleRowAdd(newData, resolve);
                                        //     }, 10);
                                        //   }),
                                      }
                                    }
                                  />
                                </Grid>
                              </Grid>
                            </div>
                          </div>

                          <div className="form-group col-md-2 pt-0">
                            <div className="form-group  col-md-12">
                              <div
                                className=""
                                style={{ marginRight: "1.5em" }}
                              >
                                <button
                                  className="btn btn-secondary"
                                  onClick={AddWithOptionList}
                                  // disabled={isSubmitDisabled}
                                >
                                  {" "}
                                  <i className="fa fa-plus pr-2"></i>
                                  Add With Options
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-6 pt-0">
                            <div className="p-2 d-flex justify-content-center">
                              <Grid container spacing={1}>
                                <Grid item xs={12}>
                                  <MaterialTable
                                    columns={columnsGroups}
                                    title="Group Details"
                                    icons={tableIcons}
                                    data={dataWithoutGroup}
                                    style={{
                                      whiteSpace: "pre",
                                      overflowY: "auto",
                                      textOverflow: "ellipsis",
                                      overflow: "hidden",
                                    }}
                                    localization={{
                                      toolbar: {
                                        exportCSVName: "Export Excel",
                                        exportPDFName: "Export PDF",
                                      },
                                    }}
                                    options={{
                                      exportButton: false,
                                      exportAllData: true,
                                      paging: false,
                                      search: false,
                                      headerStyle: {
                                        padding: "10px",
                                        position: "sticky",
                                        top: "0",
                                        backgroundColor: "#3c8dbc",
                                        fontSize: "11px",
                                        textTransform: "uppercase",
                                      },
                                      rowStyle: {
                                        transition: "all 300000ms ease 0s",
                                        backgroundColor: "white",
                                        color: "black",
                                        opacity: "6.2 !important",
                                      },
                                      // row: {
                                      //   transition: "all 300ms ease 0s",
                                      //  backgroundColor: "white",
                                      //  color: "black",
                                      //  opacity: "6.2 !important",
                                      // },

                                      maxBodyHeight: 400,
                                      actionsColumnIndex: -1,
                                      addRowPosition: "last",
                                    }}
                                    editable={
                                      {
                                        // onRowAdd: (newData) =>
                                        //   new Promise((resolve, reject) => {
                                        //     setTimeout(() => {
                                        //       handleRowAdd(newData, resolve);
                                        //     }, 10);
                                        //   }),
                                      }
                                    }
                                  />
                                </Grid>
                              </Grid>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* With Group */}
                {groupBy === "withgroup" && (
                  <div className="form-group border-dark  col-md-12">
                    <div className="row">
                      <div className="col-lg-12 text-center ">
                        <label className="control-label font-weight-bold fs-1">
                          {" "}
                          With Group
                        </label>
                        <hr />
                        <div className="form-row">
                          <div className="form-group col-md-12">
                            <div className="form-horizontal">
                              <div className="row  align-items-center form-group">
                                <label className="col-md-2  control-label required">
                                  Group Name :
                                </label>
                                <div className="col-md-8 ">
                                  <input
                                    autocomplete="off"
                                    type="text"
                                    style={inputStyle}
                                    name="groupName"
                                    id="groupName"
                                    value={groupName}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setGroupName(e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="form-group col-md-12">
                            <div className="form-horizontal">
                              <div className="row align-items-center form-group">
                                <label className="col-md-2  control-label required">
                                  Group Serial :
                                </label>
                                <div className="col-md-8 ">
                                  <input
                                    autocomplete="off"
                                    type="number"
                                    style={inputStyle}
                                    name="groupSerial"
                                    id="groupSerial"
                                    min="1"
                                    step="1"
                                    placeholder="Enter Serial Number.."
                                    value={
                                      parseInt(groupSerial) === 0
                                        ? ""
                                        : parseInt(groupSerial)
                                    }
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                      setGroupSerial(parseInt(e.target.value));
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-12 pt-0">
                            <div className="row  align-items-center">
                              <div className="col-lg-2 text-right  required">
                                <label className="control-label ">
                                  Add Option:
                                </label>
                              </div>
                              {/* <div className="col-lg-8"> */}
                              <div className="col-lg-2 text-center">
                                <button
                                  id="groupAddOption"
                                  name="groupAddOption"
                                  className="btn btn-info"
                                  onClick={(e) => {
                                    setOptionFrom(Option.groupAddOption);
                                    setOptionListShow(true);
                                  }}
                                >
                                  {" "}
                                  <i className="fa fa-plus"></i>
                                </button>
                                <button
                                  id="withoutGroupAddOption"
                                  name="withoutGroupAddOption"
                                  className="btn btn-danger"
                                  onClick={resetOptionTable}
                                >
                                  {" "}
                                  <i className="fa fa-repeat"></i>
                                </button>
                                {/* </div> */}
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-4 pt-0">
                            <div className="p-2 d-flex justify-content-center">
                              <Grid container spacing={1}>
                                <Grid item xs={12}>
                                  <MaterialTable
                                    columns={columnsGroupsOption}
                                    title="Option Details"
                                    icons={tableIcons}
                                    data={dataGroupOption}
                                    style={{
                                      whiteSpace: "pre",
                                      overflowY: "auto",
                                      textOverflow: "ellipsis",
                                      overflow: "hidden",
                                    }}
                                    localization={{
                                      toolbar: {
                                        exportCSVName: "Export Excel",
                                        exportPDFName: "Export PDF",
                                      },
                                    }}
                                    options={{
                                      exportButton: false,
                                      exportAllData: true,
                                      paging: false,
                                      search: false,
                                      headerStyle: {
                                        padding: "10px",
                                        position: "sticky",
                                        top: "0",
                                        backgroundColor: "#3c8dbc",
                                        fontSize: "11px",
                                        textTransform: "uppercase",
                                      },
                                      rowStyle: {
                                        transition: "all 300000ms ease 0s",
                                        backgroundColor: "white",
                                        color: "black",
                                        opacity: "6.2 !important",
                                      },
                                      // row: {
                                      //   transition: "all 300ms ease 0s",
                                      //  backgroundColor: "white",
                                      //  color: "black",
                                      //  opacity: "6.2 !important",
                                      // },

                                      maxBodyHeight: 400,
                                      actionsColumnIndex: -1,
                                      addRowPosition: "last",
                                    }}
                                    editable={
                                      {
                                        // onRowAdd: (newData) =>
                                        //   new Promise((resolve, reject) => {
                                        //     setTimeout(() => {
                                        //       handleRowAdd(newData, resolve);
                                        //     }, 10);
                                        //   }),
                                        // onRowUpdate: (newData, oldData) =>
                                        //   new Promise((resolve, reject) => {
                                        //     setTimeout(() => {
                                        //       handleRowUpdate1(newData, oldData, resolve);
                                        //       resolve();
                                        //     }, 10);
                                        //   }),
                                        //   onRowDelete: (deleteData) =>
                                        //     new Promise((resolve, reject) => {
                                        //       setTimeout(() => {
                                        //         const dataDelete = [...data1];
                                        //         const index = deleteData.tableData.id;
                                        //         dataDelete[index].active = 2;
                                        //         // setDetailData1([...dataDelete]);
                                        //         dataDelete.splice(
                                        //           index,
                                        //           1,
                                        //           (dataDelete[index].active = 2)
                                        //         );
                                        //         dataDelete.splice(index, 1);
                                        //         setData1([...dataDelete]);
                                        //         if ([...dataDelete]) {
                                        //           [...dataDelete].forEach((d) => {
                                        //             debugger;
                                        //             totalQty1 += parseInt(d.pcsQty);
                                        //           });
                                        //           setTotalPcsQty(parseInt(totalQty1));
                                        //           var aPerCtnPcsQty = [...dataDelete];
                                        //           var vPerCtnPcsQty = 0;
                                        //           aPerCtnPcsQty.map((data) => {
                                        //             // if (index == data.tableData.id) {
                                        //             //   vPerCtnPcsQty = 0;
                                        //             // }
                                        //             // // vPerCtnPcsQty += data.perCtnPcsQty;
                                        //             // else {
                                        //             //   vPerCtnPcsQty += data.perCtnPcsQty;
                                        //             // }
                                        //             vPerCtnPcsQty += data.perCtnPcQty;
                                        //           });
                                        //           // vPerCtnPcsQty =
                                        //           //   vPerCtnPcsQty + parseInt(perCtnPcsQty);
                                        //           if (aPerCtnPcsQty.length == 0) {
                                        //             setCtnQty("");
                                        //             setIsDisabled("disabled");
                                        //           } else {
                                        //             setIsDisabled("");
                                        //           }
                                        //           setPcbQty(vPerCtnPcsQty);
                                        //         }
                                        //         // if ([...dataDelete] > 0) {
                                        //         //   setIsDisabled("");
                                        //         // } else {
                                        //         //   // if (totalPcsQty > 0) {
                                        //         //   //   setIsDisabled("");
                                        //         //   // } else {
                                        //         //   //   setIsDisabled("disabled");
                                        //         //   // }
                                        //         //   setIsDisabled("disabled");
                                        //         // }
                                        //         debugger;
                                        //         if ([...dataDelete].length == 0) {
                                        //           setCtnQtyNew(0);
                                        //           setFixedCtnQty(0);
                                        //         }
                                        //         resolve();
                                        //       }, 1000);
                                        //       setTimeout(() => {
                                        //         handleRowDelete1(deleteData, resolve);
                                        //         resolve();
                                        //       }, 10);
                                        //     }),
                                      }
                                    }
                                  />
                                </Grid>
                              </Grid>
                            </div>
                          </div>
                          <div className="form-group col-md-2 pt-0">
                            <div className="form-group  col-md-12">
                              <div
                                className=""
                                style={{ marginRight: "1.5em" }}
                              >
                                <button
                                  className="btn btn-secondary"
                                  onClick={AddWithOptionList}
                                  // disabled={isSubmitDisabled}
                                >
                                  {" "}
                                  <i className="fa fa-plus pr-2"></i>
                                  Add With Options
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="form-group col-md-6 pt-0">
                            <div className="p-2 d-flex justify-content-center">
                              <Grid container spacing={1}>
                                <Grid item xs={12}>
                                  <MaterialTable
                                    columns={columnsGroups}
                                    title="Group Details"
                                    icons={tableIcons}
                                    data={dataGroup}
                                    style={{
                                      whiteSpace: "pre",
                                      overflowY: "auto",
                                      textOverflow: "ellipsis",
                                      overflow: "hidden",
                                    }}
                                    localization={{
                                      toolbar: {
                                        exportCSVName: "Export Excel",
                                        exportPDFName: "Export PDF",
                                      },
                                    }}
                                    options={{
                                      exportButton: false,
                                      exportAllData: true,
                                      paging: false,
                                      search: false,
                                      headerStyle: {
                                        padding: "10px",
                                        position: "sticky",
                                        top: "0",
                                        backgroundColor: "#3c8dbc",
                                        fontSize: "11px",
                                        textTransform: "uppercase",
                                      },
                                      rowStyle: {
                                        transition: "all 300000ms ease 0s",
                                        backgroundColor: "white",
                                        color: "black",
                                        opacity: "6.2 !important",
                                      },
                                      // row: {
                                      //   transition: "all 300ms ease 0s",
                                      //  backgroundColor: "white",
                                      //  color: "black",
                                      //  opacity: "6.2 !important",
                                      // },

                                      maxBodyHeight: 400,
                                      actionsColumnIndex: -1,
                                      addRowPosition: "last",
                                    }}
                                    editable={
                                      {
                                        // onRowAdd: (newData) =>
                                        //   new Promise((resolve, reject) => {
                                        //     setTimeout(() => {
                                        //       handleRowAdd(newData, resolve);
                                        //     }, 10);
                                        //   }),
                                        // onRowUpdate: (newData, oldData) =>
                                        //   new Promise((resolve, reject) => {
                                        //     setTimeout(() => {
                                        //       handleRowUpdate1(newData, oldData, resolve);
                                        //       resolve();
                                        //     }, 10);
                                        //   }),
                                        //   onRowDelete: (deleteData) =>
                                        //     new Promise((resolve, reject) => {
                                        //       setTimeout(() => {
                                        //         const dataDelete = [...data1];
                                        //         const index = deleteData.tableData.id;
                                        //         dataDelete[index].active = 2;
                                        //         // setDetailData1([...dataDelete]);
                                        //         dataDelete.splice(
                                        //           index,
                                        //           1,
                                        //           (dataDelete[index].active = 2)
                                        //         );
                                        //         dataDelete.splice(index, 1);
                                        //         setData1([...dataDelete]);
                                        //         if ([...dataDelete]) {
                                        //           [...dataDelete].forEach((d) => {
                                        //             debugger;
                                        //             totalQty1 += parseInt(d.pcsQty);
                                        //           });
                                        //           setTotalPcsQty(parseInt(totalQty1));
                                        //           var aPerCtnPcsQty = [...dataDelete];
                                        //           var vPerCtnPcsQty = 0;
                                        //           aPerCtnPcsQty.map((data) => {
                                        //             // if (index == data.tableData.id) {
                                        //             //   vPerCtnPcsQty = 0;
                                        //             // }
                                        //             // // vPerCtnPcsQty += data.perCtnPcsQty;
                                        //             // else {
                                        //             //   vPerCtnPcsQty += data.perCtnPcsQty;
                                        //             // }
                                        //             vPerCtnPcsQty += data.perCtnPcQty;
                                        //           });
                                        //           // vPerCtnPcsQty =
                                        //           //   vPerCtnPcsQty + parseInt(perCtnPcsQty);
                                        //           if (aPerCtnPcsQty.length == 0) {
                                        //             setCtnQty("");
                                        //             setIsDisabled("disabled");
                                        //           } else {
                                        //             setIsDisabled("");
                                        //           }
                                        //           setPcbQty(vPerCtnPcsQty);
                                        //         }
                                        //         // if ([...dataDelete] > 0) {
                                        //         //   setIsDisabled("");
                                        //         // } else {
                                        //         //   // if (totalPcsQty > 0) {
                                        //         //   //   setIsDisabled("");
                                        //         //   // } else {
                                        //         //   //   setIsDisabled("disabled");
                                        //         //   // }
                                        //         //   setIsDisabled("disabled");
                                        //         // }
                                        //         debugger;
                                        //         if ([...dataDelete].length == 0) {
                                        //           setCtnQtyNew(0);
                                        //           setFixedCtnQty(0);
                                        //         }
                                        //         resolve();
                                        //       }, 1000);
                                        //       setTimeout(() => {
                                        //         handleRowDelete1(deleteData, resolve);
                                        //         resolve();
                                        //       }, 10);
                                        //     }),
                                      }
                                    }
                                  />
                                </Grid>
                              </Grid>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="form-group col-md-12">
                  {" "}
                  <div className="form-group pull-right col-md-3">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={AddToFinalList}
                        // disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-plus pr-2"></i>
                        Add To List
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={resetGroupTable}
                        // disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-repeat pr-2"></i>
                        Reset
                      </button>
                      {/* <button
                  className="btn btn-danger"
                  onClick={resetChallanFindGrid}
                >
                  <i className="fa fa-repeat "> </i> Reset
                </button>
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={backToList}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {finalData.length > 0 && (
        <div className="card">
          <div className="card-body">
            <div>
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div className="p-2 d-flex justify-content-center">
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            columns={columnsFinalData}
                            title="Checklist"
                            icons={tableIcons}
                            data={finalData}
                            style={{
                              whiteSpace: "pre",
                              overflowY: "auto",
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                            }}
                            localization={{
                              toolbar: {
                                exportCSVName: "Export Excel",
                                exportPDFName: "Export PDF",
                              },
                            }}
                            options={{
                              exportButton: false,
                              exportAllData: true,
                              paging: false,
                              search: false,
                              headerStyle: {
                                padding: "10px",
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                fontSize: "11px",
                                textTransform: "uppercase",
                              },
                              rowStyle: {
                                transition: "all 300000ms ease 0s",
                                backgroundColor: "white",
                                color: "black",
                                opacity: "6.2 !important",
                              },
                              // row: {
                              //   transition: "all 300ms ease 0s",
                              //  backgroundColor: "white",
                              //  color: "black",
                              //  opacity: "6.2 !important",
                              // },

                              maxBodyHeight: 400,
                              actionsColumnIndex: -1,
                              addRowPosition: "last",
                            }}
                            editable={
                              {
                                // onRowAdd: (newData) =>
                                //   new Promise((resolve, reject) => {
                                //     setTimeout(() => {
                                //       handleRowAdd(newData, resolve);
                                //     }, 10);
                                //   }),
                                // onRowUpdate: (newData, oldData) =>
                                //   new Promise((resolve, reject) => {
                                //     setTimeout(() => {
                                //       handleRowUpdate1(newData, oldData, resolve);
                                //       resolve();
                                //     }, 10);
                                //   }),
                                //   onRowDelete: (deleteData) =>
                                //     new Promise((resolve, reject) => {
                                //       setTimeout(() => {
                                //         const dataDelete = [...data1];
                                //         const index = deleteData.tableData.id;
                                //         dataDelete[index].active = 2;
                                //         // setDetailData1([...dataDelete]);
                                //         dataDelete.splice(
                                //           index,
                                //           1,
                                //           (dataDelete[index].active = 2)
                                //         );
                                //         dataDelete.splice(index, 1);
                                //         setData1([...dataDelete]);
                                //         if ([...dataDelete]) {
                                //           [...dataDelete].forEach((d) => {
                                //             debugger;
                                //             totalQty1 += parseInt(d.pcsQty);
                                //           });
                                //           setTotalPcsQty(parseInt(totalQty1));
                                //           var aPerCtnPcsQty = [...dataDelete];
                                //           var vPerCtnPcsQty = 0;
                                //           aPerCtnPcsQty.map((data) => {
                                //             // if (index == data.tableData.id) {
                                //             //   vPerCtnPcsQty = 0;
                                //             // }
                                //             // // vPerCtnPcsQty += data.perCtnPcsQty;
                                //             // else {
                                //             //   vPerCtnPcsQty += data.perCtnPcsQty;
                                //             // }
                                //             vPerCtnPcsQty += data.perCtnPcQty;
                                //           });
                                //           // vPerCtnPcsQty =
                                //           //   vPerCtnPcsQty + parseInt(perCtnPcsQty);
                                //           if (aPerCtnPcsQty.length == 0) {
                                //             setCtnQty("");
                                //             setIsDisabled("disabled");
                                //           } else {
                                //             setIsDisabled("");
                                //           }
                                //           setPcbQty(vPerCtnPcsQty);
                                //         }
                                //         // if ([...dataDelete] > 0) {
                                //         //   setIsDisabled("");
                                //         // } else {
                                //         //   // if (totalPcsQty > 0) {
                                //         //   //   setIsDisabled("");
                                //         //   // } else {
                                //         //   //   setIsDisabled("disabled");
                                //         //   // }
                                //         //   setIsDisabled("disabled");
                                //         // }
                                //         debugger;
                                //         if ([...dataDelete].length == 0) {
                                //           setCtnQtyNew(0);
                                //           setFixedCtnQty(0);
                                //         }
                                //         resolve();
                                //       }, 1000);
                                //       setTimeout(() => {
                                //         handleRowDelete1(deleteData, resolve);
                                //         resolve();
                                //       }, 10);
                                //     }),
                              }
                            }
                          />
                        </Grid>
                      </Grid>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    {" "}
                    <div className="form-group pull-right col-md-3">
                      <div
                        className="pull-right"
                        style={{ marginRight: "1.5em" }}
                      >
                        <button
                          className="btn btn-warning text-dark"
                          onClick={(e) => {
                            setIsSubmitDisabled(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisabled}
                        >
                          {" "}
                          <i className="fa fa-save "> </i>
                          Save Checklist
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={resetFinalData}
                        >
                          <i className="fa fa-repeat "> </i> Reset
                        </button>
                        {/* 
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={backToList}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <React.Fragment>
        <Modal
          show={optionListShow}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setOptionListShow(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Add Option To List</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-row">
                    <div className="form-group col-md-12">
                      <div className="form-horizontal">
                        <div className="row  align-items-center form-group">
                          <label className="col-md-3  control-label required">
                            Option Name :
                          </label>
                          <div className="col-md-5 ">
                            <input
                              autocomplete="off"
                              type="text"
                              style={inputStyle}
                              name="optionName"
                              id="optionName"
                              value={optionName}
                              ref={register({ required: true })}
                              onChange={(e) => {
                                setOptionName(e.target.value);
                              }}
                            />
                          </div>
                          <div className="row col-md-4">
                            <div className="col-md-4">
                              <input
                                style={{ height: "20px", width: "20px" }}
                                type="checkbox"
                                id="isDefault"
                                checked={
                                  isDefaultCheckBox === 1 ? "checked" : ""
                                }
                                onChange={handelChangeOptionCheckBox}
                              />
                            </div>
                            <label className="col-md-6  control-label p-0">
                              Is Default?
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-12">
                      <div className="form-horizontal">
                        <div className="row align-items-center form-group">
                          <label className="col-md-3  control-label required">
                            Option Serial :
                          </label>
                          <div className="col-md-5 ">
                            <input
                              autocomplete="off"
                              type="number"
                              style={inputStyle}
                              name="optionSerial"
                              id="optionSerial"
                              min="0"
                              step="1"
                              placeholder="Enter Serial Number.."
                              value={
                                parseInt(optionSerial) === 0
                                  ? ""
                                  : parseInt(optionSerial)
                              }
                              ref={register({ required: true })}
                              onChange={(e) => {
                                setOptionSerial(parseInt(e.target.value));
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12 pt-0">
                      <div className="row">
                        <div className="col-lg-3 text-right required">
                          <label className="control-label">Option Type:</label>
                        </div>
                        <div className="col-lg-5">
                          <Controller
                            render={({ onChange, value }) => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={optionTypeList ? optionTypeList : []}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedOptionTypeList({
                                    label: e.label,
                                    value: e.value,
                                    depoAddress: e.text,
                                  });
                                }}
                                value={{
                                  value: selectedOptionTypeList.value,
                                  label: selectedOptionTypeList.label,
                                }}
                              />
                            )}
                            name="depo"
                            control={control}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="success" onClick={addToOptionList}>
              {" "}
              Add To List
            </Button>

            <Button
              variant="dark"
              onClick={(e) => {
                setOptionName("");
                setOptionSerial("");
                setSelectedOptionTypeList({ label: "", value: "" });
                setIsDefaultCheckBox(0);
                setOptionListShow(false);
              }}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetOptionFields}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}

export default CheckListSetupCreate;
