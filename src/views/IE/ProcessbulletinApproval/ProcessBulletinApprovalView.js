import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import Alert from "@material-ui/lab/Alert";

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
require("../Processbulletin/styles.css");

function ProcessBulletinApprovalView() {
  //////////////////////////////////Master//////////////////////////////////////////////////
  const history = useHistory();

  const { Id } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);
  const [masterId, setmasterId] = useState(); //table data
  // const [buttonText, setButtonText] = useState("Update");
  // const [amndText, setAmndText] = useState("Amendment");

  // const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [selectStyle, setselectStyle] = useState({});
  const [selectOperation, setselectOperation] = useState({});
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
    comments: "",
    active: "",
  };
  const [editdata, seteditdata] = useState(initialValue);

  const [buyerValue, setbuyerValue] = useState({});
  const [seasonValue, setSeasonValue] = useState({});

  useEffect(() => {
    loadMachine();
    loadOperation();
    GetMasterByID();
    GetDetsilsByID();
  }, [Id]);
  const GetMasterByID = async () => {
    const result = await instance.post(`ProcessBulletIn/GetMasterByID/${
      encodeURIComponent(Id)}`);
    //debugger
    setmasterId(Id);
    seteditdata(result.data.res);
    var buyer_id = result.data.res.buyerId;
    var buyer_name = result.data.res.buyerName;

    var season_id = result.data.res.seasonid;
    var season_name = result.data.res.seasonName;

    var style_id = result.data.res.styleId;
    var style_name = result.data.res.styleName;
    var item_id = result.data.res.itemId;
    var item_name = result.data.res.itemName;

    var operation_id = result.data.res.operationId;
    var operation_name = result.data.res.operationName;

    setUpdateSMV(result.data.res.smv);
    //debugger;
    setbuyerValue({ value: buyer_id, label: buyer_name });
    setSeasonValue({ value: season_id, label: season_name });
    setselectStyle({ value: style_id, label: style_name });
    setselectOperation({ value: operation_id, label: operation_name });
    setselectItem({ value: item_id, label: item_name });
    instance
      .post(`Common/GetDropDownStylebyBuyerId/${buyer_id}`)
      .then((res) => setStyleValue(res.data.res));
    instance
      .post(`Common/GetDropDownItemByStyleId/${
        encodeURIComponent(style_id)}`)
      .then((res) => setItemValue(res.data.res));
    instance
      .post(
        `Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${
          encodeURIComponent(buyer_id)}/${
            encodeURIComponent(style_id)}/${
                encodeURIComponent(item_id)}`
      )
      .then((res) => setAmendmentValue(res.data.res));
  };
  // const GetMasterByIDForAmnd = async (mId) => {
  //     const result = await instance.post(`ProcessBulletIn/GetMasterByID/${mId}`);
  //     setmasterId(Id);
  //     seteditdata(result.data.res);
  //     var buyer_id = result.data.res.buyerId;
  //     var buyer_name = result.data.res.buyerName;
  //     var style_id = result.data.res.styleId;
  //     var style_name = result.data.res.styleName;
  //     var item_id = result.data.res.itemId;
  //     var item_name = result.data.res.itemName;
  //     setUpdateSMV(result.data.res.smv);
  //     //debugger;
  //     setbuyerValue({ value: buyer_id, label: buyer_name });
  //     setselectStyle({ value: style_id, label: style_name });
  //     setselectItem({ value: item_id, label: item_name });
  //     instance
  //         .post(`Common/GetDropDownStylebyBuyerId/${buyer_id}`)
  //         .then((res) => setStyleValue(res.data.res));
  //     instance
  //         .post(`Common/GetDropDownItemByStyleId/${style_id}`)
  //         .then((res) => setItemValue(res.data.res));
  //     instance
  //         .post(`Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${buyer_id}/${style_id}/${item_id}`)
  //         .then((res) => setAmendmentValue(res.data.res));

  // };

  const GetDetsilsByIDForAmnd = async (mId) => {
    const result = await instance.post(`ProcessBulletIn/GetDetsilsByID/${
      encodeURIComponent(mId)}`);
    setDataGrid(result.data.res);
  };
  const GetDetsilsByID = async () => {
    const result = await instance.post(`ProcessBulletIn/GetDetsilsByID/${
      encodeURIComponent(Id)}`);
    setDataGrid(result.data.res);
  };
  const loadMachine = () => {
    return instance.post("Common/GetDropDownMachine").then((res) => {
      //  debugger

      var ParseData = res.data.res;
      setmachineData(ParseData);
    });
  };

  const loadOperation = () => {
    return instance.post("Common/GetDropDownOperation").then((res) => {
      //debugger
      var ParseData = res.data.res;
      //  ParseData.map((c) =>{
      //   setoperationData.push(c.label);
      //  });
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
      pathname: "/ie/stylebulletinapproval/stylebulletinapproval-list",
    });
    reset();
  };
  // const Amendment = () => {

  //     confirmAlert({
  //         customUI: ({ onClose }) => {
  //             return (
  //                 <div className="alert alert-info">
  //                     <h1>Are you sure?</h1>
  //                     <p>You want to Amendment this record?</p>
  //                     <button className="btn btn-danger" onClick={onClose}>
  //                         No
  //         </button>{" "}
  //                     <button
  //                         className="btn btn-success"
  //                         onClick={() => {
  //                             editdata.isApproved = 0;
  //                             var fdata = { ...globalValue, id: masterId };
  //                             var upmasterId = "";
  //                             debugger;

  //                             instance
  //                                 .post("ProcessBulletIn/CreateUpdateMasterAmnd", JSON.stringify(fdata))
  //                                 .then((res) => {
  //                                     debugger;
  //                                     setAmndText(null);
  //                                     // toast.success("Amendment taken successful"),
  //                                     upmasterId = res.data.res;
  //                                     setmasterId(null);
  //                                     setmasterId(upmasterId);
  //                                     editdata.isApproved = 0;
  //                                     editdata.id = upmasterId;
  //                                     if (upmasterId) {
  //                                         history.push({
  //                                             pathname:
  //                                                 "/ie/stylebulletin/edit-stylebulletin/" + upmasterId,
  //                                         });
  //                                     }
  //                                 })
  //                                 .catch((error) => console.log(error));
  //                             onClose();
  //                         }}
  //                     >
  //                         Yes
  //         </button>
  //                 </div>
  //             );
  //         },
  //     });
  // };
  //console.log(editdata);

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
      .post(`Common/GetDropDownItemByStyleId/${
        encodeURIComponent(styleid)}`)
      .then((res) => setItemValue(res.data.res));
  };
  const handleChangeItem = (value) => {
    setSelectedAmendment({ label: "", value: "" });
    setAmendmentValue(null);

    var buyer_id = buyerValue.value;
    var style_id = selectStyle.value;
    var item_id = value;
    instance
      .post(
        `Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${
          encodeURIComponent(buyer_id)}/${
            encodeURIComponent(style_id)}/${
                encodeURIComponent(item_id)}`
      )
      .then((res) => setAmendmentValue(res.data.res));
  };

  const onInputChange = (e) => {
    //debugger;
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    //   console.log(editdata);
  };
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  // function resetForm(e) {
  //     e.preventDefault();

  //     reset();
  //     setDataGrid([]);
  //     setbuyerValue({});
  //     setselectStyle({});
  //     setselectItem({});
  //     seteditdata({});
  //     setStyleValue(null)

  // }
  // console.log(selectedBuyer);

  const onSubmit = async () => {
    var data = getValues();
    //debugger
    editdata.id = masterId;
    // editdata.smv = updateSMV === undefined || updateSMV === "" ? null : updateSMV;

    // editdata.sam = data.sam === undefined || data.sam === "" ? null : data.sam;
    // editdata.efficiency =
    //     data.efficiency === undefined || data.efficiency === ""
    //         ? null
    //         : data.efficiency;
    // editdata.standerdTGT =
    //     data.standerdTGT === undefined || data.standerdTGT === ""
    //         ? null
    //         : data.standerdTGT;
    // editdata.allocatedOP =
    //     data.allocatedOP === undefined || data.allocatedOP === ""
    //         ? null
    //         : data.allocatedOP;
    editdata.comments =
      data.comments === undefined || data.comments === ""
        ? null
        : data.comments;
    // var feditData = {
    //     ...editdata,
    //     buyerId: buyerValue.value,
    //     styleId: selectStyle.value,
    //     itemId: selectItem.value,
    // };
    var feditData = { ...editdata };
    var fdata = { ...feditData, ...globalValue };
    fdata.ischeck = 1;
    //console.log(fdata);
    debugger;
    await instance
      .post("ProcessBulletIn/GetMasterApprovalByID", fdata)
      .then(
        (res) => (
          // setButtonText("Updated"),
          toast.success("Approved"), setmasterId(res.data.res)
        )
      )
      .catch((error) => console.log(error));
    backToList();
  };
  ///////////////////////////////////////////////////////////////////////////////
  const [dataGrid, setDataGrid] = useState([]); //table data

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Part Number",
      field: "partcode",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={
              props.rowData.partcode ? props.rowData.partcode : props.partcode
            }
            onChange={(e) => {
              // debugger;
              props.onChange(e.target.value);
              var Sdata = { ...props.rowData };
              var newArr = [];
              dataGrid.map((c) => {
                if (parseInt(c.partcode) === parseInt(e.target.value)) {
                  newArr.push(c);
                }
                return 0;
              });
              // debugger;
              Sdata.partcode = e.target.value;
              Sdata.partname = newArr[0] ? newArr[0].partname : "";
              var index = newArr.length + 1;
              Sdata.process_index =
                e.target.value + "." + (index > 9 ? index : "0" + index);
              props.onRowDataChange(Sdata);
            }}
            readOnly={props.rowData.partcode}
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
          <input
            style={inputStyle}
            defaultValue={
              props.rowData.process_index
                ? props.rowData.process_index
                : props.process_index
            }
            onChange={(e) => props.onChange(e.target.value)}
            readOnly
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
      title: "Operation",
      field: "operation",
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
            options={operData}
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
              console.log(value);
            }}
            style={{ width: 130 }}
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
            options={machineData}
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
      title: "FootPresser",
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
      title: "FolderGauge",
      field: "folderGauge",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.folderGauge
                ? props.rowData.folderGauge
                : props.folderGauge
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "NeedleGauge",
      field: "needleGauge",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.needleGauge
                ? props.rowData.needleGauge
                : props.needleGauge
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
  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label">Buyer:</label>
                <div className="col-md-7 ">{buyerValue.label}</div>
              </div>
              <div className="row form-group">
                <label className="col-md-5 control-label">Season:</label>
                <div className="col-md-7 ">{seasonValue.label}</div>
              </div>
              <div className="row form-group">
                <label className="col-md-5 control-label">Style:</label>
                <div className="col-md-7 ">{selectStyle.label}</div>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label">GMT.Type:</label>
                <div className="col-md-7 ">{selectItem.label}</div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label">F-SMV:</label>
                <div className="col-md-7 ">{updateSMV}</div>
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label">Operation:</label>
                <div className="col-md-7 ">{selectOperation.label}</div>
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5  control-label">SAM:</label>
                <div className="col-md-7 ">{editdata.sam}</div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label">Efficiency:</label>
                <div className="col-md-7 ">{editdata.efficiency}</div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-5 control-label">
                  Standard Target:
                </label>
                <div className="col-md-7 ">{editdata.standerdTGT}</div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label">
                  Allocated Operator:
                </label>
                <div className="col-md-7 ">{editdata.allocatedOP}</div>
              </div>
            </div>
          </div>
        </div>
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
            title="Process Bulletin Details"
            columns={columns}
            data={dataGrid}
            icons={tableIcons}
            options={{
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "12px",
              },
              maxBodyHeight: "500px",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid>

      {/* <div className="row form-group m-4"> */}

      <ul className="list-inline mt-4 pull-right">
        <li className="list-inline-item">
          <label className="col-md-auto text-dark">Remarks: </label>
        </li>
        <li className="list-inline-item">
          {/* <div className="col-md-6"> */}
          <textarea
            type="text"
            // style={inputStyle}
            name="comments"
            placeholder="Enter Approval Remarks"
            rows="3"
            cols="40"
            // onChange={onInputChange}
            ref={register}
          />
          {/* </div> */}
        </li>
        <li className="list-inline-item">
          <button
            type="button"
            onClick={onSubmit}
            className="btn btn-primary"
            data-toggle="tooltip"
            data-placement="top"
            title="Approve"
          >
            <i className="fa fa-floppy-o"></i> Approve
          </button>
        </li>
        <li className="list-inline-item">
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
        </li>
      </ul>

      {/* <div className="col-md-6"></div>
                <div className="col-md-6">
                    <div className="row">
                        <label className="col-md-auto text-dark">Remarks:</label>
                        <div className="col-md-6">
                            <textarea
                                type="text"
                                // style={inputStyle}
                                name="remarks"
                                placeholder="Enter Remarks"
                                rows="3" cols="40"
                                // onChange={onInputChange}
                                ref={register}
                            />
                        </div>
                        <div className="col-md-4">
                            <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-floppy-o"></i> Approve</button>
                            <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                        </div>
                    </div> */}

      {/* </div> */}
      {/* </div> */}
    </div>
  );
}

export default ProcessBulletinApprovalView;
