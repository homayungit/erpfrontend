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

function SampleWashSendReceivedEdit() {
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
  const [gatePassNoOption, setGatePassNoOption] = useState();
  const [selectedGatePassNo, setSelectedGatePassNo] = useState({
    label: "",
    value: 0,
  });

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

  const GetMasterByID = () => {
    instance
      .post(`SampleWash/get_wash_received_data_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result != null) {
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setFromDate(result[0].RecDate);
          setData(result[0]?.detailsData);

          var vTotal = 0;
          result[0].detailsData?.map((e) => {
            vTotal = parseInt(vTotal) + parseInt(e.RecQty);
          });

          setTotalSendToWash(vTotal);
        }
      });
  };

  var columns = [
    {
      title: "Gate Pass No",
      field: "GatepassNo",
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
                setData((data) => [...data]);

                toast.error("Wash qty cannot be greater than available qty");
              } else {
                props.RecQty = parseInt(e.target.value);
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
    {
      title: "SEND MST ID",
      field: "WashSendMstId",
    },
    {
      title: "SEND DTL ID",
      field: "WashSendDtlId",
    },
  ];

  const postSaveFn = () => {
    const masterData = {};
    var DetailArray = [];

    data?.forEach((e) => {
      DetailArray.push({
        id: e.Id,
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

    masterData.id = Id;
    masterData.buyerid = selectedBuyer.value;
    masterData.washtype = selectedWash.value;
    masterData.recdate = fromdate;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.userid = globalValue.userid;
    masterData.adloginid = globalValue.adloginid;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (fromdate && selectedBuyer.value) {
      if (DetailArray.length > 0) {
        instance
          .post("SampleWash/CreateSampleWashReceived", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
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
                    isDisable="true"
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
export default SampleWashSendReceivedEdit;
