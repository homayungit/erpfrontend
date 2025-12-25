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
function EditProcessBulletin() {
  //////////////////////////////////Master//////////////////////////////////////////////////
  const history = useHistory();
  const inputRef = useRef(null);
  if (localStorage.getItem("reloads") == null) {
    debugger;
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
    debugger;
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

  // const [selectedBuyer, setSelectedBuyer] = useState(null);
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
    // loadOperation(itemValue.itemId);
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

    // console.log(editdata);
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
    debugger;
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
    debugger;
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
    //debugger;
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

  const GetMasterByIDForAmnd = async (mId) => {
    const result = await instance.post(
      `ProcessBulletIn/GetMasterByID/${encodeURIComponent(mId)}`
    );
    setmasterId(Id);
    seteditdata(result.data.res);
    var buyer_id = result.data.res.buyerId;
    var buyer_name = result.data.res.buyerName;
    var style_id = result.data.res.styleId;
    var style_name = result.data.res.styleName;
    var item_id = result.data.res.itemId;
    var item_name = result.data.res.itemName;
    setUpdateSMV(result.data.res.smv);
    //debugger;
    setbuyerValue({ value: buyer_id, label: buyer_name });
    setselectStyle({ value: style_id, label: style_name });
    setselectItem({ value: item_id, label: item_name });
    instance
      .post(`Common/GetDropDownStylebyBuyerId/${buyer_id}`)
      .then((res) => setStyleValue(res.data.res));
    instance
      .post(`Common/GetDropDownItemByStyleId/${encodeURIComponent(style_id)}`)
      .then((res) => setItemValue(res.data.res));
    instance
      .post(
        `Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${encodeURIComponent(
          buyer_id
        )}/${encodeURIComponent(style_id)}/${encodeURIComponent(item_id)}`
      )
      .then((res) => setAmendmentValue(res.data.res));
  };

  const GetDetsilsByIDForAmnd = async (mId) => {
    const result = await instance.post(
      `ProcessBulletIn/GetDetsilsByID/${encodeURIComponent(mId)}`
    );
    setDataGrid(result.data.res);
  };
  const GetDetsilsByID = async () => {
    const result = await instance.post(
      `ProcessBulletIn/GetDetsilsByID/${encodeURIComponent(Id)}`
    );
    debugger;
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
  // handle selection
  var objMachine = machineData.reduce(function (acc, cur, i) {
    acc[cur.value] = cur.label;

    return acc;
  }, {});
  const backToList = () => {
    history.push({
      pathname: "/ie/stylebulletin/stylebulletin-list",
    });
    reset();
    setTotalProcessSMV(0);
  };
  const Amendment = () => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-info">
            <h1>Are you sure?</h1>
            <p>You want to Amendment this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                editdata.isApproved = 0;
                var fdata = { ...globalValue, id: masterId };
                var upmasterId = "";

                instance
                  .post(
                    "ProcessBulletIn/CreateUpdateMasterAmnd",
                    JSON.stringify(fdata)
                  )
                  .then((res) => {
                    setAmndText(null);
                    // toast.success("Amendment taken successful"),
                    upmasterId = res.data.res;
                    setmasterId(null);
                    setmasterId(upmasterId);
                    editdata.isApproved = 0;
                    editdata.id = upmasterId;
                    if (upmasterId) {
                      history.push({
                        pathname:
                          "/ie/stylebulletin/edit-stylebulletin/" + upmasterId,
                      });
                    }
                  })
                  .catch((error) => console.log(error));
                onClose();
              }}
            >
              Yes
            </button>
          </div>
        );
      },
    });
  };

  ///-----Dropdown Load
  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => res.data.res);
  };
  const loadItemOptions = () => {
    return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
  };
  // handle selection

  const handleChangeBuyer = (value) => {
    //console.log(value);
    setselectStyle({ value: "", label: "" });
    setStyleValue(null);
    setItemValue(null);
    setUpdateSMV(0);
    setSelectedAmendment({ value: "", label: "" });
    setAmendmentValue(null);
    setselectItem({ label: "", value: "" });
    var id = value;
    instance
      .post(`Common/GetDropDownStylebyBuyerId/${id}`)
      .then((res) => setStyleValue(res.data.res));
  };
  const handleChangeStyle = (value) => {
    // console.log(value);
    setselectItem({ label: "", value: "" });
    setItemValue(null);
    setUpdateSMV(0);
    setSelectedAmendment({ value: "", label: "" });
    setAmendmentValue(null);
    var styleid = value;
    instance
      .post(`Common/GetDropDownItemByStyleId/${encodeURIComponent(styleid)}`)
      .then((res) => setItemValue(res.data.res));
  };

  // const handleChangeItem = (value) => {
  //   setSelectedAmendment({ label: "", value: "" });
  //   setAmendmentValue(null);

  //   var buyer_id = buyerValue.value;
  //   var style_id = selectStyle.value;
  //   var item_id = value;
  //   instance
  //     .post(
  //       `Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${buyer_id}/${style_id}/${item_id}`
  //     )
  //     .then((res) => setAmendmentValue(res.data.res));
  // };

  const handleChangeItem = (value) => {
    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });
    var styleid = selectStyle.value;
    var itemid = value;
    return instance
      .post(
        `Common/get_operation_List_by_Style_Item/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(itemid)}`
      )
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });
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
    const formData = new FormData();
    var userid = globalValue.userid;
    var adloginid = globalValue.adloginid;
    formData.append("id", values.id);
    formData.append("styleId", values.styleId);
    formData.append("styleName", values.styleName);
    formData.append("frontImageName", values.frontImageName);
    formData.append("frontImageSrc", values.frontImageSrc);
    formData.append("frontImageFile", values.frontImageFile);
    formData.append("backImageName", values.backImageName);
    formData.append("backImageSrc", values.backImageSrc);
    formData.append("backImageFile", values.backImageFile);

    formData.append("userid", userid);
    formData.append("adloginid", adloginid);
    var data = getValues();
    editdata.target1 = updateTarget1 === undefined ? 0 : updateTarget1;
    editdata.target2 = updateTarget2 === undefined ? 0 : updateTarget2;
    editdata.target3 = updateTarget3 === undefined ? 0 : updateTarget3;
    editdata.target4 = updateTarget4 === undefined ? 0 : updateTarget4;
    editdata.target5 = updateTarget5 === undefined ? 0 : updateTarget5;

    editdata.id = editdata.id ? editdata.id : masterId;
    editdata.smv =
      updateSMV === undefined || updateSMV === "" ? null : updateSMV;

    editdata.sam = data.sam === undefined || data.sam === "" ? null : data.sam;
    editdata.efficiency =
      data.efficiency === undefined || data.efficiency === ""
        ? null
        : data.efficiency;
    editdata.standerdTGT =
      data.standerdTGT === undefined || data.standerdTGT === ""
        ? null
        : data.standerdTGT;
    editdata.allocatedOP =
      data.allocatedOP === undefined || data.allocatedOP === ""
        ? null
        : data.allocatedOP;
    var feditData = {
      ...editdata,
      buyerId: buyerValue.value,
      styleId: selectStyle.value,
      itemId: selectItem.value,
      styleSizeId: selectedSize.value,
      operationId: selectedOperation.value,
      sizeName: selectedSize.label,
    };
    var fdata = { ...feditData, ...globalValue };
    fdata.ischeck = 1;
    data.version = selectedVersion.label;
    data.seasonid = selectedSeason.value ? selectedSeason.value : 0;

    //console.log(fdata);

    await instance
      .post("ProcessBulletIn/CreateUpdateMaster", fdata)
      .then((res) => {
        setButtonText("Updated");
        toast.success("Updated");
        setmasterId(res.data.res);
        instance
          // "ProcessBulletIn/CreateUpdateMaster"
          .post("ProcessBulletIn/CreateUpdateImage", formData)
          .then((res) => {
            debugger;
            console.log(res.data.res);
            setValues({
              id: res.data.res[0].id,
              styleId: res.data.res[0].styleId,
              styleName: res.data.res[0].styleName,

              frontImageSrc: ImageBaseURL + res.data.res[0].frontImageSrc,

              backImageSrc: ImageBaseURL + res.data.res[0].backImageSrc,
            });
          })
          .catch((err) => {
            //setmenus({});
          });
      })
      .catch((error) => console.log(error));
  };
  ///////////////////////////////////////////////////////////////////////////////
  const [dataGrid, setDataGrid] = useState([]); //table data
  const [maxPartCode, setMaxPartCode] = useState("");

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Part Number",
      field: "partcode",

      cellStyle: {
        marginLeft: 0,
        MarginRight: 0,
        textAlign: "center",
      },
      headerStyle: {
        marginLeft: 0,
        MarginRight: 0,
        textAlign: "center",
      },

      editComponent: (props) => {
        return (
          <input
            ref={inputRef}
            type="number"
            style={inputStyle}
            value={
              props.rowData.partcode ? props.rowData.partcode : props.partcode
            }
            onChange={(e) => {
              props.onChange(e.target.value);
              var Sdata = { ...props.rowData };
              var newArr = [];
              dataGrid.map((c) => {
                if (parseInt(c.partcode) === parseInt(e.target.value)) {
                  newArr.push(c);
                }
                return 0;
              });

              const maxPartcode = Math.max(
                ...dataGrid.map((item) => item.partcode)
              );
              Sdata.partcode =
                maxPartcode >= parseInt(e.target.value) ? e.target.value : "";
              Sdata.partname = newArr[0] ? newArr[0].partname : "";
              var index = newArr.length + 1;
              Sdata.process_index =
                maxPartcode >= parseInt(e.target.value)
                  ? e.target.value + "." + (index > 9 ? index : "0" + index)
                  : "";
              setMaxPartCode(Sdata.process_index);
              props.onRowDataChange(Sdata);
              setTimeout(() => inputRef.current?.focus(), 0);
            }}
            //readOnly={props.rowData.partcode}
          />
        );
      },
    },
    {
      title: "Part Name",
      field: "partname",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.partname ? props.rowData.partname : props.partname
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "ProcessIndex",
      field: "process_index",
      editComponent: (props) => {
        return (
          <div>
            {!props.rowData.id ? (
              <div>
                {props.rowData.process_index && (
                  <div style={{ paddingTop: "0px" }}>
                    {"ProcessIndex : " + props.rowData.process_index}
                  </div>
                )}
                <div>
                  <input
                    type="number"
                    style={inputStyle}
                    readOnly={!props.rowData.partcode}
                    onChange={(e) => {
                      props.onChange(e.target.value);
                      let input = e.target.value;
                      let [maxinteger, maxdecimal] = maxPartCode.split(".");
                      if (
                        !input ||
                        parseInt(maxdecimal) < parseInt(input) ||
                        parseInt(input) <= 0
                      ) {
                        props.rowData.process_index = maxPartCode;
                        props.onRowDataChange(props.rowData);
                        return;
                      }
                      props.rowData.process_index =
                        maxinteger +
                        "." +
                        (parseInt(input) > 9
                          ? parseInt(input)
                          : "0" + parseInt(input));
                      props.onRowDataChange(props.rowData);
                    }}
                  />
                </div>
              </div>
            ) : (
              <input
                style={inputStyle}
                defaultValue={props.rowData.process_index}
                readOnly
              />
            )}
          </div>
        );
      },
    },
    {
      title: "Stitch Class",
      field: "stitch_class",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.stitch_class
                ? props.rowData.stitch_class
                : props.stitch_class
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Seam Class",
      field: "class_name",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.class_name
                ? props.rowData.class_name
                : props.class_name
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "ISO Number",
      field: "iso_number",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.iso_number
                ? props.rowData.iso_number
                : props.iso_number
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Operation",
      field: "operation",
      cellStyle: {
        width: 250,
        minWidth: 250,
      },
      headerStyle: {
        width: 250,
        minWidth: 250,
      },
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            //debugger
            defaultValue={{
              value: 0,
              label: props.rowData.operation ? props.rowData.operation : "",
            }}
            value={{
              value: 0,
              label: props.rowData.operation ? props.rowData.operation : "",
            }}
            options={operData ? operData : null}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();
                props.onChange(
                  e.target.value === 0 ? e.target.innerText : e.target.value
                );
                var Sdata = { ...props.rowData };
                var operation =
                  e.target.value === 0 ? e.target.innerText : e.target.value;
                Sdata.operation = operation === undefined ? null : operation;
                props.onRowDataChange(Sdata);
              }
              console.clear();
            }}
            onInputChange={(e, value) => {
              var Sdata = { ...props.rowData };
              var oper = value;
              props.rowData.operation = oper;
              // console.log(value);
            }}
            style={{ width: 330 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },

    {
      title: "Machine",
      field: "machineName",
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            //debugger
            defaultValue={{
              value: props.rowData.machineId ? props.rowData.machineId : "",
              label: props.rowData.machineName ? props.rowData.machineName : "",
            }}
            value={{
              value: props.rowData.machineId ? props.rowData.machineId : "",
              label: props.rowData.machineName ? props.rowData.machineName : "",
            }}
            options={machineData ? machineData : []}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();

                var Sdata = { ...props.rowData };
                if (value) {
                  Sdata.machineId =
                    value.value === undefined ? null : value.value;
                  Sdata.machineName =
                    value.label === undefined ? null : value.label;
                } else {
                  Sdata.machineId = null;
                  Sdata.machineName = null;
                }
                props.onRowDataChange(Sdata);
              }
              debugger;
              console.clear();
            }}
            // onInputChange={(e, value) => {
            //   var Sdata = { ...props.rowData };
            //   var oper = value;
            //   props.rowData.operation = oper;
            //   console.log(value);
            // }}
            style={{ width: 130 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },

    {
      title: "F-SMV",
      field: "smv",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.rowData.smv ? props.rowData.smv : props.smv}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    {
      title: "Critical Process",
      field: "criticalProcess",
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            //debugger
            defaultValue={{
              // value: props.rowData.value ? props.rowData.value : "",
              value: 1,
              label: props.rowData.label ? props.rowData.label : "",
            }}
            value={{
              // value: props.rowData.value ? props.rowData.value : "",
              value: 1,
              label: props.rowData.label ? props.rowData.label : "",
            }}
            options={criticalProcessData}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();

                var Sdata = { ...props.rowData };
                if (value) {
                  Sdata.value = value.value === undefined ? null : value.value;
                  Sdata.label = value.label === undefined ? null : value.label;
                } else {
                  Sdata.riticalProcess = null;
                  Sdata.value = null;
                }
                props.onRowDataChange(Sdata);
              }
              console.clear();
            }}
            // onInputChange={(e, value) => {
            //   var Sdata = { ...props.rowData };
            //   var oper = value;
            //   props.rowData.operation = oper;
            //   console.log(value);
            // }}
            style={{ width: 130 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },

    {
      title: "Pressure Feet",
      field: "footPresser",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.footPresser
                ? props.rowData.footPresser
                : props.footPresser
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    {
      title: "Technical Attachment",
      field: "technicalAttachment",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.technicalAttachment
                ? props.rowData.technicalAttachment
                : props.technicalAttachment
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    {
      title: "Measurement",
      field: "measurement",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.measurement
                ? props.rowData.measurement
                : props.measurement
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },

    // {
    //   title: "FolderGauge",
    //   field: "folderGauge",
    //   editComponent: (props) => {
    //     return (
    //       <input
    //         type="text"
    //         style={inputStyle}
    //         defaultValue={
    //           props.rowData.folderGauge
    //             ? props.rowData.folderGauge
    //             : props.folderGauge
    //         }
    //         onChange={(e) => props.onChange(e.target.value)}
    //       />
    //     );
    //   },
    // },

    {
      title: "NeedleNumber",
      field: "needleNumber",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.needleNumber
                ? props.rowData.needleNumber
                : props.needleNumber
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.remarks ? props.rowData.remarks : props.remarks
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];
  //for error handling
  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  const handleRowUpdate = (newData, oldData, resolve) => {
    //debugger;
    let errorList = [];
    if (newData.partcode === "") {
      errorList.push("Please Enter Part Code");
    }
    if (newData.partname === "") {
      errorList.push("Please Enter Part name");
    }
    if (newData.process_index === "") {
      errorList.push("Please Enter Process Index");
    }
    if (newData.smv === "") {
      errorList.push("Please Enter Factory SMV");
    }

    if (errorList.length < 1) {
      newData.id = oldData.id;
      newData.criticalProcess = newData.label;
      newData.ischeck = 1;
      var Udata = { ...newData, ...globalValue };
      setTotalProcessSMV(
        parseFloat(totalProcessSMV) +
          parseFloat(newData.smv) -
          parseFloat(oldData.smv)
      );

      instance
        .post("ProcessBulletIn/CreateUpdateDetails", Udata)
        .then((res) => {
          // console.log(dataGrid);
          //  console.log(oldData);

          // debugger;
          const dataUpdate = [...dataGrid];
          const index = oldData.tableData.id;
          dataUpdate[index] = Udata;
          setDataGrid([...dataUpdate]);
          // console.log(dataGrid);
          //loadOperation(itemValue.itemId);
          console.clear();
          resolve();
          setIserror(false);
          setErrorMessages([]);
        })
        .catch((error) => {
          setErrorMessages(["Update failed! Server error"]);
          setIserror(true);
          resolve();
        });
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };

  const handleRowAdd = (newData, resolve) => {
    let errorList = [];
    if (
      newData.partcode === "" ||
      newData.partcode === "undefined" ||
      newData.partcode === undefined
    ) {
      errorList.push("Please Enter Part Code");
    }
    if (
      newData.partname === "" ||
      newData.partname === "undefined" ||
      newData.partname === undefined
    ) {
      errorList.push("Please Enter Part name");
    }
    if (
      newData.process_index === "" ||
      newData.process_index === "undefined" ||
      newData.process_index === undefined
    ) {
      errorList.push("Please Enter Process Index");
    }

    if (
      newData.smv === "" ||
      newData.smv === "undefined" ||
      newData.smv === undefined
    ) {
      errorList.push("Please Enter Factory SMV");
    }

    if (errorList.length < 1) {
      //no error

      // debugger;
      if (
        masterId === 0 ||
        masterId === undefined ||
        masterId === "undefined"
      ) {
        // debugger;
        setErrorMessages(["Insert Master Information First"]);
        setIserror(true);
        resolve();
      } else {
        newData.process_bulletin_id = masterId;
        // newData.process_bulletin_id=MasterID;

        newData.id = 0;
        newData.ischeck = 1;
        newData.isInMiddle =
          parseFloat(newData.process_index) === parseFloat(maxPartCode) ? 0 : 1;
        newData.criticalProcess = newData.label;
        var Ddata = { ...newData, ...globalValue };
        debugger;
        instance
          .post("ProcessBulletIn/CreateUpdateDetails", Ddata)
          .then((res) => {
            let dataToAdd = [...dataGrid];
            newData.id = res.data.res;
            dataToAdd.push(newData);
            setDataGrid(dataToAdd);
            //loadOperation(itemValue.itemId);
            setTotalProcessSMV(
              parseFloat(totalProcessSMV) + parseFloat(newData.smv)
            );
            console.clear();
            resolve();
            setErrorMessages([]);
            setIserror(false);
            GetDetsilsByID();
          })
          .catch((error) => {
            setErrorMessages(["Cannot add data. Server error!"]);
            setIserror(true);
            resolve();
          });
      }
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };

  // const handleRowDelete = async (oldData, resolve) => {
  //   // debugger;
  //   oldData.ischeck = 0;
  //   var DDdata = { ...oldData, ...globalValue };
  //   await instance
  //     .post("ProcessBulletIn/CreateUpdateDetails", DDdata)
  //     .then((res) => {
  //       const dataDelete = [...dataGrid];
  //       const index = oldData.tableData.id;
  //       dataDelete.splice(index, 1);
  //       setTotalProcessSMV(
  //         parseFloat(totalProcessSMV) - parseFloat(oldData.smv)
  //       );

  //       var newArr = [];
  //       dataDelete.map((c) => {
  //         if (parseInt(c.partcode) === parseInt(oldData.partcode)) {
  //           newArr.push(c);
  //         }
  //         return 0;
  //       });
  //       var newArrFinal = [];
  //       newArr.map((d, i) => {
  //         dataDelete.map((c) => {
  //           if (d.tableData.id === c.tableData.id) {
  //             // debugger;
  //             var ind = i + 1;
  //             d.process_index = d.partcode + "." + (ind > 9 ? ind : "0" + ind);
  //             newArrFinal.push(d);
  //             var idata = { ...d, ...globalValue };
  //             instance
  //               .post("ProcessBulletIn/CreateUpdateDetails", idata)
  //               .then((res) => {
  //                 // console.log(idata);
  //               });
  //           }
  //           return 0;
  //         });
  //         return 0;
  //       });
  //       // console.log("array", dataDelete);
  //       setDataGrid(dataDelete);
  //       resolve();
  //     })
  //     .catch((error) => {
  //       setErrorMessages(["Delete failed! Server error"]);
  //       setIserror(true);
  //       resolve();
  //     });
  //   GetDetsilsByID();
  // };

  const handleRowDelete = async (oldData, resolve) => {
    oldData.ischeck = 0;
    var DDdata = { ...oldData, ...globalValue };
    await instance
      .post("ProcessBulletIn/CreateUpdateDetails", DDdata)
      .then((res) => {
        if (parseInt(res.data.res) > 0) toast.success("Successfully Deleted !");
        else toast.error("Failed To Deleted !");
        resolve();
      })
      .catch((error) => {
        setErrorMessages(["Delete failed! Server error"]);
        setIserror(true);
        resolve();
      });
    GetDetsilsByID();
  };

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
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

          {/* <div className="col-lg-1 ">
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
                  {amndText ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={Amendment}
                      title="Amendment"
                      style={{ background: "darkblue", textIndent: "-5px" }}
                    >
                      <i className="fa fa-plus-circle"></i> {amndText}
                    </button>
                  ) : null}
                </div>
              </li>
            </ul>
          </div> */}

          {/* <div className="col-lg-2">
            <div className="row">
              <div className="col-lg-auto">
                <label className="control-label mt-2 ">Amendment:</label>
              </div>
              <div className="col-lg-7 col-md-7 col-sm-7">
                <Controller
                  control={control}
                  name="amnd"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={amendmentValue ? amendmentValue : []}
                      onChange={(value) => {
                        onChange(
                          (value.value, value.label, value.masterid),
                          setSelectedAmendment({
                            label: value.label,
                            value: value.value,
                          }),
                          setmasterId(value.masterid),
                          GetMasterByIDForAmnd(value.masterid),
                          GetDetsilsByIDForAmnd(value.masterid)
                        );
                      }}
                      value={{
                        label: selectedAmendment.label,
                        value: selectedAmendment.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div> */}

          <div className="col-lg-3 pt-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                  F-SMV:
                </label>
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
                    disabled={editdata.isApproved === 0 ? false : true}
                    // disabled={true}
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
                    // min="0"
                    // step="0.01"
                    // value={updateSMV}
                    onChange={onInputChange}
                    ref={register()}
                    defaultValue={editdata.sample}
                    disabled={editdata.isApproved === 0 ? false : true}
                    // readOnly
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
                    // min="0"
                    // step="0.01"
                    value={totalProcessSMV}
                    // onChange={onInputChange}
                    ref={register}
                    // readOnly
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
                          // Fixes the overlapping problem of the component
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        value={buyerValue}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        loadOptions={loadBuyerOptions}
                        onChange={(value) =>
                          onChange(
                            setbuyerValue(value),
                            handleChangeBuyer(value.value)
                          )
                        }
                        isDisabled={true}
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
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            setUpdateSMV(val.smv),
                            seteditdata({ ...editdata, ["smv"]: val.smv }),

                            setSelectedOperation({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedOperation.label,
                          value: selectedOperation.value,
                        }}
                        isDisabled={true}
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
                <label className="col-md-5 control-label required">
                  Season:
                </label>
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
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            handleChangeStyle(val.value),
                            setSelectedSeason({
                              label: val.label,
                              value: val.value,
                            }),
                            handleChangeBuyer(val.value)
                          )
                        }
                        value={{
                          label: selectedSeason.label,
                          value: selectedSeason.value,
                        }}
                        isDisabled={true}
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
                  {" "}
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
                    onChange={onInputChange}
                    ref={register({ required: true })}
                    defaultValue={editdata.allocatedMan}
                    disabled={editdata.isApproved === 0 ? false : true}
                    //rules={{ required: "Please Select" }}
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
                <label className="col-md-5 control-label required">
                  Style:
                </label>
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
                          // Fixes the overlapping problem of the component
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={styleValue ? styleValue : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            handleChangeStyle(val.value),
                            setselectStyle({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectStyle.label,
                          value: selectStyle.value,
                        }}
                        isDisabled={true}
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
                    onChange={onInputChange}
                    ref={register({ required: true })}
                    defaultValue={editdata.wMin}
                    disabled={editdata.isApproved === 0 ? false : true}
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
                        onChange={(value) => {
                          onChange(
                            (value.value, value.label, value.smv),
                            handleChangeItem(value.value),
                            setselectItem({
                              label: value.label,
                              value: value.value,
                            })
                            // setUpdateSMV(value.smv)
                          );
                        }}
                        value={selectItem}
                        defaultValue={{
                          value: selectItem.value,
                          label: selectItem.label,
                        }}
                        isDisabled={true}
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
                    onChange={onInputChange}
                    defaultValue={editdata.perDayWorkingHours}
                    ref={register({ required: true })}
                    disabled={editdata.isApproved === 0 ? false : true}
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

        {/* ----------------------- */}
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
                      // styles={{

                      //   menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      // }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={sizeBystyle ? sizeBystyle : []}
                      onChange={(val) => {
                        onChange(
                          (val.value, val.label),
                          // handleChangeStyle(val.value),
                          setSelectedSize({
                            label: val.label,
                            value: val.value,
                          })
                        );
                      }}
                      value={selectedSize}
                      defaultValue={{
                        label: selectedSize.label,
                        value: selectedSize.value,
                      }}
                      // isDisabled={editdata.isApproved === 0 ? false : true}
                      isDisabled={true}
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
              <label className="col-md-5  control-label required">
                Version:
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
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      value={selectedVersion}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      loadOptions={versionOption}
                      onChange={(value) => onChange(setbuyerValue(value))}
                      isDisabled={true}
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
                    disabled={editdata.isApproved === 0 ? false : true}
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
        {/* --------------- */}
      </form>
      <Grid container spacing={1}>
        <Grid item xs={12}>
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
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            data={dataGrid}
            // icons={tableIcons}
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
            editable={{
              onRowUpdate:
                editdata.isApproved === 0
                  ? (newData, oldData) =>
                      new Promise((resolve) => {
                        handleRowUpdate(newData, oldData, resolve);
                      })
                  : null,

              onRowAdd:
                editdata.isApproved === 0
                  ? (newData) =>
                      new Promise((resolve) => {
                        handleRowAdd(newData, resolve);
                      })
                  : null,
              onRowDelete:
                editdata.isApproved === 0
                  ? (oldData) =>
                      new Promise((resolve) => {
                        handleRowDelete(oldData, resolve);
                      })
                  : null,
            }}
          />
        </Grid>
        {/* <Grid item xs={3}></Grid> */}
      </Grid>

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
            style={{ backgroundColor: "#4285f4", color: "white" }}
            onClick={handleClose}
            variant="primary"
            // onClick={handleSaveLineData}
          >
            Add
          </Button>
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

export default EditProcessBulletin;
