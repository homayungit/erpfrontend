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
import { Button, Modal } from "react-bootstrap";
import { makeStyles, useTheme } from "@material-ui/core/styles";
//  require("./Customstyles.css");
require("./styles.css");

function GrnList() {
  const nodeRef = useRef(null);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);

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
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "37px",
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

  const [reqNoOption, setReqNoOption] = useState();
  const [selectedReqNo, setSelectedReqNo] = useState({ label: "", value: 0 });
  const [invoiceNoOption, setInvoiceNoOption] = useState();
  const [selectedInvoiceNo, setSelectedInvoiceNo] = useState({
    label: "",
    value: 0,
  });
  const [itemNoOption, setItemNoOption] = useState();
  const [selectedItemNo, setSelectedItemNo] = useState({ label: "", value: 0 });
  const [itemCodeOption, setItemCodeOption] = useState();
  const [selectedItemCode, setSelectedItemCode] = useState({
    label: "",
    value: 0,
  });
  const [lotNoOption, setLotNoOption] = useState();
  const [selectedLotNo, setSelectedLotNo] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState();
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [isShow, setTIsShow] = useState(true);
const [cuttingAgmComments, setCuttingAgmComments] = useState("");
const [shadeApprovalStatus, setShadeApprovalStatus] = useState("");
  const [itemName, setItemName] = useState([]);
  const [selectedItemName, setSelectedItemName] = useState({
    label: "",
    value: 0,
  });

  const [rsv, setRSV] = useState([{
    label: "RSV Not Found",
    value: "1",
  },{
    label: "RSV",
    value: "2",
  }]);
  const [selectedRsv, setSelectedRsv] = useState({
    label: "",
    value: "",
  });

  const [pdmItemCode, setPdmItemCode] = useState([]);
  const [selectedPdmItemCode, setSelectedPmItemCode] = useState({
    label: "",
    value: 0,
  });
  const [csvAndShadeDone, setCsvAndShadeDone] = useState(0);
  const [gsmShrinkageDone, setGsmShrinkageDone] = useState(0);

  const [shadeOption, setShadeOption] = useState([
    { label: "Select Shade", value: 0 },
    { label: "A", value: 1 },
    { label: "A-1", value: 110 },
    { label: "B", value: 2 },
    { label: "C", value: 3 },
    { label: "D", value: 4 },
    { label: "E", value: 5 },
    { label: "F", value: 6 },
    { label: "G", value: 7 },
    { label: "H", value: 8 },
    { label: "I", value: 9 },
    { label: "J", value: 10 },
    { label: "K", value: 10 },
    { label: "L", value: 12 },
    { label: "M", value: 13 },
    { label: "N", value: 14 },
    { label: "O", value: 15 },
    { label: "P", value: 16 },
    { label: "Q", value: 17 },
    { label: "R", value: 18 },
    { label: "S", value: 19 },
    { label: "T", value: 20 },
    { label: "U", value: 21 },
    { label: "V", value: 22 },
    { label: "W", value: 23 },
    { label: "X", value: 24 },
    { label: "Y", value: 25 },
    { label: "Z", value: 26 },
  ]);
  const [selectedShade, setSelecteShade] = useState({
    label: "",
    value: "",
  });

  const [csvOption, setCSVOption] = useState([
    { label: "Select CSV", value: 0 },
    { label: "High", value: 1 },
    { label: "Low", value: 2 },
    { label: "Medium", value: 3 },
    { label: "Running Shade", value: 4 },
  ]);


  const [selectedCSV, setSelectedCSV] = useState({
    label: "",
    value: "",
  });

  const [handfeelOption, setHandfeelOption] = useState([
    { label: "Select Handfeel", value: 0 },
    { label: "Hard", value: 1 },
    { label: "Soft", value: 2 },
  ]);
  const [selectedHandfeel, setSelecteHandfeel] = useState({
    label: "",
    value: "",
  });

  const [shadeImpact, setShadeImpact] = useState(null);
  const [impctWidth, setImpctWidth] = useState(null);
  const [impctCsv, setImpctCsv] = useState(null);
  const [disableBtn, setDisableBtn] = useState(false);

  const [data, setData] = useState([]);
  const [fabricData, setFabricData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  const [filters, setFilters] = useState({});



  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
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
    setSelectedItemCode({ label: "", value: 0 });
    setItemCodeOption([]);
    setSelectedLotNo({ label: "", value: 0 });
    setLotNoOption([]);
    setData([]);

    // setStyleOption(null);
    instance
      .post(`Grn/grn_invoice_no_by_reqno/${
        encodeURIComponent(0)}/${
          encodeURIComponent(val)}`)
      .then((res) => setInvoiceNoOption(res.data.res));
  };

  // const loadInvoice = (val) => {

  //   instance
  //     .post(`Grn/invoice_for_inspection/${"0"}`)
  //     .then((res) => setInvoiceNoOption(res.data.res));
  // };


  const loadGRNInvoiceOptions = (inv, BuyerId, season) => {
    setInvoiceNoOption([]);

    inv === undefined ? (inv = "undefined") : (inv = inv);
    debugger;
    return instance
      .post(`Grn/get_roll_invoice_by_buyer_season/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(BuyerId)}/${
            encodeURIComponent(season)}`)
      .then((res) => setInvoiceNoOption(res.data.res));
  };


  const handleChangeInvoice = (inv, search) => {
    setSelectedStyle({ label: "", value: 0 });

    var season = season;
    instance
      .post(`Grn/grn_style_by_grn_invoice/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(search)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const impactsharecsv = () => {
    debugger;
    data.forEach((element) => {
      element.shade =
        shadeImpact == "" || shadeImpact == null ? element.shade : shadeImpact;
      element.actualWidth =
        impctWidth == "" || impctWidth == null
          ? element.actualWidth
          : impctWidth;
      // selectedShade.label == '' ? element.shade : selectedShade.label;
      // element.shadeId =  selectedShade.value == '' ? element.shadeId : selectedShade.value;
      element.csv = selectedCSV.label == "" ? element.csv : selectedCSV.label;
      element.csvid =
        selectedCSV.value == "" ? element.csvid : selectedCSV.value;
    });
    setShadeImpact(null);
    setShadeImpact("");
    setSelectedCSV({ label: "", value: 0 });
    setData((data) => [...data]);
  };

  const handleChangeItem = (invo, style) => {
    setSelectedItemCode({ label: "", value: 0 });
    setItemCodeOption([]);
    setSelectedLotNo({ label: "", value: 0 });
    setLotNoOption([]);
    setData([]);
    instance
      .post(
        `Grn/grn_item_code_by_grn_invoice_itemno/${
          encodeURIComponent(invo)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(invo)}/${
                encodeURIComponent(invo)}`)
      .then((res) => setItemCodeOption(res.data.res));
  };

  const handleChangeItemCode = (inv, color, itemcode) => {
    setSelectedLotNo({ label: "", value: 0 });
    setSelectedPmItemCode({ label: "", value: 0 });
    setLotNoOption([]);
    setData([]);

    instance
      .post(
        `Grn/grn_lotno_by_grn_invoice_itemno_itemcode/${
         encodeURIComponent(inv)}/${
        encodeURIComponent(color)}/${
          encodeURIComponent(itemcode)}/${
            encodeURIComponent("0")}/${
              encodeURIComponent("0")}`)
      .then((res) => setLotNoOption(res.data.res));
  };

  const handleChangeColor = (inv, color) => {
    setSelectedLotNo({ label: "", value: 0 });
    setSelectedPmItemCode({ label: "", value: 0 });
    setLotNoOption([]);
    setData([]);

    instance
      .post(`Grn/grn_item_code_by_from_RollDetails/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(color)}`)
      .then((res) => setPdmItemCode(res.data.res));
  };

  const loadItem = (inv, color, pdm) => {
    setSelectedLotNo({ label: "", value: 0 });
    setSelectedPmItemCode({ label: "", value: 0 });
    setLotNoOption([]);
    setData([]);

    instance
      .post(`Grn/grn_item_name_by_from_RollDetails/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(color)}/${
            encodeURIComponent(pdm)}`)
      .then((res) => setItemName(res.data.res));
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
    debugger
    const groupFilters = filters[row.itemgroupid] || {}; 
    return Object.keys(groupFilters).every((key) => {
      const rowValue = row[key] ? String(row[key]).toLowerCase() : "";
      const filterValue = groupFilters[key] ? groupFilters[key].toLowerCase() : "";
      return rowValue.includes(filterValue);
    });
  });

// const filteredData = fabricData.filter((row) => {
//   debugger
//   const groupFilters = filters[row.itemgroupid] || {};

//   return Object.keys(groupFilters).every((field) => {
//     const filterValue = groupFilters[field];
//     if (filterValue === "" || filterValue == null) return true;

//     const rowValue = row[field];
//     if (rowValue == null) return false;

//     // 🔑 If column is numeric
//     if (typeof rowValue === "number") {
//       // Case 1: partial match (typing "5" matches "58.62")
//       return String(rowValue).includes(String(filterValue));

//       // Case 2: exact numeric match (uncomment if you want strict)
//       // return Number(rowValue).toFixed(2) === Number(filterValue).toFixed(2);
//     }

//     // Otherwise, string match
//     return String(rowValue).toLowerCase().includes(String(filterValue).toLowerCase());
//   });
// });







  const handleFilterChange = (field, value, groupid) => {
    debugger
    setFilters((prev) => ({
      ...prev,
      [groupid]: {
        ...prev[groupid], 
        [field]: value||'', 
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


  useEffect(() => {
    // loadInvoice();
    loadReqOptions();
    loadBuyerOptions();
    GetUserDeletepermission();
    // loadMachine();
    console.log("Called--");
  }, [page]);

  const handelChangeProductionComplete = (e) => {
   

    if (e.target.checked == true) {
      setCsvAndShadeDone(1);
    } else {
      setCsvAndShadeDone(0);
    }
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  // const loadMachine = () => {
  //   return instance
  //     .post(`Grn/get_inspection_machine`)
  //     .then((res) => setMachine(res.data.res));
  // };

  const loadRollData = () => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
  
    debugger
    if (selectedInvoiceNo.label && selectedItemCode.label && buyerid && seasonid) {
      setTIsShow(false);
      setData([]);
      var rollcolor = encodeURIComponent(selectedItemCode.label?selectedItemCode.label:'0')
      instance
        .post(
          `Grn/roll_details_for_inspection_by_Buyer/${
            encodeURIComponent(selectedInvoiceNo.label)}/${
            selectedStyle.label ? 
            encodeURIComponent(selectedStyle.label) : 
              encodeURIComponent("0")}/${
            //  encodeURIComponent(selectedItemCode.label)}/${
              rollcolor}/${
            selectedPdmItemCode.label ? encodeURIComponent(selectedPdmItemCode.label) :  encodeURIComponent("0")}/${
                selectedItemName.label ? encodeURIComponent(selectedItemName.label):  encodeURIComponent("0")}/${
                    encodeURIComponent("0")}/${
                      encodeURIComponent(buyerid)}/${
                        encodeURIComponent(seasonid)}`
        )
        .then((res) => {
          setTIsShow(true);
          var result = JSON.parse(res.data.res);
          if (result) {

          const unique = result.filter((elem, index) => result.findIndex(obj => obj.itemgroupname == elem.itemgroupname) == index);
          var sortData = unique.sort((a, b) => a.itemgroupid - b.itemgroupid);
 

          setUniqueData([...sortData])
          setData(result);
          setFabricData(result);

            

            setCsvAndShadeDone(result[0].shadecsvstatus);
            setGsmShrinkageDone(result[0].gsmshrinkagestatus);
            setCuttingAgmComments(result[0].cuttingagmcomments);
            setShadeApprovalStatus(result[0].shadeApprovalStatus); 
           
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

  const handleEdit = (row) => {
    // history.push({
    //   pathname: "/store/inspection/inspection/" + row.id,
    // });

    const win = window.open("/#/store/inspection/inspection/" + row.GrnRollId);
    win.focus();
  };

  const postAllData = async (masterData) => {
    debugger
    if (selectedInvoiceNo.label) {
      var DetailArray = [];

      // data.forEach((elem) => {
         data.forEach((elem) => {
        if ((elem.actualYds && elem.actualWidth) || elem.id > 0) {
          DetailArray.push({
            id: elem.id,
            inspectionedby: 0,
            grnrollid: elem.GrnRollId,
            invoice: selectedInvoiceNo.label,
            style: elem.Style_No,
            inspectionstatus: "Pass",
            actuallength: parseFloat(elem.actualYds ? elem.actualYds : 0),
            actualwidth: parseFloat(elem.actualWidth ? elem.actualWidth : null),
            cuttableWidth: parseFloat(
              elem.actualWidth ? elem.actualWidth : null
            ),
            shade: elem.shade ? elem.shade : null,
            csv: elem.csv ? elem.csv : null,
            rsv: elem.rsv ? elem.rsv : null,
            machine: elem.machine ? elem.machine : 0,
            active: 1,
            comments: elem.remarks ? elem.remarks : null,
            ssogno: 0,
          });
        }
      });

      var fdata = {
        detailData: DetailArray,
        invoice: selectedInvoiceNo.label,
        buyerid : selectedBuyer.value,
        seasonid : selectedSeason.value,
        shadecsvstatus : parseInt(csvAndShadeDone),
        gsmshrinkagestatus: parseInt(gsmShrinkageDone),
        cuttingagmcomments: cuttingAgmComments||'',
        shadeApprovalStatus: shadeApprovalStatus||'',
        // shadecsvstatus: 
        // gsmshrinkagestatus:
        isCheck: 1,
        ...globalValue,
      };

      instance
        .post("Grn/Str_Store_Inspection_Master_Insert", JSON.stringify(fdata))
        .then((res) => {});
      toast.success(`Successfully Saved!!!`);
      setTimeout(function () {
        loadRollData();
       setTIsShow(true);
        // resetForm()
      }, 1000);
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = () => {
    setTIsShow(true);
    setDisableBtn(false);
    setShadeImpact("");
    setSelecteShade({ label: "", value: 0 });
    setSelectedCSV({ label: "", value: 0 });
    setSelectedReqNo({ label: "", value: 0 });
    setSelectedInvoiceNo({ label: "", value: 0 });
    //  setInvoiceNoOption([]);
    setSelectedItemNo({ label: "", value: 0 });
    setItemNoOption([]);
    setSelectedItemCode({ label: "", value: 0 });
    setItemCodeOption([]);
    setSelectedLotNo({ label: "", value: 0 });
    setLotNoOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedPmItemCode({ label: "", value: 0 });
    setPdmItemCode([]);
    setSelectedItemName({ label: "", value: 0 });
    setItemName([]);

    setData([]);

                                 setUniqueData([]);
                                 setFabricData([]);
  };

  const onInputChange = (e) => {
    setShadeImpact(e.target.value);
  };

  // const loadDataList = async (byr,sgn,styl) => {
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };
  //     await instance .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + byr + "&param2=" + sgn+ "&param3=" + styl + "&param4=" +globalValue.userid, data )
  //         .then((res) => { setData(res.data.res); }) .catch((err) => { setData({}); });
  // };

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

  // const countPerPage = 15;
  // const Search = (e) => {
  //     var param = $("#search").val() === undefined ? 0 : $("#search").val();
  //     e.preventDefault();
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };

  //     instance
  //         .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + param, data)
  //         .then((res) => {
  //             setData(res.data.res);

  //         })
  //         .catch((err) => {
  //             setData({});
  //         });
  // };

  var columns = [
    {
      title: "SL",
      field: "id",
      filtering: false,

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "Style",
      field: "Style_No",
      filtering: true,
    },

    {
      title: "Item",
      field: "item",
    },
    {
      title: "PDM",
      field: "Pdm_ItemCode",
      filtering: true,
    },

    {
      title: "UOM",
      field: "UOM",
      filtering: false,
      cellStyle: { textAlign: "center" },
    },
    {
      title: "ROLL NO",
      field: "RollNo",
      filtering: true,
      cellStyle: { textAlign: "center" },
    },
    {
      title: "LOT NO",
      field: "LotNo",
      filtering: true,
      cellStyle: { textAlign: "center" },
    },

    {
      title: "ROLL (yds)",
      field: "RollQty",
      filtering: false,
      cellStyle: { textAlign: "center" },
    },
    {
      title: "Actual (yds)",
      field: "actualYds",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.actualYds}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.actualYds = e.target.value;
              setDisableBtn(false);
            }}
          />
        );
      },
    },

    {
      title: "ROLL WIDTH",
      field: "RollWidth",
      filtering: false,
    },
    {
      title: "Shade",
      width: "100px",

      field: "shade",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.shade}
            key={props.sl}
            onChange={(e) => {
              props.shade = e.target.value;
              setDisableBtn(false);
            }}
          />
        );
      },
    },

    {
      title: "Actual Width",
      field: "actualWidth",
       width: "150px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.actualWidth}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.actualWidth = e.target.value;
              setDisableBtn(false);
            }}
          />
        );
      },
    },

    
    {
      title: "CSV",
      width: "150px",

      field: "csv",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.csv}
            key={props.sl}
            onChange={(e) => {
              props.csv = e.target.value;
              setDisableBtn(false);
            }}
          />
        );
      },
    },

    // {
    //   title: "RSV",
    //   width: "300px",
    //    field: "machine",
    //    filtering:false,
    //   render: (props, olddata) => {
    //     return (
    //       <Controller
    //          control={control}
    //           name="machine"
    //          id="machine"
    //          key={props.sl}
    //         render={({ onChange, value, label, name, ref }) => (
    //           <Select
    //             classNamePrefix="select"
    //             cacheOptions
    //             defaultOptions
    //             styles={{
    //               menu: (provided) => ({
    //                 ...provided,
    //                 zIndex: 9999,
    //                 backgroundColor: "white",
    //                 color: "black",
    //               }),
    //             }}
    //             options={rsv ? rsv : []}
    //             onChange={(val) =>
    //               onChange(
    //                 (val.value, val.label),
    //                 setSelectedRsv({
    //                   label: val.label,
    //                   value: val.value,
    //                 }),
    //                 (props.rsv = val.label, props.detailsid = val.value),
    //                 setDisableBtn(false)
    //               )
    //             }
    //             value={{

    //               label: props.rsv,
    //               value: props.detailsid,
    //             }}
    //           />
    //         )}
    //         rules={{ required: "Please Select" }}
    //       />
    //     );
    //   },
    // },
// {
//   title: "RSV",
//   width: "300px",
//   filtering: false, 
//  render: (rowData) => (
//   <select
//     value={rowData.detailsid || ""}
//     onChange={(e) => {
//       const val = e.target.value;
//       rowData.detailsid = val;
//       rowData.rsv = rsv.find((r) => r.value === val)?.label;
//       setDisableBtn(false); // if needed
//     }}
//   >
//     <option value="">Select RSV</option>
//     {rsv.map((opt) => (
//       <option key={opt.value} value={opt.value}>
//         {opt.label}
//       </option>
//     ))}
//   </select>
// )

// },

{
      title: "RSV",
      field: "machine",
      filtering: false,
      render: (rowData) => (
        // <select
        
        //    value={rowData.detailsid || ""}
        //   onChange={(e) => {
        //     const val = e.target.value;

          
        //     const newData = data.map((row) =>
        //       row.tableData.id === rowData.tableData.id
        //         ? {
        //             ...row,
        //             detailsid: val,
        //             rsv: rsv.find((r) => r.value === val)?.label,
        //           }
        //         : row
        //     );

        //     setData(newData); 
        //     setDisableBtn(false); 
        //   }}
        // >
        //   <option value="">Select RSV</option>
        //   {rsv.map((opt) => (
        //     <option key={opt.value} value={opt.value}>
        //       {opt.label}
        //     </option>
        //   ))}
        // </select>
        <select
          value={
            rsv.find(opt => opt.label === rowData.rsv)?.value || ""
          }
          onChange={(e) => {
            const val = e.target.value;

            const newData = data.map((row) =>
              row.tableData.id === rowData.tableData.id
                ? {
                    ...row,
                    detailsid: val,
                    rsv: rsv.find((r) => r.value === val)?.label,
                  }
                : row
            );

            setData(newData);
            setDisableBtn(false);
          }}
        >
          <option value="">Select RSV</option>
          {rsv.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

      ),
    },

    {
      title: "Machine",
      width: "100px",

      field: "machine",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.machine}
            key={props.sl}

            onChange={(e) => {
              props.machine = e.target.value;
              setDisableBtn(false);
            }}
          />
        );
      },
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
            id="myInput100"
            defaultValue={props.remarks}
            key={props.sl}
            onChange={(e) => {
              props.remarks = e.target.value;
              setDisableBtn(false);
            }}
          />
        );
      },
    },

    {
      title: "Action",
      width: "150px",
      filtering: false,
      grow: 5,
      left: true,
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              disabled={row.id == 0 ? true : false}
              className="btn-md rounded-0"
              style={{
                backgroundColor:
                  row.detailsid != 0
                    ? "#2d862d"
                    : row.id == 0
                    ? "#bd3e08"
                    : "#321b1b",
                color: "white",
              }}
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i>Defect Entry</i>
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

//    const getColumns = (itemgroupid) => 
   
//      [
   
//       {
//         title: "SL",
//         field: "sl",
//         width: 60,
//         render: (rowData) =>
//           rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
//         filtering: false,
//         cellStyle: {
//           position: "sticky",
//           left: 0,
//           height: 10,
//           background: "#fff",
//           zIndex: 999,
         
//           padding:"0px",
//            color: "#000000",
//           height: 10,
//           textAlign: "center",
//           fontWeight: "boalder",
//         },
//         headerStyle: {
//           position: "sticky",
//           left: 0,
//           backgroundColor: "#3c8dbc",
//           color: "#fff",
//           zIndex: 1001,
//           top: "0",
//           height: 15,
//           fontSize: "15px",
//           textAlign: "center",
//           padding:"0px",
//         },
//         filterCellStyle: {
//           position: "sticky",
//           left: 0,
//           background: "#f5f5f5",
//           zIndex: 1001,
        
//         },
//       },
//     {
//       title: "Style",
//       field: "Style_No",
//       width: 100,
//       cellStyle: {
//         position: "sticky",
//         left: 60,
//         background: "#fff",
//         zIndex: 998,

//         padding:"0px",
//         color: "#000000",
//        height: 10,
//        textAlign: "center",
//        fontWeight: "boalder",
//       },
//       headerStyle: {
//         position: "sticky",
//         left: 60,
//         backgroundColor: "#3c8dbc",
//         color: "#fff",
//         zIndex: 1000,
//         padding:"0px",  
//         top: "0",
//         height: 15,
//         fontSize: "15px",
//         textAlign: "center",
//       },
   
//       filterCellStyle: {
//         position: "sticky",
//         left: 60,
//         background: "#f5f5f5",
//         zIndex: 1000,
      
//       },

//       filterComponent: () => {
//         const fieldId = `Style_No-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//           <input
//             type="text"
//             id={fieldId}
//             value={groupFilter.Style_No || ""} 
//             onChange={(e) => handleFilterChange("Style_No", e.target.value, itemgroupid)}
//             style={filterInputStyle}
//           />
//         );
//       },
//     },
    
