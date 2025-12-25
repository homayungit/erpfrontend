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


function AttributeTagCreate() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));


  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const checkboxstyle = {
    width: "30%",
    height: "26px",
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


  const [accessoriesTypeOption, setAccessoriesTypeOption] = useState([]);
  const [selectedAccessoriesType, setSelectedAccessoriesType] = useState({
    label: "",
    value: "",
  });

  const [attributeNameOption, setAttributeNameOption] = useState([]);
  const [selectedAttributeName, setSelectedAttributeName] = useState({
    label: "",
    value: "",
  });

  const [attributeTypeOption, setAttributeTypeOption] = useState([]);
  const [selectedAttributeType, setSelectedAttributeType] = useState({
    label: "",
    value: "",
  });

  const [fieldName, setFieldName] = useState('');
  const [isMandatory, setIsMandatory] = useState(0);
  const [rowId, setRowId] = useState(null);

  const globalValue = useContext(GlobalValue);

  const [data, setData] = useState([]);




  const resetForm = (e) => {

 
  };


  useEffect(() => {
    loadAccessories();
    loadAttribute();
    loadAttributeType();
  }, []);




  const handleRowDelete = (deletedData, resolve, status) => {

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                
                const dataDelete = [...data];
                const index = deletedData.tableData.id;
          
                dataDelete.splice(index, 1);
                setData([...dataDelete]);           
                toast.success("SuccessFully Deleted");
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
    
      }


      const handleRowEdit = (rowdata)=>{
        debugger
        setRowId(rowdata.tableData.id);
        setSelectedAccessoriesType({label:rowdata.accessoriestype , value:rowdata.accessoriestypeid});
        setSelectedAttributeName({label:rowdata.attribute , value:rowdata.attributeid});
        setSelectedAttributeType({label:rowdata.attributetype , value:rowdata.attributetypeid, shortName:rowdata.categoryshortname});
        setFieldName(rowdata.fieldname);
        setIsMandatory(rowdata.ismandatory==true?1:0);
       
        
    }



  var Columns = [

    {
      title: "Accessories Type",
      field: "accessoriestype",
      width: 150,

    },
    {
      title: "Attribute",
      field: "attribute",
      width: 150,
    },
    {
      title: "Attribute Type",
      field: "attributetype",
      width: 150,
    },
    {
      title: "Field Name",
      field: "fieldname",
      width: 150,
    },
   
    {
      title: "Is Mandatory",
      field: "ismandatory",
      width: 150,
    },
    {
      title: "Action",
      width: "150px",
      centre: true,
      render: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
         
          <li className="list-inline-item">
          <button
              className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
               onClick={() => handleRowEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button>
          
              <button
                className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
                 onClick={() => handleRowDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
           </li>
          
          </ul>
        </div>
      ),
    },

  ];


  const addToList = () => {
   
    debugger
    if (selectedAccessoriesType.value && selectedAttributeType.value && selectedAttributeName.value && fieldName) {

       const objIndex = data.findIndex((el => (el.accessoriestypeid == selectedAccessoriesType.value && el.attributeid ==  selectedAttributeName.value) || (el.tableData.id == rowId) ));
      // console.log(objIndex);
      // && el.attributetypeid == selectedAttributeType.value
      var tableRowData2 = {};
      tableRowData2.id = 0;
      tableRowData2.fieldname = fieldName?fieldName:'';
      tableRowData2.accessoriestypeid = selectedAccessoriesType.value;
      tableRowData2.accessoriestype = selectedAccessoriesType.label;
      tableRowData2.attributeid = selectedAttributeName.value;
      tableRowData2.attribute = selectedAttributeName.label;
      tableRowData2.attributetypeid = selectedAttributeType.value;
      tableRowData2.attributetype = selectedAttributeType.label;
      // tableRowData2.ismandatory = isMandatory?isMandatory:false;
      tableRowData2.ismandatory = isMandatory==1?true:false;
      tableRowData2.active = 1;
      tableRowData2.remarks = '';

      if(objIndex<0){
        // data[objIndex] = tableRowData2
       // setData([...data]);
       setData((da)=>[...data, tableRowData2]);
        setSelectedAccessoriesType({ label: '', value: 0 });
        setSelectedAttributeType({ label: '', value: 0 });
        setSelectedAttributeName({ label: '', value: 0 });
        setFieldName('');
        setIsMandatory(0);

      }else{
      
       // toast.error("You cannot add same value");
        // setData((da)=>[...data, tableRowData2]);
        // setSelectedAccessoriesType({ label: '', value: 0 });
        // setSelectedAttributeType({ label: '', value: 0 });
        // setSelectedAttributeName({ label: '', value: 0 });
        // setFieldName('');
        // setIsMandatory(0);

         data[objIndex] = tableRowData2
        setData([...data]);
      //  setData((da)=>[...data, tableRowData2]);
       setSelectedAccessoriesType({ label: '', value: 0 });
       setSelectedAttributeType({ label: '', value: 0 });
       setSelectedAttributeName({ label: '', value: 0 });
       setFieldName('');
       setIsMandatory(0);
       setRowId(null);

       
      }

   

    } else {
      toast.error("Please Select all the required fields")
    }


  }



  const postSaveFn = () => {

      var masterData = {};
      masterData.id = 0;
      masterData.detailsData = [...data];    
      const master = { ...masterData, ...globalValue };
  
      debugger;
      instance
        .post("AccesoriesType/CreateUpdateStr_Lib_Attribute_Tag", JSON.stringify(master))
        .then((res) => {
    
          var delayInMilliseconds = 1000; //1 second
          if (res.data.res != 'Duplicate found') {
            toast.success("Sucessfully Saved");
            // backToList();
            setTimeout(function () {
  
              backToList();
               resetForm();
            }, delayInMilliseconds);
          } else {
            toast.error("Same Library already exists");
          }
  
  
  
          // setData([]);
          // resetForm();
          // }
        })
        .catch((error) => console.log(error));
  
  
    
  };



  const loadAccessories = () => {
    instance.post(`AccesoriesType/get_str_lib_accessories_type`).then((res) => {
      setAccessoriesTypeOption(res.data.res);
    });
  };

  const loadAttribute = (fabricTypeId,search) => {
    instance.post(`AccesoriesType/get_Str_Lib_Attribute`).then((res) => {
       setAttributeNameOption(res.data.res);
    });
  };


  const loadAttributeType = (fabricTypeId,search) => {
    instance.post(`AccesoriesType/get_Str_Lib_AttributeType`).then((res) => {
       setAttributeTypeOption(res.data.res);
    });
  };









  return (
    <>
      <ToastLoad />
      <div className="card">

        <div className="row">

          <div className="col-md-6">
            <div className="row form-group pt-2" >

              <label className="col-md-5  control-label required">Accessories Type :</label>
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
                   
                      
                        setSelectedAccessoriesType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAccessoriesType.value,
                        label: selectedAccessoriesType.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>

            </div>
            <div className="row form-group">

              <label className="col-md-5  control-label required"> FieldName</label>
             
              <div className="col-md-7">

              <input
                  type="text"
                  style={inputStyle}
                  name="fieldName"
                  placeholder="Attribute Name"
                  value={fieldName}
                  onChange={(e)=>{
                     setFieldName(e.target.value)
                  }}
                />
                
              </div>
              <div className="col-md-1">
           
                </div>
            </div>

            <div className="row form-group">

            <label className="col-md-5  control-label required"> Attribute Name</label>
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
                      options={attributeNameOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          // loadFabricSubType(selectedFabricType.value, val);
                         
                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedAttributeName({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAttributeName.value,
                        label: selectedAttributeName.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              
              </div>

            </div>

            <div className="row form-group">

            <label className="col-md-5  control-label required"> Field Type</label>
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
                      options={attributeTypeOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          // loadFabricSubType(selectedFabricType.value, val);
                         
                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedAttributeType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAttributeType.value,
                        label: selectedAttributeType.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />

             
              </div>

            </div>


            <div className="row form-group">

              <label className="col-md-5  control-label">Is Mandatory</label>
              <div className="col-md-2">
              <input
                  type="checkbox"
                  style={checkboxstyle}
                  name="isMandatory"
                  placeholder="Field Type"
                  // value={isMendatory}
                  checked={isMandatory === 1 ? "checked" : ""}
                  onChange={(e)=>{
                   if (e.target.checked == true) {
                    setIsMandatory(1);
                   } else {
                    setIsMandatory(0);
                   }
                  }}
                />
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
                  onClick={addToList}
                  style={{ fontSize: "10px", fontWeight: "bold", borderRadius: "5px" }}
                >
                  <i
                    className="fa fa-save"
                    style={{ marginRight: "5px" }}
                  ></i>
                  Add To List
                </button>
              </div>
            </div>



          </div>

        </div>

      </div>

      {data.length > 0 && (
          <div>

            <div className="col-md-12">
              <MaterialTable
                columns={Columns}
                data={data}
                icons={tableIcons}
                // title="Size List"
                options={{
                  filtering: false,
                  selection: false,
                  search: false,
                  paging: false,
                  title: false,
                  toolbar: false,
                  headerStyle: {
                    textAlign: 'center',
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "12px",
                  },
                  cellStyle: {
                    textAlign: 'center',
                  },
                  width: "600px",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                // editable={{
                //   onRowDelete: (deleteData) =>
                //     new Promise((resolve, reject) => {
                //       setTimeout(() => {
                //         handleRowDelete(deleteData, resolve, "sampleman");
                //         resolve();
                //       }, 700);
                //     }),
                // }}
              />

            </div>
            <div className="form-group col-md-12">
                <button
                  type="button"
                  className=" btn btn-primary pull-right"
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
        )}
          
    </>
  );
}
export default AttributeTagCreate;
