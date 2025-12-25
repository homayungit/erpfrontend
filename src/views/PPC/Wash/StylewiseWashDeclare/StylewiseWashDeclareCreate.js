import React, { useContext,useState,useEffect } from "react";
import { useForm,Controller } from "react-hook-form";
import  Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import { Table,Upload } from "antd";
import { Button, Modal } from "react-bootstrap";
import { post } from "jquery";
import $ from "jquery";
import XLSX from "xlsx";
import { ExcelRenderer } from "react-excel-renderer";
import moment from "moment";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";

function StylewiseWashDeclareCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });


  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    // setSelectedStyle({ label: "", value: 0 });
    instance.post("Common/GetDropDownBuyer").then((res) => {
      setBuyerOption(res.data.res);
    
    });
    
  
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



  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const [selectedItemGroup, setSelectedItemGroup] = useState({ label: "", value: ""});
  const [selectedItemCategory, setSelectedItemCategory] = useState({ label: "", value: ""});

  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStyleList, setSelectedStyleList] = useState(null);


  // ==================== file upload ================

  
const components = {
  body: {},
};





const handleRowDelete = (deletedData, resolve) => {
  const dataDelete = [...rows];
  const index = deletedData.tableData.id;

  dataDelete.splice(index, 1);

  setrows([...dataDelete]);
  resolve();
};


  // ====================================== file upload complete =====================



  debugger;
  const schema = Yup.object().shape({
    //id: Yup.string(),
    
    date: Yup.string().required("Date is required"),
    // styleId :  Yup.string().required("Style is required"),
    // seasonId : Yup.string().required("Season is required"),
    // buyerid : Yup.string().required("Buyer is required"),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    setSelectedBuyer({label:'', value:0})
    setrows([]);
    
    // e.preventDefault();
    reset();
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  const onSubmit = async (data) => {
    debugger
    data.id = 0;
    data.active = 1;
    data.ssogno=0;
    //debugger;
   
    data.buyerid = selectedBuyer.value;
    data.seasonId = selectedSeason.value;
    data.styleId = selectedStyle.value;
  
    var fdata = { ...data, ...globalValue };
    //debugger;
    if(selectedBuyer.value && selectedSeason.value && selectedStyle.value){
      await instance
      .post("Wash/AddUpdateStyle", JSON.stringify(fdata))
      .then(
        (res) => {
          if(res.data == "Created"){
            toast.success(res.data)
            reset()
            backToList()
          }else{
            toast.warning(res.data)
          }
         
       
        }
       
      )
      .catch((error) => console.log(error));
    }else{
      toast.error("Please select a Required Fields")
    }
    
  };



  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-6">
            <div className="form-horizontal">

            <div className="form-group">
                            <div className="row">
                                <div className="col-md-5 text-right">
                                    <label className="control-label required">Buyer:</label>
                                </div>
                                <div className="col-md-7">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={buyerOption}
                                                    onChange={(e) => {
                                                                handleChangeBuyer(e.value);
                                                                setSelectedBuyer({  label: e.label, value: e.value  });
                                                             
                                                              
                                                            }}
                                                    value={{ value: selectedBuyer.value, label: selectedBuyer.label}}
                                                />
                                            )}
                                        name="buyerid"
                                        control={control}
                                        // ref={register({ required: true })}
                                        // isDisabled={data.length>0}
                                     />
                                     
                                </div>
                            </div>
                        </div>


                 <div>
                <div  className="row form-group">
                <label className="col-md-5  control-label required">
                Season:
                </label>
                <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="seasonId"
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
 <div className="row form-group">
 <label className="col-md-5  control-label required">
Style:
 </label>
 <div className="col-md-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            
                            isClearable
                            // styles={{
                            //   menu: (provided) => ({
                            //     ...provided,
                            //     zIndex: 99999,
                            //   }),
                            // }}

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
                                debugger
                                setSelectedStyle(e);
                                var styleid = e.value
                                
                                var styleGrp = styleid.toString();
                                setSelectedStyleList(styleGrp);
                            
                              } else {
                                setSelectedStyle([]);
                               
                              }
                            }}
                          />
                        )}
                      />
                     
                    </div>
</div>

<div className="row form-group">
                <label className="col-md-5  control-label required">
                date:
                </label>
                <div className="col-md-7">
                  <input
                    type="date"
                    style={inputStyle}
                    name="date"
                    placeholder="Enter Mobile"
                     ref={register}
                  />
                  {errors.date && (
     <span style={{ color: "hotpink" }}>
       {errors.date.message}
     </span>
   )}
                </div>
              </div>
  </div>              
           
              
             
              
            
              
            </div>
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-6">
            <ul className="list-inline m-0 pull-right">
{ rows.length==0 &&(
  <li className="list-inline-item">
  <button
    type="submit"
    className="btn btn-primary"
    data-toggle="tooltip"
    data-placement="top"
    title="Save"
  >
    <i className="fa fa-floppy-o"></i> Save
  </button>
</li>
)}


              
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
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
      </form>

    </div>
  );
}

export default StylewiseWashDeclareCreate;
