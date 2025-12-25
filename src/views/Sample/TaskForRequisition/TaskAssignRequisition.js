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
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import $, { error } from "jquery";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function TaskAssignRequisition() {
  const { Id } = useParams();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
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
  const [styleImage, setStyleImage] = useState([]);

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  // first part
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [requisitionNo, setRequisitionNo] = useState(null);

  const [smv, setSmv] = useState(null);
  const [model, setModel] = useState(null);
  const [submitBlock, setSubmitBlock] = useState(false);
  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [itemOption, setItemOption] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
  });

  const [generalEmployeeOption, setGeneralEmployeeOption] = useState();
  const [selectedGeneralEmployee, setSelectedGeneralEmployee] = useState({
    label: "",
    value: 0,
  });

  const [workFlowData, setWorkFlowData] = useState([]);

  //**************************** Fabric Requisition
  const [garmentsColorOption, setGarmentsColorOption] = useState([]);
  const [selectedGarmentsColor, setSelectedGarmentsColor] = useState({
    label: "",
    value: 0,
  });
  const [fabricData, setFabricData] = useState([]);
  const [accessoriesData, setAccessoriesData] = useState([]);

  const [fillingData, setFillingData] = useState([]);
  const [RequisitionAssignId, setRequisitionAssignId] = useState();
  const [RequisitionAssignIsAccepted, setRequisitionAssignIsAccepted] =
    useState();

  useEffect(() => {
    GetByID();
    loadWorkFlow();
    loadGeneralEmployee("0");
  }, []);

  const loadWorkFlow = async () => {
    debugger;

    instance.post(`sample/get_requisition_task_by_id/${
      encodeURIComponent(Id)}`).then((res) => {
      var result = JSON.parse(res.data.res);
      console.log(result);
      if (result !== null) {
        // result.forEach((element) => {
        //   if (element.detailsid > 0) {
        //     element.tableData = { checked: true };
        //   } else {
        //     element.tableData = { checked: false };
        //   }
        // });
        setWorkFlowData(result);
      }
    });
  };

  const loadGeneralEmployee = (employee) => {
    debugger;
    var department = 0;
    var name = employee == "" ? "0" : employee;

    instance
      .post(`teamSetup/get_cadEmployee_list/${
        encodeURIComponent(department)}/${
          encodeURIComponent(name)}`)
      .then((res) => setGeneralEmployeeOption(res.data.res));
  };

  const loadGarmentsColor = (RequisitionId, colorId) => {
    instance
      .post(
        `MaterialsRequisition/get_sample_garments_color/${
          encodeURIComponent(RequisitionId)}/${
            encodeURIComponent(colorId)}`
      )
      .then((res) => setGarmentsColorOption(res.data.res));
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(`MaterialsRequisition/get_sampleReq_by_masterid/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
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

        if (result[0].imageurl) {
          var stImage = [];
          stImage.push({
            imageurl: result[0].imageurl,
            url: result[0].imageurl,
          });
          setStyleImage([...stImage]);
        }

        if (result[0].imageurl != "" || result[0].imageurl != null) {
          let imgform = new FormData();
          imgform.append("id", parseInt(Id));
          // imgform.append("File", elecment.data);
          imgform.append("imageurl", result[0].imageurl);
          imgform.append("userid", globalValue.userid);
          imgform.append("adloginid", globalValue.adloginid);
          instance
            .post(
              `sample/DownloadImageFromFtpServer/${
                encodeURIComponent(Id)}/${
                  encodeURIComponent(result[0].imageurl)}`,
              imgform
            )
            .then((response) => {});
        }

        if (result[0].documentDetails.length > 0) {
          result[0].documentDetails.forEach((elecment) => {
            let form = new FormData();
            form.append("id", elecment.id);
            form.append("requisitionid", parseInt(res.data.res));
            form.append("File", elecment.data);
            form.append("documentUrl", elecment.url);
            form.append("remarks", "");
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            instance
              .post(
                `sample/DownloadImageFromFtpServer/${
                  encodeURIComponent(Id)}/${
                    encodeURIComponent(elecment.url)}`,
                form
              )
              .then((response) => {
                // resetForm();
                console.log(response);
              });
          });
        }

        setRequisitionAssignId(result[0].RequisitionAssignId);
        setRequisitionAssignIsAccepted(result[0].IsAccepted);

        //Accessorise

        setFabricData(result[0].fabricDetails);
        setAccessoriesData(result[0].accessoriseDetails);
        setFillingData(result[0].fillingDetails);

        if (result[0].fabricDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].fabricDetails[0].GarmentsColor,
            value: result[0].fabricDetails[0].GarmentsColorId,
          });
        } else if (result[0].accessoriseDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].accessoriseDetails[0].GarmentsColor,
            value: result[0].accessoriseDetails[0].GarmentsColorId,
          });
        } else if (result[0].fillingDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].fillingDetails[0].GarmentsColor,
            value: result[0].fillingDetails[0].GarmentsColorId,
          });
        }

        loadGarmentsColor(Id, "0");
      });
  };

  // ********************Accessorise
  var fabricColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Fabric Item",
      field: "FabricItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "ItemCode",
      width: 150,
    },
    {
      title: "Fabric Color",
      field: "FabricColor",
      width: 500,
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "ItemUom",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },
    {
      title: "Placement",
      field: "Placement",
      width: 150,
    },
    {
      title: "Design Repetition",
      field: "DesignRepetition",
      width: 150,
    },
    {
      title: "Marching Info",
      field: "MarchingInformation",
      width: 150,
    },
    {
      title: "Remarks",
      field: "Remarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "ItemDesc",
      width: 500,
    },
  ];

  var accessoriseColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Acess. Item",
      field: "AccessoriesItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "AccessoriesItemCode",
      width: 150,
    },
    {
      title: "Acess. Color",
      field: "AccessoriesColor",
      width: 500,
    },
    {
      title: "Acess. Size",
      field: "AccessoriesSize",
      width: 500,
    },
    {
      title: "Consumption",
      field: "AccessoriesConsumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "AccessoriesQuantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "AccessoriesRequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "AccessoriesItemUom",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "AccessoriesStockType",
      width: 150,
    },
    {
      title: "Remarks",
      field: "AccessoriesRemarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "AccessoriesItemDesc",
      width: 500,
    },
  ];

  var fillingInfoColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Item",
      field: "FillingItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "FillingItemCode",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "FillingStockType",
      width: 150,
    },
    {
      title: "Placement",
      field: "FillingPlacement",
      width: 150,
    },
    {
      title: "Filling Power",
      field: "FillingPower",
      width: 150,
    },
    {
      title: "Remarks",
      field: "FillingRemarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "FillingItemDesc",
      width: 500,
    },
  ];

  var sizeColumns = [
    {
      title: "Model",
      field: "model",
      width: 150,
    },
    {
      title: "Color",
      field: "color",
      width: 150,
    },
    {
      title: "Size",
      field: "size",
      width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 150,
    },
  ];

  var printColumns = [
    {
      title: "Print Status",
      field: "printstatus",
    },
    {
      title: "Print Details",
      field: "printDetails",
    },
  ];

  var washColumns = [
    {
      title: "Wash Status",
      field: "washstatus",
    },
    {
      title: "Wash Details",
      field: "washDetails",
    },
  ];

  var embroideryColumns = [
    {
      title: "Embroidery Status",
      field: "embroiderystatus",
    },
    {
      title: "Embroidery Details",
      field: "embroideryDetails",
    },
  ];

  var workflowcolumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      filtering: false,
      center: true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
      width: "20px",
    },
    {
      title: "Task Name",
      field: "taskname",
      width: "100px",
    },

    {
      title: "Workflow",
      field: "workflowno",
      width: "50px",
      filtering: false,
      // render: (props, olddata) => {
      //   return (
      //     <input
      //       type="number"
      //       style={inputStyle}
      //       defaultValue={props.workflowno == 0 ? "" : props.workflowno}
      //       onChange={(e) => {
      //         if (
      //           e.target.value == "" ||
      //           e.target.value == "undefined" ||
      //           e.target.value == undefined
      //         ) {
      //           props.workflowno = 0;
      //         }
      //         props.workflowno = e.target.value;

      //       }}
      //     />
      //   );
      // },
    },

    {
      title: "Employee",
      field: "EmployeeName",
      width: "250px",
      filtering: false,
      render: (props, olddata) => {
        return (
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
                options={generalEmployeeOption ? generalEmployeeOption : []}
                onInputChange={(val) => {
                  if (typeof val === "string") {
                    loadGeneralEmployee(val);
                  }
                }}
                onChange={(val) =>
                  onChange(
                    (val.label, val.value),
                    (props.generalEmployeeId = val.value),
                    (props.generalEmployeeName = val.label)
                  )
                }
                value={{
                  label: props.generalEmployeeName,
                  value: props.generalEmployeeId,
                }}
              />
            )}
          />
        );
      },
    },

    {
      title: "Responsibility",
      field: "responsibility",
      width: "100px",
      filtering: false,
      // render: (props, olddata) => {
      //   return (
      //     <input
      //       type="text"
      //       style={inputStyle}
      //       defaultValue={props.responsibility == 0 ? "" : props.responsibility}
      //       onChange={(e) => {
      //         props.responsibility = e.target.value;
      //       }}
      //     />
      //   );
      // },
    },
  ];

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSampleAccepted = () => {
    debugger;

    const masterData = {};
    masterData.id = 0;
    masterData.requisitionid = Id;
    masterData.buyerid = selectedBuyer.value;
    masterData.status = "SAMPLE_ACCEPT";
    masterData.requisitionassignid = parseInt(RequisitionAssignId);

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to accepted this sample?</p>
            <div className="row form-group">
              <label className="col-md-auto text-dark">Remarks: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                debugger;
                masterData.remarks = $("#comments").val();

                const master = { ...masterData, ...globalValue };
                instance
                  .post(
                    "MaterialsRequisition/SampleAccepted",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (res) {
                      var vMasterId = parseInt(res.data.res);
                      if (parseInt(vMasterId) > 0) {
                        toast.success("Accepted");

                        setTimeout(function () {
                          pageReload();
                        }, 1000);
                      } else {
                        toast.error(`Error.......`);
                      }
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Accepted it!
            </button>
          </div>
        );
      },
    });
  };

  const postSaveFn = () => {
    const masterData = {};
    debugger;
    var workFlowDataArray = [];
    console.log(workFlowData);

    // if (workFlowData.length > 0) {
    workFlowData.forEach((e) => {
      // if (e.tableData.checked == true || parseInt(e.detailsid) > 0) {
      //   var vActive = 0;

      // if (e.tableData.checked == false && parseInt(e.detailsid) > 0) {
      //   vActive = 2;
      // } else {
      //   vActive = 1;
      // }

      workFlowDataArray.push({
        id: parseInt(e.id) ? parseInt(e.id) : 0,
        requisitionid: parseInt(Id),
        taskid: parseInt(e.taskid) ? parseInt(e.taskid) : 0,
        employeeid: parseInt(e.generalEmployeeId),
        teamid: parseInt(e.teamid),
        teambuyerid: parseInt(e.teambuyerid),
        remarks: "",
        active: 1,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
      // }
    });
    // }

    masterData.workFlowDetailsData = workFlowDataArray;

    const master = { ...masterData, ...globalValue };
    debugger;
    instance
      .post("sample/Smp_SampleRequisitionWiseTask", JSON.stringify(master))
      .then((res) => {
        var vMasterId = parseInt(res.data.res);

        if (parseInt(vMasterId)) {
          toast.success(`Successfully Saved`);

          setTimeout(function () {
            // resetForm();
            backToList();
            setWorkFlowData([]);
          }, 1000);
        } else {
          toast.error(`Data not saved`);
          setIsSubmitDisabled(false);
        }
      });
  };

  const handleSampleUnapprove = () => {
    debugger;

    const masterData = {};
    masterData.id = 0;
    masterData.requisitionid = Id;
    masterData.buyerid = selectedBuyer.value;
    masterData.status = "SAMPLE_UNAPPROVE";
    masterData.requisitionassignid = parseInt(RequisitionAssignId);

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to unapprove this sample?</p>
            <div className="row form-group">
              <label className="col-md-auto text-dark">Remarks: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                debugger;
                masterData.remarks = $("#comments").val();

                const master = { ...masterData, ...globalValue };
                instance
                  .post(
                    "MaterialsRequisition/SampleAccepted",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (res) {
                      var vMasterId = parseInt(res.data.res);
                      if (parseInt(vMasterId) > 0) {
                        toast.success("Unapprove");

                        setTimeout(function () {
                          backToList();
                        }, 2000);
                      } else {
                        toast.error(`Error.......`);
                      }
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Unapprove it!
            </button>
          </div>
        );
      },
    });
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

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
            {/* 
            <div className="form-group col-md-3">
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
            <div className="form-group col-md-9">
              <div className="pull-right" style={{ paddingLeft: "40px" }}>
                {/* <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postSaveFn();
                  }}
                  disabled={isSubmitDisabled}
                  style={{ borderRadius: "4px" }}
                >
                  Submit
                </button> */}
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info"
                  onClick={backToList}
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </div>
          </div>

          {sampleRequsition.sizeDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="SIZE RATIO"
                    // nodeRef={nodeRef}
                    columns={sizeColumns}
                    data={sampleRequsition.sizeDetails}
                    options={{
                      filtering: false,
                      selection: false,
                      search: true,
                      toolbar: true,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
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
            </>
          )}

          {sampleRequsition.printDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={printColumns}
                    data={sampleRequsition.printDetails}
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
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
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
            </>
          )}

          {sampleRequsition.washDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={washColumns}
                    data={sampleRequsition.washDetails}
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
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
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
            </>
          )}

          {sampleRequsition.embroideryDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={embroideryColumns}
                    data={sampleRequsition.embroideryDetails}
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
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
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
            </>
          )}

          {(styleImage.length > 0 || sampleRequsition.pictures.length > 0) && (
            <>
              <br></br>
              <div
                className="form-row pt-1"
                style={{ backgroundColor: "#81D8D0", borderRadius: "4px" }}
              >
                <div
                  className="form-group col-md-3"
                  style={{
                    borderRight: "2px solid white",
                  }}
                >
                  <label
                    htmlFor="styleImg-button"
                    style={{
                      marginLeft: "10px",
                      marginRight: "5PX",
                    }}
                  >
                    <>
                      <span className="fa-stack fa-2x mt-3 mb-2">
                        <i className="fas fa-circle fa-stack-2x" />
                        <i className="fas fa-store fa-stack-1x fa-inverse" />
                      </span>
                      <h5 className="text-center">Ref Style Image</h5>
                    </>
                  </label>
                  {styleImage.length > 0
                    ? styleImage.map((imgurl, index) => (
                        <div>
                          <div
                            style={{
                              marginLeft: "10px",
                              marginRight: "5PX",
                              marginBottom: "10px",
                            }}
                          >
                            <a
                              href={
                                imgurl.imageurl
                                  ? ImageBaseURL + "SampleImages/" + imgurl.url
                                  : imgurl.url
                              }
                              download="Example-PDF-document"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                src={
                                  imgurl.imageurl
                                    ? ImageBaseURL +
                                      "SampleImages/" +
                                      imgurl.url
                                    : imgurl.url
                                }
                                width="120"
                                height="100"
                                style={{
                                  border: "2px solid black",
                                  borderRadius: "4px",
                                }}
                              />
                            </a>
                          </div>
                        </div>
                      ))
                    : ""}

                  <br />
                </div>

                <div className="form-group col-md-9">
                  <label htmlFor="upload-button">
                    <>
                      <span className="fa-stack fa-2x mt-3 mb-2">
                        <i className="fas fa-circle fa-stack-2x" />
                        <i className="fas fa-store fa-stack-1x fa-inverse" />
                      </span>
                      <h5 className="text-center">Other File/Photo</h5>
                    </>
                  </label>
                  <br></br>
                  {sampleRequsition.pictures.length > 0
                    ? sampleRequsition.pictures.map((imgurl, index) => (
                        <>
                          <a
                            href={
                              imgurl.id
                                ? ImageBaseURL + "SampleImages/" + imgurl.url
                                : imgurl.url
                            }
                            download="Example-PDF-document"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <img
                              src={
                                imgurl.id
                                  ? ImageBaseURL + "SampleImages/" + imgurl.url
                                  : imgurl.url
                              }
                              alt={
                                parseInt(imgurl.id) > 0
                                  ? imgurl.url
                                  : imgurl.data.name
                              }
                              width="120"
                              height="100"
                              style={{
                                border: "2px solid black",
                                borderRadius: "4px",
                                margin: "5px",
                              }}
                            />
                          </a>
                        </>
                      ))
                    : ""}
                  <br />
                </div>
              </div>
            </>
          )}

          {fabricData.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="FABRIC REQUISITION"
                    // nodeRef={nodeRef}
                    columns={fabricColumns}
                    data={fabricData}
                    style={{
                      boxShadow: "none",
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
                      filtering: false,
                      selection: false,
                      search: true,
                      toolbar: true,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "11px",
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        fontSize: "12px",
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
                      },
                      width: "900px",
                      // minBodyHeight: "400px",
                      maxBodyHeight: "400px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </>
          )}
          {accessoriesData.length > 0 && (
            <div>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="ACCESSORISE REQUISITION"
                    // nodeRef={nodeRef}
                    columns={accessoriseColumns}
                    data={accessoriesData}
                    style={{
                      boxShadow: "none",
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
                      filtering: false,
                      selection: false,
                      search: true,
                      toolbar: true,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "11px",
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        fontSize: "12px",
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
                      },
                      width: "900px",
                      // minBodyHeight: "400px",
                      maxBodyHeight: "400px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
          )}
          {fillingData.length > 0 && (
            <div>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="FILLING INFORMATION"
                    // nodeRef={nodeRef}
                    columns={fillingInfoColumns}
                    data={fillingData}
                    style={{
                      boxShadow: "none",
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
                      filtering: false,
                      selection: false,
                      search: true,
                      toolbar: true,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "11px",
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        fontSize: "12px",
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
                      },
                      width: "900px",
                      // minBodyHeight: "400px",
                      maxBodyHeight: "400px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
          )}
          <br></br>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="WORKFLOW LIST"
                // onSelectionChange={handleSelectChange}
                columns={workflowcolumns}
                data={workFlowData}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  overflowX: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  filtering: false,
                  paging: false,
                  selection: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    color: "#000000",
                    height: 25,
                    padding: 2,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },
                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },
                  width: "900px",
                  minBodyHeight: "400px",
                  maxBodyHeight: "400px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -0,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>

          <div className="form-group col-md-12">
            <div className="pull-right" style={{ paddingLeft: "40px" }}>
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  setIsSubmitDisabled(true);
                  postSaveFn();
                }}
                disabled={isSubmitDisabled}
                style={{ borderRadius: "4px" }}
              >
                Submit
              </button>
              {/* <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-info"
                onClick={backToList}
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button> */}
            </div>
          </div>
        </div>

        {/* <div className="form-row pt-1">
          <div
            className="form-group col-md-6"
            style={{ borderRight: "2px solid black" }}
          >
            <AppBar position="static" color="default">
              <Tabs
                value={value}
                onChange={handleChange}
                indicatorColor="primary"
                textColor="primary"
                variant="fullWidth"
                aria-label="full width tabs example"
              >
                <Tab
                  style={{
                    backgroundColor: "#ffe699",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Fabric"
                  {...a11yProps(0)}
                />
                <Tab
                  style={{
                    backgroundColor: "#ffbb99",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Accessories"
                  {...a11yProps(1)}
                />
                <Tab
                  style={{
                    backgroundColor: "#ffe699",
                    fontWeight: "bolder",
                    fontSize: "16px",
                  }}
                  label="Filling"
                  {...a11yProps(2)}
                />
              </Tabs>
            </AppBar>

            <TabPanel value={value} index={0} dir={theme.direction}>
              <div className="form-row pt-1">
                <div className="form-group col-md-12">
                  {fabricData.length > 0 && (
                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                            // title="Size List"
                            // nodeRef={nodeRef}
                            columns={fabricColumns}
                            data={fabricData}
                            style={{
                              boxShadow: "none",
                              whiteSpace: "pre",
                              overflowY: "auto",
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                            }}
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

                                fontSize: "11px",
                                textAlign: "left",
                                textTransform: "uppercase",

                                paddingTop: "9px",
                                paddingBottom: "9px",
                              },
                              cellStyle: {
                                position: "sticky",
                                color: "#000000",
                                height: 25,
                                fontSize: "12px",
                                textAlign: "left",
                                fontWeight: "boalder",
                              },
                              rowStyle: {
                                height: 25,
                                padding: 2,
                              },
                              width: "900px",
                              minBodyHeight: "400px",
                              maxBodyHeight: "400px",
                              overflowY: "inherit",
                              overflowX: "inherit",
                              actionsColumnIndex: -0,
                              addRowPosition: "first",
                            }}
                          />
                        </Grid>
                      </Grid>
                    </div>
                  )}
                </div>
              </div>
            </TabPanel>

            <TabPanel value={value} index={1} dir={theme.direction}>
              <div className="form-row pt-1">
                <div className="form-group col-md-12">
                  {accessoriesData.length > 0 && (
                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                            // title="Size List"
                            // nodeRef={nodeRef}
                            columns={accessoriseColumns}
                            data={accessoriesData}
                            style={{
                              boxShadow: "none",
                              whiteSpace: "pre",
                              overflowY: "auto",
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                            }}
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

                                fontSize: "11px",
                                textAlign: "left",
                                textTransform: "uppercase",

                                paddingTop: "9px",
                                paddingBottom: "9px",
                              },
                              cellStyle: {
                                position: "sticky",
                                color: "#000000",
                                height: 25,
                                fontSize: "12px",
                                textAlign: "left",
                                fontWeight: "boalder",
                              },
                              rowStyle: {
                                height: 25,
                                padding: 2,
                              },
                              width: "900px",
                              minBodyHeight: "400px",
                              maxBodyHeight: "400px",
                              overflowY: "inherit",
                              overflowX: "inherit",
                              actionsColumnIndex: -0,
                              addRowPosition: "first",
                            }}
                          />
                        </Grid>
                      </Grid>
                    </div>
                  )}
                </div>
              </div>
            </TabPanel>

            <TabPanel value={value} index={2} dir={theme.direction}>
              <div className="form-row pt-1">
                <div className="form-group col-md-12">
                  {fillingData.length > 0 && (
                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                            // title="Size List"
                            // nodeRef={nodeRef}
                            columns={fillingInfoColumns}
                            data={fillingData}
                            style={{
                              boxShadow: "none",
                              whiteSpace: "pre",
                              overflowY: "auto",
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                            }}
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

                                fontSize: "11px",
                                textAlign: "left",
                                textTransform: "uppercase",

                                paddingTop: "9px",
                                paddingBottom: "9px",
                              },
                              cellStyle: {
                                position: "sticky",
                                color: "#000000",
                                height: 25,
                                fontSize: "12px",
                                textAlign: "left",
                                fontWeight: "boalder",
                              },
                              rowStyle: {
                                height: 25,
                                padding: 2,
                              },
                              width: "900px",
                              minBodyHeight: "400px",
                              maxBodyHeight: "400px",
                              overflowY: "inherit",
                              overflowX: "inherit",
                              actionsColumnIndex: -0,
                              addRowPosition: "first",
                            }}
                          />
                        </Grid>
                      </Grid>
                    </div>
                  )}
                </div>
              </div>
            </TabPanel>
          </div>
          <div
            className="form-group col-md-6"
            style={{ borderLeft: "2px solid black" }}
          >
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="WORKFLOW LIST"
                  // onSelectionChange={handleSelectChange}
                  columns={workflowcolumns}
                  data={workFlowData}
                  icons={tableIcons}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    overflowX: "auto",
                    textOverflow: "ellipsis",
                  }}
                  options={{
                    filtering: false,
                    paging: false,
                    selection: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,
                      width: 10,
                      fontSize: "12px",
                      textAlign: "center",
                    },
                    cellStyle: {
                      color: "#000000",
                      height: 25,
                      padding: 2,
                      textAlign: "center",
                      fontWeight: "boalder",
                    },
                    rowStyle: {
                      height: 25,
                      padding: 2,
                    },
                    width: "900px",
                    minBodyHeight: "400px",
                    maxBodyHeight: "400px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -0,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
          </div>
        </div> */}
      </div>
    </>
  );
}
export default TaskAssignRequisition;
