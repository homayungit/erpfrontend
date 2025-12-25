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

function FCostingConsumptionReqList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);

  const loadReqOptions = (date) => {
    // setSelectedBuyer({ label: "", value: 0 });
    // setSelectedSeason({ label: "", value: 0 });
    // setSeasonOption([]);
    // setSelectedStyle({ label: "", value: 0 });
    // setStyleOption([]);

    setSelectedReq({ label: "", value: 0 });
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(
        `MerchantConsumption/get_costingReqNo_List/${encodeURIComponent(d)}`
      )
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
    setStyleOption([]);
    instance
      // .post(`Common/buyerwiseseason/${val}`)
      .post(
        `MerchantConsumption/get_all_seasonbybuyer_season/${encodeURIComponent(
          val
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);
  // const countPerPage = 15;

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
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
                  .post(
                    "sample/deleteSampleRequisition",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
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
    // loadDataList(0, 0, 0, 0, 0);
    loadDataList();
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
    getPolyDate();
  }, [page]);

  const resetForm = () => {
    window.location.reload();
    // setPage(1);
    // setCountPerPage(15);
    // loadBuyerOptions();
    // GetUserDeletepermission();
    // loadReqOptions();
    // getPolyDate();

    // setSelectedBuyer({ label: "", value: 0 });
    // setSelectedReq({ label: "", value: 0 });
    // setSeasonOption([]);
    // setSelectedSeason({ label: "", value: 0 });
    // setStyleOption([]);
    // setSelectedStyle({ label: "", value: 0 });
    // loadDataList();
  };

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setFromDate(today);
    // setCurrentDate(today);
  };

  const GetUserDeletepermission = async () => {
    debugger;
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
    const win = window.open(
      "/#/merchandising/factory-consumption/costing-req-edit/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const handleView = (row) => {
    debugger;
    const win = window.open(
      "/#/merchandising/factory-consumption/costing-req-view/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SampleRequisition/SampleRequisition.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + id;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };
  // byr, sgn, styl, date, reqId
  const loadDataList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    // var param1 = fromdate?fromdate:'0' == undefined ? 0 : fromdate;
    // var param2 = reqId == undefined ? 0 : reqId;
    // var param3 = byr == undefined ? 0 : byr;
    // var param4 = sgn == undefined ? 0 : sgn;
    // var param5 = styl == undefined ? 0 : styl;

    var param1 = fromdate ? fromdate : "0";
    var param2 = selectedReq.value ? selectedReq.value : "0";
    var param3 = selectedBuyer.value ? selectedBuyer.value : "0";
    var param4 = selectedSeason.value ? selectedSeason.value : "0";
    var param5 = selectedStyle.value ? selectedStyle.value : "0";

    await instance

      .post(
        "MerchantConsumption/CostingConsumptionGrid/?param1=" +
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
        setData(res.data.res);
        console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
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

  const columns = [
    { name: "SL", cell: (row, index) => index + 1 },
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Req. Date",
      selector: "requisitiondate",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Company",
      selector: "companyName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Brand",
      selector: "brandName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Year", selector: "yearName", sortable: true, wrap: true, grow: 3 },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Color",
      selector: "colorName",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    // { name: "Color", selector: "color", sortable: true, wrap: true, grow: 5 },
    // { name: "Model", selector: "model", sortable: true, wrap: true, grow: 5 },
    {
      name: "Order Qty",
      selector: "minimumOrderQty",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Action",
      center: true,
      // wrap: true,
      // sortable: true,
      grow: 5,
      selector: (row) => (
        <ul className="list-inline m-0 p-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-success  rounded-0 pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit" aria-hidden="true"></i>
            </button>

            <button
              className="btn btn-outline-info  rounded-0 pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleView(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              <i className="fa fa-eye" aria-hidden="true"></i>
            </button>
          </li>
        </ul>
      ),
    },

    // {
    //   name: "Action",
    //   width: "200px",
    //   // grow: 2,
    //   center: true,
    //   selector: (row) => (
    //     <ul className="list-inline m-0">
    //       <li className="list-inline-item">
    //         {/* <button
    //           className="btn btn-info rounded-0"
    //           onClick={() => handleViews(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Report"
    //         >
    //           <i className="fa fa-eye"></i>
    //         </button> */}

    //         <button
    //           className="btn btn-success m-0 rounded-0 pr-2"
    //           onClick={() => handleEdit(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Edit"
    //         >
    //           <i className="fa fa-edit"></i>{" "}
    //         </button>

    //         <button
    //           className="btn btn-info m-0 rounded-0"
    //           onClick={() => handleView(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="View"
    //         >
    //           <i className="fa fa-eye"></i>{" "}
    //         </button>
    //         {/* {isdeletePermit === true && row.isjobdone == 0 && (
    //           <button
    //             className="btn btn-danger m-0 rounded-0"
    //             onClick={() => handleDelete(row)}
    //             type="button"
    //             data-toggle="tooltip"
    //             data-placement="top"
    //             title="Delete"
    //           >
    //             <i className="fa fa-trash"></i>
    //           </button>
    //         )} */}
    //       </li>
    //     </ul>
    //   ),
    //   grow: 3,
    // },
  ];

  const AddNew = () => {
    history.push("/merchandising/factory-consumption/costing-req-create");
  };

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
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Date: </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        defaultValue={fromdate}
                        // value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                          // loadDataList(0, 0, 0, e.target.value, 0);

                          // loadReqOptions(e.target.value);
                          loadReqOptions(e.target.value);
                          // setSelectedReq({ label: "", value: 0 });
                          // setSelectedBuyer({ label: "", value: 0 });
                          // setSelectedSeason({ label: "", value: 0 });
                          // setSelectedStyle({ label: "", value: 0 });
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Req No:</label>
                    </div>
                    <div className="col-md-8">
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

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-md-8">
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
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Season:</label>
                      <div className="col-md-8">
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
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Style :</label>
                      <div className="col-md-8">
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

                <div className="form-group col-md-2">
                  <div className="pull-right">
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
              </div>
            </div>
          </div>
        </div>

        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
              title="Sample Requisition List"
              columns={columns}
              data={data.items}
              fixedHeader
              fixedHeaderScrollHeight="600px"
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          ) : (
            <h1
              className="control-label text-center bg bg-info"
              style={{
                fontSize: "30px",
                padding: "15px",
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              {/* Please select to your Buyer and Season !! */}
            </h1>
          )}
          <br />
        </div>
      </div>
    </>
  );
}
export default FCostingConsumptionReqList;
