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
import makeAnimated from "react-select/animated";
// require("./styles2.css");

function CreatePlanJob() {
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
  const [orderGroupOption, setOrderGroupOption] = useState(null);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [selectedOrderList, setSelectedOrderList] = useState([]);

  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [checkRatioData, setCheckRatioData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [orderTypeOption, setOrderTypeOption] = useState(null);
  const [selectedOrderType, setSelectedOrderType] = useState({
    label: "",
    value: "",
  });

  const [captypeGroup, setCaptypeGroup] = useState(null);
  const [selectedCaptypeGroup, setSelectedCaptypeGroup] = useState({
    label: "",
    value: "",
  });

  const [dateType, setDateType] = useState([
    { value: 1, label: "ShipDate" },
    { value: 2, label: "PCD" },
  ]);
  const [selectedDateType, setSelectedDateType] = useState({
    label: dateType[0].label ? dateType[0].label : "",
    value: dateType[0].value ? dateType[0].value : "",
  });

  const [disableSubmit, setdisableSubmit] = useState(false);

  const [masterId, setMasterId] = useState(null);
  const [smv, setSMV] = useState(0);
  const [styleSearchCode, setStyleSearchCode] = useState("");
  const [effeciency, setEffeciency] = useState(75);
  const [manPower, setManPower] = useState(48);
  const [mcNo, setMcNo] = useState(48);

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStyleList, setSelectedStyleList] = useState(null);
  const [selectedStyleNameList, setSelectedStyleNameList] = useState(null);

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [percent, setPercent] = useState(3);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [learningCurve, setlearningCurve] = useState(null);
  const [selectedlearningCurve, setSelectelearningCurve] = useState({
    label: "",
    value: "",
  });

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
  const [pph, setPPH] = useState(null);
  const [workhr, setWorkhr] = useState(10);
  const [quantity, setQuantity] = useState(null);
  const [pcddate, setPcddate] = useState(null);
  const [producationEndDate, setProducationEndDate] = useState(null);

  const [fromdate, setFromDate] = useState();
  const [todate, setToDate] = useState();
  const handelFromDateChange = (e) => {
    setFromDate(e.target.value);
    console.clear();
  };

  const handelToDateChange = (e) => {
    setToDate(e.target.value);
    console.clear();
  };

  const getUnit = () => {
    setSelecteUnit({ label: "", value: "" });
    setUnitValue(null);
    return instance.post(`Common/get_plan_unit`).then((res) => {
      setUnitValue(res.data.res);
    });
  };

  const getColor = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    // var style = selectedStyle[0].value;
    var style = selectedStyleList;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `Common/get_po_color_by_buyer_season_style/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const handleChangeOperation = (val) => {
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle[0].value;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `Common/get_order_group/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setOrderGroupOption(res.data.res);
      });
  };

  const getSMV = (val) => {
    var style = selectedStyle[0].value;
    setSMV(0);
    return instance
      .post(
        `Planning_unit/style_smv_by_operation/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        if (res.data.res.length > 0) {
          setSMV(res.data.res[0].smv == undefined ? 0 : res.data.res[0].smv);
        } else {
          setSMV(0);
        }
      });
  };

  const loadPoOptions = (val) => {
    return instance
      .post(
        `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => {
        setpoOption(res.data.res);
      });
  };

  useEffect(() => {
    loadBuyerOptions();

    // GetReqNo();
    loadYear();
    loadLearningCurve();
    getUnit();
  }, []);

  const loadPoList = () => {
    debugger;
    setSelectedDateType({
      label: dateType[0].label ? dateType[0].label : "",
      value: dateType[0].value ? dateType[0].value : "",
    });
    reset({ fromdate: null, todate: null });
    if (activeFindButton()) {
      setData([]);
      var buyerid = selectedBuyer.value;
      var seasonid = selectedSeason.value;
      // var styleid = selectedStyle.value;

      var operationid = selectedOperation.label;
      var color = selectedColor.value == "" ? 0 : selectedColor.value;
      var percent2 = parseInt(percent);
      var captype = selectedCaptypeGroup.value ? selectedCaptypeGroup.value : 0;
      var orderTypeId = selectedOrderType.value ? selectedOrderType.value : "0";

      var styleid = selectedStyle.map(function (item) {
        return item["value"];
      });

      var styleName = selectedStyle.map(function (item) {
        return item["label"];
      });

      var styleGrp = styleid.toString();
      var styleNameGrp = styleName.toString();
      setSelectedStyleList(styleGrp);
      setSelectedStyleNameList(styleNameGrp);

      var pph =
        (parseInt(manPower) *
          (parseInt(effeciency) / parseInt(100)) *
          parseInt(60)) /
        parseFloat(smv);
      console.log("PPH will be " + Math.ceil(pph));
      setPPH(Math.ceil(pph));

      return instance
        .post(
          `Planning_unit/get_po_list_by_buyer_season_style/${encodeURIComponent(
            buyerid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
            styleGrp
          )}/${encodeURIComponent(operationid)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(captype)}/${encodeURIComponent(
            percent2
          )}/${encodeURIComponent(orderTypeId)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setjobNo(result[0].jobtitle);
            setPcddate(result[0].pcddate);
            setProducationEndDate(result[0].shipdate);
            var list = [];
            result.forEach((element) => {
              // if(element.unplanned>0){
              if (
                element.extqty +
                  (element.PolyMissingQty ? element.PolyMissingQty : 0) >
                element.planned
              ) {
                list.push(element);
              }
            });
            if (list.length > 0) {
              setData(list);
            } else {
              toast.warn(`Job Already Created for all PO`);
            }
          } else {
            toast.warn(`No data Found`);
          }
        });
    } else {
      toast.error(`Please Fill all the required field`);
    }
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
  function convertdate(date) {
    var data = date.split("-");
    return data[2] + "-" + data[1] + "-" + data[0];
  }
  const impactonList = () => {
    if (fromdate && todate) {
      if (Date.parse(fromdate) > Date.parse(todate)) {
        toast.error("From Date Can not be greater than  ToDate...!!!");
        return false;
      } else {
        var array = [];
        if (selectedDateType.value === 1) {
          data.forEach((element) => {
            if (
              new Date(convertdate(element.shipdate)) >= new Date(fromdate) &&
              new Date(convertdate(element.shipdate)) <= new Date(todate)
            ) {
              array.push(element);
            }
          });
        } else {
          data.forEach((element) => {
            if (
              new Date(element.pcddate) >= new Date(fromdate) &&
              new Date(element.pcddate) <= new Date(todate)
            ) {
              array.push(element);
            }
          });
        }
        setData(array);
        setData((prevMovies) => [...array]);
      }
    } else {
      toast.error("Please Select All Required Fields...!!!");
    }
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

  const loadLearningCurve = () => {
    return instance.post("Common/get_learning_curve").then((res) => {
      setlearningCurve(res.data.res);
    });
  };

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedOrderType({ label: "", value: "" });
    setOrderTypeOption([]);
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;
    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
    instance
      .post(
        `Common/get_job_order_type/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOrderTypeOption(res.data.res));
  };

  // const loadStyleOptions = (ses, cap, search) => {
  //   debugger;
  //   var season = ses == undefined || ses == "" ? 0 : ses;
  //   var captype = cap == undefined || cap == "" ? 0 : cap;
  //   return instance
  //     .post(
  //       `Common/get_style_buyer_season_captype/${selectedBuyer.value}/${season}/${captype}/${search}`
  //     )
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const loadStyleOptions = (ses, cap, search) => {
    debugger;
    var season = ses == undefined || ses == "" ? 0 : ses;
    var captype = cap == undefined || cap == "" ? 0 : cap;
    var brandId = selectedBrand.value ? selectedBrand.value : 0;

    return instance
      .post(
        `Common/get_job_style_buyer_season_captype/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          captype
        )}/${encodeURIComponent(search)}/${encodeURIComponent(brandId)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadCaptypeOptions = (val) => {
    return instance
      .post(
        `Common/get_capType_group_by_buyer_season/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => setCaptypeGroup(res.data.res));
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
    debugger;
    if (
      selectedlearningCurve.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle[0].value &&
      selectedOperation.value &&
      selectedYear.label &&
      percent &&
      mcNo &&
      effeciency &&
      manPower &&
      smv
    ) {
      return true;
    } else {
      return false;
    }
  };

  function calbill(date) {
    const [day, month, year] = date.split("-");
    const dateObj = { month, day, year };

    return year + "-" + month + "-" + day;
  }

  const SendDataToHo = (Jobid) => {
    debugger;
    if (Jobid) {
      return instance
        .post(`PlanningDashboard/get_planned_po_list_by_planid_for_ho/${Jobid}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
        });
    }
  };

  const postAllData = () => {
    var styleid = selectedStyle.map(function (item) {
      return item["value"];
    });
    if (selectedPOList.length > 0) {
      // checkDetailsData();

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

      const masterData = {};
      masterData.id = 0;
      masterData.splitRef = "";
      masterData.jobtitle = jobNo;
      masterData.year = 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyleList;
      masterData.styleName = selectedStyleNameList;

      masterData.operationid = selectedOperation.label;
      masterData.color = selectedColor.label;
      masterData.smv = smv;
      masterData.jobqty = quantity;
      masterData.addqtypctg = parseInt(percent);
      masterData.pcd = pcdDate;
      masterData.prodenddate = shipDate;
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
      masterData.isCheck = 0;
      masterData.brandid = selectedBrand.value ? selectedBrand.value : 0;

      var PodetailsData = [];

      selectedPOList.forEach((elem) => {
        if (elem.tableData.checked) {
          PodetailsData.push({
            id: 0,
            jobid: 0,
            styleId: elem.StyleId,
            style: elem.Style,
            pono: elem.po,
            color: elem.color,
            sizeId: elem.sizeId,
            sizeName: elem.sizeName,
            qty: elem.takeQty,
            pcd: elem.pcddate,
            shipdate: elem.shipdate,
            buydate: elem.buydate,
            protoNo: elem.ProtoNo,
            setCode: elem.setCode,
            itemNumber: elem.itemNumber ? elem.itemNumber : "",
            orderId: elem.orderId,
            destinationPlace: elem.destinationPlace,
            deliveryPlace: elem.deliveryPlace,
            active: 1,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });

      console.log("Master Data" + masterData);

      const ratioData = {};
      var jobmasterid = 0;
      const master = { ...masterData, ...globalValue };
      var len = selectedPOList.length - 1;
      if (selectedPOList[0].pcddate == selectedPOList[len].pcddate) {
        if (activeFindButton() && parseInt(quantity) > 0) {
          instance
            .post("Planning_unit/Pp_Jobs_Insert", JSON.stringify(master))
            .then((res) => {
              if (res.data.res === "Duplicate found") {
                toast.error("Duplicate Found");
              } else {
                setMasterId(parseInt(res.data.res));
                jobmasterid = parseInt(res.data.res);
                // toast.success(`Successfully Saved`);
              }

              if (PodetailsData.length > 0 && parseInt(res.data.res) > 0) {
                var fdata = {
                  detailData: PodetailsData,
                  jobid: parseInt(res.data.res),
                  ...globalValue,
                };

                debugger;
                instance
                  .post(
                    "Planning_unit/Pp_Jobs_PO_Bulk_Insert",
                    JSON.stringify(fdata)
                  )
                  .then((res) => {
                    var result = res.data.res;
                    if (result == "Successfully Saved") {
                      toast.success(result);

                      SendDataToHo(jobmasterid);
                      resetForm();
                    } else {
                      toast.error("Cannot Save Data");
                    }
                  })
                  .catch((error) => console.log(error));

                // selectedPOList.forEach((elem) => {
                //   if (elem.tableData.checked) {
                //     debugger;
                //     instance
                //       .post(
                //         "Planning_unit/Pp_Jobs_PO_Insert",
                //         JSON.stringify({
                //           id: 0,
                //           jobid: parseInt(res.data.res),
                //           styleId: elem.StyleId,
                //           pono: elem.po,
                //           color: elem.color,
                //           sizeId: elem.sizeId,
                //           sizeName: elem.sizeName,
                //           qty: elem.takeQty,
                //           pcd: elem.pcddate,
                //           shipdate: elem.shipdate,
                //           buydate: elem.buydate,
                //           protoNo: elem.ProtoNo,
                //           setCode: elem.setCode,
                //           itemNumber: elem.itemNumber ? elem.itemNumber : "",
                //           orderId: elem.orderId,
                //           destinationPlace: elem.destinationPlace,
                //           deliveryPlace: elem.deliveryPlace,
                //           active: 1,
                //           userid: globalValue.userid,
                //           adloginid: globalValue.adloginid,
                //         })
                //       )
                //       .then((res) => {
                //         setData((prevMovies) => []);
                //         resetForm();
                //       });
                //   }
                // });
              } else {
                toast.error(`Details data not found AND NOT SAVED`);
              }
            });
        } else {
          toast.error("Data not saved");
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
                            jobmasterid = parseInt(res.data.res);
                            //  toast.success(`Successfully Saved`);
                          }
                          // if (selectedPOList.length > 0) {
                          //   selectedPOList.forEach((elem2) => {
                          //     if (elem2.tableData.checked) {
                          //       instance
                          //         .post(
                          //           "Planning_unit/Pp_Jobs_PO_Insert",
                          //           JSON.stringify({
                          //             id: 0,
                          //             jobid: parseInt(res.data.res),
                          //             styleId: elem2.StyleId,
                          //             pono: elem2.po,
                          //             color: elem2.color,
                          //             sizeId: elem2.sizeId,
                          //             sizeName: elem2.sizeName,
                          //             qty: elem2.takeQty,
                          //             pcd: elem2.pcddate,
                          //             shipdate: elem2.shipdate,

                          //             buydate: elem2.buydate,
                          //             protoNo: elem2.ProtoNo,
                          //             setCode: elem2.setCode,
                          //             itemNumber: elem2.itemNumber
                          //               ? elem2.itemNumber
                          //               : "",
                          //             orderId: elem2.orderId,
                          //             destinationPlace: elem2.destinationPlace,
                          //             deliveryPlace: elem2.deliveryPlace,

                          //             active: 1,
                          //             userid: globalValue.userid,
                          //             adloginid: globalValue.adloginid,
                          //           })
                          //         )
                          //         .then((res) => {
                          //           setData((prevMovies) => []);
                          //           resetForm();
                          //         });
                          //     }
                          //   });

                          //   SendDataToHo(parseInt(res.data.res));
                          // } else {
                          //   toast.error(`Details data not found`);
                          // }

                          if (
                            PodetailsData.length > 0 &&
                            parseInt(res.data.res) > 0
                          ) {
                            var fddata = {
                              detailData: PodetailsData,
                              jobid: parseInt(res.data.res),
                              ...globalValue,
                            };

                            debugger;
                            instance
                              .post(
                                "Planning_unit/Pp_Jobs_PO_Bulk_Insert",
                                JSON.stringify(fddata)
                              )
                              .then((res) => {
                                var result = res.data.res;
                                if (result == "Successfully Saved") {
                                  toast.success(result);
                                  SendDataToHo(jobmasterid);
                                  resetForm();
                                } else {
                                  toast.error("Cannot Save Data");
                                }
                              })
                              .catch((error) => console.log(error));
                          } else {
                            toast.error(`Details data not found and not saved`);
                          }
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
      toast.error("Please Select a PO");
    }
  };

  // const handleRowClick = (row, data, ndata)=>{
  //      console.log("Row Clicked"+row + data + ndata)
  // }

  // const parcentCalculate = (e) => {
  //     setPercent(e.target.value)
  //     var pval = (quantity / 100) * parseInt(e.target.value == "" ? 0 : e.target.value)
  //     setQuantity(quantity + pval)
  // }

  const handleSelectChange = (row) => {
    var totalQty = 0;
    row.forEach((element) => {
      debugger;
      if (element.tableData.checked == true) {
        totalQty += parseInt(element.takeQty);
        //   + (parseInt(element.unplanned) / 100) * parseInt(percent);
      }
    });
    setQuantity(Math.ceil(totalQty));
    setSelectedPOList(row);
    console.log(selectedPOList);
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });

    setSelectedStyle([]);
    setStyleOption(null);
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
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
      title: "Poly Kill Qty",
      field: "PolyMissingQty",
      render: (rowData) =>
        rowData.PolyMissingQty ? rowData.PolyMissingQty : "",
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
            onChange={(e) => {
              if (
                parseInt(e.target.value) <=
                props.extqty +
                  parseInt(props.PolyMissingQty ? props.PolyMissingQty : 0)
              ) {
                onChangeTest(props, parseInt(e.target.value));

                data.forEach((element) => {
                  if (element.tableData.id === props.tableData.id) {
                    element.takeQty = parseInt(e.target.value);
                    element.unplanned =
                      parseInt(props.extqty) +
                      parseInt(
                        props.PolyMissingQty ? props.PolyMissingQty : 0
                      ) -
                      (parseInt(e.target.value) + parseInt(props.planned));
                  }
                });
                setData((data) => [...data]);
              } else {
                props.takeQty = parseInt(props.takeQty);
                onChangeTest(props, parseInt(props.takeQty));
                // data.forEach(element => {
                //   if(element.tableData.id===props.tableData.id){
                //     element.takeQty = parseInt(0);
                //      element.unplanned = (parseInt(props.extqty) - (parseInt(0) + parseInt(props.planned)))
                //   }
                // });
                setData((data) => [...data]);

                toast.error(
                  "Unplanned value cannot be more than total quantity"
                );
                // return;
              }
            }}
          />
        );
      },
    },

    {
      title: "Unplanned Qty",
      field: "unplanned",
      // render: (props, olddata) => {
      //   return (
      //     <input

      //       type="number"

      //       style={inputStyle}

      //       defaultValue={(props.extqty - props.planned)}
      //       onChange={(e) => {

      //         if (parseInt(e.target.value) <= props.extqty) {
      //           props.unplanned = parseInt(e.target.value);

      //         } else {
      //           toast.error(
      //             "Unplanned value cannot be more than total quantity"
      //           );
      //           return;

      //         }

      //       }}
      //     />
      //   );
      // },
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
  ];

  const resetForm = (e) => {
    // e.preventDefault();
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
    setSelectelearningCurve({ label: "", value: "" });
    setCaptypeGroup(null);
    setSelectedCaptypeGroup({ label: "", value: "" });

    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });

    setSelecteUnit({ label: "", value: "" });
    // setlearningCurve(null);
    setjobNo(" ");
    setSMV(0);
    setPercent(3);
    setQuantity(0);
    setPPH(0);
    setMcNo(48);
    setPPH(0);
    setManPower(48);
    setWorkhr(10);
    setEffeciency(75);
    // setMcNo(0);
    setData([]);
    setStyleSearchCode("");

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
              style={{ backgroundColor: "#a9a89d", paddingTop: "10px" }}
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
                        value={jobNo}
                        // disabled
                        // defaultValue={jobNo}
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
                        value={smv}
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
                        value={pph}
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
                        value={quantity}
                        ref={register({ required: true })}
                        // onChange={(e)=>{
                        //     setQuantity(e.target.value)
                        // }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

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
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            handleChangeBuyer(e.value);
                            loadBrand(e.value);

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle([]);
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });
                            setData([]);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Brand:</label>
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

                            setSelectedStyle([]);
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });
                            setData([]);
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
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
                              loadStyleOptions(e.value, 0, 0);
                              loadCaptypeOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle([]);
                              setCaptypeGroup([]);
                              setSelectedCaptypeGroup({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });
                              setData([]);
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
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-3">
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
                                                            setpoOption([]),

                                                            loadPoOptions(val.value),
                                                            setData([])
                                                        )
                                                    }
                                                    value={{
                                                        label: selectedStyle.label,
                                                        value: selectedStyle.value,
                                                    }}
                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                        />
                                    </div>
                                </div>
                            </div> */}
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Style Search:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="styleSearchCode"
                        value={styleSearchCode}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setSelectedStyle([]);
                          setStyleSearchCode(e.target.value);
                          loadStyleOptions(
                            selectedSeason.value,
                            selectedCaptypeGroup.value,
                            e.target.value
                          );
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            // styles={{
                            //   menu: (provided) => ({
                            //     ...provided,
                            //     zIndex: 99999,
                            //   }),
                            // }}

                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={styleOption ? styleOption : []}
                            value={selectedStyle}
                            components={animatedComponents}
                            styles={{
                              clearIndicator: ClearIndicatorStyles,
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            onChange={(e) => {
                              if (e) {
                                // setSelectedStyleList(null)
                                setSelectedStyle(e);
                                var styleid = e.map(function (item) {
                                  return item["value"];
                                });
                                var styleGrp = styleid.toString();
                                setSelectedStyleList(styleGrp);
                                handleChangeStyle(styleGrp);
                                setSMV(0);
                                setData([]);
                              } else {
                                setSelectedStyle([]);
                                setData([]);
                                setSMV(0);
                                setSelectedOrderType({ label: "", value: "" });
                                setOrderTypeOption([]);
                              }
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
                              handleChangeOperation(val.value),
                              getColor(val.label),
                              getSMV(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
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

              {/* <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Order Group :</label>
                                            <div className="col-md-7">
                                                <Controller
                                                    control={control}
                                                    name="size"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            isMulti
                                                            isClearable
                                                            className="basic-multi-select"
                                                            classNamePrefix="select"
                                                            options={orderGroupOption ? orderGroupOption : []}
                                                            value={selectedOrderGroup}
                                                            components={animatedComponents}
                                                            styles={{ clearIndicator: ClearIndicatorStyles }}
                                                            onChange={(e) => {
                                                                if (e) {
                                                                    setSelectedOrderGroup(e);
                                                                } 
                                                                else {
                                                                    setSelectedOrderGroup([])
                                                                }
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div> */}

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
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.label : "",
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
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
                        />
                      )}
                      name="learningCurve"
                      control={control}
                    />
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
                        />
                      )}
                      name="orderType"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>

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
                        type="number"
                        style={inputStyle}
                        name="manPower"
                        min="0"
                        step="0.01"
                        value={manPower}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setManPower(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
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
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Extra %:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly={data.length == 0 ? false : true}
                        type="number"
                        style={inputStyle}
                        // id="percent"
                        name="percent"
                        max="100"
                        min="0"
                        step="0"
                        value={percent}
                        ref={register({ required: true })}
                        // onChange={

                        //   (e) => {
                        //     setPercent( parseInt(e.target.value));
                        //   }
                        // }
                        onChange={(e) => {
                          setPercent(e.target.value);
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
                      Effeciency %:
                    </label>
                    <div className="col-md-7">
                      <input
                        // readOnly
                        type="number"
                        style={inputStyle}
                        name="effeciency"
                        min="0"
                        step="0.01"
                        value={effeciency}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setEffeciency(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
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
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button className="btn btn-primary" onClick={loadPoList}>
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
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

              {/* <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button className="btn btn-primary" onClick={loadPoList}>
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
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
              </div> */}
            </div>
          </div>
          {data.length > 0 ? (
            <div
              className="card-body"
              style={{ backgroundColor: "white", paddingTop: ".5px" }}
            ></div>
          ) : null}
          {data.length > 0 ? (
            <div
              className="form-row"
              style={{
                backgroundColor: "#a9a89d",
                paddingTop: "5px",
                height: "46px",
              }}
            >
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Date Type :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="dateType"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={dateType}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedDateType({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedDateType.value,
                              label: selectedDateType.label,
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
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fromdate}
                      value={fromdate || ""}
                      onChange={handelFromDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      defaultValue={todate}
                      name="todate"
                      id="todate"
                      value={todate || ""}
                      onChange={handelToDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <button
                      id="Search"
                      type="button"
                      className="btn btn-info"
                      onClick={impactonList}
                      data-placement="top"
                      title="Search"
                    >
                      <i className="fa fa-bolt"></i>
                      Impact
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {data.length > 0 ? (
        <div>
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
                  overflowX: "auto",
                  overflowY: "auto",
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
                  maxBodyHeight: "2000px",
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
                    disabled={masterId}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                  {/* <button className="btn btn-danger" onClick={resetForm}>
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
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
export default CreatePlanJob;
