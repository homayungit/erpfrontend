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

function FinishingKillEntry() {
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

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState([null]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [totalPolyKillQty, setTotalPolyKillQty] = useState(0);
  const [totalPackingKillQty, setTotalPackingKillQty] = useState(0);
  const [totalInspectionKillQty, setTotalInspectionKillQty] = useState(0);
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
  const [lineValue, setLineValue] = useState(null);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });
  const [company, setCompanyValue] = useState([]);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });
  const [floor, setFloor] = useState([]);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [killDate, setKillDate] = useState(null);

  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
    getDate();
  }, []);

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setKillDate(today);
    // setCurrentDate(today);
  };

  const loadCompany = () => {
    return instance.post("Common/GetDropDownCompany").then((res) => {
      setCompanyValue(res.data.res);
    });
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setLineValue(null);

    return instance
      .post(`Common/GetCompanyWiseFloow/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloor(res.data.res);
      });
  };

  const loadLine = (floorID) => {
    setSelectedLine({ label: "", value: "" });

    var companyid = selectedCompany.value;
    return instance
      .post(
        `MasterLineInfo/get_line_by_floor_company_cascade/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(floorID)}`
      )
      .then((res) => {
        setLineValue(res.data.res);
      });
  };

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

  const GetPolyInput = () => {
    setData([]);

    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPoList ? selectedPoList : 0;

    if (buyer && season && style) {
      return instance
        .post(
          `PolyEntry/get_poly_kill_data/${encodeURIComponent(
            buyer
          )}/${encodeURIComponent(season)}/${encodeURIComponent(
            style
          )}/${encodeURIComponent(po)}`
        )
        .then((res) => {
          if (res.data.res) {
            setSubmitBtnEnDis(false);
            var result = JSON.parse(res.data.res);
            setTotalPolyKillQty(0);
            setTotalPackingKillQty(0);
            setTotalInspectionKillQty(0);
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
    {
      title: "POLY QTY",
      field: "TotalPolyQty",
    },
    {
      title: "Pre Kill Qty",
      field: "PreviousKillQty",
      render: (props) => {
        return props.PreviousKillQty ? props.PreviousKillQty : "";
      },
    },
    {
      title: "Available Qty",
      field: "AvailableQty",
      render: (props) => {
        return props.AvailableQty ? props.AvailableQty : "";
      },
    },
    {
      title: "Kill Qty",
      field: "PolyKillQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.PolyKillQty || ""}
            onChange={(e) => {
              if (parseInt(e.target.value) > parseInt(props.AvailableQty)) {
                props.PolyKillQty = 0;
                e.target.value = 0;

                setData((data) => [...data]);

                toast.error(
                  "Poly kill quantity cannot be more than available quantity"
                );
              } else {
                props.PolyKillQty = parseInt(e.target.value);
                setData((data) => [...data]);
              }

              let vPolyKillQty = 0;
              data.forEach((e) => {
                vPolyKillQty =
                  parseInt(vPolyKillQty) +
                  parseInt(e.PolyKillQty ? e.PolyKillQty : 0);
              });
              setTotalPolyKillQty(parseInt(vPolyKillQty));
            }}
          />
        );
      },
    },
    {
      title: "Ship Date",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "Destination",
      field: "DestinationPlace",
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
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const postAllData = () => {
    var DetailArray = [];

    data.forEach((elem) => {
      if (
        parseInt(elem.PolyKillQty) > 0
        // || parseInt(elem.PackingKillQty) > 0 ||
        // parseInt(elem.InspectionKillQty) > 0
      ) {
        DetailArray.push({
          id: 0,
          pono: elem.PoNo,
          color: elem.Color,
          size: elem.Size,
          polykillqty: elem.PolyKillQty ? elem.PolyKillQty : 0,
          packingkillqty: 0,
          inspectionkillqty: 0,

          // packingkillqty: elem.PackingKillQty ? elem.PackingKillQty : 0,
          // inspectionkillqty: elem.InspectionKillQty
          //   ? elem.InspectionKillQty
          //   : 0,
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

    masterData.companyid = selectedCompany.value;
    masterData.floorid = selectedFloor.value;
    masterData.lineid = selectedLine.value.toString();
    masterData.killdate = killDate;

    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (selectedCompany.value && selectedFloor.value && killDate) {
      if (DetailArray.length > 0) {
        instance
          .post("PolyEntry/CreateUpdatePolyKill", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);

            if (parseInt(vMasterId)) {
              toast.success(`Successfully Saved`);
              // instance.post(
              //   `PolyEntry/Kill_Entry_Send_To_Kafka/${encodeURIComponent(
              //     vMasterId
              //   )}`
              // );
              setTimeout(function () {
                resetForm();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
              setSubmitBtnEnDis(false);
            }
          });
      } else {
        toast.error(`Details data not found`);
        setSubmitBtnEnDis(false);
      }
    } else {
      toast.error(`Please select all reqired filed`);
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
    setTotalPolyKillQty(0);
    setData([]);
    setSelectedPo(null);
    setPoOption([]);
    setSelectedPoList(null);
    setSelectedPoNameList(null);
    setSelecteCompany({
      label: "",
      value: "",
    });
    setFloor([]);
    setSelecteFloor({
      label: "",
      value: "",
    });
    setLineValue([]);
    setSelectedLine({
      label: "",
      value: "",
    });
    getDate();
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
                            setTotalPolyKillQty(0);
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
                              setTotalPolyKillQty(0);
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
              {data.length > 0 ? (
                <>
                  <div
                    className="form-group col-md-3 bg-info pt-3"
                    style={{ borderRadius: "4px" }}
                  >
                    <div className="row form-group">
                      <label className="col-md-4 control-label">
                        Total Poly Kill Qty:
                      </label>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="totalIssueQty"
                          min="0"
                          step="0.01"
                          value={totalPolyKillQty}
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
            {data.length > 0 ? (
              <>
                <div className="form-row">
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
                            height: 10,
                            fontSize: "12px",
                            textAlign: "left",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 10,
                            padding: 2,
                          },
                          width: "900px",
                          minBodyHeight: "400px",
                          maxBodyHeight: "400px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -0,
                          addRowPosition: "first",
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
                <div className="form-row pt-4">
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Kill Date:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <input
                          type="date"
                          style={inputStyle}
                          name="killDate"
                          id="killDate"
                          defaultValue={killDate}
                          onChange={(e) => {
                            setKillDate(e.target.value);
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
                          Assi. Company:
                        </label>
                      </div>
                      <div className="col-lg-8">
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
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={company ? company : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedLine({ label: "", value: "" }),
                                  setSelecteFloor({ label: "", value: "" }),
                                  setFloor(null),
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
                          Assign Floor:
                        </label>
                      </div>
                      <div className="col-lg-8">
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
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={floor ? floor : []}
                              onChange={(val) => {
                                onChange(
                                  loadLine(val.value),
                                  (val.value, val.label),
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
                        <label className="control-label">Assign Line:</label>
                      </div>
                      <div className="col-lg-8">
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
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={lineValue ? lineValue : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedLine({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedLine.label,
                                value: selectedLine.value,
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
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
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
              </>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
export default FinishingKillEntry;
