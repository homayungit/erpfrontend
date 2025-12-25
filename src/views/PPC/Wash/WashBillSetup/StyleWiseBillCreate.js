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


function StyleWiseBillCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };




  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const [selectedItemGroup, setSelectedItemGroup] = useState({ label: "", value: ""});
  const [selectedItemCategory, setSelectedItemCategory] = useState({ label: "", value: ""});

  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);

  const [factoryOption, setFactoryOption] = useState();
  const [selectedFactory, setSelectedFactory] = useState({
    value: 0,
    label: "",
  });

  // ==================== file upload ================

  
const components = {
  body: {},
};


useEffect(() => {
  loadBuyerOptions();
}, []);

const loadWashType = (value) => {


  // debugger;
  // var washCompanyId = value;
  // instance
  //   .post(`SendToWash/get_washType_by_WashCompany/${washCompanyId}`)
  //   .then((res) => setWashOption(res.data.res));
};

const handleChangeBuyer = (value) => {
  debugger;
  var buyer = value;
  instance
    .post(`Common/buyerwiseseason/${
      encodeURIComponent(buyer)}`)
    .then((res) => setSeasonOption(res.data.res));

  setSelectedSeason({ label: "", value: 0 });
  setSelectedStyle([]);
  setStyleOption(null);

};

const handleChangeSeason = (season) => {
  setSelectedStyle([]);
  var buyer = selectedBuyer.value;
  var season = season;
  instance
    .post(`SendToWash/get_wash_style_by_buyer_season/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}`)
    .then((res) => setStyleOption(res.data.res));
};


const loadBuyerNominatedFactory = (buyer) => {
  debugger;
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
    .post(`SendToWash/get_all_BuyerNominated_factory/${
      encodeURIComponent(buyer)}`)
    .then((res) => setFactoryOption(res.data.res));
};

const loadBuyerOptions = () => {
  // setSelectedStyle({ label: "", value: 0 });
  instance.post("Common/GetDropDownBuyer").then((res) => {
    setBuyerOption(res.data.res);
  
  });
  

};


const handleRowDelete = (deletedData, resolve) => {
  const dataDelete = [...rows];
  const index = deletedData.tableData.id;

  dataDelete.splice(index, 1);

  setrows([...dataDelete]);
  resolve();
};


  // ====================================== file upload complete =====================



  // debugger
  const schema = Yup.object().shape({
    //id: Yup.string(),
    
    companyname: Yup.string().required("Company name is required"),
    address: Yup.string().required("Address is required"),
    // .required("ST-Code is required"),
    mobile: Yup.string(),
    // .required("HS-Code is required"),
    email: Yup.string(),//.required("PDM / Item Code  is required"),
    contactperson: Yup.string().required("Contact Person is required"),
    contactno: Yup.string().required("Contact Number is required"),
     slno: Yup.number().required("SL Number is required"),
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
  
    var fdata = { ...data, ...globalValue };
    //debugger;
    if(selectedBuyer.value){
      await instance
      .post("Wash/AddUpdateBuyerFactory", JSON.stringify(fdata))
      .then(
        (res) => 
        res.data == "Created"
          ? toast.success(res.data)
          : toast.warning(res.data),
        reset()
      )
      .catch((error) => console.log(error));
    }else{
      toast.error("Please select a buyer")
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
                                         
                                        />
                                                
                                            )}
                                        name="buyerid"
                                        control={control}
                                        ref={register({ required: true })}
                                        // isDisabled={data.length>0}
                                     />
                                </div>
                            </div>
                        </div>



                        <div className="form-group">
                            <div className="row">
                                <div className="col-md-5 text-right">
                                    <label className="control-label required">Season:</label>
                                </div>
                                <div className="col-md-7">
                                    <Controller 
                                        render={()=> (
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
                            handleChangeSeason(e.value);

                           
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                         
                        />
                                                
                                            )}
                                        name="buyerid"
                                        control={control}
                                        ref={register({ required: true })}
                                        // isDisabled={data.length>0}
                                     />
                                </div>
                            </div>
                        </div>


                        <div className="form-group">
                            <div className="row">
                                <div className="col-md-5 text-right">
                                    <label className="control-label required">Season:</label>
                                </div>
                                <div className="col-md-7">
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
                           
                            loadWashType(e.value);
                            // loadColor(e.value);
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            // handleChangeStyle(e.value);

                          
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          // isDisabled={data.length>0 && true}
                        />
                      )}
                      ref={register}
                    />
                                </div>
                            </div>
                        </div>

              
                <div  className="row form-group">
                <label className="col-md-5  control-label required">
                Company Name:
                </label>
                <div className="col-md-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="companyname"
                    placeholder="Company Name"
                    ref={register}
                  />
                  {errors.companyname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.companyname.message}
                    </span>
                  )}
                </div>
              </div>
 <div className="row form-group">
 <label className="col-md-5  control-label">
Address:
 </label>
 <div className="col-md-7">
   <input
     type="text"
     style={inputStyle}
     name="address"
     placeholder="Enter Address"
      ref={register}
   />
   {errors.address && (
     <span style={{ color: "hotpink" }}>
       {errors.address.message}
     </span>
   )}
 </div>
</div>

<div className="row form-group">
                <label className="col-md-5  control-label">
                Mobile:
                </label>
                <div className="col-md-7">
                  <input
                    type="number"
                    style={inputStyle}
                    name="mobile"
                    placeholder="Enter Mobile"
                     ref={register}
                  />
                  
                </div>
              </div>

<div className="row form-group">
<label className="col-md-5  control-label">
Email :
</label>
<div className="col-md-7">
  <input
    type="text"
    style={inputStyle}
    name="email"
    placeholder="Enter email"
     ref={register}
  />
  
</div>
</div>

<div className="row form-group">
                <label className="col-md-5  control-label required">
                Contact Person:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="contactperson"
                    placeholder="Contact Person"
                     ref={register}
                  />
                   {errors.contactperson && (
     <span style={{ color: "hotpink" }}>
       {errors.contactperson.message}
     </span>
   )}
                </div>
              </div>

<div className="row form-group">
<label className="col-md-5  control-label required">
Contact No :
</label>
<div className="col-md-7">
  <input
    type="number"
    style={inputStyle}
    name="contactno"  
    placeholder="Contact No"
     ref={register}
  />
 {errors.contactno && (
     <span style={{ color: "hotpink" }}>
       {errors.contactno.message}
     </span>
   )}
</div>
</div>

<div className="row form-group">
<label className="col-md-5  control-label">
SL. :
</label>
<div className="col-md-7">
  <input
    min="0"
    type="number"
    style={inputStyle}
    name="slno"
    placeholder="SL No"
     ref={register}
  />
  {errors.slno && (
     <span style={{ color: "hotpink" }}>
       {errors.slno.message}
     </span>
   )}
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

export default StyleWiseBillCreate;
