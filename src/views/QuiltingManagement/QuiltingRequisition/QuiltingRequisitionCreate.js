import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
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

function QuiltingRequisitionCreate() {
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

  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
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

  const [totalBalance, setTotalBalance] = useState(0);
  const [orderQty, setOrderQty] = useState(null);
  const [totalReqYds, setTotalReqYds] = useState(null);
  const [cuttingQty, setCuttingQty] = useState(null);
  const [totalCuttingQty, setTotalCuttingQty] = useState(null);
  const [totalCuttingQtyCal, setTotalCuttingQtyCal] = useState(null);
  const [balanceQty, setBalanceQty] = useState(null);
  const [requisiNo, setRequisiNo] = useState(null);
  const [length, setLength] = useState(null);
  const [width, setWidth] = useState(null);
  const [manRequisiNo, setManRequisiNo] = useState(null);
  const [consignmentNo, setConsignmentNo] = useState(null);
  const [patternNo, setPatternNo] = useState(null);

  const [checkValidated, setCheckValidated] = useState(false);

  const [data, setData] = useState([]);

  useEffect(() => {
    loadBuyerOptions();
    loadItemGroupOptions();
    onChangeValidateFn();
    loadCompany();
    loadDesign();
  }, []);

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


  const getinventorydata = () => {
    setData([]);
    var buydate = 1
    if(selectedBuyer.value == 1 &&  bulkBuyDateLabel !="0"){
      buydate = 0 
    }else if(selectedBuyer.value != 1){
      buydate = 0 
    }else{
      buydate = 1
    }

    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.label &&
      selectedCompany.value &&
      selectedOperation.value &&
      bulkModel
    ) {
      get_quilting_reqNo();

      instance
        .post(
          `quilting/get_inventory_for_requisition/${
            encodeURIComponent(selectedBuyer.value)}/${
             encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(selectedStyle.label)}/${
               encodeURIComponent(bulkPO)}/${
                encodeURIComponent(bulkModel)}/${
                  encodeURIComponent(bulkBuyDateLabel)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            result.forEach((element) => {
              element.demandQty = cuttingQty;
            });

            setData(result);
          } else {
            toast.warn("No Data Found");
          }

        });
    } else {
      toast.warning("Please Enter all the required fields");
      setSelectedItemGroup({ label: "", value: "" });
    }
  };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(`Grn/get_buydate/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(season)}/${
          encodeURIComponent(style)}`)
      .then((res) => setBuyDateOption(res.data.res));

    setData([]);
  };

  const handleChangeOrderPo = (styleValue, ordergroupValue, poVal) => {
    debugger;
    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `Grn/get_gmt_size_for_model/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(styleValue)}/${
                ordergroupValue == "" ? 
                encodeURIComponent("0") :
                encodeURIComponent( ordergroupValue)}/${
                  poVal == "" ?
                  encodeURIComponent("0") : 
                  encodeURIComponent(poVal)}/${
                   encodeURIComponent("0")}`
      )
      .then((res) => setModelOption(res.data.res));
  };




  const handleChangeOrderGMT = (style, po, color, buydate, operation) => {
    debugger;



if(operation =='' || operation == undefined){
   toast.error("Please select an Operation")
}else{
  
  // setOrderQty(0);
  instance.post(
    `quilting/get_orderqty_for_requisition/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(style.toString())}/${
                encodeURIComponent(po?po:"0")}/${
                  encodeURIComponent(color?color:"0")}/${
                   encodeURIComponent(buydate?buydate:"0")}/${
                   encodeURIComponent(operation)}`
    // JSON.stringify({
     
    //   buyer: selectedBuyer.value.toString(),
    //   season: selectedSeason.value.toString(),
    //   style: style.toString(),
    //   po: po,
    //   color: color,
    //   buydate: buydate,
    //   operation : operation,
      
    // })
  ) .then((res) => {
    var result = JSON.parse(res.data.res);
    setOrderQty(result[0].orderQty == null ? 0 : result[0].orderQty);
    setCuttingQty(0);
    setTotalCuttingQty(res.data.res == null ? null : result[0].totalCut);
    setTotalCuttingQtyCal(res.data.res == null ? null : result[0].totalCut);
    setBalanceQty(
      (result[0].orderQty == null ? 0 : result[0].orderQty) -
        result[0].totalCut
    );
  });

}

  
  };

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
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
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
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);
    setSelectedOperation({ label: "", value: 0 });

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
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
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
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
        `Common/GetDropDownPOByStore/${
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
      width:"5px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "Item Name",
      field: "itemname",
    },

    {
      title: "Item / PDM Code",
      field: "pdmcode",
    },

    {
      title: "Item Color",
      field: "itemcolorname",
    },
    {
      title: "Available Yds",
      field: "available",
    },

    {
      title: "Pre. Req",
      field: "previousrequisition",
    },
    {
      title: "Pre. Received",
      field: "previousreceived",
    },
    {
      title: "Email Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.emailqty}
            min="0"
            step="1"
            onChange={(e) => {
              props.emailqty =  e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Take Qty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.quiltingqty}
            min="0"
            step="1"
            onChange={(e) => {
              debugger
              if( ( (parseInt(e.target.value)<= parseInt(props.available)) && (parseInt(e.target.value) <= parseInt(props.emailqty)))){
                props.quiltingqty = e.target.value;
               props.reqqty = e.target.value;
              }else{
                toast.error("You do not have available balance");
                e.target.value = props.available;
                props.quiltingqty = props.available;
                props.reqqty = props.available;
              }
             
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    
    {
      title: "Required Qty(yds)",
      field: "requiredQty",
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="number"
            style={inputStyle}
            value={props.reqqty}
            min="0"
            step="1"
          />
        );
      },
    },
    
    // {
    //   title: "Consumption",
    //   field: "consumption",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         value={props.consumption}
    //         min="0"
    //         step="1"
    //         onChange={(e) => {
    //           data.forEach((element) => {
    //             if (element.tableData.id === props.tableData.id) {
    //               if (
    //                 element.available >=
    //                 parseFloat(e.target.value == "" ? 0 : e.target.value) *
    //                   props.cuttingQty
    //               ) {
    //                 element.consumption = parseFloat(
    //                   e.target.value == "" ? null : e.target.value
    //                 );
    //                 element.requiredQty =
    //                   parseFloat(e.target.value == "" ? null : e.target.value) *
    //                   props.cuttingQty;
    //               } else {
    //                 element.consumption = null;
    //                 element.requiredQty = 0;
    //                 toast.error("You don't have available qty");
    //               }
    //             }
    //           });
    //           setData((data) => [...data]);
    //         }}
    //       />
    //     );
    //   },
    // },

   
   
  ];


  const resetForm = () => {
    setData([]);
    setSelectedCompany({ label: "", value: 0 });
    setManRequisiNo("");
    setConsignmentNo("");
    setPatternNo("");
    setRequisiNo("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });
    setOperationValue([]);
    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);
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
    setSelectedOperation({ label: "", value: 0 });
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
      if(e.tableData.checked == true && parseInt(e.emailqty) > 0 && parseInt(e.reqqty) >0 ){
        newData.push(e);
      }
    })

    var masterData = {};
    masterData.id= 0;
    masterData.requisitionno= requisiNo;
    masterData.buyerid= selectedBuyer.value;
    masterData.seasonid= selectedSeason.value;
    masterData.styleid= selectedStyle.value;
    masterData.operation = selectedOperation.label;
    masterData.po= bulkPO.toString();
    masterData.color= bulkModel.toString();
    masterData.buydate= bulkBuyDateLabel.toString();
    masterData.totalquiltingqty= totalReqYds?totalReqYds:0;
    masterData.companyid= selectedCompany.value;
    masterData.orderqty= parseInt(orderQty);
    masterData.active= 1;
    masterData.isCheck= 1;
    masterData.detailData = newData;

    var fdata = { ...masterData, ...globalValue };
    
