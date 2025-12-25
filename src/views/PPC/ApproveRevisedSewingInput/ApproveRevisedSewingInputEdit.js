import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import { data } from "jquery";
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";
import $ from "jquery";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleGrnIssueEdit() {
  const { Id } = useParams();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);

  const theme = useTheme();
  // first part
  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [selectedR3Code, setSelectedR3Code] = useState({
    label: "",
    value: 0,
  });

  // const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  const [materialStatusData, setMaterialStatusData] = useState([
    { label: "Actual", value: 1 },
    { label: "Available", value: 2 },
    { label: "Other Buyer", value: 3 },
    { label: "New", value: 4 },
  ]);
  const [reviseComments, setReviseComments] = useState("");

  const [selectedMaterialStatus, setSelectedMaterialStatus] = useState({
    label: "",
    value: 0,
  });

  //**************************** Fabric Requisition
  const [fabricData, setFabricData] = useState([]);
  const [data, setData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image
  const [remarks, setRemarks] = useState(null);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    return instance
      .post(
        `sewing_line/get_swing_revise_entry_list_to_approve/${encodeURIComponent(
          Id
        )}`
      )

      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setData(result);
          setReviseComments(result[0].Comments);
        } else {
          toast.error("No Data Found");
        }
      });
  };

  const handleApprove = () => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>
            <div className="row form-group">
              <label className="col-md-auto text-dark">Remarks: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="commentstest"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="commentstest"
                  value={remarks}
                  onChange={(e) => {
                    setRemarks(e.target.value);
                  }}
                />
              </div>
            </div>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                console.log(remarks);
                let remarksValue = $("#commentstest").val();

                instance
                  .post(
                    `sewing_line/approve_sewing_revise_request/${encodeURIComponent(
                      Id.toString()
                    )}/${encodeURIComponent(
                      globalValue.userid
                    )}/${encodeURIComponent(
                      remarksValue ? remarksValue : "0"
                    )}/${encodeURIComponent("Approve")}`
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Approved");
                      backToList();
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Approve !
            </button>
          </div>
        );
      },
    });
  };

  const handleReject = () => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Reject this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    `sewing_line/approve_sewing_revise_request/${encodeURIComponent(
                      Id.toString()
                    )}/${encodeURIComponent(
                      globalValue.userid
                    )}/${encodeURIComponent("0")}/${encodeURIComponent(
                      "Reject"
                    )}`
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("Rejected");
                      backToList();
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Reject !
            </button>
          </div>
        );
      },
    });
  };

  // ********************Accessorise
  var columns = [
    {
      width: "2%",
      title: "SL",
      field: "sl",

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      width: "4%",
      title: "LINE NAME",
      field: "lineName",
    },
    {
      width: "8%",
      title: "Buyer",
      field: "buyer",
    },
    {
      width: "8%",
      title: "Season",
      field: "season",
    },
    {
      width: "8%",
      title: "Style",
      field: "style",
    },

    {
      width: "10%",
      title: "PO NO",
      field: "po",
    },
    {
      width: "8%",
      title: "COLOR",
      field: "color",
    },
    { width: "8%", title: "SIZE", field: "sizeName" },

    {
      width: "5%",
      title: "ISSUE QTY",
      field: "issueQty",
    },
    {
      width: "5%",
      title: "Revised Qty",
      field: "reviseQty",
      render: (props, olddata) => {
        return (
          <div
            style={{
              backgroundColor: "red",
              color: "white",
              fontWeight: "bold",
            }}
          >
            {" "}
            {props.reviseQty}
          </div>
        );
      },
    },
    { width: "5%", title: "Buy Date", field: "buyDate" },
    { width: "5%", title: "Ship Date", field: "shipDate" },
    { width: "5%", title: "Proto No", field: "protoNo" },
    { width: "5%", title: "Set Code", field: "setCode" },
    { width: "5%", title: "Item Number", field: "itemNumber" },
    { width: "5%", title: "Destination Place", field: "destinationPlace" },
    { width: "5%", title: "Delivery Place", field: "deliveryPlace" },
  ];

  const backToList = () => {
    history.goBack();
    reset();
  };

  const resetForm = (e) => {
    setSelectedRequisition({ value: 0, label: "" });

    setMaterialDate(null);
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  /********************Image Upload***********************/

  return (
    <>
      <ToastLoad />
      <div className="card">
        {data.length > 0 ? (
          <div
            className="form-group col-md-12"
            style={{ borderTop: "5px solid black", paddingTop: "10px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Revise Reason:</label>
                  </div>
                  <div className="col-lg-7">
                    <textarea
                      id="revisecomments"
                      name="revisecomments"
                      rows="3"
                      style={{ width: "100%" }}
                      value={reviseComments}
                      onChange={(e) => {
                        setReviseComments(e.target.value);
                      }}
                      readOnly
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title=""
                    columns={columns}
                    data={data}
                    icons={tableIcons}
                    style={{
                      // whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: false,
                      showTitle: false,
                      toolbar: true,
                      search: true,
                      paging: false,
                      tableLayout: "fixed",
                      headerStyle: {
                        padding: "0px",
                        position: "static",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        // <--- ADD THIS AND IT WILL WORK
                        height: 10,
                        width: 10,
                        fontSize: "12px",
                        overflow: "hidden",
                        textAlign: "center",
                        position: "sticky",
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
                      // maxBodyHeight: "900px",
                      maxBodyHeight: "450px",
                      minBodyHeight: "300px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>

              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        hidden={data[0].isApproved != 0 ? true : false}
                        className="btn btn-danger"
                        onClick={(e) => {
                          // setSubmitBtnEnDis(true);
                          handleReject();
                        }}
                        // disabled={data[0].isApproved != 0? true:false}
                      >
                        reject
                      </button>
                      <button
                        hidden={data[0].isApproved != 0 ? true : false}
                        className="btn btn-primary"
                        onClick={(e) => {
                          // setSubmitBtnEnDis(true);
                          handleApprove();
                        }}
                        // disabled={data[0].isApproved != 0? true:false}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Approve
                      </button>
                      <button
                        type="button"
                        className="btn btn-info"
                        onClick={backToList}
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
        ) : (
          ""
        )}
      </div>
    </>
  );
}
export default SampleGrnIssueEdit;