//     {
//       title: "Item",
//       field: "item",
//       width: 100,
//       cellStyle: {
//         position: "sticky",
//         left: 160,
//         background: "#fff",
//         zIndex: 4514,
//         padding:"0px",
//           textAlign: "center",
//       },
//       headerStyle: {
//         position: "sticky",
//         left: 160,
//         backgroundColor: "#3c8dbc",
//         color: "#fff",
//         zIndex: 9854,
//         padding:"0px",
//           textAlign: "center",
//       },
//       filterCellStyle: {
//         position: "sticky",
//         left: 160,
//         background: "#f5f5f5",
//         zIndex: 9854,
      
//       },

//       filterComponent: () => {
//         const fieldId = `item-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//         <input
//           type="text"
//           id={fieldId}
//           value={groupFilter.item || ""} 
//           onChange={(e) => handleFilterChange("item", e.target.value,itemgroupid)}
//           style={filterInputStyle}
//         />
//       );
//     },
//     },

//     {
//       title: "Item PDM",
//       field: "Pdm_ItemCode",
//       width: 100,
      
//    cellStyle: {
//         position: "sticky",
//         left: 260,
//         background: "#fff",
//         zIndex: 4514,
//         padding:"0px",
//           textAlign: "center",
//       },
//       headerStyle: {
//         position: "sticky",
//         left: 260,
//         backgroundColor: "#3c8dbc",
//         color: "#fff",
//         zIndex: 9854,
//         padding:"0px",
//           textAlign: "center",
//       },
//       filterCellStyle: {
//         position: "sticky",
//         left: 260,
//         background: "#f5f5f5",
//         zIndex: 9854,
      
