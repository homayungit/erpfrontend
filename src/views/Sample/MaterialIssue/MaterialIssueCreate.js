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

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MaterialIssueCreate() {
  const { Id } = useParams();
  const [PatternId, setPatternId] = useState(null);

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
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
  const [newData, setNewData] = useState([]);
  const theme = useTheme();
  // first part
  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });

  const [gmtSizeModalSetup, setGmtSizeModalSetup] = useState(false);
  const [rollData, setRollData] = useState([]);
  const [rollRcvData, setRollRcvData] = useState([]);
  const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  //**************************** Fabric Requisition
  const [fabricData, setFabricData] = useState([]);
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image


  useEffect(() => {

    loadRequisition();
    GetByID();

  }, []);

  const addRollToList = () => {
    debugger
    var roll = [];

    rollData.forEach((element) => {

      if (parseInt(element.issueqty) > 0) {
        roll.push(element);

      }
    });
    setNewData((newData) => [...roll, ...newData]);

    setRollData([]);
    setGmtSizeModalSetup(false);
    const index = fabricData.findIndex((item) => rollData[0].MaterialReqDetailsId === item.MaterialReqDetailsId);
    fabricData.splice(index, 1);
  }

  const getRollList = (data) => {
    debugger
    setRollData([]);
    if (
      data.totalroll > 1 && data.tableData.checked == 1
    ) {
      setGmtSizeModalSetup(true);
      instance
        .post(`MaterialsReceive/get_rcvRollDetails_by_reqid/${encodeURIComponent(data.RequisitionId)}/${encodeURIComponent(data.ReqMasterId)}/${encodeURIComponent(data.materialreqdetailsid)}`)
        .then((res) => {
          debugger
          var result = JSON.parse(res.data.res);
          if (result.length > 0) {
            setRollRcvData(result);
            var addToRoll = [];

            for (var i = 0; i < result.length; i++) {
              addToRoll.push({
                id: 0,
                itemgroup: data.itemgroup,
                GarmentsColor: data.GarmentsColor,
                FabricItem: data.FabricItem,
                FabricColor: data.FabricColor,
                Quantity: result[i].Quantity,
                reqconsumption: data.reqconsumption,
                reqqty: data.reqqty,
                availableqty: result[i].availableqty,
                preissueqty: result[i].preissueqty,
                totalroll: 1,
                issueqty: null,
                ItemUom: data.ItemUom,
                materialrcvdetailsid: result[i].rcvDetailsid,
                materialreqdetailsid: result[i].MaterialReqDetailsId,
                rollno: result[i].rollno,
              })
            }

            setRollData(addToRoll)

          }


        });


    } else {
      toast.error("Please select all the required fields");
    }
  };



  const AddItemToList = () => {
    debugger;

    var datalist = [];
    var finalData = [...fabricData];
    var finalData2 = [...fabricData];
    // if (selectedSupplier.value && trackingNo && materialDate) {
    finalData2.forEach((element) => {
      if (
        element.tableData.checked == true &&
        parseFloat(element.issueqty) > 0
      ) {
        datalist.push(element);
        setNewData((newData) => [element, ...newData]);

        const index = fabricData.findIndex((item) => element.materialreqdetailsid === item.materialreqdetailsid);

        fabricData.splice(index, 1);
      }
    });
    // setNewData((newData) => [datalist, ...newData]);

    // } else {
    //   toast.warn("Please select a value and required fields");
    // }
  };


  const loadMerchantReqNo = (req, color) => {

    instance
      .post(`MaterialsReceive/get_merchantReqNo/${encodeURIComponent(req)}/${encodeURIComponent(color)}`)
      .then((res) => {
        debugger
        var result = res.data.res[0]
        setMerchantReqNo(result.label);

      });

  };

  const loadGarmentsColor = (reqid) => {
    setSelectedGmtColor({ value: 0, label: "" });
    instance
      .post(`MaterialsRequisition/get_materials_base_color/${encodeURIComponent(reqid)}`)
      .then((res) => {
        var color = res.data.res;
        color.unshift({ value: 0, label: "All Color" });

        setGmtColorOption(color);
        // style.unshift({ value: 0, label: "All Style For Common Item" });
      });
  };

  const postSaveFn = () => {
    var issuedate = new Date();
    if (materialDate &&
      newData.length > 0
    ) {
      var masterData = {};
      masterData.id = 0;
      masterData.issueno = selectedRequisition.label;
      masterData.requisitionid = fabricData[0].RequisitionId;
      masterData.merchantreqid = fabricData[0].ReqMasterId;
      masterData.issuedate = materialDate;
      masterData.detailsData = newData;

      const master = { ...masterData, ...globalValue };


      instance
        .post("MaterialsReceive/CreateUpdateMaterialIssue", JSON.stringify(master))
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
      toast.error("Please select all the Required fields");
    }
  };



  const loadRequisition = () => {
    instance
      .post("MaterialsReceive/get_sample_requisition_list")
      .then((res) => setRequisitionData(res.data.res));
  };



  const GetByID = async () => {
    debugger;
    return instance
      .post(`MaterialsReceive/get_materialissue_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        setSelectedRequisition({ label: result[0].requisitionno, value: result[0].requisitionid });
        setSelectedGmtColor({ label: result[0].colorname, value: result[0].colorid });
        // setMaterialDate(result[0].reqdate);
        setMerchantReqNo(result[0].merchantreqno);
        setFabricData(result[0].fabricDetails);
      });
  };

  // ********************Accessorise

  var rollcolumns = [
    {
      title: "SL",
      field: "sl",
      hidden: "true",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Roll No",
      field: "rollno",
    },
    {
      title: "Roll Qty",
      field: "Quantity",
    },

    {
      title: "Prv. Issue",
      field: "preissueqty",
    },

    {
      title: "Available",
      field: "availableqty",
    },

    {
      title: "Issue (Yds)",
      field: "issueqty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.issueqty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {

              // props.issueqty = e.target.value;
              // setRollData((rollData) => [...rollData]);

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = "";
              } else {
                if (
                  parseInt(e.target.value) > parseInt(props.availableqty)
                ) {
                  props.issueqty = 0;
                  e.target.value = 0;
                  setFabricData((rollData) => [...rollData]);
                  toast.error(
                    "Issue qty cannot be greater than available qty"
                  );
                } else {
                  value = e.target.value;
                  props.issueqty = parseInt(value);
                  setRollData((rollData) => [...rollData]);
                }
              }

            }}
          />
        );
      },
    },


  ];


  var Columns = [
    {
      title: "SL",
      field: "sl",
      filtering: false,
      // hidden:true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Item Group",
      field: "itemgroup",

    },
    {
      title: "GMT Color",
      field: "GarmentsColor",
    },
    {
      title: "Item",
      field: "FabricItem",
    },
    {
      title: "Itm. Color",
      field: "FabricColor",

    },
    {
      title: "Gmt. Qty",
      field: "Quantity",
      filtering: false,

    },
    {
      title: "Cons.",
      field: "reqconsumption",
      filtering: false,

    },

    {
      title: "Req. Qty",
      field: "reqqty",
      filtering: false,

    },
    {
      title: "Avl. Qty",
      field: "availableqty",
      filtering: false,

    },
    {
      title: "Prv. Issue",
      field: "preissueqty",
      filtering: false,

    },
    {
      title: "Ttl. Roll",
      field: "totalroll",
      filtering: false,

    },
    {
      title: "Issue Qty",
      field: "issueqty",
      filtering: false,
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <div className="form-group col-md-8">
              <input
                disabled={props.totalroll > 1 ? true : false}
                type="number"
                key={props.materialreqdetailsid}
                style={inputStyleTabColumn}
                defaultValue={
                  props.issueqty == 0 ? "" : props.issueqty
                }
                onChange={(e) => {
                  debugger
                  if (
                    e.target.value == "" ||
                    e.target.value == "undefined" ||
                    e.target.value == undefined
                  ) {
                    var value = "";
                  } else {
                    if (
                      parseInt(e.target.value) > parseInt(props.availableqty)
                    ) {
                      props.issueqty = 0;
                      e.target.value = 0;
                      setFabricData((fabricData) => [...fabricData]);
                      toast.error(
                        "Issue qty cannot be greater than available qty"
                      );
                    } else {
                      value = e.target.value;
                      props.issueqty = parseInt(value);
                      setFabricData((fabricData) => [...fabricData]);
                    }
                  }
                }}
              />
            </div>
            <div className="form-group col-md-4" >
              {props.totalroll > 1 && (

                <button
                  className="btn btn-info btn-sm"
                  onClick={(e) => {
                    getRollList(props);
                  }}
                >
                  <i className="fa fa-plus"></i>
                </button>
              )}

            </div>

          </div>
        );
      },
    },


    {
      title: "UOM",
      field: "ItemUom",
      filtering: false,

    },

  ];

  var addToListColumns = [
    {
      title: "SL",
      field: "sl",
      filtering: false,
      // hidden:true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Item Group",
      field: "itemgroup",

    },
    {
      title: "GMT Color",
      field: "GarmentsColor",
    },
    {
      title: "Item",
      field: "FabricItem",
    },
    {
      title: "Itm. Color",
      field: "FabricColor",

    },
    {
      title: "Gmt. Qty",
      field: "Quantity",
      filtering: false,

    },
    {
      title: "Cons.",
      field: "reqconsumption",
      filtering: false,

    },

    {
      title: "Req. Qty",
      field: "reqqty",
      filtering: false,

    },
    {
      title: "Avl. Qty",
      field: "availableqty",
      filtering: false,

    },
    {
      title: "Prv. Issue",
      field: "preissueqty",
      filtering: false,

    },
    {
      title: "Ttl. Roll",
      field: "totalroll",
      filtering: false,

    },
    {
      title: "Issue Qty",
      field: "issueqty",
      filtering: false,
    },


    {
      title: "UOM",
      field: "ItemUom",
      filtering: false,

    },

  ];

  const backToList = () => {
    history.goBack();
    reset();
  };

  const resetForm = (e) => {

    setSelectedRequisition({ value: 0, label: "" });

    setMaterialDate(null);
  }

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
                  <label className="control-label required">Issue No:</label>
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

                  {/* <Controller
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
                        options={requisitionData}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                           
                            loadGarmentsColor(val.value),
                            setSelectedRequisition({
                              label: val.label,
                              value: val.value,
                            }),
                           
                          )
                        }
                        value={{
                          label: selectedRequisition.label,
                          value: selectedRequisition.value,
                        }}
                      />
                    )}
                  /> */}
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
                    // value={requisitionDate}
                    defaultValue={selectedGmtColor.label}

                    ref={register}

                  />
                  {/* <Controller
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
                            (val.label, val.value, val.quantity),
                            loadMerchantReqNo(selectedRequisition.value,val.value),
                           
                            setSelectedGmtColor({
                              label: val.label,
                              value: val.value,
                            }),
                           
                          )
                        }
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
                        }}
                      />
                    )}
                  /> */}


                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Issue Date:</label>
                </div>
                <div className="col-md-8">
                  <input

                    type="datetime-local"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    defaultValue={materialDate}
                    onChange={(e) => {
                      setMaterialDate(e.target.value);
                    }}
                    ref={register}

                  />
                </div>
              </div>
            </div>



            <div className="form-group col-md-3 border border-danger">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Material Requisition No:</label>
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

          <div className="form-row pt-1">
            <div className="form-group col-md-12">
              <div className="pull-right">

                <button className="btn btn-danger" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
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
                </button>
              </div>
            </div>

          </div>

        </div>

        {fabricData.length > 0 && (
          <div className="form-row pt-2">
            <div
              className="form-group col-md-12"
              style={{ borderRight: "2px solid black" }}
            >

              <div className="form-group col-md-12">

                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        title="Material List"
                        columns={Columns}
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
                          selection: true,
                          search: false,
                          toolbar: false,
                          paging: false,
                          headerStyle: {
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            height: 30,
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
                            fontSize: "12px",
                            textAlign: "left",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 1,
                          },
                          width: "900px",
                          minBodyHeight: "600px",
                          maxBodyHeight: "600px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -0,
                          addRowPosition: "first",
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>

              </div>
              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div className="pull-right" style={{ marginRight: "1.5em" }}>
                      <button
                        className="btn btn-primary"
                        onClick={AddItemToList}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Add To List
                      </button>

                    </div>
                  </div>
                </div>
              </div>
            </div>

            {newData.length > 0 && (
              <div className="form-row pt-2">
                <div
                  className="form-group col-md-12"
                  style={{ borderRight: "2px solid black" }}
                >

                  <div className="form-group col-md-12">

                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                            title="Material List"
                            columns={addToListColumns}
                            data={newData}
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
                                height: 20,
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
                                fontSize: "12px",
                                textAlign: "left",
                                fontWeight: "boalder",
                              },
                              rowStyle: {
                                height: 25,
                                padding: 2,
                              },
                              width: "900px",
                              minBodyHeight: "500px",
                              maxBodyHeight: "500px",
                              overflowY: "inherit",
                              overflowX: "inherit",
                              actionsColumnIndex: -0,
                              addRowPosition: "first",
                            }}
                          />
                        </Grid>
                      </Grid>


                      <div>
                        <div className="form-row">
                          {/* <div
                className="form-group col-md-8 "
                style={{ height: "40px", backgroundColor: "#1a8cff" }}
              > */}
                          {/* <div
                  className="pull-left"
                  style={{
                    marginRight: "1.5em",
                    marginTop: "10px",
                    height: "25px",
                    fontSize: "15px",
                    color: "White",
                    fontWeight: "bolder",
                  }}
                > */}
                          {/* <label style={{ marginLeft: "40px" }}>
                    {" "}
                    Total Roll: {totalReceiveRoll}
                  </label>
                  <label style={{ marginLeft: "120px" }}>
                    {" "}
                    Total Roll in (yds): {totalRollYds}
                  </label>              */}
                          {/* </div> */}
                          {/* </div> */}
                          <div className="form-group col-md-12">
                            <div className="pull-right" style={{ marginRight: "1.5em" }}>
                              <button
                                className="btn btn-primary"
                                onClick={postSaveFn}

                              // disabled={planned === 0 ? false : true}
                              >
                                {" "}
                                <i className="fa fa-floppy-o "></i>
                                Submit
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>


                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
      <React.Fragment>
        <Modal
          show={gmtSizeModalSetup}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setGmtSizeModalSetup(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Roll Length and Width</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={rollcolumns}
                  title={"Detail List"}
                  icons={tableIcons}
                  data={rollData}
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
                    showTitle: false,
                    toolbar: false,
                    search: false,
                    paging: false,

                    headerStyle: {
                      position: "static",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",

                      height: 10,
                      width: 10,
                      fontSize: "12px",
                      overflow: "hidden",
                      textAlign: "center",
                    },
                    cellStyle: {
                      color: "#000000",
                      height: 25,
                      width: 5,
                      padding: 2,
                      textAlign: "center",
                    },
                    rowStyle: {
                      height: 25,
                      padding: 2,
                    },
                    width: "600px",
                    maxBodyHeight: "2000px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}

                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={addRollToList} >

              Add Roll to List
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setGmtSizeModalSetup(false)}
            >
              Close
            </Button>

            <Button variant="danger">Reset</Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default MaterialIssueCreate;
