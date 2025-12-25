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

require("./styles.css");


function CompositionCreate() {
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
  const [materialShortName, setMaterialShortName] = useState('');
  const [usedPercentage, setUsedPercentage] = useState(null);
  const [additionalNote, setAdditionalNote] = useState('');
  const [additionalPercentage, setAdditionalPercentage] = useState(null);
  const [composition, setComposition] = useState('');
  const [totalPercentage, setTotalPercentage] = useState(0);
  // let totalPercentage = 0;
  const [compositionDetailId, setCompositionDetailId] = useState(0);
  const [materialTypeOption, setMaterialTypeOption] = useState([]);
  const [selectedMaterialType, setSelectedMaterialType] = useState({
    label: "",
    value: "",
  });


  const [materialOption, setMaterialOption] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState({
    label: "",
    value: "",
  });


  const [materialCategoryOption, setMaterialCategoryOption] = useState([]);
  const [selectedMaterialCategory, setSelectedMaterialCategory] = useState({
    label: "",
    value: "",
  });



  const resetForm = (e) => {
    setSelectedMaterialType({ label: '', value: 0 });
    setSelectedMaterial({ label: '', value: 0 });
    setMaterialOption([]);
    setSelectedMaterialCategory({ label: '', value: 0 });
    setMaterialShortName('');
    setUsedPercentage('');
    setAdditionalNote('');

  };


  useEffect(() => {
    loadMaterialType();
    loadCategory();

  }, []);


  const addToList = () => {
   
    debugger
    if ((parseFloat(totalPercentage) + parseFloat(usedPercentage))   <= 100) {

      const objIndex = data.findIndex((el => el.materialtypeid == selectedMaterialType.value && el.materialid == selectedMaterial.value  && el.materialcategoryid == selectedMaterialCategory.value));
      console.log(objIndex);

      var tableRowData2 = {};
      tableRowData2.id = compositionDetailId;
      tableRowData2.materialtypeid = selectedMaterialType.value;
      tableRowData2.materialtype = selectedMaterialType.label;
      tableRowData2.materialid = selectedMaterial.value;
      tableRowData2.material = selectedMaterial.label;
      tableRowData2.materialshortname = materialShortName;
      tableRowData2.usedpercengate = usedPercentage;
      tableRowData2.materialcategoryid = selectedMaterialCategory.value;
      tableRowData2.materialcategory = selectedMaterialCategory.label;
      tableRowData2.categoryshortname = selectedMaterialCategory.shortName;
      tableRowData2.additionalnote = additionalNote;
      tableRowData2.additionalpercentage = 0;
      tableRowData2.active = 1;
      tableRowData2.remarks = '';

      if(objIndex>=0){
        data[objIndex] = tableRowData2
        setData([...data]);
        setSelectedMaterial({ label: '', value: 0 });
        setSelectedMaterialCategory({ label: '', value: 0 });
        setSelectedMaterialType({ label: '', value: 0 });
        setAdditionalNote('');
        setUsedPercentage('');
        setMaterialShortName('');

        var ttlpercentage = 0 ;
        var comp = ''
         data.forEach((e)=>{
          ttlpercentage = (parseFloat(ttlpercentage) + parseFloat(e.usedpercengate));
          comp = comp.concat(e.usedpercengate, '% ', e.materialshortname, ' ', e.categoryshortname, ' ');
         })
         setTotalPercentage(ttlpercentage + parseFloat(additionalPercentage?additionalPercentage:0));
         setComposition(comp);
   
      
  

      }else{
        var gdata = [...data, tableRowData2]
        setData((da)=>[...data, tableRowData2]);
        setSelectedMaterial({ label: '', value: 0 });
        setSelectedMaterialCategory({ label: '', value: 0 });
        setSelectedMaterialType({ label: '', value: 0 });
        setAdditionalNote('');
        setUsedPercentage('');
        setMaterialShortName('');

     

        var ttlpercentage2 = 0 ;
        var comp2 = ''
        gdata.forEach((e)=>{
          ttlpercentage2 = (parseFloat(ttlpercentage2) + parseFloat(e.usedpercengate));
          comp2 = comp2.concat(e.usedpercengate, '% ', e.materialshortname, ' ', e.categoryshortname, ' ');
         })
         setTotalPercentage(ttlpercentage2 + parseFloat(additionalPercentage?additionalPercentage:0));
         setComposition(comp2);
      }

   

    } else {
      toast.error("You already used 100%")
    }


  }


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
          
              var ttlpercentage3 = 0 ;
              var comp3 = ''
              dataDelete.forEach((e)=>{
                ttlpercentage3 = (parseFloat(ttlpercentage3) + parseFloat(e.usedpercengate));
                comp3 = comp3.concat(e.usedpercengate, '% ', e.materialshortname, ' ', e.categoryshortname, ' ');
               })
               setTotalPercentage(ttlpercentage3 + parseFloat(additionalPercentage?additionalPercentage:0));
               setComposition(comp3);
  
        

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
    // const editData = [...data];
    // const index = deletedData.tableData.id;
    setCompositionDetailId(rowdata.id);
    setSelectedMaterialType({label:rowdata.materialtype , value:rowdata.materialtypeid});
    setSelectedMaterial({label:rowdata.material , value:rowdata.materialid});
    setSelectedMaterialCategory({label:rowdata.materialcategory , value:rowdata.materialcategoryid, shortName:rowdata.categoryshortname});
    setMaterialShortName(rowdata.materialshortname);
    setUsedPercentage(rowdata.usedpercengate);
    setTotalPercentage( parseFloat(totalPercentage) - parseFloat(rowdata.usedpercengate)) 
    loadMaterial(rowdata.materialtypeid);
    
    var comp = (rowdata.usedpercengate+ '% '+ rowdata.materialshortname+ ' '+ rowdata.categoryshortname+ ' ');
    console.log(composition)
    var res =   composition.replace(comp, "");
     setComposition(res);

}


  var Columns = [
    // {
    //   title: "SL NO",
    //   render: (rowData) =>
    //   rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    //   width: '20px',
    // },
    {
      title: "Material Type",
      field: "materialtype",
      width: 150,

    },
    {
      title: "Material Name",
      field: "material",
      width: 150,
    },
    {
      title: "Material Short Name",
      field: "materialshortname",
      width: 150,
    },
    {
      title: "Used Percentage",
      field: "usedpercengate",
      width: 150,
    },
    {
      title: "Material Category",
      field: "materialcategory",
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




  const postSaveFn = () => {


    var masterData = {};
    masterData.id = 0;
    masterData.composition = composition ? composition : '';
    masterData.additionalnote = additionalNote ? additionalNote : '';
    masterData.additionalpercentage = additionalPercentage ? additionalPercentage : 0;
    masterData.active = 1;
    masterData.detailsData = [...data];


    const master = { ...masterData, ...globalValue };

    debugger;
    instance
      .post("fabriclibrary/CreateUpdateComposition", JSON.stringify(master))
      .then((res) => {
        var delayInMilliseconds = 1000; //1 second

        if (res.data.res != 'Duplicate found') {
          toast.success("Successfully Saved");
          setTimeout(function () {

            backToList();
            // resetForm();
          }, delayInMilliseconds);
        } else {
          toast.error("Same Composition already exists");
        }



        // setData([]);
        // resetForm();
        // }
      })
      .catch((error) => console.log(error));



  };



  const loadMaterialType = () => {
    instance.post(`fabriclibrary/get_materialType`).then((res) => {
      setMaterialTypeOption(res.data.res);
    });
  };

  const loadMaterial = (buyerid) => {
    debugger

    instance.post(`fabriclibrary/get_materialSubType/${
      encodeURIComponent(buyerid)}`).then((res) => {
      setMaterialOption(res.data.res);


    });
  };

  const loadCategory = (buyerid, season) => {


    instance
      .post(`fabriclibrary/get_materialCategory`)
      .then((res) => {
        setMaterialCategoryOption(res.data.res);
      });
  };





  return (
    <>
      <ToastLoad />
      <div className="card">

        <div className="row">

          <div className="col-md-6">
            <div className="row form-group" style={{ paddingTop: "5px" }}>

              <label className="col-md-5  control-label required">Material Type :</label>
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
                      options={materialTypeOption}
                      onChange={(e) => {
                        onChange(e.label);
                        loadMaterial(e.value);
                        setSelectedMaterial({ label: '', value: 0 });
                        setMaterialShortName('');

                        setSelectedMaterialType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedMaterialType.value,
                        label: selectedMaterialType.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>

            </div>
            <div className="row form-group">

              <label className="col-md-5  control-label required">Material Name :</label>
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
                      options={materialOption}
                      onChange={(e) => {
                        onChange(e.label);
                        setMaterialShortName(e.valueString);
                        setSelectedMaterial({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedMaterial.value,
                        label: selectedMaterial.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>

            </div>

            <div className="row form-group">

              <label className="col-md-5  control-label required">Short Name :</label>
              <div className="col-md-7">
                <input
                  type="text"
                  style={inputStyle}
                  name="materialName"
                  placeholder="Short Name"
                  value={materialShortName}
                />
              </div>

            </div>

            <div className="row form-group">

              <label className="col-md-5  control-label required">Used Percentage :</label>
              <div className="col-md-7">
                <input
                  type="number"
                  style={inputStyle}
                  name="stylename"
                  placeholder="Used Percentage  No"
                  value={usedPercentage}
                  onChange={(e) => {
                    setUsedPercentage(e.target.value);
                  }}

                />
              </div>

            </div>


            <div className="row form-group">

              <label className="col-md-5  control-label required">Material Category :</label>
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
                      options={materialCategoryOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedMaterialCategory({
                          label: e.label,
                          value: e.value,
                          shortName: e.valueString,
                        });
                      }}
                      value={{
                        value: selectedMaterialCategory.value,
                        label: selectedMaterialCategory.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
              </div>

            </div>


            {/* <div className="row form-group">

              <label className="col-md-5  control-label required">Additional Note :</label>
              <div className="col-md-7">
                <input
                  type="text"
                  style={inputStyle}
                  name="additionalNote"
                  placeholder="Additional Note"
                  value={additionalNote}
                  onChange={(e) => {
                    setAdditionalNote(e.target.value);
                  }}
                />
              </div>

            </div> */}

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
                  className=" btn btn-primary pull-right"
                  onClick={addToList}
                  style={{ fontSize: "10px", fontWeight: "bold", borderRadius: "5px" }}
                >
                  <i
                    className="fa fa-plus"
                    style={{ marginRight: "5px" }}
                  ></i>
                  Add to List
                </button>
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
            <div className="form-row pt-2">
            <div className="form-group col-md-4" >
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label" style={{ paddingLeft: "5px", paddingTop: "5px", fontSize: "16px", fontWeight: "bold" }}>
                    Additional Notes :
                  </label>
                </div>
                <div className="col-md-8" style={{ width: "100%", height: "100%", paddingTop: "2px" }}>
                 
                <input
                  type="text"
                  style={inputStyle}
                  name="additionalnote"
                  placeholder="additional notes"
                  value={additionalNote}
                  onChange={(e) => {
                    setAdditionalNote(e.target.value);
                  }}

             />
               
                </div>

              </div>
            </div>
            <div className="form-group col-md-4" >
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label" style={{ paddingLeft: "5px", paddingTop: "5px", fontSize: "16px", fontWeight: "bold" }}>
                    Additional Percentage :
                  </label>
                </div>
                <div className="col-md-6" style={{ width: "100%", height: "100%", paddingTop: "2px" }}>
                 
                <input
                  type="number"
                  style={inputStyle}
                  name="additionalpercentage"
                  placeholder="Additional Percentage"
                  value={additionalPercentage}
                  onChange={(e) => {
                    debugger
                    setTotalPercentage((parseFloat(totalPercentage) +  parseFloat(e.target.value?e.target.value:0)) - parseFloat(additionalPercentage?additionalPercentage:0));
                    setAdditionalPercentage(parseFloat(e.target.value?e.target.value:0));
                   
                  }}

             />
               
                </div>

              </div>
            </div>
            <div className="col-md-4">
              <label className="control-label" style={{ paddingLeft: "55%", paddingTop: "5px", fontSize: "16px", fontWeight: "bold" }}>
                Total Percentage  : {totalPercentage}%
              </label>
            </div>

            </div>
          </div>
        )}
        {data.length > 0 && (
          <div className="form-row pt-2">

            <div className="form-group col-md-8" >
              <div className="row">
                <div className="col-md-2 text-right">
                  <label className="control-label" style={{ paddingLeft: "5px", paddingTop: "5px", fontSize: "16px", fontWeight: "bold" }}>
                    Composition :
                  </label>
                </div>
                <div className="col-md-8" style={{ width: "100%", height: "100%", paddingTop: "2px" }}>
                  <label className="control-label" style={{ paddingTop: "5px", fontSize: "14px", fontWeight: "bold", color: "#b34c28cf" }} >
                    {composition}
                  </label>
                </div>

              </div>
            </div>

            {totalPercentage == 100 && (
              <div className="form-group col-md-4">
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
            )}


          </div>
        )}

      </div>
    </>
  );
}
export default CompositionCreate;
