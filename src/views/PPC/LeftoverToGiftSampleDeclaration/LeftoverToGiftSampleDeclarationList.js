import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import $, { error } from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import ReportBaseURL from "src/axios/ReportUrl";

function LeftoverGiftDeclarationList() {
  const [isdeletePermit, setIsdeletePermit] = useState(null);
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
    loadCompany();
  }, []);

  const GetUserDeletepermission = async () => {
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const AddNew = () => {
    history.push("/ppc/create-leftover-to-gift-sample-declaration");
  };

  const handleEdit = (row) => {
    history.push({
      pathname:
        "/ppc/edit-leftover-to-gift-sample-declaration/" + row.gatePassNo,
    });
  };

  var regularButton = "btn btn-outline-info p-2 text-dark";

  const changeButtonColor = (Id) => {
    document.getElementById(Id).className = "btn btn-info p-2 text-white";
  };

  const gatePassReport = (gatepassno, from, gatepasstype) => {
    var IsAssort = 0;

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

  const gatePassReportSum = (gatepassno, from, gatepasstype) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "PPC/LeftoverSecondGoodsGPSummary/LeftoverSecondGoodsGPSummary.aspx?";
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

  const handleApprove = (row) => {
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

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    GetUserDeletepermission();
    getGridList(0, 0, 0, 0, 0, 0, 0);
  }, [page]);

  const getGridList = async (cmpny, byr, sgn, styl, color, size, date) => {
    setData([]);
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
        "stock_balance_declaration/Leftover_To_Gift_Sample_Declaration_Grid/?param1=" +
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
    { name: "Ref By", selector: "refferenceBy", wrap: true, grow: 0 },
    // { name: "Ref Mobile", selector: "refmobile", wrap: true, grow: 0 },
    // { name: "Date", selector: "declarationDate", wrap: true, grow: 1 },
    { name: "Company", selector: "companyName", wrap: true },
    { name: "Buyer", selector: "buyerName", wrap: true },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      // hide: 2000,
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
      width: "250px",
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
                  // fontWeight: "bold",
                  borderRadius: "4px",
                }}
                className={regularButton}
                onClick={() => {
                  gatePassReport(row.gatePassNo, "GiftSample", row.takenType);
                  changeButtonColor(row.id + "GATEPASS");
                }}
                type="button"
              >
                GATE PASS dtl
              </button>
            </li>
            <li className="list-inline-item">
              <button
                id={parseInt(row.id) + 100 + "GATEPASS"}
                style={{
                  fontSize: "11px",
                  // fontWeight: "bold",
                  borderRadius: "4px",
                }}
                className="btn btn-outline-secondary p-2 text-dark"
                onClick={() => {
                  gatePassReportSum(
                    row.gatePassNo,
                    "GiftSample",
                    row.takenType
                  );
                  changeButtonColor(parseInt(row.id) + 100 + "GATEPASS");
                }}
                type="button"
              >
                GATE PASS sum
              </button>
            </li>
          </ul>
        ),
    },
    {
      name: "Action",
      width: "200px",
      // grow: 10,
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-secondary btn-sm"
              style={{
                fontSize: "11px",
                // fontWeight: "bold",
                borderRadius: "4px",
              }}
              onClick={() => handleEdit(row)}
              disabled={row.isApprovedGatePass === 1 ? true : false}
              type="button"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true && (
              <button
                className="btn btn-outline-success btn-sm"
                style={{
                  fontSize: "11px",
                  // fontWeight: "bold",
                  borderRadius: "4px",
                }}
                onClick={() => handleApprove(row)}
                disabled={row.isApprovedGatePass === 1 ? true : false}
                type="button"
              >
                Approve
              </button>
            )}
          </li>
        </ul>
      ),
    },
  ];

  const loadCompany = () => {
    instance
      .post(`stock_balance_declaration/Get_Leftover_To_Gift_Sample_Company`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = (cmpny) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_To_Gift_Sample_Buyer/${encodeURIComponent(
          cmpny
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (cmpny, value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_Leftover_To_Gift_Sample_Season/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (cmpny, byr, sgn, styl) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_To_Gift_Sample_Style/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadColorOptions = (cmpny, byr, sgn, styl, color) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_To_Gift_Sample_Color/${encodeURIComponent(
          cmpny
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

  const loadSizeOptions = (cmpny, byr, sgn, styl, color, size) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_To_Gift_Sample_Size/${encodeURIComponent(
          cmpny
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
    setDate("");
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption(null);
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
    loadCompany();
    setData({});
    getGridList(0, 0, 0, 0, 0, 0, 0);
  };

  return (
    <>
      <div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            style={{ borderRadius: "4px" }}
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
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
                        value={date}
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
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadStyleOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  e.value,
                                  0
                                );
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

                                loadColorOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.value,
                                  0
                                ),
                                loadSizeOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.value,
                                  0,
                                  0
                                )
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadStyleOptions(
                                  selectedCompany.value,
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
                <div className="col-md-9">
                  <div className="pull-right">
                    <ul className="list-inline m-0">
                      <li className="list-inline-item">
                        <button
                          type="button"
                          className="btn btn-info "
                          style={{ borderRadius: "4px" }}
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
                          <i className="fa fa-search"> </i>Search
                        </button>
                      </li>
                      <li className="list-inline-item">
                        <button
                          className="btn btn-danger "
                          style={{ borderRadius: "4px" }}
                          onClick={resetForm}
                        >
                          <i className="fa fa-repeat"> </i>Reset
                        </button>
                      </li>
                    </ul>
                  </div>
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
      </div>
    </>
  );
}
export default LeftoverGiftDeclarationList;
