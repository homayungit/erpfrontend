import React, { useContext, useEffect, useState } from "react";
import { useForm,Controller } from "react-hook-form";
import  Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";

function BuyerWiseFactoryEdit() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    informationname: "",
  };

  const [editdata, seteditdata] = useState(initialValue);
  
  const [itemGroupData,setItemGroupData]=useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({ label: "", value: ""});
  
  const [itemCategoryData,setItemCategoryData]=useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({ label: "", value: ""});
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState();
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });




    const loadItemGroupOptions = () => {
      instance
        .post("Common/GetDropDownItemGroup")
        .then((res) => setItemGroupData(res.data.res));
    };
    
    const loadItemCategoryOptions = (groupId) => {
      //debugger
       instance
        .post(`Common/GetDropDownItemCategory/${encodeURIComponent(groupId)}`)
        .then((res) => {
          setItemCategoryData(res.data.res);
         // console.log(res.data.res);
        });
    };


  useEffect(() => {
    GetByID();
    loadItemGroupOptions();
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  
 };

  function onChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    // setcheckbox(e.target.checked);
  }

  const handelChangeBuyer = (buyerid,style)=>{
    instance.post(`Grn/get_style_by_buyerid/${
      encodeURIComponent(buyerid)}/${
        encodeURIComponent(style)}`)
        .then((res) =>{
      setStyleOption(res.data.res);
    });   
   }

  // const GetByID = async () => {
  //   debugger
  //   // const result = await instance.post(`Wash/get_buyer_factory_by_id/${Id}`);
  //   return instance.post(`Wash/get_buyer_factory_by_id/${Id}`) .then((res) => {
  //     debugger;
  //     var result = JSON.parse(res.data.res))};;
  //  // console.log(result);
  //   seteditdata(result.data);
    
  //   setSelectedBuyer({label:result.data.buyer,value:result.data.buyerid});
   
  // };


  const GetByID = async () => {
    debugger;
    return instance
      .post(`Wash/get_buyer_factory_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        seteditdata(result[0]);
         setSelectedBuyer({label:result[0].buyer,value:result[0].buyerid});
      
        // seteditdata(result[0]);
       
      });
  };


  const schema = Yup.object().shape({
    id: Yup.string(),
    companyname: Yup.string().required("Company name is required"),
    address: Yup.string().required("Address is required"),
    // .required("ST-Code is required"),
    mobile: Yup.string(),
    // .required("HS-Code is required"),
    email: Yup.string(),//.required("PDM / Item Code  is required"),
    contactperson: Yup.string(),
    contactno: Yup.string(),
  });

  const { register,control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  
  const onSubmit = async (data) => {
    debugger;
    data.active = 1;
    data.ssogno=0;
    data.buyerid=selectedBuyer.value;
    var fdata = { ...data, ...globalValue };
    //console.log(fdata);
    await instance
      .post("Wash/AddUpdateBuyerFactory", JSON.stringify(fdata))
      .then((res) => {
        //console.log(res);
        
        res.data == "Updated"
          ? toast.success(res.data)
          : toast.warning(res.data);

        backToList();        
       
      })
      .catch((error) => console.log(error))
      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  return (
    <div>
      {editdata.id > 0 ? (
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div className="row ">
            <input
              type="hidden"
              name="id"
              defaultValue={editdata.id}
              ref={register}
            />

            <div className="col-md-5">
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
                                                               
                                                                setSelectedBuyer({  label: e.label, value: e.value  });
                                                              
                                                            }}
                                                    value={{ value: selectedBuyer.value, label: selectedBuyer.label}}
                                                  
                                                    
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
                    defaultValue={editdata.companyname}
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
     defaultValue={editdata.address}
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
                    defaultValue={editdata.mobile}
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
    defaultValue={editdata.email}
     ref={register}
  />
  
</div>
</div>

<div className="row form-group">
                <label className="col-md-5  control-label">
                Contact Person:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={editdata.contactperson}
                    name="contactperson"
                    placeholder="Contact Person"
                     ref={register}
                  />
                </div>
              </div>

<div className="row form-group">
<label className="col-md-5  control-label">
Contact No :
</label>
<div className="col-md-7">
  <input
    type="number"
    style={inputStyle}
    name="contactno"  
    defaultValue={editdata.contactno}
    placeholder="Contact No"
     ref={register}
  />

</div>
</div>

<div className="row form-group">
<label className="col-md-5  control-label">
SL. :
</label>
<div className="col-md-7">
  <input
    type="number"
    style={inputStyle}
    defaultValue={editdata.slno}
    name="slno"
    placeholder="SL No"
     ref={register}
  />
 
</div>
</div>
              </div>
            </div>
          </div>
          <div className="row form-group ">
            <div className="col-lg-5">
              <ul className="list-inline m-0  pull-right">
                <li className="list-inline-item">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
                  >
                    <i className="fa fa-floppy-o"></i> Update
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
      ) : (
        <LoaderBar />
      )}
    </div>
  );
}

export default BuyerWiseFactoryEdit;
