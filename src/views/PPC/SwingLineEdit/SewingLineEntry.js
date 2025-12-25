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
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import { Button, Modal } from "react-bootstrap";
import makeAnimated from "react-select/animated";
import $ from "jquery";

function CreateSewingLineEntry() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const disableInputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid red",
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

  const [masterId, setMasterId] = useState(null);
  const [smv, setSMV] = useState(0);
  const [todaysProduction, setToDaysProduction] = useState(false);
  const [totalIssue, setTotalIssue] = useState(false);
  const [challanNo, setChallanNo] = useState(null);
  const [inputtime, setInputtime] = useState(null);

  const globalValue = useContext(GlobalValue);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [shadewiseQtyShow, setShadewiseQtyShow] = useState(false);
  const [shadewiseData, setShadewiseData] = useState([]);
  const [sewingDetailsId, setSewingDetailsId] = useState(null);
  const [tableId, setTableId] = useState(null);
  const [shadeName, setShadeName] = useState("");
  const [shadeIssueQty, setShadeIssueQty] = useState(null);
  const [shadeTotalQty, setShadeTotalQty] = useState("");
  const [newData, setNewData] = useState([]);

  const [totalIssueQty, setTotalIssueQty] = useState(0);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [operationValue, setOperationValue] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [pooption, setpoOption] = useState(null);
  const [selectedPoOption, setSelectedPoOption] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [lineOption, setLineOption] = useState(null);
  const [selectedLineOption, setSelectedLineOption] = useState({
    label: "",
    value: "",
  });

  const [percent, setPercent] = useState(3);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const [data, setData] = useState([]);
  const [selectedPOList, setSelectedPOList] = useState([]);

  const [currentDate, setCurrentDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);

  const [jobs, setJobs] = useState([]);
  const [selectedJobs, setSelectedJobs] = useState({
    label: "",
    value: "",
  });
  const [isFinal, setIsFinal] = useState(0);
  const [submitBtnEnDis, setSubmitBtnEnDis] = useState(false);
  const [jobDate, setJobDate] = useState();



  // const handleChangeOperation = (val) => {
  //   var date = fromdate;
  //   var buyer = selectedBuyer.value;
  //   var season = selectedSeason.value;
  //   var style = selectedStyle.label;

  //   setSelectedColor({ label: "", value: "" });
  //   setColorOption(null);
  //   return instance
  //     .post(
  //       `ppc_linewise_output/get_po_planned/${date}/${buyer}/${season}/${style}/${val}`
  //     )
  //     .then((res) => {
  //       setpoOption(res.data.res);
  //     });
  // };

  const handleChangePo = (val) => {
    var date = fromdate;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `ppc_linewise_output/get_color_planned/${date}/${buyer}/${season}/${style}/${operation}/${val}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const handleChangeColor = (val) => {
    var date = fromdate;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;
    var po = selectedPo.label;

    setSelectedLineOption({ label: "", value: "" });
    setLineOption(null);
    return instance
      .post(
        `ppc_linewise_output/get_line_planned/${date}/${buyer}/${season}/${style}/${operation}/${po}/${val}`
      )
      .then((res) => {
        setLineOption(res.data.res);
      });
  };

  const loadSizeList = () => {
    // debugger;
    if (challanNo == null || challanNo == undefined || challanNo == "") {
      setToDaysProduction(false);
      setTotalIssue(true);
    } else {
      setToDaysProduction(true);
      setTotalIssue(false);
    }

    if (checkMasterData()) {
      var date = fromdate;
      var buyer = selectedBuyer.value;
      var season = selectedSeason.value;
      var style = selectedStyle.label;
      var operation = selectedOperation.label;
      var chalanNo =
        challanNo == null || challanNo == undefined || challanNo == ""
          ? 0
          : challanNo;
      var jobId = selectedJobs.value;

      return instance
        .post(
          //`sewing_line/get_size_list_swing_entry/${date}/${buyer}/${season}/${style}/${operation}/${chalanNo}` ///${po}/${color}/${line}
          `sewing_line/get_size_list_swing_entry/${
            encodeURIComponent(date)}/${
              encodeURIComponent(buyer)}/${
                encodeURIComponent(season)}/${
                  encodeURIComponent(style)}/${
                    encodeURIComponent(operation)}/${
                      encodeURIComponent(chalanNo)}/${
                        encodeURIComponent(jobId)}` ///${po}/${color}/${line}
        )
        .then((res) => {
          if (res.data.res) {
            setSubmitBtnEnDis(false);
            var result = JSON.parse(res.data.res);
            debugger;
            setData(result);

            var totalissueqty = 0;
            // debugger;
            result.map(function (e) {
              totalissueqty += parseInt(e.issueQty ? e.issueQty : 0);
            });
            setTotalIssueQty(totalissueqty);
            setInputtime(result[0].inputtime);

            setTotalDisplay(true);

            if (result[0].IsFinal == 1) {
              setSubmitBtnEnDis(true);
              setIsFinal(1);
            }
          } else {
            toast.error("No Data Found ...!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  useEffect(() => {
    getDate();
  }, []);

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;

    setJobDate(day + month + year.substring(2, 4));

    setFromDate(today);
    //loadBuyerOptions(today);
    loadBuyerOptions();
    setCurrentDate(today);
  };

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

  // const handleChangeBuyer = (value) => {
  //   var date = fromdate;
  //   var buyer = value;
  //   setSelectedStyle([]);
  //   setStyleOption(null);

  //   instance
  //     .post(`ppc_linewise_output/get_season_planned_sweing/${date}/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var date = fromdate;
    var buyer = selectedBuyer.value;
    var season = season;

    // return instance
    //   .post(
    //     `ppc_linewise_output/get_style_planned_sweing/${date}/${buyer}/${season}`
    //   )
    //   .then((res) => setStyleOption(res.data.res));

    return instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  // const handleChangeStyle = (value) => {
  //   setSelectedOperation({ label: "", value: "" });
  //   setOperationValue(null);

  //   var date = fromdate;
  //   var buyerid = selectedBuyer.value;
  //   var seasonid = selectedSeason.value;
  //   var styleid = value;

  //   instance
  //     .post(
  //       `ppc_linewise_output/get_Operation_planned_sweing/${date}/${buyerid}/${seasonid}/${styleid}`
  //     )
  //     .then((res) => setOperationValue(res.data.res));
  // };

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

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
  const handleClose = () => {
    // debugger;
    setShadewiseQtyShow(false);
    // setShadewiseData([]);
    // setNewData([]);
    setShadeName("");
    setShadeIssueQty("");
    setShadeTotalQty("");
  };

  const handleRowAdd = () => {
    debugger;
    if (data[tableId].cutNumber !== null) {
      if (data[tableId].cutNumber == "") {
        toast.error("Please Enter First Cut Number");
        handleClose();
      } else {
        var tableRowData = {};
        var existData = [];

        setNewData([]);

        if (shadeName && shadeIssueQty) {
          tableRowData.Id = 0;
          tableRowData.SewingDetailsId = sewingDetailsId;
          tableRowData.shadeName = shadeName;
          tableRowData.shadewiseIssueQty = parseInt(shadeIssueQty);
          // debugger;

          newData.push(tableRowData);

          setShadewiseData([...shadewiseData, ...newData]);

          // existData.push(data[tableId].shadeData);
          var ShadeWiseData = JSON.parse(data[tableId].shadewiseData);

          data[tableId].shadewiseData = [];

          data[tableId].shadewiseData = JSON.stringify([
            ...ShadeWiseData,
            //...shadewiseData,
            ...newData,
          ]);

          // var shadeqty = 0;
          // data[tableId].shadeData.map((dt) => {
          //   shadeqty = shadeqty + parseInt(dt.shadewiseIssueQty);
          // });

          var shadeqty = 0;
          JSON.parse(data[tableId].shadewiseData).map((shade) => {
            shadeqty += parseInt(shade.shadewiseIssueQty);
          });

          // if (data[tableId].issueQty !== null) {
          //   // data[tableId].issueQty = shadeqty;
          //   data[tableId].issueQty = null;
          // }
          // data[tableId].issueQty = null;
          // document.getElementById("inputIssueQty").value = JSON.stringify(shadeqty);
          data[tableId].issueQty = shadeqty;
          setShadeTotalQty(shadeqty);
          setShadeName("");
          setShadeIssueQty("");
          console.log(data[tableId].issueQty);

          // setData
          // data.map((dt) => {
          //   if (dt.SewingDetailsId == sewingDetailsId) {
          //     dt.push([tableRowData]);
          //   }
          // });
          // debugger;
          // var datas = data;
          // setData((data) => datas);
          // setData((f) => [data]);
          // setData([...data]);
          // setnData(datas);
        } else {
          toast.error(`Please Enter Shade and Qty...!!!`);
        }
      }
    } else {
      toast.error("Please Enter First Cut Number");
      handleClose();
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    // debugger;
    if (deletedData.Id > 0) {
      var finaldata = {};
      var finaldata = {
        id: deletedData.Id,
        sewingDetailId: deletedData.SewingDetailsId,
        ...globalValue,
      };

      handleClose();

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
                  const dataDelete = [...shadewiseData];
                  const index = deletedData.tableData.id;
                  var ShadeWiseData = JSON.parse(data[tableId].shadewiseData);

                  ShadeWiseData.splice(index, 1);
                  dataDelete.splice(index, 1);

                  data[tableId].shadewiseData = [];
                  data[tableId].shadewiseData = JSON.stringify([
                    ...ShadeWiseData,
                  ]);

                  setShadewiseData(dataDelete);

                  var shadeqty = 0;
                  JSON.parse(data[tableId].shadewiseData).map((shade) => {
                    // debugger;
                    shadeqty += parseInt(shade.shadewiseIssueQty);
                  });

                  data[tableId].issueQty = shadeqty;
                  setShadeTotalQty(shadeqty);

                  instance
                    .post(
                      `sewing_line/Ppc_Sewing_Input_Details_Shade_Wise_Delete/${
                        encodeURIComponent(finaldata.id)}/${
                          encodeURIComponent(finaldata.sewingDetailId)}/${
                            encodeURIComponent(finaldata.userid)}/${
                              encodeURIComponent(shadeqty)}`
                    )
                    .then((res) => {
                      debugger;
                      console.log(res);
                      toast.success("Successfully Deleted");
                    });

                  onClose();
                }}
              >
                Yes, Delete it!
              </button>
            </div>
          );
          // var ele = document.getElementById("confirmAlert");
          // ele.setAttribute("style", "z-index: 100000 !important");
        },
      });
    } else {
      const dataDelete = [...shadewiseData];
      const index = deletedData.tableData.id;
      var ShadeWiseData = JSON.parse(data[tableId].shadewiseData);

      ShadeWiseData.splice(index, 1);
      dataDelete.splice(index, 1);

      data[tableId].shadewiseData = [];
      data[tableId].shadewiseData = JSON.stringify([...ShadeWiseData]);

      setShadewiseData(dataDelete);

      var shadeqty = 0;
      JSON.parse(data[tableId].shadewiseData).map((shade) => {
        // debugger;
        shadeqty += parseInt(shade.shadewiseIssueQty);
      });

      data[tableId].issueQty = shadeqty;
      setShadeTotalQty(shadeqty);
      handleClose();
      toast.success("Successfully Deleted");
    }

    // setShadewiseData([...dataDelete]);
    // setNewData([...dataDelete]);

    //ShadeWiseData.splice(deletedData.tableData.id)
    // newData.push(tableRowData);
    //   setShadewiseData([...shadewiseData, ...newData]);

    //   // existData.push(data[tableId].shadeData);
    //   var ShadeWiseData = JSON.parse(data[tableId].shadewiseData);

    //   data[tableId].shadewiseData = [];

    //   data[tableId].shadewiseData = JSON.stringify([
    //     ...ShadeWiseData,
    //     //...shadewiseData,
    //     ...newData,
    //   ]);

    //   // if (data[tableId].issueQty !== null) {
    //   //   // data[tableId].issueQty = shadeqty;
    //   //   data[tableId].issueQty = null;
    //   // }
    //   // data[tableId].issueQty = null;
    //   // document.getElementById("inputIssueQty").value = JSON.stringify(shadeqty);
    //   data[tableId].issueQty = shadeqty;
    //   setShadeTotalQty(shadeqty);
    //   setShadeName("");
    //   setShadeIssueQty("");
    //   console.log(data[tableId].issueQty);

    //setShadewiseData([]);
    resolve();
  };

  const handelChangeProductionComplete = (e) => {
    if (e.target.checked == true) {
      setIsFinal(1);
    } else {
      setIsFinal(0);
    }
  };

  const checkMasterData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      challanNo &&
      selectedJobs.value
      // &&
      // selectedPo.label &&
      // selectedColor.label
    ) {
      return true;
    } else {
      return false;
    }
  };

  const postAllData = () => {
    debugger;
    const masterData = {};
    masterData.id = data[0].SewingMstId;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.style = selectedStyle.label;
    masterData.operation = selectedOperation.label;
    masterData.jobid = selectedJobs.value;
    masterData.po = "";
    masterData.color = "";
    masterData.challanNo = challanNo;
    masterData.date = fromdate;
    masterData.inputTime = inputtime;
    // console.log("Time" + inputtime);
    masterData.active = 1;
    masterData.isfinal = isFinal ? isFinal : 0;
    const master = { ...masterData, ...globalValue };
    console.log(data);
    if (inputtime != null && inputtime != "") {
      instance
        .post(
          "sewing_line/Ppc_Sewing_Input_Master_Insert",
          JSON.stringify(master)
        )
        .then((res) => {
          setMasterId(parseInt(res.data.res));
          toast.success(`Successfully Saved`);

          if (data.length > 0) {
            data.forEach((elem) => {
              if (
                elem.issueQty !== null &&
                (elem.cutNumber !== null || elem.cutNumber !== "")
              ) {
                // if (elem.tableData.checked) {
                instance
                  .post(
                    "sewing_line/Ppc_Sewing_Input_Details_Insert",
                    JSON.stringify({
                      id: parseInt(elem.SewingDetailsId)
                        ? parseInt(elem.SewingDetailsId)
                        : 0,
                      swingInputId: parseInt(res.data.res),
                      lineid: parseInt(elem.lineId),
                      orderId: elem.OrderId,
                      poNo: elem.po,
                      color: elem.color,
                      size: elem.sizeName,
                      patternNumber: elem.patternNumber,
                      issueqty: parseInt(elem.issueQty),
                      cutnumber: elem.cutNumber,
                      pcd: elem.pcd,
                      shipDate: elem.shipDate,
                      buyDate: elem.buyDate,
                      protoNo: elem.protoNo,
                      setCode: elem.setCode,
                      itemNumber: elem.itemNumber,
                      jobsPoId: elem.jobsPoId,
                      destinationPlace: elem.destinationPlace,
                      deliveryPlace: elem.deliveryPlace,
                      active: 1,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => {
                    // setData((prevMovies) => []);
                    var sewingDetailId = parseInt(res.data.res);
                    resetForm();
                    // debugger;
                    if (elem.shadewiseData !== null) {
                      JSON.parse(elem.shadewiseData).forEach((sd) => {
                        // if (elem.tableData.checked) {
                        // debugger;
                        instance
                          .post(
                            "sewing_line/Ppc_Sewing_Input_Details_Shade_Wise_Insert",
                            JSON.stringify({
                              id: sd.Id,
                              SewingDetailsId: sewingDetailId,
                              shadeName: sd.shadeName,
                              shadewiseIssueQty: parseInt(sd.shadewiseIssueQty),
                              active: 1,
                              userid: globalValue.userid,
                              adloginid: globalValue.adloginid,
                            })
                          )
                          .then((res) => {
                            // setData((prevMovies) => []);
                            // resetForm();
                          });
                        // }
                      });
                    }
                  });
                // }
              }
            });
          } else {
            toast.error(`Details data not found`);
          }
        });
    } else {
      toast.error("Please enter a time");
    }
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "LINE NAME",
      field: "lineName",
    },
    {
      title: "PO NO",
      field: "po",
    },
    {
      title: "COLOR",
      field: "color",
    },
    {
      title: "SIZE",
      field: "sizeName",
    },

    {
      title: "ORDER QTY",
      field: "orderQty",
    },

    {
      title: "PLANNED QTY",
      field: "plannedQty",
    },
    {
      title: "CUTTING QTY",
      field: "cuttingQty",
    },

    {
      title: "TOTAL ISSUE. QTY",
      field: "totalIssueQty",
    },

    {
      title: "TODAY'S ISSUE. QTY",
      field: "todaysProduction",
    },
    { width: "5%", title: "P. Killed QTY", field: "KilledQty" },
    { width: "5%", title: "P. Missing Qty", field: "MissingQty" },
    {
      title: "Pattern Number",
      field: "patternNumber",

      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.patternNumber}
            //  onChange={(e) => {
            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = "";
              } else {
                value = e.target.value;
                props.patternNumber = e.target.value;
                setData((data) => [...data]);
              }
              props.patternNumber = value;
              props.patternNumber = e.target.value;
              setData((data) => [...data]);
              //  }
            }}
          />
        );
      },
    },
    {
      width: "4%",
      title: "CUT NUM",
      field: "cutNumber",

      render: (props, olddata) => {
        return (
          <input
            type="text"
            id={props.tableData.id}
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.cutNumber}
            onChange={(e) => {
              debugger;
              // onBlur={(e) => {
              if (props?.issueQty === null || Number.isNaN(props?.issueQty)) {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined ||
                  e.target.value == null
                ) {
                  var value = null;
                } else {
                  value = e.target.value.replaceAll(" ", "");
                  props.cutNumber = e.target.value.replaceAll(" ", "");
                  setData((data) => [...data]);
                }
              } else {
                toast.error(
                  "You Can't Remove Cut Number After Input Issue Qty...!"
                );
                // var value;
                e.target.value =
                  props.cutNumber == undefined ? null : props.cutNumber;
                value = e.target.value.replaceAll(" ", "");
              }

              props.cutNumber = value;
              // props.cutNumber = e.target.value;
              setData((data) => [...data]);
              //  }
            }}
          />
        );
      },
    },
    {
      title: "SHADE WISE QTY",
      field: "shadewiseQty",
      render: (props, olddata) => {
        // debugger;
        return (
          <button
            className="btn btn-info"
            onClick={(e) => {
              // debugger;
              setSewingDetailsId(props?.SewingDetailsId);
              setShadewiseQtyShow(true);
              // var shade = JSON.parse(props.shadewiseData);
              // data.map((dt) => {
              //   if (dt.sewingDetailsId == shade[0].SewingDetailsId) {
              //     setShadewiseData([...shade, ...dt.shadeData]);
              //   }
              // });

              setShadewiseData(JSON.parse(props.shadewiseData));

              // if (props.issueQty) {
              //   props.issueQty = shadeTotalQty;
              // } else {
              //   props.issueQty = shadeTotalQty;
              // }
              // // props.issueQty = shadeTotalQty ? shadeTotalQty : 0;
              setTableId(props.tableData.id);
            }}
            //disabled={ !sizeOption}
          >
            {" "}
            <i className="fa fa-plus"></i>
          </button>
        );
      },
    },
    {
      title: "ISSUE QTY",
      field: "issueQty",

      render: (props, olddata) => {
        return (
          <input
            // id="inputIssueQty"
            // type="number"
            // // disabled="true"
            // // readOnly="true"
            // // disabled={props.todaysProduction > 0 ? true : false}
            // style={inputStyle}
            // onWheel={(e) => e.target.blur()}
            // defaultValue={props.issueQty}
            // onChange={(e) => {
            //   var checkBalance =
            //     parseInt(props.cuttingQty) - parseInt(props.totalIssueQty);
            //   if (
            //     e.target.value == "" ||
            //     e.target.value == "undefined" ||
            //     e.target.value == undefined
            //   ) {
            //     var value = 0;
            //   } else {
            //     value = e.target.value;
            //   }
            //   // debugger;
            //   // if (parseInt(value) > parseInt(checkBalance)) {
            //   //   props.issueQty = parseInt(checkBalance);
            //   //   e.target.value = parseInt(checkBalance);
            //   //   setData((data) => [...data]);

            //   //   var total = 0;
            //   //   data.forEach((e) => {
            //   //     var vIssueQty = e.issueQty ? e.issueQty : 0;
            //   //     total = parseInt(total) + parseInt(vIssueQty);
            //   //   });
            //   //   setTotalIssueQty(parseInt(total));

            //   //   toast.error("Issue value cannot be more than cutting quantity");
            //   // } else {
            //   props.issueQty = parseInt(value);
            //   setData((data) => [...data]);

            //   var total = 0;
            //   data.forEach((e) => {
            //     var vIssueQty = e.issueQty ? e.issueQty : 0;
            //     total = parseInt(total) + parseInt(vIssueQty);
            //   });
            //   setTotalIssueQty(parseInt(total));
            //   //  }
            // }}
            id="inputIssueQty"
            type="number"
            // disabled="true"
            // readOnly="true"
            // disabled={props.todaysProduction > 0 ? true : false}
            //  disabled={ parseInt(props.todaysProduction) >= parseInt(props.issueQty==null?0:props.issueQty) ? false : true}

            // style={inputStyle}
            style={
              JSON.parse(props.shadewiseData).length > 0
                ? disableInputStyle
                : inputStyle
            }
            onWheel={(e) => e.target.blur()}
            defaultValue={props.issueQty}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              debugger;
              // var checkBalance =
              //   parseInt(props.cuttingQty) - parseInt(props.totalIssueQty);

              // if (
              //   e.target.value == "" ||
              //   e.target.value == "undefined" ||
              //   e.target.value == undefined
              // ) {
              //   var value = 0;
              // } else {
              //   value = e.target.value;
              // }
              // // debugger;
              // // if (parseInt(value) > parseInt(checkBalance)) {
              // //   props.issueQty = parseInt(checkBalance);
              // //   e.target.value = parseInt(checkBalance);
              // //   setData((data) => [...data]);

              // //   var total = 0;
              // //   data.forEach((e) => {
              // //     var vIssueQty = e.issueQty ? e.issueQty : 0;
              // //     total = parseInt(total) + parseInt(vIssueQty);
              // //   });
              // //   setTotalIssueQty(parseInt(total));

              // //   toast.error("Issue value cannot be more than cutting quantity");
              // // } else {
              // props.issueQty = parseInt(value);
              // setData((data) => [...data]);

              // var total = 0;
              // data.forEach((e) => {
              //   var vIssueQty = e.issueQty ? e.issueQty : 0;
              //   total = parseInt(total) + parseInt(vIssueQty);
              // });
              // setTotalIssueQty(parseInt(total));
              // //  }
              if (props.cutNumber == null || props.cutNumber == "") {
                toast.error("Please enter Cut Number first..");
                e.target.value = null;
              } else {
                const checkBalance = props.issueQty;

                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined ||
                  e.target.value == null
                ) {
                  var value = 0;
                } else {
                  value = e.target.value;
                }
                var total = 0;

                if (
                  parseInt(value) + parseInt(props.totalIssueQty) >
                  parseInt(props.cuttingQty)
                ) {
                  props.issueQty =
                    parseInt(props.cuttingQty) - parseInt(props.totalIssueQty) >
                    0
                      ? parseInt(props.cuttingQty) -
                        parseInt(props.totalIssueQty)
                      : 0;
                  e.target.value =
                    parseInt(props.cuttingQty) - parseInt(props.totalIssueQty) >
                    0
                      ? parseInt(props.cuttingQty) -
                        parseInt(props.totalIssueQty)
                      : 0;
                  toast.warning("Issue Qty Can't Greater than Cutting Qty...!");
                } else {
                  if (
                    // parseInt(value) < parseInt(props.issueQtyForCheck) ||
                    parseInt(value) < 0
                  ) {
                    props.issueQty = parseInt(props.issueQtyForCheck);
                    e.target.value = parseInt(props.issueQtyForCheck);

                    setData((data) => [...data]);

                    toast.error("Quantity can't less than Zero..!");
                  } else {
                    props.issueQty = parseInt(e.target.value);
                    setData((data) => [...data]);
                  }
                }

                var total = 0;
                data.forEach((e) => {
                  var vIssueQty = e.issueQty ? e.issueQty : 0;
                  total = parseInt(total) + parseInt(vIssueQty);
                });
                setTotalIssueQty(parseInt(total));
                //  }
              }
            }}
            disabled={JSON.parse(props.shadewiseData).length > 0 ? true : false}
          />
        );
      },
    },
    {
      title: "Buy Date",
      field: "buyDate",
    },
    {
      title: "PCD",
      field: "pcd",
    },
    {
      title: "Ship Date",
      field: "shipDate",
    },
    {
      title: "Proto No",
      field: "protoNo",
    },
    {
      title: "Set Code",
      field: "setCode",
    },
    {
      title: "Item Number",
      field: "itemNumber",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
    },
    // {
    //   title: "ISSUE QTY",
    //   field: "issueQty",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         onWheel={(e) => e.target.blur()}
    //         defaultValue={props.issueQty}
    //         onChange={(e) => {
    //           var totalissueQty = 0;
    //           data.forEach((element) => {
    //             if (element.tableData.id === props.tableData.id) {
    //               if (
    //                 e.target.value == "" ||
    //                 e.target.value == "undefined" ||
    //                 e.target.value == undefined
    //               ) {
    //                 var value = 0;
    //               } else {
    //                 value = e.target.value;
    //               }
    //               element.issueQty = parseInt(value);
    //             }
    //             totalissueQty = totalissueQty + element.issueQty;
    //           });
    //           setTotalIssueQty(totalissueQty);
    //           setData((data) => [...data]);
    //         }}
    //       />
    //     );
    //   },
    // },
  ];

  var Qtycolumns = [
    { title: "id", field: "id", hidden: true },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

    //   editComponent: (rowData) => {
    //     return <input type="text" style={inputStyle} disabled />;
    //   },
    // },
    // {
    //   title: "Sewing Details Id",
    //   field: "SewingDetailsId",
    // },
    {
      title: "Shade Name",
      field: "shadeName",
    },
    {
      title: "Shade Wise Issue",
      field: "shadewiseIssueQty",
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    reset({ fromdate: currentDate });
    setSubmitBtnEnDis(false);
    setColorOption(null);
    setMasterId(null);
    setSelectedColor({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle([]);
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSelectedLineOption({ label: "", value: "" });
    setJobDate("");
    setIsFinal(0);
    setChallanNo("");
    setLineOption(null);
    setpoOption(null);
    setFromDate(null);
    setTotalIssue(false);
    setToDaysProduction(false);
    getDate();
    setData([]);
    setTotalDisplay(false);
    setSelectedJobs({ label: "", value: "" });
    setJobs(null);
    setTotalIssueQty(null);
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
                    <label className="control-label">Challan Date: </label>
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
                        // debugger;
                        setJobDate(null);
                        var vDate = e.target.value;
                        var vDay = vDate.substring(8, 10);
                        var vMonth = vDate.substring(5, 7);
                        var vYear = vDate.substring(2, 4);

                        setFromDate(e.target.value);
                        setJobDate(
                          vDay.toString() + vMonth.toString() + vYear.toString()
                        );
                        setSelectedJobs({
                          label: "",
                          value: "",
                        });
                        setChallanNo("");
                        // loadBuyerOptions(e.target.value);
                        // setBuyerOption([]);
                        // setSelectedBuyer({ label: "", value: "" });
                        // setSeason([]);
                        // setSelectedSeason({ label: "", value: "" });
                        // setStyleOption([]);
                        // setSelectedStyle({ label: "", value: "" });
                        // setOperationValue([]);
                        // setSelectedOperation({ label: "", value: "" });
                        // setSelectedPo({ label: "", value: "" });
                        // setpoOption([]);
                        // setColorOption([]);
                        // setSelectedColor({ label: "", value: "" });
                        // setLineOption([]);
                        // setSelectedLineOption({ label: "", value: "" });
                        setData([]);

                        setTotalDisplay(false);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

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
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setLineOption([]);
                            setSelectedLineOption({ label: "", value: "" });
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
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
                              setChallanNo("");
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
                        name="season"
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
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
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
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemId"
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
                              setSelectedPo({ label: "", value: "" }),
                              setpoOption([]),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setLineOption([]),
                              setSelectedLineOption({ label: "", value: "" }),
                              setData([]),
                              setChallanNo(""),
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
                    <label className="control-label required">Jobs:</label>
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
                              setIsFinal(0),

                              setChallanNo(jobDate + "-" + val.value),
                              setData([])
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Challan No:</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="layQty"
                      min="0"
                      step="0.01"
                      value={challanNo}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        // setChallanNo(e.target.value);
                        // setData([]);
                      }}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    disabled={data && data.length > 0}
                    onClick={loadSizeList}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>

            {/* {totalDisplay && (
              <div className="form-row justify-content-md-end ">
                <div className="col-md-3">
                  <div className="row form-group">
                    <label className="col-md-8  control-label p-0">
                      Is Final:
                    </label>
                    <div className="col-lg-4">
                      <input
                        style={{ height: "20px", width: "20px" }}
                        type="checkbox"
                        id="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        onChange={handelChangeProductionComplete}
                        disabled={
                          data.length > 0
                            ? data[0].IsFinal == 0
                              ? false
                              : true
                            : false
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row  bg-info p-2 mr-5 ">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Select a time:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="time"
                        style={inputStyle}
                        name="inputtime"
                        id="inputtime"
                        value={inputtime}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setInputtime(e.target.value);
                          setSubmitBtnEnDis(false);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row  bg-info p-2 mr-5 ">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">Total IssueQty:</label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalIssueQty}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )} */}
          </div>
        </div>
      </div>

      {data.length > 0 ? (
        <div>
          {/* <Grid container spacing={1}>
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
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    // height: 10,
                    // width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center"
                  },
                  maxBodyHeight: "300px",

                  //selection: true,
                }}
              />
            </Grid>
          </Grid> */}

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

          {totalIssue == false ? (
            <div>
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={(e) => {
                        setSubmitBtnEnDis(true);
                        postAllData();
                      }}
                      disabled={submitBtnEnDis}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
      <React.Fragment>
        <Modal
          show={shadewiseQtyShow}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
          size="lg"
          centered
        >
          <Modal.Header
            // style={{ backgroundColor: "rgb(5 140 17)" }}
            className="bg-info"
            onClick={(e) => setShadewiseQtyShow(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Shade Wise Quantity Entry</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* <div className="modal-dialog modal-dialog-scrollable"> */}

            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <div className="row col-md-5 pt-2 m-0">
                        <div className="col-md-4 text-left ">
                          <label className="control-label">Shade</label>
                        </div>
                        <div className="col-md-8 ">
                          <input
                            type="text"
                            style={inputStyle}
                            id="shadeName"
                            name="shadeName"
                            placeholder="Enter Shade "
                            value={shadeName}
                            //ref={register}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              setShadeName(e.target.value);
                            }}
                          />
                          {/* {errors.fabricItem && (
                          <span style={{ color: "hotpink" }}>
                            {errors.fabricItem.message}
                          </span>
                        )} */}
                        </div>
                      </div>
                      <div className="row col-md-5 pt-2 m-0">
                        <div className="col-md-6 text-left ">
                          <label className="control-label">Issue Qty</label>
                        </div>
                        <div className="col-md-6 ">
                          <input
                            type="number"
                            style={inputStyle}
                            id="shadeIssueQty"
                            name="shadeIssueQty"
                            placeholder="Enter Issue Qty"
                            value={shadeIssueQty}
                            //ref={register}
                            ref={register({ required: true })}
                            onChange={(e) => {
                              setShadeIssueQty(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                      <div className="row col-md-2 p-0 m-0">
                        <button
                          // disabled={btnShowHide}
                          id="btnAddNew"
                          className="btn bg-primary text-white"
                          style={{
                            padding: "7px",
                            //,marginRight: "45px",
                          }}
                          type="button"
                          onClick={handleRowAdd}
                        >
                          <i className="fa fa-plus-circle"></i>Add New
                        </button>
                      </div>
                    </div>
                    {shadewiseData && shadewiseData.length > 0 && (
                      <>
                        <div className="row mt-5">
                          <Grid container spacing={1}>
                            <Grid item xs={12}>
                              <MaterialTable
                                columns={Qtycolumns}
                                title="Packing Details"
                                icons={tableIcons}
                                // data={data.shadeData}
                                data={shadewiseData}
                                style={{
                                  boxShadow: "none",
                                  whiteSpace: "pre",
                                  overflowY: "auto",
                                  textOverflow: "ellipsis",
                                  overflow: "hidden",
                                }}
                                localization={{
                                  toolbar: {
                                    exportCSVName: "Export Excel",
                                    exportPDFName: "Export PDF",
                                  },
                                }}
                                options={{
                                  showTitle: false,
                                  search: false,
                                  toolbar: false,
                                  // download: false,
                                  exportButton: true,
                                  exportAllData: true,
                                  paging: false,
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
                                  // row: {
                                  //   transition: "all 300ms ease 0s",
                                  //  backgroundColor: "white",
                                  //  color: "black",
                                  //  opacity: "6.2 !important",
                                  // },

                                  maxBodyHeight: 400,
                                  actionsColumnIndex: -1,
                                  addRowPosition: "last",
                                }}
                                editable={{
                                  // onRowAdd: (newData) =>
                                  //   new Promise((resolve, reject) => {
                                  //     setTimeout(() => {
                                  //       //handleRowAdd(newData, resolve);
                                  //     }, 10);
                                  //   }),
                                  // onRowUpdate: (newData, oldData) =>
                                  //   new Promise((resolve, reject) => {
                                  //     setTimeout(() => {
                                  //       handleRowUpdate(newData, oldData, resolve);
                                  //       resolve();
                                  //     }, 10);
                                  //   }),
                                  onRowDelete: (deleteData) =>
                                    new Promise((resolve, reject) => {
                                      setTimeout(() => {
                                        handleRowDelete(deleteData, resolve);
                                        resolve();
                                      }, 700);
                                    }),
                                }}
                              />
                            </Grid>
                          </Grid>
                        </div>

                        {/* <div className="mt-3 col-md-12 text-center">
                          <button
                            // disabled={btnShowHide}
                            id="btnAddNew"
                            className="btn bg-primary text-white text-center"
                            style={{
                              padding: "7px",
                              //,marginRight: "45px",
                            }}
                            type="button"
                            // onClick={postShadewiseQty}
                          >
                            <i className="fa fa-save"></i>Submit
                          </button>
                        </div> */}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            {/* <Button variant="primary" onClick={postFabricItem}>
              Save
            </Button> */}

            <Button variant="danger" onClick={handleClose}>
              Close
            </Button>

            {/* <Button variant="danger" onClick={resetFabricItemForm}>
              Reset
            </Button> */}
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default CreateSewingLineEntry;
