import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
import tableIcons from "src/views/table_mui/TableMui";
import { MTableFilterRow, MTableCell } from "material-table";
import Tooltip from "@material-ui/core/Tooltip";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Table, Button, Upload } from "antd";

function StyleClosingCreate() {
  const history = useHistory();

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const globalValue = useContext(GlobalValue);
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(false);
  const [data, setData] = useState([]);

  const [itemData, setItemData] = useState([]);
  const [filters, setFilters] = useState([]);

  const [itemDtlData, setItemDtlData] = useState([]);
  const [filtersItemDtlData, setFiltersItemDtlData] = useState([]);

  const [orderData, setOrderData] = useState([]);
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
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [buyDateOption, setBuyDateOption] = useState(null);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });
  const [detailsModal, setDetailsModal] = useState(false);
  const [tabelId, setTableId] = useState(0);

  const backToList = () => {
    history.goBack();
  };

  const filterInputStyle = {
    width: "100%",
    height: "28px",
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "13px",
    padding: "2px",
    margin: "0px",
    boxSizing: "border-box",
    outline: "none",
  };

  const tableCellStyle = {
    width: "30px",
    maxWidth: "30px",
    minWidth: "30px",
    color: "black",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
  };

  const tableHeaderStyle = {
    width: "30px",
    maxWidth: "30px",
    minWidth: "30px",
    color: "white",
    whiteSpace: "normal",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    textAlign: "center",
  };

  var columns = [
    {
      title: "Order Qty",
      field: "OrderQty",
      align: "left",
    },
    {
      title: "Plan Qty",
      field: "PlanQty",
    },
    {
      title: "Cutting Qty",
      field: "CuttingQty",
    },
    {
      title: "Sewing Qty",
      field: "SewingQty",
    },
    {
      title: "Production Qty",
      field: "ProductionQty",
    },
    {
      title: "Poly Qty",
      field: "PolyQty",
    },
    {
      title: "Received Qty",
      field: "ReceivedQty",
    },
    {
      title: "Shipment Qty",
      field: "ShipmentQty",
    },
  ];

  const filteredData = itemData?.filter((row) =>
    Object.keys(filters).every((key) =>
      row[key].toLowerCase().includes(filters[key].toLowerCase())
    )
  );

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };

  var itemColumns = [
    {
      title: "Item Cat.",
      field: "ItemCategoryName",
      width: "150px",

      filterComponent: () => (
        <input
          type="text"
          id="ItemCategoryName"
          value={filters.ItemCategoryName}
          onChange={(e) =>
            handleFilterChange("ItemCategoryName", e.target.value)
          }
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "item",
      field: "itemname",
      width: "150px",

      filterComponent: () => (
        <input
          type="text"
          id="itemname"
          value={filters.itemname}
          onChange={(e) => handleFilterChange("itemname", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "item code",
      field: "pdmcode",
      width: "150px",
      filterComponent: () => (
        <input
          type="text"
          id="pdmcode"
          value={filters.pdmcode}
          onChange={(e) => handleFilterChange("pdmcode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Item Desc",
      field: "ItemDesc",
      width: "200px",
      filterComponent: () => (
        <input
          type="text"
          id="ItemDesc"
          value={filters.ItemDesc}
          onChange={(e) => handleFilterChange("ItemDesc", e.target.value)}
          style={filterInputStyle}
        />
      ),
      render: (rowData) => (
        <Tooltip
          title={
            <span
              style={{
                fontSize: "15px",
                lineHeight: "1.5",
              }}
            >
              {rowData.ItemDesc}
            </span>
          }
          arrow
        >
          <span
            style={{
              display: "inline-block",
              maxWidth: "180px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {rowData.ItemDesc}
          </span>
        </Tooltip>
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Dsm Code",
      field: "DsmCode",
      width: "100px",
      filterComponent: () => (
        <input
          type="text"
          id="DsmCode"
          value={filters.DsmCode}
          onChange={(e) => handleFilterChange("DsmCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Color",
      field: "itemcolorname",
      width: "200px",
      filterComponent: () => (
        <input
          type="text"
          id="itemcolorname"
          value={filters.itemcolorname}
          onChange={(e) => handleFilterChange("itemcolorname", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Color Code",
      field: "ColorCode",
      width: "150px",
      filterComponent: () => (
        <input
          type="text"
          id="ColorCode"
          value={filters.ColorCode}
          onChange={(e) => handleFilterChange("ColorCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "UOM",
      field: "MuiName",
      width: "150px",
      filterComponent: () => (
        <input
          type="text"
          id="MuiName"
          value={filters.MuiName}
          onChange={(e) => handleFilterChange("MuiName", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Balance",
      field: "BalanceQty",
      filtering: false,
      width: "100px",
    },
    {
      title: "Take Qty",
      field: "TakeQty",
      filtering: false,
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="Number"
            style={{ height: "30px", padding: "1px", width: "100%" }}
            // value={props.TakeQty}
            defaultValue={props.TakeQty || ""}
            onChange={(e) => {
              debugger;
              props.TakeQty = e.target.value;
            }}
          />
        );
      },
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Details",
      field: "Details",
      filtering: false,
      width: "100px",
      render: (props, olddata) => {
        return (
          <button
            className={
              props.CheckStatus
                ? "btn btn-success btn-sm"
                : "btn btn-info btn-sm"
            }
            style={{
              padding: "2px 6px",
              fontSize: "12px",
              height: "24px",
              borderRadius: "4px",
            }}
            onClick={(e) => {
              debugger;
              setDetailsModal(true);
              GetStockItemDtlData(
                props.RequirementSheetDetailsId,
                props.CheckStatus,
                props.tableData.id
              );
              setTableId(props.tableData.id);
            }}
          >
            {"Show"}
          </button>
        );
      },
    },
  ];

  const filteredDtlData = itemDtlData?.filter((row) =>
    Object.keys(filtersItemDtlData).every((key) =>
      row[key].toLowerCase().includes(filtersItemDtlData[key].toLowerCase())
    )
  );

  const handleDtlFilterChange = (field, value) => {
    debugger;
    setFiltersItemDtlData((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };

  var itemDetailsColumns = [
    {
      title: "Roll Code",
      field: "RollCode",
      width: "100px",

      filterComponent: () => (
        <input
          type="text"
          id="RollCode"
          value={filtersItemDtlData.RollCode}
          onChange={(e) => handleDtlFilterChange("RollCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Invoice",
      field: "Invoice",
      width: "200px",

      filterComponent: () => (
        <input
          type="text"
          id="Invoice"
          value={filtersItemDtlData.Invoice}
          onChange={(e) => handleDtlFilterChange("Invoice", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Roll No",
      field: "RollNo",
      width: "80px",
      filterComponent: () => (
        <input
          type="text"
          id="RollNo"
          value={filtersItemDtlData.RollNo}
          onChange={(e) => handleDtlFilterChange("RollNo", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Lot No",
      field: "LotNo",
      width: "100px",
      filterComponent: () => (
        <input
          type="text"
          id="LotNo"
          value={filtersItemDtlData.LotNo}
          onChange={(e) => handleDtlFilterChange("LotNo", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Roll Qty",
      field: "RollQty",
      filtering: false,
      width: "100px",
    },
    {
      title: "Roll Width",
      field: "RollWidth",
      filtering: false,
      width: "100px",
    },
    {
      title: "Roll Color",
      field: "RollColor",
      width: "150px",
      filterComponent: () => (
        <input
          type="text"
          id="RollColor"
          value={filtersItemDtlData.RollColor}
          onChange={(e) => handleDtlFilterChange("RollColor", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
    {
      title: "Received Qty",
      field: "ReceivedQty",
      filtering: false,
      width: "100px",
    },
    {
      title: "Take Qty",
      field: "TakeQty",
      filtering: false,
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="Number"
            style={{ height: "30px", padding: "1px", width: "100%" }}
            // value={props.TakeQty}
            defaultValue={props.TakeQty || ""}
            onChange={(e) => {
              debugger;
              props.TakeQty = e.target.value;
            }}
          />
        );
      },
      cellStyle: tableCellStyle,
      // headerStyle: tableHeaderStyle,
    },
  ];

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

  const loadColor = (p_style, p_buyDate) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = p_style;
    var buyDate = p_buyDate;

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

  const loadPo = (color) => {
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var buyDate = selectedBuyDate.label || "0";

    instance
      .post(
        `cutting_stock/get_style_closing_po/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const GetStockData = async () => {
    debugger;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var buydate = selectedBuyDate.label || "0";
    var color = selectedColor.label;
    var po = selectedPo.label || "0";

    if (buyerid && seasonid && styleid && color) {
      instance
        .post(
          `cutting_stock/get_style_closing_data/${encodeURIComponent(
            buyerid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
            styleid
          )}/${encodeURIComponent(buydate)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(po)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);

          if (result !== null) {
            setData(result);
            setItemData(result[0].storeItemData);
          } else {
            toast.error(`Data not found`);
          }
        });
    } else {
      toast.error(`Please select all required filed`);
    }
  };

  const GetStockItemDtlData = async (
    p_RequirementSheetDetailId,
    p_CheckStatus,
    p_TableId
  ) => {
    debugger;

    if (parseInt(p_CheckStatus) == 0) {
      instance
        .post(
          `cutting_stock/get_style_closing_item_dtl_data/${encodeURIComponent(
            p_RequirementSheetDetailId
          )}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);

          if (result !== null) {
            setItemDtlData(result);
          } else {
            toast.error(`Data not found`);
          }
        });
    } else {
      itemData.map((e) => {
        if (e.tableData.id == p_TableId) {
          setItemDtlData(e.ItemDetaisData);
        }
      });
    }
  };

  const addToItemDetaisData = () => {
    debugger;
    itemData.map((e) => {
      if (e.tableData.id == tabelId) {
        e.ItemDetaisData = itemDtlData;
        e.CheckStatus = 1;
      }
    });
    console.log(itemData);
    setItemDtlData([]);
    setFiltersItemDtlData([]);
    setDetailsModal(false);
    setTableId(0);
  };

  const resetForm = () => {
    setSelectedBuyer({
      label: "",
      value: "",
    });
    setSeasonOption([]);
    setSelectedSeason({
      label: "",
      value: "",
    });
    setStyleOption([]);
    setSelectedStyle({
      label: "",
      value: "",
    });
    setBuyDateOption(null);
    setSelectedBuyDate({
      label: "",
      value: "",
    });

    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setData([]);
  };

  const saveResetForm = () => {
    setSelectedColor({ label: "", value: "" });
    setData([]);

    setTableId(0);
    setItemData([]);
    setFilters([]);
    setItemDtlData([]);
    setFiltersItemDtlData([]);
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    itemData.map((e) => {
      if (e.TakeQty > 0) {
        e.ItemDetaisData?.map((elem) => {
          if (elem.TakeQty > 0) {
            DetailArray.push({
              id: 0,
              requirementsheetdetailid: elem.RequirementSheetDetailId,
              itemreceivedqty: e.TakeQty,
              rollcode: elem.RollCode,
              itemreceiveddtlqty: elem.TakeQty,
            });
          }
        });
      }
    });

    const masterData = {};
    masterData.id = 0;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.buydate = selectedBuyDate.label || null;
    masterData.color = selectedColor.label;
    masterData.orderqty = data[0]?.OrderQty || "0";
    masterData.planqty = data[0]?.PlanQty || "0";
    masterData.cuttingqty = data[0]?.CuttingQty || "0";
    masterData.sewingqty = data[0]?.SewingQty || "0";
    masterData.productionqty = data[0]?.ProductionQty || "0";
    masterData.polyqty = data[0]?.PolyQty || "0";
    masterData.receivedqty = data[0]?.ReceivedQty || "0";
    masterData.shipmentqty = data[0]?.ShipmentQty || "0";
    masterData.pono = data[0]?.PoNo || null;
    masterData.remarks = null;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (
      masterData.buyerid &&
      masterData.seasonid &&
      masterData.styleid &&
      masterData.color
    ) {
      if (DetailArray?.length > 0) {
        instance
          .post("cutting_stock/AddUpdateStyleCloseing", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                saveResetForm();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
            }
          });
      } else {
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  return (
    <div>
      <div className="container-fluid m-0 col-md-12">
        <ToastLoad />
        <div className="card">
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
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
                            setSelectedPo({ label: "", value: "" });
                            setData([]);
                            setTableId(0);
                            setItemData([]);
                            setFilters([]);
                            setItemDtlData([]);
                            setFiltersItemDtlData([]);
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
                    <label className="col-md-4  control-label required">
                      Season:
                    </label>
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
                              setSelectedPo({ label: "", value: "" });
                              setData([]);
                              loadStyle(selectedBuyer.value, e.value);
                              setTableId(0);
                              setItemData([]);
                              setFilters([]);
                              setItemDtlData([]);
                              setFiltersItemDtlData([]);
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
                    <label className="control-label  required">Style:</label>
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
                              loadColor(val.value, "0"),

                              setSelectedColor({ label: "", value: "" }),
                              setColorOption([]),
                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),
                              setSelectedPo({ label: "", value: "" }),
                              setData([]),
                              setTableId(0),
                              setItemData([]),
                              setFilters([]),
                              setItemDtlData([]),
                              setFiltersItemDtlData([])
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
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setData([]);
                              loadColor(selectedStyle.value, e.label);
                              setTableId(0);
                              setItemData([]);
                              setFilters([]);
                              setItemDtlData([]);
                              setFiltersItemDtlData([]);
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
                    <label className="control-label required">Color:</label>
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
                              setSelectedPo({ label: "", value: "" }),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              }),
                              loadPo(val.label),
                              setData([]),
                              setTableId(0),
                              setItemData([]),
                              setFilters([]),
                              setItemDtlData([]),
                              setFiltersItemDtlData([])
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Po:</label>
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
                          options={poOption}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([]),
                              setTableId(0),
                              setItemData([]),
                              setFilters([]),
                              setItemDtlData([]),
                              setFiltersItemDtlData([])
                            )
                          }
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3"></div>
              <div className="form-group col-md-3">
                <div className="form-row justify-content-end">
                  <div className="pull-right">
                    <button
                      className="btn btn-info"
                      style={{
                        borderRadius: "4px",
                      }}
                      type="button"
                      onClick={() => {
                        setData([]);
                        setItemData([]);
                        setFilters([]);
                        setItemDtlData([]);
                        setFiltersItemDtlData([]);
                        GetStockData();
                      }}
                    >
                      <i className="fa fa-search"></i>Find
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={resetForm}
                      style={{
                        borderRadius: "4px",
                      }}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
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
            </div>
          </div>
        </div>

        {/* {data?.length > 0 && ( */}
        <>
          <MaterialTable
            title="PRODUCTION AND FINISHING INFORMATION"
            columns={columns}
            data={data.filter((item) => item.Sl !== 1)}
            style={{
              overflowY: "auto",
              textOverflow: "ellipsis",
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
                height: 5,
                width: 10,
                fontSize: "12px",
                overflow: "hidden",
                textTransform: "uppercase",
                paddingTop: "8px",
                paddingBottom: "8px",
                textAlign: "center",
              },
              cellStyle: {
                height: "30px",
                padding: "1px",
                textAlign: "center",
              },
              rowStyle: (rowData) => ({
                fontSize: "15px",
                border: "none",
                height: "10px",
                paddingLeft: "1px",
              }),
              width: "600px",
              maxBodyHeight: "600px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
          <br></br>
          <MaterialTable
            title="Mahedi Test"
            // onSelectionChange={(row) => onSelectList(row)}
            columns={itemColumns}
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
              tableLayout: "fixed",
              headerStyle: {
                position: "sticky",
                height: 10,
                width: "10%",
                position: "sticky",
                top: "0",
                backgroundColor: "#066791",
                color: "#fff",
                fontSize: "12px",
                fontWeight: "bold",
                textTransform: "Uppercase",
                padding: "2px",
                textAlign: "center",
                zIndex: 1000,
              },
              cellStyle: {
                color: "black",
                height: "10px",
                width: "10%",
                // padding: "2px",
                padding: "0px 4px",
                textAlign: "center",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "10px",
                width: "10%",
                padding: "0px",
                textAlign: "center",
              },
              rowStyle: (rowData) => {
                const index =
                  rowData && rowData.tableData ? rowData.tableData.id : -1;
                return {
                  backgroundColor:
                    index !== -1 && index % 2 === 0 ? "#E3F2FD" : "#FAFAFA",
                  color: "white",
                  fontSize: "13px",
                  height: "30px",
                  padding: "5px",
                  textAlign: "center",
                };
              },
              tableCellStyle: {
                padding: "4px",
                position: "sticky",
                top: 20,
                background: "#f5f5f5",
                zIndex: 999,
              },
              filterCellStyle: {
                position: "sticky",
                top: 20,
                backgroundColor: "#f5f5f5",
                zIndex: 999,
                textAlign: "center",
                padding: "2px",
              },
              maxWidth: "900px",
              minWidth: "900px",
              maxBodyHeight: "550px",
              minBodyHeight: "300px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
            components={{
              Cell: (props) => (
                <MTableCell
                  {...props}
                  style={{
                    padding: "4px 4px",
                    height: "24px",
                    textAlign: "center",
                    fontSize: "13px",
                  }}
                />
              ),
            }}
          />
          <div className="form-row justify-content-end">
            <div className="form-group col-md-4 justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "4px" }}
                  onClick={(e) => {
                    postAllData();
                  }}
                >
                  <i className="fa fa-floppy-o "></i>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </>
        {/* )} */}
        <React.Fragment>
          <Modal
            show={detailsModal}
            backdrop="static"
            keyboard={false}
            size="xl"
            centered
            dialogClassName="custom-modal"
          >
            <Modal.Header
              style={{ backgroundColor: "rgb(5 140 17)" }}
              onClick={(e) => setDetailsModal(false)}
              closeButton
            >
              <Modal.Title></Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="card">
                <div
                  className="card-body"
                  style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                >
                  <MaterialTable
                    title="Mahedi Test"
                    columns={itemDetailsColumns}
                    data={filteredDtlData}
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
                      tableLayout: "fixed",
                      headerStyle: {
                        position: "sticky",
                        height: 10,
                        // width: "10%",
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#066791",
                        color: "#fff",
                        fontSize: "12px",
                        fontWeight: "bold",
                        textTransform: "Uppercase",
                        padding: "2px",
                        textAlign: "center",
                        zIndex: 1000,
                      },
                      cellStyle: {
                        color: "black",
                        height: "10px",
                        // width: "10%",
                        // padding: "2px",
                        padding: "0px 4px",
                        textAlign: "center",
                      },
                      rowStyle: {
                        fontSize: "13px",
                        border: "none",
                        height: "10px",
                        // width: "10%",
                        padding: "0px",
                        textAlign: "center",
                      },
                      rowStyle: (rowData) => {
                        const index =
                          rowData && rowData.tableData
                            ? rowData.tableData.id
                            : -1;
                        return {
                          backgroundColor:
                            index !== -1 && index % 2 === 0
                              ? "#E3F2FD"
                              : "#FAFAFA",
                          color: "white",
                          fontSize: "13px",
                          height: "30px",
                          padding: "5px",
                          textAlign: "center",
                        };
                      },
                      tableCellStyle: {
                        padding: "4px",
                        position: "sticky",
                        top: 20,
                        background: "#f5f5f5",
                        zIndex: 999,
                      },
                      filterCellStyle: {
                        position: "sticky",
                        top: 20,
                        backgroundColor: "#f5f5f5",
                        zIndex: 999,
                        textAlign: "center",
                        padding: "2px",
                      },
                      maxWidth: "900px",
                      minWidth: "900px",
                      maxBodyHeight: "600px",
                      minBodyHeight: "300px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                    components={{
                      Cell: (props) => (
                        <MTableCell
                          {...props}
                          style={{
                            padding: "4px 4px",
                            height: "24px",
                            textAlign: "center",
                            fontSize: "13px",
                          }}
                        />
                      ),
                    }}
                  />
                </div>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button
                className="btn btn-success"
                variant="primary"
                onClick={(e) => {
                  addToItemDetaisData();
                }}
              >
                Add
              </Button>
              <Button
                variant="danger"
                className="btn btn-danger"
                onClick={(e) => {
                  setDetailsModal(false);
                  setItemDtlData([]);
                  setFiltersItemDtlData([]);
                  setTableId(0);
                }}
              >
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </React.Fragment>
      </div>
    </div>
  );
}
export default StyleClosingCreate;
