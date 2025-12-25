import React, { useContext, useEffect, useState } from "react";
import { useForm,Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";


function ItemCategoryEdit() {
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
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    GetByID();
    loadItemGroupOptions();
  }, []);
  
  const loadItemGroupOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
  };

  function onChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    // setcheckbox(e.target.checked);
  }

  const GetByID = async () => {
    const result = await instance.post(`ItemCategory/get_ItemCategory_by_id/${
      encodeURIComponent(Id)}`);
   // console.log(result);
    seteditdata(result.data);
    setSelectedItemGroup({label:result.data.itemgroupname,value:result.data.itemgroupid});
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    itemcategoryname: Yup.string().required("Item Category name is required"),
    itemgroupid:Yup.string(),
    remarks: Yup.string()
  });

  const { register,control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };
  const onSubmit = async (data) => {
    debugger;
    data.active = 1;
    data.ssogno=0;
    data.itemgroupid=selectedItemGroup.value;
    var fdata = { ...data, ...globalValue };
    //console.log(fdata);
    await instance
      .post("ItemCategory/AddUpdateItemCategory", JSON.stringify(fdata))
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
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                  Item Group
                </label>
                <div className="col-md-7 ">
                  <Controller
                      control={control}
                      name="itemgroupid"
                      render={({ onChange}) => (
                        <Select
                         // cacheOptions
                         // defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          //getOptionLabel={(e) => e.label}
                          //getOptionValue={(e) => e.value}
                          options={itemGroupData ? itemGroupData : []}
                          onChange={(val) => {
                            onChange((val.value, val.label),
                              setSelectedItemGroup({
                                label: val.label,
                                value: val.value,
                              }),
                            );

                          }}
                          value={{
                            label: selectedItemGroup.label ? selectedItemGroup.label : "",
                            value: selectedItemGroup.value ? selectedItemGroup.value : "",
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                </div>
              </div>              
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                Item Category Name:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="itemcategoryname"
                    placeholder="Enter Item Category Name"
                    defaultValue={editdata.itemcategoryname}
                    ref={register}
                  />
                  {errors.itemcategoryname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.itemcategoryname.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label">
                Remarks:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    placeholder="Enter Remarks"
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

export default ItemCategoryEdit;
