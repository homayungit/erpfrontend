import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
import CreatableSelect from "react-select/creatable";
import tableIcons from "src/views/table_mui/TableMui";
import { MTableFilterRow, MTableCell } from "material-table";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function ItemSearch() {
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
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState([]);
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
  const [itemOption, setItemOption] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: "",
  });
  const [itemCodeOption, setItemCodeOption] = useState([]);
  const [selectedItemCode, setSelectedItemCode] = useState({
    label: "",
    value: "",
  });
  const [itemDescriptionOption, setItemDescriptionOption] = useState([]);
  const [selectedItemDescription, setSelectedItemDescription] = useState({
    label: "",
    value: "",
  });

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

  useEffect(() => {
    loadBuyer();
    loadItem();
    loadItemCode();
    loadItemDesc();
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
    return instance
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

  const loadItem = (value) => {
    instance
      .post(`Item/get_store_item/${encodeURIComponent(value || "0")}`)
      .then((res) => {
        setItemOption(res.data.res);
      });
  };

  const loadItemCode = (value) => {
    instance
      .post(`Item/get_store_item_code/${encodeURIComponent(value || "0")}`)
      .then((res) => {
        setItemCodeOption(res.data.res);
      });
  };

  const loadItemDesc = (value) => {
    instance
      .post(
        `Item/get_store_item_description/${encodeURIComponent(value || "0")}`
      )
      .then((res) => {
        setItemDescriptionOption(res.data.res);
      });
  };

  const filteredData = data?.filter((row) =>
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

  var columns = [
    {
      title: "Season",
      field: "SeasonName",
      filterComponent: () => (
        <input
          type="text"
          id="SeasonName"
          value={filters.SeasonName}
          onChange={(e) => handleFilterChange("SeasonName", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      headerStyle: tableHeaderStyle,
    },
    {
      title: "Style",
      field: "Style",
      filterComponent: () => (
        <input
          type="text"
          id="Style"
          value={filters.Style}
          onChange={(e) => handleFilterChange("Style", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      headerStyle: tableHeaderStyle,
    },
    {
      title: "item group",
      field: "itemgroup",
      filtering: false,
      cellStyle: tableCellStyle,
      headerStyle: tableHeaderStyle,
    },
    {
      title: "Color",
      field: "Color",
      filtering: false,
    },
    {
      title: "item category",
      field: "itemcategory",
      filtering: false,
    },
    {
      title: "uom",
      field: "uom",
      filtering: false,
    },
    {
      title: "item name",
      field: "itemname",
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
      headerStyle: tableHeaderStyle,
    },
    {
      title: "item code",
      field: "itemcode",
      filterComponent: () => (
        <input
          type="text"
          id="itemcode"
          value={filters.itemcode}
          onChange={(e) => handleFilterChange("itemcode", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      headerStyle: tableHeaderStyle,
    },
    {
      title: "item Desc",
      field: "itemDesc",
      filterComponent: () => (
        <input
          type="text"
          id="itemDesc"
          value={filters.itemDesc}
          onChange={(e) => handleFilterChange("itemDesc", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      headerStyle: tableHeaderStyle,
    },
    {
      title: "item color",
      field: "itemcolor",
      filterComponent: () => (
        <input
          type="text"
          id="itemcolor"
          value={filters.itemcolor}
          onChange={(e) => handleFilterChange("itemcolor", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      headerStyle: tableHeaderStyle,
    },
    {
      title: "Color Code",
      field: "ColorCode",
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
      headerStyle: tableHeaderStyle,
    },
    {
      title: "item size",
      field: "itemsize",
      filterComponent: () => (
        <input
          type="text"
          id="itemsize"
          value={filters.itemsize}
          onChange={(e) => handleFilterChange("itemsize", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: tableCellStyle,
      headerStyle: tableHeaderStyle,
    },
    {
      title: "Stock Qty",
      field: "StockQty",
      filtering: false,
    },
  ];

  const findStockData = () => {
    debugger;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value || "0";
    var styleName = selectedStyle.label | "0";
    var itemName = selectedItem.label || "0";
    var itemCode = selectedItemCode.label || "0";
    var itemDesc = selectedItemDescription.label || "0";

    if (buyerId) {
      if (
        selectedItem.label ||
        selectedItemCode.label ||
        selectedItemDescription.label
      ) {
        instance
          .post(
            `Item/get_stock_item_search_data/${encodeURIComponent(
              buyerId
            )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
              styleName
            )}/${encodeURIComponent(itemName)}/${encodeURIComponent(
              itemCode
            )}/${encodeURIComponent(itemDesc)}`
          )
          .then((res) => {
            debugger;
            var value = JSON.parse(res.data.res);
            setData(value);
          });
      } else {
        toast.error(`Select Item Name or Code or Description`);
      }
    } else {
      toast.error("Please select all required fields");
    }
  };

  const resetForm = () => {
    setData([]);
    setFilters([]);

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

    setSelectedItem({
      label: "",
      value: "",
    });

    setSelectedItemCode({
      label: "",
      value: "",
    });

    setSelectedItemDescription({
      label: "",
      value: "",
    });
  };

  return (
    <div>
      <div className="container-fluid m-0 col-md-12">
        <ToastLoad />
        <div className="card">
          <div>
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
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Item:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="nameoftoid"
                        defaultValue={{
                          value: selectedItem.value ? selectedItem.value : "",
                          label: selectedItem.label ? selectedItem.label : "",
                        }}
                        render={({ onChange, value, label, name, ref }) => (
                          <Autocomplete
                            id={"combo-box-demo"}
                            // disabled={
                            //   parseInt(editdata?.serial) > 0 ? true : false
                            // }
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedItem.value
                                ? selectedItem.value
                                : "",
                              label: selectedItem.label
                                ? selectedItem.label
                                : "",
                            }}
                            options={itemOption || []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, value) => {
                              if (e) {
                                e.preventDefault();
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;

                                setSelectedItem({
                                  label: dddd,
                                  value: dddd,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (e) {
                                loadItem(value);
                                if (value !== "") {
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;
                                  setSelectedItem({
                                    label: dddd,
                                    value: dddd,
                                  });
                                }
                              }
                            }}
                            style={{
                              // width: auto,
                              background: "white",
                              color: "black",
                              // fontWeight: 300,
                            }}
                            renderInput={(params) => (
                              <TextField
                                // type="number"
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Item Code:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="nameoftoid"
                        defaultValue={{
                          value: selectedItemCode.value
                            ? selectedItemCode.value
                            : "",
                          label: selectedItemCode.label
                            ? selectedItemCode.label
                            : "",
                        }}
                        render={({ onChange, value, label, name, ref }) => (
                          <Autocomplete
                            id={"combo-box-demo"}
                            // disabled={
                            //   parseInt(editdata?.serial) > 0 ? true : false
                            // }
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedItemCode.value
                                ? selectedItemCode.value
                                : "",
                              label: selectedItemCode.label
                                ? selectedItemCode.label
                                : "",
                            }}
                            options={itemCodeOption || []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, value) => {
                              if (e) {
                                e.preventDefault();
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;

                                setSelectedItemCode({
                                  label: dddd,
                                  value: dddd,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (e) {
                                loadItemCode(value);
                                if (value !== "") {
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;
                                  setSelectedItemCode({
                                    label: dddd,
                                    value: dddd,
                                  });
                                }
                              }
                            }}
                            style={{
                              // width: auto,
                              background: "white",
                              color: "black",
                              // fontWeight: 300,
                            }}
                            renderInput={(params) => (
                              <TextField
                                // type="number"
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Item Description:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="nameoftoid"
                        defaultValue={{
                          value: selectedItemDescription.value
                            ? selectedItemDescription.value
                            : "",
                          label: selectedItemDescription.label
                            ? selectedItemDescription.label
                            : "",
                        }}
                        render={({ onChange, value, label, name, ref }) => (
                          <Autocomplete
                            id={"combo-box-demo"}
                            // disabled={
                            //   parseInt(editdata?.serial) > 0 ? true : false
                            // }
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedItemDescription.value
                                ? selectedItemDescription.value
                                : "",
                              label: selectedItemDescription.label
                                ? selectedItemDescription.label
                                : "",
                            }}
                            options={itemDescriptionOption || []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, value) => {
                              if (e) {
                                e.preventDefault();
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;

                                setSelectedItemDescription({
                                  label: dddd,
                                  value: dddd,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (e) {
                                loadItemDesc(value);
                                if (value !== "") {
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;
                                  setSelectedItemDescription({
                                    label: dddd,
                                    value: dddd,
                                  });
                                }
                              }
                            }}
                            style={{
                              // width: auto,
                              background: "white",
                              color: "black",
                              // fontWeight: 300,
                            }}
                            renderInput={(params) => (
                              <TextField
                                // type="number"
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                        ref={register}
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
                          setFilters([]);
                          findStockData();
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
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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
  );
}
export default ItemSearch;
