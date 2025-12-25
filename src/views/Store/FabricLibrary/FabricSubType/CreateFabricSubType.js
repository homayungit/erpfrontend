import React, { useContext, useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { forEach } from "lodash";

function CreateFabricSubType() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    buyercode: Yup.string(),
    buyername: Yup.string().required("Buyer Name is required"),
    country: Yup.string(),
    remarks: Yup.string(),
  });

  function resetForm(e) {
    e.preventDefault();
    reset();
    setSelectedFabricType({label:'', value:0});
    setDesignOption([]);
    setSelectedDesign({label:'', value:0});
    setFabricSubtype("");
    setFabricSubtypeData([]);
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  var initialValue = {
    id: "",
    buyername: "",
    country: "",
    remarks: "",
  };

  const [editdata, seteditdata] = useState(initialValue);
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    console.log(editdata);
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const [designOption, setDesignOption] = useState([]);
  const [selectedDesign, setSelectedDesign] = useState({
    label: "",
    value: "",
  });

  const [FabricTypeOption, setFabricTypeOption] = useState([]);
  const [selectedFabricType, setSelectedFabricType] = useState({
    label: "",
    value: "",
  });
  const [fabricSubtypeData, setFabricSubtypeData] = useState([]);
  const [fabricSubtype, setFabricSubtype] = useState();
  const [repeatData, setRepeatData] = useState([]);
  const [repeatOrNew, setRepeatOrNew] = useState();

  useEffect(() => {
    loadMaterialType();
  }, []);

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      width: 5,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Fabric Type",
      field: "fabrictypename",
    },
    {
      title: "Wove Design",
      field: "design",
    },
    {
      title: "Fabric Subtype",
      field: "fabricSubtypeName",
    },

    {
      title: "Repeate Or New List",
      // field: "fabricSubtypeName",
      render: (row) => (
        <div className="col-md-12">
             
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
              columns={repeatOrNewcolumns}
              title="Fabric Subtype"
              icons={tableIcons}
              data={row.repeatornewlist}
              style={{
                boxShadow: "none",
                whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
              options={{
                toolbar: false,
                paging: false,
                search: false,
                header:false,
                padding: "dense",
                headerStyle: {
                 
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  fontSize: "11px",
                  textTransform: "uppercase",
                },
                rowStyle: {
             
                  transition: "all 300000ms ease 0s",
                  backgroundColor: "white",
                  color: "black",
                  opacity: "6.2 !important",
                },
             

                maxBodyHeight: 400,
                actionsColumnIndex: -1,
                addRowPosition: "last",
              }}
       
            />
          </Grid>
        </Grid>
   
    </div>
      ),
    
    },

  ];

  var repeatOrNewcolumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      // width: 5,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Repeat/New",
      field: "repeatornew",
    },
 
  ];

  const loadDesign = (fabricTypeId, search) => {
    instance.post(`fabriclibrary/get_lib_design/${
      encodeURIComponent(fabricTypeId)}/${
        encodeURIComponent(search)}`).then((res) => {
      setDesignOption(res.data.res);
    });
  };

  const loadMaterialType = async () => {
    const res = await instance.post(`fabriclibrary/get_lib_fabric_type`);
    setFabricTypeOption(res.data.res);
  };


  const handleRowAddRepeatOrNew = () => {
    if (repeatOrNew) {
      const objIndex = repeatData.findIndex((el => el.repeatornew == repeatOrNew  ));

      var tableRowData2 = {};
      tableRowData2.id = 0;
      tableRowData2.repeatornew = repeatOrNew?repeatOrNew:'';

      if(objIndex>=0){
        repeatData[objIndex] = tableRowData2
        setRepeatData([...repeatData]);
        setRepeatOrNew('');

      }else{
      
        setRepeatData((da)=>[...repeatData, tableRowData2]);
        setRepeatOrNew('');
       
      }

    } else {
      toast.error(`Please Enter value!!!`);
    }
  };


  const handleRowAdd = () => {
    if (fabricSubtype && selectedFabricType.value && selectedDesign.value && (selectedFabricType.value ==2 || repeatData.length>0)) {

        var tableRowData = {};
        var newData = [];
        var vExistRecCheck = 0;
  
        fabricSubtypeData.map((e) => {
          if (
            e.fabrictypeid == selectedFabricType.value && e.designid == selectedDesign.value &&
            e.fabricSubtypeName == fabricSubtype
          ) {
            vExistRecCheck = 1;
          }
  
          // if (e.BrandName == brandName) {
          //   vExistRecCheck = 1;
          // }
        });
  
        if (parseInt(vExistRecCheck) == 0) {
          tableRowData.id = 0;
          tableRowData.fabrictypeid = selectedFabricType.value;
          tableRowData.fabrictypename = selectedFabricType.label;
          tableRowData.designid = selectedDesign.value;
          tableRowData.design = selectedDesign.label;
          tableRowData.fabricSubtypeName = fabricSubtype;
          tableRowData.repeatornewlist = repeatData?repeatData:[];
          tableRowData.active = 1;
          tableRowData.ssogno = 1;
          tableRowData.userid = globalValue.userid;
          tableRowData.adloginid = globalValue.adloginid;
  
          newData.push(tableRowData);
          setFabricSubtypeData([...fabricSubtypeData, ...newData]);
  
          setSelectedFabricType({ label: "", value: "" });
          setSelectedDesign({ label: "", value: "" });
          setDesignOption([]);
          setFabricSubtype("");
          setRepeatData([]);
        } else {
          toast.error(`Data already added`);
        }
     
     
    
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };





  const handleRowDelete = (deletedData, resolve) => {
    const deleteData = [...fabricSubtypeData];
    var index = deletedData.tableData.id;

    deleteData.splice(index, 1);
    setFabricSubtypeData([...deleteData]);

    toast.success("Deleted");
    resolve();
  };

  const handleRowDeleteDetails = (deletedData, resolve) => {
    const deleteData = [...repeatData];
    var index = deletedData.tableData.id;

    deleteData.splice(index, 1);
    setRepeatData([...deleteData]);

    toast.success("Deleted");
    resolve();
  };


  const postAllData = () => {
    debugger;
    // var DetailArray = [];

    // fabricSubtypeData?.forEach((e) => {
    //   DetailArray.push({
    //     id: e.Id,
    //     brandcode: e.BrandCode,
    //     brandname: e.BrandName,
    //     brandaddress: e.BrandAddress,
    //     branddelid: 0,
    //     branddelstatus: "",
    //     active: 1,
    //     ssogno: 0,
    //     userid: globalValue.userid,
    //     adloginid: globalValue.adloginid,
    //   });
    // });

    // data.detaildata = DetailArray;

    // var fdata = { ...data, ...globalValue };
    // console.log(fdata);
    var masterData = {};
    if (fabricSubtypeData.length > 0) {

      fabricSubtypeData.forEach((e)=>{
        masterData.id =  0;
        masterData.fabrictypeid = e.fabrictypeid;
        masterData.designid = e.designid;
        masterData.fabricSubtypeName = e.fabricSubtypeName;
        masterData.detailsData = e.repeatornewlist;
        masterData.userid = globalValue.userid;
        masterData.adloginid = globalValue.adloginid;
        const master = { ...masterData, ...globalValue };

          instance
        .post(
          "fabriclibrary/AddUpdateFabricSubtype",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;

          // const result = res.data.res;
          // result == "Created"
          //   ? toast.success("Saved")
          //   : result == "Updated"
          //   ? toast.success("Updated")
          //   : result == "Deleted"
          //   ? toast.success("Deleted")
          //   : result == "Duplicate Found"
          //   ? toast.error("Duplicate Found")
          //   : toast.success("Error");

          reset();
          setFabricSubtypeData([]);
          setRepeatData([]);
        })
        .catch((error) => console.log(error));
   



      })

      var delayInMilliseconds = 1000; //1 second
      toast.success("Successfully Saved");
      setTimeout(function () {
        // backToList();
        // resetForm();
      }, delayInMilliseconds);

      // await instance
      //   .post(
      //     "fabriclibrary/AddUpdateFabricSubtype",
      //     JSON.stringify(fabricSubtypeData)
      //   )
      //   .then((res) => {
      //     debugger;

      //     const result = res.data.res;
      //     result == "Created"
      //       ? toast.success("Saved")
      //       : result == "Updated"
      //       ? toast.success("Updated")
      //       : result == "Deleted"
      //       ? toast.success("Deleted")
      //       : result == "Duplicate Found"
      //       ? toast.error("Duplicate Found")
      //       : toast.success("Error");

      //     reset();
      //     setFabricSubtypeData([]);
      //   })
      //   .catch((error) => console.log(error));
   
   
      }


  };

  return (
    <div>
      <ToastLoad />
      <div className="row">
      
      <div className="col-md-1"> </div> 
       
        <div
          className="col-md-5"
          style={{
            backgroundColor: "#A3DFC9",
            padding: "10px",
            paddingTop: "20px",
            borderRadius: "5px",
          }}
        >
          <div className="row form-group">
            <label className="col-md-3  control-label required">
              Fabric Type:
            </label>
            <div className="col-lg-8">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={FabricTypeOption}
                    onChange={(e) => {
                      onChange(e.label);
                      loadDesign(e.value, '0');
                      setSelectedDesign({ label: '', value: 0, });
                      setSelectedFabricType({
                        label: e.label,
                        value: e.value,
                      });
                    }}
                    value={{
                      value: selectedFabricType.value,
                      label: selectedFabricType.label,
                    }}
                  />
                )}
                name="buyer"
                control={control}
              />
            </div>
          </div>

          <div className="row form-group">
            <label className="col-md-3  control-label required">
            Wove Design:
            </label>
            <div className="col-lg-8">
           <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={designOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadDesign(selectedFabricType.value, val);

                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedDesign({
                          label: e.label,
                          value: e.value,

                        });
                      }}
                      value={{
                        value: selectedDesign.value,
                        label: selectedDesign.label,
                      }}

                    />

                  )}
                  name="buyer"
                  control={control}
                />
            </div>
          </div>

          <div className="row form-group">
            <label className="col-md-3  control-label required">
              Fabric Name:
            </label>
            <div className="col-md-8 ">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="remarks"
                placeholder="Enter Fabric Subtype Name"
                value={fabricSubtype}
                onChange={(e) => {
                  setFabricSubtype(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>

        
        


        </div>
        <div
        className="col-md-5"
        style={{
          backgroundColor: "#A3DFC9",
          padding: "10px",
          paddingTop: "20px",
          borderRadius: "5px",
        }}
        >

<div className="row form-group">
            <label className={selectedFabricType.value != 2?"col-md-3  control-label required":"col-md-3  control-label"}>
              Repeat/New:
            </label>
            <div className="col-md-7 ">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="repeatOrNew"
                placeholder="Enter Details"
                value={repeatOrNew}
                onChange={(e) => {
                  setRepeatOrNew(e.target.value);
                }}
                ref={register}
              />
            </div>
            <div className="col-md-2">
              <ul className="list-inline m-0 pull-left">
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "5px", paddingTop: "5px", }}
                    onClick={handleRowAddRepeatOrNew}
                     className="btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Add"
                   
                  >
                    <i className="fa fa-plus-circle"></i> Add
                  </button>
                </li>
             
              
              </ul>
            </div>
          </div>


          {repeatData.length > 0 && (
        <div className="row form-group pt-10">
            <div className="col-md-12">
             
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={repeatOrNewcolumns}
                      title="Fabric Subtype"
                      icons={tableIcons}
                      data={repeatData}
                      style={{
                        boxShadow: "none",
                        whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                      options={{
                        toolbar: false,
                        paging: false,
                        search: false,
                        headerStyle: {
                         
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          fontSize: "11px",
                          textTransform: "uppercase",
                        },
                        rowStyle: {
                          transition: "all 300000ms ease 0s",
                          backgroundColor: "white",
                          color: "black",
                          opacity: "6.2 !important",
                        },
                     

                        maxBodyHeight: 400,
                        actionsColumnIndex: -1,
                        addRowPosition: "last",
                      }}
                      editable={{
                       
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDeleteDetails(deleteData, resolve);
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
           
            </div>
           
          </div>
   )}

  </div>



        <div className="col-md-1"> </div> 
    
<div className="col-lg-11">
  <ul className="list-inline m-0 pull-right">
  
<li className="list-inline-item">
<button
        className="btn btn-primary"
        data-toggle="tooltip"
        data-placement="top"
        //   title="Save"
        style={{ borderRadius: "5px" }}
        onClick={handleRowAdd}
      >
        <i className="fa fa-plus-circle"></i> Add to list
      </button>
    </li>

    <li className="list-inline-item">
      <button
        style={{ borderRadius: "5px" }}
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
        style={{ borderRadius: "5px", marginRight:"-10px" }}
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
    
      {fabricSubtypeData.length > 0 && (
        <div className="row form-group pt-2">
            <div className="col-md-12">
             
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns}
                      title="Fabric Subtype"
                      icons={tableIcons}
                      data={fabricSubtypeData}
                      style={{
                        boxShadow: "none",
                        whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                      options={{
                        toolbar: false,
                        paging: false,
                        search: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          fontSize: "11px",
                          textTransform: "uppercase",
                        },
                        rowStyle: {
                          transition: "all 300000ms ease 0s",
                          backgroundColor: "white",
                          color: "black",
                          opacity: "6.2 !important",
                        },
                     

                        maxBodyHeight: 400,
                        actionsColumnIndex: -1,
                        addRowPosition: "last",
                      }}
                      editable={{
                       
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(deleteData, resolve);
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
           
            </div>
            <div className="col-lg-12">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "5px" }}
                    // type="submit"
                    onClick={postAllData}
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
                    disabled={fabricSubtypeData.length > 0 ? false : true}
                  >
                    <i className="fa fa-floppy-o"></i> Save
                  </button>
                </li>
             
              
              </ul>
            </div>
          </div>
   )}

    
    </div>



  );
}

export default CreateFabricSubType;
