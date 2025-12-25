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
import debounce from 'debounce-promise';
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MaterialBomCreate() {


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
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );


  const globalValue = useContext(GlobalValue);

  // first part
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [sampleBomNo, setIsSampleBomNo] = useState("");
  const [uniqueData, setUniqueData] = useState([]);
  const [gridDetailData, setGridDetailData] = useState([]);


  const [smpRequisitionOption, setSmpRequisitionOption] = useState([]);
  const [selectedSmpRequisition, setSelectedSmpRequisition] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [issueMasterId, setIssueMasterId] = useState(0);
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

  const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
  const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({
    label: "",
    value: 0,
  });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [selectedRows, setSelectedRows] = useState([]);


  const handleRowSelection = (rows) => {
    debugger
    setSelectedRows(rows);
  };


  //**************************** Image


  useEffect(() => {
    loadSampleRequisition();
    loadBuyerOptions();
    loadYear();
  }, []);


  const postSave = async () => {
    debugger
var postData = [];

if (gridDetailData.some(val => val.tableData.checked == true && val.inputConsumption <= 0 )) {
      
  toast.error("Fill All Selected Items Consumption !");
  return
}

    gridDetailData.forEach((e)=>{
      if(e.tableData.checked == true && e.inputConsumption>0 ){
        postData.push(e);
      }
    })

  
    setIsSubmitDisable(true);
    // if (selectedRows.some(val => val.inputConsumption <= 0)) {
    //   if (gridDetailData.some(val => val.inputConsumption <= 0)) {
      
    //   toast.error("Fill All Selected Items Consumption !");
    // } else 
    
    if (
    
      selectedBuyer.value &&
      selectedYear.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedR3ColorCode.label &&
      selectedColor.value &&
      // selectedRows.length > 0
      postData.length > 0
    ) {

      var masterData = {};
      masterData.id = issueMasterId;
      masterData.samplereqid = selectedSmpRequisition.value?selectedSmpRequisition.value:0;
      masterData.buyerid = selectedBuyer.value;
      masterData.brandid = selectedBrand.value ? selectedBrand.value : 0;
      masterData.yearid = selectedYear.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.r3code = selectedR3ColorCode.label;
      masterData.colorid = selectedColor.value;
      masterData.detailsData = postData;

      const master = { ...masterData, ...globalValue };

      console.log(master);

      await instance
        .post("MaterialsReceive/SampleMaterialBomCreate", JSON.stringify(master))
        .then((res) => {
          if (res.data.res) {
            toast.success(res.data.res);
            //resetForm();
            setIssueMasterId(0);
            setGridDetailData([]);
            setUniqueData([]);
            setSelectedRows([]);
            loadDetailsData(
              selectedBuyer.value,
              selectedBrand.value ? selectedBrand.value : '0',
              selectedYear.value,
              selectedSeason.value,
              selectedStyle.value,
              selectedR3ColorCode.label,
              selectedColor.value,
              selectedSmpRequisition.value
            )
          } else {
            toast.error("Something Went wrong !");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please Select Minimun One Row !");
    }
    setIsSubmitDisable(false);
  };



  // ********************Accessorise



  var addToListColumns = [

    // {
    //   title: "Item Group",
    //   field: "itemname",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    {
      title: "Item Category",
      field: "itemcategoryname",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Item Type",
      field: "itemtype",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "DSM Code",
      field: "dsmcode",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Placement/Part",
      field: "placement_partname",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "fabric_model_pdm_sundrisecode",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "(F/A/T)Item/Color/ Panton Code",
      field: "fabitem_color_pantoncode",
      width: "200px",
      paddingLeft: "5px"
    },
   
    {
      title: "Fab. Grid value/Color Name",
      field: "fabgridvalue_colorname",
      width: "200px",
      paddingLeft: "5px"
    },


    {
      title: "Component/ Description",
      field: "component_description",
      width: "200px",
      paddingLeft: "5px"
    },

    // {
    //   title: "Consumption",
    //   field: "consumption",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    {
      title: "Sample Qty",
      field: "sampleQty",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Consumption",
      field: "inputConsumption",
      width: "200px",
      paddingLeft: "5px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.inputConsumption}
            key={props.materialcollectiondetailsid}
            onChange={(e) => {
              if (e.target.value < 0) {
                toast.error("Consumption can't be Less then 0 !");
                props.inputConsumption = "";
              } else {
                const updatedData = gridDetailData.map(item =>
                  item.sl === props.sl
                    ? { ...item, inputConsumption: e.target.value, requiredQty: parseFloat(parseFloat(e.target.value) * parseFloat(props.sampleQty)).toFixed(2) } // Example update logic
                    : item
                );
                setGridDetailData(updatedData);
                setSelectedRows(updatedData.filter(val => selectedRows.some(item => item.sl === val.sl)));
              }
            }}
          />
        );
      },
    },
    {
      title: "Required Qty",
      field: "requiredQty",
      width: "200px",
      paddingLeft: "5px",
      filtering: false
    },

    {
      title: "UOM",
      field: "uom",
      width: "200px",
      paddingLeft: "5px"
    },
    // {
    //   title: "Available Qty",
    //   field: "availableQty",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    // {
    //   title: "Available Roll",
    //   field: "availableRoll",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    // {
    //   title: "RCV Qty",
    //   field: "receiveqty",
    //   width: "200px",
    //   paddingLeft: "5px",
    //   filtering: false,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         defaultValue={props.receiveqty}
    //         key={props.materialcollectiondetailsid}
    //         min="0"
    //         onChange={(e) => {
    //           props.receiveqty = parseFloat(e.target.value);
    //         }}
    //       />
    //     );
    //   },
    // },
    // {
    //   title: "Issue Qty",
    //   field: "sampleQty",
    //   width: "200px",
    //   paddingLeft: "5px",
    //   filtering: false,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         value={props.sampleQty}
    //         key={props.materialcollectiondetailsid}
    //         min={0}
    //         max={props.requiredQty}
    //         onChange={(e) => {
    //           if (e.target.value > props.requiredQty) {
    //             toast.error("Issue Qty can't be Greater then Required Qty !");
    //             props.sampleQty = "";
    //           } else {
    //             props.sampleQty = e.target.value;
    //           }
    //         }}
    //       />
    //     );
    //   },
    // },

    // {
    //   title: "Size List",
    //   field: "sizelist",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    {
      title: "Comments/ Remarks",
      field: "remarks",
      width: "200px",
      paddingLeft: "5px"
    }
  ];

  // const RequiredQty = ({ props }) => {
  //   const [requiredQty, setRequiredQty] = useState(props.sampleQty * props.inputConsumption);
  //   console.log(requiredQty);
  //   props.requiredQty = props.sampleQty * props.inputConsumption;
  //   return (
  //     <p>{requiredQty}</p>
  //   );
  // }

  // const InputField = ({ props }) => {
  //   const [sampleQty, setIssueQty] = useState(props.sampleQty);
  //   return (
  //     <input
  //       type="number"
  //       style={inputStyle}
  //       value={sampleQty}
  //       key={props.materialcollectiondetailsid}
  //       min="0"
  //       step="1"
  //       max={props.requiredQty}
  //       onChange={(e) => {
  //         if (e.target.value > props.requiredQty) {
  //           toast.error("Issue Qty can't be Greater then Required Qty !");
  //           props.sampleQty = "";
  //           setIssueQty("");
  //         } else if (e.target.value < 0) {
  //           toast.error("Issue Qty can't be Less then 0 !");
  //           props.sampleQty = "";
  //           setIssueQty("");
  //         } else {
  //           props.sampleQty = e.target.value;
  //           setIssueQty(e.target.value);
  //         }
  //       }}
  //     />
  //   );
  // }

  const backToList = () => {
    history.goBack();
    reset();
  };

  const resetForm = () => {
    setSelectedSeason({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedBrand({ label: "", value: "" });
    setBrandOption([]);
    setSelectedStyle([]);
    setStyleOption([]);
    setSelectedR3ColorCode({ label: "", value: "" });
    setR3ColorCodeOption([]);
    setSelectedColor({ label: "", value: "" });
    setColorOption([]);
    setIssueMasterId(0);
    setGridDetailData([]);
    setSelectedRows([]);
    setUniqueData([]);

  }


  function debounce(func, timeout = 500) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        func.apply(this, args);
      }, timeout);
    };
  }
  const processChange = debounce((inputValue) => loadSampleRequisition("0", "0", "0", "0", "0", "0", inputValue));


  // function loadSampleRequisition(buyerid = "0", brandid = "0", yearid = "0", seasonid = "0", styleid = "0", colorid = "0", searchtxt = "0") {
   
    function loadSampleRequisition(buyerid, brandid, yearid, seasonid, styleid, colorid, searchtxt) {
    instance
      .post(`sample/get_sample_requisition_list/${encodeURIComponent(buyerid)}
      /${encodeURIComponent(brandid)}/${encodeURIComponent(yearid)}
      /${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}
      /${encodeURIComponent(colorid)}/${encodeURIComponent(searchtxt)}`)
      .then((res) => {
        if (res.data.res)
          setSmpRequisitionOption(JSON.parse(res.data.res));
      });
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => {
        setBuyerOption(res.data.res)

      });

  };

  const handleChangeBuyer = (buyer, year) => {
    var buyer = buyer;
    var year = year;
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(buyer)}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadYear = () => {
    // var currentYear = new Date().getFullYear();
    var currentYear = new Date().getFullYear();
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
       var details = res.data.res;
      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      setSelectedYear({ label: currentYear, value: yearVal });
    });
  };

  const handleChangeSeason = (buyer, brand, season, sampletype) => {

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(sampletype)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };


  const loadR3ColorCode = (buyer, season, style, search) => {

    instance
      .post(
        `materialcollection/get_gmtr3_colorcode/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => setR3ColorCodeOption(res.data.res));
  };

  const loadGmtColor = (buyerid, brandid, yearid, seasonid, styleid, r3code) => {
    instance
      .post(`materialcollection/get_sample_requisition_color/${encodeURIComponent(buyerid)}/${encodeURIComponent(brandid)}/${encodeURIComponent(yearid)}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}/${encodeURIComponent(r3code)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };



  const loadDetailsData = (buyerid, brandid, yearid, seasonid, styleid, r3code, colorid, smpReq) => {

    if (buyerid && yearid && seasonid && styleid && r3code && colorid) {
      instance
        .post(`MaterialsReceive/get_material_bom_create_list/${encodeURIComponent(buyerid)}/${encodeURIComponent(brandid)}/${encodeURIComponent(yearid)}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}/${encodeURIComponent(r3code)}/${encodeURIComponent(colorid)}/${encodeURIComponent(smpReq)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          setIssueMasterId(result[0].issueMasterId);
          setIsSampleBomNo(result[0].smpBomNo);
          var detailsData = result[0].detailsdata;
          const unique = detailsData.filter((elem, index) => detailsData.findIndex(obj => obj.itemname == elem.itemname) == index);
          var sortData = unique.sort((a, b) => a.itemid - b.itemid);
          setUniqueData([...sortData]);
          setGridDetailData(detailsData);
        });
    } else {
      toast.error("Please select all the required fields")
    }


  }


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

          {/*  <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Requisition No:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={smpRequisitionOption}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        onChange={(e) => {

                          loadBrand(e.BuyerId);
                          handleChangeBuyer(e.BuyerId, selectedYear.label);
                          handleChangeSeason(e.BuyerId, e.BrandId, e.SeasonId, 0);
                          loadR3ColorCode(e.BuyerId, e.SeasonId, e.StyleId, "0");

                          setSelectedSmpRequisition({ label: e.label, value: e.value });
                          setSelectedBuyer({ label: e.BuyerName, value: e.BuyerId });
                          setSelectedBrand({ label: e.BrandName, value: e.BrandId });
                          setSelectedSeason({ label: e.SeasonName, value: e.SeasonId });
                          setSelectedStyle({ label: e.StyleName, value: e.StyleId });
                          setSelectedYear({ label: e.Year, value: e.YearId });

                        }}
                        onInputChange={(inputValue) => {
                          inputValue = inputValue ? inputValue : "0";
                          processChange(inputValue);
                        }}
                        value={{
                          value: selectedSmpRequisition.value,
                          label: selectedSmpRequisition.label,
                        }}

                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div> */}


            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        onChange={(e) => {
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle([]);
                          setStyleOption([]);
                          setSelectedR3ColorCode({ label: "", value: 0 });
                          setR3ColorCodeOption([]);
                          setSelectedColor({ label: "", value: 0 });
                          setColorOption([]);
                          setSelectedBrand({ label: "", value: 0 });
                          setBrandOption([]);

                          handleChangeBuyer(e.value, selectedYear.label);
                          loadBrand(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });

                          setSelectedSmpRequisition({ label: "", value: 0 });
                          loadSampleRequisition(e.value, "0", "0", "0", "0", "0", "0");
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}

                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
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

                          setSelectedSmpRequisition({ label: "", value: 0 });
                          loadSampleRequisition(selectedBuyer.value, e.value, "0", "0", "0", "0", "0");
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}

                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                  // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>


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
                            setSelectedSeason({ label: "", value: 0 });
                            setSelectedStyle([]);
                            setStyleOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });
                            setR3ColorCodeOption([]);
                            setSelectedColor({ label: "", value: 0 });
                            setColorOption([]);

                            handleChangeBuyer(selectedBuyer.value, e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });

                            //setSelectedSmpRequisition({ label: "", value: 0 });
                            //loadSampleRequisition(selectedBuyer.value, selectedBrand.value, e.value, "0", "0", "0", "0");
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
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
                            setSelectedStyle([]);
                            setStyleOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });
                            setR3ColorCodeOption([]);
                            setSelectedColor({ label: "", value: 0 });
                            setColorOption([]);

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });

                            handleChangeSeason(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              e.value,
                              0
                            );
                            setSelectedSmpRequisition({ label: "", value: 0 });
                            loadSampleRequisition(selectedBuyer.value, selectedBrand.value, selectedYear.value, e.value, "0", "0", "0");
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}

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
                  <label className="col-md-4  control-label required">Style :</label>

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
                            loadR3ColorCode(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e.value,
                              "0"
                            );
                            setSelectedR3ColorCode({ label: "", value: 0 });
                            setR3ColorCodeOption([]);
                            setSelectedColor({ label: "", value: 0 });
                            setColorOption([]);
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedSmpRequisition({ label: "", value: 0 });
                            loadSampleRequisition(selectedBuyer.value, selectedBrand.value, selectedYear.value, selectedSeason.value, e.value, "0", "0");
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

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Model/Color Code:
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
                          options={r3ColorCodeOption}
                          onChange={(e) => {
                            loadGmtColor(selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : '0',
                              selectedYear.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              e.label
                            );
                            setSelectedColor({ label: "", value: 0 });
                            setColorOption([]);
                            setSelectedR3ColorCode({
                              label: e.label,
                              value: e.value,
                            });

                          }}
                          value={{
                            value: selectedR3ColorCode.value,
                            label: selectedR3ColorCode.label,
                          }}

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
                    Color Name:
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
                          options={colorOption}
                          onChange={(e) => {
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });

                            loadSampleRequisition(selectedBuyer.value, selectedBrand.value, selectedYear.value, selectedSeason.value, selectedColor.value, e.value, "0");
                          }}
                          value={{
                            value: selectedColor.value,
                            label: selectedColor.label,
                          }}

                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-left">
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIssueMasterId(0);
                    setGridDetailData([]);
                    setUniqueData([]);
                    setSelectedRows([]);
                    loadDetailsData(
                      selectedBuyer.value,
                      selectedBrand.value ? selectedBrand.value : '0',
                      selectedYear.value,
                      selectedSeason.value,
                      selectedStyle.value,
                      selectedR3ColorCode.label,
                      selectedColor.value,
                      selectedSmpRequisition.value?selectedSmpRequisition.value:0
                    );
                  }
                  }
                >
                  <i className="fa fa-search"> </i> Find
                </button>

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

            <div className="form-group col-md-3">
              {uniqueData.length > 0 &&
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Sample Bom No:
                    </label>
                    <div className="col-md-8 ">
                      <input
                        readOnly
                        style={{ borderColor: "yellow" }}
                        control={control}
                        type="text"
                        value={sampleBomNo}
                      />
                    </div>
                  </div>
                </div>
              }
            </div>


            

          </div>

        </div>

        {uniqueData.length > 0 ? (

          uniqueData.map((element, idx, arr) => {
            return (
              <div className="form-group col-md-12" style={{ borderTop: "5px solid black", paddingTop: "10px" }}>
                <h2>{element.itemname}</h2>
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable

                        icons={tableIcons}
                        columns={addToListColumns}
                        data={gridDetailData.filter((c) => c.itemname == element.itemname)}
                        onSelectionChange={(rows) => handleRowSelection(rows)}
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

                          // width: "600px",
                          // maxBodyHeight: "600px",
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
        )}

        <div className="form-group col-md-12">
          <div className="pull-right">

            {gridDetailData.length > 0 && (
              <button
                type="button"
                disabled={isSubmitDisable}
                onClick={postSave}
                className="btn btn-success pull-right"
                style={{ height: "30px", paddingTop: "5px", width: "115px", borderRadius: "6px", fontWeight: "bolder", fontSize: "12px" }}
                data-toggle="tooltip"
                data-placement="Back"
                title="Close"
              >
                {" "}
                <i className="fa fa-save"> </i> Submit{" "}
              </button>
            )}



          </div>
        </div>
      </div>

    </>
  );
}
export default MaterialBomCreate;