//       },
   
//       filterComponent: () => {
//         const fieldId = `Pdm_ItemCode-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//         <input
//           type="text"
//           id={fieldId}
//           value={groupFilter.Pdm_ItemCode || ""} 
//           onChange={(e) => handleFilterChange("Pdm_ItemCode", e.target.value,itemgroupid)}
//           style={filterInputStyle}
//         />
//       );
//     },
//     },

//     {
//       title: "UOM",
//       field: "UOM",
//       width: 70,
//       textAlign: "center",
//       filterComponent: () => {
//         const fieldId = `UOM-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//         <input
//           type="text"
//           id={fieldId}
//           value={groupFilter.UOM || ""} 
//           onChange={(e) => handleFilterChange("UOM", e.target.value,itemgroupid)}
//           style={filterInputStyle}
//         />
//       );
//     },
//     },

    
//     {
//       title: "ROLL NO",
//       field: "RollNo",
//       width: 70,
//       textAlign: "center",
//       filterComponent: () => {
//         const fieldId = `RollNo-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//         <input
//           type="text"
//           id={fieldId}
//           value={groupFilter.RollNo || ""} 
//           onChange={(e) => handleFilterChange("RollNo", e.target.value,itemgroupid)}
//           style={filterInputStyle}
//         />
//       );
//     },
//     },
    
