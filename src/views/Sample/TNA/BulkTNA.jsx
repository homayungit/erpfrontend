import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import ReportBaseURL from "src/axios/ReportUrl";
import NotDone from "../TNA/NotDone";
import Done from "../TNA/Done";
// require("./Customstyles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function BulkTNA() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const classes = useStyles();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const theme = useTheme();

  const countPerPage = 15;
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [season, setSeason] = useState(null);
  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const [value, setValue] = useState(0);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [page, setPage] = useState(1);

  const { control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadRequisitionNo = (value) => {
    return instance
      .post(`Common/get_requisition_no/${encodeURIComponent(value)}`)
      .then((res) => setReqOption(res.data.res));
  };
  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(
        `Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleView = (id) => {
    // history.push({
    //   pathname:
    //     "/MarkerRatioRequisitionApproval/MarkerRatioRequisitionAppView/" + id,
    // });

    window.open(
      `/#/MarkerRatioRequisitionApproval/MarkerRatioRequisitionAppView/${id}`,
      "_blank"
    );
    window.focus();
  };

  const handleEdit = (row) => {
    const id = row.id;
    const BuyerId = row.buyerid;
    const TnaType = "Pattern";

    history.push({
      pathname: `/sample/tna-creates-bulk/${id}/${TnaType}/${BuyerId}`,
    });
  };

  useEffect(() => {
    loadDataList(0, page, value);
  }, [page]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    loadDataList(0, 1, newValue);
  };

  const loadDataList = async (isReset, pageNO, tabNo) => {
    var data = {
      skip: (pageNO - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedBuyer.value && isReset === 0 ? selectedBuyer.value : 0;
    var param2 =
      selectedSeason.value && isReset === 0 ? selectedSeason.value : 0;
    var param3 = selectedStyle.value && isReset === 0 ? selectedStyle.value : 0;
    var param4 = selectedReq.value && isReset === 0 ? selectedReq.value : 0;
    var param5 =
      selectedFloorId.value && isReset === 0 ? selectedFloorId.value : 0;
    var param6 = "Pattern";
    var param7 = globalValue.userid;
    var param8 = tabNo;

    await instance
      .post(
        "sample/Marker_bulk_approved_list_for_Tna/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6 +
          "&param7=" +
          param7 +
          "&param8=" +
          param8,
        data
      )
      .then((res) => {
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const columns = [
    {
      name: "Action",
      width: "200px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item m-0">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-secondary m-0"
              onClick={() => handleView(row.id)}
              type="button"
              title="View"
            >
              view
            </button>
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-success"
              onClick={() => handleEdit(row)}
              type="button"
            >
              {" "}
              ADD TNA
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
    {
      name: "Approved",
      selector: (row) =>
        row.isapproved === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Approved"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Approved Yet"
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
    {
      name: "Type",
      selector: (row) => (
        <div
          style={{
            backgroundColor: row.isSizeSet === 0 ? "#85c1e9" : "#d7bde2",
            padding: "5px",
            borderRadius: "5px",
          }}
        >
          {row.isSizeSet === 0 ? "Bulk" : "Size Set"}
        </div>
      ),
    },
    { name: "ID", selector: "id", hide: 2000 },
    { name: "CUT. NO", selector: "cutno", sortable: true, wrap: true },
    { name: "Company", selector: "companyName", sortable: true, wrap: true },
    { name: "Floor", selector: "floorName", hide: 2000 },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true },
    {
      name: "Brand",
      selector: "brandname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Season", selector: "seasonName", sortable: true, wrap: true },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Po No", selector: "po", sortable: true, wrap: true, grow: 3 },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "Width", selector: "width", hide: 2000 },
    {
      name: "Lay QTY",
      selector: "layqty",
      width: "100px",
      sortable: true,
      grow: 1,
    },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Marker Status",
      selector: "markerStatusName",
      // width: "100px",
      wrap: true,
      sortable: true,
      grow: 2,
    },
  ];

  const resetForm = (e) => {
    e.preventDefault();
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedFloorId({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });

    setData([]);
    loadDataList(1, 1, value);
  };

  return (
    <>
      <ToastLoad />
      <div className="card p-0 m-0 mb-2">
        <div
          className="card-body p-0 m-0 pt-2"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="col-md-12">
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">CUT. NO:</label>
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
                          options={reqOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            if (e !== "") {
                              loadRequisitionNo(e);
                            }
                          }}
                          value={{
                            value: selectedReq.value,
                            label: selectedReq.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Floor:</label>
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
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Buyer:</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            loadBrand(e.value);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Brand:</label>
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
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeBrand(e.value);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6 d-flex justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary rounded"
                    onClick={() => {
                      setData([]);
                      loadDataList(0, 1, value);
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    className="btn btn-danger rounded"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={classes.root}>
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            // variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab label="Not Done" {...a11yProps(0)} />
            <Tab label="Done" {...a11yProps(1)} />
          </Tabs>
        </AppBar>

        <TabPanel
          overflowy="hidden"
          value={value}
          index={0}
          dir={theme.direction}
        >
          {data.items ? (
            <NotDone
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>

        <TabPanel value={value} index={1} dir={theme.direction}>
          {data.items ? (
            <Done
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>
      </div>
    </>
  );
}
export default BulkTNA;
