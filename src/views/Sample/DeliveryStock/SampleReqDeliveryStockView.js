import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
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
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import { Button, Modal } from "react-bootstrap";
// require("./Customstyles.css");

function SampleReqDeliveryStockView() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const linkRef = useRef();
  const inputRef = useRef(null);

  const { Id } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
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

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [scanQrCode, setScanQrCode] = useState("");
  const [tableRowIndex, setTableRowIndex] = useState({
    id: "",
    model: "",
    colorid: "",
    sizeid: "",
    DeliveryQty: "",
    tableid: "",
  });

  const [data, setData] = useState([]);
  const [qrCodeData, setQrCodeData] = useState([]);
  const [allCodeData, setAllCodeData] = useState([]);
  const [detailsId, setDetailsId] = useState(0);
  const [masterId, setMasterId] = useState(0);
  const [reqQty, setreqQty] = useState(0);
  const [handleShowFeedbackSlNo, sethandleShowFeedbackSlNo] = useState(false);
  const handleCloseFeedbackSlNo = () => setShowFeedbackSlNo(false);
  const [rfIdCode, setRfIdCode] = useState("");
  const [showFeedbackSlNo, setShowFeedbackSlNo] = useState(false);
  const [styleTypeDetailData, setStyleTypeDetailData] = useState([]);
  const [qrCodeTempData, setQrCodeTempData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadDataList();
  }, [page]);

  const handleRowAdd = () => {
    debugger;
    var tableRowData = {},
      vRfIdValidationStatus;
    var numericRegex = /^[0-9]+$/;

    var v_rfIdCode = rfIdCode ? rfIdCode : "0";

    if (scanQrCode) {
      instance
        .post(
          `processstock/stock_sticker_check/${encodeURIComponent(
            Id
          )}/${encodeURIComponent(scanQrCode)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          debugger;
          if (result) {
            debugger;

            const checkExists = qrCodeData.some(
              (el) => el.scancode === scanQrCode
            );
            if (!checkExists) {
              setScanQrCode("");
              var ldata = {
                scancode: scanQrCode,
                rfidcode: "",
                openingdeliverymasterid: masterId,
                openingdeliverydetailsid: detailsId,
              };
              //   qrCodeData.push(ldata);
              setQrCodeData((qrCodeData) => [...qrCodeData, ldata]);
              setAllCodeData((allCodeData) => [...allCodeData, ldata]);
              const objIndex = data.findIndex((el) => el.id == detailsId);

              data[objIndex].qrCodeData.push(ldata);
              // setData((data)=>[...data]);
            } else {
              toast.error("Allready exists");
            }

            // if (
            //  result.length >0
            // ) {
            //   let vStatus = 0;

            //   qrCodeData.map((e) => {
            //     if (
            //       e.scanQrCode == scanQrCode
            //     ) {
            //       vStatus = 1;
            //     }
            //   });

            //   if (parseInt(vStatus) == 0) {
            //     styleTypeDetailData[0].sizeDetailsData.map((e) => {
            //       if (e.qrCodeData !== "[]") {
            //         e.qrCodeData.map((e) => {
            //           if (
            //             e.scanQrCode == scanQrCode
            //           ) {
            //             vStatus = 1;
            //           }
            //         });
            //       }
            //     });
            //   }

            //   if (parseInt(vStatus) == 0) {
            //     tableRowData.scanQrCode = scanQrCode;
            //     tableRowData.rfIdCode = rfIdCode;
            //     tableRowData.RfId = parseInt(result[0].RfId);
            //     qrCodeTempData.push(tableRowData);
            //     setQrCodeData([...qrCodeData, ...qrCodeTempData]);
            //     setScanQrCode("");
            //     setRfIdCode("");
            //     setQrCodeTempData([]);
            //   } else {
            //     toast.dark("Data already added");
            //   }
            // } else {
            //   toast.error("QR Code already delivered");

            // }
          } else {
            toast.error("QR Code not found");
          }
        });
    } else {
      toast.error(`Please select all required field`);
    }
  };

  const saveQrCodeInside = () => {
    if (qrCodeData.length < 1) {
      toast.error(`Data not found!!!`);
    } else if (reqQty !== qrCodeData.length) {
      toast.error(`Need total : ${reqQty} QR code !`);
    } else {
      setQrCodeData([]);
      sethandleShowFeedbackSlNo(false);
      setScanQrCode("");
    }

    // if (qrCodeData.length < 1) {
    //   // styleTypeDetailData[0].sizeDetailsData[tableRowIndex.tableid].qrCodeData =
    //   //   qrCodeData;
    //   // styleTypeDetailData[0].sizeDetailsData[
    //   //   tableRowIndex.tableid
    //   // ].TotalQRScanCode = qrCodeData.length;
    //   setQrCodeData([]);

    //   sethandleShowFeedbackSlNo(false);

    //   setScanQrCode("");
    //   //  setStyleTypeDetailData((styleTypeDetailData) => [...styleTypeDetailData]);
    // } else {
    //   toast.error(`Data not found!!!`);
    // }
  };

  const postAllData = async () => {
    var masterData = {};
    masterData.isCheck = 1;
    masterData.scanData = allCodeData;
    masterData.userid = globalValue.userid;
    masterData.adloginid = globalValue.adloginid;
    const master = { ...masterData, ...globalValue };
    var qtySum = data.reduce((sum, item) => sum + item.Qty, 0);

    if (allCodeData.length == 0) {
      toast.error(`Details data not found`);
    } else if (allCodeData.length !== qtySum) {
      toast.error(`Need total : ${qtySum} QR code Details !`);
    } else {
      await instance
        .post("processstock/Smp_Stock_Balance_Scan_Ins", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              backToList();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    }
    setIsSubmitDisabled(false);
  };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-delivery-req-view/" + row.id,
    });
  };

  const loadDataList = () => {
    instance
      .post(`processstock/stock_process_delivery/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result.length > 0) {
          setData(result);
        } else {
          toast.error("No Data Found");
        }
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

  var columns2 = [
    {
      title: "SL",
      field: "sl",
      width: "70px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "ID",
      field: "id",
      hidden: true,
    },
    // {
    //   title: "Delivery Id",
    //   field: "DeliveryDetailId",
    //   render: (props) => {
    //     return (
    //       <input
    //         type="text"
    //         style={inputStyle}
    //         defaultValue={
    //           props.DeliveryDetailId
    //             ? props.DeliveryDetailId
    //             : props.DeliveryDetailId
    //         }
    //         onChange={(e) => props.onChange(e.target.value)}
    //       />
    //     );
    //   },
    //   hidden: true,
    // },

    {
      title: "Qr Code",
      field: "scancode",
      width: "150px",

      // render: (props) => {
      //   return (
      //     <input
      //       type="text"
      //       style={inputStyle}
      //       name="scanQrCode"
      //       defaultValue={props.scanQrCode}
      //       onChange={(e) => {
      //         props.scanQrCode = e.target.value;
      //       }}
      //       readOnly
      //     />
      //   );
      // },
    },
    {
      title: "RFID",
      field: "rfidcode",
      width: "150px",

      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            name="rfidcode"
            defaultValue={props.rfidcode}
            onChange={(e) => {
              props.rfidcode = e.target.value;
            }}
          />
        );
      },
    },
  ];

  var sizeColumns = [
    {
      title: "Company",
      field: "Company",
      // width: 150,
    },
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Brand",
      field: "BrandName",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Model",
      field: "Model",
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Item",
      field: "Item",
    },
    {
      title: "Req Qty",
      field: "Qty",
    },
    {
      title: "Add QR Code",
      width: "150px",
      screenLeft: true,
      render: (rowData) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {rowData.DeliveryStatus ? (
              <p></p>
            ) : (
              <button
                style={{ borderRadius: "4px" }}
                className="btn btn-success btn-sm"
                onClick={() => {
                  debugger;
                  setScanQrCode("");
                  setDetailsId(rowData.id);
                  setMasterId(rowData.masterid);
                  setQrCodeData(rowData.qrCodeData);
                  setreqQty(rowData.Qty);
                  sethandleShowFeedbackSlNo(true);
                }}
                type="button"
              >
                <i
                  className="fa fa-plus"
                  style={{ color: "yellow", fontSize: "15px" }}
                >
                  {" "}
                </i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  return (
    <>
      <div>
        <ToastLoad />

        <div className="form-group col-md-12">
          {data.length > 0 ? (
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={sizeColumns}
                    data={data}
                    options={{
                      filtering: false,
                      selection: false,
                      search: false,
                      toolbar: false,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "center",
                        textTransform: "uppercase",
                        paddingTop: "6px",
                        paddingBottom: "6px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 15,
                        textAlign: "center",
                        // paddingLeft:"5px",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 15,
                        padding: 2,
                      },

                      width: "600px",
                      maxBodyHeight: "480px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
          ) : (
            ""
          )}
        </div>

        <React.Fragment>
          <Modal
            show={handleShowFeedbackSlNo}
            onHide={handleCloseFeedbackSlNo}
            backdrop="static"
            keyboard={false}
            size="lg"
            centered
          >
            <Modal.Header
              style={{ backgroundColor: "rgb(5 140 17)" }}
              onClick={(e) => {
                sethandleShowFeedbackSlNo(false);
                setScanQrCode("");
                setQrCodeData([]);
                setRfIdCode("");
              }}
              closeButton
            >
              <Modal.Title>
                <h1
                  style={{ color: "white", fontWeight: "bold" }}
                  className="text-center p-0"
                >
                  ADD DELIVERY QR CODE
                </h1>
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label
                        className="col-md-3 control-label required"
                        style={{ color: "blue", fontSize: "13px" }}
                      >
                        QR Code:
                      </label>
                      <div className="col-md-5">
                        <input
                          ref={inputRef}
                          readOnly={
                            parseInt(tableRowIndex.DeliveryQty) ===
                            qrCodeData.length
                              ? true
                              : false
                          }
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="scanQrCodeId"
                          id="scanQrCodeId"
                          value={scanQrCode ? scanQrCode : ""}
                          onChange={(e) => {
                            setScanQrCode(e.target.value.trim());
                          }}
                        />
                      </div>
                      <div className="col-md-3 d-md-flex justify-content-md-end">
                        <button
                          id="btnAddNew"
                          className="btn bg-primary text-white"
                          style={{
                            padding: "7px",
                            borderRadius: "4px",
                          }}
                          // isDisabled={
                          //   parseInt(tableRowIndex.DeliveryQty) ==
                          //   qrCodeData.length
                          //     ? true
                          //     : false
                          // }
                          type="button"
                          onClick={handleRowAdd}
                        >
                          <i className="fa fa-plus-circle"></i>Add To List
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    columns={columns2}
                    title="Packing Details"
                    icons={tableIcons}
                    data={qrCodeData}
                    style={{
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
                      exportButton: false,
                      exportAllData: true,
                      paging: false,
                      search: false,
                      toolbar: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        fontSize: "11px",
                        textTransform: "uppercase",
                      },
                      rowStyle: {
                        transition: "all 300000ms ease 0s",
                        backgroundColor: "white",
                        color: "black",
                        opacity: "6.2 !important",
                      },
                      maxBodyHeight: 400,
                      actionsColumnIndex: -1,
                      addRowPosition: "last",
                    }}
                  />
                </Grid>
              </Grid>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="primary"
                onClick={saveQrCodeInside}
                style={{ borderRadius: "4px" }}
              >
                Save
              </Button>

              <Button
                variant="danger"
                onClick={(e) => {
                  setScanQrCode("");
                  setQrCodeData([]);
                  sethandleShowFeedbackSlNo(false);
                  setRfIdCode("");
                }}
                style={{ borderRadius: "4px" }}
              >
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </React.Fragment>

        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="form-group col-md-4 justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      setIsSubmitDisabled(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisabled}
                    style={{ borderRadius: "4px" }}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={backToList}
                    className="btn btn-info pull-right"
                    style={{ borderRadius: "4px" }}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    {" "}
                    <i className="fa fa-arrow-left"> </i> Back To List{" "}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default SampleReqDeliveryStockView;
