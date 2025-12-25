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

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MaterialTransferCreate() {
  const { Id } = useParams();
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
    height: "38px",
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
  const [newData, setNewData] = useState([]);
  // first part
  const [materialDate, setMaterialDate] = useState(null);
  const [trackingNo, setTrackingNo] = useState(null);
  const [requisitionNo, setRequisitionNo] = useState(null);
  const [consignmentNo, setConsignmentNo] = useState(null);

  const [totalReceiveRoll, setTotalReceiveRoll] = useState(0.0);
  const [totalRollYds, setTotalRollYds] = useState(0.0);

  const [supplierData, setSupplierData] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: 0,
  });
  
  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });
  const [gmtSizeModalSetup, setGmtSizeModalSetup] = useState(false);
  const [rollData, setRollData] = useState([]);

  const [itemOption, setItemOption] = useState();
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });

  const [smv, setSmv] = useState(null);
  const [model, setModel] = useState(null);
  const [submitBlock, setSubmitBlock] = useState(false);
  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);


  //**************************** Fabric Requisition
  const [garmentsColorOption, setGarmentsColorOption] = useState([]);
  const [selectedGarmentsColor, setSelectedGarmentsColor] = useState({
    label: "",
    value: 0,
  });
  const [fabricData, setFabricData] = useState([]);
  // const [accessoriesData, setAccessoriesData] = useState([]);

  // const [fillingData, setFillingData] = useState([]);
  const [RequisitionAssignId, setRequisitionAssignId] = useState();
  const [RequisitionAssignIsAccepted, setRequisitionAssignIsAccepted] =
    useState();

  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //   var username = decoded.fullname;

  const [patternStartDate, setPatternStartDate] = useState(null);
  const [patternEndDate, setPatternEndDate] = useState(null);

  //**************************** Image


  useEffect(() => {
    GetByID();
    initialLoadOptions();
  }, []);

  const getRollList = ( data ) => {
    debugger
    console.log(data)
 
    setRollData([]);
    if (
      data.totalRoll > 1 && data.tableData.checked == 1
    ) {
      setGmtSizeModalSetup(true);
   var  addToRoll = [];
      for(var i = 0; i<data.totalRoll; i++){
          addToRoll.push({
            id :0,
            materialreqdetailsid : data.materialreqdetailsid,
            itemgroup: data.itemgroup,
            GarmentsColor: data.GarmentsColor,
            FabricItem: data.FabricItem,
            FabricColor: data.FabricColor,
            receivedYds: data.receivedYds,
            totalRoll: data.totalRoll,
            Consumption: data.Consumption,
            Quantity: data.Quantity,
            RequiredQty: data.RequiredQty,
            ItemUom: data.ItemUom,
            StockType: data.StockType,
            rollNo : '',
            rollLength : null,
            rollWidth : null
            })
      } 

      setRollData(addToRoll)
     
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const addRollToList =()=>{
debugger
    setNewData((newData) => [...rollData, ...newData]);
    setRollData([]);
    setGmtSizeModalSetup(false);
    const index = fabricData.findIndex((item) => rollData[0].MaterialReqDetailsId === item.MaterialReqDetailsId);
    fabricData.splice(index, 1);
  }

  const AddItemToList = () => {
    debugger;

    var datalist = [];
    var finalData = [...fabricData];
    var finalData2 = [...fabricData];
    // if (selectedSupplier.value && trackingNo && materialDate) {
      finalData2.forEach((element) => {
        if (
          element.tableData.checked == true &&
          parseFloat(element.rollLength) > 0 
        ) {
          datalist.push(element);
          setNewData((newData) => [element, ...newData]);
    
          const index = fabricData.findIndex((item) => element.materialreqdetailsid === item.materialreqdetailsid);

          fabricData.splice(index, 1);
        }
      });
      // setNewData((newData) => [datalist, ...newData]);
    
    // } else {
    //   toast.warn("Please select a value and required fields");
    // }
  };



  const postSaveFn = () => {
   
    if (
      trackingNo &&
      selectedSupplier.value &&
      materialDate &&
      newData.length>0     
    ) {
      var masterData = {};
      masterData.id = 0;
      masterData.requisitionid = Id;
      masterData.receiveddate = materialDate;
      masterData.invoiceno = trackingNo;
      masterData.consignmentno = consignmentNo;
      masterData.supplierid = selectedSupplier.value;
      masterData.buydate = selectedBuyDate.label;      
      masterData.detailsData = newData;

      const master = { ...masterData, ...globalValue };

   
      instance
        .post("MaterialsReceive/CreateUpdateMaterialReceive", JSON.stringify(master))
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



  const initialLoadOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
  };

  
  const loadBuyDate = (buyerid, seasonid) => {
    instance
      .post(`MaterialsReceive/get_buydate_by_buyer_season/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}`)
      .then((res) => setBuyDateOption(res.data.res));
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(`MaterialsReceive/get_material_list_reqid/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        setSelectedSample({
          label: result[0].SampleType,
          value: result[0].SampleTypId,
        });
      
        setRequisitionNo(result[0].RequisitionNo);
        setSmv(result[0].smv);
        setModel(result[0].Model);
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedBrand({ label: result[0].brand, value: result[0].BrandId });
        setSelectedYear({ label: result[0].Year, value: result[0].Year });
        setSelectedSeason({
          label: result[0].season,
          value: result[0].SeasonId,
        });
        setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
        setSelectedItem({ label: result[0].ItemName, value: result[0].ItemId });
        setRequisitionAssignId(result[0].RequisitionAssignId);
        setRequisitionAssignIsAccepted(result[0].IsAccepted);

        //Accessorise

        setPatternId(result[0].PatternMasterId);
        setPatternStartDate(result[0].PatternStartDate);
        setPatternEndDate(result[0].PatternEndDate);

        setFabricData(result[0].fabricDetails);
        loadBuyDate(result[0].buyerid,result[0].SeasonId);
        // setAccessoriesData(result[0].accessoriseDetails);
        // setFillingData(result[0].fillingDetails);

        if (result[0].fabricDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].fabricDetails[0].GarmentsColor,
            value: result[0].fabricDetails[0].GarmentsColorId,
          });
        } else if (result[0].accessoriseDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].accessoriseDetails[0].GarmentsColor,
            value: result[0].accessoriseDetails[0].GarmentsColorId,
          });
        } else if (result[0].fillingDetails.length > 0) {
          setSelectedGarmentsColor({
            label: result[0].fillingDetails[0].GarmentsColor,
            value: result[0].fillingDetails[0].GarmentsColorId,
          });
        }
        
      });
  };

  // ********************Accessorise
  var Columns = [
    {
      title: "id",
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
      title: "Fabric Item",
      field: "FabricItem",
    },
    {
      title: "Fabric Color",
      field: "FabricColor",
      width: "500px",
    },
    // {
    //   title: "Received Yds",
    //   field: "VariantType",
    //   filtering:false,
    //   headerStyle: {
    //     minWidth: 200,
    //     maxWidth: 200,
    //     textAlign: "center",
    //     backgroundColor: "#039be5",
    //   },
    //   cellStyle: {
    //     minWidth: 200,
    //     maxWidth: 200,
    //   },
    //   render: (props, olddata) => {
    //     return (
    //       <div>
    //         <input
    //           type="number"
    //           key={props.FabricId}
    //           style={inputStyleTabColumn}
    //           defaultValue={props.receivedYds}
    //           onChange={(e) => {
    //             if (
    //               e.target.value == "" ||
    //               e.target.value == "undefined" ||
    //               e.target.value == undefined
    //             ) {
    //               var value = "";
    //             } else {
    //               value = e.target.value;
    //             }

    //             props.receivedYds = value;
    //             setFabricData((fabricData) => [...fabricData]);
    //           }}
    //         />
    //       </div>
    //     );
    //   },
    // },


    {
      title: "Total Roll",
      field: "totalRoll",
      filtering:false,
      headerStyle: {
        minWidth: 200,
        maxWidth: 200,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 200,
        maxWidth: 200,
      },
      render: (props, olddata) => {
        return (

          <div className="form-row">
            <div className="form-group col-md-6">
                {/* <div className="row"> */}
                <input
                 key={props.materialreqdetailsid}
              type="number"
              style={inputStyleTabColumn}
              defaultValue={props.totalRoll}
              onChange={(e) => {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  value = e.target.value;
                }

                props.totalRoll = parseInt(value);
                setFabricData((fabricData) => [...fabricData]);
              }}
            />
                {/* </div> */}
              </div>

              <div className="form-group col-md-6" >
              {/* <div className="row"> */}
              <button
            className="btn btn-info btn-sm"
            // Style={{}}
            onClick={(e) => {
              getRollList(props);
            }}
          >
            {" "}
            <i className="fa fa-plus"></i>
          </button>
              {/* </div> */}
            </div>

        </div>
        
        );
      },
    },
    {
      title: "Roll No",
      field: "rollNo",
      filtering:false,
      headerStyle: {
        minWidth: 100,
        maxWidth: 100,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 100,
        maxWidth: 100,
      },
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="text"
              key={props.materialreqdetailsid}
              style={inputStyleTabColumn}
              defaultValue={
                props.rollNo == 0 ? "" : props.rollNo
              }
              onChange={(e) => {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  value = e.target.value;
                }

                props.rollNo = e.target.value;
                setFabricData((fabricData) => [...fabricData]);
              }}
            />
          </div>
        );
      },
    },
    {
      title: "Receive Qty",
      field: "rollLength",
      filtering:false,
      headerStyle: {
        minWidth: 100,
        maxWidth: 100,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 100,
        maxWidth: 100,
      },
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              key={props.materialreqdetailsid}
              style={inputStyleTabColumn}
              defaultValue={
                props.rollLength == 0 ? "" : props.rollLength
              }
              onChange={(e) => {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  value = e.target.value;
                }

                props.rollLength = parseFloat(value);
                setFabricData((fabricData) => [...fabricData]);
              }}
            />
          </div>
        );
      },
    },
    {
      title: "Roll Width",
      field: "rollWidth",
      filtering:false,
      headerStyle: {
        minWidth: 100,
        maxWidth: 100,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 100,
        maxWidth: 100,
      },
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              key={props.materialreqdetailsid}
              style={inputStyleTabColumn}
              defaultValue={
                props.rollWidth == 0 ? "" : props.rollWidth
              }
              onChange={(e) => {
                if (
                  e.target.value == "" ||
                  e.target.value == "undefined" ||
                  e.target.value == undefined
                ) {
                  var value = "";
                } else {
                  value = e.target.value;
                }

                props.rollWidth = parseFloat(value);
                setFabricData((fabricData) => [...fabricData]);
              }}
            />
          </div>
        );
      },
    },

    {
      title: "Consumption",
      field: "Consumption",
      filtering:false,
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      filtering:false,
      width: 150,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      filtering:false,
      width: 150,
    },
    {
      title: "UOM",
      field: "ItemUom",
      filtering:false,
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
      filtering:false,
    },

  ];


  var addToListColumns = [
    {
      title: "Item Group",
      field: "itemgroup",
    },
    {
      title: "GMT Color",
      field: "GarmentsColor",
    },
    {
      title: "Fabric Item",
      field: "FabricItem",
    },
    {
      title: "Fabric Color",
      field: "FabricColor",
      width: "500px",
    },
    
    // {
    //   title: "Total Roll",
    //   field: "totalRoll",     
    // },
    {
      title: "Roll No",
      field: "rollNo",     
    },
    {
      title: "Roll Length",
      field: "rollLength",    
    },
    {
      title: "Roll Width",
      field: "rollWidth",     
    },

    {
      title: "Consumption",
      field: "Consumption",
      filtering:false,
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      filtering:false,
      width: 150,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      filtering:false,
      width: 150,
    },
    {
      title: "UOM",
      field: "ItemUom",
      filtering:false,
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },

  ];


  var rollcolumns = [
    {
      title: "SL",
      field: "sl",
      hidden: "true",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Roll No",
      field: "rollNo",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.rollNo}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.rollNo = e.target.value;
              setRollData((rollData) => [...rollData]);
            }}
          />
        );
      },
    },

    {
      title: "Roll in (Yds)",
      field: "rollLength",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.rollLength}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.rollLength = e.target.value;
              setRollData((rollData) => [...rollData]);
            }}
          />
        );
      },
    },
    {
      title: "Roll Width",
      field: "rollWidth",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.rollWidth}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.rollWidth = e.target.value;
              setRollData((rollData) => [...rollData]);
            }}
          />
        );
      },
    },
    
  ];
 

  const backToList = () => {
    history.goBack();
    reset();
  };

  const resetForm = (e) => {
          setSelectedSupplier({value:0, label:""});
          setSelectedBuyDate({value:0, label:""});
          setTrackingNo("");
          setConsignmentNo("");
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
            {/* <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="requisitionDate"
                    // value={requisitionDate}
                    defaultValue={requisitionDate}
                    onChange={(e) => {
                      setRequisitionDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div> */}
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    value={requisitionNo}
                    defaultValue={requisitionNo}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
           
          
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-2 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                  
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle([]);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                          isDisabled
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
                  <label className="col-md-4  control-label">Season:</label>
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
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
                      isDisabled
                    />
                  </div>
                </div>
              </div>
            </div>
            
           
          
          </div>
          <div className="form-row pt-1">
          <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style :</label>

                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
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
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Receive Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="date"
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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">AWB/Invoice No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="trackingNo"
                    value={trackingNo}
                    defaultValue={trackingNo}
                    onChange={(e) => {
                      setTrackingNo(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
           
          
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Consignment No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    
                    type="text"
                    style={inputStyle}
                    name="consignmentNo"
                    value={consignmentNo}
                    defaultValue={consignmentNo}
                    onChange={(e) => {
                      setConsignmentNo(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

          </div>
         
          <div className="form-row pt-1">
          <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Supplier:</label>
                  </div>
                  <div className="col-md-8 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={supplierData}
                          onChange={(e) => {
                            setSelectedSupplier({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSupplier.value,
                            label: selectedSupplier.label,
                          }}
                        />
                      )}
                      name="supplierid"
                      control={control}
                      ref={register({ required: true })}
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
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buydateOption}
                          onChange={(e) => {
                            setSelectedBuyDate({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedBuyDate.value,
                            label: selectedBuyDate.label,
                          }}
                        />
                      )}
                      name="buydate"
                      control={control}
                      ref={register({ required: true })}
                    />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right">
             
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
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

              {/* <div className="form-group pull-right col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Item Group:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemGroupData}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedItemGroup({
                              label: e.label,
                              value: e.value,
                            });

                            
                          }}
                          value={{
                            value: selectedItemGroup.value,
                            label: selectedItemGroup.label,
                          }}
                        
                        />
                      )}
                      name="itemgroup"
                      control={control}
                    />
                  </div>
                </div>
              </div> */}
           
          
              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      PDM/Item Code:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={itemOption}
                            onChange={(e) => {
                             
                              setSelectedItem({
                                label: e.label,
                                value: e.value,
                              });
                             
                            }}
                            value={{
                              value: selectedItem.value,
                              label: selectedItem.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div> */}

          </div>

        </div>
        <div className="form-row pt-2">
          <div
            className="form-group col-md-12"
            style={{ borderRight: "2px solid black" }}
          >
           
                <div className="form-group col-md-12">
                  {fabricData.length > 0 && (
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
                              filtering: true,
                              selection: true,
                              search: false,
                              toolbar: false,
                              paging: false,
                              headerStyle: {
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                color: "#fff",
                                height: 20,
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
                                padding: 2,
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
                  )}
                </div>  
                <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                     onClick={AddItemToList}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Add to List
                  </button>              
                 
                </div>
              </div>
            </div>
          </div>      
          </div>
        </div>


        {newData.length > 0 && (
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
                            columns={addToListColumns}
                            data={newData}
                            style={{
                              boxShadow: "none",
                              whiteSpace: "pre",
                              overflowY: "auto",
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                            }}
                            options={{
                              filtering: false,
                              selection: false,
                              search: false,
                              toolbar: false,
                              paging: false,
                              headerStyle: {
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                color: "#fff",
                                height: 20,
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
                                padding: 2,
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


                      <div>
            <div className="form-row">
              <div
                className="form-group col-md-8 "
                style={{ height: "40px", backgroundColor: "#1a8cff" }}
              >
                <div
                  className="pull-left"
                  style={{
                    marginRight: "1.5em",
                    marginTop: "10px",
                    height: "25px",
                    fontSize: "15px",
                    color: "White",
                    fontWeight: "bolder",
                  }}
                >
                  <label style={{ marginLeft: "40px" }}>
                    {" "}
                    Total Roll: {totalReceiveRoll}
                  </label>
                  <label style={{ marginLeft: "120px" }}>
                    {" "}
                    Total Roll in (yds): {totalRollYds}
                  </label>             
                </div>
              </div>
              <div className="form-group col-md-4">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                     onClick={postSaveFn}

                    // disabled={planned === 0 ? false : true}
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
          </div>
        </div>
        )}
      </div>

      <React.Fragment>
        <Modal
          show={gmtSizeModalSetup}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setGmtSizeModalSetup(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Roll Length and Width</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={rollcolumns}
                  title={"Detail List"}
                  icons={tableIcons}
                  data={rollData}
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
                    showTitle: false,
                    toolbar: false,
                    search: false,
                    paging: false,

                    headerStyle: {
                      position: "static",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",

                      height: 10,
                      width: 10,
                      fontSize: "12px",
                      overflow: "hidden",
                      textAlign: "center",
                    },
                    cellStyle: {
                      color: "#000000",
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
                    maxBodyHeight: "2000px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
               
                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary"  onClick={addRollToList} >
           
              Add Roll to List
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setGmtSizeModalSetup(false)}
            >
              Close
            </Button>

            <Button variant="danger">Reset</Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default MaterialTransferCreate;
