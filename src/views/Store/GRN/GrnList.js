import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
// require("./Customstyles.css");

function GrnList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [supplierData, setSupplierData] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const loadReqOptions = (date) => {
    // setSelectedReq({ label: "", value: 0 });
    // setSelectedBuyer({ label: "", value: 0 });
    // setSelectedSeason({ label: "", value: 0 });
    // setSeasonOption([]);
    // setSelectedStyle({ label: "", value: 0 });
    // setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`Grn/req_no_for_grn/${encodeURIComponent(d)}/${encodeURIComponent(globalValue.userid)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption(null);
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const AddNew = () => {
    history.push("/store/grn/Grn-entry");
  };

  const [page, setPage] = useState(1);

  const handleDelete = (row) => {
    var finaldata = {};
    // debugger;
    var finaldata = {
      id: row.id,
      invoiceno: row.invoice,
      buyerid: row.buyerid,
      seasonid: row.seasonid,
      consignmentno: row.consignmentno,
      isCheck: 0,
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
                  .post("Grn/Str_Inventorys_delete", JSON.stringify(finaldata))
                  .then((res) => {
                    if (res) {
                       sendDataToKafka(row);
                      toast.success("SuccessFully Deleted");
                      loadDataList();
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
    loadDataList();
    loadBuyerOptions();
    loadReqOptions();
    GetUserDeletepermission();
    initialLoadOptions();
  }, [page]);

  const initialLoadOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
  };


  const GetUserDeletepermission = async () => {
    // debugger;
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

  const handleEdit = (row) => {
    debugger;
    history.push({
      // pathname: `/store/grn/grn-create/${row.invoice}/${row.buyerid}/${row.seasonid}/${row.masterid}`,
      pathname: `/store/grn/grn-list-edit/${row.masterid}`,
    });
    //  ${row.id}/${row.buyerid}/${row.buyername}/${row.seasonid}/${row.seasonname}/${row.styleid}/${row.stylename}/
  };

  const resetForm = (e) => {
    window.location.reload();
  };

  const [data, setData] = useState({});

  // byr, sgn, styl, date, reqId, supplier

  const loadDataList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedBuyer.value ? selectedBuyer.value : '0';
    var param2 = selectedSeason.value ? selectedSeason.value : '0';
    var param3 = selectedStyle.value ? selectedStyle.value : '0';
    var param4 = selectedSupplier.value ? selectedSupplier.value : '0';
    var param5 = fromdate ? fromdate : '0';
    var param6 = selectedReq.label ? selectedReq.label : '0';

    await instance

      .post(
        "RequirementSheet/Str_grn_list_Grid/?param1=" +
        encodeURIComponent(param1) +
        "&param2=" +
        encodeURIComponent(param2) +
        "&param3=" +
        encodeURIComponent(param3) +
        "&param4=" +
        encodeURIComponent(param4) +
        "&param5=" +
        encodeURIComponent(param5) +
        "&param6=" +
        encodeURIComponent(param6),
        data
      )
      .then((res) => {
        setData(res.data.res);
        console.log(data);
        // console.log("respondes"+res.data.res)
        //  setCheckLengthForData(res.data.res?res.data.res.items.length:0);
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

  // const handleViews = (row) => {
  //   const id = row.id;
  //   var Token = localStorage.getItem("token");
  //   var src =
  //     ReportBaseURL +
  //     "StoreRoom/RequirementSheetView/RequirementSheetView.aspx?";
  //   src =
  //     src +
  //     "tkcnfrce=" +
  //     Token +
  //     "&Id=" +
  //     id +
  //     "&FromDate=" +
  //     "1" +
  //     "&ToDate=" +
  //     "1" +
  //     "&BuyerId=" +
  //     "1" +
  //     "&SeasonId=" +
  //     "1" +
  //     "&StyleId=" +
  //     "1" +
  //     "&OrderGroup=" +
  //     "1" +
  //     "&PONo=" +
  //     "1";
  //   //Create a dynamic iframe here and append this to div tag
  //   var iframe =
  //     '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
  //     src +
  //     '" allowfullscreen></iframe>';
  //   window.open(src, "_blank");
  //   window.focus();
  // };

  const handleViews = (row) => {
    // debugger;
    if (row.buyerid > 0 && row.invoice) {
      var buyerid = row.buyerid;
      var seasonid = row.seasonid ? row.seasonid : 0;
      var styleid = 0;
      var supplierid = 0;
      var invoice = row.invoice;
      var consignment = row.consignmentno;
      var receivedate = "";
      var buydate = "";
      var receivefromdate = "";
      var receivetodate = "";
      var inventorydate = "";
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "StoreRoom/GrnReport/GrnReport.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid +
        "&supplierid=" +
        supplierid +
        "&invoice=" +
        invoice +
        "&consignment=" +
        consignment +
        "&receivedate=" +
        receivedate +
        "&buydate=" +
        buydate +
        "&itempdmcode=" +
        0 +
        "&itemgroupId=" +
        0 +
        "&itemcolor=" +
        '0';

      /*var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';*/
      window.open(src, "_blank");
      window.focus();
    } else {
      // debugger;
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  const countPerPage = 15;
  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const sendDataToKafka = (data) => {
    instance
      .post(
        `Grn/send_grn_details_to_kafka/${encodeURIComponent(data.buyerid)}/${encodeURIComponent(data.seasonid)}/${encodeURIComponent(data.invoice.trim())}/${encodeURIComponent(data.consignmentno.trim())}`

      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          toast.success("Data Successfully Sent")
        } else {
          toast.error("Error Sending Data")
        }
      });
  };

  const columns = [
    { name: "SL", selector: "id", hide: 2000 },
    {
      name: "Invoice No",
      selector: "invoice",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Buyer",
      selector: "buyername",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Season",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 2,
    },

    {
      name: "Consignment",
      selector: "consignmentno",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Inv. Qty",
      selector: "invoiceqty",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Rcv. Qty",
      selector: "stockqty",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Rcv. Roll",
      selector: "rollqty",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Balance Qty",
      selector: "balanceqty",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    // { name: "Create Date", selector: "entrydate", width: "100px", sortable: true, wrap: true, grow: 3 },
    {
      name: "Action",
      // width: "250px",
      grow: 6,
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {isdeletePermit === true && (
              <button
                style={{ borderRadius: "4px" }}
                className="btn btn-outline-info btn-sm"
                onClick={() => sendDataToKafka(row)}
                type="button"
              >
                <span style={{ fontSize: "10px" }}> Send To Kafka</span>
              </button>
            )}

            <button
              className="btn btn-success rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-edit"></i>
            </button>
            <button
              className="btn btn-info rounded-0"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
            {/* <button className="btn btn-success m-0 rounded-0" 
                       onClick={() => handleEdit(row)} type="button" data-toggle="tooltip" data-placement="top" title="Edit">
                        <i className="fa fa-edit"></i> </button> */}

            {isdeletePermit === true && (
              <button
                className="btn btn-danger m-0 rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  // const AddNew = () => {
  //   history.push("/store/requirement-sheet/requirement-sheet-create");
  // }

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
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        defaultValue={fromdate}
                        // value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                          loadReqOptions(e.target.value);
                          setSelectedReq({ label: "", value: 0 });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-5 text-right">
                      <label className="control-label">Invoice No:</label>
                    </div>
                    <div className="col-md-7">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={reqOption}
                            onChange={(e) => {
                              // handleChangeBuyer(e.value);
                              setSelectedReq({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedBuyer({ label: "", value: 0 });
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                            }}
                            value={{
                              value: selectedReq.value,
                              label: selectedReq.label,
                            }}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                      // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-5 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-md-7">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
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
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                      // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5  control-label">Season:</label>
                      <div className="col-md-7">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeSeason(e.value);

                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-5  control-label">Style :</label>
                      <div className="col-md-7">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });

                              }}
                              value={{
                                value: selectedStyle.value,
                                label: selectedStyle.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-5 text-right">
                      <label className="control-label">Supplier:</label>
                    </div>
                    <div className="col-md-7 ">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({ ...provided, zIndex: 9999 }),
                            }}
                            options={supplierData}
                            onChange={(e) => {
                              setSelectedSupplier({
                                label: e.label,
                                value: e.value,
                              });


                            }}
                            value={{
                              value: selectedSupplier.value,
                              label: selectedSupplier.label,
                            }}
                          />
                        )}
                        name="supplierid"
                        control={control}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                {/* <div className="form-row"> */}
                <div className="form-group col-md-3">
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        loadDataList();



                      }}
                      data-toggle="tooltip"
                      data-placement="Find"
                      title="Find"
                    >
                      <i className="fa fa-search"> </i>
                    </button>

                    <button
                      style={{ borderRadius: "5px" }}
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
                {/* </div> */}

              </div>



            </div>
          </div>
        </div>

        <div className="tab-content">
          <div
            className="tab-pane fade show active"
            id="home"
            style={{ marginTop: "25px" }}
          >
            <h2 className="mt-2 mb-2">GRN List</h2>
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
      </div>
    </>
  );
}
export default GrnList;