//     {
//       title: "LOT NO",
//       field: "LotNo",
//       width: 100,
//        textAlign: "center",
//       filterComponent: () => {
//         const fieldId = `LotNo-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//         <input
//           type="text"
//           id={fieldId}
//           value={groupFilter.LotNo || ""} 
//           onChange={(e) => handleFilterChange("LotNo", e.target.value,itemgroupid)}
//           style={filterInputStyle}
//         />
//       );
//     },
//     },

//         {
//       title: "ROLL (yds)",
//       field: "RollQty",
//       width: 100,
//         textAlign: "center",
     
//       filterComponent: () => {
//         const fieldId = `RollQty-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//         <input
//           type="text"
//           id={fieldId}
//           value={groupFilter.RollQty || ""} 
//           onChange={(e) => handleFilterChange("RollQty", e.target.value,itemgroupid)}
//           style={filterInputStyle}
//         />
//       );
//     },
   
//     },
//   {
//       title: "Actual (yds)",
//       field: "actualYds",
//       width: 100,
//          filterComponent: () => {
//         const fieldId2 = `actualYds-${itemgroupid}`; 
//         const groupFilter = filters[itemgroupid] || {}; 
//         return (
//         <input
//           type="text"
//           id={fieldId2}
//           value={groupFilter.actualYds || ""} 
//           onChange={(e) => handleFilterChange("actualYds", e.target.value,itemgroupid)}
//           style={filterInputStyle}
//         />
//       );
//     },
 
