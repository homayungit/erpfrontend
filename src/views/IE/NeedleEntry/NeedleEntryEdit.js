import React, { useState, useEffect, useContext, useRef } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import Alert from "@material-ui/lab/Alert";
import ImageBaseURL from "src/axios/ImageUrl";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { confirmAlert } from "react-confirm-alert";
import tableIcons from "src/views/table_mui/TableMui";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Table, Button, Upload } from "antd";
import { EditAttributesTwoTone } from "@material-ui/icons";
require("./styles.css");
function reload() {
  return window.location.reload();
}
function NeedleEntryEdit() {
  //////////////////////////////////Master//////////////////////////////////////////////////
  const history = useHistory();
  const inputRef = useRef(null);
  if (localStorage.getItem("reloads") == null) {
    localStorage.setItem("reloads", "Yes");
  } else {
    //localStorage.removeItem("reload");
  }
  if (localStorage.getItem("reloads") === "Yes") {
    reload();
    localStorage.removeItem("reloads");
    localStorage.setItem("reloads", "No");
  }
  const { Id } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const defaultImageSrc = "/img/Blank.jpg";
  const initValue = {
    id: 0,
    styleId: 0,
    styleName: "",
    frontImageName: "",
    frontImageSrc: defaultImageSrc,
    frontImageFile: null,
    backImageName: "",
    backImageSrc: defaultImageSrc,
    backImageFile: null,
  };
  const [values, setValues] = useState(initValue);

  const showFrontPreview = (e) => {
    if (e.target.files && e.target.files[0]) {
      let frontImageFile = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (x) => {
        setValues({
          ...values,
          frontImageFile,
          frontImageSrc: x.target.result,
        });
      };
      reader.readAsDataURL(frontImageFile);
    }
  };

  const showBackPreview = (e) => {
    if (e.target.files && e.target.files[0]) {
      let backImageFile = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (x) => {
        setValues({
          ...values,
          backImageFile,
          backImageSrc: x.target.result,
        });
      };
      reader.readAsDataURL(backImageFile);
    }
  };

  const globalValue = useContext(GlobalValue);
  const [masterId, setmasterId] = useState(); //table data
  const [buttonText, setButtonText] = useState("Update");
  const [amndText, setAmndText] = useState("Amendment");
  const [totalProcessSMV, setTotalProcessSMV] = useState(0);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [dataGrid, setDataGrid] = useState([]);
  const [selectStyle, setselectStyle] = useState({});
  const [styleValue, setStyleValue] = useState(null);
  const [selectItem, setselectItem] = useState({});
  const [operData, setoperData] = useState([]);
  const [machineData, setmachineData] = useState([]);
  const [updatedmasterId, setupdatedmasterId] = useState();
  const [itemValue, setItemValue] = useState(null);
  const [updateSMV, setUpdateSMV] = useState(0);
  const [selectedAmendment, setSelectedAmendment] = useState({
    label: "",
    value: "",
  });
  const [amendmentValue, setAmendmentValue] = useState(null);
  const [criticalProcessData, setcriticalProcessData] = useState([
    { label: "Yes", value: 1 },
    { label: "No", value: 2 },
  ]);
  //Size
  const [sizeBystyle, setSizeBystyle] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });
  // const [selectedSize, setSelectedSize] = useState({});

  // Modle
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);

  //Modle Validation
  const [allocatedManVal, setAllocatedManVal] = useState(false);
  const [allocatedHourVal, setAllocatedHourVal] = useState(false);
  const [updateTarget1, setupdateTarget1] = useState(0);
  const [updateTarget2, setupdateTarget2] = useState(0);
  const [updateTarget3, setupdateTarget3] = useState(0);
  const [updateTarget4, setupdateTarget4] = useState(0);
  const [updateTarget5, setupdateTarget5] = useState(0);

  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState();

  const [versionOption, setVersionOption] = useState(null);
  const [selectedVersion, setSelectedVersion] = useState({
    label: "",
    value: "",
  });

  var initialValue = {
    id: "",
    effectiveDate: "",
    buyerId: "",
    buyerName: "",
    styleId: "",
    styleName: "",
    itemId: "",
    itemName: "",
    smv: "",
    isApproved: "",
    active: "",
    workinghour: 0,
  };
  const [editdata, seteditdata] = useState(initialValue);

  const [buyerValue, setbuyerValue] = useState({});

  useEffect(() => {
    loadMachine();
    GetMasterByID();
    GetDetsilsByID();
  }, [Id]);

  const handleShow = () => {
    setShow(true);
  };

  const ontarget5 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget5(
      (
        (parseFloat(editdata.allocatedMan) *
          parseFloat(editdata.wMin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );
  };

  const ontarget1 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget1(
      (
        (parseFloat(editdata.allocatedMan) *
          parseFloat(editdata.wMin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );
  };

  const ontarget2 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget2(
      (
        (parseFloat(editdata.allocatedMan) *
          parseFloat(editdata.wMin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );
  };

  const ontarget3 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget3(
      (
        (parseFloat(editdata.allocatedMan) *
          parseFloat(editdata.wMin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );
  };

  const ontarget4 = (e) => {
    var newSMV = editdata.smv === undefined ? updateSMV : editdata.smv;
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    setupdateTarget4(
      (
        (parseFloat(editdata.allocatedMan) *
          parseFloat(editdata.wMin) *
          (parseFloat(e.target.value) / 100)) /
        parseFloat(newSMV)
      ).toFixed(0)
    );
  };

  const GetMasterByID = async () => {
    const result = await instance.post(
      `ProcessBulletIn/GetMasterByID/${encodeURIComponent(Id)}`
    );
    setmasterId(Id);
    seteditdata(result.data.res);

    var buyer_id = result.data.res.buyerId;
    var buyer_name = result.data.res.buyerName;
    var style_id = result.data.res.styleId;
    var style_name = result.data.res.styleName;

    var season_id = result.data.res.seasonId;
    var season_name = result.data.res.seasonName;

    var item_id = result.data.res.itemId;
    var item_name = result.data.res.itemName;

    var size_id = result.data.res.styleSizeId;
    var size_name = result.data.res.sizeName;
    var operation_name = result.data.res.operationName;
    var operation_id = result.data.res.operationId;
    setUpdateSMV(result.data.res.smv);

    setValues({
      id: result.data.res.imageId,
      styleId: style_id,
      styleName: style_name,

      frontImageSrc: ImageBaseURL + result.data.res.frontImageSrc,

      backImageSrc: ImageBaseURL + result.data.res.backImageSrc,
    });
    setupdateTarget1(result.data.res.target1);
    setupdateTarget2(result.data.res.target2);
    setupdateTarget3(result.data.res.target3);
    setupdateTarget4(result.data.res.target4);
    setupdateTarget5(result.data.res.target5);
    //
    setbuyerValue({ value: buyer_id, label: buyer_name });
    setselectStyle({ value: style_id, label: style_name });
    setselectItem({ value: item_id, label: item_name });
    setSelectedSize({ value: size_id, label: size_name });
    setSelectedOperation({ value: operation_id, label: operation_name });
    setSelectedSeason({ value: season_id, label: season_name });

    setSelectedVersion({
      value: result.data.res.version,
      label: result.data.res.version,
    });

    //setSelectedSize({ value: 'Unique', label: 'Unique' });

    instance
      .post(`Common/GetDropDownStylebyBuyerId/${buyer_id}`)
      .then((res) => setStyleValue(res.data.res));
    instance
      .post(`Common/GetDropDownItemByStyleId/${encodeURIComponent(style_id)}`)
      .then((res) => {
        setItemValue(res.data.res);
        loadOperation(res.data.res[0].itemId);
      });
    instance
      .post(
        `Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${encodeURIComponent(
          buyer_id
        )}/${encodeURIComponent(style_id)}/${encodeURIComponent(item_id)}`
      )
      .then((res) => setAmendmentValue(res.data.res));

    instance
      .post(
        `Common/get_operation_List_by_Style_Item/${encodeURIComponent(
          style_id
        )}/${encodeURIComponent(item_id)}`
      )
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });

    setSizeBystyle([]);
    instance
      .post(`ProductionOrder/PpSizeByStyleId/${encodeURIComponent(style_id)}`)
      .then((res) => {
        var Styledata = res.data.res;
        Styledata.forEach((element) => {
          element.value = element.stylesizeid;
          element.label = element.sizename;
        });

        setSizeBystyle(Styledata);
      })

      .catch((err) => {
        console.log(err);
      });
  };

  const GetDetsilsByID = async () => {
    const result = await instance.post(
      `ProcessBulletIn/GetDetsilsByID/${encodeURIComponent(Id)}`
    );

    setDataGrid(result.data.res);
    var array = result.data.res;
    setTotalProcessSMV(
      parseFloat(
        array.reduce((total, array) => total + Number(array.smv), 0)
      ).toFixed(2)
    );
    // -------- Total Processs -------
  };
  const loadMachine = () => {
    return instance.post("Common/GetDropDownMachine").then((res) => {
      //  debugger

      var ParseData = res.data.res;
      setmachineData(ParseData);
    });
  };

  const loadOperation = (value) => {
    return instance
      .post(`Common/GetDropDownOperation/${encodeURIComponent(value)}`)
      .then((res) => {
        var ParseData = res.data.res;

        setoperData(ParseData);
      });
  };

  const backToList = () => {
    history.push({
      pathname: "/ie/stylebulletin/stylebulletin-list",
    });
    reset();
    setTotalProcessSMV(0);
  };

  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => res.data.res);
  };

  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };

  const onInputChangeSMV = (e) => {
    setUpdateSMV(e.target.value);
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const onSubmit = async () => {
    var dataList = [];
    dataGrid.map((v) => {
      if (v.id > 0)
        dataList.push({
          id: v.id.toString(),
          needleNumber: v.needleNumber,
          ...globalValue,
        });
    });
    if (dataList.length > 0)
      await instance
        .post("ProcessBulletIn/CreateUpdateNeedle", JSON.stringify(dataList))
        .then((res) => {
          var val = res.data.res;
          if (parseInt(val) > 0) {
            toast.success("Successfully Saved !");
            GetDetsilsByID();
          } else {
            toast.error("Failed to Save !");
          }
        });
    else toast.error("List is Empty !");
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Part Number",
      field: "partcode",
    },
    {
      title: "Part Name",
      field: "partname",
    },
    {
      title: "ProcessIndex",
      field: "process_index",
    },
    {
      title: "Stitch Class",
      field: "stitch_class",
    },
    {
      title: "Seam Class",
      field: "class_name",
    },
    {
      title: "ISO Number",
      field: "iso_number",
    },
    {
      title: "NeedleNumber",
      field: "needleNumber",
      render: (row) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={row.needleNumber}
            onChange={(e) => {
              setDataGrid(
                dataGrid.map((v) =>
                  v.id === row.id ? { ...v, needleNumber: e.target.value } : v
                )
              );
            }}
          />
        );
      },
    },
    {
      title: "Operation",
      field: "operation",
    },

    {
      title: "Machine",
      field: "machineName",
    },

    {
      title: "F-SMV",
      field: "smv",
    },

    {
      title: "Critical Process",
      field: "criticalProcess",
    },

    {
      title: "Pressure Feet",
      field: "footPresser",
    },

    {
      title: "Technical Attachment",
      field: "technicalAttachment",
    },

    {
      title: "Measurement",
      field: "measurement",
    },
    {
      title: "Remarks",
      field: "remarks",
    },
  ];

  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  return (
    <div>
      <ToastLoad />
      <div className="row form-group">
        <div className="col-lg-3 ">
          <ul className="list-inline m-0 pull-left">
            <li className="list-inline-item  ">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "auto",
                  marginTop: "-25px",
                }}
              >
                {editdata.isApproved === 1 ? (
                  <button
                    type="button"
                    className="btn btn-success"
                    style={{ background: "#8071ce" }}
                  >
                    Approved
                  </button>
                ) : (
                  <button type="button" className="btn btn-warning">
                    Not Approved Yet
                  </button>
                )}
              </div>
            </li>
          </ul>
        </div>

        <div className="col-lg-3 pt-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5  control-label required">F-SMV:</label>
              <div className="col-md-7 ">
                <input
                  type="number"
                  style={inputStyle}
                  value={updateSMV}
                  name="smv"
                  min="0"
                  step="0.01"
                  onChange={onInputChangeSMV}
                  ref={register({ required: true })}
                  disabled
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="smv"
                    message="This is required"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 pt-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5  control-label">Sample:</label>
              <div className="col-md-7">
                <input
                  type="text"
                  style={inputStyle}
                  name="sample"
                  onChange={onInputChange}
                  ref={register()}
                  defaultValue={editdata.sample}
                  disabled
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 pt-2">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5  control-label">
                Total Process SMV:
              </label>
              <div className="col-md-7">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="sample"
                  value={totalProcessSMV}
                  disabled
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row ">
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5  control-label required">
                Buyer :
              </label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, name, ref }) => (
                    <AsyncSelect
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      value={buyerValue}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      loadOptions={loadBuyerOptions}
                      isDisabled
                    />
                  )}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-5 control-label required">
                Operation:
              </label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="operationddl"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={operationValue ? operationValue : []}
                      value={{
                        label: selectedOperation.label,
                        value: selectedOperation.value,
                      }}
                      isDisabled
                    />
                  )}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="operationddl" />
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5 control-label required">Season:</label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="styleId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={seasonOption ? seasonOption : []}
                      value={{
                        label: selectedSeason.label,
                        value: selectedSeason.value,
                      }}
                      isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="styleId" />
                </span>
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-5  control-label required">
                Allocated Man:
              </label>
              <div className="col-md-7 ">
                <input
                  type="number"
                  style={inputStyle}
                  name="allocatedman"
                  min="0"
                  step="0.01"
                  placeholder="Enter  Allocated Man"
                  ref={register({ required: true })}
                  defaultValue={editdata.allocatedMan}
                  disabled
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="allocatedman"
                    message="This is required"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5 control-label required">Style:</label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="styleId"
                  defaultValue={selectStyle}
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={styleValue ? styleValue : []}
                      value={{
                        label: selectStyle.label,
                        value: selectStyle.value,
                      }}
                      isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="styleId" />
                </span>
              </div>
            </div>
            <div className="row form-group ">
              <label className="col-md-5 control-label required">
                Working Min:
              </label>
              <div className="col-md-7 ">
                <input
                  type="number"
                  style={inputStyle}
                  name="wMin"
                  min="0"
                  step="0.01"
                  placeholder="Enter W.min."
                  ref={register({ required: true })}
                  defaultValue={editdata.wMin}
                  disabled
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="WMin"
                    message="This is required"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5  control-label required">
                GMT.Type:
              </label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="itemId"
                  render={({ onChange, value, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={itemValue ? itemValue : []}
                      value={selectItem}
                      defaultValue={{
                        value: selectItem.value,
                        label: selectItem.label,
                      }}
                      isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-5  control-label">Working Hour:</label>
              <div className="col-md-7 ">
                <input
                  type="number"
                  style={inputStyle}
                  name="perDayWorkingHours"
                  min="0"
                  step="0.01"
                  placeholder="Enter working hour"
                  defaultValue={editdata.perDayWorkingHours}
                  ref={register({ required: true })}
                  disabled
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="perDayWorkingHours"
                    message="This is required"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-3">
          <div className="row form-group">
            <label className="col-md-5 control-label required">Size:</label>
            <div className="col-md-7 ">
              <Controller
                control={control}
                name="styleId"
                defaultValue={selectStyle}
                render={({ onChange, value, label, name, ref }) => (
                  <Select
                    cacheOptions
                    defaultOptions
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    options={sizeBystyle ? sizeBystyle : []}
                    value={selectedSize}
                    defaultValue={{
                      label: selectedSize.label,
                      value: selectedSize.value,
                    }}
                    isDisabled
                  />
                )}
                rules={{ required: "Please Select" }}
              />

              <span style={{ color: "hotpink" }}>
                <ErrorMessage errors={errors} name="itemId" />
              </span>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="row form-group">
            <label className="col-md-5  control-label required">Version:</label>
            <div className="col-md-7 ">
              <Controller
                control={control}
                name="buyerId"
                render={({ onChange, value, name, ref }) => (
                  <AsyncSelect
                    cacheOptions
                    defaultOptions
                    styles={{
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    value={selectedVersion}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    loadOptions={versionOption}
                    isDisabled
                  />
                )}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-md-6 pull-right">
          <ul className="list-inline m-0 pull-right">
            <li className="list-inline-item">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "auto",
                  marginTop: "-25px",
                }}
              >
                <button
                  disabled={
                    editdata.allocatedMan && editdata.wMin ? false : true
                  }
                  onClick={() => handleShow()}
                  type="button"
                  style={{
                    backgroundColor: "rgb(224 156 12)",
                    height: "28px",
                    width: "203px",
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  Tgt & Eff
                </button>
              </div>
            </li>

            <li className="list-inline-item">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "auto",
                  marginTop: "-25px",
                }}
              >
                <button
                  type="button"
                  className="btn btn-primary"
                  id="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Update"
                  onClick={onSubmit}
                >
                  <i className="fa fa-floppy-o"></i> {buttonText}
                </button>
              </div>
            </li>
            <li className="list-inline-item">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "auto",
                  marginTop: "-25px",
                }}
              >
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div>
        {masterId && buyerValue.label && selectStyle.label ? (
          <span
            style={{
              color: "white",
              padding: "8px",
              fontFamily: "Arial",
              backgroundColor: "rgb(117 28 57)",
              textAlign: "right",
            }}
          >
            <u>
              {buyerValue.label} / {selectStyle.label}
            </u>
          </span>
        ) : (
          ""
        )}

        {iserror && (
          <Alert severity="error">
            {errorMessages.map((msg, i) => {
              return <div key={i}>{msg}</div>;
            })}
          </Alert>
        )}
      </div>

      <MaterialTable
        title="Process list"
        columns={columns}
        icons={tableIcons}
        data={dataGrid}
        style={{
          whiteSpace: "pre",
          overflowY: "auto",
          textOverflow: "ellipsis",
        }}
        localization={{
          toolbar: {
            exportCSVName: "Export Excel",
            exportPDFName: "Export PDF",
          },
        }}
        options={{
          exportButton: true,
          exportAllData: true,
          paging: false,
          headerStyle: {
            position: "sticky",
            top: "0",
            backgroundColor: "#3c8dbc",
            fontSize: "12px",
          },
          maxBodyHeight: 400,
          actionsColumnIndex: -1,
          addRowPosition: "first",
          overflowY: "scroll",
        }}
        // editable={{
        //   onRowUpdate:
        //     editdata.isApproved === 0
        //       ? (newData, oldData) =>
        //           new Promise((resolve) => {
        //             handleRowUpdate(newData, oldData, resolve);
        //           })
        //       : null,
        //   onRowAdd:
        //     editdata.isApproved === 0
        //       ? (newData) =>
        //           new Promise((resolve) => {
        //             handleRowAdd(newData, resolve);
        //           })
        //       : null,
        //   onRowDelete:
        //     editdata.isApproved === 0
        //       ? (oldData) =>
        //           new Promise((resolve) => {
        //             handleRowDelete(oldData, resolve);
        //           })
        //       : null,
        // }}
      />

      <Modal
        className="row form-group"
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header
          closeButton
          style={{ backgroundColor: "rgb(90 179 97 / 92%)" }}
        >
          <Modal.Title>
            Effeciency and Target
            {/* {ModalData.workstationpostionno} */}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Container>
            <Row>
              <Col xs={6} md={6} xl={6}>
                <table
                //  className="col-lg-6"
                >
                  <tr>
                    <th>Target</th>
                    <th>Effeciency(%)</th>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target1"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget1}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff1"
                        min="0"
                        step="0.01"
                        defaultValue={editdata.eff1}
                        onChange={ontarget1}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target2"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget2}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff2"
                        min="0"
                        step="0.01"
                        onChange={ontarget2}
                        defaultValue={editdata.eff2}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target3"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget3}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff3"
                        min="0"
                        step="0.01"
                        onChange={ontarget3}
                        defaultValue={editdata.eff3}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target4"
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                        value={updateTarget4}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff4"
                        min="0"
                        step="0.01"
                        onChange={ontarget4}
                        defaultValue={editdata.eff4}
                      />
                    </td>
                  </tr>
                  <tr className="tblStyleModal">
                    <td>
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="target5"
                        //  value="target5"
                        value={updateTarget5}
                        min="0"
                        step="0.01"
                        //  onChange={onInputChange}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={inputStyle}
                        name="eff5"
                        min="0"
                        step="0.01"
                        onChange={ontarget5}
                        defaultValue={editdata.eff5}
                      />
                    </td>
                  </tr>
                </table>
              </Col>
              <Col xs={6} md={6} xl={6}>
                <table>
                  <tr>
                    <th colSpan={2}>Upload Image</th>
                  </tr>
                  <tr style={{ height: "150px", width: "250px" }}>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <h4> Front Part </h4>
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control-file"
                        onChange={showFrontPreview}
                        id="frontImg"
                      />
                    </td>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <img
                        src={values.frontImageSrc}
                        className="card-img-top"
                      />
                    </td>
                  </tr>
                  <tr style={{ height: "150px", width: "250px" }}>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <h4> Back Part </h4>
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control-file"
                        onChange={showBackPreview}
                        id="backImg"
                      />
                    </td>
                    <td
                      style={{
                        backgroundColor: "white !important",
                        width: "75px",
                      }}
                    >
                      <img src={values.backImageSrc} className="card-img-top" />
                    </td>
                  </tr>
                </table>
              </Col>
            </Row>
          </Container>
        </Modal.Body>

        {/* ----------------------------- */}

        <Modal.Footer>
          <Button
            style={{ backgroundColor: "#ff3547", color: "white" }}
            variant="danger"
            onClick={handleClose}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default NeedleEntryEdit;
