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

// require("./Customstyles.css");

function LeftoverGiftDeclaration() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState({});
  const [leftoverData, setLeftoverData] = useState({});

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [fromdate, setFromDate] = useState(null);

  const [takenTypeOption, setTakenTypeOption] = useState([
    {
      label: "Leftover",
      value: "Leftover",
    },
    {
      label: "Gift",
      value: "Gift",
    },
    {
      label: "Sample",
      value: "Sample",
    },
  ]);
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

  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    // getDate();
    getDateTime();
    loadBuyerOptions();
  }, []);

  // const getDate = () => {
  //   // '2021-11-28'
  //   let d = new Date();
  //   d.setDate(d.getDate());

  //   let month = String(d.getMonth() + 1);
  //   let day = String(d.getDate());
  //   const year = String(d.getFullYear());

  //   if (month.length < 2) month = "0" + month;
  //   if (day.length < 2) day = "0" + day;

  //   const today = `${year}-${month}-${day}`;
  //   setFromDate(today);
  //   // loadBuyerOptions(today);
  //   // setCurrentDate(today);
  // };

  const getDateTime = () => {
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setFromDate(vDate);
    console.log(fromdate);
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

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      ...globalValue,
    };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    "Laycutting/CreateUpdateMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      //   getGridList();
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };
  const loadData = () => {
    debugger;
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);

    setSelectedTakenType({ lable: "", value: "" });
    // setTableShow(false);

    const date = fromdate ? fromdate : "";
    const buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    const seasonid = selectedSeason.value ? selectedSeason.value : 0;
    const styleid = selectedStyle.value ? selectedStyle.value : 0;
    const po = selectedPo.label ? selectedPo.label : 0;

    if (buyerid && seasonid) {
      instance
        .post(
          `stock_balance_declaration/get_leftover_gift_summary/${buyerid}/${seasonid}/${styleid}/${po}/${date}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);

          debugger;
          if (result) {
            // setTableShow(true);
            setLeftoverData(result);
            setStockAvailableBalance(parseInt(result[0].StockAvailablePcs));
            setSampleGiftPcs(parseInt(result[0].GiftSample));
            setLeftoverPcs(parseInt(result[0].LeftoverPcs));
            setBalanceAvailable(parseInt(result[0].AvailableBalance));
            setTakenPcs(0);
          } else {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  useEffect(() => {
    getGridList(
      //   selectedBuyer.value ? selectedBuyer.value : 0,
      //   selectedSeason.value ? selectedSeason.value : 0,
      //   selectedStyle.value ? selectedStyle.value : 0,

      0,
      0,
      0
    );
  }, [page]);

  //   const loadRequisitionNo = () => {
  //     return instance
  //       .post("Common/get_requisition_no")
  //       .then((res) => setReqOption(res.data.res));
  //   };

  const handleRowUpdate = (newData, oldData, resolve) => {
    debugger;
    let errorArray = [];
    const masterData = {};

    masterData.id = oldData.id;
    masterData.buyerid = parseInt(oldData.buyerId);
    masterData.seasonid = parseInt(oldData.seasonId);
    masterData.styleid = parseInt(oldData.styleId);

    masterData.takenqty = parseInt(newData.takenPcs);
    masterData.takentype = newData.takenType;

    masterData.active = 1;
    masterData.ssogno = "";
    const master = { ...masterData, ...globalValue };

    debugger;
    var Udata = { ...newData, ...globalValue };
    //console.log(Udata);
    debugger;
    instance
      .post(
        "stock_balance_declaration/PPC_Leftover_And_Sample_Gift_Insert",
        JSON.stringify(master)
      )
      .then((res) => {
        debugger;
        //console.log(res.data.res[0].errorlist);
        toast.success(res.data.res[0].errorlist);
        const dataUpdate = [...data];
        const index = oldData.tableData.id;
        dataUpdate[index] = Udata;
        setData([...dataUpdate]);
        resolve();
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const getGridList = async (byr, sgn, styl) => {
    // setIsShow(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 =
      byr == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : byr;
    var param2 =
      sgn == undefined
        ? selectedSeason.value == "" || undefined
          ? 0
          : selectedSeason.value
        : sgn;
    var param3 =
      styl == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styl;

    // var param1 = 0;
    // var param2 = 0;
    // var param3 = 0;
    // var param4 = 0;
    // var param5 = 0;

    await instance
      // .post("Planning_unit/pp_job_Grid", data)
      .post(
        "stock_balance_declaration/Leftover_And_Sample_Gift_Declaration_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        debugger;
        console.log(res);
        setData(res.data.res);
        setIsShow(true);
      })
      .catch((err) => {
        setData({});
      });
  };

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

  var columns = [
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },
    {
      title: "Buyer Name",
      field: "buyerName",
    },
    {
      title: "Season Name",
      field: "seasonName",
    },
    {
      title: "Style Name",
      field: "styleName",
    },
    {
      title: "Taken Pcs",
      field: "takenPcs",
    },
    {
      title: "Taken Type",
      field: "takenType",
    },
  ];

  const loadBuyerOptions = () => {
    return instance
      .post("stock_balance_declaration/Get_ClosingAndStockBalanceBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceSeason/${
          encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (sgn, styl) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceStyle/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(sgn)}/${
              encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPoOptions = (sgn, styl, po) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalancePo/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(sgn)}/${
              encodeURIComponent(styl)}/${
                encodeURIComponent(po)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);

    setSelectedTakenType({ lable: "", value: "" });

    loadBuyerOptions();
    // getGridList(0, 0, 0, 0, 0);
    setData({});
  };

  const postAllData = (row) => {
    debugger;
    const masterData = {};

    masterData.id = 0;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value ? selectedStyle.value : 0;

    masterData.takenqty = takenPcs;
    masterData.takentype = selectedTakenType.label;
    masterData.date = fromdate;

    masterData.active = 1;
    masterData.ssogno = "";
    const master = { ...masterData, ...globalValue };
    debugger;

    if (
      masterData.buyerid &&
      masterData.seasonid &&
      masterData.styleid &&
      masterData.date
    ) {
      instance
        .post(
          "stock_balance_declaration/CreateUpdateLeftOver",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            // setPackingMasterId(vMasterId);
            // setstickerBtnDisplay(true);
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              resetForm();
            }, 1000);
          } else {
            // setIsSubmitDisabled(false);
            toast.error(`Data not saved`);
          }
        });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }

    // confirmAlert({
    //   customUI: ({ onClose }) => {
    //     return (
    //       <div className="alert alert-success">
    //         <h1>Are you sure?</h1>
    //         <p>You want to close this record?</p>
    //         <button className="btn btn-danger" onClick={onClose}>
    //           No
    //         </button>{" "}
    //         <button
    //           className="btn btn-success"
    //           onClick={() => {
    //             // Check master data
    //             if (
    //               masterData.buyerid &&
    //               masterData.seasonid &&
    //               masterData.styleid &&
    //               masterData.date &&
    //               masterData.time
    //             ) {
    //               instance
    //                 .post(
    //                   "stock_balance_declaration/CreateUpdateLeftOver",
    //                   JSON.stringify(master)
    //                 )
    //                 .then((res) => {
    //                   debugger;
    //                   var vMasterId = parseInt(res.data.res);
    //                   if (parseInt(vMasterId) > 0) {
    //                     // setPackingMasterId(vMasterId);
    //                     // setstickerBtnDisplay(true);
    //                     toast.success(`Successfully Saved`);

    //                     setTimeout(function () {
    //                       resetForm();
    //                     }, 1000);
    //                   } else {
    //                     // setIsSubmitDisabled(false);
    //                     toast.error(`Data not saved`);
    //                   }
    //                 });
    //             } else {
    //               toast.error(`Please Enter All Required Fields!!!`);
    //             }

    //             onClose();
    //           }}
    //         >
    //           Yes, Close it!
    //         </button>
    //       </div>
    //     );
    //   },
    // });
  };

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
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
                    </div>
                    <div className="col-lg-8">
                      {/* <input
                        type="date"
                        style={inputStyle1}
                        name="fromdate"
                        id="fromdate"
                        defaultValue={fromdate}
                        // value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                          setData([]);
                        }}
                        ref={register}
                      /> */}
                      <input
                        type="datetime-local"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={fromdate}
                        // value={fromdate}
                        onChange={(e) => {
                          debugger;
                          setFromDate(e.target.value);
                          // setIsSubmitDisabled(false);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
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
                              setSelectedPo({ label: "", value: "" });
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
                <div className="form-group col-md-2">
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
                                // getGridList(
                                //   selectedBuyer.value,
                                //   e.value,
                                //   0,
                                //   selectedReq.value
                                // );
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadStyleOptions(e.value, 0);
                                loadPoOptions(e.value, 0, 0);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setSelectedPo({ label: "", value: "" });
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

                <div className="form-group col-md-2">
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
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadStyleOptions(selectedSeason.value, e);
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
                {/* <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">PO:</label>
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
                            options={PoOption ? PoOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadPoOptions(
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
                </div> */}
                {/* <div className="form-group col-md-2">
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
                            options={styleOption ? styleOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                })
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
                </div> */}

                <div className="form-group col-md-2">
                  <button
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      loadData();
                      //   getGridList(
                      //     selectedBuyer.value ? selectedBuyer.value : 0,
                      //     selectedSeason.value ? selectedSeason.value : 0,
                      //     selectedStyle.value ? selectedStyle.value : 0,
                      //     selectedPo.label ? selectedPo.label : 0
                      //     // selectedReq.value ? selectedReq.value : 0,
                      //     // selectedFloorId.value ? selectedFloorId.value : 0
                      //   );
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={resetForm}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    <i className="fa fa-repeat"> </i>
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />
        <div id="poList" role="tablist" aria-multiselectable="true">
          <div className="card">
            <div className="row">
              <div className="col-md-12">
                <h3 className="text-center">Summary</h3>
                <div
                  className="card-body"
                  style={{ backgroundColor: "#C7F2A4", paddingTop: "5px" }}
                >
                  <div className="form-row ">
                    <div className="form-group col-md-4">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-5 control-label">
                            Stock Availabe Pcs :
                          </label>
                          <div className="col-md-7 ">
                            <input
                              readOnly
                              // readOnly={selectedItemDesc.label ? true : false}
                              // hidden={selectedItemDesc.label ? true : false}
                              autoComplete="off"
                              type="text"
                              style={inputStyle1}
                              name="mobileno"
                              id="mobileno"
                              value={
                                stockAvailableBalance
                                  ? stockAvailableBalance
                                  : 0
                              }
                              onChange={(e) => {
                                setStockAvailableBalance(
                                  parseInt(e.target.value)
                                );
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-4">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-5 control-label">
                            Sample / Gift Pcs :
                          </label>
                          <div className="col-md-7 ">
                            <input
                              readOnly
                              // readOnly={selectedItemDesc.label ? true : false}
                              // hidden={selectedItemDesc.label ? true : false}
                              autoComplete="off"
                              type="text"
                              style={inputStyle1}
                              name="mobileno"
                              id="mobileno"
                              value={sampleGiftPcs ? sampleGiftPcs : 0}
                              onChange={(e) => {
                                setSampleGiftPcs(parseInt(e.target.value));
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-4">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-5 control-label">
                            Leftover Pcs :
                          </label>
                          <div className="col-md-7 ">
                            <input
                              readOnly
                              // readOnly={selectedItemDesc.label ? true : false}
                              // hidden={selectedItemDesc.label ? true : false}
                              autoComplete="off"
                              type="text"
                              style={inputStyle1}
                              name="mobileno"
                              id="mobileno"
                              value={leftoverPcs ? leftoverPcs : 0}
                              onChange={(e) => {
                                setLeftoverPcs(parseInt(e.target.value));
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-4">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-5 control-label">
                            Balance Available :
                          </label>
                          <div className="col-md-7 ">
                            <input
                              readOnly
                              // readOnly={selectedItemDesc.label ? true : false}
                              // hidden={selectedItemDesc.label ? true : false}
                              autoComplete="off"
                              type="text"
                              style={inputStyle1}
                              name="mobileno"
                              id="mobileno"
                              value={balanceAvailable ? balanceAvailable : 0}
                              onChange={(e) => {
                                setBalanceAvailable(parseInt(e.target.value));
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-4">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-5 control-label">
                            Taken Pcs :
                          </label>
                          <div className="col-md-7 ">
                            <input
                              // readOnly
                              // readOnly={selectedItemDesc.label ? true : false}
                              // hidden={selectedItemDesc.label ? true : false}
                              autoComplete="off"
                              type="text"
                              style={inputStyle1}
                              name="mobileno"
                              id="mobileno"
                              value={takenPcs ? takenPcs : 0}
                              onChange={(e) => {
                                if (
                                  parseInt(e.target.value) > balanceAvailable
                                    ? balanceAvailable
                                    : 0
                                ) {
                                  (function () {
                                    e.target.value = 0;
                                    setTakenPcs(0);
                                  })();

                                  toast.error(
                                    "Taken Pcs Can't Grater Than Balance Available..."
                                  );
                                } else {
                                  setTakenPcs(parseInt(e.target.value));
                                }
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-4">
                      <div className="row">
                        <div className="col-lg-5 text-right">
                          <label className="control-label">Taken Type:</label>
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
                                options={takenTypeOption}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedTakenType({
                                    label: e.label,
                                    value: e.value,
                                  });
                                }}
                                value={{
                                  value: selectedTakenType.value,
                                  label: selectedTakenType.label,
                                }}
                              />
                            )}
                            name="takentype"
                            control={control}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      postAllData();
                    }}
                    disabled={
                      leftoverData.length > 0 && selectedTakenType.label
                        ? false
                        : true
                    }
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

        <ToastLoad />
      </div>
    </>
  );
}
export default LeftoverGiftDeclaration;