//     //  render: (props, olddata) => {
//     //     return (
//     //       <input
//     //         type="text"
//     //         style={inputStyle}
//     //         id="myInput100"
//     //         defaultValue={props.actualYds}
//     //         key={props.sl}
//     //         min="0"
//     //         onChange={(e) => {
//     //           props.actualYds = e.target.value;
//     //           setDisableBtn(false);
//     //         }}
//     //       />
//     //     );
//     //   },
// render: (rowData) => {
//   return (
//     <input
//       type="number"
//       style={inputStyle}
//       value={rowData.actualYds} 
//       min="0"
//       onChange={(e) => {
//         const val = e.target.value;
//         setFabricData((prev) =>
//           // prev.map((r) =>
//           //   r.sl === rowData.sl ? { ...r, actualYds: val } : r
//           // )
//            prev.map((r) => r.sl === rowData.sl ? { ...r, actualYds: val } : r)
//         );
//         setDisableBtn(false);
//       }}
//     />
//   );
// }



//     },

//         {
//       title: "ROLL WIDTH",
//       field: "RollWidth",
//       width: 100,
//         textAlign: "center",
//       filtering: false
//     },

//       {
//       title: "Shade",
//        width: 100,
//   textAlign: "center",
//       field: "shade",
//       filtering: false,
//       // render: (props, olddata) => {
//       //   return (
//       //     <input
//       //       type="text"
//       //       style={inputStyle}
//       //       id="myInput100"
//       //       defaultValue={props.shade}
//       //       key={props.sl}
//       //       onChange={(e) => {
//       //         props.shade = e.target.value;
//       //         setDisableBtn(false);
//       //       }}
//       //     />
//       //   );
//       // },
//       render: (rowData) => {
//   return (
//     <input
//       type="text"
//       style={inputStyle}
//       value={rowData.shade} 
//       onChange={(e) => {
//         const val = e.target.value;
//         setFabricData((prev) =>
        
//           prev.map((r) => r.sl === rowData.sl ? { ...r, shade: val } : r)

//         );
//         setDisableBtn(false);
//       }}
//     />
//   );
// }

//     },

//   {
//       title: "Actual Width",
//       field: "actualWidth",
//        width: 100,
//          textAlign: "center",
//       filtering: false,
//       // render: (props, olddata) => {
//       //   return (
//       //     <input
//       //       type="number"
//       //       style={inputStyle}
//       //       id="myInput100"
//       //       defaultValue={props.actualWidth}
//       //       key={props.sl}
//       //       min="0"
//       //       onChange={(e) => {
//       //         props.actualWidth = e.target.value;
//       //         setDisableBtn(false);
//       //       }}
//       //     />
//       //   );
//       // },
//           render: (rowData) => {
//   return (
//     <input
//       type="number"
//       style={inputStyle}
//       value={rowData.actualWidth} 
//       min="0"
//       onChange={(e) => {
//         const val = e.target.value;
//         setFabricData((prev) =>
//           // prev.map((r) =>
//           //   r.sl === rowData.sl ? { ...r, actualWidth: val } : r
//           // )
//             prev.map((r) => r.sl === rowData.sl ? { ...r, actualWidth: val } : r)
//         );
//         setDisableBtn(false);
//       }}
//     />
//   );
// }
//     },

