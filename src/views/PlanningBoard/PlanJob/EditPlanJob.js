import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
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
import { round } from "lodash";
// require("./styles2.css");

function EditPlanJob() {
  const history = useHistory();
  const { Id } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
      resolver: yupResolver({ stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [checkRatioData, setCheckRatioData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [disableSubmit, setdisableSubmit] = useState(false);
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [workhr, setWorkhr] = useState(0);
  const [effeciency, setEffeciency] = useState(75);
  const [manPower, setManPower] = useState(48);
  const [learningCurve, setlearningCurve] = useState(null);
  const [selectedlearningCurve, setSelectelearningCurve] = useState({
    label: "",
    value: "",
  });
  const [captypeGroup, setCaptypeGroup] = useState(null);
  const [selectedCaptypeGroup, setSelectedCaptypeGroup] = useState({
    label: "",
    value: "",
  });

  const [masterId, setMasterId] = useState(null);
  const [smv, setSMV] = useState(0);
  const [planned, setPlanned] = useState(0);

  const [mcNo, setMcNo] = useState(0);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [percent, setPercent] = useState(0);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [unitValue, setUnitValue] = useState(null);
  const [selectedUnit, setSelecteUnit] = useState({
    label: "",
    value: "",
  });

  const [poOption, setpoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  // const [data, setData] = useState([]);
  const [data, setData] = useState([]);
  const [selectedPOList, setSelectedPOList] = useState([]);

  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [jobNo, setjobNo] = useState("");
  const [pph, setPPH] = useState(0);
  const [quantity, setQuantity] = useState(null);
  const [pcddate, setPcddate] = useState(null);
  const [producationEndDate, setProducationEndDate] = useState(null);

  const [orderTypeOption, setOrderTypeOption] = useState(null);
  const [selectedOrderType, setSelectedOrderType] = useState({
    label: "",
    value: "",
  });

  // const schema = Yup.object().shape({
  //     id: Yup.string(),
  //     fromdate: Yup.string().required("Please Select"),
  //     closedate: Yup.string().required("Please Select"),
  //     holiDayTypeid: Yup.object().shape({
  //         value: Yup.string().required("Please Select"),
  //     }),
  //     dayid: Yup.object().shape({
  //         label: Yup.string(),
  //     }),

  //     isproductionday: Yup.bool(),
  // });

  const getUnit = () => {
    // setSelecteUnit({ label: '', value: '' })
    // setUnitValue(null)
    return instance.post(`Common/get_plan_unit`).then((res) => {
      setUnitValue(res.data.res);
    });
  };
  const calculatePPH = (mp, eff) => {
    var pph =
      (parseInt(mp) * (parseInt(eff) / parseInt(100)) * parseInt(60)) /
      parseInt(smv);
    console.log("PPH will be " + Math.ceil(pph));
    setPPH(Math.ceil(pph));
  };

  const getColor = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `Common/get_po_color_by_buyer_season_style/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const getSMV = (val) => {
    var style = selectedStyle.value;
    setSMV(0);
    return instance
      .post(`Planning_unit/style_smv_by_operation/${
        encodeURIComponent(style)}/${
          encodeURIComponent(val)}`)
      .then((res) => {
        setSMV(res.data.res[0].smv);
      });
  };

  const loadPoOptions = (val) => {
    return instance
      .post(
        `Common/PObyBuyerSeasonStyle/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(val)}`
      )
      .then((res) => {
        setpoOption(res.data.res);
      });
  };

  useEffect(() => {
    // loadBuyerOptions();
    // loadYear();
    masterById(Id);
  }, [Id]);

  const masterById = (Id) => {
    return instance.post(`Planning_unit/get_job_by_id/${
      encodeURIComponent(Id)}`).then((res) => {
      var result = JSON.parse(res.data.res);
      // var result =  JSON.parse(res.data.res);
      setMasterId(result[0].jobId);
      setjobNo(result[0].jobtitle);
      setSMV(result[0].SMV);
      setPercent(result[0].AddQtyPctg);
      setQuantity(result[0].JobQty);
      setPPH(result[0].PPH);
      setPlanned(result[0].IsPlanned);
      setMcNo(result[0].NoOfMachine);
      setPcddate(result[0].pcddate);
      setWorkhr(result[0].workinghour);
      setManPower(result[0].Manpower);
      setEffeciency(result[0].Effeciency);
      setProducationEndDate(result[0].shipdate);
      setSelectelearningCurve({
        label:
          result[0].learningCurve == undefined ? 0 : result[0].learningCurve,
        value:
          result[0].learningCurveId == undefined
            ? 0
            : result[0].learningCurveId,
      });
      // setSelecteYear({ label: result[0].Year == undefined ? 0 : result[0].Year, value: result[0].Year == undefined ? 0 : result[0].Year });
      setSelectedCaptypeGroup({
        label:
          result[0].capTypeGroup == undefined ? "" : result[0].capTypeGroup,
        value:
          result[0].capTypeGroup == undefined ? "" : result[0].capTypeGroup,
      });
      setSelectedBuyer({ label: result[0].buyer, value: result[0].BuyerId });

      setSelectedBrand({
        label: result[0].BrandName,
        value: result[0].BrandId,
      });

      setSelectedSeason({ label: result[0].season, value: result[0].SeasonId });
      setSelectedStyle({
        label: result[0].style == undefined ? "" : result[0].style,
        value: result[0].StyleId == undefined ? 0 : result[0].StyleId,
      });
      setSelectedOperation({
        label: result[0].Operation,
        value: result[0].OperationId,
      });
      setSelectedColor({
        label: result[0].jobColor,
        value: result[0].jobColor,
      });

      setSelectedOrderType({
        label: result[0].OrderTypeName,
        value: result[0].OrderId,
      });

      loadYear();
      loadBuyerOptions();
      loadLearningCurve();
      handleChangeBuyer(result[0].BuyerId);
      getUnit();

      instance
        .post(
          `Common/get_po_operation_by_buyer_season_style/${
            encodeURIComponent(result[0].BuyerId)}/${
              encodeURIComponent(result[0].SeasonId)}/${
                encodeURIComponent(result[0].StyleId)}`
        )
        .then((res) => setOperationValue(res.data.res));

      instance
        .post(
          `Common/getStyleBuyerSeason/${
        encodeURIComponent(result[0].BuyerId)}/${
        encodeURIComponent(result[0].SeasonId)}`)
        .then((res) => setStyleOption(res.data.res));

      instance
        .post(
          `Common/get_po_color_by_buyer_season_style/${
            encodeURIComponent(result[0].BuyerId)}/${
              encodeURIComponent(result[0].SeasonId)}/${
                encodeURIComponent(result[0].StyleId)}/${
                  encodeURIComponent(result[0].OperationId)}`
        )
        .then((res) => {
          setColorOption(res.data.res);
        });

      var list = [];
      var list2 = [];
      result.forEach((element) => {
        if (element.jobdetailid > 0) {
          element.tableData = { checked: true };

          list.push(element);
          list2.push(element);
        } else {
          element.tableData = { checked: false };

          list.push(element);
        }
      });
      if (list.length > 0) {
        setData(list);
        setSelectedPOList(list2);
      }
    });
  };

  const loadLearningCurve = () => {
    return instance.post("Common/get_learning_curve").then((res) => {
      setlearningCurve(res.data.res);
    });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadYear = () => {
    return instance.post("Common/GetYear").then((res) => {
      setYearValue(res.data.res);
      var currentYear = new Date().getFullYear();

      res.data.res.filter((element) => {
        if (element.label == currentYear) {
          setSelecteYear({ label: element.label, value: element.value });
        }
      });
    });
  };

  const onChangeTest = (props, newVal) => {
    var qty = 0;
    // qty = quantity + (parseInt(newVal) - parseInt(prev));
    if (
      props.tableData.checked == true &&
      props.extqty >= parseInt(props.planned) + parseInt(newVal)
    ) {
      var prvQty = props.takeQty;

      qty = quantity + (parseInt(newVal) - parseInt(prvQty));

      setQuantity(qty);
    }
  };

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

  const loadStyleOptions = (val) => {
    return instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(val)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const checkMasterData = () => {
    if (
      selectedFloor.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label &&
      selectedColor.label &&
      selectedYear.label &&
      pph &&
      mcNo
    ) {
      return true;
    } else {
      return false;
    }
  };

  const checkDetailsData = () => {
    if (data.length > 0) {
      data.forEach((data) => {
        if (data.tableData.checked) {
          setdetailsData(true);
        }
      });
    }
  };
  const activeFindButton = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value &&
      selectedYear.label &&
    
      pph &&
      mcNo
    ) {
      return true;
    } else {
      return false;
    }
  };

  function calbill(date) {
    const [day, month, year] = date.split("-");
    const dateObj = { month, day, year };
    //console.log('dateObj:', dateObj);
    return year + "-" + month + "-" + day;
  }


  const SendDataToHo = (Jobid) => {
    debugger
    if(Jobid){
      return instance
      .post(`PlanningDashboard/get_planned_po_list_by_planid_for_ho/${Jobid}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
      });
    }
  
  };

  const postAllData = () => {
    if (selectedPOList.length > 0) {
      var shipdateArray = [];
      var pcdArray = [];
      selectedPOList.forEach((element) => {
        shipdateArray.push(element.shipdate);
        pcdArray.push(element.pcddate);
      });

      const shipDate = shipdateArray.reduce((acc, date) => {
        return acc && new Date(acc) < new Date(date) ? acc : date;
      }, "");
      const pcdDate = pcdArray.reduce((acc, date) => {
        return acc && new Date(acc) < new Date(date) ? acc : date;
      }, "");

      // checkDetailsData();
      // var pcdDate = selectedPOList.reduce(function (prev, curr) {
      //     return prev.pcddate < curr.pcddate ? prev : curr
      // });

      // var shipDate = selectedPOList.reduce(function (prev, curr) {
      //     return prev.shipdate < curr.shipdate ? prev : curr
      // });

      const masterData = {};

      masterData.id = masterId;
      masterData.splitRef = "";
      masterData.jobtitle = jobNo;
      // masterData.year = selectedYear.label;
      masterData.year = 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.styleName = selectedStyle.label;

      masterData.operationid = selectedOperation.label;
      masterData.color = selectedColor.value;
      masterData.smv = smv;
      masterData.jobqty = quantity;
      masterData.addqtypctg = parseInt(percent);
      masterData.pcd = pcdDate; //calbill(pcdDate.pcddate);

      masterData.prodenddate = calbill(shipDate); //calbill(shipDate.shipdate);
      masterData.pph = parseInt(pph);
      masterData.noofmachine = parseInt(mcNo);
      masterData.isplanned = 0;
      masterData.capTypeId =
        selectedCaptypeGroup.label == "" ? "" : selectedCaptypeGroup.label;
      masterData.active = 1;
      masterData.learningCurveID = selectedlearningCurve.value;
      masterData.effeciency = parseInt(effeciency);
      masterData.manpower = parseInt(manPower);
      masterData.workingHour = parseFloat(workhr);

      masterData.isapproved = 0;
      masterData.splitStatus = 0;
      masterData.ischeck = 1;
      masterData.brandid = selectedBrand.value ? selectedBrand.value : 0;

      console.log("Master Data" + masterData);

      var PodetailsData = []
      if (data.length > 0) {
        data.forEach((data) => {

          if (data.tableData.checked || data.jobdetailid > 0) {
            PodetailsData.push({ id:
                    data.jobdetailid == undefined
                      ? 0
                      : data.jobdetailid,
                  jobid: masterId,
                  styleId: data.JdStyleId,
                  style: data.style,
                  pono: data.po,
                  color: data.color,
                  sizeId: data.sizeId,
                  sizeName: data.sizeName,
                  qty:  parseInt(data.takeQty),
                  pcd: data.pcddate,
                  shipdate: data.shipdate,
                  buydate: data.buydate,
                  protoNo: data.ProtoNo,
                  setCode: data.setCode,
                  itemNumber: data.itemNumber ? data.itemNumber : "",
                  orderId: data.OrderId,
                  destinationPlace: data.destinationPlace,
                  deliveryPlace: data.deliveryPlace,

                  active: data.tableData.checked ? 1 : 0,
                  userid: globalValue.userid,
                  adloginid: globalValue.adloginid,
            })    
          } 
          })
        }


      const ratioData = {};

      const master = { ...masterData, ...globalValue };
      var len = data.length - 1;
      if (data[0].pcddate == data[len].pcddate) {
        if (activeFindButton() && parseInt(quantity) > 0) {
          instance
            .post("Planning_unit/Pp_Jobs_Insert", JSON.stringify(master))
            .then((res) => {
              if (res.data.res === "Duplicate found") {
                toast.error("Duplicate Found");
              } else {
                setMasterId(parseInt(res.data.res));
              //  toast.success(`Successfully Saved`);
              }

              if (PodetailsData.length > 0 && parseInt(res.data.res)>0) {

                var fdata = {
                  detailData : PodetailsData,
                  jobid: parseInt(res.data.res),
                  ...globalValue,
                };


                instance
                .post("Planning_unit/Pp_Jobs_PO_Bulk_Insert", JSON.stringify(fdata))
                .then((res) => {
                    var result = res.data.res
                    if(result == 'Successfully Updated'){
                      toast.success(result)
                      SendDataToHo(masterId);
                      var delayInMilliseconds = 1500;
           
                        setTimeout(function () {
                        
                    history.push("/planning/job-list");
                    resetForm();
                        }, delayInMilliseconds);

                    
                    

                    }else{
                      toast.error('Cannot Save Data');
                    }
                })
                .catch((error) => console.log(error));

              } else {
                toast.error(`Details data not found AND NOT SAVED`);
              }

              // if (data.length > 0) {
              //   data.forEach((data) => {
              //     if (data.tableData.checked || data.jobdetailid > 0) {
              //       instance
              //         .post(
              //           "Planning_unit/Pp_Jobs_PO_Insert",
              //           JSON.stringify({
              //             id:
              //               data.jobdetailid == undefined
              //                 ? 0
              //                 : data.jobdetailid,
              //             jobid: masterId,
              //             styleId: data.JdStyleId,
              //             pono: data.po,
              //             color: data.color,
              //             sizeId: data.sizeId,
              //             sizeName: data.sizeName,
              //             qty:  parseInt(data.takeQty),
              //             pcd: data.pcddate,
              //             shipdate: data.shipdate,
              //             buydate: data.buydate,
              //             protoNo: data.ProtoNo,
              //             setCode: data.setCode,
              //             itemNumber: data.itemNumber ? data.itemNumber : "",
              //             orderId: data.orderId,
              //             destinationPlace: data.destinationPlace,
              //             deliveryPlace: data.deliveryPlace,

              //             active: data.tableData.checked ? 1 : 0,
              //             userid: globalValue.userid,
              //             adloginid: globalValue.adloginid,
              //           })
              //         )
              //         .then((res) => {
              //           history.push("/planning/job-list");
              //           resetForm();
              //         });
              //     }
              //   });

              //   SendDataToHo(masterId);
              // } else {
              //   toast.error(`Details data not found`);
              // }


            });

          // } else {
          // toast.error("Data not saved");
        }
      } else {
        confirmAlert({
          customUI: ({ onClose }) => {
            return (
              <div className="alert alert-success">
                <h1>Are you sure?</h1>
                <p>There are miltiple ship date. Would you like to save it?</p>
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    if (activeFindButton() && parseInt(quantity) > 0) {
                      instance
                        .post(
                          "Planning_unit/Pp_Jobs_Insert",
                          JSON.stringify(master)
                        )
                        .then((res) => {
                          if (res.data.res === "Duplicate found") {
                            toast.error("Duplicate Found");
                          } else {
                            setMasterId(parseInt(res.data.res));
                            toast.success(`Successfully Saved`);
                          }

                          if (PodetailsData.length > 0 && parseInt(res.data.res)>0) {

                            var fdata = {
                              detailData : PodetailsData,
                              jobid: parseInt(res.data.res),
                              ...globalValue,
                            };
            
            debugger
                            instance
                            .post("Planning_unit/Pp_Jobs_PO_Bulk_Insert", JSON.stringify(fdata))
                            .then((res) => {
                                var result = res.data.res
                                if(result == 'Successfully Updated'){
                                  toast.success(result)
                                  SendDataToHo(masterId);
                                  var delayInMilliseconds = 1500;
           
                                  setTimeout(function () {
                                   
                              history.push("/planning/job-list");
                              resetForm();
                                  }, delayInMilliseconds);

                                
            
                                }else{
                                  toast.error('Cannot Save Data');
                                }
                            })
                            .catch((error) => console.log(error));
            
                          } else {
                            toast.error(`Details data not found AND NOT SAVED`);
                          }
                          
                          // if (data.length > 0) {
                           

                          //   data.forEach((data) => {
                          //     if (
                          //       data.tableData.checked ||
                          //       data.jobdetailid > 0
                          //     ) {
                          //       instance
                          //         .post(
                          //           "Planning_unit/Pp_Jobs_PO_Insert",
                          //           JSON.stringify({
                          //             id:
                          //               data.jobdetailid == undefined
                          //                 ? 0
                          //                 : data.jobdetailid,
                          //             jobid: masterId,
                          //             styleId: data.JdStyleId,
                          //             pono: data.po,
                          //             color: data.color,
                          //             sizeId: data.sizeId,
                          //             sizeName: data.sizeName,
                          //             qty:
                          //             parseInt(data.takeQty),
                          //             pcd: data.pcddate,
                          //             shipdate: data.shipdate,
                          //             buydate: data.buydate,
                          //             protoNo: data.ProtoNo,
                          //             setCode: data.setCode,
                          //             itemNumber: data.itemNumber
                          //               ? data.itemNumber
                          //               : "",
                          //             orderId: data.orderId,
                          //             destinationPlace: data.destinationPlace,
                          //             deliveryPlace: data.deliveryPlace,
                          //             active: data.tableData.checked ? 1 : 0,
                          //             userid: globalValue.userid,
                          //             adloginid: globalValue.adloginid,
                          //           })
                          //         )
                          //         .then((res) => {
                          //           history.push("/planning/job-list");
                          //           resetForm();
                          //         });
                          //     }
                          //   });
                          //   SendDataToHo(masterId);
                          // } else {
                          //   toast.error(`Details data not found`);
                          // }


                        });
                    } else {
                      toast.error("Data not saved");
                    }

                    onClose();
                  }}
                >
                  Yes, Save it!
                </button>
              </div>
            );
          },
        });
      }
    } else {
      toast.error("Please select a PO");
    }
  };

  // const handleRowClick = (row, data, ndata)=>{
  //      console.log("Row Clicked"+row + data + ndata)
  // }

  const parcentCalculate = (e) => {
    setPercent(e.target.value);
    var pval =
      (quantity / 100) * parseInt(e.target.value == "" ? 0 : e.target.value);
    setQuantity(quantity + pval);
  };

  debugger;
  const handleSelectChange = (row) => {
    var totalQty = 0;
    row.forEach((element) => {
      if (element.tableData.checked == true) {
        // totalQty += parseInt(element.planned) + parseInt(element.takeQty);
        totalQty += parseInt(element.takeQty);

        // + (parseInt(element.unplanned) / 100) * parseInt(percent);
      }
      //  row[0].unplanned = 500;
    });
    setQuantity(Math.ceil(totalQty));
    setSelectedPOList(row);
    console.log(data);
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Style",
      field: "Style",
    },

    {
      title: "PO",
      field: "po",
    },

    {
      title: "Color",
      field: "color",
    },

    {
      title: "Size",
      field: "sizeName",
    },

    {
      title: "Order Qty",
      field: "qty",
    },
    {
      title: "Qty Extra %",
      field: "extqty",
    },

    {
      title: "Planned Qty",
      field: "planned",
    },

    {
      title: "Take Qty",
      field: "takeQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.takeQty}
            min="0"
            step="1"
            max="100"
            // type="number"
            // style={inputStyle}
            // // defaultValue={(props.takeQty)}
            // value={(props.takeQty)}

            onChange={(e) => {
              //   if (parseInt(e.target.value) <= props.extqty) {
              debugger;
              if (
                (parseInt(e.target.value) + parseInt(props.planned)) <=
                parseInt(props.extqty)

                // ( (parseInt(props.unplanned) + parseInt(props.planned)) <= parseInt(props.extqty))
                // && (parseInt(e.target.value) <= parseInt(props.extqty) )
               

              ) {
                onChangeTest(props, parseInt(e.target.value));

                data.forEach((element) => {
                  if (element.tableData.id === props.tableData.id) {
                    element.takeQty = parseInt(e.target.value);
                    element.unplanned =
                      parseInt(props.extqty) -
                      (parseInt(e.target.value) + parseInt(props.planned));
                   
                  
                  }
                });
                setData((data) => [...data]);
              } else {
                props.takeQty = parseInt(props.takeQty);
                onChangeTest(props, parseInt(props.takeQty));
                setData((data) => [...data]);

                toast.error(
                  "Unplanned value cannot be more than total quantity"
                );
                return;
              }
            }}
          />
        );
      },
    },

    {
      title: "Unplanned Qty",
      field: "unplanned",
    },
    {
      title: "Ship Date",
      field: "shipdate",
    },
    {
      title: "PCD Date",
      field: "pcddate",

      render: (props, olddata) => {
        return (
          <input
            type="date"
            style={inputStyle}
            name="pcddate"
            id="pcddate"
            defaultValue={props.pcddate}
            onChange={(e) => {
              props.pcddate = e.target.value;
            }}
            ref={register}
          />
        );
      },
    },
    {
      title: "Buy Date",
      field: "buydate",
    },
    {
      title: "Proto No",
      field: "ProtoNo",
    },
    {
      title: "Set Code",
      field: "setCode",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    setColorOption(null);
    setMasterId(null);
    setSelectedColor({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });
    setSelectelearningCurve({ label: "", value: "" });
    setlearningCurve(null);
    setjobNo(" ");
    setSMV(0);
    setPercent(0);
    setQuantity(0);
    setPPH(0);
    setMcNo(0);
    setData([]);
    loadBuyerOptions();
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
            <div
              className="form-row"
              style={{
                backgroundColor: "#a9a89d",
                paddingTop: "10px",
                paddingBottom: "0px",
              }}
            >
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Job No:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="jobNo"
                        value={jobNo == undefined ? "" : jobNo}
                        onChange={(e) => {
                          setjobNo(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      SMV:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="smv"
                        min="0"
                        step="0.01"
                        value={smv == undefined ? 0 : smv}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setSMV(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      PPH:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="pph"
                        value={pph == undefined ? 0 : pph}
                        onChange={(e) => {
                          setPPH(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Total Qty:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="quantity"
                        value={quantity == undefined ? 0 : quantity}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row  pt-2">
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
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          isDisabled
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Brand:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);

                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                          isDisabled
                        />
                      )}
                      name="brand"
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
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled
                          />
                        )}
                        // name="season"
                        // control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Cap Type :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={captypeGroup}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCaptypeGroup({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(
                                selectedSeason.value,
                                e.value,
                                0
                              );
                              setStyleOption([]);
                              setSelectedStyle([]);
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });
                              setData([]);
                            }}
                            value={{
                              value: selectedCaptypeGroup.value,
                              label: selectedCaptypeGroup.label,
                            }}
                            isDisabled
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
                    <label className="control-label required">Style:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          defaultValue={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              handleChangeStyle(val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedPo({ label: "", value: "" }),
                              setpoOption([])

                              // loadPoOptions(val.value),
                            )
                          }
                          value={{
                            label:
                              selectedStyle.label == undefined
                                ? ""
                                : selectedStyle.label,
                            value:
                              selectedStyle.value == undefined
                                ? 0
                                : selectedStyle.value,
                          }}
                          isDisabled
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
                              getColor(val.value),
                              getSMV(val.value),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                          isDisabled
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
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              })
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.label : "",
                          }}
                          isDisabled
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
                      Learning Curve:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={learningCurve}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectelearningCurve({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedlearningCurve.value,
                            label: selectedlearningCurve.label,
                          }}
                          isDisabled={planned === 0 ? false : true}
                        />
                      )}
                      name="learningCurve"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      No Of M/C:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="mcNo"
                        min="0"
                        step="0.01"
                        value={mcNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setMcNo(e.target.value);
                        }}
                        disabled={planned === 0 ? false : true}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Order Type:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={orderTypeOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedOrderType({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedOrderType.value,
                            label: selectedOrderType.label,
                          }}
                          isDisabled
                        />
                      )}
                      name="orderType"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="form-row">
                        <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            MP:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                // readOnly
                                                type="text"
                                                style={inputStyle}
                                                name="manPower"
                                                min="0"
                                                step="0.01"
                                                value={manPower}
                                                ref={register({ required: true })}
                                                onChange={(e) => {
                                                    setManPower(e.target.value)
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Extra %:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                // readOnly={data.length == 0 ? false : true}

                                                type="number"
                                                style={inputStyle}
                                                id="percent"
                                                name="percent"
                                                min="0"
                                                max="100"
                                                step="0.01"
                                                value={percent}
                                                ref={register({ required: true })}
                                                onChange={parcentCalculate
                                                  
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Effeciency %:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                // readOnly
                                                type="text"
                                                style={inputStyle}
                                                name="effeciency"
                                                min="0"
                                                step="0.01"
                                                value={effeciency}
                                                ref={register({ required: true })}
                                                onChange={(e) => {
                                                    setEffeciency(e.target.value)
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>





                        </div> */}

            <div
              className="form-row"
              style={{
                backgroundColor: "rgb(95 184 193 / 50%)",
                paddingTop: "10px",
                paddingBottom: "0px",
              }}
            >
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      MP:
                    </label>
                    <div className="col-md-7">
                      <input
                        // readOnly
                        type="text"
                        style={inputStyle}
                        name="manPower"
                        min="0"
                        step="0.01"
                        value={manPower}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          calculatePPH(e.target.value, effeciency);
                          setManPower(e.target.value);
                        }}
                        disabled={planned === 0 ? false : true}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Work.Hr:
                    </label>
                    <div className="col-md-7">
                      <input
                        // readOnly
                        type="number"
                        style={inputStyle}
                        name="workhr"
                        min="0"
                        step="0.01"
                        value={workhr}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setWorkhr(e.target.value);
                        }}
                        disabled={planned === 0 ? false : true}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Extra %:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        // readOnly={data.length == 0 ? false : true}
                        type="number"
                        style={inputStyle}
                        id="percent"
                        name="percent"
                        min="0"
                        max="100"
                        step="0.01"
                        value={percent}
                        ref={register({ required: true })}
                        onChange={
                          // parcentCalculate
                          (e) => {
                            setPercent(e.target.value);
                          }
                        }
                        disabled={planned === 0 ? false : true}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Effeciency %:
                    </label>
                    <div className="col-md-7">
                      <input
                        // readOnly
                        type="text"
                        style={inputStyle}
                        name="effeciency"
                        min="0"
                        step="0.01"
                        value={effeciency}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          calculatePPH(e.target.value, manPower);
                          setEffeciency(e.target.value);
                        }}
                        disabled={planned === 0 ? false : true}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      No Of M/C:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="mcNo"
                        min="0"
                        step="0.01"
                        value={mcNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setMcNo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>

      {/* <Grid container spacing={1}>
                <Grid item xs={12}>

                    <MaterialTable
                        title="Po List"
                       
                        onSelectionChange={handleSelectChange}
                        columns={columns}
                        data={data}
                        icons={tableIcons}
                        options={{
                            paging: false,
                            headerStyle: {
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#066791",
                                color: "#fff",
                                fontSize: "10px",
                            },
                            maxBodyHeight: "300px",

                            selection: true,
                        }}
                    />




                </Grid>

            </Grid> */}

      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title="Po List"
            onSelectionChange={handleSelectChange}
            columns={columns}
            data={data}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              overflowX: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              selection: true,
              showTitle: false,
              toolbar: true,
              search: true,
              paging: false,

              headerStyle: {
                position: "static",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",

                height: 10,
                width: 10,
                fontSize: "12px",
                overflow: "hidden",
                textAlign: "center",
              },
              cellStyle: {
                backgroundColor: "#05AABE",
                color: "#fff",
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
              maxBodyHeight: "300px",
              overflowY: "inherit",
              overflowX: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid>

      <div>
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <button
                className="btn btn-primary"
                onClick={postAllData}
                disabled={planned === 0 ? false : true}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
              </button>
              <button className="btn btn-danger" onClick={backToList}>
                <i className="fa fa-repeat"> </i> Reset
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
    </>
  );
}
export default EditPlanJob;
