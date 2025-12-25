import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";

import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import { Button, Modal } from "react-bootstrap";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import $ from "jquery";
import("../SewingStockTransfer/SewingStockTransferList.css");

function SewingIssueTransferList() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [transferIssueId, setTransferIssueId] = useState();

  const [masterId, setMasterId] = useState(null);

  const [totalIssue, setTotalIssue] = useState(false);
  const [challanNo, setChallanNo] = useState(null);
  const [inputtime, setInputtime] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [isTransferDisabled, setIsTransferDisabled] = useState(true);
  const [availableQty, setAvailableQty] = useState(0);
  const [mainQty, setMainQty] = useState(0);

  const globalValue = useContext(GlobalValue);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [modalBuyerOption, setModalBuyerOption] = useState();
  const [selectedModalBuyer, setSelectedModalBuyer] = useState({
    label: "",
    value: "",
  });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [modalSeason, setModalSeason] = useState(null);
  const [selectedModalSeason, setSelectedModalSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [modalStyleOption, setModalStyleOption] = useState(null);
  const [selectedModalStyle, setSelectedModalStyle] = useState({
    label: "",
    value: "",
  });

  const [totalDisplay, setTotalDisplay] = useState(false);

  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [modalOperationValue, setModalOperationValue] = useState(null);
  const [selectedModalOperation, setSelectedModalOperation] = useState({
    label: "",
    value: "",
  });
  const [showModalProp, setShowModalProp] = useState(false);

  const [data, setData] = useState([]);
  const [modalData, setModalData] = useState([]);

  const [currentDate, setCurrentDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);

  const [jobs, setJobs] = useState([]);
  const [selectedJobs, setSelectedJobs] = useState({
    label: "",
    value: "",
  });

  const [toJobs, setToJobs] = useState([]);
  const [selectedToJobs, setSelectedToJobs] = useState({
    label: "",
    value: "",
  });
  const [checkData, setCheckData] = useState({});

  // const handleChangeOperation = (val) => {
  //   var date = fromdate;
  //   var buyer = selectedBuyer.value;
  //   var season = selectedSeason.value;
  //   var style = selectedStyle.label;

  //   return instance
  //     .post(
  //       `ppc_linewise_output/get_po_planned/${date}/${buyer}/${season}/${style}/${val}`
  //     )
  //     .then((res) => {
  //     });
  // };

  const loadIssueList = () => {
    debugger;

    if (checkMasterData()) {
      // var date = fromdate;
      // var buyer = selectedBuyer.value;
      // var season = selectedSeason.value;
      // var style = selectedStyle.label;
      // var operation = selectedOperation.label;
      var jobId = selectedJobs.value;

      return instance
        .post(
          // `sewing_line/get_stock_list_by_jobid_for_transfer/${buyer}/${season}/${style}/${operation}/${jobId}` ///${po}/${color}/${line}
          `sewing_line/get_issue_list_by_jobid_for_transfer/${
            encodeURIComponent(jobId)}` ///${po}/${color}/${line}
        )
        .then((res) => {
          if (res.data.res) {
            debugger;
            var result = JSON.parse(res.data.res);
            //

            // var result2 = result.reduce((x, y) => {
            //   (x[y.OrderQty] = x[y.OrderQty] || []).push(y);
            //   return x;
            // }, {});

            // console.log(result2);
            // // console.log(
            // //   groupBy(
            // //     result,
            // //     [
            // //       "OrderQty",
            // //       "BuyDate",
            // //       "BuyerName",
            // //       "Color",
            // //       "DeliveryPlace",
            // //       "DestinationPlace",
            // //       "ItemNumber",
            // //       "ItemNumber",
            // //       "KilledQty",
            // //       "MissingQty",
            // //       "PCD",
            // //       "PlannedQty",
            // //       "PoNo",
            // //       "ProtoNo",
            // //       "SeasonName",
            // //       "SetCode",
            // //       "ShipDate",
            // //       "Size",
            // //       "Style",
            // //     ],
            // //     "IssueQty"
            // //   )
            // // );
            // // console.log(groupBy(data, ["Phase", "Step"], "Value"));

            //
            debugger;
            setData(result);
            setTotalDisplay(true);
          } else {
            toast.error("No Data Found ...!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };
  const loadModalStockList = () => {
    debugger;

    if (checkModalMasterData()) {
      // var date = fromdate;
      // var buyer = selectedBuyer.value;
      // var season = selectedSeason.value;
      // var style = selectedStyle.label;
      // var operation = selectedOperation.label;
      var jobId = selectedToJobs.value;

      return instance
        .post(
          // `sewing_line/get_stock_list_by_jobid_for_transfer/${buyer}/${season}/${style}/${operation}/${jobId}` ///${po}/${color}/${line}
          `sewing_line/get_issue_list_by_jobid_for_transfer/${
            encodeURIComponent(jobId)}` ///${po}/${color}/${line}
        )
        .then((res) => {
          if (res.data.res) {
            var result = [];
            result = JSON.parse(res.data.res);
            debugger;
            result.map((dt) => {
              if (transferIssueId == dt.SewingDetailsId) {
                var index = result.indexOf(dt);
                result.splice(index, 1);
              }
            });
            setModalData(result);
            // debugger;
            // setData(result);

            // var totalissueqty = 0;
            // debugger;
            // result.map(function (e) {
            //   totalissueqty += parseInt(e.issueQty ? e.issueQty : 0);
            // });

            // setInputtime(result[0].inputtime);

            setTotalDisplay(true);
          } else {
            toast.error("No Data Found ...!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };
  const handleSelectChange = (row) => {
    debugger;
    // if (row.tableData.checked) {
    // data.map = (dt) => {
    //   dt.tableData.checked = false;
    //   // };
    // };

    // if (row.checked == true) {
    //   setIsSubmitDisabled(false);
    // } else {
    //   setIsSubmitDisabled(true);
    // }
  };
  const handleCloseProp = () => {
    setShowModalProp(false);
    modalResetForm();
  };

  const handleTranser = (rowData) => {
    setModalData([]);
    debugger;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    var styl = selectedStyle.value;
    var oprtn = selectedOperation.label;

    var checkData = {};
    var color = rowData.Color;
    var size = rowData.Size;
    var issueQty = rowData.IssueQty;

    setTransferIssueId(rowData.SewingDetailsId);

    setAvailableQty(issueQty);
    setMainQty(issueQty);

    checkData.sgn = sgn;
    checkData.styl = styl;
    checkData.oprtn = oprtn;
    checkData.color = color;
    checkData.size = size;
    checkData.qty = issueQty;
    setCheckData(checkData);

    loadModalBuyerOptions();
    handleChangeModalBuyer(byr);
    handleChangeModalSeason(byr, sgn);
    handleChangeModalStyle(byr, sgn, styl);
    handleChangeModalOperation(byr, sgn, styl, oprtn);

    setSelectedModalBuyer({
      label: selectedBuyer.label,
      value: byr,
    });
    setSelectedModalSeason({
      label: selectedSeason.label,
      value: sgn,
    });
    setSelectedModalStyle({
      label: selectedStyle.label,
      value: styl,
    });
    setSelectedModalOperation({
      label: oprtn,
      value: selectedOperation.value,
    });
  };

  useEffect(() => {
    // getDate();
    loadBuyerOptions();
  }, []);

  //   const getDate = () => {
  //     // '2021-11-28'
  //     let d = new Date();
  //     let month = String(d.getMonth() + 1);
  //     let day = String(d.getDate());
  //     const year = String(d.getFullYear());

  //     if (month.length < 2) month = "0" + month;
  //     if (day.length < 2) day = "0" + day;

  //     const today = `${year}-${month}-${day}`;
  //     setFromDate(today);
  //     //loadBuyerOptions(today);
  //     loadBuyerOptions();
  //     setCurrentDate(today);
  //   };

  // const loadBuyerOptions = (date) => {
  //   return instance
  //     .post(`ppc_linewise_output/get_buyer_planned_sweing/${date}`)
  //     .then((res) => setBuyerOption(res.data.res));
  // };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const loadModalBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setModalBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };
  const handleChangeModalBuyer = (value) => {
    setSelectedModalStyle({ label: "", value: "" });
    setModalStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setModalSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var buyer = selectedBuyer.value;
    var season = season;

    return instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };
  const handleChangeModalSeason = (byr, value) => {
    var buyer = selectedModalBuyer.value ? selectedModalBuyer.value : byr;
    var season = value;

    return instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setModalStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    //setSelectedOperation({ label: "", value: "" });
    //setOperationValue(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
  };
  const handleChangeModalStyle = (byr, sgn, value) => {
    // setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var buyerid = selectedModalBuyer.value ? selectedModalBuyer.value : byr;
    var seasonid = selectedModalSeason.value ? selectedModalSeason.value : sgn;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}`
      )
      .then((res) => setModalOperationValue(res.data.res));
  };

  const handleChangeOperation = (value) => {
    setSelectedJobs({ label: "", value: "" });
    setJobs(null);
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;

    instance
      .post(
        `Common/get_planned_jobs/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}/${
                encodeURIComponent(value)}`
      )
      .then((res) => setJobs(res.data.res));
  };
  const handleChangeModalOperation = (byr, sgn, styl, value) => {
    // setSelectedJobs({ label: "", value: "" });
    setJobs(null);
    var buyerid = selectedModalBuyer.value ? selectedModalBuyer.value : byr;
    var seasonid = selectedModalSeason.value ? selectedModalSeason.value : sgn;
    var styleid = selectedModalStyle.value ? selectedModalStyle.value : styl;

    instance
      .post(
        `Common/get_planned_jobs/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}/${
                encodeURIComponent(value)}`
      )
      .then((res) => setToJobs(res.data.res));
  };

  const checkMasterData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      selectedJobs.value &&
      selectedBuyer.label &&
      selectedSeason.label &&
      selectedStyle.label &&
      selectedOperation.label &&
      selectedJobs.value
    ) {
      return true;
    } else {
      return false;
    }
  };

  const checkModalMasterData = () => {
    debugger;
    if (
      selectedModalBuyer.value &&
      selectedModalSeason.value &&
      selectedModalStyle.value &&
      selectedModalOperation.value &&
      selectedToJobs.value &&
      selectedModalBuyer.label &&
      selectedModalSeason.label &&
      selectedModalStyle.label &&
      selectedModalOperation.label &&
      selectedToJobs.label
    ) {
      return true;
    } else {
      return false;
    }
  };

  const transferQuantity = (rowData) => {
    debugger;
    if (checkMasterData() && checkModalMasterData()) {
      if (rowData.TakeQty + rowData.Qty > rowData.PlannedQty) {
        toast.error("Total Quantity Overflows Plan Quantity...!");
      } else {
        if (rowData.TakeQty > 0) {
          if (
            checkData.color == rowData.Color &&
            checkData.size == rowData.Size &&
            checkData.styl == selectedModalStyle.value &&
            checkData.oprtn == selectedModalOperation.label
          ) {
            debugger;
            const postData = {};
            postData.id = 0;
            postData.detailId = rowData.SewingDetailsId;
            postData.transferIssueId = transferIssueId;
            // postData.color = rowData.Color;
            // postData.size = rowData.Size;
            // postData.style = selectedModalStyle.label;
            // postData.operation = selectedModalOperation.label;
            // postData.jobId = selectedToJobs.value ? selectedToJobs.value : 0;
            postData.addedQty = rowData.TakeQty;
            postData.active = 1;
            const post = { ...postData, ...globalValue };
            instance
              .post(
                "sewing_line/cut_transfer_issue_by_jobid",
                JSON.stringify(post)
              )
              .then((res) => {
                var result = res.data.res;
                if ((result = 1)) {
                  toast.success(`Successfully Saved`);
                  resetForm();
                  modalResetForm();
                  handleCloseProp();
                }
              });
          } else {
            toast.error("Style , Operation, Color and Size Doesn't Match...!");
          }
        } else {
          toast.error("Please Enter Quantity First...");
        }
      }
    } else {
      toast.error("Please Select All The Required Fields...!");
    }
  };

  // const postAllData = () => {
  //   // const masterData = {};
  //   // masterData.id = 0;
  //   // masterData.buyerid = selectedBuyer.value;
  //   // masterData.seasonid = selectedSeason.value;
  //   // masterData.style = selectedStyle.label;
  //   // masterData.operation = selectedOperation.label;
  //   // masterData.jobid = selectedToJobs.value;
  //   // masterData.po = "";
  //   // masterData.color = "";
  //   // masterData.active = 1;
  //   // const master = { ...masterData, ...globalValue };
  //   // console.log(data);
  //   // if (
  //   //   selectedToJobs.label == "" ||
  //   //   selectedToJobs == null ||
  //   //   selectedToJobs.label == undefined ||
  //   //   selectedToJobs.label == "undefined"
  //   // ) {
  //   //   instance
  //   //     .post(
  //   //       // "sewing_line/Ppc_Sewing_Input_Master_Insert",
  //   //       JSON.stringify(master)
  //   //     )
  //   //     .then((res) => {
  //   //       setMasterId(parseInt(res.data.res));
  //   //       toast.success(`Successfully Saved`);

  //   if (data.length > 0) {
  //     debugger;
  //     data.forEach((elem) => {
  //       // if (elem.tableData.checked) {
  //       instance
  //         .post(
  //           // "sewing_line/Ppc_Sewing_Input_Details_Insert",
  //           JSON.stringify({
  //             id: 0,
  //             // swingInputId: parseInt(res.data.res),
  //             lineid: parseInt(elem.lineId),
  //             poNo: elem.po,
  //             color: elem.color,
  //             size: elem.sizeName,
  //             issueqty: parseInt(elem.issueQty),
  //             pcd: elem.pcd,
  //             shipDate: elem.shipDate,
  //             buyDate: elem.buyDate,
  //             protoNo: elem.protoNo,
  //             setCode: elem.setCode,
  //             itemNumber: elem.itemNumber,
  //             jobsPoId: elem.jobsPoId,
  //             destinationPlace: elem.destinationPlace,
  //             deliveryPlace: elem.deliveryPlace,
  //             active: 1,
  //             userid: globalValue.userid,
  //             adloginid: globalValue.adloginid,
  //           })
  //         )
  //         .then((res) => {
  //           // setData((prevMovies) => []);
  //           resetForm();
  //         });
  //       // }
  //     });
  //   } else {
  //     toast.error(`Details data not found`);
  //   }
  //   //     });
  //   // } else {
  //   //   toast.error("Please enter a time");
  //   // }
  // };
  const handleRowTransfer = (rowData, resolve) => {
    debugger;
  };
  const handleDelete = (row) => {
    debugger;
    var finaldata = {};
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
                debugger;
                instance
                  .post
                  // `MasterLineInfo/line_paper_layout_delete/${finaldata.id}/${finaldata.userid}`
                  ()
                  .then((res) => {
                    var result = JSON.parse(res.data.res);
                    toast.success(`SuccessFully Deleted`);
                    // getList();
                    // getGridList();
                  });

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

  var columns = [
    {
      title: "SL",
      field: "sl",
      filtering: false,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "ACTION",
      filtering: false,
      // field: "Transfer",

      render: (props, olddata, row) => {
        // debugger;
        return (
          <button
            className="btn btn-primary rounded-0"
            // style={{ fontSize: '0.75rem' }}
            // style={{ width: "150px", textAlign: "left" }}
            onClick={() => (handleTranser(props), setShowModalProp(true))}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Transfer"
            // disabled={isTransferDisabled}
          >
            Transfer
            {/* <i className="fa fa-trash"></i> */}
          </button>
        );
      },
    },
    // {
    //   title: "ID",
    //   field: "Id",
    //   hide: true,
    // },
    // {
    //   title: "SEWING DETAILS ID",
    //   field: "SewingDetailsId",
    // },
    // {
    //   title: "SEWING INPUT ID",
    //   field: "SwingInputId",
    //   hide: true,
    // },
    // {
    //   title: "JOBID",
    //   field: "jobid",
    // },
    // {
    //   title: "BUYER NAME",
    //   field: "BuyerName",
    // },
    // {
    //   title: "SEASON NAME",
    //   field: "SeasonName",
    // },
    {
      title: "STYLE",
      field: "Style",
      filtering: true,
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
    },
    {
      title: "PO",
      field: "PoNo",

      filtering: true,
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
    },
    {
      title: "COLOR",

      field: "Color",
      filtering: true,
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
    },
    {
      title: "SIZE",
      field: "Size",

      filtering: true,
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
    },
    {
      title: "ORDER QTY",
      field: "OrderQty",
      filtering: false,
    },
    {
      title: "PLANNED QTY",
      field: "PlannedQty",
      filtering: false,
    },
    {
      title: "MISSING QTY",
      field: "MissingQty",
      filtering: false,
    },
    {
      title: "KILLED QTY",
      field: "KilledQty",
      filtering: false,
    },
    {
      title: "TOTAL ISSUE QTY",
      field: "IssueQty",
      filtering: false,
    },
    // {
    //   title: "TRANSFER QTY",
    //   field: "TakeQty?TakeQty||''",

    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         onWheel={(e) => e.target.blur()}
    //         defaultValue={props.TakeQty}
    //         onChange={(e) => {
    //           debugger;
    //           if (
    //             e.target.value == "" ||
    //             e.target.value == "undefined" ||
    //             e.target.value == undefined ||
    //             e.target.value == 0
    //           ) {
    //             var value = 0;
    //             setAvailableQty(availableQty);
    //             props.AvailableQty = parseInt(props.Qty) + parseInt(value);
    //             props.TakeQty = value;
    //           } else {
    //             if (parseInt(e.target.value) > availableQty) {
    //               e.target.value = availableQty;
    //               props.TakeQty = parseInt(e.target.value);
    //               props.AvailableQty =
    //                 parseInt(props.Qty) + parseInt(e.target.value);
    //               //props.Qty = props.Qty + parseInt(e.target.value);
    //               //var newQty = availableQty - parseInt(e.target.value);
    //               toast.error("Transfer Qty Can't Greater Than Available Qty");
    //             } else {
    //               // value = e.target.value;
    //               // props.Qty = props.Qty + parseInt(e.target.value);
    //               props.TakeQty = parseInt(e.target.value);
    //               props.AvailableQty =
    //                 parseInt(props.Qty) + parseInt(e.target.value);
    //               //var newQty = availableQty - parseInt(e.target.value);
    //             }
    //           }
    //           // setAvailableQty(newQty);

    //           // props.TakeQty = parseInt(value);
    //           setModalData((modalData) => [...modalData]);
    //           // setAvailableQty(
    //           //   parseInt(e.target.value)
    //           //     ? parseInt(availableQty) - parseInt(e.target.value)
    //           //     : availableQty
    //           // );

    //           setAvailableQty(
    //             parseInt(e.target.value)
    //               ? parseInt(mainQty) - parseInt(e.target.value)
    //               : parseInt(mainQty)
    //           );
    //           // setAvailableQty(
    //           //   parseInt(availableQty) - parseInt(e.target.value)
    //           //     ? parseInt(e.target.value)
    //           //     : value
    //           // );
    //           // setAvailableQty(
    //           //   parseInt(availableQty) - parseInt(props.TakeQty)
    //           //     ? parseInt(props.TakeQty)
    //           //     : 0
    //           // );

    //           // var total = 0;
    //           // modalData.forEach((e) => {
    //           //   var vIssueQty = e.TakeQty ? e.TakeQty : 0;
    //           //   total = parseInt(availableQty) - parseInt(vIssueQty);
    //           // });
    //           // setAvailableQty(parseInt(total));
    //         }}
    //       />
    //     );
    //   },
    // },
    {
      title: "PCD",
      field: "PCD",
      filtering: false,
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
      filtering: false,
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
      filtering: false,
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
      filtering: false,
    },
    {
      title: "SET CODE",
      field: "SetCode",
      filtering: false,
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
      filtering: false,
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
      filtering: false,
    },
    // {
    //   title: "JobsPoId",
    //   field: "JobsPoId",
    // },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
      filtering: false,
    },
    {
      title: "DELIVERY PLACE",
      filtering: false,
      field: "DeliveryPlace",
    },
    // {
    //   title: "Comments",
    //   field: "Comments",
    // },
  ];
  var modalColumns = [
    {
      title: "SL",
      field: "sl",
      filtering: false,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "ACTION",
      filtering: false,
      // field: "Transfer",

      render: (props, olddata, rowData) => {
        return (
          <button
            className="btn btn-primary rounded-0"
            // style={{ fontSize: '0.75rem' }}
            // style={{ width: "150px", textAlign: "left" }}
            onClick={() => transferQuantity(props)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Submit"
            disabled={props.TakeQty > 0 ? false : true}
          >
            Submit
            {/* <i className="fa fa-trash"></i> */}
          </button>
        );
      },
    },
    // {
    //   title: "ID",
    //   field: "Id",
    //   hide: true,
    // },
    // {
    //   title: "SEWING DETAILS ID",
    //   field: "SewingDetailsId",
    // },
    // {
    //   title: "SEWING INPUT ID",
    //   field: "SwingInputId",
    //   hide: true,
    // },
    // {
    //   title: "JOBID",
    //   field: "jobid",
    // },
    // {
    //   title: "BUYER NAME",
    //   field: "BuyerName",
    // },
    // {
    //   title: "SEASON NAME",
    //   field: "SeasonName",
    // },
    {
      title: "STYLE",
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
      field: "Style",
      filtering: true,
    },
    {
      title: "PO",
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
      field: "PoNo",
      filtering: true,
    },
    {
      title: "COLOR",
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
      field: "Color",
      filtering: true,
    },
    {
      title: "SIZE",
      cellStyle: {
        width: 100,
        maxWidth: 100,
      },
      headerStyle: {
        width: 100,
        maxWidth: 100,
      },
      field: "Size",
      filtering: true,
    },
    {
      title: "ORDER QTY",
      field: "OrderQty",
      filtering: false,
    },
    {
      title: "PLANNED QTY",
      field: "PlannedQty",
      filtering: false,
    },
    {
      title: "MISSING QTY",
      field: "MissingQty",
      filtering: false,
    },
    {
      title: "KILLED QTY",
      field: "KilledQty",
      filtering: false,
    },
    {
      title: "TOTAL ISSUE QTY",
      field: "IssueQty",
      filtering: false,
    },
    {
      title: "TRANSFER QTY",
      field: "TakeQty?TakeQty||''",
      filtering: false,

      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.TakeQty}
            onChange={(e) => {
              debugger;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == 0
              ) {
                var value = 0;
                //setAvailableQty(availableQty);
                // props.AvailableQty = parseInt(props.IssueQty) + parseInt(value);
                props.AvailableQty = parseInt(value);
                props.TakeQty = value;
              } else {
                if (parseInt(e.target.value) > availableQty) {
                  e.target.value = mainQty;
                  props.TakeQty = parseInt(e.target.value);
                  props.AvailableQty =
                    // parseInt(props.IssueQty) + parseInt(e.target.value);
                    0;
                  //props.Qty = props.Qty + parseInt(e.target.value);
                  //var newQty = availableQty - parseInt(e.target.value);
                  toast.error(
                    "Transfer Qty Can't Greater Than Available Issue Qty"
                  );
                } else {
                  if (
                    checkData.color == props.Color &&
                    checkData.size == props.Size &&
                    checkData.styl == selectedModalStyle.value &&
                    checkData.oprtn == selectedModalOperation.label
                  ) {
                    // value = e.target.value;
                    // props.Qty = props.Qty + parseInt(e.target.value);
                    props.TakeQty = parseInt(e.target.value);
                    props.AvailableQty =
                      parseInt(props.IssueQty) + parseInt(e.target.value);
                  } else {
                    e.target.value = 0;
                    toast.error(
                      "Style , Operation, Color and Size Doesn't Match...!"
                    );
                  }
                }
              }

              setModalData((modalData) => [...modalData]);
              // setAvailableQty(
              //   parseInt(e.target.value)
              //     ? parseInt(availableQty) - parseInt(e.target.value)
              //     : availableQty
              // );

              setAvailableQty(
                parseInt(e.target.value)
                  ? parseInt(mainQty) - parseInt(e.target.value)
                  : parseInt(mainQty)
              );
            }}
          />
        );
      },
    },
    {
      title: "NEW QTY",
      field: "AvailableQty",
      filtering: false,
    },
    {
      title: "PCD",
      field: "PCD",
      filtering: false,
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
      filtering: false,
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
      filtering: false,
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
      filtering: false,
    },
    {
      title: "SET CODE",
      field: "SetCode",
      filtering: false,
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
      filtering: false,
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
      filtering: false,
    },
    // {
    //   title: "JobsPoId",
    //   field: "JobsPoId",
    // },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
      filtering: false,
    },
    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
      filtering: false,
    },
    // {
    //   title: "Comments",
    //   field: "Comments",
    // },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });

    setMasterId(null);

    setStyleOption(null);
    setSelectedStyle([]);
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });

    setData([]);
    setTotalDisplay(false);
    setSelectedJobs({ label: "", value: "" });
    setJobs(null);
    loadBuyerOptions();
  };
  const modalResetForm = (e) => {
    // e.preventDefault();
    setModalBuyerOption(null);
    setSelectedModalBuyer({ label: "", value: "" });

    setModalSeason(null);
    setSelectedModalSeason({ label: "", value: "" });
    setModalStyleOption(null);
    setSelectedModalStyle({ label: "", value: "" });
    setModalOperationValue(null);
    setSelectedModalOperation({ label: "", value: "" });
    setToJobs([]);
    setSelectedToJobs({ label: "", value: "" });
    loadModalBuyerOptions();
  };

  return (
    <>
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });

                            setData([]);
                            setChallanNo("");
                            setSelectedJobs({ label: "", value: "" });
                            setJobs(null);
                            setTotalDisplay(false);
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
                    <label className="col-md-4  control-label required">
                      Season :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });

                              setData([]);
                              setSelectedJobs({ label: "", value: "" });
                              setJobs(null);

                              setTotalDisplay(false);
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeStyle(e.value);

                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });

                              setData([]);
                              setChallanNo("");
                              setSelectedJobs({ label: "", value: "" });
                              setJobs(null);

                              setTotalDisplay(false);
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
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
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="operation"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              setData([]),
                              setSelectedJobs({ label: "", value: "" }),
                              setJobs(null)
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">From Jobs:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="jobs"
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
                          options={jobs ? jobs : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              setSelectedJobs({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                              // setTotalDisplay(true)
                            )
                          }
                          value={{
                            label: selectedJobs.label,
                            value: selectedJobs.value,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    disabled={data && data.length > 0}
                    onClick={loadIssueList}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {data.length > 0 ? (
        <>
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title=""
                  // onSelectionChange={handleSelectChange}
                  columns={columns}
                  data={data}
                  icons={tableIcons}
                  style={{
                    // whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                  }}
                  options={{
                    filtering: true,
                    hideFilterIcons: true,
                    // grouping: true,
                    selection: false,
                    showTitle: false,
                    toolbar: true,
                    search: true,
                    paging: false,

                    headerStyle: {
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
                    maxBodyHeight: "600px",
                    overflowY: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                  editable={{
                    onRowClick: (rowData) =>
                      new Promise((resolve, reject) => {
                        setTimeout(() => {
                          handleRowTransfer(rowData, resolve);
                          resolve();
                        }, 700);
                      }),
                  }}
                />
              </Grid>
            </Grid>
          </div>
          {/* {totalIssue == false?():null} */}
          {/* <div>
            <div className="form-row mt-5">
              <div className="form-group col-md-9">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={postAllData}
                    // disabled={masterId}
                    // disabled={isSubmitDisabled}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div> */}
        </>
      ) : null}

      <div className="modal-container">
        <Modal
          dialogClassName="my-modal"
          show={showModalProp}
          onHide={() => handleCloseProp()}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>
              <i
                className="fa fa-bars"
                aria-hidden="true"
                style={{ color: "green" }}
              ></i>{" "}
              &nbsp;&nbsp;&nbsp;&nbsp; Transfer Stock
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div>
              <Grid item lg={12}>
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
                            <div className="col-lg-4 text-right">
                              <label className="control-label required">
                                Buyer:
                              </label>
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
                                    options={modalBuyerOption}
                                    onChange={(e) => {
                                      onChange(e.label);
                                      handleChangeModalBuyer(e.value);

                                      setSelectedModalBuyer({
                                        label: e.label,
                                        value: e.value,
                                      });
                                      setModalSeason([]);
                                      setSelectedModalSeason({
                                        label: "",
                                        value: "",
                                      });
                                      setModalStyleOption([]);
                                      setSelectedModalStyle({
                                        label: "",
                                        value: "",
                                      });
                                      setModalOperationValue([]);
                                      setSelectedModalOperation({
                                        label: "",
                                        value: "",
                                      });

                                      setModalData([]);
                                      setSelectedToJobs({
                                        label: "",
                                        value: "",
                                      });
                                      setToJobs(null);
                                      setTotalDisplay(false);
                                    }}
                                    value={{
                                      value: selectedModalBuyer.value,
                                      label: selectedModalBuyer.label,
                                    }}
                                  />
                                )}
                                name="modalbuyer"
                                control={control}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4  control-label required">
                                Season :
                              </label>
                              <div className="col-md-7 ">
                                <Controller
                                  control={control}
                                  name="modalseason"
                                  render={({
                                    onChange,
                                    value,
                                    label,
                                    name,
                                    ref,
                                  }) => (
                                    <Select
                                      styles={{
                                        menu: (provided) => ({
                                          ...provided,
                                          zIndex: 9999,
                                        }),
                                      }}
                                      options={modalSeason}
                                      onChange={(e) => {
                                        onChange(e.label);
                                        setSelectedModalSeason({
                                          label: e.label,
                                          value: e.value,
                                        });
                                        handleChangeModalSeason(0, e.value);

                                        setModalStyleOption([]);
                                        setSelectedModalStyle({
                                          label: "",
                                          value: "",
                                        });
                                        setModalOperationValue([]);
                                        setSelectedModalOperation({
                                          label: "",
                                          value: "",
                                        });

                                        setModalData([]);
                                        setSelectedToJobs({
                                          label: "",
                                          value: "",
                                        });
                                        setToJobs(null);

                                        setTotalDisplay(false);
                                      }}
                                      value={{
                                        value: selectedModalSeason.value,
                                        label: selectedModalSeason.label,
                                      }}
                                    />
                                  )}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4  control-label required">
                                Style :
                              </label>
                              <div className="col-md-7 ">
                                <Controller
                                  control={control}
                                  name="modalstyle"
                                  render={({
                                    onChange,
                                    value,
                                    label,
                                    name,
                                    ref,
                                  }) => (
                                    <Select
                                      styles={{
                                        menu: (provided) => ({
                                          ...provided,
                                          zIndex: 9999,
                                        }),
                                      }}
                                      options={modalStyleOption}
                                      onChange={(e) => {
                                        onChange(e.label);
                                        setSelectedModalStyle({
                                          label: e.label,
                                          value: e.value,
                                        });

                                        handleChangeModalStyle(0, 0, e.value);

                                        setModalOperationValue([]);
                                        setSelectedModalOperation({
                                          label: "",
                                          value: "",
                                        });

                                        setModalData([]);
                                        setSelectedToJobs({
                                          label: "",
                                          value: "",
                                        });
                                        setToJobs(null);

                                        setTotalDisplay(false);
                                      }}
                                      value={{
                                        value: selectedModalStyle.value,
                                        label: selectedModalStyle.label,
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
                              <label className="control-label required">
                                Operation:
                              </label>
                            </div>
                            <div className="col-lg-7">
                              <Controller
                                control={control}
                                name="modaloperation"
                                render={({
                                  onChange,
                                  value,
                                  label,
                                  name,
                                  ref,
                                }) => (
                                  <Select
                                    cacheOptions
                                    defaultOptions
                                    styles={{
                                      // Fixes the overlapping problem of the component
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    getOptionLabel={(e) => e.label}
                                    getOptionValue={(e) => e.value}
                                    options={
                                      modalOperationValue
                                        ? modalOperationValue
                                        : []
                                    }
                                    onChange={(val) =>
                                      onChange(
                                        (val.label, val.value),
                                        handleChangeModalOperation(
                                          0,
                                          0,
                                          0,
                                          val.label
                                        ),
                                        setSelectedModalOperation({
                                          label: val.label,
                                          value: val.value,
                                        }),

                                        setModalData([]),
                                        setSelectedToJobs({
                                          label: "",
                                          value: "",
                                        }),
                                        setToJobs(null)
                                      )
                                    }
                                    value={{
                                      label: selectedModalOperation.label,
                                      value: selectedModalOperation.value,
                                    }}
                                  />
                                )}
                                rules={{ required: "Please Select" }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-3">
                          <div className="row">
                            <div className="col-lg-4 text-right">
                              <label className="control-label required">
                                To Jobs:
                              </label>
                            </div>
                            <div className="col-lg-7">
                              <Controller
                                control={control}
                                name="jobs"
                                render={({
                                  onChange,
                                  value,
                                  label,
                                  name,
                                  ref,
                                }) => (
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
                                    options={toJobs ? toJobs : []}
                                    onChange={(val) =>
                                      onChange(
                                        (val.label, val.value),
                                        setSelectedToJobs({
                                          label: val.label,
                                          value: val.value,
                                        }),
                                        setModalData([])
                                      )
                                    }
                                    value={{
                                      label: selectedToJobs.label,
                                      value: selectedToJobs.value,
                                    }}
                                  />
                                )}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="form-group col-md-3">
                          <div
                            className="pull-right"
                            style={{ marginRight: "1.5em" }}
                          >
                            <button
                              className="btn btn-primary"
                              disabled={modalData && modalData.length > 0}
                              onClick={loadModalStockList}
                            >
                              <i className="fa fa-search"> </i> Find
                            </button>
                            <button
                              className="btn btn-danger"
                              onClick={modalResetForm}
                            >
                              <i className="fa fa-repeat"> </i> Reset
                            </button>
                          </div>
                        </div>
                        <div
                          className="form-group col-md-6"
                          style={{ backgroundColor: "goldenRod" }}
                        >
                          <div className="row mt-3">
                            <div className="form-group col-md-4">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label">
                                    Color:
                                  </label>
                                </div>
                                <div className="col-lg-7">
                                  <p>{checkData.color}</p>
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-4">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label">Size:</label>
                                </div>
                                <div className="col-lg-7">
                                  <p>{checkData.size}</p>
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-4">
                              <div className="row">
                                <div className="col-lg-8 text-right">
                                  <label className="control-label">
                                    Available Qty:
                                  </label>
                                </div>
                                <div className="col-lg-4">
                                  <label>
                                    {availableQty ? availableQty : 0}
                                  </label>
                                </div>
                              </div>
                            </div>

                            {/* <div className="form-group col-md-4">
                              <div className="row">
                                <div className="col-lg-8 text-right">
                                  <label className="control-label">
                                    Main Qty:
                                  </label>
                                </div>
                                <div className="col-lg-4">
                                  <label>{mainQty ? mainQty : ""}</label>
                                </div>
                              </div>
                            </div> */}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Grid>
              {modalData.length > 0 && (
                <Grid container spacing={1}>
                  <Grid item lg={12}>
                    <MaterialTable
                      title=""
                      onSelectionChange={handleSelectChange}
                      columns={modalColumns}
                      data={modalData}
                      icons={tableIcons}
                      style={{
                        // whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        // width: "90%",
                      }}
                      options={{
                        filtering: true,
                        hideFilterIcons: true,
                        // grouping: true,
                        selection: false,
                        showTitle: false,
                        toolbar: true,
                        search: true,
                        paging: false,

                        headerStyle: {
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
                        maxBodyHeight: "500px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </Grid>
                </Grid>
              )}
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="danger" onClick={() => handleCloseProp()}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}
export default SewingIssueTransferList;
