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
//  require("./Customstyles.css");
require("./styles.css");

function InspectionByScanList() {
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

  const goForScanFieldAutofocus = React.useRef(null);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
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
  const [ScanCode, setScanCode] = useState("");
  const [pdmItemCode, setPdmItemCode] = useState([]);
  const [selectedPdmItemCode, setSelectedPmItemCode] = useState({
    label: "",
    value: 0,
  });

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

  const loadInvoice = (val) => {
    // setStyleOption(null);
    instance
      .post(`Grn/invoice_for_inspection/${
        encodeURIComponent('0')}`)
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

  useEffect(() => {
    debugger
    goForScanFieldAutofocus.current.focus();
    loadInvoice();
    loadReqOptions();
    loadBuyerOptions();
    GetUserDeletepermission();
    loadMachine();
    console.log("Called--");
  }, [page]);

  useEffect(() => {
    debugger
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 200);
    }
  }, [ScanCode]);

  const loadMachine = () => {
    return instance
      .post(`Grn/get_inspection_machine`)
      .then((res) => setMachine(res.data.res));
  };

  const loadRollData = () => {
    debugger
    var vScanCode = ScanCode;
    var newData = [];
    var duplicateCount = 0;

    if (vScanCode) {
      instance
        .post(`Grn/roll_details_for_inspection_by_scan/${
          encodeURIComponent(vScanCode)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (data) {
            data?.map((e) => {
              if (parseInt(e.GrnRollId) === result[0].GrnRollId) {
                duplicateCount = 1;
              }
            });
          }
          if (parseInt(duplicateCount) == 0) {
            newData.push(result[0]);
          } else {
            toast.error("Duplicate Found");
          }
          setData((data) => [...data, ...newData]);
        });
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
    // debugger;
    // history.push({
    //   pathname: "/store/inspection/inspection/" + row.id,
    // });

    const win = window.open("/#/store/inspection/inspection/" + row.GrnRollId);
    win.focus();
  };

  const postAllData = async (masterData) => {
    // if (selectedInvoiceNo.label) {
    var DetailArray = [];

    data.forEach((elem) => {
      if ((elem.actualYds && elem.actualWidth) || elem.id > 0) {
        DetailArray.push({
          id: elem.id,
          inspectionedby: 0,
          grnrollid: elem.GrnRollId,

          invoice: elem.invoice,
          style: elem.Style_No,
          inspectionstatus: "Pass",
          actuallength: parseFloat(elem.actualYds ? elem.actualYds : 0),
          actualwidth: parseFloat(elem.actualWidth ? elem.actualWidth : null),
          cuttableWidth: parseFloat(elem.actualWidth ? elem.actualWidth : null),
          shade: elem.shade ? elem.shade : null,
          csv: elem.csv ? elem.csv : null,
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
      isCheck: 1,
      ...globalValue,
    };

    instance
      .post("Grn/Str_Store_Inspection_Master_Insert", JSON.stringify(fdata))
      .then((res) => {});
    toast.success(`Successfully Saved!!!`);
    setTimeout(function () {
      loadRollData();
       resetForm()
    }, 1000);
    // } else {
    //   toast.error(`Please Enter All Required Fields!!!`);
    // }
  };

  const resetForm = () => {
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
  };

  const onInputChange = (e) => {
    setShadeImpact(e.target.value);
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
    // { title: "id", field: "sl"},
    {
      title: "SL",
      field: "id",
      filtering: false,

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    // {
    //   title: "BUYER",
    //   field: "buyer"
    // },
    // {
    //   title: "SEASON",
    //   field: "season"
    // },
    {
      title: "Invoice",
      field: "invoice",
      filtering: true,
    },
    {
      title: "Style",
      field: "Style_No",
      filtering: true,
    },
    // {
    //   title: "Supplier",
    //   field: "supplier"
    // },
    {
      title: "Item",
      field: "item",
    },

    {
      title: "PDM",
      field: "Pdm_ItemCode",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="Pdm_ItemCode"
            defaultValue={props.Pdm_ItemCode}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.Pdm_ItemCode = e.target.value;
              // setDisableBtn(false);
            }}
          />
        );
      },
    },
    {
      title: "ROLL COLOR",
      field: "RollColor",
      width: "20%",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="RollColor"
            defaultValue={props.RollColor}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.RollColor = e.target.value;
              // setDisableBtn(false);
            }}
          />
        );
      },
    },
    {
      title: "UOM",
      field: "UOM",

      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="UOM"
            defaultValue={props.UOM}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.UOM = e.target.value;
              // setDisableBtn(false);
            }}
          />
        );
      },
      cellStyle: { textAlign: "center" },
    },
    {
      title: "ROLL NO",
      field: "RollNo",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="RollNo"
            defaultValue={props.RollNo}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.RollNo = e.target.value;
              // setDisableBtn(false);
            }}
          />
        );
      },
      cellStyle: { textAlign: "center" },
    },
    {
      title: "LOT NO",
      field: "LotNo",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="LotNo"
            defaultValue={props.LotNo}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.LotNo = e.target.value;
              // setDisableBtn(false);
            }}
          />
        );
      },
      cellStyle: { textAlign: "center" },
    },

    {
      title: "ROLL (yds)",
      field: "RollQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            id="RollQty"
            defaultValue={props.RollQty}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.RollQty = e.target.value;
              // setDisableBtn(false);
            }}
          />
        );
      },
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
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            id="RollWidth"
            defaultValue={props.RollWidth}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.RollWidth = e.target.value;
              // setDisableBtn(false);
            }}
          />
        );
      },
    },
    {
      title: "Shade",
      width: "250px",

      field: "shade",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            //  id="shade"
            id="myInput100"
            defaultValue={props.shade}
            //  value={props.shade}
            key={props.sl}
            //  min="0"

            onChange={(e) => {
              props.shade = e.target.value;
              setDisableBtn(false);
              // setData((data)=>[...data])
            }}
          />
        );
      },
    },

    {
      title: "Actual Width",
      field: "actualWidth",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.actualWidth}
            // value={props.actualWidth}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.actualWidth = e.target.value;
              setDisableBtn(false);
              // setData((data)=>[...data])
            }}
          />
        );
      },
    },

    // {
    //   title: "Machine          ",
    //   width: "250px",
    //    field: "machine",
    //    filtering:false,
    //   render: (props, olddata) => {
    //     //debugger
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
    //             options={machine ? machine : []}
    //             onChange={(val) =>
    //               onChange(
    //                 (val.value, val.label),
    //                 setSelectedMachine({
    //                   label: val.label,
    //                   value: val.value,
    //                 }),
    //                 (props.machine = val.label, props.machineId = val.value),
    //                 setDisableBtn(false)
    //               )
    //             }
    //             value={{

    //               label: props.machine,
    //               value: props.machineId,
    //             }}
    //           />
    //         )}
    //         rules={{ required: "Please Select" }}
    //       />
    //     );
    //   },
    // },

    {
      title: "CSV",
      width: "250px",

      field: "csv",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            //  id="shade"
            id="myInput100"
            defaultValue={props.csv}
            //  value={props.csv}
            key={props.sl}
            //  min="0"

            onChange={(e) => {
              props.csv = e.target.value;
              setDisableBtn(false);
              // setData((data)=>[...data])
            }}
          />
        );
      },
    },

    {
      title: "Machine",
      width: "250px",

      field: "machine",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            //  id="shade"
            id="myInput100"
            defaultValue={props.machine}
            // value={props.machine}
            key={props.sl}
            //  min="0"

            onChange={(e) => {
              props.machine = e.target.value;
              setDisableBtn(false);

              //  setData((data)=>[...data])
            }}
          />
        );
      },
    },

    // {
    //   title: "CSV",
    //   width: "250px",
    //    field: "csv",
    //    filtering:false,
    //   render: (props, olddata) => {

    //     return (
    //       <Controller
    //         control={control}
    //          name="csv"
    //          id="csv"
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
    //             options={csvOption ? csvOption : []}
    //             onChange={(val) =>
    //               onChange(
    //                 (val.value, val.label),
    //                 setDisableBtn(false),
    //                 // setSelectedMachine({
    //                 //   label: val.label,
    //                 //   value: val.value,
    //                 // }),
    //                 (props.csv = val.label, props.csvid = val.value)
    //               )
    //             }
    //             value={{

    //               label: props.csv,
    //               value: props.csvid,
    //             }}
    //           />
    //         )}
    //         rules={{ required: "Please Select" }}
    //       />
    //     );
    //   },
    // },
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

    // {
    //   title: "Action",
    //   width: "150px",
    //   filtering: false,
    //   grow: 5,
    //   left: true,
    //   render: (row) => (
    //     <ul className="list-inline m-0">
    //       <li className="list-inline-item">
    //         <button
    //           disabled={row.id == 0 ? true : false}
    //           className="btn-md rounded-0"
    //           style={{
    //             backgroundColor:
    //               row.detailsid != 0
    //                 ? "#2d862d"
    //                 : row.id == 0
    //                 ? "#bd3e08"
    //                 : "#321b1b",
    //             color: "white",
    //           }}
    //           onClick={() => handleEdit(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Edit"
    //         >
    //           <i>Defect Entry</i>
    //           {/* <i className="fa fa-telegram" aria-hidden="true"></i> */}
    //         </button>
    //       </li>
    //     </ul>
    //   ),
    //   grow: 3,
    // },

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
              onClick={() => {
                handleEdit(row);
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i>Defect Entry</i>
              {/* <i className="fa fa-telegram" aria-hidden="true"></i> */}
            </button>
          </li>
        </ul>
      ),
      grow: 3,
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
                <div
                  className="form-group col-md-4 col-sm-6 p-4 mr-2"
                  style={{
                    backgroundColor: "#44B7E1",
                    color: "blue",
                    borderRadius: "5px",
                  }}
                >
                  <div className="row">
                    <div className="col-lg-4 ">
                      <label className="control-label required">
                        Go For Scan:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autocomplete="off"
                        ref={goForScanFieldAutofocus}
                        type="text"
                        id="ScanCode"
                        style={inputStyle}
                        name="ScanCode"
                        value={ScanCode}
                        onChange={(e) => {
                          setScanCode(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>

             
                <div className="form-group col-md-3">
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button
                      id="find"
                      className="btn btn-primary"
                      onClick={loadRollData}
                    >
                      <i className="fa fa-search fa-sm"></i> Find
                    </button>
                    {/* <button
                      type="button"
                      className="btn btn-danger"
                      onClick={resetForm}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button> */}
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

            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">CSV:</label>
                  <div className="col-lg-8">

                      <input
                      // autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="actualWidth"
                      value={impctWidth}
                      onChange={(e)=>{
                        setImpctWidth(e.target.value)
                      }}
                      // onChange={(e) => {
                    />                
                  </div>
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3 text-left">
              <div className="col-lg-12">
                <button className="btn btn-primary" onClick={impactsharecsv}>
                  <i className="fa fa-bolt"> </i> Impact
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {data.length > 0 ? (
        <div>
          {/* <Grid container spacing={1}>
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
                  filtering:true,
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
          </Grid> */}

          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title=""
                nodeRef={nodeRef}
                columns={columns}
                data={data}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  toolbar: false,
                  filtering: true,
                  selection: false,

                  paging: false,

                  // headerStyle: {
                  //   position: "sticky",
                  //   top: "0",
                  //   backgroundColor: "#3c8dbc",
                  //   color: "#fff",
                  //   height: 10,

                  //   fontSize: "12px",
                  //   textAlign: "center",
                  // },
                  // cellStyle: {
                  //   position: "sticky",
                  //   color: "#000000",
                  //   height: 25,
                  //   textAlign: "center",
                  //   fontWeight: "boalder",
                  // },
                  // rowStyle: {
                  //   height: 25,
                  //   padding: 2,
                  // },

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
                  maxBodyHeight: "600px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>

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
                {/* <button className="btn btn-danger" onClick={resetForm}>
                  <i className="fa fa-repeat "> </i> Reset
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
                </button> */}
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
export default InspectionByScanList;
