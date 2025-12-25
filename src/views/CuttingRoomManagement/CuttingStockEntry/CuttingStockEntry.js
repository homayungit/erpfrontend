import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";

function CuttingStockEntry() {
  const animatedComponents = makeAnimated();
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

  const schema = Yup.object().shape({
    id: Yup.string(),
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

  const [iserror, setIserror] = useState(false);

  const [detailsData, setdetailsData] = useState(false);

  const [checkRatioData, setCheckRatioData] = useState(false);

  const [errorMessages, setErrorMessages] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [isFinal, setIsFinal] = useState(null);
  const [cutDate, setCutDate] = useState(null);

  const [total, setTotal] = useState(0);

  const [totalOrder, setTotalOrder] = useState(0);

  const [totalPlanned, setTotalPlanned] = useState(0);

  const [totalCutting, setTotalCutting] = useState(0);

  const [totalBalance, setTotalBalance] = useState(0);

  const [layQty, setLayQty] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [jobList, setJobList] = useState(null);
  const [selectedJob, setSelectedJob] = useState({ label: "", value: "" });

  const [cuttingNo, setcuttingNo] = useState(null);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [yearValue, setYearValue] = useState(null);

  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [totalQuantity, setTotalQuantity] = useState(0);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [data, setData] = useState([]);

  const [viewData, setViewData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [patternNumber, setPatternNumber] = useState("");
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [cutno, setCutNo] = useState(null);

  const [cutdate, setdate] = useState(null);

  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(null);
  const [width, setWidth] = useState(null);

  const [length, setLength] = useState(null);

  const [sizeOption, setSizeOption] = useState(null);

  const [markerNo, setMarkerNo] = useState(null);

  const [markerDate, setMarkerDate] = useState(null);

  const [markerBy, setmMrkerBy] = useState(null);

  const [efficiency, setEfficiency] = useState(null);

  const [markerNote, setMarkerNote] = useState(null);

  const [rowNumber, setRowNumber] = useState(0);

  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });

  const [fabricColorOption, fabricColorValue] = useState(null);
  const [selectedfabricColor, setSelectefabricColor] = useState([]);

  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);

  const [selectedfabricColorNameList, setSelectedfabricColorNameList] =
    useState(null);

  const [fromdate, setFromDate] = useState(null);

  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const [masterId, setMasterId] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const globalValue = useContext(GlobalValue);

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadColorOptions = (val) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    return instance
      .post(
        `Common/get_color_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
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
        setPoOption(res.data.res);
      });
  };
  const getColor = (val) => {
    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(`Laycutting/get_color_by_po/${encodeURIComponent(val)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const getSizeList = (val) => {
    // setSelectedColor({label:'',value:''})
    setSizeOption(null);
    return instance.post(`Laycutting/get_size_by_po/${val}`).then((res) => {
      setSizeOption(res.data.res);
    });
  };

  useEffect(() => {
    GetMasterByID();
  }, [Id]);

  const handelChangeJob = (jobid) => {
    debugger;
    instance
      .post(
        `Laycutting/get_cut_cutting_entry_by_masterid/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(jobid)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(result);
        if (result == null) {
          setData([]);
          toast.error("No Data Found !!!");
        } else {
          setMasterId(result[0].LayProdMasterId);
          setData(result);

          var totalQuantity = 0;
          debugger;
          result.map(function (e) {
            totalQuantity += parseInt(e.qty ? e.qty : 0);
          });
          setTotalQuantity(totalQuantity);
          setTotalDisplay(true);
        }
      });
  };

  const GetMasterByID = async () => {
    await instance
      .post(`Laycutting/get_jobtitle_by_laymasterid/${encodeURIComponent(Id)}`)
      .then((res) => {
        setJobList(res.data.res);
      });

    await instance
      .post(
        `Laycutting/get_Cut_Lay_Prod_Size_Ratio_by_masterid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        debugger;
        setIsFinal(result[0].isFinal);
        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        //setdate(result[0].cutdate);
        setCutDate(result[0].cutdate);
        settableNo(result[0].tableno);
        setCutBy(result[0].cutBy);
        setWidth(result[0].width);
        setLength(result[0].length);
        setLayQty(result[0].layqty);
        setcuttingNo(result[0].cuttingNo);

        setSelecteCompany({
          label: result[0].companyName,
          value: result[0].companyid,
        });
        setSelecteFloor({
          label: result[0].floorName,
          value: result[0].floorid,
        });
        setSelecteYear({ label: result[0].yearname, value: result[0].year });
        setSelectedBuyer({
          label: result[0].buyer,
          value: result[0].buyerid,
        });
        setSelectedSeason({
          label: result[0].seasonName,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].styleName,
          value: result[0].styleid,
        });

        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });

        setPatternNumber(result[0].patternNumber);

        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });
        setSelectefabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });
        setSelectefabricColor({
          label: result[0].fabricColor,
          value: result[0].fabricColor,
        });

        setViewData(result[0].details);
        setSizeOption(result[0].ratio);

        var ratioTotal = 0;
        var totalOrder = 0;
        var totalPlanned = 0;
        var totalCutting = 0;
        var totalBalance = 0;

        result[0].ratio.map(function (e) {
          ratioTotal += parseInt(e.Ratio);

          totalOrder += parseInt(e.orderQty);
          totalPlanned += parseInt(e.plannedQty);
          totalCutting += parseInt(e.cuttingQty);
          totalBalance += parseInt(e.balanceQty);
        });
        setTotal(ratioTotal);
        setTotalOrder(totalOrder);
        setTotalPlanned(totalPlanned);
        setTotalCutting(totalCutting);
        setTotalBalance(totalBalance);

        result[0].ratio.forEach((element) => {
          element.TotalcuttingQty = element.cuttingQty;
          element.TotalBalanceQty = element.balanceQty;
          element.ratio = null;
        });

        instance.post("Common/GetYear").then((res) => {
          setYearValue(res.data.res);
        });

        instance
          .post(`Common/GetDropDownBuyer`)
          .then((res) => setBuyerOption(res.data.res));

        instance
          .post(`Common/GetDropDownCompany`)
          .then((res) => setCompanyValue(res.data.res));

        instance
          .post(
            `Common/getFloorByCompany/${encodeURIComponent(
              result[0].companyid
            )}`
          )
          .then((res) => setFloor(res.data.res));

        instance
          .post(
            `Common/buyerwiseseason/${encodeURIComponent(result[0].buyerid)}`
          )
          .then((res) => setSeason(res.data.res));

        instance
          .post(
            `Common/getStyleBuyerSeason/${encodeURIComponent(
              result[0].buyerid
            )}/${encodeURIComponent(result[0].seasonid)}`
          )
          .then((res) => setStyleOption(res.data.res));

        instance
          .post(
            `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
              result[0].buyerid
            )}/${encodeURIComponent(result[0].seasonid)}/${encodeURIComponent(
              result[0].styleid
            )}`
          )
          .then((res) => {
            setPoOption(res.data.res);
          });

        instance
          .post(
            `Laycutting/get_color_by_po/${encodeURIComponent(result[0].po)}`
          )
          .then((res) => {
            setColorOption(res.data.res);
          });
      });
  };

  const postAllData = () => {
    setIsDisabled(true);
    if (parseInt(masterId) > 0 && data.length > 0) {
      var stockList = [];
      data.forEach((d) => {
        stockList.push({
          orderId: d.OrderId || 0,
          id: d.Id || 0,
          layprodmasterid: masterId,
          po: d.po,
          color: d.Color,
          size: d.Size,
          qty: d.qty,
          pcd: d.PCD,
          shipdate: d.ShipDate,
          buydate: d.BuyDate,
          protoNo: d.ProtoNo,
          setCode: d.SetCode,
          itemNumber: d.ItemNumber,
          jobsPoId: d.JobsPoId,
          destinationPlace: d.DestinationPlace,
          deliveryPlace: d.DeliveryPlace,
          active: d.active || 1,
          jobid: selectedJob.value,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });
      instance
        .post("Laycutting/CuttingStockEntry", JSON.stringify(stockList))
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            toast.success(`Successfully Saved !`);
            // instance.post(
            //   `Laycutting/Cutting_Stock_Send_To_Kafka/${encodeURIComponent(
            //     masterId
            //   )}/${encodeURIComponent(selectedJob.value)}`
            // );
            setTimeout(function () {
              backToList();
            }, 1000);
          } else {
            setIsDisabled(false);
            toast.error(`Failed to Save !`);
          }
        })
        .catch(() => {
          setIsDisabled(false);
          toast.error("Something went wrong!");
        });
    } else {
      setIsDisabled(false);
      toast.error(`Details data not found`);
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },

    {
      title: "PO NO",
      field: "po",
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "ORDER QTY",
      field: "ORDERQTY",
    },
    {
      title: "PLAN QTY",
      field: "PLANQTY",
    },
    {
      title: "TOTAL STOCK",
      field: "TOTALSTOCK",
    },
    {
      title: "JOB TOTAL",
      field: "JOBTOTALSTOCK",
    },
    {
      title: "P. KILLED QTY",
      field: "KilledQty",
    },
    {
      title: "P. MISSING QTY",
      field: "MissingQty",
    },
    {
      title: "QTY",
      field: "qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.qty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              data.forEach((element) => {
                debugger;
                if (isFinal === 1) {
                  if (element.tableData.id === props.tableData.id) {
                    if (
                      parseInt(globalValue.userid) !== 130 &&
                      parseInt(globalValue.userid) !== 131
                    ) {
                      if (props.MissingQty > 0 || props.KilledQty > 0) {
                        if (
                          parseInt(e.target.value) + props.JOBTOTALSTOCK >
                          props.PLANQTY + props.MissingQty + props.KilledQty
                          // props.ORDERQTY + props.MissingQty + props.KilledQty
                        ) {
                          props.qty =
                            // props.ORDERQTY +
                            // props.MissingQty +
                            // props.KilledQty -
                            // (props.PLANQTY +
                            //   // (props.PLANQTY - props.JOBTOTALSTOCK));
                            props.PLANQTY -
                            props.JOBTOTALSTOCK +
                            (props.MissingQty + props.KilledQty);
                          // props.qty =
                          //   props.MissingQty +
                          //   props.KilledQty +
                          //   props.PLANQTY -
                          //   (props.JOBTOTALSTOCK +
                          //     (props.PLANQTY - props.ORDERQTY));
                          toast.warning(
                            "JOB TOTAL + INPUT QTY > (PLANQTY-JOBTOTALSTOCK) + MISSING QTY + KILLED QTY"
                          );
                        } else {
                          element.qty = parseInt(e.target.value);
                        }
                      } else {
                        if (
                          parseInt(e.target.value) + props.JOBTOTALSTOCK >
                          props.PLANQTY + props.MissingQty + props.KilledQty
                        ) {
                          props.qty = props.PLANQTY - props.JOBTOTALSTOCK;

                          toast.warning(
                            "Job Total Can't Greater than Plan Qty"
                          );
                        } else {
                          element.qty = parseInt(e.target.value);
                        }
                      }
                    } else {
                      element.qty = parseInt(e.target.value);
                    }
                  }
                } else {
                  if (element.tableData.id === props.tableData.id) {
                    element.qty = parseInt(e.target.value);
                  }
                }
              });

              var total = 0;
              data.forEach((e) => {
                var vQty = e.qty ? e.qty : 0;

                total = parseInt(total) + parseInt(vQty);
              });

              setTotalQuantity(parseInt(total));
            }}
          />
        );
      },
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "PCD",
      field: "PCD",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
  ];

  const resetForm = () => {
    setData([]);
    GetMasterByID();
    setTotalQuantity(null);
    setTotalDisplay(false);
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
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Company: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={company ? company : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //setSizeOption(null),

                              loadFloor(val.value),
                              setSelecteCompany({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedCompany.label,
                            value: selectedCompany.value,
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
                    <label className="control-label"> Floor: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={floor ? floor : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              //setSizeOption(null),

                              setSelecteFloor({
                                label: val.label,
                                value: val.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedFloor.label,
                            value: selectedFloor.value,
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
                    <label className="control-label">Buyer:</label>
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
                            setSizeOption(null);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedPo([]);
                            setPoOption(null);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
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

                              setSelectedPo([]);
                              setPoOption(null);
                              setSizeOption(null);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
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
                    <label className="control-label">Style:</label>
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
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              setSelectedPo([]),
                              setPoOption(null),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setSizeOption(null)
                            )
                          }
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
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
                    <label className="control-label">Operation:</label>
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
                              //handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              loadColorOptions(val.label),

                              setSelectedPo([]),
                              setPoOption(null),
                              setColorOption([]),

                              setSelectedColor([])
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                          isDisabled
                        />
                      )}
                      // rules={{ required: "Please Select" }}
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
                                value: val.value,
                              }),
                              loadPoOptions(val.label),

                              setSelectedPo([]),
                              setPoOption(null),
                              setSizeOption(null)
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.value : "",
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
                    <label className="control-label">PO No:</label>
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              }),

                              getColor(val.label),
                              getSizeList(val.label)
                            )
                          }
                          value={{
                            label: selectedPo ? selectedPo.label : "",
                            value: selectedPo ? selectedPo.label : "",
                          }}
                          isDisabled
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Width (Inch):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={width}
                        onChange={(e) => {
                          setWidth(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Lay QTY:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLayQty(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Cutting No:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="cuttingNo"
                        min="0"
                        step="0.01"
                        value={cuttingNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setcuttingNo(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">By:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="cutBy"
                        min="0"
                        step="0.01"
                        value={cutBy}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setCutBy(e.target.value);
                        }}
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
                    <label className="control-label"> Fabric Item: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="fabricItem"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={fabricItemOption ? fabricItemOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //loadFloor(val.value),
                              setSelectefabricItem({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedfabricItem.label,
                            value: selectedfabricItem.value,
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Fabric Color:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="fabricColorCode"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={fabricColorOption ? fabricColorOption : []}
                            value={selectedfabricColor}
                            components={animatedComponents}
                            onChange={(e) => {
                              if (e) {
                                debugger;
                                setSelectefabricColor(e);
                                var fabricColor = e.map(function (item) {
                                  return item["label"];
                                });
                                var fabricColorGrp = fabricColor.toString();
                                setSelectedfabricColorList(fabricColorGrp);
                              } else {
                                setSelectefabricColor([]);
                              }
                            }}
                            isDisabled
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
                    <label className="col-md-4 control-label">
                      Pattern Number:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={patternNumber ? patternNumber : ""}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          // setLayQty(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Cutting Date:</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      readOnly
                      type="date"
                      style={inputStyle}
                      name="cutDate"
                      id="cutDate"
                      value={cutDate ? cutDate : ""}
                      onChange={(e) => {
                        setCutDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> Job: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={jobList ? jobList : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              // setSelecteFloor({ label: "", value: "" }),
                              // setFloor(null),
                              handelChangeJob(val.value),
                              setSelectedJob({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedJob.label,
                            value: selectedJob.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              {totalDisplay && (
                <div className="form-group col-md-3">
                  <div className="row  bg-info p-2 mr-5 ">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Total Qty:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalQuantity}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="form-group col-md-6">
                <div className="pull-left" style={{ marginRight: "1.5em" }}>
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
      {data.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="Po List"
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
                    padding: "0px 15px 0px",
                  },
                  cellStyle: {
                    padding: "0px 15px 0px",
                  },
                  maxBodyHeight: "600px",

                  // selection: true,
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
                    disabled={isDisabled}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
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
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
export default CuttingStockEntry;
