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
import ReportBaseURL from "src/axios/ReportUrl";
require("../../../views/Store/GrnIssue/issue.css");

// require("./Customstyles.css");

function StockToSampleApproval() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState({});
  const [leftoverData, setLeftoverData] = useState({});
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);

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

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    getDate();
    // loadBuyerOptions();
    loadCompany();
  }, []);

  const AddNew = () => {
    history.push("/ppc/create-leftover-second-goods-declaration");
  };

  const handleEdit = (row) => {
    history.push({
      pathname: "/ppc/edit-leftover-second-goods-declaration/" + row.id,
    });
  };
  const handleView = (row) => {
   
    history.push({
      pathname: "/ppc/view-leftover-second-goods-declaration/" + row.id,
    });

    // var src="/ppc/view-leftover-second-goods-declaration/" + row.id;

    // window.open(src, "_blank");
    // window.focus();
  };

  const handleApprove = (row) => {
    debugger;
    row.ischeck = 1;
    var finaldata = { ...row, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Comments: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-4"></div>
              <div className="col-8">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    var comments = $("#comments").val();

                    debugger;
                    instance
                      .post(
                        `stock_balance_declaration/approve_leftover_gatepass/${encodeURIComponent(
                          1
                        )}/${encodeURIComponent(
                          globalValue.userid
                        )}/${encodeURIComponent(row.gatePassId)}`,
                        finaldata
                      )
                      .then((res) => getGridList(0, 0, 0, 0, 0, 0, 0))
                      .catch((error) => console.log(error))
                      .finally(toast.success("Approved"));
                    onClose();
                  }}
                >
                  Yes, Approve it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };
  var regularButton = "btn btn-warning p-2 text-dark";
  const changeButtonColor = (Id) => {
    // document.getElementById(Id).className = "formatForButton";
    document.getElementById(Id).className = "btn btn-info p-2 text-white";
  };

  const gatePassReport = (gatepassno, from, gatepasstype) => {
    debugger;
    var IsAssort = 0;
    debugger;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "PPC/LeftoverSecondGoodsGatePass/LeftoverSecondGoodsGatePass.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&gatepassno=" +
      gatepassno +
      "&from=" +
      from +
      "&gatepasstype=" +
      gatepasstype +
      "&userid=" +
      globalValue.userid;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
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
    // setDate(today);
    // loadBuyerOptions(today);
    // setCurrentDate(today);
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

  useEffect(() => {
    getGridList(0, 0, 0, 0, 0, 0, 0);
  }, [page]);

  const getGridList = async (cmpny, byr, sgn, styl, color, size, date) => {
    // setIsShow(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 =
      cmpny == undefined
        ? selectedCompany.value == "" || undefined
          ? 0
          : selectedCompany.value
        : cmpny;
    var param2 =
      byr == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : byr;
    var param3 =
      sgn == undefined
        ? selectedSeason.value == "" || undefined
          ? 0
          : selectedSeason.value
        : sgn;
    var param4 =
      styl == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styl;

    var param5 =
      color == undefined
        ? selectedColor.label == "" || undefined
          ? 0
          : selectedColor.label
        : color;
    var param6 =
      size == undefined
        ? selectedSize.label == "" || undefined
          ? 0
          : selectedSize.label
        : size;

    var param7 =
      date == undefined ? (date == "" || undefined ? 0 : date) : date;

    // var param1 = 0;
    // var param2 = 0;
    // var param3 = 0;
    // var param4 = 0;
    // var param5 = 0;
    debugger;
    await instance
      // .post("Planning_unit/pp_job_Grid", data)
      .post(
        "stock_balance_declaration/StockToSampleApproval/?param1=" +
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
          param6 +
          "&param7=" +
          param7,
        data
      )
      .then((res) => {
        setData([]);
        debugger;
        console.log(res);
        if (res.data.res.items.length > 0) {
          setData(res.data.res);
          setIsShow(true);
        } else {
          toast.error("No data found.");
        }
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
    // { name: "ID", selector: "id", wrap: true, grow: 0 },
    // { name: "GatePass", selector: "gatePass", wrap: true, grow: 0 },
    { name: "Refference By", selector: "refferenceBy", wrap: true, grow: 0 },
    { name: "Ref Mobile", selector: "refmobile", wrap: true, grow: 0 },
    { name: "Date", selector: "declarationDate", wrap: true, grow: 1 },
    { name: "Company Name", selector: "companyName", wrap: true },
    { name: "Buyer Name", selector: "buyerName", wrap: true },
    {
      name: "Season Name",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      hide: 2000,
      name: "Color",
      selector: "color",
      sortable: true,
      wrap: true,
    },
    {
      hide: 2000,
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
    },
    {
      hide: 2000,
      name: "Taken Pcs",
      selector: "takenPcs",
      sortable: true,
      wrap: true,
    },
    {
      name: "Taken Type",
      selector: "takenType",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size & Qty",
      selector: "sizeWiseQuantity",
      sortable: true,
      wrap: true,
      grow: 0.5,
    },
    {
      name: "GatePass No",
      selector: "gatePassNo",
      sortable: true,
      wrap: true,
      // grow: 0.5,
    },

    {
      wrap: true,
      // grow: 6,
      center: true,
      name: "Report",
      selector: (row) =>
        row.gatePassNo === null || row.gatePassNo === "" ? (
          ""
        ) : (
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                id={row.id + "GATEPASS"}
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  borderRadius: "5px",
                }}
                className={regularButton}
                onClick={() => {
                  // var a = "btn btn-warning p-2 text-dark";
                  // var b = "btn btn-secondary p-2 text-dark";
                  debugger;
                  gatePassReport(row.gatePassNo, "SecondGoods", "Sample");
                  changeButtonColor(row.id + "GATEPASS");
                }}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Gate Pass"
              >
                GATE PASS
              </button>
            </li>
          </ul>
        ),
    },
    // {
    //   wrap: true,

    //   name: "Report",
    //   selector: (row) => (
    //     <ul className="list-inline m-0">
    //       <li className="list-inline-item">
    //         {row.takenType !== "Leftover" && (
    //           <button
    //             id={row.id + "GATEPASS"}
    //             style={{
    //               fontSize: "11px",
    //               fontWeight: "bold",
    //               borderRadius: "5px",
    //             }}
    //             className={
    //               row.takenType === "Gift"
    //                 ? "btn btn-success p-2 text-dark"
    //                 : "btn btn-warning p-2 text-dark"
    //             }
    //             onClick={() => {
    //               gatePassReport(row.id, "N");
    //               changeButtonColor(row.id + "GATEPASS");
    //             }}
    //             type="button"
    //             data-toggle="tooltip"
    //             data-placement="top"
    //             title="Gate Pass"
    //           >
    //             GATE PASS
    //           </button>
    //         )}
    //       </li>
    //     </ul>
    //   ),
    // },
    {
      name: "Action",
      width: "200px",
      grow: 5,
      left: true,
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {/* <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row)}
              // disabled={row.isplanned === 0 ? false : true}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button> */}
            <button
              className="btn btn-info rounded-0"
              onClick={() => handleView(row)}
              disabled={
                parseInt(row.isDisbursed) === 1 &&
                parseInt(row.isApproved) === 1
                  ? true
                  : false
              }
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              <i className="fa fa-eye"></i>
              {/* View */}
            </button>

            <button
              className="btn btn-info rounded-0"
              onClick={() => handleApprove(row)}
              disabled={row.isApprovedGatePass === 1 ? true : false}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Approve"
            >
              {/* <i className="fa fa-trash"></i> */}
              Approve
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const loadCompany = () => {
    instance
      .post(`stock_balance_declaration/Get_Leftover_Second_Goods_Company`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = (companyid) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Buyer/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);
    var companyid = selectedCompany.value;

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Season/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (sgn, styl) => {
    var companyid = selectedCompany.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Style/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  // const loadPoOptions = (sgn, styl, po) => {
  //   return instance
  //     .post(
  //       `stock_balance_declaration/Get_ClosingAndStockBalancePo/${selectedBuyer.value}/${sgn}/${styl}/${po}`
  //     )
  //     .then((res) => setPoOption(res.data.res));
  // };
  const loadColorOptions = (styl, color) => {
    var companyid = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Color/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: 0, label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (styl, color, size) => {
    var companyid = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    // var styl = selectedStyle.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Size/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    debugger;
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setSelectedTakenType({ lable: "", value: "" });
    setColorOption([]);
    setSizeOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });

    setDate("");
    // loadBuyerOptions();
    loadCompany();
    setData({});
    getGridList(0, 0, 0, 0, 0, 0, 0);
  };

  return (
    <>
      <div>
        {/* <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div> */}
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
                      <label className="control-label ">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        // value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setData([]);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Company:</label>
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

                              // loadRequisitionNo(e.label);
                              loadBuyerOptions(e.value);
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
                      <label className="control-label ">Buyer:</label>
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
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });
                              // setData([]);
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
                      <label className="col-md-4  control-label ">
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
                                // loadPoOptions(e.value, 0, 0);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setSelectedPo({ label: "", value: "" });
                                setColorOption([]);
                                setSizeOption([]);
                                setSelectedColor({ label: "", value: "" });
                                setSelectedSize({ label: "", value: "" });
                                // setData([]);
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
                      <label className="control-label ">Style:</label>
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

                                loadColorOptions(val.value, 0),
                                loadSizeOptions(val.value, 0, 0)
                                // setData([])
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
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSize({ label: "", value: "" }),
                                setData([]),

                                val.label === "All Color"
                                  ? loadSizeOptions(selectedStyle.value, 0, 0)
                                  : loadSizeOptions(
                                      selectedStyle.value,
                                      val.label,
                                      0
                                    )
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadColorOptions(selectedStyle.value, e);
                              }
                            }}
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
                      <label className="control-label">Size:</label>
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
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setData([]),
                                setSelectedSize({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadSizeOptions(
                                  selectedStyle.value,
                                  selectedColor.label,
                                  e
                                );
                              }
                            }}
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
                  <button
                    className="btn btn-info"
                    onClick={() => {
                      getGridList(
                        selectedCompany.value ? selectedCompany.value : 0,
                        selectedBuyer.value ? selectedBuyer.value : 0,
                        selectedSeason.value ? selectedSeason.value : 0,
                        selectedStyle.value ? selectedStyle.value : 0,
                        selectedColor.label ? selectedColor.label : 0,
                        selectedSize.label ? selectedSize.label : 0,
                        date ? date : 0
                      );
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>

                  {/* <button
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      if (
                        selectedBuyer.value &&
                        selectedSeason.value &&
                        selectedStyle.value &&
                        date
                      ) {
                        getGridList(
                          selectedBuyer.value ? selectedBuyer.value : 0,
                          selectedSeason.value ? selectedSeason.value : 0,
                          selectedStyle.value ? selectedStyle.value : 0,
                          selectedColor.label ? selectedColor.label : 0,
                          selectedSize.label ? selectedSize.label : 0,
                          date ? date : 0
                        );
                      } else {
                        toast.error("Please Select All Required Fields...");
                      }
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
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />

        {isShow ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              {/* <h2 className="mt-2 mb-2">Leftover, Sample & Gift List</h2> */}
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  {/* <MaterialTable
                    title="Leftover, Sample & Gift List"
                    // onSelectionChange={handleSelectChange}
                    columns={columns}
                    data={data.items}
                    // onRowClick={(evt, selectedRow) =>
                    //   setSelectedRow(selectedRow.tableData.id)
                    // }
                    icons={tableIcons}
                    style={{
                      // whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      //   selection: true,
                      showTitle: true,
                      toolbar: true,
                      search: true,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        // <--- ADD THIS AND IT WILL WORK
                        height: 10,
                        width: 10,
                        fontSize: "12px",
                        overflow: "hidden",
                        textAlign: "center",
                      },
                      cellStyle: {
                        backgroundColor: "white",
                        color: "black",
                        height: "15px",
                        padding: "1px",
                        textAlign: "center",
                      },
                      rowStyle: {
                        fontSize: "13px",
                        border: "none",
                        height: "10px",
                        padding: "1px",
                      },
                      width: "600px",
                      maxBodyHeight: "350px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",

                      // rowStyle: (rowData) => ({
                      //   backgroundColor:
                      //     selectedRow === rowData.tableData.id
                      //       ? "#f2e6d9"
                      //       : "#FFF",
                      // }),
                    }}
                    editable={{
                      onRowUpdate: (newData, oldData) =>
                        new Promise((resolve) => {
                          handleRowUpdate(newData, oldData, resolve);
                          console.clear();
                        }),
                    }}
                  /> */}
                  <DataTable
                    title="Leftover Declaration"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        ) : (
          <LoaderBar />
        )}
      </div>
    </>
  );
}
export default StockToSampleApproval;
