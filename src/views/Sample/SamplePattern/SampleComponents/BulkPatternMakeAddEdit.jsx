import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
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
import jwt_decode from "jwt-decode";
import ImageBaseURL from "src/axios/ImageUrl";
import $ from "jquery";
import { Rewind } from "react-bootstrap-icons";
// require("./styles2.css");

function BulkPatternMakeAddEdit() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const history = useHistory();
  const { Id, Version } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyleNarrow = {
    width: "100%",
    height: "25px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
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

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [total, setTotal] = useState(0);

  const [masterId, setMasterId] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [isApproved, setIsApproved] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });
  const [fabricColorOption, fabricColorValue] = useState(null);
  const [selectedfabricColor, setSelectefabricColor] = useState([]);

  const [markerStatusOption, markerStatusVaule] = useState(null);
  const [selectedMarkerStatus, setSelectedMarkerStatus] = useState([]);

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(null);
  const [cutdate, setdate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(null);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);

  const [cuttingNo, setcuttingNo] = useState(null);

  const [patternNumber, setPatternNumber] = useState("");

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  // const [data, setData] = useState([]);
  const [data, setData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });

  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });


  const [patternStartDate, setPatternStartDate] = useState(null);
  const [patternEndDate, setPatternEndDate] = useState(null);
  const [patternBy, setPatternBy] = useState(null);
  const [pictures, setPictures] = useState([]);
  const [uploadPictures, setUploadPictures] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [PatternId, setPatternId] = useState(null);

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);


  /********************Image Upload***********************/

  const handleChangeUpload = (e) => {
    const tempArr = [];
    [...e.target.files].forEach((file) => {
      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
      });
    });

    setUploadPictures([...uploadPictures, ...tempArr]);
  };


  function deleteFile(index, data) {
    if (parseInt(data.id) > 0) {
      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <h1>Are you sure?</h1>
              <p>You want to delete this record?</p>
              <button className="btn btn-danger" onClick={onClose}>
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={async () => {
                  let form = new FormData();
                  form.append("id", data.id ? data.id : 0);
                  form.append("active", 2);
                  form.append("userid", globalValue.userid);
                  form.append("adloginid", globalValue.adloginid);
                  await instance.post("MaterialsRequisition/CreateUpdateBulkPatternImageFtpServer", form)
                    .then((res) => {
                      if (parseInt(res.data.res) > 0) toast.success("Successfully Deleted !");
                      else toast.error("Failed to Delete !");
                      setUploadPictures([]);
                      GetMasterByID();
                    })
                  onClose();
                }}
              >
                Yes, Delete it!
              </button>
            </div>
          );
        },
      });
    } else {
      const s = uploadPictures.filter((item, i) => index !== i);
      setUploadPictures([...s]);
    }
  }



  useEffect(() => {
    GetMasterByID();
  }, [Id]);

  const GetMasterByID = async () => {
    instance
      .post(`Laycutting/get_Cut_Lay_Prod_Size_Ratio/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        setdate(result[0].cutdate);
        settableNo(result[0].tableno);
        setCutBy(result[0].cutBy);
        setWidth(result[0].width);
        setLength(result[0].length);
        setLayQty(result[0].layqty);
        setIsApproved(result[0].isapproved);

        setSelecteCompany({
          label: result[0].companyName,
          value: result[0].companyid,
        });
        setSelecteFloor({
          label: result[0].floorName,
          value: result[0].floorid,
        });
        setSelecteYear({ label: result[0].yearname, value: result[0].year });
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedSeason({
          label: result[0].seasonName,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].styleName,
          value: result[0].styleid,
        });
        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });

        setSelectefabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });
        setSelectefabricColor({
          label: result[0].fabricColor,
          value: result[0].fabricColor,
        });

        setSelectedMarkerStatus({
          label: result[0].markerStatusName,
          value: result[0].markerStatusName,
        });
        setcuttingNo(result[0].cuttingNo);

        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });

        setData(result[0].details);
        setSizeOption(result[0].ratio);
        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);
        setPatternNumber(result[0].patternNumber);
      });

    instance
      .post(`MaterialsRequisition/get_bulk_pattern_details_by_cutId/${encodeURIComponent(Id)}/${encodeURIComponent(Version)}`)
      .then(async (res) => {
        var val = JSON.parse(res.data.res);
        if (val) {
          setPatternId(val[0].id);
          setPatternStartDate(val[0].patternStartDate);
          setPatternEndDate(val[0].patternEndDate);
          var tempArr = [];
          await val[0].files.map(async (v) => {
            tempArr.push({
              data: '',
              id: v.id,
              remarks: v.remarks,
              url: v.documentUrl,
            });
            await instance.post(`MaterialsRequisition/DownloadBulkPatternImageFromFtpServer/${encodeURIComponent(parseInt(v.cutId))}/${encodeURIComponent(v.documentUrl)}`)
          });
          setUploadPictures([...tempArr]);
        }
      });
  };


  const postAllData = () => {
    const masterData = {};
    masterData.id = PatternId ? PatternId : 0;
    masterData.requisitionid = Id;
    masterData.patternby = globalValue.userid;
    masterData.patternstartdate = patternStartDate;
    masterData.patternenddate = patternEndDate;
    masterData.version = Version;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detailsData = [];

    const master = { ...masterData, ...globalValue };

    if (uploadPictures.length > 0 && patternStartDate && patternEndDate) {
      instance
        .post("MaterialsRequisition/CreateUpdateBulkPattern", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          //Save Image
          uploadPictures.forEach(async (elecment) => {
            let form = new FormData();
            form.append("id", elecment.id ? elecment.id : 0);
            form.append("patternmasterid", parseInt(vMasterId));
            form.append("requisitionid", parseInt(Id));
            form.append("File", elecment.data);
            form.append("documentUrl", elecment.url);
            form.append("remarks", elecment.remarks);
            form.append("active", 1);
            form.append("version", Version);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);
            await instance
              .post(
                "MaterialsRequisition/CreateUpdateBulkPatternImageFtpServer",
                form
              )
              .then((response) => {
                console.log(response);
              });
          });

          if (parseInt(vMasterId) > 0) {
            var delayInMilliseconds = 2000; //2 second
            toast.success("Successfully Saved");
            setTimeout(function () {
              // pageReload();
              backToList();
            }, delayInMilliseconds);
          } else {
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error("Please select all the Required fields");
      setIsSubmitDisabled(false);
    }
  };

  const onInputChange = (name, data, e) => {
    sizeOption.forEach((element) => {
      if (element.size == data.size) {
        setTotal(
          parseInt(total) -
          parseInt(
            data.ratio == undefined || data.ratio == "" ? 0 : data.ratio
          ) +
          parseInt(e.target.value == "" ? 0 : e.target.value)
        );
        element[name] = e.target.value;
      }
      setSizeOption(sizeOption);
    });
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Company: </label>
                  </div>
                  <div className="col-lg-7">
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
                          value={{
                            label: selectedCompany.label,
                            value: selectedCompany.value,
                          }}
                          isDisabled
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
                    <label className="control-label"> Floor: </label>
                  </div>
                  <div className="col-lg-7">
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

                          value={{
                            label: selectedFloor.label,
                            value: selectedFloor.value,
                          }}
                          isDisabled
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
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}

                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-7">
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

                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                          isDisabled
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
                    <label className="control-label">Operation:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="operation"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={operationValue ? operationValue : []}

                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                          isDisabled
                        />
                      )}
                    // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}

                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.value : "",
                          }}
                          isDisabled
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
                    <label className="control-label">PO No:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={poOption ? poOption : []}

                          value={{
                            label: selectedPo ? selectedPo.label : "",
                            value: selectedPo ? selectedPo.label : "",
                          }}
                          isDisabled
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Width (Inch):
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={width}

                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Lay QTY:</label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}

                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Cutting No:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="cuttingNo"
                        min="0"
                        step="0.01"
                        value={cuttingNo}
                        ref={register({ required: true })}

                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">By:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="cutBy"
                        min="0"
                        step="0.01"
                        value={cutBy}
                        ref={register({ required: true })}

                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Fabric Item: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="fabricItem"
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
                          options={fabricItemOption ? fabricItemOption : []}

                          value={{
                            label: selectedfabricItem.label,
                            value: selectedfabricItem.value,
                          }}
                          isDisabled
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Fabric Color:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="fabricColorCode"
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
                            options={fabricColorOption ? fabricColorOption : []}
                            value={selectedfabricColor}
                            components={animatedComponents}
                            // styles={{ clearIndicator: ClearIndicatorStyles }}

                            isDisabled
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
                    <label className="control-label"> Marker Status : </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="fabricItem"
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
                          options={markerStatusOption ? markerStatusOption : []}

                          value={{
                            label: selectedMarkerStatus.label,
                            value: selectedMarkerStatus.value,
                          }}
                          isDisabled
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <label className="col-lg-4 text-right">Pattern Number:</label>
                  <div className="col-md-7">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="patternNumber"
                      id="patternNumber"
                      min="0"
                      step="1"
                      value={patternNumber}
                      ref={register({ required: true })}

                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {sizeOption && (
        <div
          className="card-body"
          style={{
            backgroundColor: "rgb(149 148 142 / 45%)",
            paddingTop: "10px",
          }}
        >
          <div style={{ width: "80%", height: "100%", overflow: "auto" }}>
            <table className="table table-bordered table-hover">
              <thead>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Size:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <th
                        key={idx + 1}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                        }}
                      >
                        <h5>
                          {" "}
                          <b>{element.size}</b>
                        </h5>
                      </th>
                    ))}
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Total
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    SL:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <>
                        <td
                          key={idx + 9}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={inputStyle}
                            name="serial"
                            type="number"
                            defaultValue={element.serial}
                            value={element.serial}
                            onChange={(e) =>
                              onInputChange("serial", element, e)
                            }
                            disabled
                          />
                        </td>
                      </>
                    ))}
                  <span
                    style={{
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    {""}
                  </span>
                </tr>
                <tr style={{ textAlign: "center" }}>
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    Ratio:
                  </td>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <>
                        <td
                          key={idx + 9}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={inputStyle}
                            name="ratio"
                            type="number"
                            defaultValue={element.ratio}
                            onChange={(e) => onInputChange("ratio", element, e)}
                            disabled
                          />
                        </td>
                      </>
                    ))}
                  <td
                    style={{
                      fontSize: "15px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {total}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
      <div style={{ height: "10px" }} />
      <div className="card">
        <div
          className="card-body"
          style={{
            paddingTop: "2px",
          }}
        >
          <div
            className="form-row mb-0"
            style={{
              backgroundColor: "#36AE7C",
              borderRadius: "4px",
              padding: "5px 0px 0px 0px",
            }}
          >
            <div className="form-group col-md-3 mb-0">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label text-white">
                    Pattern Master:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyleNarrow}
                    name="pattern-by"
                    value={patternBy ? patternBy : decoded.fullname}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3  mb-0">
              <div className="row">
                <div className="col-md-5 text-right">
                  <label className="control-label required  text-white">
                    Pattern Start Date:
                  </label>
                </div>
                <div className="col-md-7">
                  <input
                    type="datetime-local"
                    style={inputStyleNarrow}
                    name="requisitionDate"
                    value={patternStartDate}
                    onChange={(e) => {
                      setPatternStartDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3  mb-0">
              <div className="row">
                <div className="col-md-5 text-right">
                  <label className="control-label required  text-white">
                    Pattern End Date:
                  </label>
                </div>
                <div className="col-md-7">
                  <input
                    type="datetime-local"
                    style={inputStyleNarrow}
                    name="requisitionDate"
                    value={patternEndDate}
                    onChange={(e) => {
                      setPatternEndDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 mb-0">
              <div className="pull-right" style={{ paddingLeft: "40px" }}>
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-danger pt-1 pb-1"
                  onClick={() => {

                  }}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>

          <br></br>
          <div className="form-group col-md-12 d-flex">
            <div className="col-md-1 d-flex flex-column justify-content-center">
              <label
                className=" d-flex flex-column justify-content-center align-items-center"
                htmlFor="pattern-doc-upload-button"
              >
                <>
                  <i className="fa fa-upload" aria-hidden="true"></i>
                  <h5 className="text-center">Upload File/Photo</h5>
                </>
              </label>
              <input
                multiple
                type="file"
                id="pattern-doc-upload-button"
                style={{ display: "none" }}
                onChange={handleChangeUpload}
              />
            </div>
            <div className="col-md-10">
              {uploadPictures.length > 0
                ? uploadPictures.map((imgurl, index) => (
                  <div className="form-row col-md-12 pt-1">
                    <div className="form-group col-md-1">
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-danger p-3"
                        type="button"
                        onClick={() => deleteFile(index, imgurl)}
                      >
                        delete
                      </button>
                    </div>
                    <div className="form-group col-md-4">
                      <a
                        href={
                          imgurl.id
                            ? ImageBaseURL + "SampleImages/" + imgurl.url
                            : imgurl.url
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            imgurl?.id
                              ? ImageBaseURL + "SampleImages/" + imgurl?.url
                              : imgurl?.url
                          }
                          alt={
                            parseInt(imgurl.id) > 0
                              ? imgurl?.url
                              : imgurl?.data?.name
                          }
                          width="50"
                          height="50"
                          style={{ border: "2px solid black" }}
                        />
                      </a>
                    </div>
                    <div className="form-group col-md-5">
                      <textarea
                        rows="4"
                        type="text"
                        style={inputStyleNarrow}
                        placeholder="Comments"
                        name="remarks"
                        value={
                          imgurl?.remarks == "undefined" ? "" : imgurl?.remarks
                        }
                        onChange={(e) => {
                          imgurl.remarks = e.target.value;
                          setUploadPictures((uploadPictures) => [
                            ...uploadPictures,
                          ]);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>

                  </div>
                ))
                : ""}
            </div>
            <br />
          </div>
          {uploadPictures.length > 0 &&
            <div className="form-group col-md-12">
              <div
                className="pull-right"
                style={{ paddingLeft: "40px" }}
              >
                <button
                  className="btn btn-success pt-1 pb-1"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                  style={{ borderRadius: "4px", height: "30px" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              </div>
            </div>}
        </div>
      </div>
      <div className="form-row">
        <div className="form-group col-md-12">
          <ul className="list-inline mt-4 pull-right">
            <li className="list-inline-item">
              <button
                type="button"
                onClick={backToList}
                className="btn btn-info"
                data-toggle="tooltip"
                data-placement="Back"
                title="Close"
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </li>
          </ul>
        </div>
      </div>

    </>
  );
}
export default BulkPatternMakeAddEdit;
