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
import { makeStyles, useTheme } from "@material-ui/core/styles";
import SizeList from "src/views/Setup/Size/SizeList";
import { confirmAlert } from "react-confirm-alert";
import { first } from "lodash";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

require("./styles.css");

// ,colorName, colorCode
function Child({ childToParent, collectionMasterid, collectionDetailsId, colorName, colorCode, pdm }) {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  debugger
  console.log()
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };



  const globalValue = useContext(GlobalValue);

  const [data, setData] = useState([]);

  // let totalPercentage = 0;
  const [fabricTypeOption, setFabricTypeOption] = useState([]);
  const [selectedFabricType, setSelectedFabricType] = useState({
    label: "",
    value: "",
  });

  const [repeatOrNewOption, setRepeatOrNewOption] = useState([]);
  const [selectedRepeatOrNew, setSelectedRepeatOrNew] = useState({
    label: "",
    value: "",
  });

  const [fabricSubTypeOption, setFabricSubTypeOption] = useState([]);
  const [selectedFabricSubType, setSelectedFabricSubType] = useState({
    label: "",
    value: "",
  });

  const [densityOption, setDensityOption] = useState([]);
  const [selectedDensity, setSelectedDensity] = useState({
    label: "",
    value: "",
  });

  const [yarnCountOption, setYarnCountOption] = useState([]);
  const [selectedYarnCount, setSelectedYarnCount] = useState({
    label: "",
    value: "",
  });



  const [weight, setWeight] = useState(null);


  const [weightOption, setWeightOption] = useState([]);
  const [selectedWeight, setSelectedWeight] = useState({
    label: "",
    value: "",
  });

  const [designOption, setDesignOption] = useState([]);
  const [selectedDesign, setSelectedDesign] = useState({
    label: "",
    value: "",
  });

  const [dyeingOption, setDyeingOption] = useState([]);
  const [selectedDyeing, setSelectedDyeing] = useState({
    label: "",
    value: "",
  });

  const [compositionOption, setCompositionOption] = useState([]);
  const [selectedComposition, setSelectedComposition] = useState({
    label: "",
    value: "",
  });

  const [finishingOption, setFinishingOption] = useState([]);
  const [selectedFinishing, setSelectedFinishing] = useState({
    label: "",
    value: "",
  });

  const [certificationOption, setCertificationOption] = useState([]);
  const [selectedCertification, setSelectedCertification] = useState({
    label: "",
    value: "",
  });
  const [stCode, setStCode] = useState('');

  const [gridValueOption, setGridValueOption] = useState([]);
  const [selectedGridValue, setSelectedGridValue] = useState({ label: colorName, value: 1 });

  const [colorCodeOption, setcolorCodeOption] = useState([]);
  const [selectedcolorCode, setSelectedcolorCode] = useState({ label: colorCode, value: 1 });

  const [pdmOption, setPdmOption] = useState([]);
  const [selectedPdm, setSelectedPdm] = useState({ label: pdm, value: 1 });

  const designButton = () => {
    // history.push("/fabric-library/design/create");
    const win = window.open(
      "/#/fabric-library/design/create",
      "_blank"
    );
    win.focus();
  };




  const resetForm = (e) => {
    setSelectedFabricType({ value: 0, label: '' });
    setSelectedFabricSubType({ value: 0, label: '' });
    setSelectedRepeatOrNew({label: '', value: 0,});
    setRepeatOrNewOption([]);
    setSelectedWeight({ value: 0, label: '' });
    setSelectedDesign({ value: 0, label: '' });
    setSelectedDyeing({ value: 0, label: '' });
    setSelectedComposition({ value: 0, label: '' });
    setSelectedFinishing({ value: 0, label: '' });
    setSelectedCertification({ value: 0, label: '' });
    setSelectedDensity({ value: 0, label: '' });
    setSelectedYarnCount({ value: 0, label: '' });
    
  };


  useEffect(() => {
    loadFabricType();
    loadDyeing('0');
    loadComposition('0');
    loadFinishing('0');
    loadCertification('0');
    // loadDesign('0','0');
    loadWeight('0');
    loaddensity('0');
    loadyearncount('0');
    loadGridValueOption('0');
    loadColorCode("0")

  }, []);

  const loadGridValueOption = (search) => {
    instance
    .post(`materialcollection/get_gridvalue/${
      encodeURIComponent(search)}`)
      .then((res) => setGridValueOption(res.data.res));
  };
  
  const loadRepeatOrNew = (fabricid, search) => {
    instance.post(`fabriclibrary/get_repeatornew/${
      encodeURIComponent(fabricid)}/${
        encodeURIComponent(search)}`).then((res) => {
      setRepeatOrNewOption(res.data.res);
    });
  };

  const loadColorCode = (search) => {
    // setSelectedcolorCode({ label: "", value: 0 });
    instance
      .post(`materialcollection/get_colorcode/${
        encodeURIComponent(search)}`)
      .then((res) => setcolorCodeOption(res.data.res));
  };


  const loaddensity = (search) => {
    instance.post(`fabriclibrary/get_density/${
      encodeURIComponent(search)}`).then((res) => {
      setDensityOption(res.data.res);
    });
  };

  const loadyearncount = (search) => {
    instance.post(`fabriclibrary/get_yearcount/${
      encodeURIComponent(search)}`).then((res) => {
      setYarnCountOption(res.data.res);
    });
  };



  const postSaveFn = () => {
debugger
    if (selectedFabricType.value != 2) {
     if (selectedFabricSubType.value && selectedDensity.label &&  selectedRepeatOrNew.value && selectedWeight.value && selectedDyeing.value && selectedComposition.value && selectedFinishing.value && selectedCertification.value && parseFloat(weight?weight:0)>0 && (selectedFabricType.value==3 ||selectedYarnCount.label)){

      var masterData = {};
      masterData.id = 0;
      masterData.stcode = null;
      masterData.fabrictypeid = selectedFabricType.value;
      masterData.fabricsubtypeid = selectedFabricSubType.value?selectedFabricSubType.value:0;
      masterData.density = selectedDensity.label;
      masterData.yarncount = selectedYarnCount.label?selectedYarnCount.label:'';
      masterData.weight = parseFloat(weight?weight:0).toFixed(3);
      masterData.weightid = selectedWeight.value;
      masterData.designid = selectedDesign.value?selectedDesign.value:0;
      masterData.dyeingid = selectedDyeing.value ?selectedDyeing.value:0;
      masterData.compositionid = selectedComposition.value;
      masterData.finishingid = selectedFinishing.value;
      masterData.certificationid = selectedCertification.value;
      masterData.active = 1;
      masterData.isCheck = 1;
      masterData.detailsData = [...data];
      masterData.collectionmasterid = collectionMasterid ? collectionMasterid : 0;
      masterData.collectiondetailsid = collectionDetailsId ? collectionDetailsId : 0;
      masterData.colorcode = selectedcolorCode.label?selectedcolorCode.label:'';
      masterData.colorname = selectedGridValue.label?selectedGridValue.label:'';
      masterData.pdm = selectedPdm.label?selectedPdm.label:'';
      masterData.repeatornewid = selectedRepeatOrNew.value?selectedRepeatOrNew.value:0;
      const master = { ...masterData, ...globalValue };

      debugger;
      instance
        .post("fabriclibrary/CreateUpdateLibrary", JSON.stringify(master))
        .then((res) => {
          setStCode(res.data.res);
         
          // var delayInMilliseconds = 1000; //1 second

          if (res.data.res != 'Duplicate found') {
            toast.success("Sucessfully Saved");
            // backToList();
            // setTimeout(function () {

            //   backToList();
            //    resetForm();
            // }, delayInMilliseconds);
          } else {
            toast.error("Same Library already exists");
          }
          childToParent(res.data.res);


          // setData([]);
          // resetForm();
          // }
        })
        .catch((error) => console.log(error));



    } else {
      toast.error("Please select all the  required fields")
    }

     }else{
if(selectedWeight.value  && selectedComposition.value && selectedFinishing.value && selectedCertification.value && parseFloat(weight?weight:0)>0){

  var masterData = {};
  masterData.id = 0;
  masterData.stcode = null;
  masterData.fabrictypeid = selectedFabricType.value;
  masterData.fabricsubtypeid = selectedFabricSubType.value?selectedFabricSubType.value:0;
  masterData.density = selectedDensity.label;
  masterData.yarncount = selectedYarnCount.label?selectedYarnCount.label:'';
  masterData.weight = parseFloat(weight?weight:0).toFixed(3);
  masterData.weightid = selectedWeight.value;
  masterData.designid = selectedDesign.value?selectedDesign.value:0;
  masterData.dyeingid = selectedDyeing.value ?selectedDyeing.value:0;
  masterData.compositionid = selectedComposition.value;
  masterData.finishingid = selectedFinishing.value;
  masterData.certificationid = selectedCertification.value;
  masterData.active = 1;
  masterData.isCheck = 1;
  masterData.detailsData = [...data];
  masterData.collectionmasterid = collectionMasterid ? collectionMasterid : 0;
  masterData.collectiondetailsid = collectionDetailsId ? collectionDetailsId : 0;
  masterData.colorcode = selectedcolorCode.label?selectedcolorCode.label:'';
  masterData.colorname = selectedGridValue.label?selectedGridValue.label:'';
  masterData.pdm = selectedPdm.label?selectedPdm.label:'';
  masterData.repeatornewid = selectedRepeatOrNew.value?selectedRepeatOrNew.value:0;
  const master = { ...masterData, ...globalValue };

  debugger;
  instance
    .post("fabriclibrary/CreateUpdateLibrary", JSON.stringify(master))
    .then((res) => {
      setStCode(res.data.res);
     
      // var delayInMilliseconds = 1000; //1 second

      if (res.data.res != 'Duplicate found') {
        toast.success("Sucessfully Saved");
        // backToList();
        // setTimeout(function () {

        //   backToList();
        //    resetForm();
        // }, delayInMilliseconds);
      } else {
        toast.error("Same Library already exists");
      }
      childToParent(res.data.res);


      // setData([]);
      // resetForm();
      // }
    })
    .catch((error) => console.log(error));
}else {
      toast.error("Please select all the  required fields")
    }

     }
    
  };




  const loadFabricType = () => {
    instance.post(`fabriclibrary/get_lib_fabric_type`).then((res) => {
      setFabricTypeOption(res.data.res);
    });
  };

  // const loadFabricSubType = (fabricTypeId, search) => {
  //   instance.post(`fabriclibrary/get_lib_fabric_sub_type/${fabricTypeId}/${search}`).then((res) => {
  //     setFabricSubTypeOption(res.data.res);
  //   });
  // };

  const loadFabricSubType = (fabricTypeId,designid, search) => {
    instance.post(`fabriclibrary/get_fabricname/${
      encodeURIComponent(fabricTypeId)}/${
        encodeURIComponent(designid)}/${
          encodeURIComponent(search)}`)
          .then((res) => {
      setFabricSubTypeOption(res.data.res);
    });
  };


  const loadWeight = () => {
    instance.post(`Common/GetDropDownItemUOM`).then((res) => {
      var result = res.data.res
      var measurement = result.filter(element => {
        return element.label == 'GSM' || element.label == 'OZ';
      });
      // console.log(measurement);

      setWeightOption(measurement);
    });
  };


  const loadDesign = (fabricTypeId, search) => {
    instance.post(`fabriclibrary/get_lib_design/${
      encodeURIComponent(fabricTypeId)}/${
        encodeURIComponent(search)}`).then((res) => {
      setDesignOption(res.data.res);
    });
  };

  const loadDyeing = (search) => {
    instance.post(`fabriclibrary/get_lib_dyeing/${
      encodeURIComponent(search)}`).then((res) => {
      setDyeingOption(res.data.res);
    });
  };

  const loadComposition = (search) => {
    instance.post(`fabriclibrary/get_lib_composition/${
      encodeURIComponent(search)}`).then((res) => {
      setCompositionOption(res.data.res);
    });
  };


  const loadFinishing = (search) => {
    instance.post(`fabriclibrary/get_lib_finishing/${
      encodeURIComponent(search)}`).then((res) => {
      setFinishingOption(res.data.res);
    });
  };

  const loadCertification = (search) => {
    instance.post(`fabriclibrary/get_lib_certification/${
      encodeURIComponent(search)}`).then((res) => {
      setCertificationOption(res.data.res);
    });
  };








  return (
    <>
      <ToastLoad />
      <div className="card">

        <div className="row">

          <div className="col-md-12">
            <div className="row form-group" style={{ paddingTop: "5px" }}>

              <label className="col-md-4  control-label"> SF CODE</label>
              <div className="col-md-8">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="stCode"
                  placeholder="SF CODE"
                  value={stCode}

                />
              </div>

            </div>

            <div className="row form-group" >

              <label className="col-md-4  control-label required">Fabric Type :</label>
              <div className="col-md-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={fabricTypeOption}
                      onChange={(e) => {
                        onChange(e.label);
                        loadFabricSubType(e.value, '0');
                        setSelectedFabricSubType({ label: '', value: 0 });
                        setFabricSubTypeOption([]);
                        loadDesign(e.value, '0');
                        setSelectedDesign({ label: '', value: 0 });

                        setSelectedFabricType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedFabricType.value,
                        label: selectedFabricType.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>

            </div>
           

            <div className="row form-group">

              <label className={selectedFabricType.value != 2?"col-md-4  control-label required":"col-md-4  control-label"}>Design :</label>
              <div className="col-md-6">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={designOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadDesign(selectedFabricType.value, val);

                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        loadFabricSubType(selectedFabricType.value, e.value, '0');
                        setSelectedFabricSubType({ label: '', value: 0 });
                        setSelectedDesign({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedDesign.value,
                        label: selectedDesign.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>
              <div className="col-md-2">
                <button
                  type="button"
                  className=" btn btn-success  pull-right"
                  onClick={() => {
                    designButton();

                  }}
                  style={{ fontSize: "8px", fontWeight: "bold", borderRadius: "5px", marginTop: "0px", height: "36px" }}
                >
                  <i
                    className="fa fa-plus"

                  ></i>
                </button>
              </div>
            </div>


            <div className="row form-group">

<label className={selectedFabricType.value != 2?"col-md-4  control-label required":"col-md-4  control-label"}>Fabric Name :</label>
<div className="col-md-8">
  <Controller
    render={({ onChange, value }) => (
      <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={fabricSubTypeOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadFabricSubType(selectedFabricType.value, selectedDesign.value, val);
                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        loadRepeatOrNew(e.value,'0' );
                        setSelectedRepeatOrNew({label: '', value: 0,});
                        setSelectedFabricSubType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedFabricSubType.value,
                        label: selectedFabricSubType.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />

    )}
    name="buyer"
    control={control}
  />
</div>

</div>


<div className="row form-group">

<label  className={selectedFabricType.value != 2?"col-md-4  control-label required":"col-md-4  control-label"}>Addtional Note :</label>
<div className="col-md-8">
  <Controller
    render={({ onChange, value }) => (
      <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={repeatOrNewOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadRepeatOrNew(selectedFabricSubType.value,val )
                          
                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedRepeatOrNew({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedRepeatOrNew.value,
                        label: selectedRepeatOrNew.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />

    )}
    name="buyer"
    control={control}
  />
</div>

</div>




            <div className="row form-group">

              <label className={selectedFabricType.value != 2?"col-md-4  control-label required":"col-md-4  control-label"}> {selectedFabricType.value == 1 ? 'EPI X PPI / Density' : selectedFabricType.value == 2 ? 'Chemical/Mechanical/Heat/Solvent' : selectedFabricType.value == 3 ? 'WPI X CPI' : selectedFabricType.value == 4 ? 'Density' : 'EPI X PPI / Density'}</label>
              <div className="col-md-8">
          
                <Autocomplete
                  id={"combo-box-demo"}
                  freeSolo
                  autoComplete
                  includeInputInList
                  value={{
                    value: selectedDensity.value
                      ? selectedDensity.value
                      : "",
                    label: selectedDensity.label
                      ? selectedDensity.label
                      : "",
                  }}
                  options={densityOption ? densityOption : []}
                  getOptionLabel={(option) =>
                    option
                      ? option.label === undefined
                        ? ""
                        : option.label
                      : ""
                  }
                  onChange={(e, val) => {
                    if (val) {
                      setSelectedDensity({
                        label:
                          val.value === 0
                            ? e.target.innerText
                            : val.label,
                        value: val.value ? val.value : 0,
                      });
                    }
                  }}
                  onInputChange={(e, value) => {
                    if (value) {
                      loaddensity(value);
                      setSelectedDensity({
                        label: value,
                        value: 0,
                      });
                    } else {
                      loaddensity('0');
                      setSelectedDensity({ label: "", value: 0 });
                    }
                  }}
                  style={{
                    background: "white",
                    color: "black",
                    borderRadius: "4px",
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      inputProps={{
                        ...params.inputProps,
                        style: { fontSize: 14 },
                      }}
                      variant="standard"
                    />
                  )}
                />
              </div>

            </div>

            <div className="row form-group">

              <label className={selectedFabricType.value != 2 && selectedFabricType.value!= 3?"col-md-4  control-label required":"col-md-4  control-label"}> {selectedFabricType.value == 1 ? 'Yarn Count' : selectedFabricType.value == 2 ? 'Staple / Log Fiber' : selectedFabricType.value == 3 ? 'Yarn Count' : selectedFabricType.value == 4 ? 'Thickness' : 'Yarn Count'}</label>
              <div className="col-md-8">
  

                <Autocomplete
                  id={"combo-box-demo"}
                  freeSolo
                  autoComplete
                  includeInputInList
                  value={{
                    value: selectedYarnCount.value
                      ? selectedYarnCount.value
                      : "",
                    label: selectedYarnCount.label
                      ? selectedYarnCount.label
                      : "",
                  }}
                  options={yarnCountOption ? yarnCountOption : []}
                  getOptionLabel={(option) =>
                    option
                      ? option.label === undefined
                        ? ""
                        : option.label
                      : ""
                  }
                  onChange={(e, val) => {
                    if (val) {
                      setSelectedYarnCount({
                        label:
                          val.value === 0
                            ? e.target.innerText
                            : val.label,
                        value: val.value ? val.value : 0,
                      });
                    }
                  }}
                  onInputChange={(e, value) => {
                    if (value) {
                      setSelectedYarnCount({
                        label: value,
                        value: 0,
                      });
                    } else {
                      setSelectedYarnCount({ label: "", value: 0 });
                    }
                  }}
                  style={{
                    background: "white",
                    color: "black",
                    borderRadius: "4px",
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      inputProps={{
                        ...params.inputProps,
                        style: { fontSize: 14 },
                      }}
                      variant="standard"
                    />
                  )}
                />
              </div>

            </div>


            <div className="row form-group">

              <label className="col-md-4  control-label required">Weight :</label>

              <div className="col-md-4">
                <input
                  type="number"
                  style={inputStyle}
                  name="weight"
                  placeholder="Weight "
                  value={weight}
                  onChange={(e) => {
                    setWeight(e.target.value)
                  }}
                />
              </div>

              <div className="col-md-4">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={weightOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedWeight({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedWeight.value,
                        label: selectedWeight.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>

            </div>

            <div className="row form-group">

              <label className={selectedFabricType.value != 2?"col-md-4  control-label required":"col-md-4  control-label"}>Dyeing :</label>
              <div className="col-md-6">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={dyeingOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadDyeing(val);

                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedDyeing({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedDyeing.value,
                        label: selectedDyeing.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>
              <div className="col-md-2">
                <button
                  type="button"
                  className=" btn btn-success  pull-right"
                  onClick={() => {
                    const win = window.open(
                      "/#/fabric-library/Dyeing/create",
                      "_blank"
                    );
                    win.focus();

                  }}
                  style={{ fontSize: "8px", fontWeight: "bold", borderRadius: "5px", marginTop: "0px", height: "36px" }}
                >
                  <i
                    className="fa fa-plus"

                  ></i>
                </button>
              </div>
            </div>
            <div className="row form-group">

<label className="col-md-4 control-label">Fabric/Model/PDM/ Sundrise Code:</label>


<div className="col-md-8">
  <Controller
    render={({ onChange, value }) => (
      <Select
        styles={{
          menu: (provided) => ({
            ...provided,
            zIndex: 9999,
          }),
        }}
        options={pdmOption}
        // onInputChange={(val) => {
        //   if (typeof val === "string") {
        //     loadColorCode(val);

        //   }
        // }}
        onChange={(e) => {
          onChange(e.label);

          setSelectedPdm({
            label: e.label,
            value: e.value,

          });
        }}
        value={{
          value: selectedPdm.value,
          label: selectedPdm.label,
        }}
        isDisabled
      />

    )}
    name="pdm"
    control={control}
  />
</div>

</div>

            <div className="row form-group">

              <label className="col-md-4 control-label">Color Code:</label>


              <div className="col-md-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={colorCodeOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadColorCode(val);

                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedcolorCode({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedcolorCode.value,
                        label: selectedcolorCode.label,
                      }}
                      isDisabled
                    />

                  )}
                  name="colorid"
                  control={control}
                />
              </div>

            </div>


            <div className="row form-group">

              <label className="col-md-4 control-label">Color Name:</label>


              <div className="col-md-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={gridValueOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadGridValueOption(val);
              
                        }else{
                          loadGridValueOption('0');
                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedGridValue({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedGridValue.value,
                        label: selectedGridValue.label,
                      }}
                      isDisabled
                    />

                  )}
                  name="colorname"
                  control={control}
                />
              </div>

            </div>


            <div className="row form-group">

              <label className="col-md-4  control-label required">Composition :</label>
              <div className="col-md-6">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={compositionOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadComposition(val);

                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedComposition({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedComposition.value,
                        label: selectedComposition.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>
              <div className="col-md-2">
                <button
                  type="button"
                  className=" btn btn-success  pull-right"
                  onClick={() => {
                    const win = window.open(
                      "/#/fabric-library/composition/create",
                      "_blank"
                    );
                    win.focus();

                  }}
                  style={{ fontSize: "8px", fontWeight: "bold", borderRadius: "5px", marginTop: "0px", height: "36px" }}
                >
                  <i
                    className="fa fa-plus"

                  ></i>
                </button>
              </div>
            </div>


            <div className="row form-group">

              <label className="col-md-4  control-label required">Finishing :</label>
              <div className="col-md-6">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={finishingOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadFinishing(val);

                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedFinishing({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedFinishing.value,
                        label: selectedFinishing.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>
              <div className="col-md-2">
                <button
                  type="button"
                  className=" btn btn-success  pull-right"
                  onClick={() => {
                    const win = window.open(
                      "/#/fabric-library/Finishing/create",
                      "_blank"
                    );
                    win.focus();

                  }}
                  style={{ fontSize: "8px", fontWeight: "bold", borderRadius: "5px", marginTop: "0px", height: "36px" }}
                >
                  <i
                    className="fa fa-plus"

                  ></i>
                </button>
              </div>
            </div>

            <div className="row form-group">

              <label className="col-md-4  control-label required">Certification :</label>
              <div className="col-md-6">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={certificationOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadCertification(val);

                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedCertification({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedCertification.value,
                        label: selectedCertification.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>
              <div className="col-md-2">
                <button
                  type="button"
                  className=" btn btn-success  pull-right"
                  onClick={() => {
                    const win = window.open(
                      "/#/fabric-library/Certification/create",
                      "_blank"
                    );
                    win.focus();

                  }}
                  style={{ fontSize: "8px", fontWeight: "bold", borderRadius: "5px", marginTop: "0px", height: "36px" }}
                >
                  <i
                    className="fa fa-plus"

                  ></i>
                </button>
              </div>
            </div>


            <div className="row form-group">

              <div className="col-md-12 ">
                <button
                  type="button"
                  className=" btn btn-danger pull-right"
                  onClick={resetForm}
                  style={{ fontSize: "10px", fontWeight: "bold", borderRadius: "5px" }}
                >
                  <i
                    className="fa fa-refresh"
                    style={{ marginRight: "5px" }}
                  ></i>
                  Reset
                </button>


                <button
                  type="button"
                  className=" btn btn-success  pull-right"
                  onClick={postSaveFn}
                  style={{ fontSize: "10px", fontWeight: "bold", borderRadius: "5px" }}
                >
                  <i
                    className="fa fa-save"
                    style={{ marginRight: "5px" }}
                  ></i>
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
export default Child;
