import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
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

function EditQuiltingProductionEntry() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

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
  const { Id } = useParams();
  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  const [challanNo, setChallanNo] = useState(null);
  // first part

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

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

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [designOption, setDesignOption] = useState([]);
  const [selectedDesign, setSelectedDesign] = useState({
    label: "",
    value: "",
  });
  const [machineOption, setMachineOption] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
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

  //second part

  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);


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

  const [orderQty, setOrderQty] = useState(null);
  const [productionMasterId, setProductionMasterId] = useState(0);
  const [requisiNo, setRequisiNo] = useState(null);
  const [length, setLength] = useState(null);
  const [width, setWidth] = useState(null);
  const [layer, setLayer] = useState('');
  const [remarks, setRemarks] = useState('');
  
  const [totalReqYds, setTotalReqYds] = useState(null);
  const [totalProduction, setTotalProduction] = useState(null);
  const [todayProduction, setTodayProduction] = useState(null);
  const [balance, setBalance] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    loadBuyerOptions();
    loadItemGroupOptions();
    loadCompany();
    loadDesign();
    loadMachine();
    getDate();
    GetByID();
  }, []);

  
    const GetByID = async () => {
      debugger
    if(Id>0){ 
       instance.post(`quilting/get_quilting_production_edit_by_id/${
        encodeURIComponent(Id)}`).then((rlt)=>{
          var result = JSON.parse(rlt.data.res);
          if(result){
            setData(result)
          }
         
         
        });
    }
    else{backToList();}
  };


  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadDesign = () => {
    instance
      .post(`quilting/get_quilting_design`)
      .then((res) => setDesignOption(res.data.res));
  };
  const loadMachine = () => {
    instance
      .post(`quilting/get_quilting_machine_list`)
      .then((res) => setMachineOption(res.data.res));
  };

  

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(`quilting/get_quilting_buydate/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(season)}/${
          encodeURIComponent(style)}`)
      .then((res) => setBuyDateOption(res.data.res));

    setData([]);
  };

  const handleChangeOrderPo = (ordergroupValue, buydate) => {
    debugger;
    setSelectedModel([]);
    setBulkModel("0");
    if (selectedBuyer.value == 1 && (!buydate || buydate.trim() == "0")) {
      return; 
    }
  
    const encodedBuyDate = buydate && buydate.trim() !== "" 
      ? encodeURIComponent(buydate) 
      : encodeURIComponent("0");
  
    instance
      .post(
        `quilting/get_quilting_color/${
          encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(selectedStyle.value)}/${
          encodeURIComponent(ordergroupValue)}/${
          encodedBuyDate}`
      )
      .then((res) => setModelOption(res.data.res));
  };
  




  const handleChangeOrderGMT = (color) => {
    debugger;



if(color){
  instance.post(
    `quilting/get_quilting_required_qty/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(selectedStyle.value)}/${
                encodeURIComponent(selectedOperation.label)}/${
                encodeURIComponent(selectedBuyDate.label?selectedBuyDate.label:"0")}/${
                  encodeURIComponent(color?color:"0")}`
   
  ) .then((res) => {
    var result = JSON.parse(res.data.res);
    if(result){
      setTotalReqYds(result[0].requiredQty == null ? 0 : result[0].requiredQty);
      setTotalProduction(result[0].TotalProduction == null ? 0 : result[0].TotalProduction);
      setBalance(result[0].requiredQty -  (result[0].TotalProduction==null?0:result[0].TotalProduction));
      setProductionMasterId(result[0].ProductionMasterId);
    }

  });

  };
  }

  const get_quilting_reqNo = () => {
    debugger;
    if (selectedBuyer.value && selectedSeason.value && selectedStyle.label) {
      instance
        .post(
          `quilting/get_quiltingfabric_reqNo/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(selectedSeason.value)}/${
                encodeURIComponent(selectedStyle.label)}/${
                  encodeURIComponent(selectedCompany.value)}`
        )
        .then((res) => {
          var result = res.data.res[0].label;
          if(result){
          
            setRequisiNo(result);
          }
          
        });
    }
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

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
    setOrderQty(0);
    setRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    setSelectedOperation({ label: "", value: 0 })
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle([]);

    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setOrderQty(0);
    setRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    setSelectedOperation({ label: "", value: 0 });

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`quilting/get_quilting_style/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedPO([]);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setOrderQty(0);
    setRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    setSelectedOperation({ label: "", value: 0 });

  
      var buyerid = selectedBuyer.value;
      var seasonid = selectedSeason.value;
      var styleid = value;
  
      instance
        .post(
          `Common/get_po_operation_by_buyer_season_style/${
            encodeURIComponent(buyerid)}/${
              encodeURIComponent(seasonid)}/${
                encodeURIComponent(styleid)}`
        )
        .then((res) => setOperationValue(res.data.res));

  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue) => {
    debugger;
    instance
      .post(
        `quilting/get_quilting_po/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
            encodeURIComponent(styleValue)}/${
              encodeURIComponent(ordergroupValue)}/${
                encodeURIComponent("0")}`
      )
      .then((res) => setPOOption(res.data.res));
  };


  const loadItemGroupOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
  };
  const loadItemCategoryOptions = (e) => {
    instance.post(`Common/GetDropDownItemCategory/${
      encodeURIComponent(e)}`).then((res) => {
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




  var columns = [
    {
      title: "SL",
      field: "sl",
      width:"10px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "Production Date",
      field: "productiondate",
    },

    {
      title: "Color",
      field: "color",
    },

    {
      title: "PO",
      field: "po",
    },
      {
      title: "Buydate",
      field: "buydate",
    },
      {
      title: "Design",
      field: "design",
    },
 {
      title: "Machine",
      field: "machinenumber",
    },
     {
      title: "Length",
      field: "length",
    },
    {
      title: "Width",
      field: "width",
    },
        {
      title: "Layer",
      field: "layer",
    },
    
    {
      title: "Production Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.productionqty}
            min="0"
            step="1"
            onChange={(e) => {
              props.productionqty =  e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
   
   
  ];


  const resetForm = () => {
    setData([]);
    setRequisiNo("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });

    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);

    setPOOption([]);
    setSelectedPO(null);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setBuyDateOption([]);
    setBulkBuyDate("0");
    setSelectedBuyDate([]);
    setSelectedFloorId({ label: "", value: 0 });
    setFromDate(null);
    setSelectedDesign({ label: "", value: 0 });
    setSelectedMachine({ label: "", value: 0 });
    setLength('');
    setWidth('');
    setLayer('');
    setRemarks('');
    setTotalProduction('');
    setTotalReqYds('');
    setTodayProduction('');
    setBalance('');
    setSelectedItemGroup({ label: "", value: 0 });
    setOrderQty(0);


    // setCheckValidated(false);
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...finalData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setFinalData([...dataDelete]);
    resolve();
  };


  const postSaveFn = (masterData) => {
    debugger;

    // var total = 0;
    // data.forEach((e) => {
    //   if (e.tableData.checked == true && e.requiredQty > 0) {
    //     total = parseInt(total) + parseInt(e.requiredQty ? e.requiredQty : 0);
    //   }
    // });

    var newData = [];

    data.forEach((e)=>{
      if(e.tableData.checked == true || e.tableData.checked ==1 ){
         newData.push({
          id: parseInt(e.detailsid),
          quiltingmasterid: parseInt(e.id),
          productionqty:  parseFloat(e.productionqty).toFixed(3)
         });
      }
    })

    var masterData = {};
    // masterData.id= Id;
    // masterData.buyerid= selectedBuyer.value;
    // masterData.seasonid= selectedSeason.value;
    // masterData.styleid= selectedStyle.value;
    // masterData.operation = selectedOperation.label;
    // masterData.buydate= bulkBuyDateLabel.toString();
    // masterData.color= bulkModel.toString();
    // masterData.po= bulkPO.toString();
    // masterData.machineid= selectedMachine.value;
    // masterData.designid= selectedDesign.value;
    // masterData.length= length?length:0;
    // masterData.width= width?width:0;
    // masterData.layer= layer?layer:0;
    // masterData.remarks= remarks;
    // masterData.productionqty= parseFloat(todayProduction).toFixed(3);
    // masterData.active= 1;
    // masterData.isCheck= 1;
     masterData.detailData = newData;

    var fdata = { ...masterData, ...globalValue };
    
if(newData.length>0  ){
  instance
  .post("quilting/updatequiltingproduction", JSON.stringify(fdata))
  .then((res) => {
    var result = res.data.res;
    if(result){
      var delayInMilliseconds = 1000;
      toast.success("Successfully Requisition Created");
        setTimeout(function () {
          backToList();
        }, delayInMilliseconds);

      
    }else{
      toast.error("Requisition not created")
    }

  })
  .catch((error) => {
  
  });


}else{
  toast.error("Please select a row")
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <input
                     readOnly
                      type="text"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={data[0]?.buyer}
                     
                      ref={register}
                    />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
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
                      name="fromdate"
                      id="fromdate"
                       defaultValue={data[0]?.season}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
                  </label>
                  <div className="col-md-8 ">
                    <input
                    readOnly
                      type="text"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                       defaultValue={data[0]?.style}
                      ref={register}
                    />
                  </div>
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
                      name="fromdate"
                      id="fromdate"
                      defaultValue={data[0]?.operation}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

          
          </div>

        


        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={selectedItemGroup.label + " Details"}
                icons={tableIcons}
                data={data}
       
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: true,
                  filtering: false,
                  exportButton: true,
                  exportAllData: true,
                  paging: false,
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
    
                  maxBodyHeight: 500,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                
              />
            </Grid>
          </Grid>

          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "3px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                       style={{ height: "30px", paddingTop: "5px" }}
                      onClick={postSaveFn}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                         <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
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
        </div>
      )}

    </>
  );
}
export default EditQuiltingProductionEntry;
