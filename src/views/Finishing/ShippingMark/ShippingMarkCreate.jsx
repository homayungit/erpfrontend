import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import GlobalValue from "src/GlobalValue";

function ShippingMarkCreate() {
  const globalValue = useContext(GlobalValue);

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
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [tempData, setTempData] = useState([]);
  const [data, setData] = useState([]);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [poTotalQty, setPoTotalQty] = useState(0);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyer();
    loadCompany();
  }, []);

  const loadBuyer = () => {
    return instance
      .post(`SendFinishGoods/get_finishing_search_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_search_season/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    //debugger;

    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_po/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadColor = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;
    var param5 = "0";

    instance
      .post(
        `Common/get_ppc_po_poly_rpt/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}/${encodeURIComponent(param5)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  var columns = [
    {
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div
          style={{
            color: rowData.Status == "Solid" ? "#DA1884" : "Blue",
          }}
        >
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Pcb",
      field: "Pcb",
    },
    {
      title: "Carton Qty",
      field: "CartonQty",
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.CartonQty || ""}
            onChange={(e) => {
              debugger;
              props.CartonQty = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Article No",
      field: "ArticleNo",
      width: "140px",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.ArticleNo || ""}
            onChange={(e) => {
              debugger;
              props.ArticleNo = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Barcode",
      field: "Barcode",
      width: "140px",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.Barcode || ""}
            onChange={(e) => {
              debugger;
              props.Barcode = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Net Weight",
      field: "NetWeight",
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.NetWeight || ""}
            onChange={(e) => {
              debugger;
              props.NetWeight = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Gross Weight",
      field: "GrossWeight",
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.GrossWeight || ""}
            onChange={(e) => {
              debugger;
              props.GrossWeight = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Size Sl",
      field: "SizeSl",
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.SizeSl || ""}
            onChange={(e) => {
              debugger;
              props.SizeSl = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Msu",
      field: "Msu",
      width: "150px",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.Msu || ""}
            onChange={(e) => {
              debugger;
              props.Msu = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
  ];

  var columns2 = [
    {
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div
          style={{
            color: rowData.Status == "Solid" ? "#DA1884" : "Blue",
          }}
        >
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Pcb",
      field: "Pcb",
    },
    {
      title: "Carton Qty",
      field: "CartonQty",
      width: "100px",
    },
    {
      title: "Article No",
      field: "ArticleNo",
      width: "140px",
    },
    {
      title: "Barcode",
      field: "Barcode",
      width: "140px",
    },
    {
      title: "Net Weight",
      field: "NetWeight",
      width: "100px",
    },
    {
      title: "Gross Weight",
      field: "GrossWeight",
      width: "100px",
    },
    {
      title: "Size Sl",
      field: "SizeSl",
      width: "100px",
    },
    {
      title: "Msu",
      field: "Msu",
      width: "150px",
    },
  ];

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    // setSeasonOption([]);
    // setStyleOption([]);

    // setSelectedBuyer({ value: "", label: "" });
    // setSelectedSeason({ value: "", label: "" });
    // setSelectedStyle({ value: "", label: "" });
    // setSelectedPo({ value: "", label: "" });
    setPoTotalQty(0);
    setData([]);
    setTempData([]);
  };

  const GetShippingMarkerData = () => {
    setTempData([]);

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var po = selectedPo.label;
    var color = selectedColor.label;

    instance
      .post(
        `Packing/get_shipping_mark_data/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(po)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var vResult = JSON.parse(res.data.res);
        if (vResult !== null) {
          setTempData(vResult);
        } else {
          toast.error(`Data not found`);
        }
      });
  };

  const AddNew = () => {
    debugger;
    var vTotalQty = 0,
      vArray = [],
      vStatus = 0,
      vDataAddStatus = 0;

    tempData.map((e) => {
      if (e.tableData.checked === true) {
        vDataAddStatus = 1;
        data.map((ele) => {
          if (
            e.Status == ele.Status &&
            selectedColor.label == ele.Color &&
            e.Size == ele.Size
          ) {
            vStatus = 1;
          }
        });
      }
    });

    if (parseInt(vDataAddStatus) == 1) {
      if (parseInt(vStatus) == 0) {
        tempData.map((e) => {
          if (e.tableData.checked === true) {
            e.Color = selectedColor.label;
            vTotalQty = parseInt(vTotalQty) + parseInt(e.CartonQty);
            vArray.push(e);
          }
        });

        setData([...data, ...vArray]);
        setTempData([]);
        setPoTotalQty(parseInt(vTotalQty) + parseInt(poTotalQty));
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Details data not found`);
    }
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    data.forEach((data) => {
      DetailArray.push({
        id: 0,
        color: data.Color,
        itemstatus: data.Status,
        size: data.Size,
        pcb: data.Pcb,
        cartonqty: data.CartonQty,
        articleno: data.ArticleNo,
        barcode: data.Barcode,
        netweight: data.NetWeight,
        grossweight: data.GrossWeight,
        sizesl: parseInt(data.SizeSl),
        msu: data.Msu,
      });
    });

    var masterData = {};

    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label &&
      selectedCompany.value &&
      parseInt(poTotalQty) > 0
    ) {
      if (DetailArray.length > 0) {
        masterData.id = 0;
        masterData.buyerid = parseInt(selectedBuyer.value);
        masterData.seasonid = parseInt(selectedSeason.value);
        masterData.styleid = parseInt(selectedStyle.value);
        masterData.pono = selectedPo.label;
        masterData.companyid = selectedCompany.value;
        masterData.pototalqty = parseInt(poTotalQty);

        masterData.detailData = DetailArray;

        const master = { ...masterData, ...globalValue };

        instance
          .post("Packing/CreateUpdateShippingMark", JSON.stringify(master))
          .then((res) => {
            var masterId = res.data.res;

            if (parseInt(masterId) > 0) {
              toast.success(`Successfully Saved`);
              // setTimeout(function () {
              //   resetForm();
              // }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        setTimeout(function () {
          toast.error(`Details data not found!!!`);
        }, 1000);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Buyer:</label>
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
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });

                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });

                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });

                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setTempData([]);
                          setData([]);

                          handleChangeBuyer(e.value);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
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
                  <label className="col-md-4  control-label">Season :</label>
                  <div className="col-md-7 ">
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

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setTempData([]);
                            setData([]);

                            loadStyle(selectedBuyer.value, e.value, 0);
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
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
                            setPoOption([]),
                            setSelectedPo({ label: "", value: "" }),

                            setColorOption([]),
                            setSelectedColor({ label: "", value: "" }),
                            setTempData([]),
                            setData([]),

                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            }),
                            loadPo(
                              selectedBuyer.value,
                              selectedSeason.value,
                              val.value,
                              0
                            )
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadStyle(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e
                            );
                          }
                        }}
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
                  <label className="control-label">PO:</label>
                </div>
                <div className="col-lg-7">
                  <Controller
                    control={control}
                    name="po"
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
                        options={poOption ? poOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setColorOption([]),
                            setSelectedColor({ label: "", value: "" }),
                            setTempData([]),
                            setData([]),

                            setSelectedPo({
                              label: val.label,
                              value: val.value,
                            }),
                            loadColor(
                              selectedBuyer.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              val.label
                            )
                          )
                        }
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadPo(
                              selectedBuyer.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              e
                            );
                          }
                        }}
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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Color:</label>
                </div>
                <div className="col-lg-7">
                  <Controller
                    control={control}
                    name="nameoftoid"
                    defaultValue={{
                      value: selectedColor.value || "",
                      label: selectedColor.label || "",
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
                          value: selectedColor.value || "",
                          label: selectedColor.label || "",
                        }}
                        options={colorOption || []}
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

                            setSelectedColor({
                              label: dddd,
                              value: dddd,
                            });
                            setTempData([]);
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedColor({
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
            <div className="form-group col-md-9 justify-content-end">
              <div className="pull-right" style={{ marginRight: "2.5em" }}>
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "4px" }}
                  onClick={() => GetShippingMarkerData()}
                >
                  <i className="fa fa-search"> </i> View
                </button>
                <button
                  className="btn btn-danger"
                  style={{ borderRadius: "4px" }}
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i> Reset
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

          {tempData?.length > 0 && (
            <div>
              <MaterialTable
                title="PACKING DETAILS"
                // onSelectionChange={(row) => onSelectList(row)}
                columns={columns}
                data={tempData}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  tableLayout: "fixed",
                  toolbar: false,
                  search: false,
                  selection: true,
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
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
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
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
              <div className="form-row">
                <div className="form-group col-md-12 justify-content-end">
                  <div className="pull-right" style={{ marginRight: "2.5em" }}>
                    <button
                      id="btnAddNew"
                      className="btn btn-primary"
                      type="button"
                      onClick={AddNew}
                    >
                      <i className="fa fa-plus-circle"></i> Add to list
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {data?.length > 0 && (
            <div>
              <MaterialTable
                title="PACKING DETAILS"
                // onSelectionChange={(row) => onSelectList(row)}
                columns={columns2}
                data={data}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  tableLayout: "fixed",
                  toolbar: false,
                  search: false,
                  selection: false,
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
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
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
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right required">
                      <label className="control-label">Company:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="transporter"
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
                            options={companyOption ? companyOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedCompany({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedCompany.label,
                              value: selectedCompany.value,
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
                      <label
                        className="control-label"
                        // style={{ color: "white", fontSize: "15px" }}
                      >
                        Po Total Qty:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="description"
                        id="description"
                        // defaultValue={shipDate}
                        value={poTotalQty}
                        onChange={(e) => {
                          setPoTotalQty(e.target.value);
                        }}
                        // ref={register({ required: true })}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3"></div>
                <div className="form-group col-md-3">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={(e) => {
                        // setIsSubmitDisabled(true);
                        postAllData();
                      }}
                      // disabled={isSubmitDisabled}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-floppy-o "></i>
                      submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ShippingMarkCreate;
