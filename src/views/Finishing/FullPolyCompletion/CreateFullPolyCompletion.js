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

function CreateFullPolyCompletion() {
  const history = useHistory();
  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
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

  // const [floorOption, setFloorOption] = useState([]);
  const [selectedFullPolyFloor, setSelectedFullPolyFloor] = useState({
    label: "",
    value: "",
  });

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
    // {
    //   label: "Without Accessories",
    //   value: "Without Accessories",
    // },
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
  const [fullPolyDate, setFullPolyDate] = useState(null);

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
  //   const [colorOption, setColorOption] = useState([]);
  //   const [selectedColor, setSelectedColor] = useState({
  //     label: "",
  //     value: "",
  //   });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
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
    setFullPolyDate(today);
    setCurrentDate(today);
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${
        encodeURIComponent(userId)}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance.post(`Common/getFloorByCompany/${
      encodeURIComponent(companyid)}`)
      .then((res) => {
      setFloorOption(res.data.res);
      console.log(res.data.res);
    });
  };

  const loadPolyFloor = (companyid) => {
    //debugger
    instance.post(`Common/getFloorByCompany/${
      encodeURIComponent(companyid)}`)
      .then((res) => {
      setPolyFloorOption(res.data.res);
      console.log(res.data.res);
    });
  };

  const loadBuyerOptions = (floorName) => {
    var companyId = selectedCompany.value;

    instance
      .post(`PolyPackCommon/get_ppc_buyer/${
        encodeURIComponent(companyId)}/${
          encodeURIComponent(floorName)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyer = value;

    instance
      .post(`PolyPackCommon/get_ppc_season/${
        encodeURIComponent(companyId)}/${
          encodeURIComponent(floorName)}/${
            encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var date = fullPolyDate;
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyer = selectedBuyer.value;

    instance
      .post(
        `PolyPackCommon/get_poly_without_accessories_style/${
          encodeURIComponent(companyId)}/${
            encodeURIComponent(floorName)}/${
              encodeURIComponent(buyer)}/${
                encodeURIComponent(season)}`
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
        `PolyPackCommon/get_ppc_po/${
          encodeURIComponent(companyId)}/${
            encodeURIComponent(floorName)}/${
              encodeURIComponent(buyerid)}/${
                encodeURIComponent(seasonid)}/${
                  encodeURIComponent(styleid)}/${
                    encodeURIComponent(operation)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handleChangePo = (value) => {
    debugger;
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = 0;
    var po = value;

    instance
      .post(
        `PolyPackCommon/get_poly_color_by_multi_po/${
          encodeURIComponent(companyId)}/${
            encodeURIComponent(floorName)}/${
              encodeURIComponent(buyerid)}/${
                encodeURIComponent(seasonid)}/${
                  encodeURIComponent(styleid)}/${
                    encodeURIComponent(operation)}/${
                      encodeURIComponent(po)}`
      )
      .then((res) => {
        debugger;
        setColorOption(res.data.res);
      });
  };
  const handleChangeColor = (value) => {
    debugger;
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = 0;
    var po = selectedPoList ? selectedPoList : 0;
    var color = value;

    instance
      .post(
        `PolyPackCommon/get_poly_size_by_multi_po_color/${
      encodeURIComponent(companyId)}/${
        encodeURIComponent(floorName)}/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}`
  )
      .then((res) => {
        debugger;
        setSizeOption(res.data.res);
      });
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

    var date = fullPolyDate;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = 0;
    var po = selectedPoList ? selectedPoList : 0;
    var PpcCompany = selectedCompany.value;
    var PpcFloor = selectedFloor.label;
    // var hourId = selectedHour.value;
    // var PolyCompany = selectedPolyCompany.value;
    // var PolyFloor = selectedPolyFloor.label;
    var color = selectedColor.label ? selectedColor.label : 0;
    var size = selectedSize.label ? selectedSize.label : 0;

    //debugger
    if (PpcCompany && PpcFloor && fullPolyDate && buyer && season && style) {
      return instance
        .post(
          `PolyEntry/get_full_poly_completion_data/${
            encodeURIComponent(PpcCompany)}/${
              encodeURIComponent(PpcFloor)}/${
                encodeURIComponent(buyer)}/${
                  encodeURIComponent(season)}/${
                    encodeURIComponent(style)}/${
                      encodeURIComponent(operation)}/${
                        encodeURIComponent(po)}/${
                          encodeURIComponent(color)}/${
                            encodeURIComponent(size)}/${
                              encodeURIComponent(date)}`
        )
        .then((res) => {
          debugger;
          if (res.data.res) {
            setSubmitBtnEnDis(false);

            ////debugger
            var result = JSON.parse(res.data.res);

            // var totalissueqty = 0;

            // result.map(function (e) {
            //   totalissueqty += parseInt(e.polyEntry);
            // });
            // setTotalIssueQty(totalissueqty ? totalissueqty : 0);
            // setCheckTotalIssueQty(totalissueqty ? totalissueqty : 0);
            // setInputtime(result[0].inputtime);
            // setTotalDisplay(true);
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
      title: "POLY DATE",
      field: "PolyDate",
    },
    // {
    //   title: "COMPANY",
    //   field: "Company",
    //   hidden: false,
    // },
    // {
    //   title: "FLOOR NAME",
    //   field: "FloorName",
    //   hidden: false,
    // },
    // {
    //   title: "BUYER NAME",
    //   field: "BuyerName",
    //   hidden: false,
    // },
    // {
    //   title: "SEASON NAME",
    //   field: "SeasonName",
    //   hidden: false,
    // },
    // {
    //   title: "STYLE",
    //   field: "Style",
    //   hidden: false,
    // },
    {
      title: "PO NO",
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
      title: "TOTAL POLY QTY",
      field: "TotalPolyQty",
    },
    {
      title: "TRANSFER QTY",
      field: "PoTransferQty",
    },
    {
      title: "AVAILABLE POLY QTY",
      field: "AvailablePolyQty",
    },
    {
      title: "TAKEN QTY",
      field: "fullPolyQty",
      render: (props, olddata) => {
        return (
          <input
            // disabled={inputDisabled}
            type="number"
            style={inputStyle1}
            value={props.fullPolyQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              data.forEach((element) => {
                debugger;

                if (element.tableData.id === props.tableData.id) {
                  debugger;
                  if (parseInt(e.target.value) > props.CheckPolyQty) {
                    toast.warning("Can't take more than poly qty");
                    props.fullPolyQty = props.CheckPolyQty;
                    props.AvailablePolyQty = 0;
                  } else {
                    if (e.target.value == "") {
                      props.AvailablePolyQty = props.CheckPolyQty;
                      props.fullPolyQty = "";
                    } else {
                      props.fullPolyQty = parseInt(e.target.value);
                      props.AvailablePolyQty =
                        props.CheckPolyQty - parseInt(e.target.value);
                    }
                  }
                }
              });

              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "POLY STATUS",
      field: "PolyStatus",
    },
    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },

    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
      //hidden: true,
    },

    // {
    //   title: "LINE NAME ",
    //   field: "LineName",
    // },
    // {
    //   title: "MST POLY QTY",
    //   field: "MstPolyQty",
    // },

    // {
    //   title: "POLY TYPE NAME",
    //   field: "PolyTypeName",
    // },
    // {
    //   title: "PPC REJECT QTY",
    //   field: "PpcRejectQty",
    // },
    // {
    //   title: "PpcRejectTypeId ",
    //   field: "PpcRejectTypeId",
    // },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
      //hidden: true,
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    // {
    //   title: "TYPE WISE QTY",
    //   field: "TypeWiseQty",
    //   // width: "120px",
    // },

    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
      width: "120px",
    },
    // {
    //   title: "detailsId",
    //   field: "detailsId",
    //   //width: "120px",
    // },
  ];

  const postAllData = () => {
    var DetailArray = [];
    data.map((dt) => {
      if (dt.tableData.checked === true && dt.fullPolyQty >= 0) {
        dt.userid = globalValue.userid;
        dt.adloginid = globalValue.adloginid;
        dt.fullpolydate = fullPolyDate;
        dt.polystatus = selectedPolyStatus.label;
        dt.fullpolyfloor = selectedFullPolyFloor.label;
        dt.fullpolyqty = dt.fullPolyQty;
        debugger;
        DetailArray.push(dt);
      }
    });

    const masterData = {};
    masterData.id = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      if (
        fullPolyDate &&
        selectedPolyStatus.label &&
        selectedFullPolyFloor.label
      ) {
        instance
          .post("PolyEntry/UpdateFullPolyDetails", JSON.stringify(master))
          .then((res) => {
            debugger;
            var vDetailsId = parseInt(res.data.res);

            if (parseInt(vDetailsId)) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                resetForm();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
            }
          });
      } else {
        toast.error("Please Select All Required Fields...");
      }
    } else {
      toast.error("Please Select Checkbox First");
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
    setSelectedFullPolyFloor({ label: "", value: "" });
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
    setSelectedSize({ label: "", value: "" });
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
                      Full Poly Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fullPolyDate}
                      // value={fromdate}
                      onChange={(e) => {
                        setFullPolyDate(e.target.value);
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
                      Poly Company:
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
                    <label className="control-label required">
                      Poly Floor:
                    </label>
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
                                handleChangePo(poGrp);
                              } else {
                                handleChangePo(0);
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Color :</label>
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
                            options={colorOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedColor({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeColor(e.label);

                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
                              setTotalDisplay(false);
                            }}
                            value={{
                              value: selectedColor.value,
                              label: selectedColor.label,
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
                    <label className="col-md-4  control-label">Size :</label>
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
                            options={sizeOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSize({
                                label: e.label,
                                value: e.value,
                              });
                              setLineOption([]);
                              setSelectedLineOption({ label: "", value: "" });
                              setData([]);
                              setTotalDisplay(false);
                            }}
                            value={{
                              value: selectedSize.value,
                              label: selectedSize.label,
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Full Poly Floor:
                    </label>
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

                            setSelectedFullPolyFloor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFullPolyFloor.value,
                            label: selectedFullPolyFloor.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              {/* <div className="form-group col-md-3">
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
              </div> */}
            </div>
            <div className="form-row justify-content-end">
              {/* <div className="row col-md-9 bg-info pt-3 ml-2"> */}
              {/* <div className="form-group col-md-4">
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
                </div> */}

              {/* {data.length > 0 && ( */}
              {/* <div className="form-group col-md-4">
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
                  </div> */}
              {/* // )} */}
              {/* </div> */}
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
                        // setSubmitBtnEnDis(true);
                        postAllData();
                      }}
                      // disabled={submitBtnEnDis}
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
export default CreateFullPolyCompletion;
