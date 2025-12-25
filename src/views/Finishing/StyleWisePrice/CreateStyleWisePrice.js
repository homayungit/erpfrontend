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
import StyleWisePrice from "./StyleWisePriceList";
// require("./styles2.css");

function CreateStyleWisePrice() {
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

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
 
  const [masterId, setMasterId] = useState(null);

  // const [styleSearchCode, setStyleSearchCode] = useState("");
  const [stylePrice, setStylePrice] = useState("");

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStyleList, setSelectedStyleList] = useState(null);
  const [selectedStyleNameList, setSelectedStyleNameList] = useState(null);

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [data, setData] = useState([]);



  useEffect(() => {
    loadBuyerOptions();
  }, []);

 
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };


 
  const loadStyleOptions = (ses, cap, search) => {
    var season = ses == undefined || ses == "" ? 0 : ses;
    var captype = cap == undefined || cap == "" ? 0 : cap;

    return instance
      .post(
        `Common/get_style_buyer_season_captype/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(captype)}/${
                encodeURIComponent(search)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const postAllData = () => {
    
      

      const masterData = {};
      masterData.id = 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.stylename = selectedStyle.label;
      masterData.price = stylePrice;
      masterData.remarks = '';
      masterData.active = 1;
      
      

      masterData.isCheck = 0;

      console.log("Master Data" + masterData);

      const ratioData = {};

      const master = { ...masterData, ...globalValue };

     
        if ( selectedBuyer.value && selectedSeason.value && selectedStyle.value && parseInt(stylePrice) > 0) {
          instance
            .post("Challan/CreateUpdatePrice", JSON.stringify(master))
            .then((res) => {
              if (res.data.res === "Duplicate found") {
                toast.error("Duplicate Found");
              } else {
                setMasterId(parseInt(res.data.res));
                toast.success(`Successfully Saved`);
                resetForm();
              }
             
            });
        } else {
          toast.error("Data not saved");
        }
    
  };


  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };


  const resetForm = (e) => {
    // e.preventDefault();

    setMasterId(null);

    setStyleOption(null);
    setSelectedStyle([]);
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });



    
    // setMcNo(0);
    setData([]);
    setStylePrice("");

    loadBuyerOptions();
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
                  <div className="col-lg-7">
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
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle([]);
                     
                        
                    
                            setData([]);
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
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(e.value, 0, 0);
                       
                              setStyleOption([]);
                              setSelectedStyle([]);
                        
               
                              setData([]);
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
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                             
                              setData([]);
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

             
              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            

                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={styleOption ? styleOption : []}
                            value={selectedStyle}
                            components={animatedComponents}
                            styles={{
                              clearIndicator: ClearIndicatorStyles,
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            onChange={(e) => {
                              if (e) {
                                // setSelectedStyleList(null)
                                setSelectedStyle(e);
                                var styleid = e.map(function (item) {
                                  return item["value"];
                                });
                                var styleGrp = styleid.toString();
                                setSelectedStyleList(styleGrp);
                 
                        
                                setData([]);
                              } else {
                                setSelectedStyle([]);
                                setData([]);
                       
                              }
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div> */}

           

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Style Price:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="stylePrice"
                        value={stylePrice}
                        ref={register({ required: true })}
                        onChange={(e) => {
                        
                          setStylePrice(e.target.value);
                          // loadStyleOptions(
                          //   selectedSeason.value,
                          //   selectedCaptypeGroup.value,
                          //   e.target.value
                          // );
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>


            </div>

          

            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button className="btn btn-primary" onClick={postAllData}>
                    {/* <i  className="btn btn-primary"> </i> */}
                     Submit 
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>

              {/* <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button className="btn btn-primary" onClick={loadPoList}>
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div> */}
            </div>
          </div>
         
       
        </div>
      </div>

    </>
  );
}
export default CreateStyleWisePrice;