//       {
//       title: "CSV",
//       width: 100,
//   textAlign: "center",
//       field: "csv",
//       filtering: false,
//       // render: (props, olddata) => {
//       //   return (
//       //     <input
//       //       type="text"
//       //       style={inputStyle}
//       //       id="myInput100"
//       //       defaultValue={props.csv}
//       //       key={props.sl}
//       //       onChange={(e) => {
//       //         props.csv = e.target.value;
//       //         setDisableBtn(false);
//       //       }}
//       //     />
//       //   );
//       // },
//                 render: (rowData) => {
//   return (
//     <input
//       type="text"
//       style={inputStyle}
//       value={rowData.csv} 
//       min="0"
//       onChange={(e) => {
//         const val = e.target.value;
//         setFabricData((prev) =>
//           // prev.map((r) =>
//           //   r.sl === rowData.sl ? { ...r, actualWidth: val } : r
//           // )
//             prev.map((r) => r.sl === rowData.sl ? { ...r, csv: val } : r)
//         );
//         setDisableBtn(false);
//       }}
//     />
//   );
// }

//     },

//   {
//        title: "RSV",
//         width: 100,
//        field: "machine",
//        filtering:false,
//       render: (props, olddata) => {
//         return (
//           <Controller
//              control={control}
//               name="machine"
//              id="machine"
//              key={props.sl}
//             render={({ onChange, value, label, name, ref }) => (
//               <Select
//                 classNamePrefix="select"
//                 cacheOptions
//                 defaultOptions
//                  styles={{
//               menu: (provided) => ({
//                 ...provided,
//                 zIndex: 95478457,
//                 backgroundColor: "white",
//                 color: "black",
//               }),
//             }}
//                 options={rsv ? rsv : []}
//                 onChange={(val) =>
//                   onChange(
//                     (val.value, val.label),
//                     setSelectedRsv({
//                       label: val.label,
//                       value: val.value,
//                     }),
//                     (props.rsv = val.label, props.detailsid = val.value),
//                     setDisableBtn(false)
//                   )
//                 }
//                 value={{

//                   label: props.rsv,
//                   value: props.detailsid,
//                 }}
//               />
//             )}
//             rules={{ required: "Please Select" }}
//           />
//         );
//       },
//     },


//     {
//       title: "Machine",
//       width: 50,
//   textAlign: "center",
//       field: "machine",
//       filtering: false,
//       // render: (props, olddata) => {
//       //   return (
//       //     <input
//       //       type="text"
//       //       style={inputStyle}
//       //       id="myInput100"
//       //       defaultValue={props.machine}
//       //       key={props.sl}

//       //       onChange={(e) => {
//       //         props.machine = e.target.value;
//       //         setDisableBtn(false);
//       //       }}
//       //     />
//       //   );
//       // },

//                       render: (rowData) => {
//   return (
//     <input
//       type="number"
//       style={inputStyle}
//       value={rowData.machine} 
//       min="0"
//       onChange={(e) => {
//         const val = e.target.value;
//         setFabricData((prev) =>
//           // prev.map((r) =>
//           //   r.sl === rowData.sl ? { ...r, machine: val } : r
//           // )
//            prev.map((r) => r.sl === rowData.sl ? { ...r, machine: val } : r)
//         );
//         setDisableBtn(false);
//       }}
//     />
//   );
// }

//     },

//     {
//       title: "Remarks",
//       field: "remarks",
//        width: 150,
//       filtering: false,
//       // render: (props, olddata) => {
//       //   return (
//       //     <input
//       //       type="text"
//       //       style={inputStyle}
//       //       id="myInput100"
//       //       defaultValue={props.remarks}
//       //       key={props.sl}
//       //       onChange={(e) => {
//       //         props.remarks = e.target.value;
//       //         setDisableBtn(false);
//       //       }}
//       //     />
//       //   );
//       // },

//     render: (rowData) => {
//   return (
//     <input
//       type="text"
//       style={inputStyle}
//       value={rowData.remarks} 
//       min="0"
//       onChange={(e) => {
//         const val = e.target.value;
//         setFabricData((prev) =>
//           // prev.map((r) =>
//           //   r.sl === rowData.sl ? { ...r, remarks: val } : r
//           // )
//           prev.map((r) => r.sl === rowData.sl ? { ...r, remarks: val } : r)
//         );
//         setDisableBtn(false);
//       }}
//     />
//   );
// }

//     },

//     {
//       title: "Action",
//       width: "150px",
//       filtering: false,
//       grow: 5,
//       left: true,
//       render: (row) => (
//         <ul className="list-inline m-0">
//           <li className="list-inline-item">
//             <button
//               disabled={row.id == 0 ? true : false}
//               className="btn-md rounded-0"
//               style={{
//                 backgroundColor:
//                   row.detailsid != 0
//                     ? "#2d862d"
//                     : row.id == 0
//                     ? "#bd3e08"
//                     : "#321b1b",
//                 color: "white",
//               }}
//               onClick={() => handleEdit(row)}
//               type="button"
//               data-toggle="tooltip"
//               data-placement="top"
//               title="Edit"
//             >
//               <i>Defect Entry</i>
//             </button>
//           </li>
//         </ul>
//       ),
//       grow: 3,
//     },




