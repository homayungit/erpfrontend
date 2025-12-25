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
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";


function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleGrnIssueEdit() {
  const { Id ,Status} = useParams();
 // const { Status } = useParams();
  

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
    expandButton: {
      minWidth: "auto",
      padding: "2px",
      marginLeft: "5px",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: "14px",
      textDecoration: 'none',
      '&:hover': {
        textDecoration: 'none',
      },
    },
    descriptionCell: {
      whiteSpace: "normal",
      wordWrap: "break-word",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between", // Align text left & button to the right
      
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

  const theme = useTheme();
  // first part
  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [selectedR3Code, setSelectedR3Code] = useState({
    label: "",
    value: 0,
  });

  // const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  const [materialStatusData, setMaterialStatusData] = useState([{label: "Actual",value: 1},{label: "Available",value: 2},{label: "Other Buyer",value: 3},{label: "New",value: 4}]);
 
  const [selectedMaterialStatus, setSelectedMaterialStatus] = useState({
    label: "",
    value: 0,
  });

  //**************************** Fabric Requisition
  const [fabricData, setFabricData] = useState([]);
  const [data, setData] = useState([]);
  // const [filters, setFilters] = useState([]);
  const [filters, setFilters] = useState({});
  const [uniqueData, setUniqueData] = useState([]);
  const [gridDetailData, setGridDetailData] = useState([]);
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image


  useEffect(() => {

    // loadRequisition();
    GetByID();

  }, []);




  const postSaveFn = () => {
debugger
    var fdata = [];
var notToSave = 0 
   

    if(data.length > 0 ){
      data.forEach((e)=>{
         
            fdata.push({
              id:0,
              itemid: e.itemgroupid,
              itemcategoryid:e.categoryid,
              itemtypeid: 0,
              placement_partid: e.placementid,
              fabitem_color_pantoncode: e.itemcolorcode,
              fabgridvalue_colorname: e.itemcolor,
              dsmcode: e.dsmcode,
              fabric_model_pdm_sundrisecode: e.itempdmcode,
              component_description: e.itemdescription,
              consumption: e.consumption,
              uomid: e.uomid,
              sizelist: '',
              sizeidlist: '',
              active:1,
              hobomid: e.hobomid,
              factrequirementdetailsid: e.factrequirementdetailsid,
            });
         
         
      })
    }

   
     if (data.length > 0)  {
      var masterData = {};
      masterData.id = 0;
      masterData.horequisitionid = data[0].requisitionid;
      masterData.factoryrequisitionid = data[0].factoryrequisitionid;
      masterData.requisitionno = data[0].requisitionno;
      masterData.buyerid = data[0].buyerid;
      masterData.seasonid = data[0].seasonid;
      masterData.brandid  = data[0].seasonid;
      masterData.yearid = data[0].yearid;
      masterData.styleid  =  data[0].styleid;
      masterData.r3_model_color_code  =  data[0].r3code? data[0].r3code:'N/A';
      masterData.gmtcolorid  =  data[0].colorid;
      masterData.collectiontype  =  'Ho Data';
      masterData.remarks  = '';
      masterData.active  =  1;
     
      masterData.detailsData = fdata;

      const master = { ...masterData, ...globalValue };

   
      instance
        .post("materialcollection/Str_SampleBom_to_Collection", JSON.stringify(master))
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
      toast.error("Please select a data to update");
    }
  };


  const GetByID = async () => {
    debugger;
    return instance
      .post(`hoRequisition/get_ho_sample_bom_details/${encodeURIComponent(Id)}`)
        
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res); 
        if(result){

           var detailsData = result;
          const unique = detailsData.filter((elem, index) => detailsData.findIndex(obj => obj.itemgroup == elem.itemgroup) == index);
          var sortData = unique.sort((a, b) => a.itemgroupid - b.itemgroupid);
          
          setUniqueData([...sortData]);
          setGridDetailData(detailsData);

          setData(result);
          setSelectedRequisition({label: result[0].requisitionno ,value: result[0].requisitionid});
          setSelectedR3Code({label: result[0].model ,value: result[0].requisitionid});
          setSelectedGmtColor({label: result[0].colorname ,value: result[0].colorid});
          setMaterialDate(result[0].reqdate);
          setMerchantReqNo(result[0].merchantreqno);
        //  setFabricData(result[0].fabricDetails);


        }else{
          toast.error("No Data Found")
        }
        
      });
  };

  // ********************Accessorise
  const filterInputStyle = {
    width: "100%",
    height: "30px",
    //width: '70px',
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "14px",
    padding: "5px",
    boxSizing: "border-box",
    outline: "none",
  };

  

  const filteredData = data.filter((row) => {
    const groupFilters = filters[row.itemgroupid] || {}; // Get filters for this group
    return Object.keys(groupFilters).every((key) => {
      const rowValue = row[key] ? String(row[key]).toLowerCase() : "";
      const filterValue = groupFilters[key] ? groupFilters[key].toLowerCase() : "";
      return rowValue.includes(filterValue);
    });
  });

  
  
  const handleFilterChange = (field, value, groupid) => {
    debugger
    setFilters((prev) => ({
      ...prev,
      [groupid]: {
        ...prev[groupid], // Keep other filters for this group
        [field]: value, // Update the specific field
      },
    }));
  
    setTimeout(() => {
      const inputField = document.getElementById(`${field}-${groupid}`); // Unique ID
      if (inputField) {
        inputField.focus();
      }
    }, 0);
  };
  

  // var columns = [
    const getColumns = (itemgroupid) => [
    {
      title: "SL",
      field: "sl",
      width: 60,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
      cellStyle: {
        position: "sticky",
        left: 0,
        height: 10,
        background: "#fff",
        zIndex: 999,
       
        padding:"0px",
         color: "#000000",
        height: 10,
        textAlign: "center",
        fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 0,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1001,
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
        padding:"0px",
      },
      filterCellStyle: {
        position: "sticky",
        left: 0,
        background: "#f5f5f5",
        zIndex: 1001,
      
      },
    },
   
    {
      title: "Item Category",
      field: "categoryname",
      width: 150,
      cellStyle: {
        position: "sticky",
        left: 60,
        background: "#fff",
        zIndex: 998,

        padding:"0px",
        color: "#000000",
       height: 10,
       textAlign: "center",
       fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 60,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding:"0px",  
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },
   
      filterCellStyle: {
        position: "sticky",
        left: 60,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },
      filterComponent: () => {
        const fieldId = `categoryname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.categoryname || ""} 
            onChange={(e) => handleFilterChange("categoryname", e.target.value, itemgroupid)}
            style={filterInputStyle}
          />
        );
      },
    },
    
    {
      title: "Item",
      field: "itemname",
      width: 150,
      cellStyle: {
        position: "sticky",
        left: 210,
        background: "#fff",
        zIndex: 998,
        padding:"0px",
        color: "#000000",
       height: 10,
       textAlign: "center",
       fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 210,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding:"0px",  
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },
   
      filterCellStyle: {
        position: "sticky",
        left: 210,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

      filterComponent: () => {
        const fieldId = `itemname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemname || ""} 
          onChange={(e) => handleFilterChange("itemname", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Item Description",
      field: "itemdescription",
      width: 280,
     
      cellStyle: {
        position: "sticky",
        left: 360,
        background: "#fff",
        zIndex: 998,

        padding:"0px",
        color: "#000000",
       height: 10,
       textAlign: "center",
       fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 360,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1000,
        padding:"0px",  
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
      },
   
      filterCellStyle: {
        position: "sticky",
        left: 360,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

      render: (rowData) => <ExpandableText text={rowData.itemdescription} />,
      filterComponent: () => {
        const fieldId = `itemdescription-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemdescription || ""} 
          onChange={(e) => handleFilterChange("itemdescription", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    
    {
      title: "Placement",
      field: "placement",
      width: 280,
     
      render: (rowData) => <ExpandableText text={rowData.placement} />,
      filterComponent: () => {
        const fieldId = `placement-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.placement || ""} 
          onChange={(e) => handleFilterChange("placement", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "Type of Mat.",
      field: "typeofmaterial",
      width: 150,
      filterComponent: () => {
        const fieldId = `typeofmaterial-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.typeofmaterial || ""} 
          onChange={(e) => handleFilterChange("typeofmaterial", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "pdm/Item Code",
      field: "itempdmcode",
      width: 150,
      filterComponent: () => {
        const fieldId = `itempdmcode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itempdmcode || ""} 
          onChange={(e) => handleFilterChange("itempdmcode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    // {
    //   title: "R3 Code",
    //   field: "r3code",
    //   width: 280,
    //   render: (rowData) => <ExpandableText text={rowData.r3code} />,
    //   filterComponent: () => {
    //     const fieldId = `r3code-${itemgroupid}`; 
    //     const groupFilter = filters[itemgroupid] || {}; 
    //     return (
    //     <input
    //       type="text"
    //       id={fieldId}
    //       value={groupFilter.r3code || ""} 
    //       onChange={(e) => handleFilterChange("r3code", e.target.value,itemgroupid)}
    //       style={filterInputStyle}
    //     />
    //   );
    // },
    // }, 
    {
      title: "R3 Code",
      field: "r3code",
      width: 280,
      render: (rowData) => <ExpandableText text={rowData.r3code} />,
      filterComponent: () => {
        const fieldId = `r3code-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.r3code || ""} 
          onChange={(e) => handleFilterChange("r3code", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "DSM",
      field: "dsmcode",
      width: 150,
      filterComponent: () => {
        const fieldId = `dsm-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.dsm || ""} 
          onChange={(e) => handleFilterChange("dsm", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    }, 
    {
      title: "GMT Color",
      field: "gmtcolor",
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.gmtcolor} />,
      filterComponent: () => {
        const fieldId = `gmtcolor-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.gmtcolor || ""} 
          onChange={(e) => handleFilterChange("gmtcolor", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },

    },


 
    {
      title: "Item Color",
      field: "itemcolor",
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.itemcolor} />,
      
      filterComponent: () => {
        const fieldId = `itemcolor-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemcolor || ""} 
          onChange={(e) => handleFilterChange("itemcolor", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "Item Color Code",
      field: "itemcolorcode",
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.itemcolorcode} />,
      filterComponent: () => {
        const fieldId = `itemcolorcode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemcolorcode || ""} 
          onChange={(e) => handleFilterChange("itemcolorcode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
   
    {
      title: "GMT Size",
      field: "gmtsize",
      width: 100,
 
      filterComponent: () => {
        const fieldId = `gmtsize-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.gmtsize || ""} 
          onChange={(e) => handleFilterChange("gmtsize", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Item Size",
      field: "itemsizewithunit",
      width: 100,
      filterComponent: () => {
        const fieldId = `itemsizewithunit-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemsizewithunit || ""} 
          onChange={(e) => handleFilterChange("itemsizewithunit", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Uom",
      field: "uom",
      filtering: false,
      width: 100,
    },
    {
      title: "Consumption",
      field: "consumption",
      filtering: false,
      width: 100,
    }, 
    {
      title: "Wastage %",
      field: "wastagepercentage",
      filtering: false,
      width: 100,
    }, 

    {
      title: "Quantity",
      field: "totalqty",
      filtering: false,
      width: 100,
    },  

    {
      title: "Check Marking Info.",
      field: "checkmarkinginfo",
      filtering: false,
      width: 150,
    },  
    {
      title: "Source Of Material",
      field: "sourceofmaterial",
      filtering: false,
      width: 150,
    }, 
    {
      title: "AWB No.",
      field: "awbno",
      filtering: false,
      width: 100,
    },  
    {
      title: "Store Concern Person",
      field: "storeperson",
      filtering: false,
      width: 150,
    },  

    // {
    //   title: "Actual Description",
    //   field: "actualdescription",
    //   width: 150,
    
    //   filterComponent: () => {
    //     const fieldId = `actualdescription-${itemgroupid}`; 
    //     const groupFilter = filters[itemgroupid] || {}; 
    //     return (
    //     <input
    //       type="text"
    //       id={fieldId}
    //       value={groupFilter.actualdescription || ""} 
    //       onChange={(e) => handleFilterChange("actualdescription", e.target.value,itemgroupid)}
    //       style={filterInputStyle}
    //     />
    //   );
    // },
    // },
    
   
    {
      title: "Status",
      field: "factorymaterialid",
      width: 100,
      filtering: false,
      render: (row) => (
        <div
          style={{
             backgroundColor: row.factrequirementdetailsid =='0'?'':'Red',
            color: "white",
            padding: "3px",
            borderRadius: "5px",
          }}
        >
          {row.factrequirementdetailsid =='0'?'':'Transfer From Bulk'}
        </div>
      ),
      // filterComponent: () => (
      //   <input
      //     type="text"
      //     id="factorymaterialid"
      //     value={filters.factorymaterialid}
      //     onChange={(e) => handleFilterChange("factorymaterialid", e.target.value)}
      //     style={filterInputStyle}
      //   />
      // ),
    },
  ];

  // const ExpandableText = ({ text }) => {
  //   const [expanded, setExpanded] = useState(false);
  //   const previewText = text.length > 30 ? text.substring(0, 30) + "..." : text;
  
  //   return (
  //     <div>
  //       <span>{expanded ? text : previewText}</span>{" "}
  //       {text.length > 30 && (
  //         <button
  //           onClick={() => setExpanded(!expanded)}
  //           style={{
  //             color: "blue",
  //             background: "none",
  //             border: "none",
  //             cursor: "pointer",
  //             textDecoration: "underline",
  //             padding: 0,
  //           }}
  //         >
  //           {expanded ? "Show Less" : "Show More"}
  //         </button>
  //       )}
  //     </div>
  //   );
  // };

  // const ExpandableText = ({ text }) => {
  //   const [expanded, setExpanded] = useState(false);
  //   const classes = useStyles();
  //   const previewText = text.length > 50 ? text.substring(0, 50) + "..." : text;
  
  //   return (
  //     <div className={classes.descriptionCell} style={{ display: "flex", alignItems: "center" }}>
  //       <span>{expanded ? text : previewText}</span>
  //       {text.length > 50 && (
  //         <Button
  //           variant="link"
  //           className={classes.expandButton}
  //           onClick={() => setExpanded(!expanded)}
  //         >
  //           {expanded ? "➖" : "➕"}
  //         </Button>
  //       )}
  //     </div>
  //   );
  // };

  const ExpandableText = ({ text }) => {
    const [expanded, setExpanded] = useState(false);
    const classes = useStyles();
    // Only add "..." when text is truncated.
    const previewText = text.length > 30 ? text.substring(0, 30) : text;
  
    return (
      <div className={classes.descriptionCell}>
        <span>
          {expanded ? text : previewText}
          {text.length > 30 && !expanded && "…"}
          {text.length > 30 && (
            <Button
              variant="link"
              className={classes.expandButton}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "➖" : "➕"}
            </Button>
          )}
        </span>
      </div>
    );
  };
  

  const ExpandableText2 = ({ text }) => {
    const [expanded, setExpanded] = useState(false);
    const classes = useStyles();
    // Only add "..." when text is truncated.
    const previewText = text.length > 20 ? text.substring(0, 20) : text;
  
    return (
      <div className={classes.descriptionCell}>
        <span>
          {expanded ? text : previewText}
          {text.length > 20 && !expanded && "…"}
          {text.length > 20 && (
            <Button
              variant="link"
              className={classes.expandButton}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "➖" : "➕"}
            </Button>
          )}
        </span>
      </div>
    );
  };

  const backToList = () => {
    window.close();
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
                   <label className="control-label">
                     Buyer:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].buyername:''}
                     
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>

             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Year:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0?  data[0].year:''}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
        
           
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                     Season:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].seasonname:''}
                     
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                     Style:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].stylename:''}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
    
         <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Req No:</label>
                </div>
                <div className="col-md-8">
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    value={data.length>0? data[0].requisitionno:''}
                
                    ref={register}
                    
                  />

               
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">R3/Model/Color Code:</label>
                </div>
                <div className="col-md-8">
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    value={data.length>0 && data[0].r3code? data[0].r3code:'N/A'}
                
                    ref={register}
                    
                  />
                 
                </div>
              </div>
            </div>

       <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">GMT Color:</label>
                </div>
                <div className="col-md-8">
                <input
                  readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    value={data.length>0? data[0].recolorname:''}
                
                    ref={register}
                    
                  />
                 
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Sample Type:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].sampletype:''}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
           

          
          </div>

          {fabricData.length>0 &&(
           <div className="form-row pt-1">
           
             
          
            
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Buyer Delivery:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data[0].BuyerTentativeDate}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Trim Card H/O:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data[0].TrimCardDate}
                     ref={register({ required: true })}
                   />
                 </div>
               </div>
             </div>
             <div className="form-group col-md-3">
               <div className="row">
                 <div className="col-md-4 text-right">
                   <label className="control-label">
                   Materials H/O:
                   </label>
                 </div>
                 <div className="col-md-8 ">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data[0].MaterialDate}
                     ref={register({ required: true })}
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
        )}
         
         
          <div className="form-row pt-1">         
              <div className="form-group col-md-12">
                <div className="pull-right">
             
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

        {uniqueData.length > 0 ? (

uniqueData.map((element, idx, arr) => {
  return (

    <div className="form-group col-md-12" style={{ borderTop: "5px solid black", paddingTop: "10px" }}>

      <h2 style={{fontWeight:"bold"}}>{element.itemgroup}</h2>
      <div>
            <MaterialTable
            icons={tableIcons}
            title="GRN Item List"
            columns={getColumns(element.itemgroupid)}
          data={filteredData.filter((c) => c.itemgroup == element.itemgroup)}
          
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              overflowX: "auto",
              textOverflow: "ellipsis",
            }}
            localization={{
              toolbar: {
                exportCSVName: "Export Excel",
                exportPDFName: "Export PDF",
              },
            }}
            options={{
                selection: false,
                paging: false,
                toolbar: false,
                search: false,
                filtering: true,
                tableLayout: "fixed",
              headerStyle: {
                padding:"0px",
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                height: 15,

                fontSize: "15px",
                textAlign: "center",
              },
              cellStyle: {
                padding:"0px",
                position: "sticky",
                color: "#000000",
                height: 10,
                textAlign: "center",
                fontWeight: "boalder",
                
              },

              rowStyle: {
                height: 10,
                padding: 2,
              },
              filterCellStyle: {
                position: "sticky",
                top: 15,
                background: "#f5f5f5",
                zIndex: 999,
              },
              width: "600px",
              maxBodyHeight: "300px",
              overflowY: "inherit",
              overflowX: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
            
        

          />


</div>


</div>
)
})
) : (
""
)}

{/* {uniqueData.length > 0 ? (

uniqueData.map((element, idx, arr) => {
  return (

    <div className="form-group col-md-12" style={{ borderTop: "5px solid black", paddingTop: "10px" }}>

      <h2>{element.itemgroup}</h2>
      <div>
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable

              icons={tableIcons}
              columns={columns}
              data={gridDetailData.filter((c) => c.itemgroup == element.itemgroup)}
              options={{

                filtering: false,
                selection: false,
                search: false,
                toolbar: false,
                paging: false,

                headerStyle: {
                  padding: "0px",
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  color: "#fff",
                  height: 10,

                  fontSize: "12px",
                  textAlign: "center",
                },
                cellStyle: {
                  position: "sticky",
                  color: "#000000",
                  height: 15,
                  textAlign: "center",
                  fontWeight: "boalder",
                },
                rowStyle: {
                  height: 15,
                  padding: 2,
                },

                width: "600px",
                maxBodyHeight: "600px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}

            />
          </Grid>
        </Grid>
      </div>


    </div>
  )
})
) : (
""
)} */}

<div className="form-group col-md-12">
 
                {data.length > 0 && (
                  <div className="pull-right">
                 
                 <button
                 hidden={Status !='pending' || data[0].factoryrequisitionid =='0'?true:false}
                  style={{ height: "30px", paddingTop: "5px" , width:"150px", borderRadius:"6px",fontWeight:"bolder", fontSize:"12px" }}
                   className="btn btn-primary"
                    onClick={postSaveFn}
                 >
                   {" "}
                   {/* <i className="fa fa-floppy-o "></i> */}
                  BOM Review
                 </button>  
                 </div>
                )}

            </div>
 
      </div>
    </>
  );
}
export default SampleGrnIssueEdit;
