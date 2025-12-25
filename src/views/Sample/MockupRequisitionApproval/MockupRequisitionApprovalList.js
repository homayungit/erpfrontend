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
import LoaderBar from "src/reusable/LoaderBar";
// require("./Customstyles.css");

function MockupRequisitionList() {
  var regularButton = "btn btn-warning p-2 text-dark";
  const changeButtonColor = (Id) => {
    document.getElementById(Id).className = "formatForButton";
  };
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


  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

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

  const loadReqOptions = (reqno) => {
    // setSelectedReq({ label: "", value: 0 });
    instance
      .post(`MerchantSample/get_mockup_reqno_list/${encodeURIComponent(reqno)}`)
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
      .post(`MerchantSample/get_all_mockup_season_by_buyer/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `MerchantSample/get_all_mockup_style_by_buyer_season/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(season)}`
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

  const handleUpdateStatus = (row) => {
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
            <p>You want to update the status?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    `MerchantSample/update_mockup_requisition_status/${encodeURIComponent(row.id)}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(globalValue.adloginid)}`
                  )

                  .then((res) => {
                    if (res) {
                      const result = JSON.parse(res.data.res[0].menujson);
                      if (result[0].IsDone == 1) {
                        toast.success("Successfully Updated");
                        loadDataList(false, page);
                      }
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Update it!
            </button>
          </div>
        );
      },
    });
  };

  useEffect(() => {
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions("0");
    getPolyDate();
  }, []);

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    setData([]);
    setCheckLengthForData(0);
    loadDataList(true, 1);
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

  const handleView = (row) => {
    debugger;
    const win = window.open(
      "/#/sample/mockup-requisition-view/" + row.id,
      "_blank"
    );
    win.focus();
  };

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


  useEffect(() => {
    loadDataList(false, page);
  }, [page]);

  const loadDataList = async (isReset, pageNo) => {
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };
    var param1 = fromdate && !isReset ? fromdate : "0";
    var param2 = selectedReq.value && !isReset ? selectedReq.value : "0";
    var param3 = selectedBuyer.value && !isReset ? selectedBuyer.value : "0";
    var param4 = selectedSeason.value && !isReset ? selectedSeason.value : "0";
    var param5 = selectedStyle.value && !isReset ? selectedStyle.value : "0";

    await instance

      .post(
        "MerchantSample/MockupRequisition/?param1=" +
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
        if (res.data.res) {
          //setData([]);
          setData(res.data.res);
          setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
        } else {
          toast.error("No data Found !");
        }
      })
      .catch((err) => {
        setData([]);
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

  const columns = [
    // { name: "SL", cell: (row, index) => index + 1 },

    {
      name: "Action",
      width: "250px",
      // wrap: true,
      center: true,
      grow: 2,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info m-1 rounded-0"
              onClick={() => handleView(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-eye"></i>{" "}
            </button>

            {/* {row.isdone === 1 ? ( */}
            <button
              disabled={row.isdone == 1 ? true : false}
              className={`btn ${row.isdone == 1 ? "btn-success" : "btn-primary"
                } m-1 rounded-0`}
              onClick={() => handleUpdateStatus(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              Update Status
              {/* <i className="fa fa-trash"></i> */}
            </button>
          </li>
        </ul>
      ),
    },
    {
      // wrap: true,
      grow: 2,
      center: true,
      name: "Report",
      selector: (row) =>
        row.isdone === 1 ? (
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
                  gatePassReport(row.gatepass, "Mockup", "Mockup");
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
        ) : (
          ""
        ),
    },
    {
      name: "Status",
      grow: 2,
      // selector: "acceptedstatus",
      selector: (rowData) =>
        rowData.isdone == 1 ? (
          <div
            style={{
              color: "#379237",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "#C1F2B0",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Done
          </div>
        ) : (
          <div
            style={{
              color: "Red",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "#FFBED8",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Not Done
          </div>
        ),
    },
    {
      name: "Req. No",
      selector: "reqno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Gate Pass No",
      selector: "gatepass",
      sortable: true,
      wrap: true,
      grow: 1,
    },

    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Company",
      selector: "assigncompany",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Mockup Type",
      selector: "mockuptype",
      sortable: true,
      wrap: true,
      grow: 1,
    },

    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Brand",
      selector: "brand",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 1 },
    {
      name: "Style/CC/Article",
      selector: "style",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Year",
      selector: "year",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Supplier Delivery Date",
      selector: "deliverydate",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Material Date",
      selector: "materialhodate",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Qty",
      selector: "totalQty",
      sortable: true,
      wrap: true,
      grow: 1,
    },
  ];

  const AddNew = () => {
    history.push("/sample/mockup-requisition-create");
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
                            onInputChange={(val) => {
                              debugger;
                              if (typeof val === "string") {
                                loadReqOptions(val);
                                //   setisView(false);
                              }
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
                        setData([]);
                        setCheckLengthForData(0);
                        loadDataList(false, 1);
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
          {data.length == 0 ? <LoaderBar /> : data.items.length == 0 ? <div style={{
            padding: "10px", backgroundColor: "white",
            borderRadius: "5px", fontWeight: "bold",
            fontSize: "14px", color: "gray"
          }}>NO Data Found !</div> :
            <>
              <DataTable
                columns={columns}
                data={data.items}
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
            </>
          }
          <br />
        </div>
      </div>
    </>
  );
}
export default MockupRequisitionList;
