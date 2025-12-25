import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnLabel,
  RoundValueFn,
  BulkDataToStringFnCustom,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import { Hidden } from "@material-ui/core";
import $ from "jquery";
import { forEach } from "lodash";
import { Button, Modal } from "react-bootstrap";
import { makeStyles, useTheme } from "@material-ui/core/styles";

function AccessoriesIssueCreate() {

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
    height: "30px",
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
  const { Id } = useParams();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  // first part
  const [isComplete, setIsComplete] = useState(0);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
   const [wastagePercentage, setWastagePercentage] = useState(0);
  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [orderGroupOption, setOrderGroupOption] = useState(null);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [bulkOrderGroup, setBulkOrderGroup] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

  const [finalData, setFinalData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);
  const [patternNo, setPatternNo] = useState(null);
  const [operation, setOperation] = useState("");
  //second part

  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });
  const [newData, setNewData] = useState([]);

  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
    stcode: "",
    hscode: "",
    bitemcode: "",
    itemname: "",
    remarks: "",
  });

  const [itemColorData, setItemColorData] = useState([]);
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });

  const [itemGMTData, setItemGMTData] = useState(0);
  const [selectedItemGMT, setSelectedItemGMT] = useState({
    label: "",
    value: 0,
  });

  const [orderQty, setOrderQty] = useState(null);
  const [cuttingQty, setCuttingQty] = useState(null);
  const [totalCuttingQty, setTotalCuttingQty] = useState(null);
  const [totalCuttingQtyCal, setTotalCuttingQtyCal] = useState(null);
  const [balanceQty, setBalanceQty] = useState(null);
  const [requisiNo, setRequisiNo] = useState(null);
  const [manRequisiNo, setManRequisiNo] = useState(null);

  const [checkValidated, setCheckValidated] = useState(false);

  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({});
  const [uniqueData, setUniqueData] = useState([]);


  useEffect(() => {
    GetByID();
    loadBuyerOptions();
    loadItemGroupOptions();

    onChangeValidateFn();

    loadFloorId();
  }, []);

  const GetByID = async () => {
    debugger;
    if (Id > 0) {
      instance
        .post(
          `AccessoriesIssue/get_req_details_by_masterid_for_accessories_issue/${encodeURIComponent(Id)}`
           
        )
        .then((rlt) => {
          var result = JSON.parse(rlt.data.res);


        var detailsData = result;
          const unique = detailsData.filter((elem, index) => detailsData.findIndex(obj => obj.itemgroup == elem.itemgroup) == index);
          var sortData = unique.sort((a, b) => a.itemgroupid - b.itemgroupid);
          
          setUniqueData([...sortData]);

          setData(result);
          setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
          setSelectedSeason({ label: result[0].season, value: result[0].seasonid });
          setSelectedStyle({ label: result[0].style, value: 0 });
          setSelectedPO({ label: result[0].PO, value: 0 });
          setSelectedModel({ label: result[0].Color, value: 0 });
          setSelectedBuyDate({ label: result[0].BuyDate, value: 0 });
          setSelectedFloorId({
            label: result[0].FloorName,
            value: result[0].FloorId,
          });

          setOrderQty(result[0].orderQty);
          setCuttingQty(result[0].CutQty);
          setTotalCuttingQty(result[0].totalCuttingQty);
          setBalanceQty(result[0].balanceQty);
          setRequisiNo(result[0].RequisitionNo);
       
          setManRequisiNo(result[0].ManualReqNo);
          setIsComplete(result[0].isComplete);
          setFromDate(result[0].reqDate);
          setOperation(result[0].operation);

          
        });
    } else {
      backToList();
    }
  };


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

