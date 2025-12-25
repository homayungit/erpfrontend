import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";

function InspectionOfferCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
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

  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [searchDisplay, setSearchDisplay] = useState(true);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [masterId, setMasterId] = useState();

  const [isView, setisView] = useState(false);
  const [userList, setUserList] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [inspectionOfferDate, setInspectionOfferDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);
  const [receivedDate, setReceivedDate] = useState();

  const [sendFromOption, setSendFromOption] = useState();
  const [selectedSentFrom, setSelectedSentForm] = useState({
    label: "",
    value: "",
  });
  const [inspectionBy, setInspectionBy] = useState("");

  const [inspectionStatusOption, setInspectionStatusOption] = useState([
    { label: "Prefinal", value: "Prefinal" },
    { label: "Final", value: "Final" },
  ]);

  const [selectedInspectionStatus, setSelectedInspectionStatus] = useState({
    label: "",
    value: "",
  });


  useEffect(() => {
    // const reloadCount = localStorage.getItem("InspectionOfferCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem("InspectionOfferCreate", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("InspectionOfferCreate");
    // }

    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);
    loadUserOptions();
    loadSentFrom();
    // getDate();
    getDateTime();
  }, []);

  const getDateTime = () => {
    debugger;
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setInspectionOfferDate(vDate);
  };

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    //debugger;
    return instance
      .post(`Common/GetDropDownUser/${
        encodeURIComponent(id)}`)
      .then((res) => setUserList(res.data.res));
  };

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setInspectionOfferDate(today);
  };

  const loadBuyer = () => {
    return instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(`CustomInformation/GetFinWarehouseSeasonByBuyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `WarehouseStockReceived/GetDropDownStyleBySeason/${param1}/${param2}/${param3}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `WarehouseStockReceived/GetDropDownPo/${param1}/${param2}/${param3}/${param4}`
      )
      .then((res) => {
        console.log("PO: ", res.data.res);
        setPoOption(res.data.res);
      });
  };

  const loadSentFrom = () => {
    instance
      .post(`Inspection/get_send_by_for_send_carton`)
      .then((res) => setSendFromOption(res.data.res));
  };

  //debugger;
  const getGridList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var buyer = selectedBuyer.value ? selectedBuyer.value : 0;
    var season = selectedSeason.value ? selectedSeason.value : 0;
    var style = selectedStyle.value ? selectedStyle.value : 0;
    var po = selectedPo.label ? selectedPo.label : 0;
    var date = receivedDate ? receivedDate : 0;
    var sendFrom = selectedSentFrom.label ? selectedSentFrom.label : 0;

    setData([]);
    await instance
      .post(
        `Inspection/get_cartonlist_for_inspection/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(po)}/${
                  encodeURIComponent(date)}/${
                    encodeURIComponent(sendFrom)}`
      )

      .then((res) => {
        var Result = res.data.res;
        if (Result == null) {
          toast.error(`Data not found!!!`);
        } else {
          setData(JSON.parse(Result));
          setTotalDisplay(true);
          setSearchDisplay(false);
          setIsSubmitDisabled(false);

          var total = 0;
          JSON.parse(Result).forEach((e) => {
            total = parseInt(total) + parseInt(e.InspectionCarton);
          });

          setTotalBalance(parseInt(total));

          //console.log(Result);
        }
      })
      .catch((err) => {
        setData([]);
      });
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      width: "5px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "COMPANY",
      field: "ShortName",
    },
    {
      title: "FLOOR",
      field: "FloorName",
    },
    {
      title: "BUYER",
      field: "BuyerName",
    },
    {
      title: "SEASON",
      field: "SeasonName",
    },
    {
      title: "STYLE",
      field: "StyleName",
    },

    {
      title: "PO",
      field: "PoNo",
    },
    // {
    //   title: "COLOR",
    //   field: "Color",
    // },
    // {
    //   title: "SIZE",
    //   field: "Size",
    // },
    {
      title: "INSPECTION STATUS",
      field: "InspectionOfferStatus",
      width: "180px",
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
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={inspectionStatusOption ? inspectionStatusOption : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedInspectionStatus({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.InspectionOfferStatus = val.label)
                  )
                }
                value={{
                  //  label: selectedWarehouseLine.label,
                  //  value: selectedWarehouseLine.value,
                  label: props.InspectionOfferStatus,
                  value: selectedInspectionStatus.value,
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
      title: "TAKE CARTON",
      field: "InspectionCarton",
      width: "140px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.InspectionCarton || ""}
            onChange={(e) => {
              var checkBalance = parseInt(props.ReceivedCartonQty);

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
              debugger;
              if (parseInt(value) > parseInt(props.ReceivedCartonQty)) {
                props.InspectionCarton = parseInt(checkBalance);
                e.target.value = parseInt(checkBalance);
                setData((data) => [...data]);

                //Calculation totl send carton

                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total = parseInt(total) + parseInt(e.InspectionCarton);
                  }
                });
                setTotalBalance(parseInt(total));

                toast.error(
                  "Send Carton value cannot be more than total quantity"
                );
              } else {
                props.InspectionCarton = parseInt(e.target.value);
                setData((data) => [...data]);

                //Calculation totl send carton
                var total = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total = parseInt(total) + parseInt(e.InspectionCarton);
                  }
                });
                setTotalBalance(parseInt(total));
              }
            }}
          />
        );
      },
    },
    {
      title: "AVAILABLE CARTON",
      field: "ReceivedCartonQty",
    },
    {
      title: "PREVIOUS INSPECTION",
      field: "PreviousInspCarton",
    },
    {
      title: "TOTAL CARTON",
      field: "TotalCarton",
    },
    // {
    //   title: "PCS PER CARTON",
    //   field: "PcsPerCarton",
    // },
    // {
    //   title: "SHIP DATE",
    //   field: "CbmId",
    // },
    // {
    //   title: "INSPECTION STATUS",
    //   field: "InspectionStatus",
    // },
    // {
    //   title: "SHIP DATE",
    //   field: "ShipDate",
    // },
    // {
    //   title: "PCD",
    //   field: "PCD",
    // },
    // {
    //   title: "BUY DATE",
    //   field: "BuyDate",
    // },
    // {
    //   title: "PROTO NO",
    //   field: "ProtoNo",
    // },
    // {
    //   title: "SET CODE",
    //   field: "SetCode",
    // },
    // {
    //   title: "DESTINATION PLACE",
    //   field: "DestinationPlace",
    // },
    // {
    //   title: "DELIVERY PLACE",
    //   field: "DeliveryPlace",
    // },
    // {
    //   title: "ITEM NUMBER",
    //   field: "ItemNumber",
    // },
  ];

  const handleSelectChange = (row) => {
    debugger;
    debugger;
    setIsSubmitDisabled(false);
    var total = 0;
    row.forEach((e) => {
      total =
        parseInt(total) + parseInt(e.InspectionCarton ? e.InspectionCarton : 0);
    });

    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  const postAllData = () => {
    debugger;
    var totalInspectinQty = 0;
    const masterData = {};
    if (inspectionOfferDate && selectedUser.value) {
      if (data.length > 0 && detailData.length > 0) {
        data.forEach((data) => {
          if (data.tableData.checked) {
            totalInspectinQty =
              parseInt(totalInspectinQty) + parseInt(data.InspectionCarton);
          }
        });

        masterData.id = 0;
        masterData.InspectionOfferDate = inspectionOfferDate;
        masterData.InspectionedBy = selectedUser.value;
        masterData.BuyerRepresentative =
          inspectionBy == null ? "" : inspectionBy;
        masterData.InspectionTotalCartonQty = parseInt(totalInspectinQty);
        masterData.InspectionStatus = 0;
        masterData.active = 1;
        masterData.ssogno = 0;
        masterData.comments = "";
        const master = { ...masterData, ...globalValue };

        instance
          .post("Inspection/CreateUpdateMaster", JSON.stringify(master))

          .then((res) => {
            var masterId = res.data.res;

            if (parseInt(masterId) > 0) {
              data.forEach((data) => {
                if (data.tableData.checked) {
                  console.log(data);
                  instance
                    .post(
                      "Inspection/CreateUpdateInspectionDetails",
                      JSON.stringify({
                        id: 0,
                        inspectionmasterid: masterId,
                        warehousedetailsid: data.WarehouseStockDetailsId,
                        receivedcartonqty: data.TotalCarton,
                        receivedavailableqty: data.ReceivedCartonQty,
                        inspectioncartonqty: data.InspectionCarton,
                        inspectionstatus: 0,
                        companyid: data.CompanyId,
                        floorname: data.FloorName,
                        buyerid: data.BuyerId,
                        seasonid: data.SeasonId,
                        styleid: data.StyleId,
                        pono: data.PoNo,
                        inspectionofferstatus: data.InspectionOfferStatus,
                        feedback: "",
                        active: 1,
                        ssogno: 0,
                        comments: "",
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                      //toast.success(`Successfully Saved Details!!!`)
                    });
                }
              });

              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm();
                backToList();
              }, 1000);
            } else {
              setTimeout(function () {
                toast.error(`Data not saved!!!`);
              }, 1000);
            }
          });
      } else {
        setTimeout(function () {
          toast.error(`Details data not found!!!`);
        }, 1000);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  // const postAllData = () => {
  //   debugger;
  //   var totalInspectinQty = 0;
  //   const masterData = {};
  //   if (inspectionOfferDate && selectedUser.value) {
  //     if (data.length > 0 && detailData.length > 0) {
  //       data.forEach((data) => {
  //         if (data.tableData.checked) {
  //           totalInspectinQty =
  //             parseInt(totalInspectinQty) + parseInt(data.InspectionCarton);
  //         }
  //       });

  //       masterData.id = 0;
  //       masterData.InspectionOfferDate = inspectionOfferDate;
  //       masterData.InspectionedBy = selectedUser.value;
  //       masterData.BuyerRepresentative =
  //         inspectionBy == null ? "" : inspectionBy;
  //       masterData.InspectionTotalCartonQty = parseInt(totalInspectinQty);
  //       masterData.InspectionStatus = 0;
  //       masterData.active = 1;
  //       masterData.ssogno = 0;
  //       masterData.comments = "";
  //       const master = { ...masterData, ...globalValue };

  //       instance
  //         .post("Inspection/CreateUpdateMaster", JSON.stringify(master))

  //         .then((res) => {
  //           var masterId = res.data.res;

  //           if (parseInt(masterId) > 0) {
  //             data.forEach((data) => {
  //               if (data.tableData.checked) {
  //                 console.log(data);
  //                 instance
  //                   .post(
  //                     "Inspection/CreateUpdateInspectionDetails",
  //                     JSON.stringify({
  //                       id: 0,
  //                       inspectionmasterid: masterId,
  //                       warehousedetailsid: data.WarehouseStockDetailsId,
  //                       receivedcartonqty: data.TotalCarton,
  //                       receivedavailableqty: data.ReceivedCartonQty,
  //                       inspectioncartonqty: data.InspectionCarton,
  //                       pcspercarton: data.PcsPerCarton,
  //                       cbmid: data.CbmId,
  //                       inspectionstatus: 0,
  //                       feedback: "",
  //                       active: 1,
  //                       ssogno: 0,
  //                       comments: "",
  //                       companyid: data.CompanyId,
  //                       floorname: data.FloorName,
  //                       buyerid: data.BuyerId,
  //                       seasonid: data.SeasonId,
  //                       styleid: data.StyleId,
  //                       //operation: data.Operation,
  //                       pono: data.PoNo,
  //                       color: data.Color,
  //                       size: data.Size,
  //                       shipdate: data.ShipDate ? data.ShipDate : null,
  //                       pcd: data.PCD ? data.PCD : null,
  //                       buydate: data.BuyDate ? data.BuyDate : null,
  //                       protono: data.ProtoNo,
  //                       setcode: data.SetCode,
  //                       destinationplace: data.DestinationPlace,
  //                       deliveryplace: "",
  //                       itemnumber: data.ItemNumber,
  //                       userid: globalValue.userid,
  //                       adloginid: globalValue.adloginid,
  //                     })
  //                   )
  //                   .then((res) => {
  //                     //toast.success(`Successfully Saved Details!!!`)
  //                   });
  //               }
  //             });

  //             toast.success(`Successfully Saved`);
  //             setTimeout(function () {
  //               resetForm();
  //               backToList();
  //             }, 1000);
  //           } else {
  //             setTimeout(function () {
  //               toast.error(`Data not saved!!!`);
  //             }, 1000);
  //           }
  //         });
  //     } else {
  //       setTimeout(function () {
  //         toast.error(`Details data not found!!!`);
  //       }, 1000);
  //     }
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
  //   }
  // };

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    //setColorOption([]);
    //setSelectedColor({ label: "", value: "" });
    setInspectionOfferDate("");

    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);

    // getDate();
    getDateTime();
    setData([]);
    setDetailData([]);
    setTotalBalance(0);
    setIsSubmitDisabled(true);
    setTotalDisplay(false);
    setSearchDisplay(true);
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
              <div className="form-group col-md-3" hidden>
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Received Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={receivedDate}
                        value={receivedDate}
                        onChange={(e) => {
                          setReceivedDate(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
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
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            //setStyleOption([]);
                            //setSelectedStyle({ label: "", value: "" });
                            //setPoOption([]);
                            //setSelectedPo({ label: "", value: "" });
                            // setColorOption([]);
                            // setSelectedColor({ label: "", value: "" });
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
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              //setStyleOption([]);
                              //setSelectedStyle({ label: "", value: "" });

                              //handleChangeSeason(selectedBuyer.value,e.value);
                              loadStyle(selectedBuyer.value, e.value, 0);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              //setPoOption([]);
                              //setSelectedPo({ label: "", value: "" });
                              // setColorOption([]);
                              // setSelectedColor({ label: "", value: "" });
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-8">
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
                              //setPoOption([]),
                              //setSelectedPo({ label: "", value: "" }),
                              //handleChangeStyle(selectedBuyer.value,selectedSeason.value,val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )

                              // setColorOption([]),
                              // setSelectedColor({ label: "", value: "" })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
                          }}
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
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              // setColorOption([]),
                              // setSelectedColor({ label: "", value: "" }),

                              //handleChangePo(val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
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
                    <label className="control-label">Sent From:</label>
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
                          options={sendFromOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSentForm({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSentFrom.value,
                            label: selectedSentFrom.label,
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
                    <label className="control-label "> </label>
                  </div>
                  <div className="col-lg-6 ">
                    <button
                      id="btnAddNew"
                      className="btn btn-primary"
                      type="button"
                      onClick={getGridList}
                    >
                      <i className="fa fa-search"></i>Find
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {data.length > 0 && (
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Ins. Offer Date:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="datetime-local"
                        style={inputStyle}
                        name="date"
                        id="date"
                        // defaultValue={date}
                        value={inspectionOfferDate}
                        onChange={(e) => {
                          debugger;
                          setInspectionOfferDate(e.target.value);
                        }}
                      />
                      <p
                        style={{
                          fontSize: "11px",
                          marginBottom: "0px",
                          color: "#1684e9",
                        }}
                      >
                        (MM/DD/YYYY HH:MI AM)
                      </p>
                    </div>
                  </div>
                </div>

                {/* <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label required">
                        Ins. Offer Date:
                      </label>
                      <div className="col-md-8">
                        <input
                          type="date"
                          style={inputStyle}
                          name="date"
                          id="date"
                          defaultValue={inspectionOfferDate}
                          value={inspectionOfferDate}
                          onChange={(e) => {
                            setInspectionOfferDate(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div> */}

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label pull-right required">
                        Assign To:
                      </label>
                    </div>

                    <div className="col-lg-8 ">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                width: 400,
                              }),
                            }}
                            getOptionLabel={(e) => e.username}
                            getOptionValue={(e) => e.id}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                                //   setisView(false);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedUser({
                                  label: val.username,
                                  value: val.id,
                                }),
                                setIsSubmitDisabled(false)
                              )
                            }
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label pull-right">
                        Inspection By:
                      </label>
                    </div>

                    <div className="col-lg-8 ">
                      <input
                        Autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="inspectionBy"
                        min="0"
                        step="0.01"
                        value={inspectionBy}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setInspectionBy(e.target.value);
                          setIsSubmitDisabled(false);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2 ml-5">
                  <div className="row  bg-info p-2">
                    <div className="col-lg-6 text-right">
                      <label className="control-label">
                        Total Send Carton:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="totalBalance"
                        min="0"
                        step="0.01"
                        value={totalBalance}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {data.length > 0 && (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
              title=""
              onSelectionChange={handleSelectChange}
              columns={columns}
              data={data}
              icons={tableIcons}
              style={{
                // whiteSpace: "pre",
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
                maxBodyHeight: "550px",
                minBodyHeight: "300px",
                overflowY: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
          </Grid>
        </Grid>
        //   <Grid container spacing={1}>
        //   <Grid item xs={12}>
        //     <MaterialTable
        //       title=""
        //       onSelectionChange={handleSelectChange}
        //       columns={columns}
        //       data={data}
        //       icons={tableIcons}
        //       // options={{
        //       //   paging: false,
        //       //   headerStyle: {
        //       //     position: "sticky",
        //       //     top: "0",
        //       //     backgroundColor: "#066791",
        //       //     color: "#fff",
        //       //     fontSize: "10px",
        //       //   },
        //       //   maxBodyHeight: "500px",

        //       //   selection: true,

        //       // }}
        //       style={{
        //         whiteSpace: "pre",
        //         overflowY: "auto",
        //         textOverflow: "ellipsis",
        //       }}
        //       options={{
        //         selection: true,
        //         showTitle: false,
        //         toolbar: true,
        //         search: true,
        //         paging: true,
        //         headerStyle: {
        //           position: "static",
        //           top: "0",
        //           backgroundColor: "#3c8dbc",
        //           color: "#fff",
        //           // <--- ADD THIS AND IT WILL WORK
        //           height: 10,
        //           fontSize: "14px",
        //           overflow: "hidden",
        //         },
        //         cellStyle: {
        //           backgroundColor: "#05AABE",
        //           color: "#fff",
        //           height: "15px",
        //           padding: "1px",
        //           textAlign: "center",
        //         },
        //         rowStyle: {
        //           fontSize: "13px",
        //           border: "none",
        //           height: "10px",
        //           padding: "1px",
        //         },
        //         width: "600px",
        //         maxBodyHeight: "500px",
        //         overflowY: "inherit",
        //         actionsColumnIndex: -1,
        //         addRowPosition: "first",
        //       }}
        //     />
        //   </Grid>
        // </Grid>
      )}

      <div>
        <div className="form-row justify-content-end">
          <div className="form-group col-md-4 justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              {data.length > 0 && (
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Submit
                </button>
              )}
              <button className="btn btn-danger" onClick={resetForm}>
                <i className="fa fa-repeat "> </i> Reset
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
export default InspectionOfferCreate;
