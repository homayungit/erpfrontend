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

function TransferedList() {

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [killData, setKillData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitDisabled, setSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [leftoverData, setLeftoverData] = useState([]);
  const [inputDisabled, setInputDisabled] = useState(true);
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


  useEffect(() => {
    getDateTime();
    loadCompany();
    loadUserOptions();
  }, []);



  const [page, setPage] = useState(1);
  useEffect(() => {
    GetKillList(page, false);
  }, [page]);


  const GetKillList = async (pageno, reset) => {
    setLoading(true);
    var data = {
      skip: (pageno - 1) * countPerPage + 1,
      take: pageno * countPerPage,
    };

    var param1 = selectedBuyer.value && !reset ? selectedBuyer.value : "0";
    var param2 = selectedSeason.value && !reset ? selectedSeason.value : "0";
    var param3 = selectedStyle.value && !reset ? selectedStyle.value : "0";
    var param4 = selectedColor.value && !reset ? selectedColor.value : "0";
    var param5 = selectedCompany.value && !reset ? selectedCompany.value : "0";
    var param6 = selectedZone.value && !reset ? selectedZone.value : "0";

    await instance
      .post(
        "stock_balance_declaration/get_kill_to_leftover_transfered_list/?param1=" +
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
        param6,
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
    setLoading(false);
  };



  const loadUserOptions = (id) => {
    console.log(id);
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





  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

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
    setKillData([]);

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
    GetKillList(1, true);

  };




  var columns = [
    {
      name: "SL",
      selector: "id",
    },
    {
      name: "Buyer",
      selector: "buyer",
    },
    {
      name: "Season",
      selector: "season",
    },
    {
      name: "Style",
      selector: "style",
    },
    {
      name: "COLOR",
      selector: "color",
    },
    {
      name: "SIZE",
      selector: "size",
    },
    {
      name: "Prod Kill",
      selector: "prodkill",
    },

    {
      name: "GateUp Kill",
      selector: "gateupkill",
    },
    {
      name: "Finishing Kill",
      selector: "finishingkill",
    },
    {
      name: "Total Kill",
      selector: "totalkill",
    },
    {
      name: "Transfered Qty",
      selector: "previoustransferqty",
    },
    {
      name: "Available Qty",
      selector: "availableqty",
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
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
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

  const AddNew = () => {
    history.push("/ppc/kill-to-leftover");
  };
  return (
    <>
      <div>
        <ToastLoad />
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}>
            <i className="fa fa-plus-circle"></i> KILL TO LEFTOVER
          </button>
        </div>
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
                      <label className="control-label">Company:</label>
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
                              handleChangeBuyer(e.value);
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
                      <label className="col-md-4  control-label">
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
                                loadStyleOptions(selectedBuyer.value, e.value);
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
                                }),
                                setSelectedColor({ label: "", value: "" }),
                                setSelectedSize({ label: "", value: "" }),
                                loadColorOptions(val.value)
                              )
                            }
                            // onInputChange={(e, value) => {
                            //   if (value !== "") {
                            //     loadStyleOptions(selectedSeason.value, e);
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


                {/* <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Zone :
                      </label>
                      <div className="col-md-7">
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
                </div> */}

                <div className="form-group col-md-9">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <div className="row">
                      <button
                        className="btn btn-info"
                        onClick={() => {
                          setKillData([]);
                          GetKillList(1, false);
                        }}
                      >
                        <i className="fa fa-search"> </i> Search
                      </button>
                      <button className="btn btn-danger" onClick={resetForm}>
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {killData.items ? (
          <div>
            <DataTable
              //style={{ overflow: "scroll" }}
              columns={columns}
              data={killData.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={killData.totalCount}
              paginationPerPage={countPerPage}
              touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              striped
              responsive
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          </div>
        ) : loading ? <LoaderBar /> : <h2 className="font-weight-bold bg-white d-flex justify-content-center p-5">Data Not Available !</h2>}
      </div>
    </>
  );
}
export default TransferedList;
