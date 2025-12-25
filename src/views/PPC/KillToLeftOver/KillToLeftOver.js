import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import * as Yup from "yup";
import MaterialTable from "material-table";
import $, { error } from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
require("../../../views/Store/GrnIssue/issue.css");

function KillToLeftOver() {

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [killData, setKillData] = useState([]);
  const [selectedKillData, setSelectedKillData] = useState([]);
  const [submitDisabled, setSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [leftoverData, setLeftoverData] = useState([]);
  const [loading, setLoading] = useState(false);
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

  const [zoneOption, setZoneOption] = useState([
    {
      label: "Production Output",
      value: 1,
    },
    {
      label: "Gate Up",
      value: 2,
    },
    {
      label: "Finishing",
      value: 3,
    }
  ]);
  const [selectedZone, setSelectedZone] = useState({
    label: "",
    value: "",
  });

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

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [poData, setPoData] = useState([]);

  const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  const [leftoverPcs, setLeftoverPcs] = useState(0);
  const [balanceAvailable, setBalanceAvailable] = useState(0);
  const [takenPcs, setTakenPcs] = useState(0);

  //   const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  //   const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  //   const [leftoverPcs, setLeftoverPcs] = useState(0);
  //   const [balanceAvailable, setBalanceAvailable] = useState(0);
  //   const [takenPcs, setTakenPcs] = useState(0);

  //   const [colorOption, setColorOption] = useState([]);
  //   const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [isReturn, setIsReturn] = useState(0);
  const [isShow, setIsShow] = useState(false);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [isDisabled, setIsDisabled] = useState(false);
  const InsertGatePassNo = async () => {
    const tableName = "PPC_Leftover_And_Second_Goods_Declaration_Master";

    data.id = 0;
    data.tableName = tableName;
    data.active = 1;
    data.ssogno = 0;

    var fdata = { ...data, ...globalValue };
    debugger;
    await instance
      .post(
        "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
        JSON.stringify(fdata)
      )
      .then((res) => {
        debugger;
        res.data.res == "Duplicate found"
          ? toast.error("Duplicate Found")
          : // : toast.success("Saved");
          setGatePass(res.data.res);
      }, reset())
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getDateTime();
    loadCompany();
    loadUserOptions();
    //GetKillList(1, false);
  }, []);





  const GetKillList = async (page, reset) => {
    setLoading(true);
    setKillData([]);
    setSelectedKillData([]);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    if (selectedBuyer.value && selectedSeason.value && selectedStyle.value && selectedZone.value) {
      var param1 = selectedBuyer.value && !reset ? selectedBuyer.value : "0";
      var param2 = selectedSeason.value && !reset ? selectedSeason.value : "0";
      var param3 = selectedStyle.value && !reset ? selectedStyle.value : "0";
      var param4 = selectedColor.label && !reset ? selectedColor.label : "0";
      var param5 = selectedZone.value && !reset ? selectedZone.value : "0";


      await instance
        .post(
          "stock_balance_declaration/get_kill_list_to_leftover/?param1=" +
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
          if (res.data.res.items.length > 0) {
            setKillData(res.data.res);
          } else {
            toast.error("No Data Found ...!!!");
          }

        })
        .catch((err) => {
          setKillData({});
        });

    } else {
      toast.error("Select Required Fields !");
    }
    setLoading(false);
  };



  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);
    debugger;
    return instance.post(`Common/GetDropDownUser/${encodeURIComponent(id)}`).then((res) => {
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);


  const countPerPage = 15;

  const loadCompany = () => {
    instance
      .post(`Common/GetDropDownCompany`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = () => {
    return instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `Common/GetDropDownSeasonByBuyerID/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (buyerId, seasonId) => {
    return instance
      .post(
        `Common/GetIeStyleBuyerSeason/${buyerId}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };


  const loadColorOptions = (styleId) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    return instance
      .post(
        `Common/getColorStyleBuyerSeason/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        //allcolor.unshift({ value: "0", label: "All Color" });
        setColorOption(allcolor);
      });
  };

  const resetForm = (e) => {
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setSelectedZone({ label: "", value: "" });

    setKillData([]);
    setSelectedKillData([]);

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

  const postAllData = async (row) => {
    setSubmitDisabled(true);

    if (selectedCompany.value && selectedBuyer.value && selectedSeason.value &&
      selectedStyle.value && selectedUser.value && selectedRefMobile && selectedKillData.length > 0) {
      const masterData = {};
      masterData.zoneid = selectedZone.value;
      masterData.companyid = selectedCompany.value;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.referenceby = selectedUser.value;
      masterData.refmobile = selectedRefMobile;
      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.detaildata = selectedKillData;


      await instance.post("stock_balance_declaration/CreateUpdateKillToLeftOver", JSON.stringify(masterData))
        .then((res) => {
          if (res.data.res) {
            if (parseInt(res.data.res) > 0) {
              toast.success("Successfully Saved !");
              setSelectedKillData([]);
              GetKillList(1, false);

            }
            else {
              toast.error("Failed to Save !");
            }
          } else {
            toast.error("Failed to Save !");
          }
        });

    } else {
      toast.error("Select Required Fields !");
    }
    setSubmitDisabled(false);
  };



  const handleRowAdd = (value) => {
    setSelectedKillData([]);
    if (killData.items.some(item => item.tableData.checked == true && item.newtransferqty === "")) {
      toast.warning("Enter New Transfer Qty")
    } else {
      var total = 0;
      var selectedData = [];
      killData.items.forEach(item => {
        if (item.tableData.checked == true) {
          total += parseInt(item.newtransferqty);
          setTotalTakenQty(total);
          selectedData.push(item);
        }
      });
      setSelectedKillData(selectedData);
    }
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
      width: "50px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Zone",
      field: "zone",
    },
    {
      title: "Buyer",
      field: "buyer",
    },
    {
      title: "Season",
      field: "season",
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "COLOR",
      field: "color",
    },
    {
      title: "SIZE",
      field: "size",
    },
    {
      title: "Total Kill",
      field: "totalkill",
    },
    {
      title: "Previous Transfer Qty",
      field: "previoustransferqty",
    },
    {
      title: "Available Qty",
      field: "availableqty",
    },
    {
      title: "New Transfer Qty",
      field: "newtransferqty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            value={props.newtransferqty == "" ? null : props.newtransferqty}
            min="0"
            step="1"
            onChange={(e) => {
              if (e.target.value && e.target.value != "0") {
                if (parseInt(props.availableqty) >= parseInt(e.target.value)) {
                  props.newtransferqty = e.target.value;
                } else {
                  props.newtransferqty = '';
                  e.target.value = '';
                  toast.warning("Can't Insert More then Available QTY");
                }
              } else {
                props.newtransferqty = '';
                e.target.value = '';
              }
              setKillData(killData);
            }}
          />
        );
      },
    },
  ];

  var columns1 = [
    {
      title: "id",
      field: "id",
      hidden: true,
    },
    {
      title: "SL",
      field: "sl",
      width: "50px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Zone",
      field: "zone",
    },
    {
      title: "Buyer",
      field: "buyer",
    },
    {
      title: "Season",
      field: "season",
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "COLOR",
      field: "color",
    },
    {
      title: "SIZE",
      field: "size",
    },
    {
      title: "New Transfer Qty",
      field: "newtransferqty",
    }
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

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        readOnly
                        type="datetime-local"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        onChange={(e) => {
                          debugger;
                          setDate(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Reference By:{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            // cacheOptions
                            // defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                width: 400,
                              }),
                            }}
                            // getOptionLabel={(e) => e.username}
                            // getOptionValue={(e) => e.id}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                                //   setisView(false);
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
                      // ref={register({ required: true })}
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
                              loadBuyerOptions();
                              setSelectedZone({ label: "", value: "" });
                              setKillData([]);
                              setSelectedKillData([]);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                          // isDisabled={
                          //   findClickedCount
                          //     ? findClickedCount > 0
                          //       ? true
                          //       : false
                          //     : ""
                          // }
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
                              handleChangeBuyer(e.value);
                              // getGridList(e.value, 0, 0, selectedReq.value);
                              // setSizeOption(null);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedZone({ label: "", value: "" });
                              setKillData([]);
                              setSelectedKillData([]);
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
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={season}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadStyleOptions(selectedBuyer.value, e.value);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setColorOption([]);
                                setSizeOption([]);
                                setSelectedColor({ label: "", value: "" });
                                setSelectedZone({ label: "", value: "" });
                                setKillData([]);
                                setSelectedKillData([]);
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
                                loadColorOptions(val.value),
                                setSelectedColor({ label: "", value: "" }),
                                setSelectedZone({ label: "", value: "" }),
                                setKillData([]),
                                setSelectedKillData([])

                              )
                            }
                            // onInputChange={(e, value) => {
                            //   if (value !== "") {
                            //     loadStyleOptions(selectedSeason.value);
                            //   }
                            // }}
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
                      <label className="control-label">Color:</label>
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
                                })
                              )
                            }
                            // onInputChange={(e, value) => {
                            //   if (value !== "") {
                            //     loadColorOptions(selectedStyle.value, e);
                            //   }
                            // }}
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Zone :
                      </label>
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
                              options={zoneOption}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedZone({
                                  label: e.label,
                                  value: e.value,
                                });
                                setKillData([]);
                                setSelectedKillData([]);

                              }}
                              value={{
                                value: selectedZone.value,
                                label: selectedZone.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-9">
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
                            value={totalTakenQty}
                          />
                        </div>
                      </div>

                      <div>
                        <button
                          className="btn btn-info"
                          onClick={() => {
                            GetKillList(1, false);
                          }}
                        >
                          <i className="fa fa-search"> </i> Search
                        </button>
                        <button className="btn btn-danger" onClick={resetForm}>
                          <i className="fa fa-repeat"> </i> Reset
                        </button>
                        <button className="btn btn-info" onClick={backToList}>
                          <i className="fa fa-arrow-left"> </i> Back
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

        {
          killData.items ? (
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="Kill To LeftOver List"
                    columns={columns}
                    data={killData.items}
                    icons={tableIcons}
                    options={{
                      selection: true,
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
                        color: "white",
                        textTransform: "uppercase",
                      },
                      rowStyle: {
                        transition: "all 300000ms ease 0s",
                        backgroundColor: "white",
                        color: "black",
                        opacity: "6.2 !important",
                      },
                      maxBodyHeight: 400,
                      actionsColumnIndex: -1,
                      addRowPosition: "last",
                    }}
                  />
                </Grid>
              </Grid>

              <div>
                <div>
                  <div className="form-row">
                    <div className="form-group col-md-12">
                      <div
                        className="pull-right"
                        style={{ marginRight: "1.5em" }}
                      >
                        <button
                          className="btn btn-primary"
                          onClick={(e) => {
                            handleRowAdd();
                          }}
                        // disabled={data1.length > 0 ? true : false}
                        >
                          {" "}
                          <i className="fa fa-floppy-o "></i>
                          Add To List
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : loading ? <LoaderBar /> : <h2 className="font-weight-bold bg-white d-flex justify-content-center p-5">Data Not Available !</h2>}

        {selectedKillData.length > 0 ? (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns1}
                  title="Sizewise List"
                  icons={tableIcons}
                  data={selectedKillData}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    toolbar: false,
                    paging: false,
                    search: false,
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
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}

                />
              </Grid>
            </Grid>

            <div>
              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          postAllData();
                        }}
                        disabled={submitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <ToastLoad />
      </div>
    </>
  );
}
export default KillToLeftOver;
