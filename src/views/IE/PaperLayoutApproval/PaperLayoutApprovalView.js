import ToastLoad from "src/reusable/ToastLoad";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useHistory, useParams } from "react-router-dom";
import React, { useContext, useEffect, useState } from "react";
import instance from "src/axios/axiosHeader";
import MaterialTable from "material-table";
import { toast } from "react-toastify";

import { Button, Modal } from "react-bootstrap";
import tableIcons from "src/views/table_mui/TableMui";
import GlobalValue from "src/GlobalValue";

function PaperLayoutApprovalView() {
  const { Id } = useParams();
  const globalValue = useContext(GlobalValue);

  const [masterData, setMasterData] = useState([]);
  const [wsnData, setWSNData] = useState([]);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [ModalData, setModalData] = useState([]);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  useEffect(() => {
    loadData();
  }, [Id]);

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const loadData = () => {
    instance.post(`PaperLayout/GetPaperlayoutByID/${
      encodeURIComponent(Id)}`).then((res) => {
      let data = res.data.res;
      console.log(data);
      setMasterData(data);
      if (data != null) {
        instance
          .post(
            `PaperLayout/GetWSNProcessApprovalView/${
              encodeURIComponent(Id)}/${
                encodeURIComponent(data.processBulletinId)}`
          )
          .then((res) => {
            var result = JSON.parse(res.data.res);
            setWSNData(result);
          });
      }
    });
  };
  const onSubmit = async () => {
    var comments = getValues();
    masterData.comments = comments.comments;
    var fdata = { ...masterData, ...globalValue };
    await instance
      .post("PaperLayout/GetPaperLayoutMasterApprovalByID", fdata)
      .then((res) => toast.success("Approved"))
      .catch((error) => console.log(error));
    backToList();
  };

  const handleShow = (e) => {
    setModalData([]);
    wsnData[e].processlist.forEach((element) => {
      if (element.active == 1) {
        element.tableData = { checked: true };
      }
    });
    setModalData(wsnData[e]);
    setShow(true);
  };

  const column = [
    { title: "Id", field: "id", hidden: true },
    {
      title: "Select",
      field: "active",
      hidden: true,
    },
    {
      title: "Process Index",
      field: "process_index",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Part Name",
      field: "partname",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Operation",
      field: "operation",
      cellStyle: {
        width: 250,
        minWidth: 250,
      },
      headerStyle: {
        width: 250,
        minWidth: 250,
      },
    },
    {
      title: "Process MC",
      field: "machinename",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 10,
      },
    },
    {
      title: "Need Machine",
      field: "needMachine",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 10,
      },
    },
    {
      title: "F-SMV",
      field: "smv",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Assigned SMV",
      field: "takenSMV",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Furniture Name",
      field: "furnitureName",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Critical Process",
      field: "criticalProcess",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Presser Foot",
      field: "footPresser",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Technical Attachment",
      field: "technicalAttachment",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Measurementt",
      field: "measurement",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Needle Number",
      field: "needleNumber",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
  ];

  return (
    <div>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              <button
                className="btn btn-link"
                data-toggle="collapse"
                data-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  fontFamily: "Roboto",
                  color: "rgb(60, 141, 188)",
                }}
              >
                {masterData != null
                  ? `${masterData.buyerName} >> ${masterData.styleName} >> 
                                    ${masterData.itemName} >> 
                                    ${masterData.sizeName}
                                    (${masterData.totalWorkstation})`
                  : null}
                {/* ${masterData.amendment} >>  */}
              </button>
            </h5>
          </div>

          <div
            id="collapseOne"
            className="collapse show"
            aria-labelledby="headingOne"
            data-parent="#accordion"
          >
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            value={{
                              value: masterData.buyerName,
                              label: masterData.buyerName,
                            }}
                            isDisabled={true}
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
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Season:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            value={{
                              value: masterData.seasonName,
                              label: masterData.seasonName,
                            }}
                            isDisabled={true}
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
                    <div className="col-lg-5 text-right">
                      <label className="control-label ">Style:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            value={{
                              value: masterData.styleName,
                              label: masterData.styleName,
                            }}
                            isDisabled={true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">GMT.Type:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="itemId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            value={{
                              label: masterData.itemName,
                              value: masterData.itemName,
                            }}
                            isDisabled={true}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Operation:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="itemId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            value={{
                              label: masterData.operationName,
                              value: masterData.operationName,
                            }}
                            isDisabled={true}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Size Name:</label>
                    </div>
                    <div className="col-lg-5">
                      <Controller
                        control={control}
                        name="sizeName"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            value={{
                              label: masterData.sizeName,
                              value: masterData.sizeName,
                            }}
                            isDisabled={true}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">
                        Total Workstations:
                      </label>
                    </div>
                    <div className="col-lg-5">
                      <h4>{masterData.totalWorkstation}</h4>
                    </div>
                  </div>
                </div>
                <div className=" form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Remarks:</label>
                    </div>
                    <div className="col-lg-7">
                      <textarea
                        className="form-control"
                        ref={register}
                        name="comments"
                        rows="2"
                        placeholder="Enter Approval Remarks"
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1em" }}>
                    <button
                      type="submit"
                      className="btn btn-success"
                      onClick={onSubmit}
                      data-placement="top"
                      title="Approve"
                      data-toggle="collapse"
                      data-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      <i className="fas fa-check"></i>
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={backToList}
                      className="btn btn-info"
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {wsnData != null ? (
        <div className="row ml-0 mr-1">
          <div className="col-lg-12">
            <div className="row" style={{ backgroundColor: "#9CC3D5FF" }}>
              <div className="col-lg-12">
                <h1
                  className="text-center pt-3 pb-3  text-uppercase"
                  style={{
                    color: "#9CC3D5FF",
                    backgroundColor: "#0063B2FF",
                    marginRight: "15px",
                  }}
                >
                  Start
                </h1>
              </div>
              {wsnData.map((a, idx) => {
                return a.slno % 2 !== 0 ? (
                  <React.Fragment key={a.slno}>
                    <div className="form-group col-5 ml-4" key={a.slno}>
                      <div
                        className="row pt-3"
                        style={{ border: "2px solid #c71635" }}
                      >
                        <div className="col-3">
                          {a.slno === "1" || a.slno === 1 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              Feeding From
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#F2EDD7FF",
                              color: "#755139FF",
                              fontSize: "12px",
                            }}
                          >
                            <div className="card-body">
                              {/* {" "}
                              <label
                                className="control-label"
                                style={{
                                  fontSize: "13px",
                                  fontFamily: "cursive",
                                  fontWeight: "bold",
                                  color: "#rgb(71 60 239 / 81%)",
                                }}
                              >
                                Feeding From
                              </label>
                              <br /> */}
                              <label
                                className="control-label"
                                style={{ cursor: "pointer" }}
                              ></label>
                              {a.feeding === "WSN-0" ? (
                                <u
                                  style={{
                                    cursor: "pointer",
                                    fontSize: "10px",
                                    fontFamily: "cursive",
                                    fontWeight: "bold",
                                    color: "#ea0aea",
                                  }}
                                  // onClick={() =>
                                  //     handleShowFeeding(a.feeding, idx, a.isapproved)
                                  // }
                                >
                                  Input
                                </u>
                              ) : (
                                <u
                                  // onClick={() =>
                                  //     handleShowFeeding(a.feeding, idx, a.isapproved)
                                  // }
                                  style={{
                                    cursor: "pointer",
                                    fontSize: "10px",
                                    fontFamily: "cursive",
                                    fontWeight: "bold",
                                    color: "#ea0aea",
                                  }}
                                >
                                  {" "}
                                  {a.feeding}
                                </u>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="col-3" style={{ right: "5px" }}>
                          {a.slno === "1" || a.slno === 1 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              WSN
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#F2EDD7FF",
                              color: "#755139FF",
                              fontSize: "12px",
                            }}
                          >
                            <div className="card-body">
                              <h4 className="text-center pt-2">
                                {a.workstationpostionno
                                  ? "WSN-" + a.workstationpostionno
                                  : "WSN-" + a.slno}
                              </h4>
                            </div>
                          </div>
                        </div>

                        <div className="col-3" onClick={() => handleShow(idx)}>
                          <div
                            // className="card"
                            // style={{ backgroundColor: "#755139FF" }}
                            style={{ right: "63px" }}
                          >
                            {a.slno === "1" || a.slno === 1 ? (
                              <label
                                className="control-label"
                                style={{
                                  fontSize: "13px",
                                  fontFamily: "cursive",
                                  fontWeight: "bold",
                                  color: "#rgb(71 60 239 / 81%)",
                                }}
                              >
                                Process
                              </label>
                            ) : null}
                            <div
                              className="card"
                              style={{
                                backgroundColor: "#755139FF",
                                height: "63px",
                              }}
                            >
                              <div className="card-body">
                                <h5 className="text-light context-menu">
                                  {a.partname === null || a.partname === "" ? (
                                    <u style={{ cursor: "pointer" }}>
                                      Not Selected
                                    </u>
                                  ) : (
                                    <u style={{ cursor: "pointer" }}>
                                      {a.partname}
                                    </u>
                                  )}
                                </h5>
                                <h5 className="text-light context-menu">
                                  {a.totalsmv ? (
                                    <p style={{ cursor: "pointer" }}>
                                      Total SMV :{a.totalsmv}
                                    </p>
                                  ) : (
                                    <p style={{ cursor: "pointer" }}></p>
                                  )}
                                </h5>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* --------------- modification  ------- */}

                        <div className="col-3">
                          {a.slno === "1" || a.slno === 1 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              Merge WSN
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#F2EDD7FF",
                              color: "#755139FF",
                              fontSize: "12px",
                            }}
                          >
                            <div className="card-body">
                              <h4 className="text-center pt-2">
                                {a.mergewsn ? "WSN-" + a.mergewsn : ""}
                              </h4>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-1 ml-3"
                      style={{
                        color: "#0063B2FF",
                        backgroundColor: "#0063B2FF",
                      }}
                    ></div>
                  </React.Fragment>
                ) : (
                  <div className="form-group col-5 ml-5" key={a.slno}>
                    <div
                      className="row pt-3"
                      style={{ border: "2px solid #c71635" }}
                    >
                      <div className="col-3">
                        {a.slno === "2" || a.slno === 2 ? (
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              fontFamily: "cursive",
                              fontWeight: "bold",
                              color: "#rgb(71 60 239 / 81%)",
                            }}
                          >
                            Feeding From
                          </label>
                        ) : null}
                        <div
                          className="card"
                          style={{
                            backgroundColor: "#F2EDD7FF",
                            color: "#755139FF",
                            fontSize: "12px",
                          }}
                        >
                          <div className="card-body">
                            {/* {" "}
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              Feeding From
                            </label>
                            <br /> */}
                            <label
                              className="control-label"
                              style={{ cursor: "pointer" }}
                            ></label>
                            {a.feeding === "WSN-0" ? (
                              <u
                                style={{
                                  cursor: "pointer",
                                  fontSize: "10px",
                                  fontFamily: "cursive",
                                  fontWeight: "bold",
                                  color: "#ea0aea",
                                }}
                                // onClick={() =>
                                //     handleShowFeeding(a.feeding, idx)
                                // }
                              >
                                Input
                              </u>
                            ) : (
                              <u
                                // onClick={() =>
                                //     handleShowFeeding(a.feeding, idx)
                                // }
                                style={{
                                  cursor: "pointer",
                                  fontSize: "10px",
                                  fontFamily: "cursive",
                                  fontWeight: "bold",
                                  color: "#ea0aea",
                                }}
                              >
                                {" "}
                                {a.feeding}
                              </u>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="col-3" style={{ right: "5px" }}>
                        {a.slno === "2" || a.slno === 2 ? (
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              fontFamily: "cursive",
                              fontWeight: "bold",
                              color: "#rgb(71 60 239 / 81%)",
                            }}
                          >
                            WSN
                          </label>
                        ) : null}
                        <div
                          className="card"
                          style={{
                            backgroundColor: "#F2EDD7FF",
                            color: "#755139FF",
                            fontSize: "12px",
                          }}
                        >
                          <div className="card-body">
                            <h4 className="text-center pt-2">
                              {a.workstationpostionno
                                ? "WSN-" + a.workstationpostionno
                                : "WSN-" + a.slno}
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="col-3" onClick={() => handleShow(idx)}>
                        <div
                          // className="card"
                          // style={{ backgroundColor: "#755139FF" }}
                          style={{ right: "63px" }}
                        >
                          {a.slno === "2" || a.slno === 2 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              Process
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#755139FF",
                              height: "63px",
                            }}
                          >
                            <div className="card-body">
                              <h5 className="text-light context-menu">
                                {a.partname === null ? (
                                  <u style={{ cursor: "pointer" }}>
                                    Not Selected
                                  </u>
                                ) : (
                                  <u style={{ cursor: "pointer" }}>
                                    {a.partname}
                                  </u>
                                )}
                              </h5>
                              <h5 className="text-light context-menu">
                                {a.totalsmv ? (
                                  <p style={{ cursor: "pointer" }}>
                                    Total SMV :{a.totalsmv}
                                  </p>
                                ) : (
                                  <p style={{ cursor: "pointer" }}></p>
                                )}
                              </h5>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* ---------------- Modification ----------- */}

                      <div className="col-3">
                        {a.slno === "2" || a.slno === 2 ? (
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              fontFamily: "cursive",
                              fontWeight: "bold",
                              color: "#rgb(71 60 239 / 81%)",
                            }}
                          >
                            Merge WSN
                          </label>
                        ) : null}

                        <div
                          className="card"
                          style={{
                            backgroundColor: "#F2EDD7FF",
                            color: "#755139FF",
                            fontSize: "12px",
                          }}
                        >
                          <div className="card-body">
                            <h4 className="text-center pt-2">
                              {a.mergewsn ? "WSN-" + a.mergewsn : ""}
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="col-lg-12">
                <h1
                  className="text-center p-3 pr-5 text-uppercase"
                  style={{
                    color: "#9CC3D5FF",
                    backgroundColor: "#0063B2FF",
                    marginRight: "15px",
                  }}
                >
                  End
                </h1>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div></div>
      )}
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Work Station No : WSN-
            {ModalData.workstationpostionno}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <MaterialTable
              title="Process List"
              columns={column}
              data={ModalData.processlist}
              icons={tableIcons}
              options={{
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#066791",
                  color: "#fff",
                  //fontSize: "10px", shahir
                  fontSize: "12px",
                },
                maxBodyHeight: "300px",

                selection: true,
              }}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          {/* {processApproved === true ? (
                        <p style={{ color: "red" }}>Already Approved this data. For change contact with responsible person.</p>) : null}
                    {processApproved === false ? (
                        <Button variant="primary" onClick={handleSaveLineData}>
                            Save
                        </Button>
                    ) : null} */}

          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default PaperLayoutApprovalView;