// //     {
// //       title: "Placement",
// //       field: "placement_partname",
// //       width: 280,
// //       render: (rowData) => <ExpandableText text={rowData.placement_partname} />,
// //       filterComponent: () => {
// //         const fieldId = `placement_partname-${itemgroupid}`; 
// //         const groupFilter = filters[itemgroupid] || {}; 
// //         return (
// //         <input
// //           type="text"
// //           id={fieldId}
// //           value={groupFilter.placement_partname || ""} 
// //           onChange={(e) => handleFilterChange("placement_partname", e.target.value,itemgroupid)}
// //           style={filterInputStyle}
// //         />
// //       );
// //     },
// //     },
// //     {
// //       title: "PDM/Item Code",
// //       field: "fabric_model_pdm_sundrisecode",
// //       width: 150,
// //       render: (rowData) => <ExpandableText text={rowData.fabric_model_pdm_sundrisecode} />,
// //       filterComponent: () => {
// //         const fieldId = `fabric_model_pdm_sundrisecode-${itemgroupid}`; 
// //         const groupFilter = filters[itemgroupid] || {}; 
// //         return (
// //         <input
// //           type="text"
// //           id={fieldId}
// //           value={groupFilter.fabric_model_pdm_sundrisecode || ""} 
// //           onChange={(e) => handleFilterChange("fabric_model_pdm_sundrisecode", e.target.value,itemgroupid)}
// //           style={filterInputStyle}
// //         />
// //       );
// //     },
// //     },

// //     {
// //       title: "DSM Code",
// //       field: "dsmcode",
// //       width: 100,
// //       filterComponent: () => {
// //         const fieldId = `dsmcode-${itemgroupid}`; 
// //         const groupFilter = filters[itemgroupid] || {}; 
// //         return (
// //         <input
// //           type="text"
// //           id={fieldId}
// //           value={groupFilter.dsmcode || ""} 
// //           onChange={(e) => handleFilterChange("dsmcode", e.target.value,itemgroupid)}
// //           style={filterInputStyle}
// //         />
// //       );
// //     },
// //     },

// //     {
// //       title: "Item Color",
// //       field: "fabgridvalue_colorname",
// //       width: 150,
// //       filterComponent: () => {
// //         const fieldId = `fabgridvalue_colorname-${itemgroupid}`; 
// //         const groupFilter = filters[itemgroupid] || {}; 
// //         return (
// //         <input
// //           type="text"
// //           id={fieldId}
// //           value={groupFilter.fabgridvalue_colorname || ""} 
// //           onChange={(e) => handleFilterChange("fabgridvalue_colorname", e.target.value,itemgroupid)}
// //           style={filterInputStyle}
// //         />
// //       );
// //     },
// //     },

 
// // {
// //       title: "Item Color Code",
// //       field: "itemcolorcode",
// //       width: 150,
// //       filterComponent: () => {
// //         const fieldId = `itemcolorcode-${itemgroupid}`; 
// //         const groupFilter = filters[itemgroupid] || {}; 
// //         return (
// //         <input
// //           type="text"
// //           id={fieldId}
// //           value={groupFilter.itemcolorcode || ""} 
// //           onChange={(e) => handleFilterChange("itemcolorcode", e.target.value,itemgroupid)}
// //           style={filterInputStyle}
// //         />
// //       );
// //     },
// //     },
  
// //     {
// //       title: "Item Size",
// //       field: "itemsize",
// //       width: 150,
// //       filterComponent: () => {
// //         const fieldId = `itemsize-${itemgroupid}`; 
// //         const groupFilter = filters[itemgroupid] || {}; 
// //         return (
// //         <input
// //           type="text"
// //           id={fieldId}
// //           value={groupFilter.itemsize || ""} 
// //           onChange={(e) => handleFilterChange("itemsize", e.target.value,itemgroupid)}
// //           style={filterInputStyle}
// //         />
// //       );
// //     },
// //     },


// //     {
// //       title: "Qty",
// //       field: "Qty",
// //       width: 60,
// //       filtering: false,
// //     },

// //     {
// //       title: "Consumption",
// //       field: "reqconsumption",
// //       width: 100,
// //       filtering: false,
   
// //     },

// //     {
// //       title: "Required Qty",
// //       field: "reqqty",
// //       width: 100,
// //       filtering: false,
// //       render: (props, olddata) => {
// //         return (
// //         <div>
// //           {  props.reqqty = (parseFloat(props.reqconsumption) * parseFloat(props.Qty)).toFixed(3)}
        
// //         </div>
// //         );
// //       },
// //     },
// //     {
// //       title: "Available Qty",
// //       field: "available",
// //       width: 100,
// //       filtering: false,
// //     },
// //     {
// //       title: "Previous Issue",
// //       field: "previousIssue",
// //       width: 110,
// //       filtering: false,
// //     },
// //      {
// //       title: "Issue Qty",
// //       field: "issue",
// //       width: 100,
// //       filtering: false,
// //       render: (props, olddata) => {
// //         return (
// //           <input
// //             type="text"
// //             style={inputStyle}
// //             value={props.issueqty}
  
// //             onChange={(e) => {
       
// //                     props.issueqty = e.target.value;
// //                   setFabricData((fabricData) => [...fabricData]);
// //                 }}
           
// //           />
// //         );
// //       },
// //     },

// //     {
// //       title: "UOM",
// //       field: "uom",
// //       width: 100,
// //       filtering: false,
// //     },
    
// //     {
// //       title: "Size List",
// //       field: "sizelist",
// //       width: 150,
// //       filtering: false,
// //     },


