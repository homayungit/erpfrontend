import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import { white } from "@cimpress/react-components/lib/colors";
import { Label } from "@material-ui/icons";
// require("./Customstyles.css");
require("./styles.css");

function AccessoriesAndTrims() {
  const nodeRef = useRef(null);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [selectedInvoice, setSelectedInvoice] = useState({
    label: "",
    value: 0,
  });
  const [invoiceDDLData, setInvoiceDDLData] = useState([]);

  const [reqNoOption, setReqNoOption] = useState();
  const [selectedReqNo, setSelectedReqNo] = useState({ label: "", value: 0 });
  const [invoiceNoOption, setInvoiceNoOption] = useState();
  const [selectedInvoiceNo, setSelectedInvoiceNo] = useState({
    label: "",
    value: 0,
  });
  const [itemNoOption, setItemNoOption] = useState();
  const [selectedItemNo, setSelectedItemNo] = useState({ label: "", value: 0 });

  const [itemColorOption, setItemColorOption] = useState();
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });

  const [styleOption, setStyleOption] = useState();
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [buydateOption, setBuydateOption] = useState();
  const [selectedBuydate, setSelectedBuydate] = useState({ label: "", value: 0 });

  const [isShow, setTIsShow] = useState(true);

  const [pdmItemCode, setPdmItemCode] = useState([]);
  const [selectedPdmItemCode, setSelectedPmItemCode] = useState({
    label: "",
    value: 0,
  });

  const [itemName, setItemName] = useState([]);
  const [selectedItemName, setSelectedItemName] = useState({
    label: "",
    value: 0,
  });

  const [machine, setMachine] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
  });


  const [inspectionCriteria, setInspectionCriteria] = useState([]);
  const [selectedInspectionCriteria, setSelectedInspectionCriteria] = useState({
    label: "",
    value: "",
  });

  
  const [inspectionLevel, setInspectionLevel] = useState([]);
  const [selectedInspectionLevel, setSelectedInspectionLevel] = useState({
    label: "",
    value: "",
  });



  const [streamOption, setStreamOption] = useState([
    { label: "Select One", value: 0 },
    { label: "Wash", value: 1 },
    { label: "Stream", value: 2 },
  ]);
  const [selectedStream, setSelecteStream] = useState({
    label: "",
    value: "",
  });

  const [methodOption, setMethodOption] = useState([
    { label: "Select Method", value: 0 },
    { label: "AATC-135", value: 1 },
    { label: "ISO 6330-3759-5077", value: 2 },
    { label: "No Method", value: 3 },
  ]);
  const [selectedMethod, setSelectedMethod] = useState({
    label: "",
    value: "",
  });

  const [lightSourceOption, setLightSourceOption] = useState([
  
    { label: "D65", value: 1 },
    { label: "TL83", value: 2 },
    { label: "TL84", value: 3 },
    { label: "CWF", value: 4 },
  ]);
  const [selectedLightSource, setSelecteLightSource] = useState({
    label: "",
    value: "",
  });

  const [finalResultOption, setFinalResultOption] = useState([
 
    { label: "Pass", value: 1 },
    { label: "Fail", value: 2 },
  ]);
  // const [selectedFinalResult, setSelecteFinalResult] = useState({
  //   label: "",
  //   value: "",
  // });

  const [StatusOption, setStatusOption] = useState([
    { label: "Ok", value: 1 },
    { label: "Not Ok", value: 2 },
  ]);
  const [selectedMoldStatus, setSelectedMoldStatus] = useState({
    label: "",
    value: "",
  });
  const [selectedMustyStatus, setSelectedMustyStatus] = useState({
    label: "",
    value: "",
  });
  const [selectedResultStatus, setSelectedResultStatus] = useState({
    label: "",
    value: "",
  });

  const [defectOption, setDefectOption] = useState([]);
  const [selectedDefect, setSelectedDefect] = useState([]);
  const [bulkDefect, setBulkDefect] = useState("0");
  const [bulkDefectLabel, setBulkDefectLabel] = useState("0");



  const [allowedDefect, setAllowedDefect] = useState(null);

  const [disableBtn, setDisableBtn] = useState(false);

  const [data, setData] = useState([]);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
  };

  const loadReqOptions = () => {
    var val = 0;
    instance
      .post(`Grn/req_no/${encodeURIComponent(val)}`)
      .then((res) => setReqNoOption(res.data.res));
  };

  const handleChangeReq = (val) => {
    setSelectedInvoiceNo({ label: "", value: 0 });
    setInvoiceNoOption([]);
    setSelectedItemNo({ label: "", value: 0 });
    setItemNoOption([]);
    setSelectedItemColor({ label: "", value: 0 });
    setItemColorOption([]);

    setData([]);

    // setStyleOption(null);
    instance
      .post(`Grn/grn_invoice_no_by_reqno/${
        encodeURIComponent(0)}/${
          encodeURIComponent(val)}`)
      .then((res) => setInvoiceNoOption(res.data.res));
  };

  // const loadInvoice = (val) => {

  //     instance.post(`Grn/invoice_for_inspection/${'0'}`).then((res) => setInvoiceNoOption(res.data.res));
  // };

  const handleChangeInvoice = (season,buydate) => {

    setSelectedStyle([]);
    setStyleOption([]);
    setInvoiceDDLData([]);
    setSelectedInvoice({ label: "", value: 0 });
    setItemName([]);
    setSelectedItemName({ label: "", value: 0 });

    instance
      .post(`AccessoriesIssue/get_req_style/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(season)}/${encodeURIComponent(buydate)}`)
        
      .then((res) => setStyleOption(res.data.res));
  };



  const handleChangeItem = (invo, style) => {
    setSelectedItemColor({ label: "", value: 0 });
    setItemColorOption([]);

    setData([]);
    instance
      .post(
        `Grn/grn_item_code_by_grn_invoice_itemno/${
          encodeURIComponent(invo)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(invo)}/${
                encodeURIComponent(invo)}`)
      .then((res) => setItemColorOption(res.data.res));
  };

  // const handleChangeItemCode = (inv, color,itemcode) => {

  //   setSelectedPmItemCode({  label: "", value:0  });

  //   setData([]);

  //   instance.post(`Grn/grn_lotno_by_grn_invoice_itemno_itemcode/${inv}/${color}/${itemcode}/${'0'}/${'0'}`).then((res) => setLotNoOption(res.data.res));
  // };

  const loadItemCode = (buyer, season, invoice, item) => {
    setSelectedPmItemCode({ label: "", value: 0 });

    setData([]);

    instance
      .post(
        `AccessoriesIssue/get_itemCode_by_buyer_season_invoice/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(invoice)}/${
                encodeURIComponent(item)}`
      )
      .then((res) => setPdmItemCode(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      isCheck: 0,
      ...globalValue,
    };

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
                instance
                  .post(
                    "RequirementSheet/DeleteRequirementSheet",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  useEffect(() => {
    // loadInvoice();
    loadReqOptions();
    loadDefects();
    // loadDataList(0,0,0);
    loadBuyerOptions();
    GetUserDeletepermission();
    loadMachine();
    loadInspecetionCriteria();
    loadInspectionLevel();
  }, [page]);

  const loadDefects = (value) => {
    instance
      .post(`AccessoriesIssue/get_grn_accessories_defects`)
      .then((res) => setDefectOption(res.data.res));
  };


  const loadInspecetionCriteria = () => {
    instance
      .post(`AccessoriesIssue/get_inspection_criteria`)
      .then((res) => setInspectionCriteria(res.data.res));
  };


  const loadInspectionLevel = () => {
    instance
      .post(`AccessoriesIssue/get_inspection_level`)
      .then((res) => setInspectionLevel(res.data.res));
  };


    const getBuyDate = (season) => {
    
      setSelectedBuydate({ label: "", value: '' });
      setBuydateOption([]);
      setSelectedStyle([]);
      setStyleOption([]);
      setInvoiceDDLData([]);
      setSelectedInvoice({ label: "", value: 0 });
      setItemName([]);
      setSelectedItemName({ label: "", value: 0 });

  if(selectedBuyer.value==1){
    instance
        .post(`AccessoriesIssue/get_req_buydate/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(season)}`)
        .then((res) => setBuydateOption(res.data.res));
  
      setData([]);
  }
    
    };


  const loadGRNInvoiceOptions = ( BuyerId, season, buydate, style) => {
    setSelectedInvoice({label:'',value:''});
    setInvoiceDDLData([]);
    setItemName([]);
    setSelectedItemName({ label: "", value: 0 });

    return instance
      .post(
        `AccessoriesIssue/get_grn_invoice/${
          encodeURIComponent(BuyerId)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(buydate)}/${
              encodeURIComponent(style)}`
      )
      .then((res) => setInvoiceDDLData(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedBuydate({ label: "", value: '' });
    setBuydateOption([]);
    setSelectedStyle([]);
    setStyleOption([]);
    setInvoiceDDLData([]);
    setSelectedInvoice({ label: "", value: 0 });
    setItemName([]);
    setSelectedItemName({ label: "", value: 0 });

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const loadMachine = () => {
    return instance
      .post(`Grn/get_inspection_machine`)
      .then((res) => setMachine(res.data.res));
  };

  const loadRollData = () => {
   
      var buyer = selectedBuyer.value;
      var season = selectedSeason.value;
      var buydate = selectedBuydate.label?selectedBuydate.label:'0';
      var style = selectedStyle.label;
      var invoice = selectedInvoice.label;
      var item = selectedItemName.label;
      var criteria = selectedInspectionCriteria.value;
      var level = selectedInspectionLevel.value;
      if (selectedInvoice.label && selectedItemName.value  && selectedInspectionCriteria.value && selectedInspectionLevel.value) {
      setData([]);
      instance
        .post(
          `AccessoriesIssue/get_trims_accessories_for_inspection/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(buydate)}/${encodeURIComponent(style)}/${encodeURIComponent(invoice)}/${encodeURIComponent(item)}/${encodeURIComponent(criteria)}/${encodeURIComponent(level)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
            setAllowedDefect(result[0].allowedDefect);
            setSelecteLightSource({ label: result[0].lightsource, value : 1 })
         
           // setSelecteFinalResult({ label: result[0].resultstatus })
            setSelecteStream({
              label: result[0].streamType,
              value: result[0].id,
            });

            setSelectedMethod({
              label: result[0].method,
              value: result[0].id,
            });
          } else {
            toast.error("No Data Found");
          }
        });
    } else {
      toast.warning("Please Select all required fields");
    }
  };

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const loadItem = (buyer, seasonid, buydate, style, invoice) => {
    setSelectedPmItemCode({ label: "", value: 0 });
    setSelectedItemName({label: '', value: '', });
      
    setData([]);

    instance
      .post(
        `AccessoriesIssue/get_itemName_by_buyer_season_invoice/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(buydate)}/${
              encodeURIComponent(style)}/${
              encodeURIComponent(invoice)}`
      )
      .then((res) => setItemName(res.data.res));
  };

  const handleEdit = (row) => {
    // history.push({
    //   pathname: "/store/inspection/inspection/" + row.id,
    // });

    const win = window.open("/#/store/inspection/inspection/" + row.GrnRollId);
    win.focus();
  };

  const postAllData = async (masterData) => {
debugger
    if (selectedLightSource.label &&  selectedInspectionCriteria.value && selectedInspectionLevel.value && selectedItemName.label && selectedStyle.value) {
      var DetailArray = [];

      data.forEach((elem) => {
        if (elem.inspectionqty > 0) {
          DetailArray.push({
            id: elem.id,
            accessoriesinspectionmasterid: elem.accessoriesinspectionmasterid,
            requirementsheetdetailsid: elem.requirementsheetdetailsid,
            receivedqty: elem.TotalReceivedQty,
            inspectionqty: elem.inspectionqty,
            passqty: elem.passqty,
            sampleSize: elem.sampleSize,
            allowedDefect: elem.allowedDefect,
            typeofdefect: elem.typeofdefect,
            moldstatus: elem.moldstatus,
            mustysmell: elem.mustysmell,
            status: elem.status,
            remarks: elem.remarks,
            active: 1,

          });
        }
      });

      var fdata = {
        detailData: DetailArray,
        id: data[0].accessoriesinspectionmasterid,
        inspectionedby: 1,
        buyerid: selectedBuyer.value,
        seasonid: selectedSeason.value,
        buydate: selectedBuydate.label?selectedBuydate.label:'0',
        styleid: selectedStyle.value,
        invoice: selectedInvoice.label,
        itemname: selectedItemName.label,
        supplierid: data[0].supplierid,
        lightsource: selectedLightSource.label ? selectedLightSource.label : null,
        defectallowed: allowedDefect ? allowedDefect : 0,
        // resultstatus: selectedFinalResult.label ? selectedFinalResult.label : null,
        resultstatus: null,
        inspectionCriteriaId: selectedInspectionCriteria.value ? selectedInspectionCriteria.value : 0,
        inspectionLevelId: selectedInspectionLevel.value ? selectedInspectionLevel.value : 0,
        remarks: '0',
        active: 1,
        isCheck: 1,
        ...globalValue,
      };

      instance
        .post("AccessoriesIssue/CreateUpdateAccessoriesAndTrimsMaster", JSON.stringify(fdata))
        .then((res) => { });
      toast.success(`Successfully Saved!!!`);
      setTimeout(function () {
        // loadRollData();
         resetForm()
      }, 1000);
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };




  const resetForm = () => {
    setDisableBtn(false);
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedInvoice({ label: "", value: 0 });
    setInvoiceNoOption([]);
    setSelectedPmItemCode({ label: "", value: 0 });
    setPdmItemCode([]);

    // setSelecteFinalResult({ label: "", value: 0 });
    setSelecteLightSource({ label: "", value: 0 });
    setSelecteStream({ label: "", value: 0 });
    setSelectedMethod({ label: "", value: 0 });

    setSelectedReqNo({ label: "", value: 0 });
    setSelectedInvoiceNo({ label: "", value: 0 });
    //  setInvoiceNoOption([]);
    setSelectedItemNo({ label: "", value: 0 });
    setItemNoOption([]);
    setSelectedItemColor({ label: "", value: 0 });
    setItemColorOption([]);

    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedItemName({ label: "", value: 0 });
    setItemName([]);
    setSelectedInspectionCriteria({label: '', value: '', });
    setSelectedInspectionLevel({label: '', value: '', });
    setSelecteLightSource({label: '', value: '', });
    setData([]);
  };



  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const countPerPage = 15;
  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  var columns = [
    // { title: "id", field: "sl"},
    {
      title: "SL",
      field: "id",
      filtering: false,

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Item Name",
      field: "ItemName",
      filtering: false,
    },
    // {
    //   title: "SEASON",
    //   field: "season"
    // },
    {
      title: "Item Color",
      field: "ItemColor",
    },
    // {
    //   title: "Supplier",
    //   field: "supplier"
    // },
    {
      title: "Item Size",
      field: "ItemSize",
    },
    {
      title: "Rcv Qty",
      field: "TotalReceivedQty",
    },
    {
      title: "Sample Size",
      field: "sampleSize",
    },


    {
      title: "Inspection Qty",
      field: "inspectionqty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            id="inspectionqty"
            defaultValue={props.inspectionqty}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.inspectionqty = e.target.value;
              setDisableBtn(false)
            }}
          />
        );
      },
    },

    {
      title: "Pass Qty",
      field: "passqty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            id="PassQty"
            defaultValue={props.passqty}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.passqty = e.target.value;
              props.defectqty = (props.inspectionqty - e.target.value);

              if(props.defectqty<=props.allowedDefect){
                props.status = 'Pass'
              }else{
                 props.status = 'Fail'
              }
              
              setData((data) => [...data]);
              setDisableBtn(false)
            }}
          />
        );
      },
    },

    {
      title: "Defect Qty",
      field: "defectqty",
      filtering: false,

    },

    {
      title: "Allowed Defect",
      field: "allowedDefect",
      filtering: false,

    },

    {
      title: "Defect Types",
      field: "typeofdefect",
      filtering: false,
      width:"400px",
      render: (props, olddata) => {
        return (

          <Controller
          control={control}
          name="size"
          render={() => (
            <Select
                isMulti

              isClearable
              className="basic-multi-select"
              classNamePrefix="select"
              options={defectOption ? defectOption : []}
              components={animatedComponents}
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                  backgroundColor: "white",
                  color: "black",
                }),
              }}
              onChange={(e) => {
                if (e) {
                  var styleGrpLbl = BulkDataToStringFn(e, "label");
                  props.typeofdefect = styleGrpLbl;
                  props.typeofdefectid = styleGrpLbl;
                  setData((data) => [...data]);
                } else {
                  props.typeofdefect = "";
                  setData((data) => [...data]);
                }
              }}
                
              value={{
                label:props.typeofdefect?props.typeofdefect:'',
                value: props.typeofdefectid?props.typeofdefectid:'',
              }}
            />
          )}
          ref={register}
        />

        );
      },
    },

    {
      title: "Mold Status",
      field: "moldstatus",
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="styleId"
          render={({ onChange, value, label, name, ref }) => (
            <Select
              classNamePrefix="select"
              cacheOptions
              defaultOptions
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                  backgroundColor: "white",
                  color: "black",
                }),
              }}
              getOptionLabel={(e) => e.label}
              getOptionValue={(e) => e.value}
              options={StatusOption ? StatusOption : []}
              onChange={(val) =>
                onChange(
                  (val.value, val.label),
                  setSelectedMoldStatus({
                    label: val.label,
                    value: val.value,
                  }),
                  (props.moldstatusid = val.value),
                  (props.moldstatus = val.label)
                )
              }
              value={{
                label: props.moldstatus,
                value: props.moldstatusid,
              }}
            />
          )}
          rules={{ required: "Please Select" }}
        />

          // <input
          //   type="text"
          //   style={inputStyle}
          //   id="moldstatus"
          //   defaultValue={props.moldstatus}
          //   key={props.sl}
          //   min="0"
          //   onChange={(e) => {
          //     props.moldstatus = e.target.value;
          //     setDisableBtn(false)
          //   }}
          // />
        );
      },
    },

    {
      title: "Musty Smell",
      field: "mustysmell",
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="styleId"
          render={({ onChange, value, label, name, ref }) => (
            <Select
              classNamePrefix="select"
              cacheOptions
              defaultOptions
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                  backgroundColor: "white",
                  color: "black",
                }),
              }}
              getOptionLabel={(e) => e.label}
              getOptionValue={(e) => e.value}
              options={StatusOption ? StatusOption : []}
              onChange={(val) =>
                onChange(
                  (val.value, val.label),
                  setSelectedMustyStatus({
                    label: val.label,
                    value: val.value,
                  }),
                  (props.mustysmellid = val.value),
                  (props.mustysmell = val.label)
                )
              }
              value={{
                label: props.mustysmell,
                value: props.mustysmellid,
              }}
            />
          )}
          rules={{ required: "Please Select" }}
        />
          
        );
      },
    },

    {
      title: "Status",
      field: "status",
      filtering: false,


      render: (props, olddata) => {
        return (
          <div style= {{color: props.status=="Pass"?"Green":"Red", fontWeight:"bold"}}>
            {props.status}
          </div>
          // <input
          //   readOnly
          //   type="text"
          //   style= {{color: props.status=="Pass"?"Green":"Red"}}

          //   id="status"
          //   defaultValue={props.status}
          //   key={props.sl}
        
           
          // />
        );
      },


      // render: (props, olddata) => {
      //   return (

      
      //       <Controller
      //       control={control}
      //       name="styleId"
      //       render={({ onChange, value, label, name, ref }) => (
      //         <Select
      //           classNamePrefix="select"
      //           cacheOptions
      //           defaultOptions
      //           styles={{
      //             menu: (provided) => ({
      //               ...provided,
      //               zIndex: 9999,
      //               backgroundColor: "white",
      //               color: props.status=="Pass"?"Green": "Red",
      //             }),
      //           }}
      //           getOptionLabel={(e) => e.label}
      //           getOptionValue={(e) => e.value}
      //           options={finalResultOption ? finalResultOption : []}
      //           onChange={(val) =>
      //             onChange(
      //               (val.value, val.label),
      //               setSelectedResultStatus({
      //                 label: val.label,
      //                 value: val.value,
      //               }),
      //               (props.statusid = val.value),
      //               (props.status = val.label)
      //             )
      //           }
      //           value={{
      //             label: props.status,
      //             value: props.statusid,
      //           }}
      //           isDisabled
      //         />
              
      //       )}
      //       rules={{ required: "Please Select" }}
      //     />

         
        //);
      //},
    },
    {
      title: "Remarks",
      field: "remarks",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="remarks"
            defaultValue={props.remarks}
            key={props.sl}
            onChange={(e) => {
              props.remarks = e.target.value;
              setDisableBtn(false)
            }}
          />
        );
      },
    },


  ];

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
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
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                  
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          // isDisabled={data.length>0 && true}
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
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                getBuyDate(e.value);
                                handleChangeInvoice(e.value,'0');
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                               
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            // isDisabled={data.length>0 && true}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div hidden={selectedBuyer.value==1?false:true} className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">Buy Date:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={() => (
                          <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buydateOption}
                          onChange={(e) => {
                            handleChangeInvoice(selectedSeason.value,e.label);
                            setSelectedBuydate({
                              label: e.label,
                              value: e.value,
                            });
                         
                          }}
                          value={{
                            value: selectedBuydate.value,
                            label: selectedBuydate.label,
                          }}
                        // isDisabled={data.length>0 && true}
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
                      <div className="col-md-8">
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
                              options={styleOption}
                              onChange={(e) => {
                                // handleChangeItem(
                                //   selectedInvoiceNo.label,
                                //   e.value
                                // );
                                loadGRNInvoiceOptions(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedBuydate.label?selectedBuydate.label:'0',
                                  e.label
                                );

                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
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
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Invoice No:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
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
                            options={invoiceDDLData ? invoiceDDLData : []}
                       
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                               
                                // handleChangeItem(val.label, "0"),
                                loadItem(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedBuydate.label?selectedBuydate.label:'0',
                                  selectedStyle.label,
                                  val.label
                                ),
                                // refreshVreviousData(),
                                setSelectedInvoice({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setData([])
                              )
                            }
                            value={{
                              label: selectedInvoice.label,
                              value: selectedInvoice.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Item Name:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={itemName}
                            onChange={(e) => {
                              loadItemCode(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedInvoice.label,
                                e.label
                              );
                              // handleChangeItemCode(selectedBuyer.value, selectedSeason.value,val.label);
                              setSelectedItemName({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedItemName.value,
                              label: selectedItemName.label,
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

                <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">
                    Light Source:
                  </label>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              backgroundColor: "white",
                              color: "black",
                            }),
                          }}
                          options={lightSourceOption ? lightSourceOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelecteLightSource({
                                label: val.label,
                                value: val.value,
                              }),
                              setDisableBtn(false)
                            )
                          }
                          value={{
                            label: selectedLightSource.label,
                            value: selectedLightSource.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Insp. Criteria:
                  </label>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              backgroundColor: "white",
                              color: "black",
                            }),
                          }}
                          options={inspectionCriteria ? inspectionCriteria : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedInspectionCriteria({
                                label: val.label,
                                value: val.value,
                              }),
                            
                            )
                          }
                          value={{
                            label: selectedInspectionCriteria.label,
                            value: selectedInspectionCriteria.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Insp. Level:
                  </label>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              backgroundColor: "white",
                              color: "black",
                            }),
                          }}
                          options={inspectionLevel ? inspectionLevel : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedInspectionLevel({
                                label: val.label,
                                value: val.value,
                              }),
                            
                            )
                          }
                          value={{
                            label: selectedInspectionLevel.label,
                            value: selectedInspectionLevel.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>


                {/* <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Item Code:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={pdmItemCode}
                            onChange={(e) => {
                              setSelectedPmItemCode({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedPdmItemCode.value,
                              label: selectedPdmItemCode.label,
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

                {/* <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Fabric Color:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemColorOption}
                                                    onChange={(e) => {
                                                                 handleChangeItemCode(selectedInvoiceNo.label, e.label,'0');
                                                                  handleChangeColor(selectedInvoiceNo.label, e.label);
                                                                setSelectedItemColor({  label: e.label, value: e.value  });
                                                             
                                                            }}
                                                    value={{ value: selectedItemColor.value, label: selectedItemColor.label}}
                                                />
                                                
                                            )}
                                        name="buyerid"
                                        control={control}
                                        ref={register({ required: true })}
                                      
                                     />
                                </div>
                            </div>
                        </div> */}

                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-primary" onClick={loadRollData}>
                      <i className="fa fa-search fa-sm"></i> Find
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={resetForm}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {data.length > 0 && (
        <div
          className="card-body"
          style={{ backgroundColor: "#ecd9c6", paddingBottom: "5px" }}
        >
          <div className="form-row" style={{ paddingTop: "8px" }}>
           

            {/* <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Result:
                  </label>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              backgroundColor: "white",
                              color: "black",
                            }),
                          }}
                          options={finalResultOption ? finalResultOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelecteFinalResult({
                                label: val.label,
                                value: val.value,
                              }),
                              setDisableBtn(false)
                            )
                          }
                          value={{
                            label: selectedFinalResult.label,
                            value: selectedFinalResult.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div> */}

           

            {/* <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Allowed Defect:
                  </label>
                  <div className="col-lg-8">
                    <input
                      type="number"
                      style={inputStyle}
                      id="InspectionQty"
                      defaultValue={allowedDefect}

                      min="0"
                      onChange={(e) => {
                        setAllowedDefect(e.target.value);
                        setDisableBtn(false)
                      }}
                    />
                  </div>
                </div>
              </div>
            </div> */}


            {/* <div className="form-group col-md-3 text-left">
              <div className="col-lg-12">
                <button className="btn btn-primary" onClick={impactsharecsv}>
                  <i className="fa fa-bolt"> </i> Impact
                </button>
              </div>
            </div> */}
          </div>
        </div>
      )}

      {data.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  filtering: true,
                  selection: false,
                  showTitle: false,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "580px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>

          <div
            className="card-body"
            style={{
              backgroundColor: "rgb(217 217 217)",
              paddingBottom: "5px",
            }}
          >
            <div className="form-row" style={{ paddingTop: "8px" }}>

              <div className="form-group col-md-12">
                <div className="form-row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={(e) => {
                        setDisableBtn(true);
                        postAllData();
                      }}
                      disabled={disableBtn}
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
      ) : isShow == false ? (
        <LoaderBar />
      ) : null}
    </>
  );
}
export default AccessoriesAndTrims;
