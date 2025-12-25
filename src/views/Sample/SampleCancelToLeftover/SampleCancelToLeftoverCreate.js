import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
require("../../../views/Store/GrnIssue/issue.css");

function SampleCancelToLeftoverCreate() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [leftoverData, setLeftoverData] = useState([]);
  const [totalTakenQty, setTotalTakenQty] = useState(0);

  const [selectedNameOfTo, setSelectedNameOfTo] = useState(null);
  const [selectedRefMobile, setSelectedRefMobile] = useState(null);

  const [selectedAddress, setSelectedAddress] = useState(null);
  const [selectedAttention, setSelectedAttention] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [date, setDate] = useState(null);
  const [gatePass, setGatePass] = useState(null);

  const [selectedTakenType, setSelectedTakenType] = useState({
    label: "",
    value: "",
  });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [renderGiftSample, setRenderGiftSample] = useState(false);

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  const [leftoverPcs, setLeftoverPcs] = useState(0);
  const [balanceAvailable, setBalanceAvailable] = useState(0);
  const [takenPcs, setTakenPcs] = useState(0);

  const [isReturn, setIsReturn] = useState(0);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    getDateTime();
    loadCompany();
    loadUserOptions();
  }, []);

  const handelChangeIsReturnCheckBox = (e) => {
    if (e.target.checked == true) {
      setIsReturn(1);
    } else {
      setIsReturn(0);
    }
  };

  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  const getDateTime = () => {
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setDate(vDate);
    console.log(date);
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const inputStyle = {
    width: "100%",
    height: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    ":focus": {
      border: "1px solid rgb(179, 219, 255)",
    },
  };

  const { control, errors, reset } = useForm({
    mode: "onTouched",
  });

  const loadCompany = () => {
    instance.post(`sample/cancel_to_leftover_company`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadBuyerOptions = (companyid) => {
    return instance
      .post(`sample/cancel_to_leftover_buyer/${encodeURIComponent(companyid)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (companyId, buyerId) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);
    instance
      .post(
        `sample/cancel_to_leftover_season/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (seasonId) => {
    return instance
      .post(
        `sample/cancel_to_leftover_style/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          seasonId
        )}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadColorOptions = (styleId) => {
    return instance
      .post(
        `sample/cancel_to_leftover_color/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: "0", label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (styl, color) => {
    return instance
      .post(
        `sample/cancel_to_leftover_size/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };
  const loadData = () => {
    setData([]);
    const companyid = selectedCompany.value || 0;
    const buyerid = selectedBuyer.value || 0;
    const seasonid = selectedSeason.value || 0;
    const styleid = selectedStyle.value || 0;
    const color = selectedColor.label || 0;
    const size = selectedSize.label || 0;

    if (buyerid && seasonid && styleid && color && size) {
      instance
        .post(
          `sample/cancel_to_leftover_list/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(size)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
          } else {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const postAllData = () => {
    setIsDisabled(true);
    var DetailArray = [];
    data?.forEach((data) => {
      if (parseInt(data?.takenqty) > 0)
        DetailArray.push({
          id: 0,
          color: data.Color,
          size: data.Size,
          takenqty: parseInt(data.takenqty),
          active: 1,
        });
    });
    const masterData = {};
    masterData.id = parseInt(data[0]?.id) || 0;
    masterData.refferenceBy = parseInt(selectedUser.value) || 0;
    masterData.refmobile = selectedRefMobile || null;
    masterData.companyid = parseInt(selectedCompany.value) || 0;
    masterData.buyerid = parseInt(selectedBuyer.value) || 0;
    masterData.seasonid = parseInt(selectedSeason.value) || 0;
    masterData.styleid = parseInt(selectedStyle.value) || 0;
    masterData.gatepass = gatePass ? gatePass : "";
    masterData.date = date;
    masterData.detaildata = DetailArray;
    const master = { ...masterData, ...globalValue };

    if (
      !(
        masterData.companyid &&
        masterData.buyerid &&
        masterData.seasonid &&
        masterData.styleid &&
        masterData.date &&
        masterData.refferenceBy &&
        masterData.refmobile
      )
    ) {
      toast.error(`Please Enter All Required Fields !`);
      return;
    } else if (DetailArray.length === 0) {
      toast.error(`Details data not found !`);
      return;
    } else {
      instance
        .post("sample/CreateCancelToLeftover", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);
            resetForm();
            setTimeout(function () {
              resetForm();
              setIsDisabled(false);
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    }
  };
  const resetForm = (e) => {
    setGatePass(null);
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setIsReturn(0);
    setSelectedNameOfTo("");
    setSelectedRefMobile("");
    setSelectedAddress("");
    setSelectedAttention("");
    setGatePass(null);

    setColorOption([]);
    setSizeOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });

    setUserList([]);
    setSelectedUser({ label: "", value: "" });
    loadUserOptions();
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);
    setLeftoverData([]);
    setData1([]);
    setData([]);
    setTotalTakenQty(0);
    setSelectedTakenType({ lable: "", value: "" });
    loadCompany();
  };

  var columns = [
    {
      title: "id",
      field: "id",
      hidden: true,
    },
    {
      title: "SL",
      field: "sl",
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "Total Cancelled Qty",
      field: "StockAvailablePcs",
    },
    {
      title: "Leftover Pcs",
      field: "LeftoverPcs",
    },
    {
      title: "Available Balance",
      field: "AvailableBalance",
    },
    {
      title: "Taken Qty",
      field: "takenqty",
      render: (row) => {
        return (
          <input
            type="number"
            style={{ ...inputStyle1, width: "120px" }}
            value={row.takenqty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              if (parseInt(row.AvailableBalance) < parseInt(e.target.value)) {
                toast.error("Can't Take more then Available Qty");
                return;
              }
              setData(
                data.map((val) =>
                  val.sl == row.sl
                    ? { ...val, takenqty: parseInt(e.target.value) }
                    : val
                )
              );
            }}
          />
        );
      },
    },
  ];

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row form-group">
                      <label className="col-md-4  control-label p-0">
                        IsReturn ?
                      </label>
                      <div className="col-lg-7">
                        <input
                          style={{ height: "20px", width: "20px" }}
                          type="checkbox"
                          id="isFinal"
                          checked={isReturn === 1 ? "checked" : ""}
                          onChange={handelChangeIsReturnCheckBox}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Name Of To:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle1}
                          name="description"
                          id="description"
                          value={selectedNameOfTo}
                          onChange={(e) => {
                            setSelectedNameOfTo(e.target.value);
                          }}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Address:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle1}
                          name="description"
                          id="description"
                          // defaultValue={shipDate}
                          value={selectedAddress}
                          onChange={(e) => {
                            setSelectedAddress(e.target.value);
                          }}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Attention:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle1}
                          name="description"
                          id="description"
                          // defaultValue={shipDate}
                          value={selectedAttention}
                          onChange={(e) => {
                            setSelectedAttention(e.target.value);
                          }}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Reference By:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                width: 400,
                              }),
                            }}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedUser({
                                  label: val.username,
                                  value: val.id,
                                })
                              )
                            }
                            value={{
                              value: selectedUser.value,
                              label: selectedUser.label,
                            }}
                          />
                        )}
                      />
                      {errors.id && (
                        <span style={{ color: "hotpink" }}>
                          {errors.id.id.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Ref Mobile:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle1}
                        name="refMobile"
                        id="refMobile"
                        value={selectedRefMobile}
                        onChange={(e) => {
                          setSelectedRefMobile(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="datetime-local"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Company:</label>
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
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });

                              setBuyerOption([]);
                              setSelectedBuyer({ label: "", value: "" });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });

                              loadBuyerOptions(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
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
                      <label className="control-label required">Buyer:</label>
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
                              handleChangeBuyer(selectedCompany.value, e.value);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });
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
                        Season :
                      </label>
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
                                setSelectedPo({ label: "", value: "" });
                                setColorOption([]);
                                setSizeOption([]);
                                setSelectedColor({ label: "", value: "" });
                                setSelectedSize({ label: "", value: "" });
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
                      <label className="control-label required">Style:</label>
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
                                }),
                                setSelectedColor({ label: "", value: "" }),
                                setSelectedSize({ label: "", value: "" }),
                                loadColorOptions(val.value),
                                loadSizeOptions(val.value, 0)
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
                      <label className="control-label required">Color:</label>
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
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSize({ label: "", value: "" }),
                                val.label === "All Color"
                                  ? loadSizeOptions(selectedStyle.value, "0")
                                  : loadSizeOptions(
                                      selectedStyle.value,
                                      val.value
                                    )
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
                      <label className="control-label required">Size:</label>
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
                            options={sizeOption ? sizeOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSize({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedSize.label,
                              value: selectedSize.value,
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
                      <label className="control-label ">Gate Pass: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="gatepass"
                        id="gatepass"
                        defaultValue={gatePass}
                        onChange={(e) => {
                          setGatePass(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-6">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <div className="row">
                      <div className="col-lg-3">
                        <div className="d-flex flex-column bg-warning">
                          <label className="control-label text-center">
                            Total Qty
                          </label>

                          <input
                            readOnly
                            type="text"
                            style={{
                              width: "100%",
                              height: "30px",
                              border: "1px solid #ced4da",
                              borderRadius: "0.25rem",
                              color: "black",
                              textAlign: "center",
                            }}
                            name="total"
                            id="total"
                            value={
                              data.reduce((a, b) => a + b.takenqty, 0) || 0
                            }
                          />
                        </div>
                      </div>

                      <div className="col-lg-9">
                        <button
                          className="btn btn-info"
                          onClick={() => {
                            loadData();
                          }}
                        >
                          <i className="fa fa-search"> </i> Search
                        </button>
                        <button className="btn btn-danger" onClick={resetForm}>
                          <i className="fa fa-repeat"> </i> Reset
                        </button>
                        <button className="btn btn-info" onClick={backToList}>
                          <i className="fa fa-arrow-left"> </i> Back To List
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />

        {data.length > 0 ? (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="Sample Cancelled List"
                  columns={columns}
                  data={data}
                  icons={tableIcons}
                  options={{
                    selection: false,
                    exportButton: false,
                    exportAllData: true,
                    toolbar: true,
                    paging: false,
                    search: true,
                    headerStyle: {
                      padding: "10px",
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                    },
                    rowStyle: {
                      transition: "all 300000ms ease 0s",
                      backgroundColor: "white",
                      color: "black",
                      opacity: "6.2 !important",
                    },
                    cellStyle: {
                      padding: "0px 0px 0px 10px",
                    },
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
            <div className="d-flex justify-content-end">
              <button
                className="btn btn-success"
                onClick={(e) => postAllData()}
                disabled={isDisabled}
              >
                <i className="fa fa-floppy-o"></i> Save
              </button>
            </div>
          </div>
        ) : null}

        <ToastLoad />
      </div>
    </>
  );
}
export default SampleCancelToLeftoverCreate;
