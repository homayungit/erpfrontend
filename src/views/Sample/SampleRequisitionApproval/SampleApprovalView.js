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
import $, { error } from "jquery";
import { toast } from "react-toastify";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleApprovalView() {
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

  // first part
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [requisitionNo, setRequisitionNo] = useState(null);
  const [isapproved, setIsApproved] = useState(0);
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

  //**************************** Fabric Requisition
  const [garmentsColorOption, setGarmentsColorOption] = useState([]);
  const [selectedGarmentsColor, setSelectedGarmentsColor] = useState({
    label: "",
    value: 0,
  });
  const [fabricData, setFabricData] = useState([]);
  const [accessoriesData, setAccessoriesData] = useState([]);

  const [fillingData, setFillingData] = useState([]);

  useEffect(() => {
    GetByID();
  }, []);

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
        setSelectedSample({
          label: result[0].SampleType,
          value: result[0].SampleTypId,
        });
        setRequisitionDate(result[0].requisitionDate);
        setRequisitionNo(result[0].RequisitionNo);
        setSmv(result[0].smv);
        setIsApproved(result[0].isapprove);
        setModel(result[0].Model);
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedBrand({ label: result[0].brand, value: result[0].BrandId });
        setSelectedYear({ label: result[0].Year, value: result[0].Year });
        setSelectedSeason({
          label: result[0].season,
          value: result[0].SeasonId,
        });
        setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
        setSelectedItem({ label: result[0].ItemName, value: result[0].ItemId });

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

  const handleApprove = () => {
    debugger;
    var row = [];
    row.ischeck = 1;
    row.id = Id;
    row.buyerid = selectedBuyer.value;
    var finaldata = { ...row, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>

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
            <div className="row">
              <div className="col-5">
                {" "}
                <button className="btn btn-danger pull-left" onClick={onClose}>
                  Cancel
                </button>{" "}
              </div>
              <div className="col-7">
                <button
                  className="btn btn-success pull-right"
                  onClick={() => {
                    debugger;
                    finaldata.comments = $("#comments").val();
                    instance
                      .post("sample/Smp_RequisitionAssign_Insert", finaldata)
                      .then((res) => {
                        if (res.data.res == "Approved") {
                          toast.success("Approved");
                          pageReload();
                        } else {
                          toast.error(res.data.res);
                        }
                      });
                    onClose();
                  }}
                >
                  Approve
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };

  const pageReload = () => {
    window.location.reload(false);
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
      title: "gmt Qty",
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
      title: "stock type",
      field: "StockType",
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
      title: "gmt Qty",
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
      title: "stock type",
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
      title: "stock type",
      field: "FillingStockType",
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

  const handleChange = (event, newValue) => {
    setValue(newValue);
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
                    type="datetime-local"
                    style={inputStyle}
                    name="requisitionDate"
                    // value={requisitionDate}
                    defaultValue={requisitionDate}
                    onChange={(e) => {
                      setRequisitionDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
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
                    value={requisitionNo}
                    defaultValue={requisitionNo}
                    ref={register({ required: true })}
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
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleOption}
                        onChange={(e) => {
                          setSelectedSample({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedSample.value,
                          label: selectedSample.label,
                        }}
                        isDisabled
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Name:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemOption}
                        onChange={(e) => {
                          setSelectedItem({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedItem.value,
                          label: selectedItem.label,
                        }}
                        isDisabled
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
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
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle([]);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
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
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
                      isDisabled
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style :</label>

                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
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
                          isDisabled
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">SMV:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="number"
                    style={inputStyle}
                    name="smv"
                    value={smv}
                    // defaultValue={smv}
                    onChange={(e) => {
                      setSmv(e.target.value);
                    }}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Garments Color:
                  </label>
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
                        options={garmentsColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            setSelectedGarmentsColor({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        value={{
                          label: selectedGarmentsColor.label,
                          value: selectedGarmentsColor.value,
                        }}
                        isDisabled
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-left" style={{ paddingLeft: "140px" }}>
                {/* {isapproved?0} */}
                {isapproved == 1 ? (
                  <button
                    className="btn btn-success"
                    style={{ borderRadius: "4px" }}
                    // onClick={() => handleApprove()}
                    // disabled
                  >
                    <i className="fa fa-check "></i> Approved
                  </button>
                ) : (
                  <button
                    className="btn btn-warning"
                    style={{ borderRadius: "4px" }}
                    onClick={() => handleApprove()}
                  >
                    {" "}
                    <i className="fa fa-check "></i> Approve
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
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
              label="Fabric Requisition"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#ffbb99",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Accessories Requisition"
              {...a11yProps(1)}
            />
            <Tab
              style={{
                backgroundColor: "#ffe699",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Filling Information"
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
    </>
  );
}
export default SampleApprovalView;
