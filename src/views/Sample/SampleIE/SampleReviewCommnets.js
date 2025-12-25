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
import LoaderBar from "src/reusable/LoaderBar";
import { Button, Modal } from "react-bootstrap";
import moment from "moment";

function SampleReviewCommnets() {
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

  const workFlow = {
    workFlowId: 16,
    workFlowName: "Final QC",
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
  const [comment, setComment] = useState("");
  const [smpReqId, setSmpReqId] = useState(0);
  const [isModalShow, setIsModalShow] = useState(false);
  const [allComments, setAllComments] = useState([]);
  const [today, setToday] = useState(moment().format("DD-MM-YYYY"));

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
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
  }, []);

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

  const handleFinalQc = (row) => {
    debugger;
    history.push({
      pathname: `/sample/final-qc/${row.id}`,
    });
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
  //   const handleEdit = (row) => {
  //     var url = window.location.href.split("#")[0];
  //     window.open(
  //       url + `#/sample/pattern-check/${row.id}/${row.requisitionno}`
  //       // "_blank",
  //       //"noopener,noreferrer"
  //     );
  //   };

  // const AddNew = () => {
  //   history.push("/sample/pattern-check");
  // };

  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDataList(0, page);
  }, [page]);

  const loadDataList = async (isReset, pageNo) => {
    if (pageNo == 1) setIsLoading(true);
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate && isReset == 0 ? fromdate : 0;
    var param2 = selectedReq.value && isReset == 0 ? selectedReq.value : 0;
    var param3 = selectedBuyer.value && isReset == 0 ? selectedBuyer.value : 0;
    var param4 =
      selectedSeason.value && isReset == 0 ? selectedSeason.value : 0;
    var param5 = selectedStyle.value && isReset == 0 ? selectedStyle.value : 0;
    var param6 = globalValue.userid;

    await instance
      .post(
        "MaterialsRequisition/SampleIEReviewCommentList/?param1=" +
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
        setIsLoading(false);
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

  const commentClisk = (row) => {
    setComment(row.comments);
    setSmpReqId(row.id);
    setIsModalShow(true);
    GetComment(row.id, workFlow.workFlowId);
  };
  const handleCloseModal = () => {
    setComment("");
    setSmpReqId(0);
    setIsModalShow(false);
    setAllComments([]);
  };
  const GetComment = async (reqId, taskId) => {
    instance
      .post(
        `MaterialsRequisition/SmpCommentGet/${encodeURIComponent(
          reqId
        )}/${encodeURIComponent(taskId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        debugger;
        if (!result) {
          result = [
            {
              Comment: "",
              CreatedBy: "",
              CreatedOn: today,
              RequisitionId: 0,
              TaskID: 0,
            },
          ];
        } else if (!result.some((val) => val.CreatedOn == today)) {
          result.push({
            Comment: "",
            CreatedBy: "",
            CreatedOn: today,
            RequisitionId: 0,
            TaskID: 0,
          });
        }
        setAllComments(result.reverse());
      });
  };

  const SaveComment = async () => {
    const commentData = {
      requisitionid: smpReqId,
      taskid: 16,
      taskname: "Final QC",
      //remarks: comment,
      remarks: allComments.find((val) => val.CreatedOn == today).Comment,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
      date: today,
    };

    await instance
      .post("MaterialsRequisition/SmpCommentAddUpdate", commentData)
      .then((res) => {
        if (res.data.res === "Success") toast.success("Successfully Saved !");
        else toast.warning("Failed to Save !");
      })
      .catch((err) => {
        toast.error(err);
      });
    loadDataList(0, page);
    handleCloseModal();
  };

  const columns = [
    // {
    //   name: "Req. No",
    //   selector: "requisitionno",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },
    // {
    //   name: "Company",
    //   selector: "company",
    //   sortable: true,
    //   wrap: true,
    //   grow: 2,
    // },
    // { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    // { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    // { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    // {
    //   name: "Article",
    //   selector: "article",
    //   sortable: true,
    //   wrap: true,
    //   grow: 4,
    // },
    // { name: "Model", selector: "model", sortable: true, wrap: true, grow: 4 },
    // {
    //   name: "Sample Type",
    //   selector: "sampletyp",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3.5,
    // },
    // {
    //   name: "Style Status",
    //   selector: "stylestatus",
    //   sortable: true,
    //   wrap: true,
    //   grow: 4,
    // },
    // // {
    // //   name: "SMV",
    // //   selector: "assumedsmv",
    // //   sortable: true,
    // //   wrap: true,
    // //   grow: 2,
    // // },
    // {
    //   name: "accepted",
    //   center: true,
    //   // selector: "acceptedstatus",
    //   selector: (rowData) =>
    //     rowData.acceptedstatus == "Yes" && (
    //       <div
    //         style={{
    //           color: "blue",
    //           fontSize: "15px",
    //           fontWeight: "Bold",
    //           backgroundColor: "rgb(232 226 235)",
    //           padding: "5px 50px 5px 50px",
    //           borderRadius: "4px",
    //           textOverflow: "initial",
    //         }}
    //       >
    //         {rowData.acceptedstatus}
    //       </div>
    //     ),

    //   grow: 4,
    // },
    {
      name: "Action",
      width: "200px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info btn-sm"
              style={{
                borderRadius: "4px",
                fontSize: "10px",
              }}
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
            <button
              style={{
                borderRadius: "4px",
                fontSize: "10px",
              }}
              className="btn btn-primary btn-sm"
              onClick={() => {
                commentClisk(row);
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Comment"
            >
              <i className="fa fa-comment"></i>
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "Final QC ?",
      // selector: "finalqc",

      selector: (rowData) => (
        <div
          style={{
            color:
              rowData.finalqc == "Done"
                ? "blue"
                : rowData.finalqc == "Not Done"
                ? "Red"
                : "#379777",
            // fontSize: "15px",
            // fontWeight: "Bold",
            // backgroundColor: "rgb(234 228 237)",
            // padding: "5px 5px 5px 5px",
            // borderRadius: "4px",
            // textOverflow: "initial",
          }}
        >
          {rowData.finalqc}
        </div>
      ),
      wrap: true,
      grow: 5,
    },
    {
      name: "Pattern ?",
      selector: (rowData) =>
        rowData.acceptedstatus == "Yes" ? (
          <div
            style={{
              color: "blue",
              // fontSize: "15px",
              // fontWeight: "Bold",
              // backgroundColor: "rgb(234 228 237)",
              // padding: "5px 5px 5px 5px",
              // borderRadius: "4px",
              // textOverflow: "initial",
            }}
          >
            Done
          </div>
        ) : (
          <div
            style={{
              color: "Red",
              // fontSize: "15px",
              // fontWeight: "Bold",
              // backgroundColor: "rgb(234 228 237)",
              // padding: "5px 5px 5px 5px",
              // borderRadius: "4px",
              // textOverflow: "initial",
            }}
          >
            Not Done
          </div>
        ),
      wrap: true,
      grow: 4,
    },

    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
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
      name: "Buyer Delivery Date",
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
    // { name: "Color", selector: "color", sortable: true, wrap: true, grow: 4 },
    // { name: "Model", selector: "model", sortable: true, wrap: true, grow: 4 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Style Status",
      selector: "stylestatus",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Style/Article Description",
      selector: "description",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Assumes SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 5,
    },
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedReq({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    loadDataList(1, 1);
  };

  const handleDelete = (row) => {
    debugger;
    var DetailArray = [];

    const masterData = {};
    masterData.id = row.patternmasterid;
    masterData.requisitionid = row.id;
    masterData.patternby = 0;
    // masterData.patternstartdate = "";
    // masterData.patternenddate = "";
    masterData.imageurl = "";
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detailsData = DetailArray;

    const master = { ...masterData, ...globalValue };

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
                    "MaterialsRequisition/DeletePatternReq",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (res) {
                      var vMasterId = parseInt(res.data.res);
                      if (parseInt(vMasterId) > 0) {
                        toast.success("SuccessFully Deleted");
                        loadDataList(0, page);
                      } else {
                        toast.error(`Data not deleted`);
                      }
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
                    loadDataList(0, 1);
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
          {isLoading ? (
            <LoaderBar />
          ) : data.items.length == 0 ? (
            <div style={{ backgroundColor: "white", padding: "10px" }}>
              No data found !
            </div>
          ) : (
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
          )}
          <br />
        </div>
      </div>

      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>Comment</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          <div>
            <Grid container spacing={1}>
              {allComments.map((val) => {
                return (
                  <div className="col-lg-12 row mb-2">
                    <div
                      className="col-lg-2 text-right"
                      style={{ fontWeight: "bold" }}
                    >
                      {val.CreatedOn + "  :"}
                    </div>
                    <div className="col-lg-10">
                      <textarea
                        readOnly={val.CreatedOn == today ? false : true}
                        rows={val.CreatedOn == today ? "4" : ""}
                        style={{
                          width: "100%",
                          borderRadius: "4px",
                          color: "black",
                        }}
                        value={val.Comment}
                        onChange={(event) => {
                          setComment(event.target.value);
                          val.Comment = event.target.value;
                          setAllComments(allComments);
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          <Button
            Button
            variant="success"
            onClick={() => SaveComment()}
            style={{ borderRadius: "4px" }}
          >
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default SampleReviewCommnets;
