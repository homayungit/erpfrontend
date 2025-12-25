import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import { data } from "jquery";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MaterialIssueEdit() {
  const { id } = useParams();
  const { merchantreqid } = useParams();

  const [PatternId, setPatternId] = useState(null);

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );


  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);
  const [newData, setNewData] = useState([]);
  const theme = useTheme();
  // first part
  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });

  const [gmtSizeModalSetup, setGmtSizeModalSetup] = useState(false);
  const [rollData, setRollData] = useState([]);
  const [rollRcvData, setRollRcvData] = useState([]);
  const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  //**************************** Fabric Requisition
  const [fabricData, setFabricData] = useState([]);
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image


  useEffect(() => {

    loadRequisition();
    GetByID();

  }, []);



  const postSaveFn = () => {
    var postData = [];


    fabricData.forEach((element) => {
      if (
        element.tableData.checked == true &&
        parseFloat(element.issueqty) > 0 
      ) {
        postData.push(element);     
      }
    });
    // setNewData((newData) => [element, ...newData]);

    var  issuedate = new Date();
    if (    materialDate &&
      postData.length>0
    ) {
      var masterData = {};
      masterData.id = id;
      masterData.issueno = selectedRequisition.label;
      masterData.requisitionid = fabricData[0].RequisitionId;
      masterData.merchantreqid = fabricData[0].ReqMasterId;
      masterData.issuedate  =  materialDate;    
      masterData.detailsData = postData;

      const master = { ...masterData, ...globalValue };

   
      instance
        .post("MaterialsReceive/CreateUpdateMaterialIssue", JSON.stringify(master))
        .then((res) => {
          // backToList();
          // toast.success("Successfully Saved");
          var delayInMilliseconds = 1000; 
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            // resetForm();
          }, delayInMilliseconds);

        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
    }
  };



  const loadRequisition = () => {
    instance
      .post("MaterialsReceive/get_sample_requisition_list")
      .then((res) => setRequisitionData(res.data.res));
  };



  const GetByID = async () => {
    debugger;
    return instance
      .post(`MaterialsReceive/edit_materialissue_by_id/${
        encodeURIComponent(id)}/${
          encodeURIComponent(merchantreqid)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res); 
        setSelectedRequisition({label: result[0].requisitionno ,value: result[0].requisitionid});
        setSelectedGmtColor({label: result[0].colorname ,value: result[0].colorid});
         setMaterialDate(result[0].issueDate);
         
        setMerchantReqNo(result[0].merchantreqno);
        setFabricData(result[0].fabricDetails);
      });
  };

  // ********************Accessorise


  var Columns = [
    {
      title: "SL",
      field: "sl",
      filtering: false,
      // hidden:true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Item Group",
      field: "itemgroup",
    
    },
    {
      title: "GMT Color",
      field: "GarmentsColor",
    },
    {
      title: "Item",
      field: "FabricItem",
    },
    {
      title: "Itm. Color",
      field: "FabricColor",
     
    },
    {
      title: "Gmt. Qty",
      field: "Quantity",
      filtering:false,
    
    },
    {
      title: "Cons.",
      field: "reqconsumption",
      filtering:false,
     
    },

    {
      title: "Req. Qty",
      field: "reqqty",
      filtering:false,
     
    },
    {
      title: "Avl. Qty",
      field: "availableqty",
      filtering:false,
     
    },
    {
      title: "Prv. Issue",
      field: "preissueqty",
      filtering:false,  
      
    },
    {
      title: "Ttl. Roll",
      field: "totalroll",
      filtering:false,  
      
    },
    {
      title: "Issue Qty",
      field: "issueqty",
      filtering:false,
      headerStyle: {
        minWidth: 150,
        maxWidth: 150,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 150,
        maxWidth: 150,
      },
      render: (props, olddata) => {
        return (
          <div className="form-row">
         
            <input
            
              type="number"
              key={props.materialreqdetailsid}
              style={inputStyleTabColumn}
              defaultValue={
                props.issueqty == 0 ? "" : props.issueqty
              }
              onChange={(e) => {
                debugger
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  if (
                      parseInt(e.target.value) > parseInt(props.availableqty)               
                  ){
                    props.issueqty = 0;
                    e.target.value = 0;
                    setFabricData((fabricData) => [...fabricData]);
                    toast.error(
                      "Issue qty cannot be greater than available qty"
                    );
                  }else{     
                    value = e.target.value;
                    props.issueqty = parseInt(value);
                    setFabricData((fabricData) => [...fabricData]);
                  }                  
                }
              }}
            />
          </div>        
           
        );
      },
    },
    
   
    {
      title: "UOM",
      field: "ItemUom",
      filtering:false,
    
    },

  ];


  const backToList = () => {
    history.goBack();
    reset();
  };

  const resetForm = (e) => {
        
          setSelectedRequisition({value:0, label:""});
        
          setMaterialDate(null);
  }

  const pageReload = () => {
    window.location.reload(false);
  };

  /********************Image Upload***********************/


  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
    
         <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Issue No:</label>
                </div>
                <div className="col-md-8">
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    defaultValue={selectedRequisition.label}
                
                    ref={register}
                    
                  />

                  {/* <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={requisitionData}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                           
                            loadGarmentsColor(val.value),
                            setSelectedRequisition({
                              label: val.label,
                              value: val.value,
                            }),
                           
                          )
                        }
                        value={{
                          label: selectedRequisition.label,
                          value: selectedRequisition.value,
                        }}
                      />
                    )}
                  /> */}
                </div>
              </div>
            </div>


       <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">GMT Color:</label>
                </div>
                <div className="col-md-8">
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    defaultValue={selectedGmtColor.label}
                
                    ref={register}
                    
                  />
                  {/* <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={gmtColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            loadMerchantReqNo(selectedRequisition.value,val.value),
                           
                            setSelectedGmtColor({
                              label: val.label,
                              value: val.value,
                            }),
                           
                          )
                        }
                        value={{
                          label: selectedGmtColor.label,
                          value: selectedGmtColor.value,
                        }}
                      />
                    )}
                  /> */}


                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Issue Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                  readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    defaultValue={materialDate}
                    onChange={(e) => {
                      setMaterialDate(e.target.value);
                    }}
                    ref={register}
                    
                  />
                </div>
              </div>
            </div>
           
            

            <div className="form-group col-md-3 border border-danger">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Material Requisition No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={merchantReqNo}
                    defaultValue={merchantReqNo}
               
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

          </div>
         
          <div className="form-row pt-1">         
              <div className="form-group col-md-12">
                <div className="pull-right">
             
                  {/* <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button> */}
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>

          </div>

        </div>

        {fabricData.length > 0 && (
        <div className="form-row pt-2">
          <div
            className="form-group col-md-12"
            style={{ borderRight: "2px solid black" }}
          >
           
                <div className="form-group col-md-12">
                 
                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                           title="Material List"
                            columns={Columns}
                            data={fabricData}
                            style={{
                              boxShadow: "none",
                              whiteSpace: "pre",
                              overflowY: "auto",
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                            }}
                            options={{
                              filtering: false,
                              selection: true,
                              search: false,
                              toolbar: false,
                              paging: false,
                              headerStyle: {
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                color: "#fff",
                                height: 30,
                                fontSize: "12px",
                                textAlign: "left",
                                textTransform: "uppercase",

                                paddingTop: "9px",
                                paddingBottom: "9px",
                              },
                              cellStyle: {
                                position: "sticky",
                                color: "#000000",
                                height: 25,
                                fontSize: "12px",
                                textAlign: "left",
                                fontWeight: "boalder",
                              },
                              rowStyle: {
                                height: 25,
                                padding: 1,
                              },
                              width: "900px",
                              minBodyHeight: "600px",
                              maxBodyHeight: "600px",
                              overflowY: "inherit",
                              overflowX: "inherit",
                              actionsColumnIndex: -0,
                              addRowPosition: "first",
                            }}
                          />
                        </Grid>
                      </Grid>
                    </div>
                 
                </div>  
                <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                     onClick={postSaveFn}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                  Submit
                  </button>              
                 
                </div>
              </div>
            </div>
          </div>      
          </div>
        </div>
 )}

      </div>
    </>
  );
}
export default MaterialIssueEdit;