const ExpandableText = ({ text }) => {
  const [expanded, setExpanded] = useState(false);
  const classes = useStyles();

  if (!text) {
    return <div className={classes.descriptionCell}>-</div>; // or just return null;
  }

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



  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const handelChangeProductionComplete = (e) => {
    if (e.target.checked == true) {
      setIsComplete(1);
    } else {
      setIsComplete(0);
    }
  };

  const handleChangeOrderPo = (styleValue, ordergroupValue, poVal) => {
    debugger;

    setSelectedModel([]);
    setBulkModel("0");

    instance
      .post(
        `Grn/get_gmt_size_for_model/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          styleValue
        )}/${
          ordergroupValue == ""
            ? encodeURIComponent("0")
            : encodeURIComponent(ordergroupValue)
        }/${poVal == "" ? encodeURIComponent("0") : encodeURIComponent(poVal)}`
      )
      .then((res) => setModelOption(res.data.res));
  };

  const handleChangeOrderGMT = (style, po, color, buydate) => {
    debugger;

    // setBuyDateOption(null);

    instance
      .post(
        `Grn/get_orderqty_for_requisition/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(buydate)}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setOrderQty(res.data.res == null ? 0 : result[0].orderQty);
        //  setCuttingQty(res.data.res== null?0:result[0].orderQty);
        setCuttingQty(null);
        setTotalCuttingQty(res.data.res == null ? null : result[0].totalCut);
        setTotalCuttingQtyCal(res.data.res == null ? null : result[0].totalCut);
        setBalanceQty(
          res.data.res == null ? null : result[0].orderQty - result[0].totalCut
        );
      });
  };

  const get_cutfabric_reqNo = () => {
    debugger;
    if (selectedBuyer.value && selectedSeason.value && selectedStyle.label) {
      instance
        .post(
          `Grn/get_cutfabric_reqNo/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.label
          )}/${encodeURIComponent(bulkPO)}/${encodeURIComponent(
            bulkModel
          )}/${encodeURIComponent(bulkBuyDateLabel)}/${
            selectedFloorId.value == ""
              ? encodeURIComponent("0")
              : encodeURIComponent(selectedFloorId.value)
          }`
        )
        .then((res) => {
          var result = res.data.res[0].label;
          setRequisiNo(result);
        });
    }
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle([]);
    // setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedPO([]);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/GetDropDownOrderGroup/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOrderGroupOption(res.data.res));
  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue) => {
    debugger;
    instance
      .post(
        `Common/GetDropDownPOByStore/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          styleValue
        )}/${encodeURIComponent(ordergroupValue)}`
      )
      .then((res) => setPOOption(res.data.res));
  };

  const handleChangeOrderQty = (seasonid, styleIdGrp, orderGpGrp, poValue) => {
    // instance
    //   .post(
    //     `Common/GetDropDownOrderQuantityByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setOrderQty(res.data));
    // instance
    //   .post(
    //     `Common/GetDropDownGMTSizeByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setItemGMTData(res.data.res));
    // setSelectedItemGMT({ label: "", value: 0 });
  };

  const loadItemGroupOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
  };
  const loadItemCategoryOptions = (e) => {
    instance
      .post(`Common/GetDropDownItemCategory/${encodeURIComponent(e)}`)
      .then((res) => {
        setItemCategoryData(res.data.res);
      });
    setItemData([]);
    setSelectedItemCategory({ label: "", value: 0 });
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };
  const loadItemOptions = (e) => {
    instance
      .post(`Common/GetDropDownItemForStore/${encodeURIComponent(e)}`)
      .then((res) => setItemData(res.data.res));
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };

  // const initialLoadOptions = () => {
  //   instance
  //     .post("Common/GetDropDownLayCutFabricColor")
  //     .then((res) => setItemColorData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemSupplier")
  //     .then((res) => setSupplierData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemUOM")
  //     .then((res) => setItemUOMData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemBrand")
  //     .then((res) => setItemBrandData(res.data.res));
  // };

  // var columns = [
 
  //   {
  //     title: "Item Group",
  //     field: "itemgroup",
  //      width:"200px"
  //   },
  //   {
  //     title: "Item Name",
  //     field: "itemname",
  //      width:"250px",
  //      render: rowData => (
  //       <div>
  //           <span  title={rowData.itemname}> { rowData.itemname && rowData.itemname.length > 20 ? `${rowData.itemname.substring(0, 20)}...` : rowData.itemname}</span>
  //       </div>
  //   ),
  //   },

  //   {
  //     title: "Item / PDM Code",
  //     field: "pdmcode",
  //     render: rowData => (
  //       <div>
  //           <span  title={rowData.pdmcode}> { rowData.pdmcode && rowData.pdmcode.length > 20 ? `${rowData.pdmcode.substring(0, 20)}...` : rowData.pdmcode}</span>
  //       </div>
  //   ),
  //   },


  //   {
  //     title: "Item Color",
  //     field: "itemcolorname",
  //      width:"250px",
  //      render: rowData => (
  //       <div>
  //           <span  title={rowData.itemcolorname}> { rowData.itemcolorname && rowData.itemcolorname.length > 20 ? `${rowData.itemcolorname.substring(0, 20)}...` : rowData.itemcolorname}</span>
  //       </div>
  //   ),

  //   },
  //   {
  //     title: "Gmt Size",
  //     field: "gmtSize",
  //     width:"200px",
  //   },
  //   {
  //     title: "Item Size",
  //     field: "itemsize",
  //     width:"200px",
  //   },
  //   {
  //     title: "Measurement",
  //     field: "itemMeasurement",
  //     render: rowData => (
  //       <div>
  //           <span  title={rowData.itemMeasurement}> { rowData.itemMeasurement && rowData.itemMeasurement.length > 20 ? `${rowData.itemMeasurement.substring(0, 20)}...` : rowData.itemMeasurement}</span>
  //       </div>
  //   ),
  //   },
  //   {
  //     title: "FG Item",
  //     field: "fgItemCode",
  //     width:"150px",
  //     render: rowData => (
  //       <div>
  //           <span  title={rowData.fgItemCode}> { rowData.fgItemCode && rowData.fgItemCode.length > 20 ? `${rowData.fgItemCode.substring(0, 20)}...` : rowData.fgItemCode}</span>
  //       </div>
  //   ),
  //   },
  //   {
  //     title: "Placement",
  //     field: "placement",
  //     width:"350px",
  //     render: rowData => (
  //       <div>
  //           <span  title={rowData.placement}> { rowData.placement && rowData.placement.length > 20 ? `${rowData.placement.substring(0, 20)}...` : rowData.placement}</span>
  //       </div>
  //   ),
  //   },
  //   {
  //     title: "Shade",
  //     field: "threadShade",
  //     render: rowData => (
  //       <div>
  //           <span  title={rowData.threadShade}> { rowData.threadShade && rowData.threadShade.length > 20 ? `${rowData.threadShade.substring(0, 20)}...` : rowData.threadShade}</span>
  //       </div>
  //   ),
  //   },
  //   {
  //     title: "Text Count",
  //     field: "threadText",
    
  //   },

  //   {
  //     title: "Pre. Issue",
  //     field: "totalYdsIssue",
  //     filtering: false
  //   },
  

  //   {
  //     title: "Cons.",
  //     field: "reqConsump",
  //     filtering: false
  //   },
  //   {
  //     title: "Wastage",
  //     field: "wastage",
  //     filtering: false
     
  //   },
 
  //   {
  //     title: "Req. Qty",
  //     field: "requiredQty",
  //     filtering: false
  //   },
  //   {
  //     title: "Avai. Qty",
  //     field: "issueBalance",
  //     filtering: false
  //   },
  //   {
  //     title: "Issue Qty",
  //     width:"200px",
  //     render: (props, olddata) => {
  //       return (
  //         <input
  //           type="number"
  //           style={inputStyle}
  //           defaultValue={props.issueYds}
  //           onChange={(e) => {
  //             var checkBalance = props.issueBalance;

  //             if (
  //               e.target.value == "" ||
  //               e.target.value == "undefined" ||
  //               e.target.value == undefined ||
  //               e.target.value == null
  //             ) {
  //               var value = 0;
  //             } else {
  //               value = e.target.value;
  //             }
  //             var total = 0;

  //             if (
  //               parseFloat(value) > parseFloat(props.issueBalance)
  //             ) {
  //               props.issueYds = parseFloat(checkBalance);
  //               e.target.value = parseFloat(checkBalance);
  //               props.availableBalance = (
  //                 parseFloat(props.requiredQty) -
  //                 (parseFloat(props.totalYdsIssue) + parseFloat(checkBalance))
  //               ).toFixed(2);
  //               setData((data) => [...data]);

  //               toast.error("Issue yds cannot be greater than available yds");
  //             } else {
  //               props.availableBalance = (
  //                 parseFloat(props.requiredQty) -
  //                 (parseFloat(props.totalYdsIssue) +
  //                   parseFloat(
  //                     e.target.value == "" || e.target.value == null
  //                       ? 0
  //                       : e.target.value
  //                   ))
  //               ).toFixed(2);
  //               props.issueYds = parseFloat(e.target.value);
  //               setData((data) => [...data]);
  //             }
  //           }}
  //         />
  //       );
  //     },
  //   },

   
   
  //   {
  //     title: "Balance",
  //     field: "availableBalance",
  //     filtering: false
  //   },
  //   {
  //     title: "UOM",
  //     field: "uom",
  //     filtering: false
  //   },

  // ];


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
         top: 35,
        position: "sticky",
        left: 0,
        background: "#f5f5f5",
        zIndex: 1001,
      
      },
    },
   
    {
      title: "Item Category",
      field: "itemcategory",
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
        top: 35,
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
      title: "Item / PDM Code",
      field: "pdmcode",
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
         top: 35,
        position: "sticky",
        left: 210,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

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
      title: "Item Name",
      field: "itemname",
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
         top: 35,
        position: "sticky",
        left: 360,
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
      title: "Item Color",
      field: "itemcolorname",
      width: 190,
     
      cellStyle: {
        position: "sticky",
        left: 510,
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
        left: 510,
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
         top: 35,
        position: "sticky",
        left: 510,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

      render: (rowData) => <ExpandableText text={rowData.itemcolorname} />,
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
      title: "Gmt Size",
      field: "gmtSize",
      width: 80,
      cellStyle: {
        position: "sticky",
        left: 700,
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
        left: 700,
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
         top: 35,
        position: "sticky",
        left: 700,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

      filterComponent: () => {
        const fieldId = `gmtSize-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.gmtSize || ""} 
          onChange={(e) => handleFilterChange("gmtSize", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "Item Size",
      field: "itemsize",
      width: 100,
      cellStyle: {
        position: "sticky",
        left: 780,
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
        left: 780,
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
         top: 35,
        position: "sticky",
        left: 780,
        background: "#f5f5f5",
        zIndex: 1000,
      
      },

      filterComponent: () => {
        const fieldId = `itemsize-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemsize || ""} 
          onChange={(e) => handleFilterChange("itemsize", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "Measurement",
      field: "itemMeasurement",
      width: 100,
      filterComponent: () => {
        const fieldId = `itemMeasurement-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.itemMeasurement || ""} 
          onChange={(e) => handleFilterChange("itemMeasurement", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    
    {
      title: "FG Item",
      field: "fgItemCode",
      width: 120,
      filterComponent: () => {
        const fieldId = `fgItemCode-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.fgItemCode || ""} 
          onChange={(e) => handleFilterChange("fgItemCode", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Placement",
      field: "placement",
      width: 150,
       render: (rowData) => <ExpandableText text={rowData.placement} />,
      filterComponent: () => {
        const fieldId = `placement-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.dsm || ""} 
          onChange={(e) => handleFilterChange("placement", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    }, 
        {
      title: "Description",
      field: "actualdescription",
      width: 280,
     
      render: (rowData) => <ExpandableText text={rowData.actualdescription} />,
      filterComponent: () => {
        const fieldId = `actualdescription-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.actualdescription || ""} 
          onChange={(e) => handleFilterChange("actualdescription", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Shade",
      field: "threadShade",
      width: 100,
      filterComponent: () => {
        const fieldId = `threadShade-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.threadShade || ""} 
          onChange={(e) => handleFilterChange("threadShade", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },

    },


 
    {
      title: "Text Count",
      field: "threadText",
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.threadText} />,
      
      filterComponent: () => {
        const fieldId = `threadText-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.threadText || ""} 
          onChange={(e) => handleFilterChange("threadText", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },

    {
      title: "Pre. Issue",
      field: "totalYdsIssue",
      width: 150,
      render: (rowData) => <ExpandableText text={rowData.totalYdsIssue} />,
      filterComponent: () => {
        const fieldId = `totalYdsIssue-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.totalYdsIssue || ""} 
          onChange={(e) => handleFilterChange("totalYdsIssue", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
   
    {
      title: "Cons.",
      field: "reqConsump",
      width: 100,
 
      filterComponent: () => {
        const fieldId = `reqConsump-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.reqConsump || ""} 
          onChange={(e) => handleFilterChange("reqConsump", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Wastage",
      field: "wastage",
      width: 100,
      filterComponent: () => {
        const fieldId = `wastage-${itemgroupid}`; 
        const groupFilter = filters[itemgroupid] || {}; 
        return (
        <input
          type="text"
          id={fieldId}
          value={groupFilter.wastage || ""} 
          onChange={(e) => handleFilterChange("wastage", e.target.value,itemgroupid)}
          style={filterInputStyle}
        />
      );
    },
    },
    {
      title: "Req. Qty",
      field: "requiredQty",
      filtering: false,
      width: 100,
    },
    {
      title: "Avai. Qty",
      field: "issueBalance",
      filtering: false,
      width: 100,
    }, 

    {
      title: "Issue Qty",
      field: "issue",
      width: 100,
      filtering: false,
           render: (props, olddata) => {
        return (
          <input
            id={props.cut_fab_req_detailsid}
            key={props.cut_fab_req_detailsid}
            type="number"
            style={inputStyle}
            defaultValue={props.issueYds}
            onChange={(e) => {
              var checkBalance = props.issueBalance;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value) > parseFloat(props.issueBalance)
              ) {
                props.issueYds = parseFloat(checkBalance);
                e.target.value = parseFloat(checkBalance);
                props.availableBalance = (
                  parseFloat(props.requiredQty) -
                  (parseFloat(props.totalYdsIssue) + parseFloat(checkBalance))
                ).toFixed(2);
                setData((data) => [...data]);

                toast.error("Issue yds cannot be greater than available yds");
              } else {
                props.availableBalance = (
                  parseFloat(props.requiredQty) -
                  (parseFloat(props.totalYdsIssue) +
                    parseFloat(
                      e.target.value == "" || e.target.value == null
                        ? 0
                        : e.target.value
                    ))
                ).toFixed(2);
                props.issueYds = parseFloat(e.target.value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "Balance",
      field: "availableBalance",
      filtering: false,
      width: 100,
    }, 

    {
      title: "UOM",
      field: "uom",
      filtering: false,
      width: 100,
    } 
  ];


  const resetForm = () => {
    setData([]);
    setManRequisiNo("");
    setRequisiNo("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });

    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);

    setPOOption([]);
    setSelectedPO([]);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setBuyDateOption([]);
    setBulkBuyDate("0");
    setSelectedBuyDate([]);
    setSelectedFloorId({ label: "", value: 0 });
    setFromDate(null);

    setSelectedItemGroup({ label: "", value: 0 });
    setOrderQty(0);
    setCuttingQty(0);
    setTotalCuttingQty(0);
    setBalanceQty(0);

    // setCheckValidated(false);
  };
  const addItemFn = () => {
    debugger;
    var Sizelist = [];
    data.forEach((element) => {
      if (element.tableData.checked == true) {
        Sizelist.push(element);
      }
    });

    setSelectedFinalList(Sizelist);
    // setGmtSizeModalSetup(false);

    if (Sizelist.length > 0) {
      var listItem = [];
      Sizelist.forEach((element) => {
        if (element.consumption > 0)
          finalData.push({
            id: data.length + 1,
            RequirementSheetDetailId: element.RequirementSheetDetailId,
            itemid: element.ItemId,
            itemname: element.itemname,
            pdmcode: element.pdmcode,
            itemdescription: selectedItem.remarks,
            itemcolorname: element.itemcolorname,
            remarks: "",
            cuttingQty: element.cuttingQty,
            consumption: element.consumption,
            requiredQty: element.requiredQty,
            active: 1,
            comments: "",
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
      });

      listItem = [];
      setSelectedFinalList([]);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...finalData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setFinalData([...dataDelete]);
    resolve();
  };

  const onChangeValidateFn = (
    buyerVal,
    seasonVal,
    itemGroupVal,
    itemCategoryVal,
    itemVal,
    itemColorVal,
    supplierVal,
    itemUOMVal,
    consumptionVal
  ) => {
    //console.log(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
    //selectedSupplier.value,selectedItemUOM.value,orderQty,consumption)
    if (
      buyerVal > 0 &&
      seasonVal > 0 &&
      itemGroupVal > 0 &&
      itemCategoryVal > 0 &&
      itemVal > 0 &&
      itemColorVal > 0 &&
      supplierVal > 0 &&
      itemUOMVal > 0 &&
      orderQty > 0 &&
      consumptionVal > 0
    ) {
      setCheckValidated(true);
    } else {
      setCheckValidated(false);
    }
  };

  const AddItemToList = (elecment) => {
    debugger;

    if (
      elecment.consignmentAndInvoice.label != undefined &&
      parseFloat(
        elecment.issueYds == null || elecment.issueYds == ""
          ? 0
          : elecment.issueYds
      ) > 0
    ) {
      const found = newData.some(
        (el) =>
          el.requirementsheetdetailid == elecment.RequirementSheetDetailsId &&
          el.consignmentAndInvoice == elecment.consignmentAndInvoice.label
      );

      if (!found) {
        setNewData((newData) => [
          {
            requirementsheetdetailid: elecment.RequirementSheetDetailsId,
            cutreqdetailsid: elecment.cut_fab_req_detailsid,
            cutReqMasterId: elecment.cut_fab_req_masterid,
            itemname: elecment.itemname,
            pdmcode: elecment.pdmcode,
            itemcolorname: elecment.itemcolorname,
            consignmentAndInvoice: elecment.consignmentAndInvoice.label,
            consignment: elecment.consignmentAndInvoice.ConsignmentNo,
            invoice: elecment.consignmentAndInvoice.InvoiceNo,
            buyDate: elecment.consignmentAndInvoice.BuyDate,
            rollNo: elecment.rollNo,
            totalYdsIssue: elecment.totalYdsIssue,
            totalRollIssue: elecment.totalRollIssue,
            issueBalance: elecment.issueBalance,
            rollBalance: elecment.rollBalance,
            issueYds: parseFloat(
              elecment.issueYds == null || elecment.issueYds == ""
                ? 0
                : elecment.issueYds
            ),
            issueRoll: parseFloat(
              elecment.issueRoll == null || elecment.issueRoll == ""
                ? 0
                : elecment.issueRoll
            ),

            cuttingQty: elecment.cuttingQty,
            consumption: elecment.consumption,
            reqConsump: elecment.reqConsump,
            requiredQty: elecment.requiredQty,
            balance: elecment.availableBalance,
          },
          ...newData,
        ]);
      } else {
        toast.error("Same Data Already in the List");
      }
    } else {
      toast.warn("Please select a consignment and issue");
    }
  };

  const postSaveFn = (masterData) => {
    debugger;
    newData.forEach((element) => {
      if (
        parseFloat(
          element.issueYds == null || element.issueYds == ""
            ? 0
            : element.issueYds
        ) > 0
      ) {
        instance
          .post(
            "CuttingRoomMagt/AddUpdateIssue",
            JSON.stringify({
              id: 0,
              requirementsheetdetailid: element.requirementsheetdetailid,
              cutreqdetailsid: element.cutreqdetailsid,
              cutReqMasterId: element.cutReqMasterId,
              itemgroupid: 1,
              consignmentandinvoiceno: element.consignmentAndInvoice,
              consignment: element.consignment,
              invoice: element.invoice,
              buyDate: element.buyDate,
              rollNo: element.rollNo,
              storeid: 0,
              rackid: 0,
              binno: "0",
              location: "0",
              note: "0",
              issueqty: element.issueYds,
              issueroll: element.issueRoll,
              active: 1,
              isComplete: isComplete,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            })
          )
          .then((res) => {});
      }
    });

    toast.success("Successfully saved");

    setTimeout(function () {
      backToList();
    }, 2000);
  };

  // const postSaveFn_Bulk = (masterData) => {
  //   var dataList = [];
  //   newData.forEach((element) => {
  //     if (
  //       parseFloat(
  //         element.issueYds == null || element.issueYds == ""
  //           ? 0
  //           : element.issueYds
  //       ) > 0
  //     )
  // {
  //       dataList.push({
  //         id: 0,
  //         requirementsheetdetailid: element.requirementsheetdetailid,
  //         cutreqdetailsid: element.cutreqdetailsid,
  //         cutReqMasterId: element.cutReqMasterId,
  //         itemgroupid: 1,
  //         consignmentandinvoiceno: element.consignmentAndInvoice,
  //         consignment: element.consignment,
  //         invoice: element.invoice,
  //         buyDate: element.buyDate,
  //         rollNo: element.rollNo,
  //         storeid: 0,
  //         rackid: 0,
  //         binno: "0",
  //         location: "0",
  //         note: "0",
  //         issueqty: element.issueYds,
  //         issueroll: element.issueRoll,
  //         active: 1,
  //         isComplete: isComplete,
  //       });
  //     }
  //   });

  //   var bulkdata = {
  //     dataList: dataList,
  //     isCheck: 1,
  //     userid: globalValue.userid,
  //     adloginid: globalValue.adloginid,
  //   };
  //   instance
  //     .post("CuttingRoomMagt/AddUpdateIssueBulk", JSON.stringify(bulkdata))
  //     .then((res) => {
  //       if (res.data.res == "Data Stored successfully.")
  //         toast.success("Successfully saved");
  //     });

  //   setTimeout(function () {
  //     backToList();
  //   }, 2000);
  // };

  const postSaveFn_Bulk = () => {
    debugger;
    // setIsSubmitDisabled(true);
    var DetailArray = [];

    data.forEach((data) => {
            if ( parseFloat(data.issueYds == null || data.issueYds == "" ? 0: data.issueYds ) > 0 && data.tableData.checked == true )
       {
        DetailArray.push({
          id: 0,
          accessReqDetailsId: data.cut_fab_req_detailsid,
          issuemasterid: 0,
          requirementsheetdetailsid: data.RequirementSheetDetailsId,
          consignmentandinvoiceno: '0',
          consignment: '0',
          invoice: '0',
          buyDate: selectedBuyDate.label?selectedBuyDate.label:'0',
          issueqty: parseFloat(data.issueYds),
          active: 1,
          ssogno: 0,
          comments: "",
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }

   
    });

    var masterData = {};
    masterData.id = 0;
    masterData.accessReqMasterId = data[0].cut_fab_req_masterid;
  //  masterData.issueno = srsNo ? srsNo : "";
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.style = selectedStyle.label;
    masterData.operation = operation?operation:'';
    masterData.modelcolor = selectedModel.label;
    masterData.buydate = bulkBuyDate;
    masterData.ordergroup = bulkOrderGroup;
    masterData.pono = bulkPO;
    masterData.orderqty = orderQty ? orderQty : 0;
    masterData.cutqty = cuttingQty ? cuttingQty : 0;
    masterData.issuearea = "";
    //masterData.issuedate = issueDate;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.comments = "";
    masterData.detailsrowdeleteid = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (
      selectedBuyer.label &&
      selectedSeason.label &&
      selectedStyle.label &&
      selectedModel.label
    ) {
      if (DetailArray.length > 0) {
        instance
          .post(
            "AccessoriesIssue/AddUpdateAccessoriesIssue",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm();
                backToList();
              }, 1000);
            } else {
              // setIsSubmitDisabled(false);
              toast.error(`Data not saved`);
            }
          });
      } else {
        // setIsSubmitDisabled(false);
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };


  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
          <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="buyer"
                    id="buyer"
                    defaultValue={selectedBuyer.label}

                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Season:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="style"
                    id="style"
                    defaultValue={selectedSeason.label}

                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div hidden={selectedBuyer.value==1  || selectedBuyer.value==64 ?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required"> Buy Date:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="buydate"
                    id="buydate"
                    defaultValue={selectedBuyDate.label}

                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Style:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="style"
                    id="style"
                    defaultValue={selectedStyle.label}

                    ref={register}
                  />
                </div>
              </div>
            </div>

          

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Operation:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="operation"
                    id="operation"
                    defaultValue={operation}
                    ref={register}
                  />
                </div>
              </div>
            </div>
         
          {/* </div>
          <div className="form-row pt-2"> */}

          <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">PO No.:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="pono"
                    id="pono"
                    defaultValue={selectedPO.label}

                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Model/Color:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="pono"
                    id="pono"
                    defaultValue={selectedModel.label}

                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Floor:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="selectedFloorId"
                    id="selectedFloorId"
                    defaultValue={selectedFloorId.label}

                    ref={register}
                  />
                </div>
              </div>
            </div>

    

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Order Quantity:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={orderQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition Qty:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="number"
                    style={inputStyle}
                    value={cuttingQty}
                    onChange={(e) => {
                      debugger;
                      setCuttingQty(parseInt(e.target.value));
                      setTotalCuttingQty(
                        parseInt(
                          totalCuttingQty == null ? 0 : totalCuttingQty
                        ) +
                          parseInt(e.target.value) -
                          parseInt(cuttingQty == null ? 0 : cuttingQty)
                      );
                      setBalanceQty(
                        parseInt(orderQty == null ? 0 : orderQty) -
                          (parseInt(
                            totalCuttingQty == null ? 0 : totalCuttingQty
                          ) +
                            parseInt(e.target.value) -
                            parseInt(cuttingQty == null ? 0 : cuttingQty))
                      );
                    }}
                  />
                </div>
              </div>
            </div> */}
          
          {/* </div>
          <div className="form-row pt-2"> */}
           

           
{/* 
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Previous Total:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="totalCuttingQty"
                    min="0"
                    step="1"
                    value={totalCuttingQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div> */}

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Balance:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="balanceQty"
                    min="0"
                    step="1"
                    value={balanceQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="requisiNo"
                    min="0"
                    step="1"
                    value={requisiNo}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Req. Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    value={fromdate}
                    // value={fromdate}

                    ref={register}
                  />
                </div>
              </div>
            </div>
            {/* className={selectedBuyer.value==1?"form-group col-md-3":"form-group col-md-6" */}
            {/* className="col-md-1 pt-3" */}
            <div className="col-md-1 pt-3" >
              <div className="row form-group pull-right">
                <label className="col-md-8  control-label p-0">
                  Is Complete:
                </label>
                <div className="col-lg-4">
                  <input
                    style={{ height: "20px", width: "20px" }}
                    type="checkbox"
                    id="isComplete"
                    checked={isComplete === 1 ? "checked" : ""}
                    onChange={handelChangeProductionComplete}
                   
                  />
                </div>
              </div>
            </div>
            {/* className="form-group col-md-2 pt-3" */}
            <div className="form-group col-md-2 pt-3" >
              <div className="pull-left" style={{marginTop: "-8px", marginLeft: "8px"}}>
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
                      selection: true,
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
                    maxBodyHeight: "500px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                  
              
      
                />
      
      
      </div>
        <div className="card">
           
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: ".5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn_Bulk}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
           
          </div>
      
      </div>
      )
      })
      ) : (
      ""
      )}

      {/* {data.length > 0 && (
        <div>
         
      <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title="Accessories Issue"
                columns={columns}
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
                  selection: true,

                  paging: false,

                  headerStyle: {
                    padding:"1PX",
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
                    height: 25,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },

                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },

                  width: "600px",
                  maxBodyHeight: "500px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
            
              />
            </Grid>
          </Grid>

          <div className="card">
           
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: ".5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn_Bulk}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
           
          </div>
         
        </div>
      )}  */}
     
    </>
  );
}
export default AccessoriesIssueCreate;
