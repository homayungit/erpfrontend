import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import Grid from "@material-ui/core/Grid";
import ReportBaseURL from "src/axios/ReportUrl";
require("../../../views/Store/GrnIssue/issue.css");

function LeftoverGiftDeclarationList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [data, setData] = useState({});
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [date, setDate] = useState(null);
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
    history.push("/sample/stock-to-leftover");
  };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/stock-to-leftover-edit/" + row.id,
    });
  };
  var regularButton = "btn btn-warning p-2 text-dark";
  const changeButtonColor = (Id) => {
    // document.getElementById(Id).className = "formatForButton";
    document.getElementById(Id).className = "btn btn-info p-2 text-white";
  };

  const gatePassReport = (gatepassno, from) => {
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

    await instance
      .post(
        "processstock/smp_Leftover_And_Second_Goods_Declaration_Grid/?param1=" +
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
                disabled={row.isApprovedGatePass === 0 ? true : false}
                className={regularButton}
                onClick={() => {
                  // var a = "btn btn-warning p-2 text-dark";
                  // var b = "btn btn-secondary p-2 text-dark";
                  debugger;
                  gatePassReport(row.gatePassNo, "SecondGoods");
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
      width: "150px",
      grow: 5,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row)}
              disabled={row.isApprovedGatePass === 1 ? true : false}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {/* {isdeletePermit===true && ( */}
            {/* <button
              className="btn btn-danger btn-sm rounded-0"
              onClick={() => handleDelete(row)}
              disabled={row.isplanned === 0 ? false : true}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              <i className="fa fa-trash"></i>
            </button> */}

            {/* )} */}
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
      .post(`processstock/leftover_buyer/${encodeURIComponent(companyid)}`)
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
        `processstock/leftover_season/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (sgn) => {
    debugger;
    var companyid = selectedCompany.value;
    return instance
      .post(
        `processstock/leftover_style/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          sgn
        )}`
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
  const loadColorOptions = (styl) => {
    var companyid = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    return instance
      .post(
        `processstock/leftover_color/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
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
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setColorOption([]);
    setSizeOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });
    setDate("");
    loadCompany();
    setData({});
    getGridList(0, 0, 0, 0, 0, 0, 0);
  };

  return (
    <>
      <div className="col-md-2 p-0" style={{ marginTop: "-18px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <ToastLoad />
      <div className="card mb-2">
        <div
          className="card-body form-row p-0 pt-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Date: </label>
              </div>
              <div className="col-lg-8">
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
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Company:</label>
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
          <div className="form-group col-md-2">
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
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Season :
                </label>
                <div className="col-md-8">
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
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Style:</label>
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
                          setSelectedColor({ label: "", value: "" }),
                          setSelectedSize({ label: "", value: "" }),

                          loadColorOptions(val.value),
                          loadSizeOptions(val.value, 0, 0)
                          // setData([])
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
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Color:</label>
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
                          setSelectedSize({ label: "", value: "" }),

                          val.label === "All Color"
                            ? loadSizeOptions(selectedStyle.value, 0, 0)
                            : loadSizeOptions(selectedStyle.value, val.label, 0)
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
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Size:</label>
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
          <div className="form-group col-md-10">
            <div className="pull-right">
              <button
                className="btn btn-info rounded"
                onClick={() => {
                  if (
                    selectedBuyer.value &&
                    selectedSeason.value &&
                    selectedStyle.value
                  ) {
                    getGridList(
                      selectedCompany.value ? selectedCompany.value : 0,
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
              >
                <i className="fa fa-search"> </i> Find
              </button>
              <button className="btn btn-danger rounded" onClick={resetForm}>
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      <ToastLoad />
      {isShow ? (
        <div className="tab-content">
          <div className="tab-pane fade show active" id="home">
            <Grid container spacing={1}>
              <Grid item xs={12}>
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
    </>
  );
}
export default LeftoverGiftDeclarationList;
