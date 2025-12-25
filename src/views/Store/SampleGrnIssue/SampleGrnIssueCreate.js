import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import { data } from "jquery";
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleGrnIssueCreate() {
  const { Id } = useParams();
  const [PatternId, setPatternId] = useState(null);

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
    expandButton: {
      minWidth: "auto",
      padding: "2px",
      marginLeft: "5px",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: "14px",
      textDecoration: "none",
      "&:hover": {
        textDecoration: "none",
      },
    },
    descriptionCell: {
      whiteSpace: "normal",
      wordWrap: "break-word",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between", // Align text left & button to the right
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);

  const theme = useTheme();
  // first part
  const [isDone, setIsDone] = useState(0);
  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [selectedR3Code, setSelectedR3Code] = useState({
    label: "",
    value: 0,
  });

  // const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  const [materialStatusData, setMaterialStatusData] = useState([
    { label: "Actual", value: 1 },
    { label: "Available", value: 2 },
    { label: "Other Buyer", value: 3 },
    { label: "New", value: 4 },
  ]);

  const [selectedMaterialStatus, setSelectedMaterialStatus] = useState({
    label: "",
    value: 0,
  });

  const [itemSizeList, setItemSizeList] = useState([]);
  const [selectedItemSize, setSelectedItemSize] = useState({
    label: "",
    value: "",
    meter: 1,
  });

  //**************************** Fabric Requisition
  const [fabricData, setFabricData] = useState([]);
  const [data, setData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  const [filters, setFilters] = useState({});
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image

  const filterInputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "14px",
    padding: "5px",
    boxSizing: "border-box",
    outline: "none",
  };

  const filteredData = fabricData.filter((row) => {
    debugger;
    const groupFilters = filters[row.itemgroupid] || {}; // Get filters for this group
    return Object.keys(groupFilters).every((key) => {
      const rowValue = row[key] ? String(row[key]).toLowerCase() : "";
      const filterValue = groupFilters[key]
        ? groupFilters[key].toLowerCase()
        : "";
      return rowValue.includes(filterValue);
    });
  });

  const handleFilterChange = (field, value, groupid) => {
    debugger;
    setFilters((prev) => ({
      ...prev,
      [groupid]: {
        ...prev[groupid], // Keep other filters for this group
        [field]: value, // Update the specific field
      },
    }));

    setTimeout(() => {
      const inputField = document.getElementById(`${field}-${groupid}`); // Unique ID
      if (inputField) {
        inputField.focus();
      }
    }, 0);
  };

  const ExpandableText = ({ text }) => {
    debugger;
    const [expanded, setExpanded] = useState(false);
    const classes = useStyles();
    // Only add "..." when text is truncated.
    const previewText = text.length > 30 ? text.substring(0, 30) : text;

    return (
      <div className={classes.descriptionCell}>
        <span>
          {expanded ? text : previewText}
          {text.length > 30 && !expanded && "…"}
          {text.length > 30 && (
            <Button
              variant="link"
              className={classes.expandButton}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "➖" : "➕"}
            </Button>
          )}
        </span>
      </div>
    );
  };

  useEffect(() => {
    // loadRequisition();
    GetByID();
  }, []);

  const handelChangeProductionComplete = (e) => {
    if (e.target.checked == true) {
      setIsDone(1);
    } else {
      setIsDone(0);
    }
  };

  const postSaveFn = () => {
    debugger;
    var data = [];
    var notToSave = 0;

    if (fabricData.length > 0) {
      fabricData.forEach((element) => {
        if (element.issueqty > 0) {
          data.push(element);
        }
      });
    }

    if (data.length > 0) {
      var masterData = {};
      masterData.id = fabricData[0].ReqMasterId;
      masterData.isDone = isDone || 0;
      masterData.merchantreqno = merchantReqNo;
      masterData.requisitionid = selectedRequisition.value;
      masterData.colorid = selectedGmtColor.value;
      masterData.model = selectedR3Code.label;
      masterData.reqdate = materialDate;

      masterData.detailsData = data;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "MaterialsReceive/Str_Sample_Grn_Issue_Insert",
          JSON.stringify(master)
        )
        .then((res) => {
          // backToList();
          // toast.success("Successfully Saved");
          var delayInMilliseconds = 1000;
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            // resetForm();
          }, delayInMilliseconds);
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select a data to update");
    }
  };

  const postDeleteFn = () => {
    var data = [];
    // var notToSave = 0
    if (fabricData.length > 0) {
      fabricData.forEach((element) => {
        if (element.tableData.checked == true) {
          // if(element.reqconsumption > 0){
          data.push({
            id: element.id,
            reqmasterid: element.ReqMasterId,
            materialcollectiondetailsid: element.materialcollectiondetailsid,
            reqconsumption: element.reqconsumption,
            reqqty: element.requiredQty,
            active: 2,
          });
          // }else{
          //   notToSave = 1
          // }
        }
      });
    }

    if (data.length > 0) {
      var masterData = {};
      masterData.id = fabricData[0].ReqMasterId;
      masterData.merchantreqno = merchantReqNo;
      masterData.requisitionid = selectedRequisition.value;
      masterData.colorid = selectedGmtColor.value;
      masterData.reqdate = materialDate;

      masterData.detailsData = data;

      const master = { ...masterData, ...globalValue };

      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <h1>Are you sure?</h1>
              <p>You want to delete this record?</p>
              <button className="btn btn-danger" onClick={onClose}>
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  instance
                    .post(
                      "MaterialsReceive/Smp_Merchant_Req",
                      JSON.stringify(master)
                    )
                    .then((res) => {
                      if (res) {
                        var delayInMilliseconds = 1000;
                        toast.success("Successfully Deleted");
                        setTimeout(function () {
                          backToList();
                        }, delayInMilliseconds);
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();
                }}
              >
                Yes, Delete it!
              </button>
            </div>
          );
        },
      });
    } else {
      toast.error("Please select a data to delete");
    }
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(
        `MaterialsReceive/get_merchant_materialdata_by_id_to_issue/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        if (result) {
          var detailsData = result[0].fabricDetails;
          const unique = detailsData.filter(
            (elem, index) =>
              detailsData.findIndex((obj) => obj.itemname == elem.itemname) ==
              index
          );
          var sortData = unique.sort((a, b) => a.itemid - b.itemid);
          // const unique = detailsData.filter((elem, index)=>detailsData.findIndex(obj=>obj.itemcategoryname == elem.itemcategoryname)==index);
          // var sortData   = unique.sort((a, b) => a.itemcategoryid - b.itemcategoryid);

          setUniqueData([...sortData]);
          setData(result);
          setSelectedRequisition({
            label: result[0].requisitionno,
            value: result[0].requisitionid,
          });
          setSelectedR3Code({
            label: result[0].model,
            value: result[0].requisitionid,
          });
          setSelectedGmtColor({
            label: result[0].colorname,
            value: result[0].colorid,
          });
          setMaterialDate(result[0].reqdate);
          setMerchantReqNo(result[0].merchantreqno);
          setFabricData(result[0].fabricDetails);
          setIsDone(result[0].isDone);

          if (result[0].DocumentUrl != "" || result[0].DocumentUrl != null) {
            debugger;

            let imgform = new FormData();
            imgform.append("id", parseInt(result[0].requisitionid));
            imgform.append("imageurl", result[0].DocumentUrl);
            imgform.append("userid", globalValue.userid);
            imgform.append("adloginid", globalValue.adloginid);
            instance
              .post(
                `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                  result[0].requisitionid
                )}/${encodeURIComponent(result[0].DocumentUrl)}`,
                imgform
              )
              .then((response) => {});
          }
        } else {
          toast.error("No Data Found");
        }
      });
  };

  // ********************Accessorise
  // var Columns = [

  const getColumns = (itemgroupid) => [
    {
      title: "SL",
      field: "sl",
      width: 60,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
      cellStyle: {
        position: "sticky",
        left: 0,
        height: 10,
        background: "#fff",
        zIndex: 999,

        padding: "0px",
        color: "#000000",
        height: 10,
        textAlign: "center",
        fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 0,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1001,
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
        padding: "0px",
      },
      filterCellStyle: {
        position: "sticky",
        left: 0,
        background: "#f5f5f5",
        zIndex: 1001,
      },
    },
    {
      title: "Item Category",
      field: "itemcategoryname",
      width: 150,
      cellStyle: {
        position: "sticky",
        left: 60,
        background: "#fff",
        zIndex: 998,

        padding: "0px",
        color: "#000000",
        height: 10,
        textAlign: "center",
        fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 60,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding: "0px",
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },

      filterCellStyle: {
        position: "sticky",
        left: 60,
        background: "#f5f5f5",
        zIndex: 1000,
      },
      // cellStyle: stickyStyle(0),
      // headerStyle: stickyHeaderStyle(0),
      filterComponent: () => {
        const fieldId = `itemcategoryname-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.itemcategoryname || ""}
            onChange={(e) =>
              handleFilterChange(
                "itemcategoryname",
                e.target.value,
                itemgroupid
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Item",
      field: "hoitemname",
      width: 150,

      cellStyle: {
        position: "sticky",
        left: 210,
        background: "#fff",
        zIndex: 998,

        padding: "0px",
        color: "#000000",
        height: 10,
        textAlign: "center",
        fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 210,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding: "0px",
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },

      filterCellStyle: {
        position: "sticky",
        left: 210,
        background: "#f5f5f5",
        zIndex: 1000,
      },

      filterComponent: () => {
        const fieldId = `hoitemname-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.hoitemname || ""}
            onChange={(e) =>
              handleFilterChange("hoitemname", e.target.value, itemgroupid)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Item Description",
      field: "component_description",
      width: 280,
      cellStyle: {
        position: "sticky",
        left: 360,
        background: "#fff",
        zIndex: 998,

        padding: "0px",
        color: "#000000",
        height: 10,
        textAlign: "center",
        fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 360,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding: "0px",
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },

      filterCellStyle: {
        position: "sticky",
        left: 360,
        background: "#f5f5f5",
        zIndex: 1000,
      },
      render: (rowData) => (
        <ExpandableText text={rowData.component_description} />
      ),
      filterComponent: () => {
        const fieldId = `component_description-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.component_description || ""}
            onChange={(e) =>
              handleFilterChange(
                "component_description",
                e.target.value,
                itemgroupid
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Placement",
      field: "placement_partname",
      width: 280,
      render: (rowData) => <ExpandableText text={rowData.placement_partname} />,
      filterComponent: () => {
        const fieldId = `placement_partname-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.placement_partname || ""}
            onChange={(e) =>
              handleFilterChange(
                "placement_partname",
                e.target.value,
                itemgroupid
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "PDM/Item Code",
      field: "fabric_model_pdm_sundrisecode",
      width: 150,
      render: (rowData) => (
        <ExpandableText text={rowData.fabric_model_pdm_sundrisecode} />
      ),
      filterComponent: () => {
        const fieldId = `fabric_model_pdm_sundrisecode-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.fabric_model_pdm_sundrisecode || ""}
            onChange={(e) =>
              handleFilterChange(
                "fabric_model_pdm_sundrisecode",
                e.target.value,
                itemgroupid
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },

    // {
    //   title: "R3 Code",
    //   field: "r3code",
    //   width: 100,
    //   filterComponent: () => {
    //     const fieldId = `r3code-${itemgroupid}`;
    //     const groupFilter = filters[itemgroupid] || {};
    //     return (
    //     <input
    //       type="text"
    //       id={fieldId}
    //       value={groupFilter.r3code || ""}
    //       onChange={(e) => handleFilterChange("r3code", e.target.value,itemgroupid)}
    //       style={filterInputStyle}
    //     />
    //   );
    // },
    // },

    {
      title: "DSM Code",
      field: "dsmcode",
      width: 100,
      filterComponent: () => {
        const fieldId = `dsmcode-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.dsmcode || ""}
            onChange={(e) =>
              handleFilterChange("dsmcode", e.target.value, itemgroupid)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Item Color",
      field: "fabgridvalue_colorname",
      width: 150,
      filterComponent: () => {
        const fieldId = `fabgridvalue_colorname-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.fabgridvalue_colorname || ""}
            onChange={(e) =>
              handleFilterChange(
                "fabgridvalue_colorname",
                e.target.value,
                itemgroupid
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Item Color Code",
      field: "itemcolorcode",
      width: 150,
      filterComponent: () => {
        const fieldId = `itemcolorcode-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.itemcolorcode || ""}
            onChange={(e) =>
              handleFilterChange("itemcolorcode", e.target.value, itemgroupid)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Item Size",
      field: "itemsize",
      width: 150,
      filterComponent: () => {
        const fieldId = `itemsize-${itemgroupid}`;
        const groupFilter = filters[itemgroupid] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.itemsize || ""}
            onChange={(e) =>
              handleFilterChange("itemsize", e.target.value, itemgroupid)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Qty",
      field: "Qty",
      width: 60,
      filtering: false,
    },

    {
      title: "Consumption",
      field: "reqconsumption",
      width: 100,
      filtering: false,
    },

    {
      title: "Required Qty",
      field: "reqqty",
      width: 100,
      filtering: false,
      render: (props, olddata) => {
        return (
          <div>
            {
              (props.reqqty = (
                parseFloat(props.reqconsumption) * parseFloat(props.Qty)
              ).toFixed(3))
            }
          </div>
        );
      },
    },
    {
      title: "Available Qty",
      field: "available",
      width: 100,
      filtering: false,
    },
    {
      title: "Previous Issue",
      field: "previousIssue",
      width: 110,
      filtering: false,
    },
    {
      title: "Issue Qty",
      field: "issue",
      width: 100,
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.issueqty}
            onChange={(e) => {
              props.issueqty = e.target.value;
              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },

    {
      title: "UOM",
      field: "uom",
      width: 100,
      filtering: false,
    },

    {
      title: "Remarks",
      field: "remarks",
      width: 100,
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.remarks}
            onChange={(e) => {
              props.remarks = e.target.value;
              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
  ];
  // }

  // const backToList = () => {
  //   history.goBack();
  //   reset();
  // };
  const backToList = () => {
    window.close();
    reset();
  };
  const resetForm = (e) => {
    setSelectedRequisition({ value: 0, label: "" });

    setMaterialDate(null);
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  /********************Image Upload***********************/

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={fabricData.length > 0 ? fabricData[0].buyer : ""}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Season:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={fabricData.length > 0 ? fabricData[0].season : ""}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Style:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={fabricData.length > 0 ? fabricData[0].style : ""}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Req No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    defaultValue={selectedRequisition.label}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    R3/Model/Color Code:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    defaultValue={selectedR3Code.label}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">GMT Color:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    defaultValue={selectedGmtColor.label}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Sample Type:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={data.length > 0 ? data[0].SampleType : ""}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Style Status:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={data.length > 0 ? data[0].StyleStatus : ""}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Requisition Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                  readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="materialDate"
                    defaultValue={materialDate}
                    onChange={(e) => {
                      setMaterialDate(e.target.value);
                    }}
                    ref={register}
                    
                  />
                </div>
              </div>
            </div> */}
          </div>

          {fabricData.length > 0 && (
            <div className="form-row pt-1">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Buyer Delivery:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="merchantReqNo"
                      value={data[0].BuyerTentativeDate}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Trim Card H/O:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="merchantReqNo"
                      value={data[0].TrimCardDate}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Materials H/O:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="merchantReqNo"
                      value={data[0].MaterialDate}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3 border border-danger">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">
                      Material Requisition No:
                    </label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="merchantReqNo"
                      value={merchantReqNo}
                      defaultValue={merchantReqNo}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="form-row pt-1">
            <div className="form-group col-md-2 pt-2">
              <div className="row">
                <div className="col-md-4  text-right">
                  <input
                    style={{ height: "20px", width: "20px" }}
                    type="checkbox"
                    id="isDone"
                    checked={isDone === 1 ? "checked" : ""}
                    onChange={handelChangeProductionComplete}
                  />
                </div>

                <div className="col-md-8 text-left">
                  <label className="control-label">
                    <span style={{ fontSize: "14px" }}>Is Done? </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="form-group col-md-8">
              <div className="pull-left">
                <button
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

        {uniqueData.length > 0
          ? uniqueData.map((element, idx, arr) => {
              return (
                <div
                  className="form-group col-md-12"
                  style={{ borderTop: "5px solid black", paddingTop: "10px" }}
                >
                  <h2 style={{ fontWeight: "bold" }}>{element.itemgroup}</h2>
                  <div>
                    <MaterialTable
                      icons={tableIcons}
                      title="GRN Item List"
                      columns={getColumns(element.itemgroupid)}
                      data={filteredData.filter(
                        (c) => c.itemgroup == element.itemgroup
                      )}
                      style={{
                        whiteSpace: "pre",
                        overflowY: "auto",
                        overflowX: "auto",
                        textOverflow: "ellipsis",
                      }}
                      localization={{
                        toolbar: {
                          exportCSVName: "Export Excel",
                          exportPDFName: "Export PDF",
                        },
                      }}
                      options={{
                        selection: false,
                        paging: false,
                        toolbar: false,
                        search: false,
                        filtering: true,
                        tableLayout: "fixed",
                        // fixedColumns: {
                        //   left: 5,
                        //   right: 0
                        // },
                        headerStyle: {
                          padding: "0px",
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 15,

                          fontSize: "15px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          padding: "0px",
                          position: "sticky",
                          color: "#000000",
                          height: 10,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },

                        rowStyle: {
                          height: 10,
                          padding: 2,
                        },
                        filterCellStyle: {
                          position: "sticky",
                          top: 15,
                          background: "#f5f5f5",
                          zIndex: 999,
                        },
                        width: "600px",
                        maxBodyHeight: "300px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </div>
                </div>
              );
            })
          : ""}

        <div className="form-group col-md-12">
          {uniqueData.length > 0 && (
            <div className="pull-right">
              <button
                style={{
                  height: "30px",
                  paddingTop: "5px",
                  width: "115px",
                  borderRadius: "6px",
                  fontWeight: "bolder",
                  fontSize: "12px",
                }}
                className="btn btn-primary"
                onClick={postSaveFn}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export default SampleGrnIssueCreate;
