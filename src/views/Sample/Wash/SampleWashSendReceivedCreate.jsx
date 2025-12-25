import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";

function SampleWashSendReceivedCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle2 = {
    width: "100%",
    height: "30px",
    border: "2px solid #d17243",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    { mode: "onTouched" }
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

  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [factoryOption, setFactoryOption] = useState();
  const [selectedFactory, setSelectedFactory] = useState({
    value: 0,
    label: "",
    address: "",
    contactperson: "",
    contactno: "",
    email: "",
  });
  const [departmentOption, setDepartmentOption] = useState();
  const [selectedDepartment, setSelectedDepartment] = useState({
    label: "",
    value: 0,
  });
  const [refPersonOption, setRefPersonOption] = useState();
  const [selectedRefPerson, setSelectedRefPerson] = useState({
    label: "",
    value: 0,
  });
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [washOption, setWashOption] = useState([
    {
      label: "Send To Wash-1",
      value: "SendToWash-1",
    },
    {
      label: "Send To Rewash-2",
      value: "SendToRewash-2",
    },
    {
      label: "Send To Rewash-3",
      value: "SendToRewash-3",
    },
    {
      label: "Send To Rewash-4",
      value: "SendToRewash-4",
    },
    {
      label: "Send To Rewash-5",
      value: "SendToRewash-5",
    },
  ]);
  const [selectedWash, setSelectedWash] = useState({
    label: "",
    value: "",
  });
  const [isDisable, setIsDisable] = useState(false);
  const [isSaveBtnDisable, setisSaveBtnDisable] = useState(false);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [selectedGatePassCompany, setSelectedGatePassCompany] = useState({
    label: "",
    value: "",
  });
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: 0,
  });
  const [gatePass, setGatePass] = useState(null);
  const [challanNo, setChallanNo] = useState(null);
  const [through, setThrough] = useState(null);
  const [totalSendToWash, setTotalSendToWash] = useState(0);
  const [data, setData] = useState([]);
  const [tempData, setTempData] = useState([]);
  const [newData, setNewData] = useState([]);
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [gatePassNoOption, setGatePassNoOption] = useState();
  const [selectedGatePassNo, setSelectedGatePassNo] = useState({
    label: "",
    value: 0,
  });
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();

  useEffect(() => {
    loadBuyerOptions();
    getDate();
    loadCompany();
    loadDepartment();
    loadSampleType();
  }, []);

  const loadGatePass = (buyerId, search) => {
    var companyId = selectedCompany.value;
    instance
      .post(
        `SampleWash/get_smp_gatepass/${companyId}/${buyerId}/${encodeURIComponent(
          search
        )}`
      )
      .then((res) => {
        setGatePassNoOption(res.data.res);
      });
  };

  const loadReqOptions = (buyerId, search) => {
    var companyId = selectedCompany.value;
    instance
      .post(
        `SampleWash/get_smp_req/${companyId}/${buyerId}/${encodeURIComponent(
          search
        )}`
      )
      .then((res) => setReqOption(res.data.res));
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadSampleType = () => {
    return instance.post("MerchantSample/get_sample_type").then((res) => {
      setSampleTypeOption(res.data.res);
    });
  };

  const loadDepartment = () => {
    instance.post(`SendToWash/get_all_departments`).then((res) => {
      setDepartmentOption(res.data.res);
      setSelectedDepartment({
        label: res.data.res[14].label,
        value: res.data.res[14].value,
      });
      loadRefPerson(res.data.res[14].value);
    });
  };

  const loadRefPerson = (departmentid) => {
    setRefPersonOption([]);
    setSelectedRefPerson({ label: "", value: 0 });

    instance
      .post(
        `SendToWash/get_all_user_by_department/${encodeURIComponent(
          departmentid
        )}`
      )
      .then((res) => {
        setRefPersonOption(res.data.res);
        setSelectedRefPerson({
          label: "Amjadul Haque Mallick-04011000895",
          value: 142,
        });
      });
  };

  const getDate = () => {
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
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

  const getWashSendReceivedData = () => {
    debugger;
    setTempData([]);
    var reqid = selectedReq.value || "0";
    var gatepassno = selectedGatePassNo.value || "0";
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value || "0";
    var styleid = selectedStyle.value || "0";
    var washtype = selectedWash.value;
    var companyid = selectedCompany.value;

    if (buyerid && seasonid && styleid && washtype && companyid) {
      instance
        .post(
          `SampleWash/get_wash_send_received_data/${encodeURIComponent(
            reqid
          )}/${encodeURIComponent(gatepassno)}/${encodeURIComponent(
            buyerid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
            styleid
          )}/${encodeURIComponent(washtype)}/${encodeURIComponent(companyid)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);

          if (result != null) {
            setTempData([...result]);
          } else {
            toast.error(`Data not found`);
          }
        });
    } else {
      toast.error(`Please select all reuired filed`);
    }
  };

  var tempColumns = [
    {
      title: "Send Date",
      field: "SendDate",
    },
    {
      title: "Gate Pass No",
      field: "GatepassNo",
    },
    {
      title: "Challan No",
      field: "ChallanNo",
    },
    {
      title: "Req No",
      field: "RequisitionNo",
    },
    {
      title: "Season",
      field: "SeasonName",
    },
    {
      title: "Style",
      field: "StyleName",
    },
    {
      title: "Color",
      field: "ColorName",
    },
    {
      title: "Size",
      field: "SizeName",
    },
    {
      title: "Prev Rec Qty",
      field: "PreviousWashRecQty",
      headerStyle: {
        backgroundColor: "#DCBF70",
      },
    },
    {
      title: "Avail Qty",
      field: "AvailableQty",
    },
    {
      title: "Rec Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.RecQty ? props.RecQty : ""}
            onChange={(e) => {
              debugger;
              if (parseFloat(e.target.value) > parseFloat(props.AvailableQty)) {
                e.target.value = "";
                setTempData((tempData) => [...tempData]);

                toast.error("Wash qty cannot be greater than available qty");
              } else {
                props.RecQty = parseInt(e.target.value);
                setTempData((tempData) => [...tempData]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Style Type",
      field: "StyleTypeName",
    },
    {
      title: "GMT Type",
      field: "GmtTypeName",
    },
    {
      title: "GMT Sub Type",
      field: "GmtSubTypeName",
    },
    {
      title: "GP Com",
      field: "GatePassCompanyName",
    },
    {
      title: "com",
      field: "CompanyName",
    },
    {
      title: "SEND MST ID",
      field: "WashSendMstId",
    },
    {
      title: "SEND DTL ID",
      field: "WashSendDtlId",
    },
  ];

  var columns = [
    {
      title: "Send Date",
      field: "SendDate",
    },
    {
      title: "Gate Pass No",
      field: "GatepassNo",
    },
    {
      title: "Challan No",
      field: "ChallanNo",
    },
    {
      title: "Req No",
      field: "RequisitionNo",
    },
    {
      title: "Season",
      field: "SeasonName",
    },
    {
      title: "Style",
      field: "StyleName",
    },
    {
      title: "Color",
      field: "ColorName",
    },
    {
      title: "Size",
      field: "SizeName",
    },
    {
      title: "Rec Qty",
      field: "RecQty",
    },
    {
      title: "Style Type",
      field: "StyleTypeName",
    },
    {
      title: "GMT Type",
      field: "GmtTypeName",
    },
    {
      title: "GMT Sub Type",
      field: "GmtSubTypeName",
    },
    {
      title: "GP.Com",
      field: "GatePassCompanyName",
    },
    {
      title: "com",
      field: "CompanyName",
    },
    {
      title: "SEND MST ID",
      field: "WashSendMstId",
    },
    {
      title: "SEND DTL ID",
      field: "WashSendDtlId",
    },
  ];

  const AddItemToList = () => {
    debugger;
    setNewData([]);

    var detailsDataCheckStatus = 1;
    var vExistRecCheckStatus = 0;

    tempData.map((e) => {
      if (parseInt(e.RecQty) > 0) {
        detailsDataCheckStatus = 0;

        data.map((ele) => {
          if (
            e.WashSendMstId == ele.WashSendMstId &&
            e.WashSendDtlId == ele.WashSendDtlId &&
            e.GatepassNo == ele.GatepassNo &&
            e.ReqSizeDtlId == ele.ReqSizeDtlId &&
            e.RequisitionId == ele.RequisitionId &&
            e.SeasonId == ele.SeasonId &&
            e.StyleId == ele.StyleId &&
            e.ColorId == ele.ColorId &&
            e.SizeId == ele.SizeId
          ) {
            vExistRecCheckStatus = 1;
          }
        });

        if (parseInt(vExistRecCheckStatus) == 0) {
          var tableRowData = {};
          tableRowData.WashSendMstId = e.WashSendMstId;
          tableRowData.WashSendDtlId = e.WashSendDtlId;
          tableRowData.GatepassNo = e.GatepassNo;
          tableRowData.RequisitionId = e.RequisitionId;
          tableRowData.RequisitionNo = e.RequisitionNo;
          tableRowData.SendDate = e.SendDate;
          tableRowData.ChallanNo = e.ChallanNo;
          tableRowData.GatePassCompanyName = e.GatePassCompanyName;
          tableRowData.CompanyName = e.CompanyName;
          tableRowData.SeasonId = e.SeasonId;
          tableRowData.SeasonName = e.SeasonName;
          tableRowData.StyleId = e.StyleId;
          tableRowData.StyleName = e.StyleName;
          tableRowData.ColorId = e.ColorId;
          tableRowData.ColorName = e.ColorName;
          tableRowData.SizeId = e.SizeId;
          tableRowData.SizeName = e.SizeName;
          tableRowData.ReqSizeDtlId = e.ReqSizeDtlId;
          tableRowData.StyleTypeId = e.StyleTypeId;
          tableRowData.StyleTypeName = e.StyleTypeName;
          tableRowData.GmtTypeId = e.GmtTypeId;
          tableRowData.GmtTypeName = e.GmtTypeName;
          tableRowData.GmtSubTypeId = e.GmtSubTypeId;
          tableRowData.GmtSubTypeName = e.GmtSubTypeName;
          tableRowData.RecQty = e.RecQty;

          newData.push(tableRowData);
        }
      }
    });

    if (parseInt(detailsDataCheckStatus) == 0) {
      if (parseInt(vExistRecCheckStatus) == 0) {
        setData([...data, ...newData]);
        setTempData([]);
        setIsDisable(true);

        newData.map((e) => {
          setTotalSendToWash(parseInt(totalSendToWash) + parseInt(e.RecQty));
        });
      } else {
        toast.warning(`Selected data already added`);
      }
    } else {
      toast.error(`Details data not found`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);

    var vTotal;
    dataDelete.map((e) => {
      vTotal = parseInt(vTotal) + parseInt(e.RecQty);
    });

    setTotalSendToWash(parseInt(vTotal || 0));

    resolve();
  };

  const resetForm = () => {
    setData([]);
    setTempData([]);
    setNewData([]);
    setFromDate("");
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setColorOption([]);
    setSelectedWash({ label: "", value: 0 });
    getDate();
    setTotalSendToWash(0);
    setisSaveBtnDisable(false);
  };

  const postSaveFn = () => {
    const masterData = {};
    var DetailArray = [];

    data?.forEach((e) => {
      DetailArray.push({
        id: 0,
        washsendmstid: e.WashSendMstId,
        washsenddtlid: e.WashSendDtlId,
        gatepassno: e.GatepassNo,
        requisitionid: e.RequisitionId,
        seasonid: e.SeasonId,
        styleid: e.StyleId,
        colorid: e.ColorId,
        sizeid: e.SizeId,
        reqsizedtlid: e.ReqSizeDtlId,
        styletypeid: e.StyleTypeId,
        gmttypeid: e.GmtTypeId,
        gmtsubtypeid: e.GmtSubTypeId,
        recqty: e.RecQty,
        active: 1,
        ssogno: 0,
      });
    });

    masterData.id = 0;
    masterData.companyid = selectedCompany.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.washtype = selectedWash.value;
    masterData.recdate = fromdate;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.userid = globalValue.userid;
    masterData.adloginid = globalValue.adloginid;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (fromdate && selectedBuyer.value && selectedCompany.value) {
      if (DetailArray.length > 0) {
        instance
          .post("SampleWash/CreateSampleWashReceived", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                resetForm();
                backToList();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
              setisSaveBtnDisable(false);
            }
          });
      } else {
        toast.error(`Details data not found`);
        setisSaveBtnDisable(false);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
      setisSaveBtnDisable(false);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Company:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });

                          setData([]);
                          setTempData([]);
                          setNewData([]);
                          setTotalSendToWash(0);
                          setSelectedBuyer({ label: "", value: 0 });
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: 0 });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: 0 });
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                        isDisabled={isDisable}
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({ label: e.label, value: e.value });
                          setData([]);
                          setTempData([]);
                          setNewData([]);
                          setTotalSendToWash(0);
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: 0 });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });

                          handleChangeBuyer(e.value);

                          loadReqOptions(e.value, "0");
                          loadGatePass(e.value, "0");
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={isDisable}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            setTempData([]);
                            setNewData([]);
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: 0 });

                            handleChangeSeason(e.value);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            setTempData([]);
                            setNewData([]);
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={reqOption}
                        onChange={(e) => {
                          setSelectedReq({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        onInputChange={(e, value) => {
                          loadReqOptions(selectedBuyer.value, e);
                        }}
                        value={{
                          value: selectedReq.value,
                          label: selectedReq.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Gate Pass No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={gatePassNoOption}
                        onChange={(e) => {
                          setSelectedGatePassNo({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        onInputChange={(e, value) => {
                          loadReqOptions(fromdate, e);
                        }}
                        value={{
                          value: selectedGatePassNo.value,
                          label: selectedGatePassNo.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Receipt Type:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="styleId"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={washOption}
                        onChange={(e) => {
                          setSelectedWash({
                            value: e.value,
                            label: e.label,
                          });

                          setData([]);
                          setTempData([]);
                          setNewData([]);
                          setTotalSendToWash(0);
                        }}
                        value={{
                          value: selectedWash.value,
                          label: selectedWash.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Received Date:{" "}
                  </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    // defaultValue={fromdate}
                    value={fromdate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-6"></div>
            <div
              className="form-group col-md-3"
              style={{
                paddingTop: "5px",
                backgroundColor: "#e1bb66e0",
                color: "black",
                fontWeight: "bolder",
                fontSize: "15px",
                borderRadius: "4px",
              }}
            >
              <div className="row">
                <div className="col-md-8 text-right">
                  <label className="control-label">Total Received Qty</label>
                </div>
                <div className="col-md-2 ">{totalSendToWash}</div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                  onClick={getWashSendReceivedData}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
          <div className="form-row">
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={tempColumns}
                  title={"SEND DETAILS DATA"}
                  icons={tableIcons}
                  data={tempData}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                  }}
                  options={{
                    selection: false,
                    filtering: false,
                    paging: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      padding: "5px 0px 5px 12px",
                      // textAlign: "center",
                    },
                    rowStyle: {
                      transition: "all 300000ms ease 0s",
                      backgroundColor: "white",
                      color: "black",
                      opacity: "6.2 !important",
                      textAlign: "center",
                    },
                    width: "600px",
                    maxBodyHeight: "400px",
                    // minBodyHeight: "300px",
                    overflowY: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
            <div className="form-group col-md-12">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "4px" }}
                  onClick={AddItemToList}
                >
                  <i class="fa fa-plus" aria-hidden="true"></i> Add To List
                </button>
              </div>
            </div>
          </div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="SEND DATA"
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
                  // filtering: true,
                  paging: false,
                  toolbar: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#DCBF70",
                    color: "black",
                    textTransform: "uppercase",
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    padding: "5px 0px 5px 0px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    color: "#000000",
                    height: 25,
                    padding: 2,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },
                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },
                  width: "600px",
                  maxBodyHeight: "600px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -0,
                  addRowPosition: "first",
                }}
                editable={{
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
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setisSaveBtnDisable(true);
                    postSaveFn();
                  }}
                  disabled={isSaveBtnDisable}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default SampleWashSendReceivedCreate;