if(newData.length>0 && bulkModel.toString() && totalReqYds ){
  instance
  .post("quilting/CreateUpdateMaster", JSON.stringify(fdata))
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
  toast.error("Please select all the required fields")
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Company:</label>
                  <div className="col-md-8 ">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);
                          loadBuyerOptions();
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
               </div>
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                          onChangeValidateFn(
                            e.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            selectedItemColor.value
                          );
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={data.length > 0 && true}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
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
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(e.value);
                            getBuyDate(e.value, "0");
                            onChangeValidateFn(
                              selectedBuyer.value,
                              e.value,
                              selectedItemGroup.value,
                              selectedItemCategory.value,
                              selectedItem.value,
                              selectedItemColor.value
                            );
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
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
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeStyle(
                              e.value
                            );
                            getBuyDate(selectedSeason.value, e.label);

                            handleChangeOrderGroup(e.value, "0");
                            handleChangeOrderPo(e.value, "0", "0");
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}

                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

          

           
          </div>
          <div className="form-row pt-2">

          <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeOrderGMT(
                                selectedStyle.value,
                                "0",
                                "0",
                                "0",
                                val.value,
                              ),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>


        <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">PO:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        isDisabled={data.length > 0 && true}
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={pOOption ? pOOption : []}
                        value={selectedPO}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedPO(e);
                            var poVal = BulkDataToStringFn(e, "value");
                            setBulkPO(poVal);
                            handleChangeOrderPo(
                              selectedStyle.value,
                              "0",
                              poVal
                            );
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              poVal,
                              "0",
                              "0",
                              selectedOperation.value,
                            );
            
                            setSelectedBuyDate([]);
                          } else {
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              "0",
                              "0",
                              "0",
                              selectedOperation.value,
                            );
                            handleChangeOrderPo(
                              selectedStyle.value,
                              "0",
                              poVal
                            );
                            setSelectedPO([]);
                            setBulkPO("0");
                           
                            setSelectedBuyDate([]);
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Model/Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isDisabled={data.length > 0 && true}
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={modelOption ? modelOption : []}
                        value={selectedModel}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            debugger;
                            setSelectedModel(e);
                            var modelVal = e.label;
                            setSelectedBuyDate([]);
                            setBulkModel(modelVal);
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              
                              bulkPO,
                              modelVal,
                              "0",
                              selectedOperation.value,
                            );

                        
                            setSelectedItemGMT([]);
                          } else {
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              bulkPO,
                              "0",
                              "0",
                              selectedOperation.value,
                            );
                    
                            setSelectedBuyDate([]);
                            setSelectedModel([]);
                            setBulkModel("0");
                            setSelectedItemGMT([]);
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Buy Date:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          // isMulti
                          isDisabled={data.length > 0 && true}
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={buydateOption ? buydateOption : []}
                          value={selectedBuyDate}
                          components={animatedComponents}
                          styles={{
                            clearIndicator: ClearIndicatorStyles,
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                          onChange={(e) => {
                            if (e) {
                              debugger;
                              setSelectedBuyDate(e);
                              // var buydateGrp = BulkDataToStringFn(e, "value");
                              // var buydateLbl = BulkDataToStringFn(e, "label");
                              var buydateGrp = e.label;;
                              var buydateLbl = e.label;;
                              setBulkBuyDate(buydateGrp);
                              setBulkBuyDateLabel(buydateLbl);
                              handleChangeOrderGMT(
                                selectedStyle.value,
                               
                                bulkPO,
                                bulkModel,
                                buydateLbl,
                                selectedOperation.value,
                              );
                              setData([]);
                            } else {
                              handleChangeOrderGMT(
                                selectedStyle.value,
                                bulkPO,
                                bulkModel,
                                "0",
                                selectedOperation.value,
                              );
                              // setOrderQty(0);
                              setBulkBuyDate("0");
                              setBulkBuyDateLabel("0");
                              setSelectedBuyDate([]);
                              setData([]);
                            }
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            
           
          

          </div>
          <div className="form-row pt-2">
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Total Req. (Yds):</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="totalReqYds"
                    min="0"
                    step="1"
                    value={totalReqYds}
                    onChange={(e)=>{
                      setTotalReqYds(e.target.value);
                    }}
                    ref={register}
                    
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Cutting Gmt.:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly={data.length > 0 && true}
                    type="number"
                    style={inputStyle}
                    value={cuttingQty}
   
                    onChange={(e) => {
                      debugger;
                      setCuttingQty(
                        parseInt(e.target.value == "" ? 0 : e.target.value)
                      );
                      setTotalCuttingQty(
                        parseInt(
                          totalCuttingQty == null ? 0 : totalCuttingQty
                        ) +
                          parseInt(
                            e.target.value == null || e.target.value == ""
                              ? 0
                              : e.target.value
                          ) -
                          parseInt(
                            cuttingQty == null || cuttingQty == ""
                              ? 0
                              : cuttingQty
                          )
                      );
                      setBalanceQty(
                        parseInt(orderQty == null ? 0 : orderQty) -
                          (parseInt(
                            totalCuttingQty == null ? 0 : totalCuttingQty
                          ) +
                            parseInt(
                              e.target.value == null || e.target.value == ""
                                ? 0
                                : e.target.value
                            ) -
                            parseInt(
                              cuttingQty == null || cuttingQty == ""
                                ? 0
                                : cuttingQty
                            ))
                      );
                    }}
                  />
                </div>
              </div>
            </div> */}

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Total Cutting Gmt.:</label>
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
                  <label className="control-label">Balance Gmt.:</label>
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

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Pattern No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="patternNo"
                    value={patternNo}
                    ref={register}
                    onChange={(e) => {
                      setPatternNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div> */}

        

            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Design:</label>
                  <div className="col-md-8 ">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={designOption}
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
                    name="design"
                    control={control}
                  />
               </div>
                </div>
              </div>
            </div> */}

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Length:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="length"
                    min="0"
                    step="1"
                    value={length}
                    onChange={(e)=>{
                      setLength(e.target.value);
                    }}
                    ref={register}
                    
                  />
                </div>
              </div>
            </div> */}

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Width:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="width"
                    min="0"
                    step="1"
                    value={width}
                    onChange={(e)=>{
                      setWidth(e.target.value);
                    }}
                    ref={register}
                    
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
              <div className="pull-left">
                <button
                  className="btn btn-primary"
                  disabled={data && data.length > 0}
                  style={{ height: "30px", paddingTop: "5px" }}
                  onClick={getinventorydata}
                >
                  <i className="fa fa-search"> </i> Find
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

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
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
                    padding:"0px",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    padding:"0px",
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
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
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
        </div>
      )}

    </>
  );
}
export default QuiltingRequisitionCreate;
