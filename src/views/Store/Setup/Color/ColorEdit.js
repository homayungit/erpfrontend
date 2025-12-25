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

function ColorEdit() {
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
    const result = await instance.post(`Item/get_item_color_by_id/${encodeURIComponent(Id)}`);
   // console.log(result);
    seteditdata(result.data);
    setSelectedItemGroup({label:result.data.itemgroupname,value:result.data.itemgroupid});
    loadItemCategoryOptions(result.data.itemgroupid);
    setSelectedItemCategory({label:result.data.itemcategoryname,value:result.data.itemcategoryid});
    setSelectedBuyer({label:result.data.buyer,value:result.data.buyerid});
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    colorname: Yup.string().required("Item name is required"),   
    remarks: Yup.string(),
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
      .post("Item/AddUpdateItemColor", JSON.stringify(fdata))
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
              
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                Color Name:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="colorname"
                    placeholder="Enter Item Name"
                    defaultValue={editdata.colorname}
                    ref={register}
                  />
                  {errors.colorname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.colorname.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label">
                Similar Name:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="similarColor"
                    placeholder="Similar Color Name"
                    defaultValue={editdata.similarColor}
                    ref={register}
                  />
                
                </div>
              </div>



              <div className="row form-group">
                <label className="col-md-5  control-label">
                Remarks :
                </label>
                <div className="col-md-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="stcode"
                    placeholder="remarks"
                    defaultValue={editdata.remarks}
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

export default ColorEdit;
