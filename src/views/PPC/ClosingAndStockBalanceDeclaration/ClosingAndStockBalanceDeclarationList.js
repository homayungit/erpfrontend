import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import * as Yup from "yup";
import $, { error } from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";

// require("./Customstyles.css");

function ClosingAndStockBalanceDeclarationList() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState({});
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  //   const [colorOption, setColorOption] = useState([]);
  //   const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    // loadBuyerOptions();
    loadCompany();
  }, []);

  const inputStyle = {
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
                      getGridList();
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

  useEffect(() => {
    // getGridList();
    getGridList(
      //   selectedBuyer.value ? selectedBuyer.value : 0,
      //   selectedSeason.value ? selectedSeason.value : 0,
      //   selectedStyle.value ? selectedStyle.value : 0,
      //   selectedReq.value ? selectedReq.value : 0,
      //   selectedFloorId.value ? selectedFloorId.value : 0
      0,
      0,
      0,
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

  function resetForm2(e) {
    e.preventDefault();

    setSelectedStyle([]);

    setSelectedBuyer([]);
    setSelectedSeason([]);

    getGridList();
  }

  const handleEdit = (id) => {
    history.push({
      pathname: "/LaywiseCutting/LaywiseCuttingEdit/" + id,
    });
  };

  const getGridList = async (cmpny, byr, sgn, styl, po) => {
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
      po == undefined
        ? selectedPo.label == "" || undefined
          ? 0
          : selectedPo.label
        : po;

    // var param5 =
    //   floor == undefined
    //     ? selectedFloorId.value == "" || undefined
    //       ? 0
    //       : selectedFloorId.value
    //     : floor;

    // var param1 = 0;
    // var param2 = 0;
    // var param3 = 0;
    // var param4 = 0;
    // var param5 = 0;

    await instance
      // .post("Planning_unit/pp_job_Grid", data)
      .post(
        "stock_balance_declaration/Closing_And_Stock_Balance_Declaration_Grid/?param1=" +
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
  // const Search = (e) => {
  //   var param = $("#search").val() === undefined ? 0 : $("#search").val();
  //   e.preventDefault();
  //   var data = {
  //     skip: (page - 1) * countPerPage + 1,
  //     take: page * countPerPage,
  //   };

  //   instance
  //     .post("ProductionAccounts/GetAllMasterDetails/?param1=" + param, data)
  //     .then((res) => {
  //       setData(res.data.res);
  //     })
  //     .catch((err) => {
  //       setData({});
  //     });
  // };

  const columns = [
    { name: "ID", selector: "id", hide: 2000 },

    {
      name: "Company Name",
      selector: "companyName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Buyer Name",
      selector: "buyerName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Season Name",
      selector: "seasonName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Style",
      selector: "styleName",

      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "PO",
      selector: "poNo",

      sortable: true,
      wrap: true,
      grow: 3,
    },
    // {
    //   name: "Total Style",
    //   selector: "totalStyle",

    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },
    // {
    //   name: "Total PO",
    //   selector: "totalPo",

    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },
    // { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },

    {
      name: "Order Qty",
      selector: "orderQty",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Cutting Qty",
      selector: "cuttingQty",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Production Qty",
      selector: "productionQty",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Closing Qty",
      selector: "closingQty",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Balance",
      selector: "balanceQty",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Available Balance",
      selector: "availableStockBalanceQty",
      sortable: true,
      wrap: true,
      grow: 3,
    },

    // {
    //   name: "Action",
    //   //  width: "60",
    //   hide: 2000,
    //   left: true,
    //   selector: (row) => (
    //     <ul className="list-inline m-0">
    //       <li className="list-inline-item">
    //         <button
    //           className="btn btn-success btn-sm rounded-0"
    //           onClick={() => handleEdit(row.id)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Edit"
    //         >
    //           <span style={{ fontSize: "10px" }}> </span>
    //           <i className="fa fa-edit"></i>
    //         </button>

    //         {/* <button className="btn btn-danger btn-sm rounded-0"
    //                       onClick={() => handleDelete(row)}

    //                       type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i>
    //                       </button> */}
    //       </li>
    //     </ul>
    //   ),
    //   grow: 3,
    // },
  ];

  const AddNew = () => {
    history.push("/ppc/closing-&-stock-balance-declaration-entry");
  };

  const loadCompany = () => {
    instance
      .post(`stock_balance_declaration/Get_ClosingAndStockBalanceCompany`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = (companyid) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceBuyer/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (companyid, value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceSeason/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (sgn, styl) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceStyle/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPoOptions = (sgn, styl, po) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalancePo/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(po)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const resetForm = (e) => {
    setCompanyOption(null);
    setSelectedCompany({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    // loadBuyerOptions();
    loadCompany();
    getGridList(0, 0, 0, 0, 0, 0);
    setData({});
    setIsShow(false);
  };

  //   const resetForm = (e) => {
  //     setSelectedReq({ label: "", value: "" });
  //     setSelectedBuyer({ label: "", value: "" });
  //     setStyleOption(null)
  //     setSelectedStyle({ label: "", value: "" });
  //     setSeason(null)
  //     setSelectedSeason({ label: "", value: "" });

  //     loadBuyerOptions();
  //     loadRequisitionNo();
  //     loadFloorId();
  //     setSelectedFloorId({ label: "", value: "" });
  //     getGridList(0,0,0,0);

  //   };

  return (
    <>
      <div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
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
                <div className="form-group col-md-2">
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
                              handleChangeBuyer(selectedCompany.value, e.value);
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
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                loadPoOptions(
                                  selectedSeason.value,
                                  val.value,
                                  0
                                ),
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
                <div className="form-group col-md-2">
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
                </div>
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
                      getGridList(
                        selectedCompany.value ? selectedCompany.value : 0,
                        selectedBuyer.value ? selectedBuyer.value : 0,
                        selectedSeason.value ? selectedSeason.value : 0,
                        selectedStyle.value ? selectedStyle.value : 0,
                        selectedPo.label ? selectedPo.label : 0
                        // selectedReq.value ? selectedReq.value : 0,
                        // selectedFloorId.value ? selectedFloorId.value : 0
                      );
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
                    title="Process Bulletin List"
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
export default ClosingAndStockBalanceDeclarationList;
