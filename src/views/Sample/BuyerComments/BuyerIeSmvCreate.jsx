import React, { useState, useEffect, useCallback, useContext } from "react";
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
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import * as Yup from "yup";
import { Button, Modal } from "react-bootstrap";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import $, { map } from "jquery";
import jwt_decode from "jwt-decode";

function BuyerIeSmvCreate() {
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
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [sampleOption, setSampleOption] = useState([]);
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });
  const [StyleTypeOption, setStyleTypeOption] = useState([]);
  const [selectedStyleType, setSelectedStyleType] = useState({
    label: "",
    value: 0,
  });

  useEffect(() => {
    loadBuyer();
  }, []);

  const loadBuyer = () => {
    instance.post(`sample/get_sampleCommentBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadBrand = (buyerId) => {
    instance.post(`sample/get_sampleCommentBrand/${encodeURIComponent(buyerId)}`).then((res) => {
      setBrandOption(res.data.res);
    });
  };

  const loadSeason = (buyerId) => {
    instance.post(`sample/get_sampleCommentSeason/${encodeURIComponent(buyerId)}/${encodeURIComponent("0")}`).then((res) => {
      setSeasonOption(res.data.res);
    });
  };

  const loadStyle = (buyerId, brandId, seasonId) => {
    instance
      .post(`sample/get_sampleCommentStyle/${encodeURIComponent(buyerId)}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}`)
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadSampleType = (buyerId, brandId, seasonId, styleId) => {
    instance
      .post(
        `sample/get_sampleCommentSampleType/${encodeURIComponent(buyerId)}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        setSampleOption(res.data.res);
      });
  };

  const loadStyleType = (buyerId, brandId, seasonId, styleId, sampleTypeId) => {
    var buyerId = selectedBuyer.value ? selectedBuyer.value : "0";
    var brandId = selectedBrand.value ? selectedBrand.value : "0";
    var seasonId = selectedSeason.value ? selectedSeason.value : "0";
    var styleId = selectedStyle.value ? selectedStyle.value : "0";
    var sampleTypeId = selectedSample.value ? selectedSample.value : "0";

    if (buyerId !== "0" && seasonId !== "0" && styleId !== "0" && sampleTypeId !== "0") {
      instance.post(`sample/get_sampleCommentStyleType/${encodeURIComponent(buyerId)}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}/${encodeURIComponent(sampleTypeId)}`)
        .then((res) => {
          setStyleTypeOption(res.data.res);
        });
    } else {
      toast.error("Fill Required Fields !");
    }
  };

  var columns = [
    {
      title: "style type",
      field: "styletypename",
    },
    {
      title: "Sewing SMV",
      field: "sewingsmv",
    },
    {
      title: "Template SMV",
      field: "templatesmv",
    },
    {
      title: "Down SMV",
      field: "downsmv",
    },
    {
      title: "Cutting SMV",
      field: "cuttingsmv",
    },
    {
      title: "Finishing SMV",
      field: "finishingsmv",
    },
    {
      title: "Printing SMV",
      field: "printingsmv",
    },
    {
      title: "Embroidery SMV",
      field: "embroiderysmv",
    },
    {
      title: "Quilting SMV",
      field: "quiltingsmv",
    },
    {
      title: "Version",
      field: "version",
    },
  ];

  const handleRowAdd = (styleTypeId, styleTypeName, SewingSmv, TemplateSmv, DownSmv, Version,Printing, Embroidery,Quilting,Cutting,Finishing) => {
    if (SewingSmv && TemplateSmv && DownSmv && Version && Printing && Embroidery && Quilting && Cutting && Finishing) {
      var tableRowData = {};
      var newData = [];
      var vExistRecCheck = 0;

      // data.map((e) => {
      //   if (
      //     parseInt(e.styletypeid) == parseInt(selectedStyleType.value) &&
      //     parseInt(e.version) == parseInt(Version)
      //   ) {
      //     vExistRecCheck = 1;
      //   }
      // });
debugger
      if (parseInt(vExistRecCheck) == 0) {
        tableRowData.masterId = 0;
        tableRowData.detailsId = 0;
        tableRowData.buyerId = parseInt(selectedBuyer.value);
        tableRowData.brandId = parseInt(selectedBrand.value);
        tableRowData.seasonId = parseInt(selectedSeason.value);
        tableRowData.styleId = parseInt(selectedStyle.value);
        tableRowData.sampleTypeId = parseInt(selectedSample.value);
        tableRowData.styletypeid = parseInt(styleTypeId);
        tableRowData.styletypename = styleTypeName;
        tableRowData.sewingsmv = parseFloat(SewingSmv);
        tableRowData.templatesmv = parseFloat(TemplateSmv);
        tableRowData.downsmv = parseFloat(DownSmv);
        tableRowData.version = parseInt(Version);
        tableRowData.cuttingsmv = parseFloat(Cutting);
        tableRowData.finishingsmv = parseFloat(Finishing);
        tableRowData.printingsmv = parseFloat(Printing);
        tableRowData.embroiderysmv = parseFloat(Embroidery);
        tableRowData.quiltingsmv = parseFloat(Quilting);

        tableRowData.active = 1;
        tableRowData.userid = parseInt(globalValue.userid);
        tableRowData.adloginid = globalValue.adloginid;

        newData.push(tableRowData);
        setData((data) => [...data, ...newData]);

        document.getElementById(styleTypeId + "SewingSmv").value = "";
        document.getElementById(styleTypeId + "TemplateSmv").value = "";
        document.getElementById(styleTypeId + "DownSmv").value = "";
        document.getElementById(styleTypeId + "Printing").value = "";
        document.getElementById(styleTypeId + "Embroidery").value = "";
        document.getElementById(styleTypeId + "Quilting").value = "";
        document.getElementById(styleTypeId + "Finishing").value = "";
        document.getElementById(styleTypeId + "Cutting").value = "";


        //document.getElementById(styleTypeId + "Version").value = "";
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const postAllData = async () => {
    setIsSubmitDisabled(true);
    if (data.length > 0) {
      await instance
        .post("sample/sampleIEBuyerSmvCreate", JSON.stringify(data))
        .then((res) => {
          console.log(res.data.res);
          if (parseInt(res.data.res) > 0) {
            sendIEdataToHeadOffice(parseInt(res.data.res));
            toast.success("Successful !");
            setData([]);
            setStyleTypeOption([]);
            setSampleOption([]);
            setSelectedSample({
              label: '',
              value: '',
            });
          }
        })
        .catch((err) => {
          toast.error("Failed To Submit !");
        });

    } else {
      toast.error("Add Data First !");
    }
    setIsSubmitDisabled(false);
  };


  const sendIEdataToHeadOffice = (masterId) => {
    instance
      .post(
        `hoRequisition/get_SOSL_IE_Sample_Data/${encodeURIComponent(masterId)}`
      )
      .then((res) => {
       
      });
  };



  const resetForm = (e) => {
    setSelectedBuyer({
      label: e.label,
      value: e.value,
    });
    setBrandOption([]);
    setSelectedBrand({
      label: '',
      value: '',
    });
    setSeasonOption([]);
    setSelectedSeason({
      label: '',
      value: '',
    });
    setStyleOption([]);
    setSelectedStyle({
      label: '',
      value: '',
    });
    setSampleOption([]);
    setSelectedSample({
      label: '',
      value: '',
    });
    setData([]);
    setStyleTypeOption([]);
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
                          loadBrand(e.value);
                          loadSeason(e.value);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          setBrandOption([]);
                          setSelectedBrand({
                            label: '',
                            value: '',
                          });
                          setSeasonOption([]);
                          setSelectedSeason({
                            label: '',
                            value: '',
                          });
                          setStyleOption([]);
                          setSelectedStyle({
                            label: '',
                            value: '',
                          });
                          setSampleOption([]);
                          setSelectedSample({
                            label: '',
                            value: '',
                          });
                          setData([]);
                          setStyleTypeOption([]);
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={data.length > 0}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          setSelectedBrand({ label: e.label, value: e.value });
                          setSeasonOption([]);
                          setSelectedSeason({
                            label: '',
                            value: '',
                          });
                          setStyleOption([]);
                          setSelectedStyle({
                            label: '',
                            value: '',
                          });
                          setSampleOption([]);
                          setSelectedSample({
                            label: '',
                            value: '',
                          });
                          setData([]);
                          setStyleTypeOption([]);
                         loadSeason(selectedBuyer.value);
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled={data.length > 0}
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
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
                            loadStyle(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              e.value
                            );
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            setStyleOption([]);
                            setSelectedStyle({
                              label: '',
                              value: '',
                            });
                            setSampleOption([]);
                            setSelectedSample({
                              label: '',
                              value: '',
                            });
                            setData([]);
                            setStyleTypeOption([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={data.length > 0}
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
                  <label className="col-md-4  control-label required">
                    Style/CC/Article :
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            loadSampleType(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              selectedSeason.value,
                              e.value
                            );
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            setSampleOption([]);
                            setSelectedSample({
                              label: '',
                              value: '',
                            });
                            setData([]);
                            setStyleTypeOption([]);
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled={data.length > 0}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Sample Type:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleOption}
                        onChange={(e) => {
                          setSelectedSample({ label: e.label, value: e.value });
                          setData([]);
                          setStyleTypeOption([]);
                        }}
                        value={{
                          value: selectedSample.value,
                          label: selectedSample.label,
                        }}
                        isDisabled={data.length > 0}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-9  d-flex justify-content-end">
              <button
                style={{ borderRadius: "5px" }}
                className="btn btn-info"
                onClick={() => {
                  loadStyleType();
                }}
              >
                <i className="fa fa-search"> </i> Find
              </button>
              <button
                style={{ borderRadius: "5px" }}
                className="btn btn-danger"
                onClick={resetForm}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-primary"
                onClick={backToList}
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </div>
          </div>
          {StyleTypeOption.length > 0 &&
            <div>
              <div className="row">
                <div className="col-md-12">
                  {
                    StyleTypeOption.map((val) => {
                      return (
                        <div style={{ backgroundColor: "white", marginTop: "5px" }}>
                          <div className="form-row pt-3">

                            <div className="form-group col-md-1">
                              <h2 className="pl-4">
                                {val.label}
                              </h2>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Sewing SMV:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "SewingSmv"}
                                    type="number"
                                    style={inputStyle}
                                  // value={SewingSmv ? SewingSmv : ""}
                                  // onChange={(e) => {
                                  //   setSewingSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">
                                    Template SMV:
                                  </label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "TemplateSmv"}
                                    type="number"
                                    style={inputStyle}
                                  // value={TemplateSmv ? TemplateSmv : ""}
                                  // onChange={(e) => {
                                  //   setTemplateSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Down SMV:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "DownSmv"}
                                    type="number"
                                    style={inputStyle}
                                  // value={DownSmv ? DownSmv : ""}
                                  // onChange={(e) => {
                                  //   setDownSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="form-group col-md-2">
                              
                         
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Version:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    readOnly
                                    id={val.value + "Version"}
                                    type="number"
                                    style={inputStyle}
                                    value={data.filter((item) => parseInt(item.styletypeid) == parseInt(val.value)).length + 1}
                                  // onChange={(e) => {
                                  //   setVersion(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="pull-left ml-5" style={{ marginRight: "1em" }}>
                                <button
                                  className="btn btn-primary"
                                  data-toggle="tooltip"
                                  data-placement="top"
                                  style={{ borderRadius: "5px" }}
                                  onClick={() => {
                                    handleRowAdd(val.value, val.label
                                      , document.getElementById(val.value + "SewingSmv").value
                                      , document.getElementById(val.value + "TemplateSmv").value
                                      , document.getElementById(val.value + "DownSmv").value
                                      , document.getElementById(val.value + "Version").value
                                      , document.getElementById(val.value + "Printing").value
                                      , document.getElementById(val.value + "Embroidery").value
                                      , document.getElementById(val.value + "Quilting").value
                                      , document.getElementById(val.value + "Cutting").value
                                      , document.getElementById(val.value + "Finishing").value
                                    );
                                      
                                  }}
                                >
                                  <i className="fa fa-plus-circle"></i>add to list
                                </button>
                              </div>
                            </div>

                          </div>
                          <div className="form-row pt-3">
                          <div className="form-group col-md-1">
                              <h2 className="pl-4">
                        
                              </h2>
                            </div>
                          <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Cutting SMV:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "Cutting"}
                                    type="number"
                                    style={inputStyle}
                                  // value={DownSmv ? DownSmv : ""}
                                  // onChange={(e) => {
                                  //   setDownSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Finishing SMV:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "Finishing"}
                                    type="number"
                                    style={inputStyle}
                                  // value={DownSmv ? DownSmv : ""}
                                  // onChange={(e) => {
                                  //   setDownSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Printing SMV:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "Printing"}
                                    type="number"
                                    style={inputStyle}
                                  // value={DownSmv ? DownSmv : ""}
                                  // onChange={(e) => {
                                  //   setDownSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Embroidery SMV:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "Embroidery"}
                                    type="number"
                                    style={inputStyle}
                                  // value={DownSmv ? DownSmv : ""}
                                  // onChange={(e) => {
                                  //   setDownSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-4 text-right">
                                  <label className="control-label required">Quilting SMV:</label>
                                </div>
                                <div className="col-md-8 pb-0">
                                  <input
                                    id={val.value + "Quilting"}
                                    type="number"
                                    style={inputStyle}
                                  // value={DownSmv ? DownSmv : ""}
                                  // onChange={(e) => {
                                  //   setDownSmv(e.target.value);
                                  // }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <Grid container spacing={1}>
                            <Grid item xs={12}>
                              <MaterialTable
                                //title={val.label} 
                                // onSelectionChange={handleSelectChange}
                                columns={columns}
                                data={data.filter((item) => parseInt(item.styletypeid) == parseInt(val.value))}
                                icons={tableIcons}
                                style={{
                                  whiteSpace: "pre",
                                  overflowY: "auto",
                                  textOverflow: "ellipsis",
                                }}

                                options={{
                                  paging: false,
                                  selection: false,
                                  showTitle: false,
                                  toolbar: false,
                                  search: false,
                                  headerStyle: {
                                    height: 10,
                                    width: "10%",
                                    position: "sticky",
                                    top: "0",
                                    backgroundColor: "#066791",
                                    color: "#fff",
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                    textTransform: "Uppercase",
                                    padding: "2px",
                                    textAlign: "center",
                                  },
                                  cellStyle: {
                                    backgroundColor: "white",
                                    color: "black",
                                    height: "11px",
                                    width: "10%",
                                    padding: "1px",
                                    textAlign: "center",
                                  },
                                  rowStyle: {
                                    fontSize: "15px",
                                    border: "none",
                                    height: "10px",
                                    width: "10%",
                                    padding: "0px",
                                    textAlign: "center",
                                  },
                                  width: "900px",
                                  maxBodyHeight: "300px",
                                  minBodyHeight: "300px",
                                  overflowY: "inherit",
                                  actionsColumnIndex: -1,
                                  addRowPosition: "first",
                                }}

                              // editable={{
                              //   onRowDelete: (oldData) =>
                              //     new Promise((resolve, reject) => {
                              //       var val=
                              //       data.map((v)=>{

                              //       });
                              //       setData(data.filter((item) => parseInt(item.styletypeid) == parseInt(oldData.styletypeid) && item.version == oldData.version))
                              //       resolve();
                              //     }),
                              // }}
                              />
                            </Grid>
                          </Grid>
                        </div>
                      );
                    })
                  }
                </div>
              </div>
              <div className="d-flex justify-content-end mt-4">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-success"
                  isDisabled={isSubmitDisabled}
                  onClick={() => {
                    postAllData();
                  }}
                >
                  Submit
                </button>
              </div>
            </div>
          }
        </div>
      </div>
    </>
  );
}
export default BuyerIeSmvCreate;
