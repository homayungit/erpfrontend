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

function ColorNameChange() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const inputStyle = {
    width: "100%",
    height: "60px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyle1 = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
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

  const globalValue = useContext(GlobalValue);
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [tableSerials, setTableSerials] = useState([]);
  const [orderData, setOrderData] = useState([]);

  const [newColorOption, setNewColorOption] = useState([]);
  const [selectedNewColor, setSelectedNewColor] = useState({
    label: "",
    value: "",
  });
  const [selectedColorNameCode, setSelectedColorNameCode] = useState({
    ColorName: "",
    ColorCode: "",
  });
  const [remark, setRemark] = useState("");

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
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  var columns = [
    {
      title: "Status",
      field: "Status",
    },
    {
      title: "Color",
      field: "color",
    },
  ];

  var columns1 = [
    {
      title: "Status",
      field: "Status",
      width: 150,
      render: (rowData) => (
        <div
          style={{
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
        >
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "Color",
      field: "color",
      width: 150,
      render: (rowData) => (
        <div
          style={{
            color:
              orderData?.[0]?.color && rowData.color !== orderData[0].color
                ? "red"
                : "",
          }}
        >
          {rowData.color}
        </div>
      ),
    },
    // {
    //     title: "error",
    //     field: "Error",
    //     render: (rowData) => (
    //         <div
    //             style={{
    //                 backgroundColor: rowData.Error ? "#FAA0A0" : "",
    //                 marginRight: "3px",
    //                 // paddingLeft: "5px",
    //             }}
    //         >
    //             {rowData.Error}
    //         </div>
    //     ),
    // },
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

  const loadPo = (buyerId, seasonId, styleId) => {
    return instance
      .post(
        `Common/get_po_buyer_wise_by_order_infoupd/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const loadColor = (po) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    instance
      .post(
        `Common/get_po_color_buyer_wise_plan_board/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadAllColor = () => {
    instance.post(`MismatchUpdate/get_all_color`).then((res) => {
      setNewColorOption(res.data.res);
    });
  };

  const findColor = () => {
    setTableSerials([]);
    var buyerId = selectedBuyer.value;
    var buyerName = selectedBuyer.label;
    var seasonId = selectedSeason.value;
    var seasonName = selectedSeason.label;
    var styleId = selectedStyle.value;
    var styleName = selectedStyle.label;
    var po = selectedPo.label;
    var color = selectedColor.label;

    if (buyerId && seasonId && styleId && po && color) {
      instance
        .post(
          `MismatchUpdate/get_color/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(buyerName)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(seasonName)}/${encodeURIComponent(
            styleId
          )}/${encodeURIComponent(styleName)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          var value = JSON.parse(res.data.res);
          if (value) {
            var orderdata = value.filter((item) => item.Sl === 1);
            var tblSrl = [];

            if (orderdata.length === 1) {
              value.forEach((val) => {
                tblSrl.push(val.Status);
              });
            }

            setTableSerials([...tblSrl]);
            setData(value);
            setOrderData(orderdata);
            loadAllColor();
          }
        });
    } else {
      toast.error("Please select all required fields");
    }
  };

  const updateColor = async () => {
    var masterData = {};

    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label &&
      orderData.length === 1 &&
      selectedNewColor.label &&
      remark.trim()
    ) {
      masterData.buyerid = parseInt(selectedBuyer.value);
      masterData.buyername = selectedBuyer.label;
      masterData.seasonid = parseInt(selectedSeason.value);
      masterData.seasonname = selectedSeason.label;
      masterData.styleid = parseInt(selectedStyle.value);
      masterData.stylename = selectedStyle.label;
      masterData.po = selectedPo.label;
      masterData.colorid = parseInt(selectedColor.value);
      masterData.colorname = selectedColor.label;
      masterData.newcolorid = parseInt(selectedNewColor.value);
      masterData.newcolorname = selectedNewColor.label;
      masterData.remarks = remark.trim();
      masterData.tableserials = tableSerials.join(",");

      const master = { ...masterData, ...globalValue };

      await instance
        .post("MismatchUpdate/UpdateOrderPo", JSON.stringify(master))
        .then((res) => {
          var masterId = res.data.res;

          if (parseInt(masterId) > 0) {
            toast.success(`Updated Successfully`);
            setTimeout(function () {
              resetForm();
            }, 1200);
          } else {
            toast.error(`Data not update!!!`);
          }
        });
    } else {
      toast.error("Please select all required fields");
    }
    setIsUpdateDisabled(false);
  };

  const resetForm = () => {
    setSelectedNewColor({
      label: "",
      value: "",
    });
    setSelectedColorNameCode({
      ColorName: "",
      ColorCode: "",
    });
    setRemark("");
    setTableSerials("");
    setData([]);
    setOrderData([]);
    setIsUpdateDisabled(false);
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
                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setSelectedColor({ label: "", value: "" });
                              setSelectedNewColor({
                                label: "",
                                value: "",
                              });
                              setSelectedColorNameCode({
                                ColorName: "",
                                ColorCode: "",
                              });
                              setRemark("");
                              setData([]);
                              setOrderData([]);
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
                              options={seasonOption}
                              onChange={(e) => {
                                onChange(e.label);

                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedStyle({ label: "", value: "" });
                                setStyleOption([]);
                                setPoOption([]);
                                setSelectedPo({ label: "", value: "" });
                                setSelectedColor({ label: "", value: "" });
                                setSelectedNewColor({
                                  label: "",
                                  value: "",
                                });
                                setSelectedColorNameCode({
                                  ColorName: "",
                                  ColorCode: "",
                                });
                                setRemark("");
                                setData([]);
                                setOrderData([]);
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
                                setPoOption([]),
                                setSelectedPo({ label: "", value: "" }),
                                setSelectedColor({ label: "", value: "" }),
                                setSelectedNewColor({
                                  label: "",
                                  value: "",
                                }),
                                setSelectedColorNameCode({
                                  ColorName: "",
                                  ColorCode: "",
                                }),
                                setRemark(""),
                                setData([]),
                                setOrderData([]),
                                loadPo(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.value
                                )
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
                      <label className="control-label required">Po:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="PoId"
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
                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedColor({ label: "", value: "" }),
                                setColorOption([]),
                                setSelectedNewColor({
                                  label: "",
                                  value: "",
                                }),
                                setSelectedColorNameCode({
                                  ColorName: "",
                                  ColorCode: "",
                                }),
                                setRemark(""),
                                setData([]),
                                setOrderData([]),
                                loadColor(val.label)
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
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedNewColor({
                                  label: "",
                                  value: "",
                                }),
                                setSelectedColorNameCode({
                                  ColorName: "",
                                  ColorCode: "",
                                }),
                                setRemark(""),
                                setData([]),
                                setOrderData([])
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
                <div className="form-group col-md-9">
                  <div className="form-row justify-content-end">
                    <div className="pull-right">
                      <button
                        className="btn btn-info"
                        style={{
                          borderRadius: "4px",
                        }}
                        type="button"
                        onClick={() => {
                          findColor();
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
              <div className="form-row"></div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-8">
            <div className="row">
              <div className="col-md-12">
                <MaterialTable
                  title="ORDER INFORMATION"
                  columns={columns}
                  data={orderData}
                  style={{
                    // whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    minWidth: "300px",
                  }}
                  options={{
                    selection: false,
                    showTitle: true,
                    toolbar: true,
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
                    },
                    cellStyle: {
                      backgroundColor: "white",
                      color: "black",
                      height: "30px",
                      padding: "1px",
                    },
                    rowStyle: {
                      fontSize: "15px",
                      border: "none",
                      height: "10px",
                      padding: "1px",
                    },
                    width: "300px",
                    minBodyWidth: "300px",
                    maxBodyHeight: "300px",
                    overflowY: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </div>
            </div>
            <div style={{ height: "15px" }} />
            {orderData.length === 1 && (
              <div>
                <div className="form-row bg-white p-3">
                  <div className="form-group col-md-4">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Changed Color:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          control={control}
                          name="ChangedColor"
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
                              options={newColorOption ? newColorOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedNewColor({
                                    label: val.label,
                                    value: val.value,
                                  }),
                                  setSelectedColorNameCode({
                                    ColorName: val.description,
                                    ColorCode: val.code,
                                  })
                                )
                              }
                              value={{
                                label: selectedNewColor.label,
                                value: selectedNewColor.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row col-md-4">
                    <div className="col-lg-6 text-right">
                      <label className="control-label ">Color Name: </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="ColorName"
                        id="ColorName"
                        defaultValue={selectedColorNameCode.ColorName}
                      />
                    </div>
                  </div>
                  <div className="row col-md-4">
                    <div className="col-lg-6 text-right">
                      <label className="control-label ">Color Code: </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="ColorCode"
                        id="ColorCode"
                        defaultValue={selectedColorNameCode.ColorCode}
                      />
                    </div>
                  </div>
                  <div style={{ height: "5px" }} />

                  <div
                    className="row  col-md-8"
                    style={{ paddingLeft: "15px" }}
                  >
                    <div className="col-lg-2 text-right required">
                      <label className="control-label "> Remarks: </label>
                    </div>
                    <div className="col-lg-10">
                      <textarea
                        rows="4"
                        type="text"
                        style={inputStyle}
                        name="remarks"
                        //placeholder="Remarks"
                        defaultValue={remark}
                        onChange={(e) => {
                          setRemark(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12 text-right">
                    <button
                      style={{ borderRadius: "4px" }}
                      type="button"
                      className="btn btn-primary"
                      disabled={isUpdateDisabled}
                      onClick={() => {
                        setIsUpdateDisabled(true);
                        updateColor();
                      }}
                    >
                      {" "}
                      Update
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="col-md-4">
            <MaterialTable
              title="PRODUCTION AND FINISHING INFORMATION"
              columns={columns1}
              data={data.filter((item) => item.Sl !== 1)}
              style={{
                overflowY: "auto",
                textOverflow: "ellipsis",
              }}
              options={{
                selection: false,
                showTitle: true,
                toolbar: true,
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
                },
                cellStyle: {
                  height: "30px",
                  padding: "1px",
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
          </div>
        </div>
      </div>
    </div>
  );
}
export default ColorNameChange;
