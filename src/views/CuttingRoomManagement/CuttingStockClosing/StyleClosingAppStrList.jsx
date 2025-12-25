import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import NotDone from "../CuttingStockClosing/StyleClosingAppPendingList.jsx";
import Done from "../CuttingStockClosing/StyleClosingAppCompleteList.jsx";
// require("./Customstyles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function StyleClosingAppStrList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const countPerPage = 15;
  const theme = useTheme();
  const [value, setValue] = useState(0);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [buyDateOption, setBuyDateOption] = useState(null);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });

  const [fromdate, setFromDate] = useState(null);

  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const { register, control } = useForm({
    mode: "onTouched",
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadDataList(0, page, value);
  }, [page]);

  useEffect(() => {
    loadBuyer();
  }, []);

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
    instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          0
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadBuydate = (styleId) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    debugger;
    instance
      .post(
        `cutting_stock/get_style_closing_buy_date/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        setBuyDateOption(res.data.res);
      });
  };

  const loadColor = (buyDate) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    instance
      .post(
        `cutting_stock/get_style_closing_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    loadDataList(0, 1, newValue);
  };

  const loadDataList = async (isReset, pageNO, tabNo) => {
    debugger;
    var vCallDPD;

    var data = {
      skip: (pageNO - 1) * countPerPage + 1,
      take: countPerPage,
    };

    if (tabNo == 0) {
      vCallDPD = "GET_GRID_APPROVE_STR_PENDING_LIST";
    } else {
      vCallDPD = "GET_GRID_APPROVE_STR_LIST";
    }

    var param1 = selectedBuyer.value || "0";
    var param2 = selectedSeason.value || "0";
    var param3 = selectedStyle.value || "0";
    var param4 = selectedBuyDate.label || "0";
    var param5 = selectedColor.label || "0";

    await instance
      .post(
        "cutting_stock/" +
          vCallDPD +
          "/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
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

  const Approve = async (row) => {
    debugger;
    const isApprove = 1,
      comment = 0,
      AppType = "Str";
    await instance
      .post(
        `cutting_stock/app_style_closing_data/${encodeURIComponent(
          row.id
        )}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(
          globalValue.adloginid
        )}/${encodeURIComponent(isApprove)}/${encodeURIComponent(AppType)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);

        if (parseInt(result[0].ApproveStatus) == 0) {
          toast.error("Failed....!!");
        } else {
          toast.success(`Approved`);
          setTimeout(function () {
            // backToList();
            loadDataList(0, 1, value);
          }, 1200);
        }
      });
  };

  const handleApprove = (row) => {
    debugger;
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>
            <button
              className="btn btn-danger"
              onClick={onClose}
              style={{ borderRadius: "4px" }}
            >
              No
            </button>{" "}
            <button
              className="btn btn-success"
              style={{ borderRadius: "4px" }}
              onClick={() => {
                Approve(row);
                onClose();
              }}
            >
              Yes, Approve it!
            </button>
          </div>
        );
      },
    });
  };

  const handleWiewWithApp = (id) => {
    debugger;
    var vCallType = "Str";

    history.push("/cutting-stock-style-closing-app/" + id + "/" + vCallType);

    // var url = window.location.href.split("#")[0];

    // window.open(
    //   url + "#/packing/packing-edit/" + id,
    //   "_blank",
    //   "noopener,noreferrer"
    // );
  };

  const columns = [
    {
      name: "Action",
      width: "250px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-info"
              onClick={() => handleApprove(row)}
              type="button"
            >
              Approve
            </button>
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-secondary"
              onClick={() => handleWiewWithApp(row.id)}
              type="button"
            >
              view
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "buyer",
      selector: "buyercode",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "season",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "style",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "buy date",
      selector: "buydate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "color", selector: "color", sortable: true, wrap: true, grow: 5 },
    {
      name: "ord qty",
      selector: "orderqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "plan qty",
      selector: "planqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "cut qty",
      selector: "cuttingqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "sewing qty",
      selector: "sewingqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "ppc qty",
      selector: "productionqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "poly qty",
      selector: "polyqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "rec qty",
      selector: "receivedqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "ship qty",
      selector: "shipmentqty",
      sortable: true,
      wrap: true,
    },
  ];

  const appColumns = [
    {
      name: "buyer",
      selector: "buyercode",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "season",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "style",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "buydate",
      selector: "buydate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "color", selector: "color", sortable: true, wrap: true, grow: 5 },
    {
      name: "order qty",
      selector: "orderqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "plan qty",
      selector: "planqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "cut qty",
      selector: "cuttingqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "sewing qty",
      selector: "sewingqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "ppc qty",
      selector: "productionqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "poly qty",
      selector: "polyqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "rec qty",
      selector: "receivedqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "ship qty",
      selector: "shipmentqty",
      sortable: true,
      wrap: true,
    },
  ];

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setBuyDateOption([]);
    setSelectedBuyDate({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setData([]);
    loadDataList(1, 1, value);
  };

  return (
    <>
      <ToastLoad />
      <div className="card m-0 p-0 mb-2">
        <div
          className="card-body m-0 p-0"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-lg-8">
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
                          setSelectedSeason({ label: "", value: "" });
                          setSeasonOption([]);
                          setSelectedStyle({ label: "", value: "" });
                          setStyleOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedBuyDate({ label: "", value: "" });
                          setBuyDateOption([]);
                          setData([]);
                          handleChangeBuyer(e.value);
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);
                            setData([]);
                            loadStyle(selectedBuyer.value, e.value);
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
                <div className="col-lg-8">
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
                            }),
                            loadBuydate(val.value),

                            setSelectedColor({ label: "", value: "" }),
                            setColorOption([]),
                            setSelectedBuyDate({ label: "", value: "" }),
                            setBuyDateOption([]),
                            setData([])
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
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Buy Date:</label>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyDateOption}
                          onChange={(e) => {
                            setSelectedBuyDate({
                              label: e.label,
                              value: e.label,
                            });
                            setSelectedColor({ label: "", value: "" });
                            setColorOption([]);
                            setData([]);
                            loadColor(e.label);
                          }}
                          value={{
                            value: selectedBuyDate.value,
                            label: selectedBuyDate.label,
                          }}
                        />
                      )}
                      name="protono"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Color:</label>
                </div>
                <div className="col-lg-8">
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
                        options={colorOption ? colorOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedColor({
                              label: val.label,
                              value: val.value,
                            }),
                            setData([])
                          )
                        }
                        value={{
                          label: selectedColor.label,
                          value: selectedColor.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6"></div>
            <div className="form-group col-md-3">
              <div className="form-row justify-content-end">
                <button
                  className="btn btn-primary rounded"
                  onClick={() => {
                    setData([]);
                    loadDataList(0, 1, value);
                  }}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button className="btn btn-danger rounded" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="form-row">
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
                backgroundColor: "#33a05e",
                fontWeight: "bolder",
                fontSize: "13px",
                color: "white",
              }}
              label="Not Done"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#FFA500",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Done"
              {...a11yProps(1)}
            />
          </Tabs>
        </AppBar>

        <TabPanel
          value={value}
          index={0}
          dir={theme.direction}
          overflowy="hidden"
          style={{ width: "100%" }}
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

        <TabPanel
          value={value}
          index={1}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ? (
            <Done
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={appColumns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>
      </div>
    </>
  );
}
export default StyleClosingAppStrList;
