import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function SampleWashSendEdit() {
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
  const { Id } = useParams();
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
  const [isDisable, setIsDisable] = useState(true);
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
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();
  const [VehicleNoOption, setVehicleNoOption] = useState();
  const [selectedVehicleNo, setSelectedVehicleNo] = useState({
    label: "",
    value: "",
  });
  const [DriverNameOption, setDriverNameOption] = useState();
  const [selectedDriverName, setSelectedDriverName] = useState({
    label: "",
    value: "",
  });
  const [DriverMobile, setDriverMobile] = useState();
  const [LicenseNo, setLicenseNo] = useState();

  useEffect(() => {
    loadDepartment();
    loadSampleType();
    GetMasterByID();
  }, []);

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

  const loadBuyerNominatedFactory = (buyer) => {
    setFactoryOption([]);
    setSelectedFactory({
      value: 0,
      label: "",
      address: "",
      contactperson: "",
      contactno: "",
      email: "",
    });
    instance
      .post(
        `SendToWash/get_all_BuyerNominated_factory/${encodeURIComponent(buyer)}`
      )
      .then((res) => setFactoryOption(res.data.res));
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

  const loadColor = (styleId) => {
    setColorOption([]);
    setSelectedColor({ value: 0, label: "All Color" });

    var CompanyId = selectedCompany.value;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;

    instance
      .post(
        `SampleWash/get_send_wash_color/${encodeURIComponent(
          CompanyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        var color = res.data.res;
        color.unshift({ value: 0, label: "All Color" });
        setColorOption(color);
      });
  };

  const loadVehicleNoOption = (value) => {
    const param = value || "0";
    instance
      .post(`SampleWash/get_vehicle_no/${encodeURIComponent(param)}`)
      .then((res) => {
        setVehicleNoOption(res.data.res);
      });
  };

  const loadDriverNameOption = (value) => {
    const param = value || "0";
    instance
      .post(`SampleWash/get_driver_name/${encodeURIComponent(param)}`)
      .then((res) => {
        setDriverNameOption(res.data.res);
      });
  };

  const GetMasterByID = () => {
    instance
      .post(`SampleWash/get_wash_send_data_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result != null) {
          loadBuyerNominatedFactory(result[0].BuyerId);

          setSelectedCompany({
            label: result[0].CompanyName,
            value: result[0].CompanyId,
          });
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setSelectedSeason({
            label: result[0].SeasonName,
            value: result[0].SeasonId,
          });
          setSelectedStyle({
            label: result[0].StyleName,
            value: result[0].StyleId,
          });
          setSelectedColor({
            label: result[0].ColorName,
            value: result[0].ColorId,
          });
          setFromDate(result[0].SendDate);
          setSelectedGatePassCompany({
            label: result[0].GatePassCompanyName,
            value: result[0].GatePassCompanyId,
          });
          setGatePass(result[0].Gatepassno);
          setSelectedSampleType({
            label: result[0].SampleTypeName,
            value: result[0].SampleTypeId,
          });
          setSelectedDepartment({
            label: result[0].RefDepartmentName,
            value: result[0].RefDepartmentId,
          });
          setSelectedRefPerson({
            label: result[0].RefPersonName,
            value: result[0].RefPersonId,
          });
          setSelectedFactory({
            label: result[0].WashCompanyName,
            value: result[0].WashCompanyId,
            address: "",
            contactperson: "",
            contactno: "",
            email: "",
          });
          setThrough(result[0].Through);
          setChallanNo(result[0].ChallanNo);

          setSelectedVehicleNo({
            label: result[0].VehicleNo,
            value: result[0].VehicleNo,
          });
          setSelectedDriverName({
            label: result[0].DriverName,
            value: result[0].DriverName,
          });
          setDriverMobile(result[0].DriverMobile);
          setLicenseNo(result[0].LicenseNo);

          setSelectedWash({
            label: result[0].WashTypeName,
            value: result[0].WashTypeId,
          });

          setData(result[0]?.detailsData);

          var vTotal = 0;
          result[0].detailsData?.map((e) => {
            vTotal = parseInt(vTotal) + parseInt(e.SmpPpcQty);
          });

          setTotalSendToWash(vTotal);
        }
      });
  };

  const InsertGatePassNo = async () => {
    const tableName = "Smp_Wash_Send_Master";

    data.id = 0;
    data.tableName = tableName;
    data.active = 1;
    data.ssogno = 0;

    var fdata = { ...data, ...globalValue };

    await instance
      .post(
        "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
        JSON.stringify(fdata)
      )
      .then((res) => {
        res.data.res == "Duplicate found"
          ? toast.error("Duplicate Found")
          : // : toast.success("Saved");
            setGatePass(res.data.res);
      }, reset())
      .catch((error) => console.log(error));
  };

  var columns = [
    {
      title: "Requisition No",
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
      title: "Available Qty",
      field: "SmpPpcQty",
    },
    {
      title: "Send Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.SendQty ? props.SendQty : ""}
            onChange={(e) => {
              if (parseFloat(e.target.value) > parseFloat(props.SmpPpcQty)) {
                e.target.value = "";
                setData((data) => [...data]);

                toast.error("Wash qty cannot be greater than available qty");
              } else {
                props.SendQty = parseInt(e.target.value);
                setData((data) => [...data]);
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
  ];

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

  const resetForm = () => {
    setData([]);
    setTempData([]);
    setGatePass("");
    setChallanNo("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });
    setSelectedSampleType({ label: "", value: 0 });
    setSelectedFactory({
      value: 0,
      label: "",
      address: "",
      contactperson: "",
      contactno: "",
      email: "",
    });
    setSelectedWash([]);
    setTotalSendToWash(0);
    setThrough("");
    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);
  };

  const postSaveFn = () => {
    const masterData = {};
    var DetailArray = [];

    data?.forEach((e) => {
      DetailArray.push({
        id: e.Id || 0,
        requisitionid: e.RequisitionId,
        seasonid: e.SeasonId,
        styleid: e.StyleId,
        colorid: e.ColorId,
        sizeid: e.SizeId,
        reqsizedtlid: e.ReqSizeDtlId,
        styletypeid: e.StyleTypeId,
        gmttypeid: e.GmtTypeId,
        gmtsubtypeid: e.GmtSubTypeId,
        sendqty: e.SendQty,
        active: 1,
        ssogno: 0,
      });
    });

    masterData.id = Id || 0;
    masterData.companyid = selectedCompany.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.washtype = selectedWash.value;
    masterData.senddate = fromdate;
    masterData.gatepasscompanyid = selectedGatePassCompany.value;
    masterData.gatepassno = gatePass;
    masterData.sampletypeid = selectedSampleType.value;
    masterData.refdepartmentid = selectedDepartment.value;
    masterData.refpersonid = selectedRefPerson.value;
    masterData.washcompanyid = selectedFactory.value;
    masterData.through = through;
    masterData.challanno = challanNo;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.userid = globalValue.userid;
    masterData.adloginid = globalValue.adloginid;

    masterData.vehicleno = selectedVehicleNo.label;
    masterData.drivername = selectedDriverName.label;
    masterData.drivermobile = DriverMobile;
    masterData.licenseno = LicenseNo;

    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (
      fromdate &&
      selectedGatePassCompany.value &&
      gatePass &&
      selectedDepartment.value &&
      selectedRefPerson.value &&
      selectedFactory.value
    ) {
      if (DetailArray.length > 0) {
        instance
          .post("SampleWash/CreateSampleWashSend", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Update Successfully`);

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
                          loadBuyerNominatedFactory(e.value);
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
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
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Wash Type:</label>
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
                        }}
                        value={{
                          value: selectedWash.value,
                          label: selectedWash.label,
                        }}
                        isDisabled={isDisable}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-row">
                <div
                  className="form-group col-md-6"
                  style={{
                    paddingTop: "5px",
                    backgroundColor: "#e1bb66e0",
                    color: "black",
                    fontWeight: "bolder",
                    fontSize: "15px",
                    borderRadius: "4px",
                  }}
                >
                  <p>Total Send Qty {totalSendToWash}</p>
                </div>
                <div className="from-goup col-md-6">
                  <div className="pull-right">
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
                  </div>
                </div>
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
                  actionsColumnIndex: 0,
                  addRowPosition: "first",
                }}
                // editable={{
                //   onRowDelete: (deleteData) =>
                //     new Promise((resolve, reject) => {
                //       setTimeout(() => {
                //         handleRowDelete(deleteData, resolve);
                //         resolve();
                //       }, 700);
                //     }),
                // }}
              />
            </Grid>
          </Grid>
          <div className="form-row" style={{ paddingTop: "12px" }}>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Send Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    defaultValue={fromdate}
                    // value={fromdate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Gate Pass Company:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          setSelectedGatePassCompany({
                            label: e.label,
                            value: e.value,
                          });
                          InsertGatePassNo();
                        }}
                        value={{
                          value: selectedGatePassCompany.value,
                          label: selectedGatePassCompany.label,
                        }}
                        isDisabled={isDisable}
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
                  <label className="control-label">Gate Pass No: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle2}
                    name="gatepass"
                    id="gatepass"
                    defaultValue={gatePass}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Sample Type:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleTypeOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedSampleType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSampleType.value,
                          label: selectedSampleType.label,
                        }}
                      />
                    )}
                    name="sample type"
                    control={control}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Ref. Department:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={departmentOption}
                        onChange={(e) => {
                          loadRefPerson(e.value);
                          setSelectedDepartment({
                            value: e.value,
                            label: e.label,
                          });
                        }}
                        value={{
                          value: selectedDepartment.value,
                          label: selectedDepartment.label,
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">Ref. Person:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={refPersonOption}
                        onChange={(e) => {
                          setSelectedRefPerson({
                            value: e.value,
                            label: e.label,
                          });
                        }}
                        value={{
                          value: selectedRefPerson.value,
                          label: selectedRefPerson.label,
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
                    Wash Company:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={factoryOption}
                        onChange={(e) => {
                          setSelectedFactory({
                            value: e.value,
                            label: e.label,
                            address: e.address,
                            contactperson: e.contactperson,
                            contactno: e.contactno,
                            email: e.email,
                          });
                        }}
                        value={{
                          value: selectedFactory.value,
                          label: selectedFactory.label,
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
                <div className="col-md-4 text-right">
                  <label className="control-label">Through:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="through"
                    min="0"
                    step="1"
                    value={through}
                    onChange={(e) => {
                      setThrough(e.target.value);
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
                  <label className="control-label">Vehicle No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="nameoftoid"
                    defaultValue={{
                      value: selectedVehicleNo.value
                        ? selectedVehicleNo.value
                        : "",
                      label: selectedVehicleNo.label
                        ? selectedVehicleNo.label
                        : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedVehicleNo.value
                            ? selectedVehicleNo.value
                            : "",
                          label: selectedVehicleNo.label
                            ? selectedVehicleNo.label
                            : "",
                        }}
                        options={VehicleNoOption || []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedVehicleNo({
                              label: dddd,
                              value: dddd,
                            });
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                            loadVehicleNoOption(value);
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedVehicleNo({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">
                    Name of Carrier/Driver:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="addressid"
                    defaultValue={{
                      value: selectedDriverName.value
                        ? selectedDriverName.value
                        : "",
                      label: selectedDriverName.label
                        ? selectedDriverName.label
                        : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        // disabled={
                        //   parseInt(editdata?.serial) > 0 ? true : false
                        // }
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedDriverName.value
                            ? selectedDriverName.value
                            : "",
                          label: selectedDriverName.label
                            ? selectedDriverName.label
                            : "",
                        }}
                        options={DriverNameOption ? DriverNameOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedDriverName({
                              label: dddd,
                              value: dddd,
                            });
                            // setPo();
                            // setStyle();
                            // setColor();
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                            loadDriverNameOption(value);
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedDriverName({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>{" "}
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Mobile:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="DriverMobile"
                    value={DriverMobile}
                    onChange={(e) => {
                      setDriverMobile(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">License No:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="LicenseNo"
                    value={LicenseNo}
                    onChange={(e) => {
                      setLicenseNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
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
export default SampleWashSendEdit;
