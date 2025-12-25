import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import LoaderBar from "src/reusable/LoaderBar";

function FinishingKillToCut() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "#D891EF",
  };
  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "40px",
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

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState([null]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [totalEntryQty, setTotalEntryQty] = useState(0);
  const [totalPackingCutQty, setTotalPackingCutQty] = useState(0);
  const [totalInspectionCutQty, setTotalInspectionCutQty] = useState(0);

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [data, setData] = useState([]);
  const [selectedPo, setSelectedPo] = useState(null);
  const [poOption, setPoOption] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);
  const [submitBtnEnDis, setSubmitBtnEnDis] = useState(false);
  const [zoneOption, setZoneOption] = useState([
    {
      label: "Production Output",
      value: 1,
    },
    {
      label: "Gate Up",
      value: 2,
    },
    {
      label: "Finishing",
      value: 3,
    },
  ]);
  const [selectedZone, setSelectedZone] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    loadBuyerOptions();
    GetPolyInput(1, false);
  }, []);

  const loadBuyerOptions = () => {
    instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var buyer = selectedBuyer.value;

    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;

    instance
      .post(
        `Common/PObyBuyerSeasonStyle/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(value)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);

  const GetPolyInput = async (page, reset) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    var param1 = selectedBuyer.value && !reset ? selectedBuyer.value : "0";
    var param2 = selectedSeason.value && !reset ? selectedSeason.value : "0";
    var param3 = selectedStyle.value && !reset ? selectedStyle.value : "0";
    var param4 = selectedPoList && !reset ? selectedPoList : "0";
    var param5 = selectedZone.value && !reset ? selectedZone.value : "0";

    //opening_stock_deliveryReq_list
    await instance
      .post(
        "PolyEntry/get_all_killed_data/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
        data
      )
      .then((res) => {
        if (res.data.res.items.length > 0) {
          setTotalEntryQty(0);
          setTotalPackingCutQty(0);
          setTotalInspectionCutQty(0);
          setData(res.data.res);
        } else {
          toast.error("No Data Found ...!!!");
        }
      })
      .catch((err) => {
        setData({});
      });
  };

  var columns = [
    // {
    //   name: "sl",
    //   selector: "id",
    // },
    {
      name: "Zone",
      selector: "zone",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Buyer",
      selector: "buyername",
      sortable: true,
      grow: 3,
    },
    {
      name: "Season",
      selector: "seasonname",
      sortable: true,
      grow: 3,
    },
    {
      name: "Style",
      selector: "stylename",
      sortable: true,
      grow: 3,
    },
    {
      name: "PO",
      selector: "pono",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "COLOR",
      selector: "color",
      sortable: true,
      wrap: true,
      grow: 6,
    },
    {
      name: "SIZE",
      selector: "size",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Kill Qty",
      selector: "killedqty",
      grow: 2,
    },
    {
      name: "Ava. Qty",
      selector: "availableqty",
      grow: 2,
    },

    {
      name: "Enter Qty",
      grow: 3,
      selector: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.enterqty || ""}
            onChange={(e) => {
              if (parseInt(e.target.value) > parseInt(props.availableqty)) {
                props.enterqty = 0;
                e.target.value = 0;
                setData(data);
                toast.error("Quantity cannot be more than available Qty");
              } else {
                props.enterqty = parseInt(e.target.value);
                setData(data);
              }
              let vPolyKillQty = 0;
              data.items.forEach((e) => {
                vPolyKillQty =
                  parseInt(vPolyKillQty) +
                  parseInt(e.enterqty ? e.enterqty : 0);
              });
              setTotalEntryQty(parseInt(vPolyKillQty));
            }}
          />
        );
      },
    },
    {
      name: "Ship Date",
      selector: "shipdate",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "BUY DATE",
      selector: "buydate",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "PROTO NO",
      selector: "protono",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "SET CODE",
      selector: "setcode",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Destination",
      selector: "destinationplace",
      grow: 5,
    },
    {
      name: "DELIVERY PLACE",
      selector: "deliveryplace",
      grow: 5,
    },
    {
      name: "ITEM NUMBER",
      selector: "itemnumber",
      sortable: true,
      grow: 3,
    },
  ];

  // var Columns = [
  //   {
  //     title: "sl",
  //     field: "sl",
  //     render: (p) => {
  //       return p.tableData.id ? p.tableData.id + 1 : 1;
  //     },
  //   },
  //   {
  //     title: "PO",
  //     field: "PoNo",
  //   },
  //   {
  //     title: "COLOR",
  //     field: "Color",
  //   },
  //   {
  //     title: "SIZE",
  //     field: "Size",
  //   },
  //   // {
  //   //   title: "Total Kill Qty",
  //   //   field: "TotalKillQty",
  //   // },
  //   // {
  //   //   title: "Tot Prev Cut Qty",
  //   //   field: "TotPreviousCutQty",
  //   //   render: (props) => {
  //   //     return props.PreviousKillQty ? props.PreviousKillQty : "";
  //   //   },
  //   // },
  //   {
  //     title: "Killed Qty",
  //     field: "KilledQty",
  //   },
  //   {
  //     title: "Available Qty",
  //     field: "availableqty",
  //     render: (p) => {
  //       return (
  //         <div style={{ textAlign: "center" }}>{p.availableqty}</div>
  //       );
  //     },
  //   },
  //   {
  //     title: "Enter Qty",
  //     field: "enterqty",
  //     render: (props, olddata) => {
  //       return (
  //         <input
  //           type="number"
  //           style={inputStyle}
  //           value={props.enterqty || ""}
  //           onChange={(e) => {
  //             if (
  //               parseInt(e.target.value) > parseInt(props.availableqty)
  //             ) {
  //               props.enterqty = 0;
  //               e.target.value = 0;

  //               setData((data) => [...data]);

  //               toast.error(
  //                 "Quantity cannot be more than available Qty"
  //               );
  //             } else {
  //               props.enterqty = parseInt(e.target.value);

  //               setData((data) => [...data]);
  //             }

  //             let vPolyKillQty = 0;
  //             data.forEach((e) => {
  //               vPolyKillQty =
  //                 parseInt(vPolyKillQty) +
  //                 parseInt(e.enterqty ? e.enterqty : 0);
  //             });
  //             setTotalEntryQty(parseInt(vPolyKillQty));
  //           }}
  //         />
  //       );
  //     },
  //   },
  //   // {
  //   //   title: "Poly Cut Qty",
  //   //   field: "enterqty",
  //   //   render: (props, olddata) => {
  //   //     return (
  //   //       <input
  //   //         type="number"
  //   //         style={inputStyle}
  //   //         value={props.enterqty || ""}
  //   //         onChange={(e) => {
  //   //           if (
  //   //             parseInt(e.target.value) > parseInt(props.availableqty)
  //   //           ) {
  //   //             props.enterqty = 0;
  //   //             e.target.value = 0;
  //   //             props.CuttingQty =
  //   //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0) +
  //   //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);

  //   //             setData((data) => [...data]);

  //   //             toast.error(
  //   //               "Poly quantity cannot be more than available quantity"
  //   //             );
  //   //           } else {
  //   //             props.enterqty = parseInt(e.target.value);
  //   //             props.CuttingQty =
  //   //               parseInt(e.target.value) +
  //   //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0) +
  //   //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);
  //   //             setData((data) => [...data]);
  //   //           }

  //   //           let vPolyKillQty = 0;
  //   //           data.forEach((e) => {
  //   //             vPolyKillQty =
  //   //               parseInt(vPolyKillQty) +
  //   //               parseInt(e.enterqty ? e.enterqty : 0);
  //   //           });
  //   //           setTotalEntryQty(parseInt(vPolyKillQty));
  //   //         }}
  //   //       />
  //   //     );
  //   //   },
  //   // }
  //   // ,
  //   // {
  //   //   title: "Avail Pack Qty",
  //   //   field: "AvailablePackingKillQty",
  //   //   render: (p) => {
  //   //     return (
  //   //       <div style={{ textAlign: "center" }}>{p.AvailablePackingKillQty}</div>
  //   //     );
  //   //   },
  //   // },
  //   // {
  //   //   title: "Pack cut Qty",
  //   //   field: "PackingCutQty",
  //   //   render: (props, olddata) => {
  //   //     return (
  //   //       <input
  //   //         type="number"
  //   //         style={inputStyle}
  //   //         value={props.PackingCutQty || ""}
  //   //         onChange={(e) => {
  //   //           if (
  //   //             parseInt(e.target.value) >
  //   //             parseInt(props.AvailablePackingKillQty)
  //   //           ) {
  //   //             props.PackingCutQty = 0;
  //   //             e.target.value = 0;
  //   //             props.CuttingQty =
  //   //               parseInt(props.enterqty ? props.enterqty : 0) +
  //   //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);

  //   //             setData((data) => [...data]);

  //   //             toast.dark(
  //   //               "Packing quantity cannot be more than available quantity"
  //   //             );
  //   //           } else {
  //   //             props.PackingCutQty = parseInt(e.target.value);
  //   //             props.CuttingQty =
  //   //               parseInt(e.target.value) +
  //   //               parseInt(props.enterqty ? props.enterqty : 0) +
  //   //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);
  //   //             setData((data) => [...data]);
  //   //           }

  //   //           let vPackingKillQty = 0;
  //   //           data.forEach((e) => {
  //   //             vPackingKillQty =
  //   //               parseInt(vPackingKillQty) +
  //   //               parseInt(e.PackingCutQty ? e.PackingCutQty : 0);
  //   //           });
  //   //           setTotalPackingCutQty(parseInt(vPackingKillQty));
  //   //         }}
  //   //       />
  //   //     );
  //   //   },
  //   // },
  //   // {
  //   //   title: "Avail Insp Qty",
  //   //   field: "AvailableInspectionKillQty",
  //   //   render: (p) => {
  //   //     return (
  //   //       <div style={{ textAlign: "center" }}>
  //   //         {p.AvailableInspectionKillQty}
  //   //       </div>
  //   //     );
  //   //   },
  //   // },
  //   // {
  //   //   title: "Insp cut Qty",
  //   //   field: "InspectionCutQty",
  //   //   render: (props, olddata) => {
  //   //     return (
  //   //       <input
  //   //         type="number"
  //   //         style={inputStyle}
  //   //         value={props.InspectionCutQty || ""}
  //   //         onChange={(e) => {
  //   //           if (
  //   //             parseInt(e.target.value) >
  //   //             parseInt(props.AvailableInspectionKillQty)
  //   //           ) {
  //   //             props.InspectionCutQty = 0;
  //   //             e.target.value = 0;
  //   //             props.CuttingQty =
  //   //               parseInt(props.enterqty ? props.enterqty : 0) +
  //   //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0);

  //   //             setData((data) => [...data]);

  //   //             toast.info(
  //   //               "Inspection quantity cannot be more than available quantity"
  //   //             );
  //   //           } else {
  //   //             props.InspectionCutQty = parseInt(e.target.value);
  //   //             props.CuttingQty =
  //   //               parseInt(e.target.value) +
  //   //               parseInt(props.enterqty ? props.enterqty : 0) +
  //   //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0);
  //   //             setData((data) => [...data]);
  //   //           }

  //   //           let vInspectionKillQty = 0;
  //   //           data.forEach((e) => {
  //   //             vInspectionKillQty =
  //   //               parseInt(vInspectionKillQty) +
  //   //               parseInt(e.InspectionCutQty ? e.InspectionCutQty : 0);
  //   //           });
  //   //           setTotalInspectionCutQty(parseInt(vInspectionKillQty));
  //   //         }}
  //   //       />
  //   //     );
  //   //   },
  //   // },
  //   // {
  //   //   title: "tot Cut Qty",
  //   //   field: "CuttingQty",
  //   //   render: (props, olddata) => {
  //   //     return (
  //   //       <input
  //   //         type="number"
  //   //         style={inputStyle}
  //   //         value={props.CuttingQty || ""}
  //   //         readOnly
  //   //       />
  //   //     );
  //   //   },
  //   // },
  //   {
  //     title: "Ship Date",
  //     field: "ShipDate",
  //   },
  //   {
  //     title: "BUY DATE",
  //     field: "BuyDate",
  //   },
  //   {
  //     title: "PROTO NO",
  //     field: "ProtoNo",
  //   },
  //   {
  //     title: "SET CODE",
  //     field: "SetCode",
  //   },
  //   {
  //     title: "Destination",
  //     field: "DestinationPlace",
  //   },
  //   {
  //     title: "DELIVERY PLACE",
  //     field: "DeliveryPlace",
  //   },
  //   {
  //     title: "ITEM NUMBER",
  //     field: "ItemNumber",
  //   },
  //   {
  //     title: "Zone",
  //     field: "Zone",
  //   },
  // ];

  const postAllData = async () => {
    const groupedData = data.items.reduce(
      (
        acc,
        {
          buyerid,
          seasonid,
          styleid,
          enterqty,
          cuttingqty,
          ssogno,
          active,
          comments,
          ...otherFields
        }
      ) => {
        if (parseInt(enterqty) > 0) {
          const existingGroup = acc.find(
            (item) =>
              item.buyerid === buyerid &&
              item.seasonid === seasonid &&
              item.styleid === styleid
          );
          if (!existingGroup) {
            acc.push({
              id: 0,
              buyerid,
              seasonid,
              styleid,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
              detaildata: [
                {
                  id: 0,
                  polycutqty: enterqty,
                  totalcutqty: cuttingqty ? cuttingqty : 0,
                  active: 1,
                  comments: "",
                  ssogno: 0,
                  ...otherFields,
                },
              ],
            });
          } else {
            existingGroup.detaildata.push({
              id: 0,
              polycutqty: enterqty,
              totalcutqty: cuttingqty ? cuttingqty : 0,
              active: 1,
              comments: "",
              ssogno: 0,
              ...otherFields,
            });
          }
        }
        return acc;
      },
      []
    );

    if (groupedData.length > 0) {
      let cnt = 0;
      const promises = groupedData.map(async (master) => {
        const res = await instance.post(
          "PolyEntry/CreateUpdateKillCut",
          JSON.stringify(master)
        );
        const vMasterId = parseInt(res.data.res);
        if (parseInt(vMasterId)) cnt++;
      });
      await Promise.all(promises);
      if (cnt > 0) {
        toast.success(`Successfully Saved`);
        setTimeout(function () {
          resetForm();
          GetPolyInput(page, false);
        }, 1000);
      } else {
        toast.error(`Data not saved`);
      }
    } else {
      toast.error(`Details data not found`);
      setSubmitBtnEnDis(false);
    }
    // var DetailArray = [];
    // data.items.forEach((elem) => {
    //   if (parseInt(elem.enterqty) > 0) {
    //     DetailArray.push({
    //       id: 0,
    //       pono: elem.pono,
    //       color: elem.color,
    //       size: elem.size,
    //       polycutqty: elem.enterqty,
    //       packingcutqty: 0,
    //       inspectioncutqty: 0,
    //       zone: elem.zone,
    //       // packingcutqty: elem.PackingCutQty ? elem.PackingCutQty : 0,
    //       // inspectioncutqty: elem.InspectionCutQty ? elem.InspectionCutQty : 0,
    //       totalcutqty: elem.cuttingqty ? elem.cuttingqty : 0,
    //       shipdate: elem.shipdate,
    //       buydate: elem.buydate ? elem.buydate : null,
    //       protono: elem.protono ? elem.protono : null,
    //       setcode: elem.setcode ? elem.setcode : null,
    //       destinationplace: elem.destinationplace
    //         ? elem.destinationplace
    //         : null,
    //       deliveryplace: elem.deliveryplace ? elem.deliveryplace : null,
    //       itemnumber: elem.itemnumber ? elem.itemnumber : null,
    //       active: 1,
    //       ssogno: 0,
    //       comments: "",
    //       userid: globalValue.userid,
    //       adloginid: globalValue.adloginid,
    //     });
    //   }
    // });

    // const masterData = {};
    // masterData.id = 0;
    // masterData.buyerid = selectedBuyer.value;
    // masterData.seasonid = selectedSeason.value;
    // masterData.styleid = selectedStyle.value;
    // masterData.detaildata = DetailArray;

    // const master = { ...masterData, ...globalValue };

    // if (DetailArray.length > 0) {
    //   instance
    //     .post("PolyEntry/CreateUpdateKillCut", JSON.stringify(master))
    //     .then((res) => {
    //       var vMasterId = parseInt(res.data.res);

    //       if (parseInt(vMasterId)) {
    //         toast.success(`Successfully Saved`);

    //         setTimeout(function () {
    //           resetForm();
    //           GetPolyInput(page, false);
    //         }, 1000);
    //       } else {
    //         toast.error(`Data not saved`);
    //       }
    //     });
    // } else {
    //   toast.error(`Details data not found`);
    //   setSubmitBtnEnDis(false);
    // }
  };

  const resetForm = (e) => {
    setSubmitBtnEnDis(false);
    setSelectedBuyer({ label: "", value: "" });
    setSeason([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setSelectedZone({ label: "", value: "" });
    setTotalEntryQty(0);
    setData([]);
    setSelectedPo(null);
    setPoOption([]);
    setSelectedPoList(null);
    setSelectedPoNameList(null);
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
                    <label className="control-label">Buyer:</label>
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
                            setStyleOption(null);
                            setSelectedStyle([]);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setTotalEntryQty(0);
                            setSelectedPo(null);
                            setPoOption([]);
                            setSelectedPoList(null);
                            setSelectedPoNameList(null);
                            //setSubmitBtnEnDis(false);
                            //setData([]);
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
                    <label className="col-md-4  control-label">Season :</label>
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
                              setStyleOption(null);
                              setSelectedStyle([]);
                              setTotalEntryQty(0);
                              setSelectedPo(null);
                              setPoOption([]);
                              setSelectedPoList(null);
                              setSelectedPoNameList(null);
                              //setSubmitBtnEnDis(false);
                              //setData([]);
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
                    <label className="col-md-4  control-label">Style :</label>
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
                              setSelectedPo(null);
                              setPoOption([]);
                              setSelectedPoList(null);
                              setSelectedPoNameList(null);
                              //setSubmitBtnEnDis(false);
                              //setData([]);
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
                            value={selectedPo}
                            components={animatedComponents}
                            onChange={(e) => {
                              if (e) {
                                setSelectedPo(e);
                                var po = e.map(function (item) {
                                  return item["label"];
                                });
                                var poGrp = po.toString();
                                setSelectedPoList(poGrp);

                                //setSubmitBtnEnDis(false);
                                //setData([]);
                              } else {
                                setSelectedPo(null);
                                setSelectedPoList(null);
                                //setData([]);
                              }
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
              {/* {data.length > 0 ? (
                <>
                  <div
                    className="form-group col-md-9 bg-info pt-3"
                    style={{ borderRadius: "4px" }}
                  >
                    <div className="form-row">
                      <div className="row form-group col-md-3">
                        <label className="col-md-8  control-label">
                          Total Poly Cut Qty:
                        </label>
                        <div className="col-md-4">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalEntryQty}
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                      <div className="row form-group col-md-3">
                        <label className="col-md-8 control-label">
                          Total Packing Cut Qty:
                        </label>
                        <div className="col-md-4">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalPackingCutQty}
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                      <div className="row form-group col-md-3">
                        <label className="col-md-8  control-label">
                          Total Inspection Cut Qty:
                        </label>
                        <div className="col-md-4">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalInspectionCutQty}
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                      <div className="row form-group col-md-3">
                        <label className="col-md-8  control-label">
                          Total Cut Qty:
                        </label>
                        <div className="col-md-4">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={
                              parseInt(totalEntryQty) +
                              parseInt(totalPackingCutQty) +
                              parseInt(totalInspectionCutQty)
                            }
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="form-group col-md-9"></div>
              )} */}
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Zone :</label>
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
                            options={zoneOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedZone({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeStyle(e.value);
                              //setSubmitBtnEnDis(false);
                              //setData([]);
                            }}
                            value={{
                              value: selectedZone.value,
                              label: selectedZone.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              {data.items ? (
                <>
                  <div
                    className="form-group col-md-3 bg-info pt-3"
                    style={{ borderRadius: "4px" }}
                  >
                    <div className="row form-group">
                      <label className="col-md-4 control-label">
                        Total Qty:
                      </label>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="totalIssueQty"
                          min="0"
                          step="0.01"
                          value={totalEntryQty}
                          ref={register({ required: true })}
                          onChange={(e) => {}}
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="form-group col-md-3"></div>
              )}

              <div className="form-group col-md-6">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => {
                      setData([]);
                      GetPolyInput(1, false);
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      resetForm();
                      GetPolyInput(1, true);
                    }}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    style={{ borderRadius: "4px" }}
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        {data.items ? (
          <div>
            <DataTable
              title="Kill List"
              columns={columns}
              data={data.items}
              fixedHeader
              fixedHeaderScrollHeight="600px"
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => {
                GetPolyInput(page, false);
                setPage(page);
              }}
              customStyles={customStyles}
              noHeader={true}
            />

            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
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
        ) : (
          <LoaderBar />
        )}
      </div>
    </>
  );
}
export default FinishingKillToCut;
