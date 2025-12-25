import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory,useParams } from "react-router";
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


function AccessoriesCodeEdit({ childToParent, collectionMasterid, collectionDetailsId }) {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const { Id } = useParams();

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
  const [accessoriesTypeOption, setAccessoriesTypeOption] = useState([]);
  const [selectedAccessoriesType, setSelectedAccessoriesType] = useState({
    label: "",
    value: "",
  });

  const [stCode, setStCode] = useState('');


  const resetForm = (e) => {
    setSelectedAccessoriesType({ value: 0, label: '' });
   
  };


  useEffect(() => {
    loadAccessories();
    loaddetails();
  }, []);

  const loadAccessories = () => {
    instance.post(`AccesoriesType/get_str_lib_accessories_type`).then((res) => {
      setAccessoriesTypeOption(res.data.res);
    });
  };


  const loaddetails = () => {
    debugger
    instance.post(`accessorieslibrary/get_accessoriescodedetails_byid/${
      encodeURIComponent(Id)}`).then((res) => {
      var result = JSON.parse(res.data.res)
      setSelectedAccessoriesType({label: result[0].typename, value: result[0].accessoriestypeid})
      setStCode(result[0].stcode)
      setData(result);
    });
  };



  const postSaveFn = () => {
// debugger
// data.forEach((element)=>{
//   if(element.dropdownvalue.length>0){
//     element.dropdownvalue.forEach((el)=>{
//          if(el.selectedValue>0){
//           console.log("Demo-1 "+el.selectedLabel)
//          }
//     })
//   }
// })

    if (selectedAccessoriesType.value ) {
      var masterData = {};
      masterData.id = Id;
      masterData.stcode = null;
      masterData.accessoriestypeid = selectedAccessoriesType.value;
      masterData.collectionmasterid = collectionMasterid?collectionMasterid:0;
      masterData.collectiondetailsid = collectionDetailsId?collectionDetailsId:0;
      masterData.active = 1;
      masterData.isCheck = 1;
      masterData.detailsData = [...data];
    

      const master = { ...masterData, ...globalValue };

      debugger;
      instance
        .post("accessorieslibrary/CreateUpdateAccessoriesCode", JSON.stringify(master))
        .then((res) => {
          setStCode(res.data.res);
          //childToParent(res.data.res);
          if (res.data.res != 'Duplicate found') {
            toast.success("Sucessfully Saved");
          //  backToList();
          
          } else {
            toast.error("Same Library already exists");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the  required fields")
    }


  };





  return (
    <>
      <ToastLoad />
      <div className="card">

        <div className="row">

          <div className="col-md-6">
            <div className="row form-group" style={{ paddingTop: "5px" }}>

              <label className="col-md-5  control-label"> ST CODE</label>
              <div className="col-md-7">
                <input
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="stCode"
                  placeholder="ST CODE"
                  value={stCode}

                />
              </div>

            </div>

            <div className="row form-group" >

              <label className="col-md-5  control-label required">Item :</label>
              <div className="col-md-7">
              <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={accessoriesTypeOption}
                      onChange={(e) => {
                        onChange(e.label);
                        // loaddetails(e.value);
                      
                        setSelectedAccessoriesType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAccessoriesType.value,
                        label: selectedAccessoriesType.label,
                      }}
                       isDisabled  
                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>

            </div>
           
          {data.length>0 &&(
             data.map((element, idx, arr) => {
              return (
                 element.attributetypeid != 4?(
                <div className="row form-group">

                <label className="col-md-5  control-label required">{element.FieldName} :</label>
  
                <div className="col-md-7">
                  <input
                    type={element.AttributeTypeName}
                    style={inputStyle}
                    name={element.AttributeTypeName}
                  
                    value={element.fieldvalue}
                    onChange={(e) => {
                      element.fieldvalue = e.target.value
                      setData(()=>[...data])
                      // setWeight(e.target.value)
                    }}
                  />
                </div>
               
              </div>

                ):(
                  <div className="row form-group">

                  <label className="col-md-5  control-label required">{element.FieldName} :</label>
                  <div className="col-md-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={element.dropdownvalue}
                     
                          onChange={(e) => {
                            onChange(e.label);
                            element.ddlvalueid = e.value;
                            element.fieldvalue = e.label;

                            debugger
                            setData(()=>[...data])
                          }}
                          value={{
                            value:   element.ddlvalueid,
                            label:  element.fieldvalue,
                          }}
                          isDisabled
    
                        />
    
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                 
                </div>
                )


              )
            })
          )}

         

         



          
            {/* <div className="row form-group">

              <label className="col-md-5  control-label required">Certification :</label>
              <div className="col-md-7">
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
             
            </div> */}


            <div className="row form-group">

              <div className="col-md-12 ">
                {/* <button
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
                </button> */}
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-warning pull-right"
                  style={{ fontSize: "10px", fontWeight: "bold", borderRadius: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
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
export default AccessoriesCodeEdit;
