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
import { parseInt } from "lodash";
import { Button, Modal } from "react-bootstrap";
import LoaderBar from "src/reusable/LoaderBar";
import { colors } from "@material-ui/core";

function BuyerCommentsGrid() {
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
  const workFlow = {
    name: `Buyer Comments`,
    id: 18,
  };

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [rowData, setRowData] = useState({});
  const [buyerComments, setBuyerComments] = useState();
  const [reqNo, setReqNo] = useState();
  const [address, setAddress] = useState();
  const [requisitionId, setRequisitionId] = useState();

  const [showModalSendTo, setShowModalSendTo] = useState(false);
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
  const [BuyerStatusOption, setBuyerStatusOption] = useState([
    { value: "1", label: "Pass" },
    { value: "2", label: "Fail" },
  ]);
  const [selectedBuyerStatus, setSelectedBuyerStatus] = useState({
    label: "",
    value: "",
  });
  const loadReqOptions = (date) => {
    // setSelectedReq({ label: "", value: 0 });
    // setSelectedBuyer({ label: "", value: 0 });
    // setSelectedSeason({ label: "", value: 0 });
    // setSeasonOption([]);
    // setSelectedStyle({ label: "", value: 0 });
    // setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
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
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    debugger;
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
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

  useEffect(() => {
    loadUserOptions("0");
    loadDataList();
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
  }, [page]);

  const handleCloseSendTo = () => {
    setSelectedUser({ label: "", value: "" });
    setBuyerComments();
    setAddress();
    setSelectedBuyerStatus({
      label: "",
      value: "",
    });
    setShowModalSendTo(false);
  };
  const handleAddComments = async () => {
    let commentsData = {
      id: 0,
      BuyerComment: buyerComments,
      RequisitionId: requisitionId,
      WorkFlowName: workFlow.name,
      WorkFlowId: workFlow.id,
      status: selectedBuyerStatus.value,
      adloginid: globalValue.adloginid,
      userid: globalValue.userid,
    };

    if (buyerComments) {
      await instance
        .post(
          "MaterialsRequisition/CreateUpdateBuyerComments",
          JSON.stringify(commentsData)
        )
        .then((res) => {
          if (res.data.res) {
            toast.success("Successfully saved...");
            setBuyerComments();
            setSelectedBuyerStatus({
              label: "",
              value: "",
            });
            loadDataList();
          }
        })
        .catch((err) => {
          // setIsdeletePermit(null);
          console.log(err);
        });

      setShowModalSendTo(false);
    } else {
      toast.error("Please select all the required fields");
    }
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

  const handleComments = (row) => {
    debugger;
    setRequisitionId(row.id);
    setBuyerComments(row.comments);
    setReqNo(row.requisitionno);
    setShowModalSendTo(true);

    setSelectedBuyerStatus({
      label: row.buyerstatus == 1 ? "Pass" : row.buyerstatus == 2 ? "Fail" : "",
      value: row.buyerstatus,
    });
    setRowData({ ...rowData, ...row });
  };
  const handleEdit = (row) => {
    // const win = window.open(
    //   "/#/sample/sample-received/" + row.id,
    //   "_blank"
    // );
    // win.focus();
    const win = window.open(
      "/#/sample/smp-requisition-view/" + row.id,
      "_blank"
    );
    win.focus();

    // history.push({
    //   pathname: "/sample/sample-received/" + row.id,
    // });
  };
  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate ? fromdate : 0;
    var param2 = selectedReq.value ? selectedReq.value : 0;
    var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value ? selectedSeason.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param6 = globalValue.userid;

    await instance

      .post(
        "MaterialsRequisition/SamplePatternPendingListForBuyerComments/?param1=" +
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
        setData(res.data.res);
        // console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const loadDataListForReset = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    var param6 = globalValue.userid;

    await instance

      .post(
        "MaterialsRequisition/SamplePatternPendingListForBuyerComments/?param1=" +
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
        setData(res.data.res);
        // console.log("respondes" + res.data.res);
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

  const countPerPage = 15;

  const columns = [
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "gate pass",
      selector: "gatepass",
      title: "gatepass",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "delivery no",
      selector: "deliveryno",
      title: "deliveryno",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Buyer Deli. Date",
      selector: "buyerdate",
      title: "Buyer Delivery Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Smp Req Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "deli. qty",
      selector: "deliveryqty",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Status",
      selector: (row) => {
        return (
          <div
            style={{
              color:
                row.buyerstatus === 1
                  ? "green"
                  : row.buyerstatus === 2
                  ? "red"
                  : "",
            }}
          >
            {row.buyerstatus == 1 ? "Pass" : row.buyerstatus == 2 ? "Fail" : ""}
          </div>
        );
      },
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Action",
      width: "250px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-primary"
              onClick={() => handleEdit(row)}
              type="button"
              style={{ borderRadius: "4px" }}
            >
              <i className="fa fa-eye"></i>
            </button>
            <button
              className={`btn ${
                parseInt(row.workFlowId) === 18 ? "btn-info" : "btn-warning"
              }`}
              onClick={() => handleComments(row)}
              type="button"
              style={{ borderRadius: "4px" }}
            >
              Add Comments
            </button>
          </li>
        </ul>
      ),
    },
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    loadDataListForReset();
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card mb-2">
          <div
            className="card-body form-row p-0 pt-2 rounded"
            style={{ backgroundColor: "#b6e2b6" }}
          >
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
                          // loadDataList(0, 0, 0, fromdate, e.value);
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
                          // loadDataList(
                          //   e.value,
                          //   0,
                          //   0,
                          //   fromdate,
                          //   selectedReq.value
                          // );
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
                            // loadDataList(
                            //   selectedBuyer.value,
                            //   e.value,
                            //   0,
                            //   fromdate,
                            //   selectedReq.value
                            // );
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
                            // loadDataList(
                            //   selectedBuyer.value,
                            //   selectedSeason.value,
                            //   e.value,
                            //   fromdate,
                            //   selectedReq.value
                            // );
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
                  type="button"
                  className="btn btn-info rounded"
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
                  type="button"
                  className="btn btn-danger rounded"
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

        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
              //   title="Sample Requisition List"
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
          ) : (
            <LoaderBar />
          )}
          <br />
        </div>
      </div>

      {/* ------------Comments Modal------------------------------------ */}
      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={showModalSendTo}
        onHide={() => handleCloseSendTo()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {/* <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "} */}
            &nbsp;&nbsp;&nbsp;&nbsp;{" "}
            <b>
              Add Comment for <span className="text-danger">{reqNo}</span>
            </b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid container spacing={1}>
              <div className="form-row col-md-10 pt-2">
                <div className="form-group col-md-12">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Status:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="po"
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
                            options={BuyerStatusOption}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedBuyerStatus({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedBuyerStatus.label,
                              value: selectedBuyerStatus.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-12 pb-0">
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label className="control-label required">
                        Comments:
                      </label>
                    </div>
                    <div className="col-md-8 pb-0">
                      <textarea
                        // readOnly
                        id="textarea"
                        name="w3review"
                        rows="4"
                        style={{ width: "100%" }}
                        value={buyerComments}
                        onChange={(e) => {
                          setBuyerComments(e.target.value);
                        }}
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseSendTo()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          <Button
            Button
            variant="success"
            onClick={() => handleAddComments()}
            style={{ borderRadius: "4px" }}
          >
            Add Comment
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Comments Modal------------------------------------ */}
    </>
  );
}
export default BuyerCommentsGrid;
