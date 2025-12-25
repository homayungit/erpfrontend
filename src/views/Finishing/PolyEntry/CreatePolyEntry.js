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
import $ from "jquery";
import jwt_decode from "jwt-decode";

function CreatePolyEntry() {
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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;

  const [masterId, setMasterId] = useState(null);
  const [smv, setSMV] = useState(0);
  const [todaysProduction, setToDaysProduction] = useState(false);
  const [totalIssue, setTotalIssue] = useState(false);
  const [challanNo, setChallanNo] = useState(null);
  const [inputtime, setInputtime] = useState(null);

  const globalValue = useContext(GlobalValue);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });

  const [polyFloorOption, setPolyFloorOption] = useState([]);
  const [selectedPolyCompany, setSelectedPolyCompany] = useState({
    label: "",
    value: "",
  });
  const [selectedPolyFloor, setSelectedPolyFloor] = useState({
    label: "",
    value: "",
  });

  const [polyStatus] = useState([
    {
      label: "Full Poly",
      value: "Full Poly",
    },
    {
      label: "Without Accessories",
      value: "Without Accessories",
    },
  ]);

  const [selectedPolyStatus, setSelectedPolyStatus] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState([null]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [totalIssueQty, setTotalIssueQty] = useState(0);
  const [totalMissingQty, setTotalMissingQty] = useState(0);
  const [checkTotalIssueQty, setCheckTotalIssueQty] = useState(0);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [operationValue, setOperationValue] = useState(null);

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

  const [currentDate, setCurrentDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);

  const [jobs, setJobs] = useState([]);
  const [selectedJobs, setSelectedJobs] = useState({
    label: "",
    value: "",
  });

  const [selectedPo, setSelectedPo] = useState(null);
  const [poOption, setPoOption] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);

  const [polyTypeOption, setPolyTypeOption] = useState([]);
  const [selectedPolyType, setSelectedPolyType] = useState({
    label: "",
    value: "",
  });

  const [ppcRejectTypeOption, setPpcRejectTypeOption] = useState([]);
  const [selectedPpcRejectType, setSelectedPpcRejectType] = useState({
    label: "",
    value: "",
  });

  const [selectedSetCode, setSelectedSetCode] = useState({
    label: "",
    value: "",
  });

  const [selectedPpcRejectList, setSelectedPpcRejectList] = useState(null);
  const [submitBtnEnDis, setSubmitBtnEnDis] = useState(false);

  const [hourOption, setHourOption] = useState(null);
  const [selectedHour, setSelectedHour] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    getPolyDate();
    loadPolyType();
    loadPpcRejectType();
    loadHour();
    loadCompany();
  }, []);

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
    setCurrentDate(today);
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent(userId)}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadPolyFloor = (companyid) => {
    //debugger
    instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setPolyFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadBuyerOptions = (floorName) => {
    var companyId = selectedCompany.value;

    instance
      .post(
        `PolyPackCommon/get_ppc_buyer/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyer = value;

    instance
      .post(
        `PolyPackCommon/get_ppc_season/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var date = fromdate;
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyer = selectedBuyer.value;

    instance
      .post(
        `PolyPackCommon/get_ppc_style/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;
    var operation = 0;

    instance
      .post(
        `PolyPackCommon/get_ppc_po/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadPolyType = () => {
    instance
      .post(`PolyEntry/get_poly_type`)
      .then((res) => setPolyTypeOption(res.data.res));
  };

  const loadPpcRejectType = () => {
    instance
      .post(`PolyEntry/get_poly_ppc_reject_type`)
      .then((res) => setPpcRejectTypeOption(res.data.res));
  };

  const loadHour = () => {
    return instance
      .post(`Common/get_production_hour`)
      .then((res) => setHourOption(res.data.res));
  };

  const GetPolyInput = () => {
    ////debugger
    if (
      selectedBuyer.value == null ||
      selectedBuyer.value == undefined ||
      selectedBuyer.value == ""
    ) {
      setToDaysProduction(false);
      setTotalIssue(true);
    } else {
      setToDaysProduction(true);
      setTotalIssue(false);
    }

    var date = fromdate;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = 0;
    var po = selectedPoList ? selectedPoList : 0;
    var PpcCompany = selectedCompany.value;
    var PpcFloor = selectedFloor.label;
    var hourId = selectedHour.value;
    var PolyCompany = selectedPolyCompany.value;
    var PolyFloor = selectedPolyFloor.label;
    var polyStatus = selectedPolyStatus.label;

    debugger;
    if (
      fromdate &&
      buyer &&
      season &&
      style &&
      hourId &&
      PpcCompany &&
      PpcFloor &&
      PolyCompany &&
      PolyFloor &&
      polyStatus
    ) {
      return instance
        .post(
          `PolyEntry/get_poly_input/${encodeURIComponent(
            date
          )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
            season
          )}/${encodeURIComponent(style)}/${encodeURIComponent(
            operation
          )}/${encodeURIComponent(po)}/${encodeURIComponent(
            PpcCompany
          )}/${encodeURIComponent(PpcFloor)}/${encodeURIComponent(
            hourId
          )}/${encodeURIComponent(PolyCompany)}/${encodeURIComponent(
            PolyFloor
          )}`
        )
        .then((res) => {
          if (res.data.res) {
            setSubmitBtnEnDis(false);

            ////debugger
            var result = JSON.parse(res.data.res);

            var totalissueqty = 0;
            var vTotalMissingQty = 0;

            result.map(function (e) {
              totalissueqty += parseInt(e.polyEntry);
              vTotalMissingQty += parseInt(e.PolyMissingQty);
            });

            setTotalIssueQty(totalissueqty ? totalissueqty : 0);
            setTotalMissingQty(vTotalMissingQty ? vTotalMissingQty : 0);
            setCheckTotalIssueQty(totalissueqty ? totalissueqty : 0);
            setInputtime(result[0].inputtime);
            setTotalDisplay(true);
            setData(result);
          } else {
            toast.error("No Data Found ...!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  var columns = [
    // {
    //   title: "SL",
    //   field: "sl",
    //   width: "60px",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },
    {
      title: "BuyerId",
      field: "BuyerId",
      hidden: true,
    },
    {
      title: "SeasonId",
      field: "SeasonId",
      hidden: true,
    },
    {
      title: "STYLE",
      field: "Style",
      hidden: true,
    },
    {
      title: "PO",
      field: "Po",
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    // {
    //   title: "ORDER QTY",
    //   field: "OrderQty",
    // },
    // {
    //   title: "PLANNED QTY",
    //   field: "PlannQty",
    // },
    // {
    //   title: "SEWING INPUT",
    //   field: "SewingInput",
    // },
    {
      title: "PPC QTY",
      field: "SewingOutput",
    },
    {
      title: "POLY TYPE ID",
      field: "PolyTypeId",
      hidden: true,
    },
    {
      title: "POLY TYPE",
      field: "PolyType",
      cellStyle: {
        minWidth: 130,
      },
      headerStyle: {
        minWidth: 130,
      },
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    // backgroundColor: "white",
                    // color: "black",
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={polyTypeOption ? polyTypeOption : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedPolyType({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.PolyType = val.label),
                    (props.PolyTypeId = val.value)
                  )
                }
                value={{
                  label: props.PolyType,
                  value: props.PolyTypeId,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },

    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
      cellStyle: {
        minWidth: 130,
      },
      headerStyle: {
        minWidth: 130,
      },
      render: (props, olddata) => {
        //debugger
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    // backgroundColor: "white",
                    // color: "black",
                  }),
                }}
                options={JSON.parse(props.DestinationPlaceData)}
                defaultValue={{
                  value: props.DestinationPlace,
                  label: props.DestinationPlace,
                }}
                onChange={(e) => {
                  if (e) {
                    props.DestinationPlace = e.label;
                    setData((data) => [...data]);
                  }
                  // else {
                  //   props.rejectData = JSON.stringify([]);
                  //   props.PpcRejectTypeValue = null;
                  //   setData((data) => [...data]);
                  // }
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "PCS/ POLY",
      field: "pcsPoly",

      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.pcsPoly || ""}
            onChange={(e) => {
              // //debugger
              var value = e.target.value;

              if (parseInt(value) < 0) {
                value = "";
              }

              props.pcsPoly = value;
              e.target.value = value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "POLY ENTRY",
      field: "polyEntry",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.polyEntry || ""}
            onChange={(e) => {
              //var totalissueQty = 0;
              // //debugger
              var checkBalance =
                props.availableQty -
                parseInt(props.PolyMissingQty ? props.PolyMissingQty : 0);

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
                parseInt(value) +
                  parseInt(props.PolyMissingQty ? props.PolyMissingQty : 0) >
                  parseInt(props.availableQty) ||
                parseInt(value) < 0
              ) {
                props.polyEntry = parseInt(checkBalance);
                e.target.value = parseInt(checkBalance);

                setData((data) => [...data]);

                toast.error(
                  "Poly value cannot be more than total finished goods quantity"
                );
              } else {
                props.polyEntry = parseInt(e.target.value);
                setData((data) => [...data]);
              }

              data.forEach((e) => {
                var vPolyEntry = e.polyEntry ? e.polyEntry : 0;
                total = parseInt(total) + parseInt(vPolyEntry);
              });
              setTotalIssueQty(parseInt(total));
            }}
          />
        );
      },
    },
    // {
    //   title: "KILL QTY",
    //   field: "PolyMissingQty",

    //   cellStyle: {
    //     minWidth: 105,
    //   },
    //   headerStyle: {
    //     minWidth: 105,
    //   },

    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         defaultValue={props.PolyMissingQty || ""}
    //         // onChange={(e) => {
    //         //   // //debugger
    //         //   var value = e.target.value;

    //         //   if (parseInt(value) < 0) {
    //         //     value = "";
    //         //   }

    //         //   props.PolyMissingQty = value;
    //         //   e.target.value = value;
    //         //   setData((data) => [...data]);
    //         // }}
    //         onChange={(e) => {
    //           //var totalissueQty = 0;
    //           // //debugger
    //           var checkBalance = props.availableQty;

    //           if (
    //             e.target.value == "" ||
    //             e.target.value == "undefined" ||
    //             e.target.value == undefined ||
    //             e.target.value == null
    //           ) {
    //             var value = 0;
    //           } else {
    //             value = e.target.value;
    //           }
    //           var total = 0;

    //           if (
    //             parseInt(value) +
    //               parseInt(props.polyEntry ? props.polyEntry : 0) >
    //               parseInt(props.availableQty) ||
    //             parseInt(value) < 0
    //           ) {
    //             props.PolyMissingQty = 0;
    //             e.target.value = 0;

    //             setData((data) => [...data]);

    //             toast.error(
    //               "Poly value cannot be more than total finished goods quantity"
    //             );
    //           } else {
    //             props.PolyMissingQty = parseInt(e.target.value);
    //             setData((data) => [...data]);
    //           }

    //           data.forEach((e) => {
    //             var vPolyEntry = e.PolyMissingQty ? e.PolyMissingQty : 0;
    //             total = parseInt(total) + parseInt(vPolyEntry);
    //           });
    //           setTotalMissingQty(parseInt(total));
    //         }}
    //       />
    //     );
    //   },
    // },
    {
      title: "AVAILABLE QTY",
      field: "availableQty",
    },
    {
      title: "TODAY POLY",
      field: "todayPoly",
    },
    {
      title: "FLOOR TOT POLY",
      field: "FloorTotalPolyQty",
    },
    {
      title: "TOT POLY",
      field: "totalPoly",
    },
    {
      title: "FLOOR TOT KILL",
      field: "FloorTotalPolyMissingQty",
      render: (rowData) => (
        <div style={{ color: "Blue" }}>{rowData.FloorTotalPolyMissingQty}</div>
      ),
    },
    {
      title: "TOT KILL QTY",
      field: "totalPolyMissingQty",
      render: (rowData) => (
        <div style={{ color: "Blue" }}>{rowData.FloorTotalPolyMissingQty}</div>
      ),
    },

    {
      title: "TRNS QTY",
      field: "transferPolyQty",
    },
    {
      title: "TRNS REC QTY",
      field: "transferPolyReceivedQty",
    },
    // {
    //   title: "PPC REJECT TYPE",
    //   field: "PpcRejectType",

    //   cellStyle: {
    //     // backgroundColor: "#039be5",
    //     // color: "#FFF",
    //     // width: 400,
    //     minWidth: 240,
    //   },
    //   headerStyle: {
    //     // backgroundColor: "#039be5",
    //     // width: 400,
    //     minWidth: 240,
    //   },
    //   render: (props, olddata) => {
    //     return (
    //       <Controller
    //         control={control}
    //         name="size"
    //         render={({ onChange, value, label, name, ref, defaultValue }) => (
    //           <Select
    //             isMulti
    //             isClearable
    //             styles={{
    //               width: "200px",
    //               menu: (provided) => ({
    //                 ...provided,
    //                 zIndex: 99999,
    //               }),
    //               clearIndicator: ClearIndicatorStyles,
    //             }}
    //             className="basic-multi-select"
    //             classNamePrefix="select"
    //             options={ppcRejectTypeOption ? ppcRejectTypeOption : []}
    //             value={JSON.parse(props.rejectData)}
    //             components={animatedComponents}
    //             onChange={(e) => {
    //               // //debugger
    //               if (e) {
    //                 setSelectedPpcRejectType(e);

    //                 var po = e.map(function (item) {
    //                   return item["value"];
    //                 });

    //                 props.PpcRejectTypeValue = po.toString();

    //                 props.rejectData = JSON.stringify(e);

    //                 setData((data) => [...data]);
    //               } else {
    //                 props.rejectData = JSON.stringify([]);
    //                 props.PpcRejectTypeValue = null;
    //                 setData((data) => [...data]);
    //               }
    //             }}
    //           />
    //         )}
    //       />
    //     );
    //   },
    // },
    {
      title: "REJECT QTY",
      field: "PpcRejectQty",

      cellStyle: {
        minWidth: 105,
      },
      headerStyle: {
        minWidth: 105,
      },

      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.PpcRejectQty || ""}
            onChange={(e) => {
              // //debugger
              var value = e.target.value;

              if (parseInt(value) < 0) {
                value = "";
              }

              props.PpcRejectQty = value;
              e.target.value = value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "SET CODE",
      field: "SetCode",
      cellStyle: {
        minWidth: 130,
      },
      headerStyle: {
        minWidth: 130,
      },
      render: (props, olddata) => {
        //debugger
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    // backgroundColor: "white",
                    // color: "black",
                  }),
                }}
                options={JSON.parse(props.setCodeData)}
                defaultValue={{
                  value: props.SetCode,
                  label: props.SetCode,
                }}
                onChange={(e) => {
                  if (e) {
                    props.SetCode = e.label;
                    setData((data) => [...data]);
                  }
                  // else {
                  //   props.rejectData = JSON.stringify([]);
                  //   props.PpcRejectTypeValue = null;
                  //   setData((data) => [...data]);
                  // }
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "LINE NAME",
      field: "LineId",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
      //hidden: true,
    },
    {
      title: "SHIP DATE",
      field: "Shipdate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
      // width: "120px",
    },
    // {
    //   title: "PCD",
    //   field: "PCD",
    //   // width: "120px",
    // },
    // {
    //   title: "SET CODE",
    //   field: "SetCode",
    //   //width: "120px",
    // },
    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
      //width: "120px",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
      //width: "120px",
    },
  ];

  const postAllData = () => {
    debugger;
    if (parseInt(totalIssueQty) > 0 || parseInt(checkTotalIssueQty) > 0) {
      var DetailArray = [];

      if (data.length > 0) {
        data.forEach((elem) => {
          if (
            parseInt(elem.polyEntry) > 0 ||
            parseInt(elem.PolyDetailsId) > 0
          ) {
            DetailArray.push({
              orderId: elem.OrderId,
              id: elem.PolyDetailsId ? elem.PolyDetailsId : 0,
              polymasterid: elem.PolyMasterId ? elem.PolyMasterId : 0,
              style: elem.Style,
              pono: elem.Po,
              color: elem.Color,
              size: elem.Size,
              shipdate: elem.Shipdate ? elem.Shipdate : null,
              protono: elem.ProtoNo,
              polytype: elem.PolyTypeId ? elem.PolyTypeId : 0,
              typewiseqty: elem.pcsPoly ? elem.pcsPoly : 0,
              polyqty: elem.polyEntry ? elem.polyEntry : 0,
              wastageqty: 0,
              active: 1,
              ssogno: 0,
              comments: "",
              linename: elem.LineId,
              buydate: elem.BuyDate ? elem.BuyDate : null,
              setcode: elem.SetCode ? elem.SetCode : null,
              destinationplace: elem.DestinationPlace,
              deliveryplace: elem.DeliveryPlace,
              pcd: elem.PCD ? elem.PCD : null,
              itemnumber: elem.ItemNumber,
              polystatus: selectedPolyStatus.label
                ? selectedPolyStatus.label
                : "",
              ppcrejecttypeid: elem.PpcRejectTypeValue
                ? elem.PpcRejectTypeValue
                : "",
              ppcrejectqty: parseInt(elem.PpcRejectQty)
                ? parseInt(elem.PpcRejectQty)
                : 0,
              polymissingqty: parseInt(elem.PolyMissingQty)
                ? parseInt(elem.PolyMissingQty)
                : 0,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            });
          }
        });
      }

      const masterData = {};
      masterData.id = 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.style = selectedStyle.label;
      masterData.operation = selectedOperation.label;
      masterData.pono = selectedPoList;
      masterData.colorid = "";
      masterData.polydate = fromdate;
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";
      masterData.companyid = selectedPolyCompany.value;
      masterData.floorname = selectedPolyFloor.label;
      masterData.hourid = selectedHour.value;
      masterData.ppccompanyid = selectedCompany.value;
      masterData.ppcfloorname = selectedFloor.label;
      masterData.detaildata = DetailArray;

      const master = { ...masterData, ...globalValue };

      instance
        .post("PolyEntry/CreateUpdateMaster", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);

          if (parseInt(vMasterId)) {
            toast.success(`Successfully Saved`);
            // instance.post(
            //   `PolyEntry/Poly_Entry_Send_To_Kafka/${encodeURIComponent(
            //     vMasterId
            //   )}`
            // );
            setTimeout(function () {
              resetForm();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      setSubmitBtnEnDis(false);
      toast.error(`Details data not found`);
    }
  };

  const resetForm = (e) => {
    getPolyDate();

    // e.preventDefault();
    reset({ fromdate: currentDate });
    setSubmitBtnEnDis(false);

    setSelectedCompany({ label: "", value: "" });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });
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
    setSelectedLineOption({ label: "", value: "" });
    setChallanNo("");
    setLineOption(null);
    setTotalIssue(false);
    setToDaysProduction(false);
    setData([]);
    setTotalDisplay(false);
    setSelectedJobs({ label: "", value: "" });
    setJobs(null);
    setTotalIssueQty(0);
    setCheckTotalIssueQty(0);
    setSelectedPo(null);
    setPoOption([]);
    setSelectedPoList(null);
    setSelectedPoNameList(null);
    setSelectedHour({ label: "", value: "" });
    setSelectedPolyCompany({ label: "", value: "" });
    setPolyFloorOption([]);
    setSelectedPolyFloor({ label: "", value: "" });
    setSelectedPolyStatus({ label: "", value: "" });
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
                    <label className="control-label required">
                      Poly Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      disabled={
                        globalValue.userid == "141" ||
                        globalValue.userid == "99"
                          ? false
                          : true
                      }
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fromdate}
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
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
                    <label className="control-label required">
                      PPC Company:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadFloor(e.label);

                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            setFloorOption([]);
                            setSelectedFloor({ label: "", value: "" });
                            setBuyerOption(null);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setLineOption([]);
                            setSelectedLineOption({ label: "", value: "" });
                            setData([]);
                            setChallanNo("");
                            setSelectedJobs({ label: "", value: "" });
                            setJobs(null);

                            setSelectedPo(null);
                            setPoOption([]);
                            setSelectedPoList(null);
                            setSelectedPoNameList(null);

                            setTotalDisplay(false);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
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
                    <label className="control-label required">PPC Floor:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });

                            loadBuyerOptions(e.label);

                            setBuyerOption(null);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setLineOption([]);
                            setSelectedLineOption({ label: "", value: "" });
                            setData([]);
                            setChallanNo("");
                            setSelectedJobs({ label: "", value: "" });
                            setJobs(null);

                            setSelectedPo(null);
                            setPoOption([]);
                            setSelectedPoList(null);
                            setSelectedPoNameList(null);

                            setTotalDisplay(false);
                          }}
                          value={{
                            value: selectedFloor.value,
                            label: selectedFloor.label,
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
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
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

                            // setSelectedCompany({ label: "", value: "" });
                            // setFloorOption([]);
                            // setSelectedFloor({ label: "", value: "" });
                            setSelectedHour({ label: "", value: "" });

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setLineOption([]);
                            setSelectedLineOption({ label: "", value: "" });
                            setData([]);
                            setChallanNo("");
                            setSelectedJobs({ label: "", value: "" });
                            setJobs(null);

                            setSelectedPo(null);
                            setPoOption([]);
                            setSelectedPoList(null);
                            setSelectedPoNameList(null);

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
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Season :
                    </label>
                    <div className="col-md-8 ">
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

                              // setSelectedCompany({ label: "", value: "" });
                              // setFloorOption([]);
                              // setSelectedFloor({ label: "", value: "" });
                              setSelectedHour({ label: "", value: "" });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });

                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
                              setChallanNo("");
                              setSelectedJobs({ label: "", value: "" });
                              setJobs(null);

                              setSelectedPo(null);
                              setPoOption([]);
                              setSelectedPoList(null);
                              setSelectedPoNameList(null);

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
                    <div className="col-md-8 ">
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
                              // handleChangeOperation

                              // setSelectedCompany({ label: "", value: "" });
                              // setFloorOption([]);
                              // setSelectedFloor({ label: "", value: "" });
                              setSelectedHour({ label: "", value: "" });
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
                              setChallanNo("");
                              setSelectedJobs({ label: "", value: "" });
                              setJobs(null);

                              setSelectedPo(null);
                              setPoOption([]);
                              setSelectedPoList(null);
                              setSelectedPoNameList(null);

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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">PO No:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="size"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                              clearIndicator: ClearIndicatorStyles,
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={poOption}
                            // defaultValue={selectedPo}
                            value={selectedPo}
                            components={animatedComponents}
                            onChange={(e) => {
                              //debugger
                              if (e) {
                                setSelectedPo(e);
                                // setSelectedCompany({ label: "", value: "" });
                                // setFloorOption([]);
                                // setSelectedFloor({ label: "", value: "" });
                                setSelectedHour({ label: "", value: "" });
                                var po = e.map(function (item) {
                                  return item["label"];
                                });
                                var poGrp = po.toString();
                                setSelectedPoList(poGrp);
                                setData([]);
                                setTotalIssueQty(0);
                                setTotalDisplay(false);
                              } else {
                                // setSelectedCompany({ label: "", value: "" });
                                // setFloorOption([]);
                                // setSelectedFloor({ label: "", value: "" });
                                setSelectedHour({ label: "", value: "" });
                                setSelectedPo(null);
                                setSelectedPoList(null);
                                setData([]);
                                setTotalIssueQty(0);
                                setTotalDisplay(false);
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
                    <label className="control-label required">Poly Hour:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={hourOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedHour({
                              label: e.label,
                              value: e.value,
                            });
                            // setSelectedCompany({ label: "", value: "" });
                            // setFloorOption([]);
                            // setSelectedFloor({ label: "", value: "" });
                            setData([]);
                            setTotalIssueQty(0);
                            setTotalDisplay(false);
                          }}
                          value={{
                            value: selectedHour.value,
                            label: selectedHour.label,
                          }}
                        />
                      )}
                      name="line"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row justify-content-end">
              <div className="row col-md-9 bg-info pt-3 ml-2">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Poly Company:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedPolyCompany({
                                label: e.label,
                                value: e.value,
                              });

                              setPolyFloorOption([]);
                              setSelectedPolyFloor({ label: "", value: "" });
                              loadPolyFloor(e.label);
                              setSubmitBtnEnDis(false);
                              setTotalDisplay(false);
                              setData([]);
                            }}
                            value={{
                              value: selectedPolyCompany.value,
                              label: selectedPolyCompany.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Poly Floor:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={polyFloorOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedPolyFloor({
                                label: e.label,
                                value: e.value,
                              });
                              setSubmitBtnEnDis(false);
                              setTotalDisplay(false);
                              setData([]);
                            }}
                            value={{
                              value: selectedPolyFloor.value,
                              label: selectedPolyFloor.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Poly Status:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={polyStatus}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedPolyStatus({
                                label: e.label,
                                value: e.value,
                              });
                              setSubmitBtnEnDis(false);
                              setTotalDisplay(false);
                              setData([]);
                            }}
                            value={{
                              value: selectedPolyStatus.value,
                              label: selectedPolyStatus.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                {data.length > 0 && (
                  <>
                    <div className="form-group col-md-4">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label
                            className="control-label"
                            style={{
                              // fontSize: "15px",
                              fontWeight: "bold",
                              color: "blue",
                            }}
                          >
                            Total Poly Qty:
                          </label>
                        </div>
                        <div className="col-lg-7">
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
                    <div className="form-group col-md-4">
                      <div className="row">
                        <div className="col-lg-6 text-right">
                          <label
                            className="control-label"
                            style={{
                              // fontSize: "15px",
                              fontWeight: "bold",
                              color: "blue",
                            }}
                          >
                            Total Poly Missing Qty:
                          </label>
                        </div>
                        <div className="col-lg-5">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalMissingQty}
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="form-group col-md-3">
                <div className="pull-right">
                  <button
                    className="btn btn-primary"
                    disabled={data && data.length > 0}
                    onClick={GetPolyInput}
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
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // whiteSpace: "nowrap",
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
                    // whiteSpace: "nowrap",
                  },

                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "400px",
                  maxBodyHeight: "450px",
                  minBodyHeight: "150px",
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
    </>
  );
}
export default CreatePolyEntry;
