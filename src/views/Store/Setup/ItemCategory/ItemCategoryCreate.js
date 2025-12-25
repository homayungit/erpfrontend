import React, { useContext,useState,useEffect } from "react";
import { useForm,Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

function ItemCategoryCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  
  useEffect(() => {
    loadItemGroupOptions();
  }, []);
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const [itemGroupData,setItemGroupData]=useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });

    const loadItemGroupOptions = () => {
      instance
        .post("Common/GetDropDownItemGroup")
        .then((res) => setItemGroupData(res.data.res));
    };

  const schema = Yup.object().shape({
    //id: Yup.string(),
    itemcategoryname: Yup.string().required("Item Category name is required"),
    itemgroupid:Yup.string(),
   remarks: Yup.string()
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    e.preventDefault();
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  const onSubmit = async (data) => {
    
    data.id = 0;
    data.active = 1;
    data.ssogno=0;
    //debugger;
    data.itemgroupid=selectedItemGroup.value;
    
    var fdata = { ...data, ...globalValue };
    await instance
      .post("ItemCategory/AddUpdateItemCategory", JSON.stringify(fdata))
      .then(
        (res) => 
        res.data == "Created"
          ? toast.success(res.data)
          : toast.warning(res.data),
        reset()
      )
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-6">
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
                         // getOptionLabel={(e) => e.label}
                         // getOptionValue={(e) => e.value}
                          options={itemGroupData ? itemGroupData : []}
                          onChange={(val) => {
                            onChange((val.value, val.label),
                              setSelectedItemGroup({ label: val.label, value: val.value}),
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
                <div className="col-md-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="itemcategoryname"
                    placeholder="Enter Item Category Name"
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
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-6">
            <ul className="list-inline m-0 pull-right">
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

export default ItemCategoryCreate;
