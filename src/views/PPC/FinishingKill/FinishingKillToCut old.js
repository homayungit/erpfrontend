import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";

function FinishingKillToCutOld() {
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

  const [totalPolyCutQty, setTotalPolyCutQty] = useState(0);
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


  useEffect(() => {
    loadBuyerOptions();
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
      .post(`Common/getStyleBuyerSeason/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}`)
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;

    instance
      .post(`Common/PObyBuyerSeasonStyle/${encodeURIComponent(buyerid)}/${encodeURIComponent(seasonid)}/${encodeURIComponent(value)}`)
      .then((res) => setPoOption(res.data.res));
  };

  const GetPolyInput = () => {
    setData([]);

    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPoList ? selectedPoList : 0;

    if (buyer && season && style) {
      return instance
        .post(
          `PolyEntry/get_all_killed_data/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(style)}/${encodeURIComponent(po)}`
        )
        .then((res) => {
          if (res.data.res) {
            setSubmitBtnEnDis(false);
            var result = JSON.parse(res.data.res);
            console.log(result);
            setTotalPolyCutQty(0);
            setTotalPackingCutQty(0);
            setTotalInspectionCutQty(0);
            setData(result);
          } else {
            toast.error("No Data Found ...!!!");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  var Columns = [
    {
      title: "sl",
      field: "sl",
      render: (p) => {
        return p.tableData.id ? p.tableData.id + 1 : 1;
      },
    },
    {
      title: "PO",
      field: "PoNo",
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
    //   title: "Total Kill Qty",
    //   field: "TotalKillQty",
    // },
    // {
    //   title: "Tot Prev Cut Qty",
    //   field: "TotPreviousCutQty",
    //   render: (props) => {
    //     return props.PreviousKillQty ? props.PreviousKillQty : "";
    //   },
    // },
    {
      title: "Killed Qty",
      field: "KilledQty",
    },
    {
      title: "Available Qty",
      field: "AvailableQty",
      render: (p) => {
        return (
          <div style={{ textAlign: "center" }}>{p.AvailableQty}</div>
        );
      },
    },
    {
      title: "Enter Qty",
      field: "EnterQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.EnterQty || ""}
            onChange={(e) => {
              if (
                parseInt(e.target.value) > parseInt(props.AvailableQty)
              ) {
                props.EnterQty = 0;
                e.target.value = 0;

                setData((data) => [...data]);

                toast.error(
                  "Quantity can't be more than available Qty"
                );
              } else {
                props.EnterQty = parseInt(e.target.value);

                setData((data) => [...data]);
              }

              let vPolyKillQty = 0;
              data.forEach((e) => {
                vPolyKillQty =
                  parseInt(vPolyKillQty) +
                  parseInt(e.EnterQty ? e.EnterQty : 0);
              });
              setTotalPolyCutQty(parseInt(vPolyKillQty));
            }}
          />
        );
      },
    },
    // {
    //   title: "Poly Cut Qty",
    //   field: "EnterQty",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         value={props.EnterQty || ""}
    //         onChange={(e) => {
    //           if (
    //             parseInt(e.target.value) > parseInt(props.AvailableQty)
    //           ) {
    //             props.EnterQty = 0;
    //             e.target.value = 0;
    //             props.CuttingQty =
    //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0) +
    //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);

    //             setData((data) => [...data]);

    //             toast.error(
    //               "Poly quantity cannot be more than available quantity"
    //             );
    //           } else {
    //             props.EnterQty = parseInt(e.target.value);
    //             props.CuttingQty =
    //               parseInt(e.target.value) +
    //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0) +
    //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);
    //             setData((data) => [...data]);
    //           }

    //           let vPolyKillQty = 0;
    //           data.forEach((e) => {
    //             vPolyKillQty =
    //               parseInt(vPolyKillQty) +
    //               parseInt(e.EnterQty ? e.EnterQty : 0);
    //           });
    //           setTotalPolyCutQty(parseInt(vPolyKillQty));
    //         }}
    //       />
    //     );
    //   },
    // }
    // ,
    // {
    //   title: "Avail Pack Qty",
    //   field: "AvailablePackingKillQty",
    //   render: (p) => {
    //     return (
    //       <div style={{ textAlign: "center" }}>{p.AvailablePackingKillQty}</div>
    //     );
    //   },
    // },
    // {
    //   title: "Pack cut Qty",
    //   field: "PackingCutQty",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         value={props.PackingCutQty || ""}
    //         onChange={(e) => {
    //           if (
    //             parseInt(e.target.value) >
    //             parseInt(props.AvailablePackingKillQty)
    //           ) {
    //             props.PackingCutQty = 0;
    //             e.target.value = 0;
    //             props.CuttingQty =
    //               parseInt(props.EnterQty ? props.EnterQty : 0) +
    //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);

    //             setData((data) => [...data]);

    //             toast.dark(
    //               "Packing quantity cannot be more than available quantity"
    //             );
    //           } else {
    //             props.PackingCutQty = parseInt(e.target.value);
    //             props.CuttingQty =
    //               parseInt(e.target.value) +
    //               parseInt(props.EnterQty ? props.EnterQty : 0) +
    //               parseInt(props.InspectionCutQty ? props.InspectionCutQty : 0);
    //             setData((data) => [...data]);
    //           }

    //           let vPackingKillQty = 0;
    //           data.forEach((e) => {
    //             vPackingKillQty =
    //               parseInt(vPackingKillQty) +
    //               parseInt(e.PackingCutQty ? e.PackingCutQty : 0);
    //           });
    //           setTotalPackingCutQty(parseInt(vPackingKillQty));
    //         }}
    //       />
    //     );
    //   },
    // },
    // {
    //   title: "Avail Insp Qty",
    //   field: "AvailableInspectionKillQty",
    //   render: (p) => {
    //     return (
    //       <div style={{ textAlign: "center" }}>
    //         {p.AvailableInspectionKillQty}
    //       </div>
    //     );
    //   },
    // },
    // {
    //   title: "Insp cut Qty",
    //   field: "InspectionCutQty",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         value={props.InspectionCutQty || ""}
    //         onChange={(e) => {
    //           if (
    //             parseInt(e.target.value) >
    //             parseInt(props.AvailableInspectionKillQty)
    //           ) {
    //             props.InspectionCutQty = 0;
    //             e.target.value = 0;
    //             props.CuttingQty =
    //               parseInt(props.EnterQty ? props.EnterQty : 0) +
    //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0);

    //             setData((data) => [...data]);

    //             toast.info(
    //               "Inspection quantity cannot be more than available quantity"
    //             );
    //           } else {
    //             props.InspectionCutQty = parseInt(e.target.value);
    //             props.CuttingQty =
    //               parseInt(e.target.value) +
    //               parseInt(props.EnterQty ? props.EnterQty : 0) +
    //               parseInt(props.PackingCutQty ? props.PackingCutQty : 0);
    //             setData((data) => [...data]);
    //           }

    //           let vInspectionKillQty = 0;
    //           data.forEach((e) => {
    //             vInspectionKillQty =
    //               parseInt(vInspectionKillQty) +
    //               parseInt(e.InspectionCutQty ? e.InspectionCutQty : 0);
    //           });
    //           setTotalInspectionCutQty(parseInt(vInspectionKillQty));
    //         }}
    //       />
    //     );
    //   },
    // },
    // {
    //   title: "tot Cut Qty",
    //   field: "CuttingQty",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         value={props.CuttingQty || ""}
    //         readOnly
    //       />
    //     );
    //   },
    // },
    {
      title: "Ship Date",
      field: "ShipDate",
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
      title: "Destination",
      field: "DestinationPlace",
    },
    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    data.forEach((elem) => {
      if (parseInt(elem.EnterQty) > 0) {
        DetailArray.push({
          id: 0,
          pono: elem.PoNo,
          color: elem.Color,
          size: elem.Size,
          EnterQty: elem.EnterQty,
          packingcutqty: 0,
          inspectioncutqty: 0,

          // packingcutqty: elem.PackingCutQty ? elem.PackingCutQty : 0,
          // inspectioncutqty: elem.InspectionCutQty ? elem.InspectionCutQty : 0,
          totalcutqty: elem.CuttingQty ? elem.CuttingQty : 0,
          shipdate: elem.ShipDate,
          buydate: elem.BuyDate ? elem.BuyDate : null,
          protono: elem.ProtoNo ? elem.ProtoNo : null,
          setcode: elem.SetCode ? elem.SetCode : null,
          destinationplace: elem.DestinationPlace
            ? elem.DestinationPlace
            : null,
          deliveryplace: elem.DeliveryPlace ? elem.DeliveryPlace : null,
          itemnumber: elem.ItemNumber ? elem.ItemNumber : null,
          active: 1,
          ssogno: 0,
          comments: "",
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    const masterData = {};
    masterData.id = 0;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post("PolyEntry/CreateUpdateKillCut", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);

          if (parseInt(vMasterId)) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              resetForm();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      toast.error(`Details data not found`);
      setSubmitBtnEnDis(false);
    }
  };

  const resetForm = (e) => {
    setSubmitBtnEnDis(false);
    setStyleOption(null);
    setSelectedStyle([]);
    setSeason([]);
    setSelectedSeason({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setTotalPolyCutQty(0);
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

                            setSubmitBtnEnDis(false);
                            setStyleOption(null);
                            setSelectedStyle([]);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setTotalPolyCutQty(0);
                            setData([]);
                            setSelectedPo(null);
                            setPoOption([]);
                            setSelectedPoList(null);
                            setSelectedPoNameList(null);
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

                              setSubmitBtnEnDis(false);
                              setStyleOption(null);
                              setSelectedStyle([]);
                              setTotalPolyCutQty(0);
                              setData([]);
                              setSelectedPo(null);
                              setPoOption([]);
                              setSelectedPoList(null);
                              setSelectedPoNameList(null);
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

                              setSubmitBtnEnDis(false);
                              setData([]);
                              setSelectedPo(null);
                              setPoOption([]);
                              setSelectedPoList(null);
                              setSelectedPoNameList(null);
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

                                setSubmitBtnEnDis(false);
                                setData([]);
                              } else {
                                setSelectedPo(null);
                                setSelectedPoList(null);
                                setData([]);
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
                            value={totalPolyCutQty}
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
                              parseInt(totalPolyCutQty) +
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

              {data.length > 0 ? (
                <>
                  <div
                    className="form-group col-md-3 bg-info pt-3"
                    style={{ borderRadius: "4px" }}
                  >
                    <div className="row form-group">
                      <label className="col-md-4 control-label">
                        Total Poly Cut Qty:
                      </label>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="totalIssueQty"
                          min="0"
                          step="0.01"
                          value={totalPolyCutQty}
                          ref={register({ required: true })}
                          onChange={(e) => { }}
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="form-group col-md-3"></div>
              )}

              <div className="form-group col-md-9">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={GetPolyInput}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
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
      {data.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                // title="Size List"
                // nodeRef={nodeRef}
                columns={Columns}
                data={data}
                style={{
                  boxShadow: "none",
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  filtering: false,
                  selection: false,
                  search: true,
                  toolbar: true,
                  paging: false,
                  showTitle: false,
                  // columnResizable: true,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,

                    fontSize: "11px",
                    textAlign: "left",
                    textTransform: "uppercase",

                    paddingTop: "9px",
                    paddingBottom: "9px",
                  },
                  cellStyle: {
                    position: "sticky",
                    color: "#000000",
                    height: 25,
                    fontSize: "12px",
                    textAlign: "left",
                    fontWeight: "boalder",
                  },
                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },
                  width: "900px",
                  minBodyHeight: "300px",
                  maxBodyHeight: "530px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -0,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>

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
      ) : null}
    </>
  );
}
export default FinishingKillToCutOld;
