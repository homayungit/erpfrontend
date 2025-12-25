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
import makeAnimated from "react-select/animated";


function StylewiseWashDeclareEdit() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });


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
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
const [date, setDate]=useState(null);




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


  const GetByID = async () => {
    debugger;
    return instance
      .post(`Wash/get_styleDeclare_id/${Id}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        seteditdata(result[0]);
         setSelectedBuyer({label:result[0].buyer,value:result[0].buyerid});
         setSelectedSeason({label:result[0].season,value:result[0].seasonId});
         setSelectedStyle({label:result[0].Style,value:result[0].styleId});
         handleChangeBuyer(result[0].buyerid);
         loadStyleOptions(result[0].buyerid,result[0].seasonId,0,0);
         setDate(result[0].date);
        // seteditdata(result[0]);
       
      });
  };

  const handleChangeBuyer = (value) => {
    // setSelectedStyle([]);
    // setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };


  const loadStyleOptions = (buyer,ses, cap, search) => {
    debugger
    var season = ses == undefined || ses == "" ? 0 : ses;
    var captype = cap == undefined || cap == "" ? 0 : cap;
  
    return instance
      .post(
        `Common/get_style_buyer_season_captype/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(captype)}/${
                encodeURIComponent(search)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  


  const schema = Yup.object().shape({
    id: Yup.string(),
    date: Yup.string().required("Date is required"),
  
  });

  const { register,control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  
  const onSubmit = async (data) => {
    debugger;
    data.active = 1;
    data.ssogno=0;
    data.buyerid=selectedBuyer.value;
    data.seasonId = selectedSeason.value;
    data.styleId = selectedStyle.value;
    var fdata = { ...data, ...globalValue };
    //console.log(fdata);
    await instance
      .post("Wash/AddUpdateStyle", JSON.stringify(fdata))
      .then((res) => {
      
        if(res.data == "Duplicate found"){
          toast.warning(res.data);
          reset();
          backToList(); 
        }else{
          toast.success(res.data)
          backToList(); 
          reset();
        }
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
                                                                handleChangeBuyer(e.value);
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
                              loadStyleOptions(selectedBuyer.value, e.value, 0, 0);
                            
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
 <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="seasonId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                             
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
<div className="row form-group">
                <label className="col-md-5  control-label required">
                date:
                </label>
                <div className="col-md-7">
                  <input
                    type="date"
                    style={inputStyle}
                    name="date"
                     ref={register}
                    //  defaultValue={date}
                     value={date}
                     onChange={(e)=>{
                        setDate(e.target.value)
                     }}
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

export default StylewiseWashDeclareEdit;
