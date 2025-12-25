import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import { makeStyles, useTheme } from "@material-ui/core/styles";

function EtdAtdView() {
  const { Id } = useParams();
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    window.close();
    reset();
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);

  // first part






   const [fabricData, setFabricData] = useState([]);
  const [data, setData] = useState([]);
   const [uniqueData, setUniqueData] = useState([]);
  const [filters, setFilters] = useState({});
  const [dataRequirementSheed, setDataRequirementSheed] = useState([]);


const filterInputStyle = {
   
    width: "100%",
    height: "30px",
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "14px",
    padding: "5px",
    boxSizing: "border-box",
    outline: "none",
  };
    const filteredData = fabricData.filter((row) => {
      
      const groupFilters = filters[row.itemgroupid] || {}; // Get filters for this group
      return Object.keys(groupFilters).every((key) => {
        const rowValue = row[key] ? String(row[key]).toLowerCase() : "";
        const filterValue = groupFilters[key] ? groupFilters[key].toLowerCase() : "";
        return rowValue.includes(filterValue);
      });
    });
  
    const handleFilterChange = (field, value, groupid) => {
      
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
  
      const ExpandableText = ({ text }) => {
        debugger
        const [expanded, setExpanded] = useState(false);
        const classes = useStyles();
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




  useEffect(() => {

   getBomDataForRequirementsheet();
  }, [Id]);


  // var columns = [
  //   {
  //     title: "SL",
  //     field: "sl",
  //     render: (rowData) =>
  //       rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
  //     filtering: false,
  //   },
    
    
  //   {
  //     title: "Category Group",
  //     field: "itemgroupname",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //   {
  //     title: "Item Category",
  //     field: "itemcategoryname",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //      {
  //     title: "Booking Ref",
  //     field: "bookingref",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //   {
  //     title: "Gmt Color",
  //     field: "gmtcolor",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },

  //   {
  //     title: "Item Color",
  //     field: "itemcolorname",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //   {
  //     title: "Item Color Code",
  //     field: "itemColorCode",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //   {
  //     title: "Item Name",
  //     field: "itemname",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     render: (props, olddata) => {
          
  //       return (
  //         props.criticalitem ==1?
  //        <label style={{backgroundColor:"#f0e371"}}>{props.itemname}</label>
  //       : <label >{props.itemname}</label>

  //       );
  //    },
  //   },
    
  //   {
  //     title: "PDM/Item Code",
  //     field: "pdmcode",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
 
  //   {
  //     title: "Booking Date",
  //     field: "bookingdate",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //       {
  //     title: "PI No",
  //     field: "pino",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "ETD",
  //     field: "etd",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "ETA",
  //     field: "eta",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "ATD",
  //     field: "atd",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "ATA",
  //     field: "ata",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
    
    
  //   {
  //     title: "DSM Code",
  //     field: "dsmcode",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //   {
  //     title: "R3/ Color Code",
  //     field: "r3colorcode",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },

  //   {
  //     title: "Item Type",
  //     field: "itemtype",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  
   
  //   {
  //     title: "Order Qty",
  //     field: "orderqty",
  //     width: "100px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
 

  //   {
  //     title: "Consumption",
  //     field: "consumption",
  //     width: "100px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },

  //   {
  //     title: "Wastage",
  //     field: "wastagepercentage",
  //     width: "100px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },

  //   {
  //     title: "Req. Qty",
  //     field: "requiredqty",
  //     width: "100px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "Booking Qty",
  //     field: "bookingqty",
  //     width: "100px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "Stock Qty",
  //     field: "stockqty",
  //     width: "100px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "UOM",
  //     field: "itemuomname",
  //     width: "100px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },

  //   {
  //     title: "Size List",
  //     field: "gmtsize",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "Item Size",
  //     field: "itemSizename",
  //     width: "200px",
  //     paddingLeft: "5px"
  //   },
  //   {
  //     title: "Placement/Part",
  //     field: "placement",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "Component/ Description",
  //     field: "itemdescription",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  //   {
  //     title: "Comments/ Remarks",
  //     field: "remarks",
  //     width: "200px",
  //     paddingLeft: "5px",
  //     filtering: false,
  //   },
  // ];


    const getColumns = (itemgroupid) => 
   
     [
   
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
      field: "itemcategoryname",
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
        const fieldId = `itemcategoryname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.itemcategoryname || ""} 
            onChange={(e) => handleFilterChange("itemcategoryname", e.target.value, itemgroupid)}
            style={filterInputStyle}
          />
        );
      },
    },
    
    {
      title: "Booking Ref",
      field: "bookingref",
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
        const fieldId = `bookingref-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.bookingref || ""} 
          onChange={(e) => handleFilterChange("bookingref", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
     {
      title: "Gmt Color",
      field: "gmtcolor",
      width: 150,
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
      field: "itemcolorname",
      width: 100,
      filterComponent: () => {
        const fieldId = `itemcolorname-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemcolorname || ""} 
          onChange={(e) => handleFilterChange("itemcolorname", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "Item Color Code",
      field: "itemColorCode",
      width: 100,
      filterComponent: () => {
        const fieldId = `itemColorCode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemColorCode || ""} 
          onChange={(e) => handleFilterChange("itemColorCode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
   {
      title: "Item Name",
      field: "itemname",
      width: 100,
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
      title: "PDM/Item Code",
      field: "pdmcode",
      width: 100,
      filterComponent: () => {
        const fieldId = `pdmcode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.pdmcode || ""} 
          onChange={(e) => handleFilterChange("pdmcode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
       {
      title: "Booking Date",
      field: "bookingdate",
      width: 100,
      filterComponent: () => {
        const fieldId = `bookingdate-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.bookingdate || ""} 
          onChange={(e) => handleFilterChange("bookingdate", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
       {
      title: "PI No",
      field: "pino",
      width: 100,
      filterComponent: () => {
        const fieldId = `pino-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.pino || ""} 
          onChange={(e) => handleFilterChange("pino", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
           {
      title: "ETD",
      field: "etd",
      width: 100,
      filterComponent: () => {
        const fieldId = `etd-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.etd || ""} 
          onChange={(e) => handleFilterChange("etd", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
           {
      title: "ETA",
      field: "eta",
      width: 100,
      filterComponent: () => {
        const fieldId = `eta-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.eta || ""} 
          onChange={(e) => handleFilterChange("eta", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
               {
      title: "ATD",
      field: "atd",
      width: 100,
       filtering : false
    },
               {
      title: "ATA",
      field: "ata",
      width: 100,
      filtering : false
    },
                   {
      title: "DSM Code",
      field: "dsmcode",
      width: 100,
      filterComponent: () => {
        const fieldId = `dsmcode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.dsmcode || ""} 
          onChange={(e) => handleFilterChange("dsmcode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
                   {
      title: "R3/ Color Code",
      field: "r3colorcode",
      width: 100,
      filterComponent: () => {
        const fieldId = `r3colorcode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.r3colorcode || ""} 
          onChange={(e) => handleFilterChange("r3colorcode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
                       {
      title: "Item Type",
      field: "itemtype",
      width: 100,
      filterComponent: () => {
        const fieldId = `itemtype-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemtype || ""} 
          onChange={(e) => handleFilterChange("itemtype", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
                       {
      title: "Order Qty",
      field: "orderqty",
      width: 100,
       filtering : false
    },
                       {
      title: "Consumption",
      field: "consumption",
      width: 100,
       filtering : false
    },
                           {
      title: "Wastage",
      field: "wastagepercentage",
      width: 100,
      filtering : false
    },
     {
      title: "Req. Qty",
      field: "requiredqty",
      width: 100,
      filtering : false
    },
  {
      title: "Booking Qty",
      field: "bookingqty",
      width: 100,
      filtering : false
    },
     {
      title: "Stock Qty",
      field: "stockqty",
      width: 100,
      filtering : false
    },
         {
      title: "UOM",
      field: "itemuomname",
      width: 100,
      filtering : false
    },
         {
      title: "Size List",
      field: "gmtsize",
      width: 100,
      filtering : false
    },
   {
      title: "Item Size",
      field: "itemSizename",
      width: 100,
      filtering : false
    },

        {
      title: "Placement/Part",
      field: "placement",
      width: 280,
      render: (rowData) => <ExpandableText text={rowData.placement||''} />,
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
      title: "Component/ Description",
      field: "itemdescription",
      width: 280,
      render: (rowData) => <ExpandableText text={rowData.itemdescription||''} />,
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
   
  ];

  // const resetForm = () => {
  //   setSelectedBrand({ label: "", value: 0 });
  //   setBrandOption([]);

  //   setSelectedOrderType({ label: "", value: 0 });
  //   setOrderTypeOption([]);

  //   setSelectedBuyer({ label: "", value: 0 });
  //   setSeasonOption([]);
  //   setSelectedSeason({ label: "", value: 0 });
  //   setSelectedOperation({ label: "", value: 0 });
  //   setOperationValue([]);

  //   setStyleOption([]);
  //   setSelectedStyle([]);
  //   setBulkStyle("0");

  //   setOrderGroupOption([]);
  //   setSelectedOrderGroup([]);
  //   setBulkOrderGroup("0");

  //   setPOOption([]);
  //   setSelectedPO([]);
  //   setBulkPO("0");

  //   setItemGMTData([]);
  //   setBulkSize("0");
  //   setSelectedItemGMT([]);

  //   setModelOption([]);
  //   setBulkModel("0");
  //   setSelectedModel([]);

  //   setSelectedItemGroup({ label: "", value: 0 });
  //   setSelectedItemColor({ label: "", value: 0 });
  //   setSelectedSupplier({ label: "", value: 0 });
  //   setSelectedItemUOM({ label: "", value: 0 });

  //   setSelectedItemBrand({ label: "", value: 0 });
  //   setSelectedBuyerBrand({ label: "", value: 0 });

  //   setItemCategoryData([]);
  //   setSelectedItemCategory({ label: "", value: 0 });

  //   setItemData([]);
  //   setSelectedItem({
  //     label: "",
  //     value: 0,
  //     stcode: "",
  //     hscode: "",
  //     bitemcode: "",
  //     itemname: "",
  //     remarks: "",
  //     fabricModel: "",
  //     r3Code: "",
  //   });
  //   setOrderQty(0);
  //   setConsumption(0);
  //   setWastage(0);
  //   setCheckValidated(false);
  //   setData([]);
  // };






  const getBomDataForRequirementsheet = async() => {

    instance
    .post(`BomProcess/view_etd_eta_by_bomid/${Id}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
   if(result){
 
         const unique = result.filter((elem, index) => result.findIndex(obj => obj.itemgroupname == elem.itemgroupname) == index);
          var sortData = unique.sort((a, b) => a.itemgroupid - b.itemgroupid);
          setUniqueData([...sortData])
           setData(result);
           setFabricData(result);

         setDataRequirementSheed(result);
   }
      

      });
  };

  

  // const getBomDataForRequirementsheet = () => {
  //   debugger;
  //   instance
  //     .post(`BomProcess/get_bom_data_requirementsheet/${Id}`)
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       setDataRequirementSheed(result);
  //     });
  // };
 

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-2 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Bom:</label>
                </div>
                <div className="col-md-8 pb-0">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].bom_ref:''}
                     
                     ref={register({ required: true })}
                   />
                 
                </div>
              </div>
            </div>
            <div className="form-group col-md-2 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                   <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].fbuyer:''}
                     
                     ref={register({ required: true })}
                   />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Year:
                  </label>
                  <div className="col-md-8 ">
                    <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].fyearname:''}
                     
                     ref={register({ required: true })}
                   />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].fseason:''}
                     
                     ref={register({ required: true })}
                   />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style :
                  </label>
                  <div className="col-md-8 ">
                     <input
                     readOnly
                     type="text"
                     style={inputStyle}
                     name="merchantReqNo"
                     value={data.length>0? data[0].style:''}
                     
                     ref={register({ required: true })}
                   />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
                  <button
                    type="button"
                    onClick={backToList}
                    className="btn btn-info pull-left"
                    style={{ height: "30px", paddingTop: "5px" }}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    {" "}
                    <i className="fa fa-arrow-left"> </i> Back To List{" "}
                  </button>
                </div>

          </div>
        </div>
      </div>
   
      {/* {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                 columns={columns}
            
                title={"Detail List"}
                icons={tableIcons}
                data={data}
              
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
                  filtering: true,
                  selection: false,
                  showTitle: false,
                  toolbar: false,
                  search: false,
                  paging: false,

                  headerStyle: {
                   

                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,

                    fontSize: "12px",
                    textAlign: "center",
                  },
                  cellStyle: {
                     color: "black",
                    height: 25,
                    width: 5,
                    padding: 2,
                    textAlign: "center",
                  },
                  rowStyle: {
                    height: 25,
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
      )} */}

   
   {uniqueData.length > 0 ? (
   
   uniqueData.map((element, idx, arr) => {
    
     return (
   
       <div className="form-group col-md-12" style={{ borderTop: "5px solid black", paddingTop: "10px" }}>
   
         <h2 style={{fontWeight:"bold"}}>{element.itemgroupname}</h2>
         <div>
               <MaterialTable
               icons={tableIcons}
               title="GRN Item List"
               columns={getColumns(element.itemgroupid)}
              data={filteredData.filter((c) => c.itemgroupname == element.itemgroupname)}
             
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
                   // fixedColumns: {
                   //   left: 5, 
                   //   right: 0
                   // },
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
 
     
    </>
  );
}
export default EtdAtdView;