//   ];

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
                              // setTIsShow(false);
                            setUniqueData([])
                                setData([]);
                          setFabricData([]);
                              handleChangeBuyer(e.value);
                              setSelectedInvoiceNo({ label: "", value: "" });
                             setSelectedItemCode({ label: "", value: "" });
                             setItemCodeOption([]);
                             setSelectedStyle({ label: "", value: '' });
                                  setStyleOption([]);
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
                      <label className="col-md-4  control-label required">Season:</label>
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
                               // setTIsShow(false);
                               setUniqueData([])
                                setData([]);
                               setFabricData([]);
                                // loadOrderType(selectedBuyer.value, e.value)
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                 setSelectedItemCode({ label: "", value: "" });
                                 setItemCodeOption([]);
                                  setSelectedStyle({ label: "", value: '' });
                                  setStyleOption([]);
                                loadGRNInvoiceOptions(
                                  "0",
                                  selectedBuyer.value,
                                  e.value
                                );
                                setSelectedInvoiceNo({
                                  label: "",
                                  value: 0,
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


                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Invoice:
                      </label>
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
                            options={invoiceNoOption ? invoiceNoOption : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadGRNInvoiceOptions(
                                  val,
                                  selectedBuyer.value,
                                  selectedSeason.value
                                );
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                 //setTIsShow(false),
                                 setUniqueData([]),
                                 setData([]),
                                 setFabricData([]),
                                  setSelectedItemCode({ label: "", value: "" }),
                                  
                                  setItemCodeOption([]),
                                handleChangeInvoice(val.label, "0"),
                                handleChangeItem(val.label, "0"),
                                handleChangeItemCode(val.label, "0", "0"),
                                // refreshVreviousData(),
                                setSelectedInvoiceNo({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setData([])
                              )
                            }
                            value={{
                              label: selectedInvoiceNo.label,
                              value: selectedInvoiceNo.value,
                            }}
                          />
                        )}
                      />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Style :</label>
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
                                //setTIsShow(false);
                                 setUniqueData([]);
                                 setData([]);
                                 setFabricData([]);
                                  setSelectedItemCode({ label: "", value: "" });
                                  setItemCodeOption([]);
                                handleChangeItem(
                                  selectedInvoiceNo.label,
                                  e.value
                                );
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeItemCode(
                                  selectedInvoiceNo.label,
                                  e.label,
                                  "0"
                                );
                                // loadDataList(selectedBuyer.value,selectedSeason.value,e.value);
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
                        Fabric Color:
                      </label>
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
                            options={itemCodeOption}
                            onChange={(e) => {
                              //setTIsShow(false);
                                 setUniqueData([]);
                                 setData([]);
                                 setFabricData([]);
                              handleChangeItemCode(
                                selectedInvoiceNo.label,
                                e.label,
                                "0"
                              );
                              handleChangeColor(
                                selectedInvoiceNo.label,
                                e.label
                              );
                              setSelectedItemCode({
                                label: e.label,
                                value: e.value,
                              });
                              loadItem(selectedInvoiceNo.label, e.label, "0");
                              // loadDataList(e.value,0,0);
                            }}
                            value={{
                              value: selectedItemCode.value,
                              label: selectedItemCode.label,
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
                              //setTIsShow(false);
                                 setUniqueData([]);
                                 setData([]);
                                 setFabricData([]);
                              handleChangeItemCode(
                                selectedInvoiceNo.label,
                                selectedItemCode.label,
                                e.label
                              );
                              setSelectedPmItemCode({
                                label: e.label,
                                value: e.value,
                              });
                              // loadDataList(e.value,0,0);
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
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                {/* <div className="form-group col-md-3">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label">
                                        Lot No:
                                    </label>
                                    <div className="col-md-8">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={lotNoOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedLotNo({ label: e.label,  value: e.value });
                                                                   
                                                                }}
                                                        value={{ value: selectedLotNo.value, label: selectedLotNo.label }}
                                                    />
                                                )}
                                            ref={register}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div> */}

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Item Name:</label>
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
                              //setTIsShow(false);
                                 setUniqueData([]);
                                 setData([]);
                                 setFabricData([]);
                              //  handleChangeItemCode(selectedInvoiceNo.label,selectedItemCode.label,e.label);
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
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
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
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Shade:</label>
                  <div className="col-lg-8">
                    <input
                      // autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="shadeImpact"
                      value={shadeImpact}
                      onChange={onInputChange}
                      // onChange={(e) => {
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">CSV:</label>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="csvId"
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
                          options={csvOption ? csvOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedCSV({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedCSV.label,
                            value: selectedCSV.value,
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
                  <label className="col-md-4 control-label">Width:</label>
                  <div className="col-lg-8">
                    <input
                      // autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="actualWidth"
                      value={impctWidth}
                      onChange={(e) => {
                        setImpctWidth(e.target.value);
                      }}
                      // onChange={(e) => {
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2 pt-5">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <input
                        type="checkbox"
                        id="csvAndShadeDone"
                        checked={csvAndShadeDone === 1 ? "checked" : ""}
                        onChange={handelChangeProductionComplete}
                      />
                    </div>

                    <div className="col-md-8 text-left">
                      <label htmlFor="csvAndShadeDone" className="control-label">
                         Is CSV & Shade Done?{" "}
                      </label>
                    </div>
                  </div>
                </div>

            <div className="form-group col-md-1 text-left">
              <div className="col-lg-12">
                <button className="btn btn-primary" onClick={impactsharecsv}>
                   Impact
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {data.length > 0 ? (
        <div>        
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title=""
                nodeRef={nodeRef}
                columns={columns}
                data={data}
                style={{
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  toolbar: false,
                  filtering: true,
                  selection: false,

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

                  width: "600px",
                  minBodyHeight: "500px",
                  maxBodyHeight: "650px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>



          {/* <div className="form-group col-md-12">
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
          </div> */}



          <div
          className="card-body"
          style={{ backgroundColor: "rgb(217 217 217)", paddingBottom: "5px" }}
        >
          <div className="form-row" style={{ paddingTop: "8px" }}>
           
            <div className="form-group col-md-5">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label" style={{paddingTop:"5px"}}>Cutting Comments:</label>
                <div className="col-lg-8">
                  <textarea
                    style={{ ...inputStyle, height: "37px", resize: "vertical" }}
                    value={cuttingAgmComments}
                    id="myInput100"
                    onChange={(e) => setCuttingAgmComments(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

  <div className="form-group col-md-5">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label" style={{paddingTop:"5px"}}>Shade Approval Status:</label>
                <div className="col-lg-8">
                  <textarea
                    style={{ ...inputStyle, height: "37px", resize: "vertical" }}
                    value={shadeApprovalStatus}
                    id="myInput100"
                    onChange={(e) => setShadeApprovalStatus(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>


            <div className="form-group col-md-2">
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

 {/* {uniqueData.length > 0 ? (

uniqueData.map((element, idx, arr) => {
  return (

    <div className="form-group col-md-12" >
      <div>
            <MaterialTable
            icons={tableIcons}
            title="GRN Item List"
            columns={getColumns(element.itemgroupid)}
           data={filteredData.filter((c) => c.itemgroupname == element.itemgroupname)}
          

            style={{
                  overflowY: "auto",
                  textOverflow: "ellipsis",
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
               minBodyHeight: "300px",
              overflowY: "inherit",
              overflowX: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
               
            }}
            
        

          />


</div>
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
)
})
) : isShow == false ? (
        <LoaderBar />
      ) : null} */}

    </>
  );
}
export default GrnList;
