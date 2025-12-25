import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import Grid from "@material-ui/core/Grid";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import jwt_decode from "jwt-decode";

function MPpcSmpReturnList() {
  const history = useHistory();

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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const [masterId, setMasterId] = useState();
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [Quantity, setQuantity] = useState();
  const [requisitionOption, seRequisitonOption] = useState();
  const [selectedRequisitionNo, setSelectedRequisitionNo] = useState({
    label: "",
    value: "",
  });
  const [date, setDate] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
  const [selectedNameOfTo, setSelectedNameOfTo] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [selectedAttention, setSelectedAttention] = useState(null);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [sampleFromOption, setSampleFromOption] = useState([]);
  const [selectedSampleFrom, setSelectedSampleFrom] = useState({
    label: "",
    value: "",
  });
  const [isReturn, setIsReturn] = useState(0);
  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  useEffect(() => {
    loadRequisitionNo("0");
    GetMasterByID();
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  var columns = [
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
    {
      title: "Sample Qty",
      field: "SampleQty",
    },
    {
      title: "Returned Qty",
      field: "PrevReturnQty",
    },
    {
      title: "Available Qty",
      field: "AvailableQty",
    },
    {
      title: "Return Qty",
      field: "ReturnQty",
      cellStyle: {
        color: "black",
        padding: 0,
        margin: 0,
        fontWeight: "bold",
        textAlign: "center",
      },
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            value={props.ReturnQty ? props.ReturnQty : ""}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                props.ReturnQty = 0;
                e.target.value = "";
              } else {
                if (e.target.value > props.AvailableQty) {
                  props.ReturnQty = 0;
                  e.target.value = "";
                  toast.error("Return qty can't greater than Available Qty...");
                } else {
                  props.ReturnQty = parseInt(e.target.value);
                }
              }
              setData((data) => [...data]);

            }}
          />
        );
      },
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
  ];

  const loadRequisitionNo = async (val) => {
    let value = val || "0";
    const res = await instance.post(
      `MerchantSample/load_requisition_no/${encodeURIComponent(value)}`
    );
    return seRequisitonOption(res.data.res);
  };

  const GetMasterByID = async () => {
    instance
      .post(
        `MerchantSample/get_merchant_ppc_sample_rtn_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setQuantity(result[0].ReturnQty);
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
        }
      });
  };


  const resetFields = () => {
    setData([]);
    setDate("");
    setSelectedCompany({
      label: "",
      value: "",
    });
    setIsReturn(0);
    setSelectedNameOfTo("");
    setSelectedAddress("");
    setSelectedAttention("");
    setSelectedUser({
      label: "",
      value: "",
    });
    setSelectedSampleType({
      label: "",
      value: "",
    });
    setSelectedSampleFrom({
      label: "",
      value: "",
    });
  }

  const getReqData = async () => {
    resetFields();
    if (selectedRequisitionNo.label) {
      instance
        .post(
          `MerchantSample/get_merchant_req_ppc_smp_rtn_data/${encodeURIComponent(Id)}/${encodeURIComponent(selectedRequisitionNo.label)}/${encodeURIComponent(selectedBuyer.value)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result !== null) {
            setData(result[0].details);
            setDate(result[0].Date);
            setSelectedCompany({
              value: result[0].CompanyId,
              label: result[0].CompanyName,
            });
            setSelectedBuyer({
              value: result[0].BuyerId,
              label: result[0].BuyerName,
            });
            setIsReturn(result[0].IsReturn);
            setSelectedNameOfTo(result[0].NameOfTo);
            setSelectedAddress(result[0].Address);
            setSelectedAttention(result[0].Attention);
            setSelectedUser({
              label: result[0].FullName,
              value: result[0].UserId,
            });
            if (result[0].details.length > 0) {
              setSelectedSampleType({
                label: result[0].details[0].SampleType,
                value: result[0].details[0].SampleTypeId,
              });
              setSelectedSampleFrom({
                label: result[0].details[0].SampleFrom,
                value: result[0].details[0].SampleFrom,
              });
            }
          } else {
            toast.error(`No Data Found !`);
          }
        });
    } else {
      toast.error(`Please select all required fileds`);
    }
  };

  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  const postAllData = () => {
    var DetailArray = [];
    var sumOfReturnQty = 0;

    data.forEach((data) => {
      if (parseInt(data.ReturnQty) > 0) {
        sumOfReturnQty += parseInt(data.ReturnQty);
        DetailArray.push({
          id: data.ReturnId,
          marchantPpcSmpRtnId: parseInt(Id),
          marchantSampleMstId: data.MasterId,
          marchantSampleDtlId: data.DetailsId,
          requisitionNo: selectedRequisitionNo.label,
          sampleFrom: data.SampleFrom,
          companyId: data.CompanyId,
          buyerId: data.BuyerId,
          seasonId: data.SeasonId,
          styleId: data.StyleId,
          po: data.Po,
          color: data.Color,
          size: data.Size,
          buyDate: data.BuyDate,
          shipDate: data.ShipDate,
          returnQty: data.ReturnQty,
          active: 1,
          isClosed: 0,
          comments: "",
          ...globalValue
        });
      }
    });


    if (sumOfReturnQty > Quantity) {
      toast.error(`Total Return Qty Can't be more than Required Quantity`);
      setIsSubmitDisable(false);
      return;
    }
    else if (DetailArray.length < 1) {
      toast.error(`Details data not found`);
      setIsSubmitDisable(false);
      return;
    } else {
      instance
        .post(
          "MerchantSample/MerchantPPCSampleReturnQtyAddUpdate",
          JSON.stringify(DetailArray)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);
            getReqData();
          } else {
            toast.error(`Data not saved`);
          }
        });
    }
    setIsSubmitDisable(false);
  };


  return (
    <div>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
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
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          setQuantity(0);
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
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Quantity:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="number"
                    style={inputStyle}
                    value={Quantity ? Quantity : ""}
                    onChange={(e) => {
                      setQuantity(e.target.value);
                    }}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Requisition NO:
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
                        options={requisitionOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedRequisitionNo({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedRequisitionNo.value,
                          label: selectedRequisitionNo.label,
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadRequisitionNo(e);
                          }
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
              <div className="form-row justify-content-end">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => {
                      getReqData();
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label  ">Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    disabled
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Company:</label>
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
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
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
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Sample From:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleFromOption ? sampleFromOption : ""}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedSampleFrom({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSampleFrom.value,
                          label: selectedSampleFrom.label,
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
              <div className="row form-group">
                <label className="col-md-4 control-label p-0">IsReturn ?</label>
                <div className="col-lg-7">
                  <input
                    disabled
                    style={{ height: "20px", width: "20px" }}
                    type="checkbox"
                    id="isFinal"
                    checked={isReturn === 1 ? "checked" : ""}
                  // onChange={handelChangeIsReturnCheckBox}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Name Of To:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="description"
                    id="description"
                    defaultValue={selectedNameOfTo}
                    onChange={(e) => {
                      setSelectedNameOfTo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Address:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="description"
                    id="description"
                    value={selectedAddress}
                    onChange={(e) => {
                      setSelectedAddress(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Attention:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="description"
                    id="description"
                    value={selectedAttention}
                    onChange={(e) => {
                      setSelectedAttention(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
              <div className="row">
                <div className="col-lg-2 text-right">
                  <label className="control-label">Reference By: </label>
                </div>
                <div className="col-lg-10">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={userList ? userList : []}
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            loadUserOptions(val);
                          }
                        }}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedUser({
                              label: val.username,
                              value: val.id,
                            })
                          )
                        }
                        isDisabled
                        value={{
                          value: selectedUser.value,
                          label: selectedUser.label,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            {/*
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
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        isDisabled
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
             */}
          </div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="INCREMENT DETAILS"
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: false,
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
                    fontSize: "11px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                    textTransform: "uppercase",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "12px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "200px",
                  minBodyHeight: "200px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
          <div className="form-row justify-content-end">
            <div className="pull-right">
              {data.length > 0 &&
                <button
                  style={{ borderRadius: "4px" }}
                  className="btn btn-primary"
                  onClick={() => {
                    setIsSubmitDisable(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisable}
                >
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MPpcSmpReturnList;
