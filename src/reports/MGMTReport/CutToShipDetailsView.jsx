import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import ReportBaseURL from "src/axios/ReportUrl";
import LoaderBar from "src/reusable/LoaderBar";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  BorderColor,
  BorderLeft,
  BorderRight,
  BorderTop,
} from "@material-ui/icons";

function CutToShipDetailsView() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const filterInputStyle = {
    width: "100%",
    height: "30px",
    //width: '70px',
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "14px",
    padding: "5px",
    boxSizing: "border-box",
    outline: "none",
  };
  const totalStyle = "col-md-3 rounded pt-1 pb-1 d-inline-block text-center";

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    { mode: "onTouched" }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [data, setSetData] = useState("");
  const [filters, setFilters] = useState([]);
  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState();
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: 0 });
  const [allTotalQty, setAllTotalQty] = useState({});

  useEffect(() => {
    loadBuyerOptions();
    getDate();
    loadCompany();
  }, []);

  const DefineColor = (pType) => {
    var vColor = "";

    if (pType === "Not Booked") {
      vColor = "red";
    } else if (pType === "Not Received") {
      vColor = "#E53888";
    } else if (pType === "Full Received") {
      vColor = "#89AC46";
    } else if (pType === "Partial Received") {
      vColor = "#89AC46";
    }

    return vColor;
  };

  const filteredData = (data || []).filter((row) =>
    Object.keys(filters).every((key) =>
      (row[key] ?? "")
        .toString()
        .toLowerCase()
        .trim()
        .includes((filters[key] ?? "").toString().toLowerCase().trim())
    )
  );

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };

  var columns = [
    // {
    //   title: "SL",
    //   field: "sl",
    //   width: "20px",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    //   filtering: false,
    // },
    {
      title: "Floor",
      field: "FloorName",
      filtering: false,
    },
    {
      title: "DGM",
      field: "DGM",
      filtering: false,
    },
    {
      title: "AGM",
      field: "AGM",
      filtering: false,
    },
    {
      title: "Buyer",
      field: "BuyerName",
      filtering: false,
    },
    {
      title: "Season",
      field: "SeasonName",
      filtering: false,
    },
    {
      title: "Style",
      field: "StyleName",
      filtering: false,
    },
    {
      title: "Po",
      field: "Po",
      // hidden: type == "StyleWise" ? false : true,
      filterComponent: () => (
        <input
          type="text"
          id="Po"
          value={filters.Po}
          onChange={(e) => handleFilterChange("Po", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
        border: "1px solid rgba(0,0,0,0.3)",
        paddingTop: "3px",
        paddingBottom: "3px",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },
    {
      title: "Color",
      field: "Color",
      filterComponent: () => (
        <input
          type="text"
          id="Color"
          value={filters.Color}
          onChange={(e) => handleFilterChange("Color", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
        border: "1px solid rgba(0,0,0,0.3)",
        paddingTop: "2x",
        paddingBottom: "3px",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },
    {
      title: "Garment Type",
      field: "GarmentType",
      filtering: false,
    },
    {
      title: "Order Qty",
      field: "OrderQty",
      filtering: false,
    },
    {
      title: "Cutting Qty",
      field: "CuttingQty",
      filtering: false,
    },
    {
      title: "Input Qty",
      field: "InputQty",
      filtering: false,
    },
    {
      title: "Output Qty",
      field: "OutputQty",
      filtering: false,
    },
    {
      title: "WIP Qty",
      field: "WIPQty",
      filtering: false,
    },
    {
      title: "Killed Qty",
      field: "KilledQty",
      filtering: false,
    },
    {
      title: "Shipment Qty",
      field: "ShipmentQty",
      filtering: false,
    },
    {
      title: "Split PO",
      field: "SplitPOQty",
      filtering: false,
    },
    {
      title: "Shipped Qty",
      field: "ShippedQty",
      filtering: false,
    },
    {
      title: "Excess Shipment Qty",
      field: "ExcessShipmentQty",
      filtering: false,
    },
    {
      title: "Production Kill Qty",
      field: "PpcKilledQty",
      filtering: false,
    },
    {
      title: "Balance Qty",
      field: "BalanceQty",
      filtering: false,
    },
    {
      title: "1st Category Goods Qty",
      field: "FirstCategoryGoodsQty",
      filtering: false,
    },
    {
      title: "2nd Category Goods Qty",
      field: "SecondCategoryGoodsQty",
      filtering: false,
    },

    {
      title: "Leftover Shipment Qty",
      field: "LeftoverShipmentQty",
      filtering: false,
    },

    {
      title: "Missing Qty",
      field: "MissingQty",
      filtering: false,
    },

    {
      title: "Leftover Qty",
      field: "LeftoverQty",
      filtering: false,
    },

    {
      title: "Order To Ship Qty",
      field: "OrderToShipQty",
      filtering: false,
    },

    {
      title: "Order To Ship %",
      field: "OrderToShipPercentage",
      filtering: false,
    },

    {
      title: "Cut To Ship Qty",
      field: "CutToShipQty",
      filtering: false,
    },

    {
      title: "Cut To Ship %",
      field: "CutToShipPercentage",
      filtering: false,
    },
  ];

  const loadData = async () => {
    var vFromdate = fromdate || "0";
    var companyid = selectedCompany.value || "0";
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var po = selectedPo.label || "0";
    var color = selectedColor.label || "0";
    var floor = selectedFloor.value || "0";

    if (buyerid && seasonid && styleid) {
      setSetData(null);
      return await instance
        .post(
          `CommonBrand/get_cut_to_ship_details/${encodeURIComponent(
            vFromdate
          )}/${encodeURIComponent(companyid)}/${encodeURIComponent(
            buyerid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
            styleid
          )}/${encodeURIComponent(po)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(floor)}`
        )
        .then((res) => {
          var v = JSON.parse(res.data.res) || [];
          setSetData(v);
          if (v.length > 0) {
            var totalQty = {};
            v.map((item) => {
              totalQty.CuttingQty =
                (totalQty?.CuttingQty || 0) + (item?.CuttingQty || 0);
              totalQty.ProductionQty =
                (totalQty?.ProductionQty || 0) + (item?.ProductionQty || 0);
              totalQty.ShipmentQty =
                (totalQty?.ShipmentQty || 0) + (item?.ShipmentQty || 0);
              totalQty.KillQty =
                (totalQty?.KillQty || 0) +
                ((item?.FinKillQty || 0) + (item?.GetUpKillQty || 0));
              totalQty.MissingQty =
                (totalQty?.MissingQty || 0) + (item?.MissingQty || 0);
              totalQty.LeftoverQty = item?.LeftoverQty || 0;
              totalQty.SecondGoodsQty = item?.SecondGoodsQty || 0;
            });
            setAllTotalQty(totalQty);
          }
        });
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
  };

  const handleChangeSeason = (season) => {
    debugger;
    var buyer = selectedBuyer.value;

    instance
      .post(
        `Challan/get_style_by_shipment/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        console.log(res.data.res);
        setStyleOption(res.data.res);
      });
  };

  const loadPo = (styleName) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var vPo = 0;

    instance
      .post(
        `Challan/get_po_by_shipment/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleName
        )}/${encodeURIComponent(vPo)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const loadColor = (styleId) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var poNo = "0";
    var Color = "0";
    debugger;
    instance
      .post(
        `Challan/get_color_by_shipment/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(poNo)}/${encodeURIComponent(Color)}`
      )
      .then((res) => {
        // color.unshift({ value: 0, label: "All Color" });
        setColorOption(res.data.res);
      });
  };
  const loadFloor = (styleId, color) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;

    debugger;
    instance
      .post(
        `Challan/get_floor_by_shipment/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };

  const resetForm = () => {
    setFromDate("");
    setSelectedCompany({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });
    setPoOption([]);
    setSelectedPo({ label: "", value: 0 });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: 0 });
    getDate();
    setSetData("");
    setFilters([]);
  };

  const handleViews = () => {
    var vFromdate = fromdate || "0";
    var companyid = selectedCompany.value || "0";
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var po = selectedPo.label || "0";
    var color = selectedColor.label || "0";

    if (buyerid && seasonid && styleid) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "MGMT/CutToShipDetails/CutToShipDetails.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        vFromdate +
        "&companyid=" +
        companyid +
        "&buyerid=" +
        buyerid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid +
        "&po=" +
        po +
        "&color=" +
        color;

      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const exportToExcel = () => {
    const columnInfo = columns.map((col) => ({
      field: col.field,
      title: col.title,
    }));
    const rows = filteredData.map((row) => {
      const newObj = {};
      columnInfo.forEach((col) => {
        newObj[col.title] = row[col.field];
      });
      return newObj;
    });
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "TableData");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    saveAs(
      new Blob([excelBuffer], { type: "application/octet-stream" }),
      "table-data.xlsx"
    );
  };

  return (
    <>
      <ToastLoad />
      <div className="card" style={{ marginTop: "-15px", marginBottom: "0px" }}>
        <div
          className="card-body row pt-2 rounded"
          style={{ backgroundColor: "#b6e2b6", paddingBottom: "0px" }}
        >
          <div className="col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Date: </label>
              </div>
              <div className="col-lg-8">
                <input
                  type="date"
                  style={inputStyle}
                  name="fromdate"
                  id="fromdate"
                  // defaultValue={fromdate}
                  value={fromdate}
                  onChange={(e) => {
                    setFromDate(e.target.value);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Buyer:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        setSeasonOption([]);
                        handleChangeBuyer(e.value);
                        setSelectedBuyer({ label: e.label, value: e.value });

                        setSelectedStyle({ label: "", value: 0 });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: 0 });
                        setPoOption([]);
                        setSelectedPo({ label: "", value: "" });
                        setColorOption([]);
                        setSelectedColor({ label: "", value: 0 });
                        setSetData("");
                        setFilters([]);
                      }}
                      value={{
                        value: selectedBuyer.value,
                        label: selectedBuyer.label,
                      }}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label required">
                  Season:
                </label>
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

                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: 0 });
                          setSetData("");
                          setFilters([]);
                          handleChangeSeason(e.value);
                        }}
                        value={{
                          value: selectedSeason.value,
                          label: selectedSeason.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label required">
                  Style:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="seasonid"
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

                          setPoOption([]);
                          setSelectedPo({
                            label: "",
                            value: "",
                          });
                          setSelectedColor({
                            label: "",
                            value: "",
                          });
                          setColorOption([]);

                          loadColor(e.value);
                          loadFloor(e.value, "0");
                          setSetData("");
                          setFilters([]);
                        }}
                        value={{
                          value: selectedStyle.value,
                          label: selectedStyle.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* <div className="col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Po No:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={poOption}
                      onChange={(e) => {
                        setSelectedPo({
                          label: e.label,
                          value: e.value,
                        });
                        setSelectedColor({
                          label: "",
                          value: "",
                        });
                        setSetData([]);
                        setFilters([]);
                        loadColor(e.label);
                      }}
                      //   onInputChange={(e, value) => {
                      //     loadReqOptions(selectedBuyer.value, e);
                      //   }}
                      value={{
                        value: selectedPo.value,
                        label: selectedPo.label,
                      }}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div> */}
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label">Color :</label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={colorOption}
                        onChange={(e) => {
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          });
                          setFloorOption([]);
                          setSelectedFloor({
                            label: "",
                            value: "",
                          });
                          loadFloor(selectedColor.value, e.value);
                          setSetData("");
                          setFilters([]);
                        }}
                        value={{
                          value: selectedColor.value,
                          label: selectedColor.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label">Floor :</label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={floorOption}
                        onChange={(e) => {
                          setSelectedFloor({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedFloor.value,
                          label: selectedFloor.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="pull-right">
              {filteredData.length > 0 && (
                <button
                  className="btn btn-success"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                    marginRight: "20px",
                  }}
                  onClick={() => exportToExcel()}
                >
                  <i class="fa fa-file-excel-o" aria-hidden="true"></i> Xl
                </button>
              )}

              <button
                className="btn btn-primary"
                style={{
                  height: "30px",
                  paddingTop: "5px",
                  borderRadius: "4px",
                }}
                onClick={() => loadData()}
              >
                <i class="fa fa-search" aria-hidden="true"></i> Find
              </button>
              {/* <button
                  className="btn btn-primary"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                  onClick={() => handleViews()}
                >
                  <i class="fa fa-eye" aria-hidden="true"></i> Show Report
                </button> */}
              <button
                type="button"
                onClick={backToList}
                className="btn btn-info pull-right"
                style={{
                  height: "30px",
                  paddingTop: "5px",
                  borderRadius: "4px",
                }}
              >
                <i className="fa fa-arrow-left"> </i> Back To List{" "}
              </button>
              <button
                className="btn btn-danger"
                onClick={resetForm}
                style={{
                  height: "30px",
                  paddingTop: "5px",
                  borderRadius: "4px",
                }}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      {data === "" ? (
        ""
      ) : data === null ? (
        <LoaderBar />
      ) : data?.length === 0 ? (
        <span
          className="col-md-12 rounded pt-1 pb-1 mt-3 d-inline-block text-center"
          style={{
            backgroundColor: "#ffffffff",
            fontWeight: "bold",
          }}
        >
          No data Found !
        </span>
      ) : (
        <>
          <div className="row ml-3 mr-3 mt-2 mb-2">
            <div className="row col-md-6">
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#ff8f8fff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total Cutting Qty : " + allTotalQty.CuttingQty || 0}
              </span>
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#ffd477ff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total Production Qty : " + allTotalQty.ProductionQty || 0}
              </span>
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#9efaa3ff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total Shipment Qty : " + allTotalQty.ShipmentQty || 0}
              </span>
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#8bf0dfff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total Leftover Qty : " + allTotalQty.LeftoverQty || 0}
              </span>
            </div>
            <div className="row col-md-6">
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#a8dfffff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total 2nd Goods Qty : " + allTotalQty.SecondGoodsQty || 0}
              </span>
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#ffaef2ff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total Balance Qty : " +
                  ((allTotalQty.ProductionQty || 0) -
                    (allTotalQty.ShipmentQty || 0) +
                    (allTotalQty.SecondGoodsQty || 0))}
              </span>
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#dddb6aff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total Kill Qty : " + allTotalQty.KillQty || 0}
              </span>
              <span
                className={totalStyle}
                style={{
                  backgroundColor: "#bce497ff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                {"Total Missing Qty : " + allTotalQty.MissingQty || 0}
              </span>
            </div>
          </div>
          <MaterialTable
            id="dataTable"
            title="Mahedi Test"
            // onSelectionChange={(row) => onSelectList(row)}
            columns={columns}
            data={filteredData}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              selection: false,
              paging: false,
              toolbar: false,
              search: false,
              filtering: true,
              headerStyle: {
                height: 10,
                width: "10%",
                position: "sticky",
                top: "0",
                backgroundColor: "#066791",
                color: "#fff",
                fontSize: "12px",
                fontWeight: "bold",
                textTransform: "Uppercase",
                padding: "3px",
                textAlign: "center",
                zIndex: 1000,
              },
              filterCellStyle: {
                position: "sticky",
                top: 20,
                zIndex: 3,
                background: "#ffff",
                padding: "1px",
              },
              rowStyle: (rowData) => ({
                backgroundColor:
                  (rowData.tableData.id + 1) % 2 === 0 ? "#FAFAFA" : "#E3F2FD",
                color: "black",
                textAlign: "center",
              }),
              cellStyle: {
                border: "1px solid rgba(0,0,0,0.3)",
                paddingTop: "3px",
                paddingBottom: "3px",
              },
              maxWidth: "900px",
              minWidth: "900px",
              maxBodyHeight: "650px",
              minBodyHeight: "300px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </>
      )}
    </>
  );
}
export default CutToShipDetailsView;
