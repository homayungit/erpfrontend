import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import * as Yup from "yup";
import { Button, Modal } from "react-bootstrap";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import ReportBaseURL from "src/axios/ReportUrl";

function MaterialStatus() {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;

  const globalValue = useContext(GlobalValue);
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState([]);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [type, setType] = useState("StyleWise");

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeason = (buyerId, brandId) => {
    return instance
      .post(`CommonBrand/get_season_by_buyer_brand/${buyerId}/${brandId}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadIman = (seasonId) => {
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value ? selectedBrand.value : "0";
    var styleId = "0";

    return instance
      .post(
        `CommonBrand/get_style_buyer_season_brand_wise/${buyerId}/${brandId}/${seasonId}/${styleId}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleTypeChange = (e) => {
    setData([]);
    setFilters([]);
    setType(e.target.value);
  };

  //--------Custom Filter Mahedi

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

  const filteredData = data.filter((row) =>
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

  //--------End Custom Filter

  var columns = [
    {
      title: "SL",
      field: "sl",
      width: "20px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
    },
    {
      title: "Style",
      field: "Style",
      hidden: type == "StyleWise" ? false : true,
      filterComponent: () => (
        <input
          type="text"
          id="Style"
          value={filters.Style}
          onChange={(e) => handleFilterChange("Style", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "Po",
      field: "PoNo",
      hidden: type == "PoWise" ? false : true,
      filterComponent: () => (
        <input
          type="text"
          id="PoNo"
          value={filters.PoNo}
          onChange={(e) => handleFilterChange("PoNo", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "Color",
      field: "Color",
      hidden: type == "ColorWise" ? false : true,
      filterComponent: () => (
        <input
          type="text"
          id="Color"
          value={filters.Color}
          onChange={(e) => handleFilterChange("Color", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    // {
    //   title: "Our Ref",
    //   field: "OurRef",
    //   filtering: false,
    // },
    {
      title: "Item Type",
      field: "ItemCategoryName",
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
    },
    {
      title: "pdm/Item Code",
      field: "ItemCode",
      filterComponent: () => (
        <input
          type="text"
          id="ItemCode"
          value={filters.ItemCode}
          onChange={(e) => handleFilterChange("ItemCode", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "Item",
      field: "ItemName",
      filterComponent: () => (
        <input
          type="text"
          id="ItemName"
          value={filters.ItemName}
          onChange={(e) => handleFilterChange("ItemName", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "Uom",
      field: "Uom",
      filterComponent: () => (
        <input
          type="text"
          id="Uom"
          value={filters.Uom}
          onChange={(e) => handleFilterChange("Uom", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      filtering: false,
    },
    {
      title: "Booking Qty",
      field: "BookingQty",
      filtering: false,
    },
    {
      title: "Rec Qty",
      field: "ReceivedQty",
      filtering: false,
    },
    {
      title: "Rec Bal",
      field: "ReceivedBalance",
      filtering: false,
    },
    {
      title: "Issue Qty",
      field: "IssueQty",
      filtering: false,
    },
    {
      title: "Stock Qty",
      field: "StockQty",
      filtering: false,
    },
    {
      title: "Status",
      field: "Status",
      // width: "50px",
      render: (row) => (
        <div
          style={{
            backgroundColor: DefineColor(row.Status),
            color: "white",
            padding: "3px",
            borderRadius: "5px",
          }}
        >
          {row.Status}
        </div>
      ),
      filterComponent: () => (
        <input
          type="text"
          id="Status"
          value={filters.Status}
          onChange={(e) => handleFilterChange("Status", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
  ];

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

  const getMaterialSummaryData = () => {
    if (selectedBuyer.value && selectedSeason.value && selectedStyle.label) {
      debugger;

      setData([]);
      setFilters([]);
      instance
        .post(
          `Material/get_material_summary_data/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.label
          )}/${encodeURIComponent(type)}`
        )
        .then((res) => {
          var Result = JSON.parse(res.data.res);
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(Result);
          }
        });
    } else {
      toast.error("Please Select All Required Fields!!!");
    }
  };

  const resetForm = (e) => {
    setData([]);
    setFilters([]);

    setType("StyleWise");
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
  };

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#EEF7FF", paddingTop: "20px" }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-2 text-right">
                  {/* <label className="control-label required">
                    Packing Type:
                  </label> */}
                </div>
                <div className="col-lg-10">
                  <input
                    type="radio"
                    value="StyleWise"
                    checked={type === "StyleWise"}
                    onChange={handleTypeChange}
                  />{" "}
                  <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                    Style Wise
                  </span>
                  <input
                    style={{ marginLeft: "20px", color: "blue" }}
                    type="radio"
                    value="PoWise"
                    checked={type === "PoWise"}
                    onChange={handleTypeChange}
                  />{" "}
                  <span style={{ color: "blue", fontWeight: "bold" }}>
                    Po Wise
                  </span>
                  <input
                    style={{ marginLeft: "20px", color: "blue" }}
                    type="radio"
                    value="ColorWise"
                    checked={type === "ColorWise"}
                    onChange={handleTypeChange}
                  />{" "}
                  <span style={{ color: "green", fontWeight: "bold" }}>
                    Color Wise
                  </span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="row form-group">
                <label className="col-sm-4  control-label required">
                  Buyer:
                </label>
                <div className="col-sm-8 ">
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
                        onChange={(val) => {
                          loadSeason(val.value, "0");

                          setSelectedSeason({ label: "", value: "" });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });

                          setSelectedBuyer({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedBuyer.label,
                          value: selectedBuyer.value,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                    defaultValue={null}
                  />
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="row form-group">
                <label className="col-sm-4  control-label required">
                  Season:
                </label>
                <div className="col-sm-8 ">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={seasonOption}
                        onChange={(val) => {
                          loadIman(val.value);
                          setSelectedStyle({ label: "", value: "" });
                          setSelectedSeason({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedSeason.label,
                          value: selectedSeason.value,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                    defaultValue={null}
                  />
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="row form-group">
                <label className="col-sm-4 control-label required">
                  Style:
                </label>
                <div className="col-sm-8 ">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={styleOption}
                        onChange={(val) => {
                          setSelectedStyle({
                            label: val.label,
                            value: val.value,
                          });
                        }}
                        value={{
                          label: selectedStyle.label,
                          value: selectedStyle.value,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                    defaultValue={null}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className="pull-right"
                // style={{ marginRight: "1em" }}
              >
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "5px" }}
                  onClick={getMaterialSummaryData}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button
                  style={{ borderRadius: "5px" }}
                  className="btn btn-danger"
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button
                  style={{ borderRadius: "5px" }}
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

          {data.length > 0 && (
            <MaterialTable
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
                  padding: "2px",
                  textAlign: "center",
                  zIndex: 1000,
                },
                cellStyle: {
                  color: "black",
                  height: "10px",
                  width: "10%",
                  padding: "2px",
                  textAlign: "center",
                },
                rowStyle: {
                  fontSize: "13px",
                  border: "none",
                  height: "10px",
                  width: "10%",
                  padding: "1px",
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
                // rowStyle: {
                //   fontSize: "13px",
                //   border: "none",
                //   height: "10px",
                //   width: "10%",
                //   padding: "1px",
                //   textAlign: "center",
                // },
                filterCellStyle: {
                  position: "sticky",
                  top: 20,
                  background: "#f5f5f5",
                  zIndex: 999,
                },
                // fixedColumns: {
                //   left: 3,
                //   right: 0,
                // },
                width: "900px",
                maxBodyHeight: "600px",
                minBodyHeight: "300px",
                overflowY: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
          )}
        </div>
      </div>
    </>
  );
}
export default MaterialStatus;
