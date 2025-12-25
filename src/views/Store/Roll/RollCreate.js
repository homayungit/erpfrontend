import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import { ExcelRenderer } from "react-excel-renderer";
import { Table, Upload } from "antd";
import XLSX from "xlsx";

function ExcelDateToJSDate(serial) {
  var utc_days = Math.floor(serial - 25569);
  var utc_value = utc_days * 86400;
  var date_info = new Date(utc_value * 1000);

  var fractional_day = serial - Math.floor(serial) + 0.0000001;

  var total_seconds = Math.floor(86400 * fractional_day);

  var seconds = total_seconds % 60;

  total_seconds -= seconds;

  var hours = Math.floor(total_seconds / (60 * 60));
  var minutes = Math.floor(total_seconds / 60) % 60;

  return new Date(
    date_info.getFullYear(),
    date_info.getMonth(),
    date_info.getDate(),
    hours,
    minutes,
    seconds
  );
}

var initialDate = [
  {
    "title": "Style Name",
    "dataIndex": "style",
    "type": "Text",
    "SerialNo": 1,
    
  },

  {
    "title": "Item Name*",
    "dataIndex": "itemName",
    "type": "Text",
    "SerialNo": 2,
    
  },
  {
    "title": "PDM/Item Code",
    "dataIndex": "pdmoritemcode",
    "type": "Text",
    "SerialNo": 3
  },
  {
    "title": "Description*",
    "dataIndex": "description",
    "type": "Text",
    "SerialNo": 4
  },
  {
    "title": "Roll Color*",
    "dataIndex": "rollColor",
    "type": "Text",
    "SerialNo": 5
  },
   {
    "title": "UOM*",
    "dataIndex": "uom",
    "type": "Text",
    "SerialNo": 6
  },
  {
    "title": "Lot No",
    "dataIndex": "lotNo",
    "type": "Text",
    "SerialNo": 7
  },

  {
    "title": "Consignment No*",
    "dataIndex": "consignment",
    "type": "Text",
    "SerialNo": 8
  },
  {
    "title": "Bell No",
    "dataIndex": "bellNo",
    "type": "Text",
    "SerialNo": 9
  },

  {
  "title": "Roll No*",
  "dataIndex": "rollNo",
  "type": "Text",
  "SerialNo": 10
},  {
  "title": "Roll Qty(yds)*",
  "dataIndex": "rollQty",
  "type": "Number",
  "SerialNo": 11
}, {
  "title": "Roll Width*",
  "dataIndex": "rollWidth",
  "type": "Number",
  "SerialNo": 12
}, {
  "title": "Roll Shrinkage Warp",
  "dataIndex": "rollShrinkageWarp",
  "type": "Text",
  "SerialNo": 13
}, {
  "title": "Roll Shrinkage Weft",
  "dataIndex": "rollshrinkageWeft",
  "type": "Text",
  "SerialNo": 14
}, {
  "title": "Roll Shade",
  "dataIndex": "rollShade",
  "type": "Text",
  "SerialNo": 15
}, {
  "title": "Net Weight",
  "dataIndex": "netweight",
  "type": "Number",
  "SerialNo": 16
}, {
  "title": "Gross Weight",
  "dataIndex": "grossweight",
  "type": "Number",
  "SerialNo": 17
}]

function RollCreate() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };

  const { Id, invoiceno } = useParams();

  var initialValue = {
    invoiceNumber: "",
    consignmentNumber: "",
    challanNumber: "",
    lcNumber: "",
  };

  const [editdata, seteditdata] = useState({});
  const [data, setData] = useState([]);
  const [rollData, setRollData] = useState([]);
  const [initialData, setInitialData] = useState(initialValue);
  const [invoiceData, setInvoiceData] = useState([]);
  const [handleShowRoll, sethandleShowRoll] = useState(false);
  const [handleViewRoll, sethandleViewRoll] = useState(false);
  const [ExceletableData, setExceletableData] = useState();
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);
  const [column, setcolumn] = useState(initialDate);
  const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
  const [grnId, setGrnId] = useState(0);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [invoiceOption, setInvoiceOption] = useState();
  const [selectedInvoice, setSelectedInvoice] = useState({ label: "", value: 0 });
  const [totalRollQty, setTotalRollQty] = useState(0);
  const [totalRollWidth, setTotalRollWidth] = useState(0);
  
  const [supplierData, setSupplierData] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });

  const components = {
    body: {},
  };

  const columns = column.map((col) => {
    if (!col.editable) {
      return col;
    }

    return {
      ...col,
      onCell: (record) => ({
        record,
        // editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave: this.handleSave,
      }),
    };
  });

  useEffect(() => {
    loadBuyerOptions();
    GetByID(Id);
    getDate();
    initialLoadOptions();

    handleChangeBuyer(1)
  }, [Id], [invoiceno]);

  const initialLoadOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
  };



  const loadBuyerOptions = () => {
    instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeSeason = (buyer, season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance.post(`Common/get_grn_style_by_buyer_season/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}`)
        .then((res) => setStyleOption(res.data.res));
  };

  const loadSeason = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption(null);
    instance.post(`Common/buyerwiseseason/${
      encodeURIComponent(val)}`).then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeInvoice = (val) => {
    // setSelectedBuyer({  label: "", value: 0});
    // setSelectedSeason({  label: "", value: 0});
    // setSelectedStyle({  label: "", value: 0});

  };

  const handleChangeBuyer = async (value) => {


    setExceletableData([]);
    resetForm();
    var tableData = initialDate;
    if (tableData === null) {
      setExceletableData(tableData);
      return;
    } else {
      var xlxsData = [];
      tableData.forEach((element) => {
        var x = element.title;
        var a = {};
        a[x] = "";
        xlxsData.push(a);
      });
      setXlxsHeaderData(xlxsData);
      setExceletableData(tableData);
      setcolumn(tableData);
    }

  };

  const loadInvoice = (buyer, season,search) => {
    debugger
    instance.post(`CuttingRoomMagt/grn_invoice_by_buyer_season/${
      encodeURIComponent(buyer)}/${
        encodeURIComponent(season)}/${
          encodeURIComponent(search)}`).then((res) => 
    {
      setInvoiceOption(res.data.res)
      console.log(res.data.res)
    });
    

  };



  // const loadInvoiceData = ()=>{
  //   setInvoiceData([]);

  //     instance
  //     .post(`Grn/get_roll_details_by_grnid/${Id}/${invoiceno}`)
  //       .then((res) => {
  //         var result = JSON.parse(res.data.res);
  //         setInvoiceData(result[0]);
  //         console.log(invoiceData)
  //         loadGrnData(Id,result[0].itemgroupId,result[0].InvoiceNo)
  //       });

  // }

  const downloadxls = (e) => {

if(selectedSeason.value){
  console.log(xlxsHeaderData);
  e.preventDefault();
  const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
  /* generate XLSX file and send to client */
  XLSX.writeFile(wb, selectedInvoice.label + "_roll_template.xlsx");
}else{
  toast.error("Please select a Season & Invoice")
}
    
  };

  const loadRollData = (grnid) => {
    debugger
    setRollData([]);
    instance
      .post(`Grn/get_roll_list_by_grnid/${
        encodeURIComponent(grnid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setRollData(result);

      });

  }


  const loadGrnData = () => {
    var invoice = selectedInvoice.label == "" ? "0" : selectedInvoice.label;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var style = selectedStyle.label == "" ? "0" : selectedStyle.label;
    debugger
    if (invoice != "0" || style != "0") {
      setData([]);
      instance
        .post(`Grn/get_grn_details_for_roll_upload/${
          encodeURIComponent(invoice)}/${
            encodeURIComponent(buyerid)}/${
              encodeURIComponent(seasonid)}/${
                encodeURIComponent(style)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          setData(result);

        });
    } else {
      toast.error("Please select an invoice or a style")
    }


  }

  var errorArray = [];
  const handleSubmitRoll = (e) => {
    e.preventDefault();
debugger
    var counter = 0;

    // rows.forEach((element) => {

      // (async (element) => {
        // if (element != null) {


          var fdata = {
            // ...rows,
            detailData : rows,
            buyerId: selectedBuyer.value,
            seasonId:  selectedSeason.value,
            invoice: selectedInvoice.label,
            supplierId: selectedSupplier.value,
            active: 1,
            id: 0,
            isCheck: 1,
            grnid: grnId,
            ...globalValue,
          };

           instance
            .post("Grn/Str_Roll_Details_Insert", JSON.stringify(fdata))
            .then((res) => {
                var result = res.data.res
                if(result == 'Same Invoice Already Exists'){
                  toast.error(result)
                }else{
                  toast.success(result);
                }

             

            })
            .catch((error) => console.log(error));
        // }
        // if (rows.length === counter) {

        //   toast.success(`Successfully uploaded!!!`);
        //   sethandleShowRoll(false)
        // }
      // })(element);
    // });
    setrows([]);
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    resetForm();
  };



  const fileHandler = (fileList) => {
debugger
    let fileObj = fileList;
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    if (!fileObj) {
      this.setState({
        errorMessage: "No file uploaded!",
      });
      return false;
    }
    //console.log("fileObj.type:", fileObj.type);
    if (
      !(
        fileObj.type === "application/vnd.ms-excel" ||
        fileObj.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      )
    ) {
      this.setState({
        errorMessage: "Unknown file format. Only Excel files are uploaded!",
      });
      return false;
    }

    //just pass the fileObj as parameter
    ExcelRenderer(fileObj, (err, resp) => {
      if (err) {
        console.log(err);
      } else {
        let newRows = [];
        let textVar = "[";

        var headerInfo = resp.rows[0];

        resp.rows.slice(1).map((row, index) => {
          if (row && row.length > 0) {

            var rowValue = [];
            headerInfo.map((e, eidnx) => {
              let rowCell = row[eidnx];

              rowCell = rowCell == undefined ? "" : rowCell;
              rowValue.push({ Name: e, Value: rowCell });
            });


            var check = [];
            rowValue.forEach((element) => {
              if (element.Value !== "") {
                check.push(element);
              }
            });
            if (check.length > 0) {
              textVar += (index > 0 ? "," : "") + '{"key":' + index;

              column.map((e, eidnx) => {
                if (e.type == "Date") {

                  let stringToDate =
                    '"' +
                    (rowValue.filter((f) => f.Name == e.title)[0].Value == ""
                      ? ""
                      : moment(
                        ExcelDateToJSDate(
                          rowValue.filter((f) => f.Name == e.title)[0].Value
                        )
                      ).format("DD-MM-yyyy")) +
                    '"';

                  textVar += ',"' + e.dataIndex + '":' + stringToDate; //+ ',';
                } else if (e.type == "Text") {
                  //debugger;
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    '"' +
                    rowValue.filter((f) => f.Name == e.title)[0].Value +
                    '"';
                } else {
                  //debugger;
                  textVar +=
                    ',"' +
                    e.dataIndex +
                    '":' +
                    '"' +
                    rowValue.filter((f) => f.Name == e.title)[0].Value +
                    '"';
                }
              });

              textVar += "}";
            }

          }
        });
        textVar += "]";

        console.log(textVar);
        newRows = JSON.parse(textVar);


        if (newRows.length === 0) {
          toast.error("No data found");
          return false;
        } else {

          setrows(newRows);
          seterrorMessage([]);
          var totalRollQty = 0;
          var totalRollWidth = 0;
          newRows.forEach((element) =>{
            if (typeof parseInt(element.rollQty) === 'number' && typeof parseFloat(element.rollWidth) === 'number' ) {
              totalRollQty +=parseInt(element.rollNo);
              totalRollWidth +=parseFloat(element.rollQty);
            }
          })
          // setTotalRollQty(totalRollQty);

          setTotalRollQty(newRows.length);
          setTotalRollWidth(totalRollWidth)
          
        }
      }
    });
    return false;
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;

  };



  const onInputChange = e => {

    setInitialData({ ...initialData, [e.target.name]: e.target.value });

  };




  const GetByID = async (Id) => {
    debugger
    return instance.post(`Grn/get_strRequisition_by_masterid/${encodeURIComponent(Id)}`).then((res) => {

      var result = JSON.parse(res.data.res);
      seteditdata(result[0]);
      console.log(editdata)
    });
  };


  const schema = Yup.object().shape({
    id: Yup.string(),
    storename: Yup.string().required("Store name is required"),
    storetypeid: Yup.string(),
    remarks: Yup.string()
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  // const onInputChange = (e) => {
  //   seteditdata({ ...editdata, [e.target.name]: e.target.value });
  // };

  const feedbackRowGen = (e) => {

    setGrnId(0);
    setGrnId(e.id)
    var tableRowData = {};
  };


  
  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...rows];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);
    var totalRoll = 0;
    var totalWidth = 0; 
   
    
dataDelete.forEach((elecment)=>{
  totalRoll  += parseInt(elecment.rollNo);
  totalWidth += parseFloat(elecment.rollQty);
 
})

          setTotalRollQty(dataDelete.length);
          setTotalRollWidth(Math.ceil(totalWidth));
         

    setrows([...dataDelete]);
    resolve();
  };


  const resetForm = (e) => {
    setData([]);
    setrows([]);
    setSelectedSupplier({ value: 0, label: "" });
    setSelectedBuyer({ value: 0, label: "" });
    setSelectedSeason({ value: 0, label: "" });
    setSelectedStyle({ value: 0, label: "" });
    setSelectedInvoice({ value: 0, label: "" });
    setInvoiceOption([]);
    setSeasonOption([]);
    // setcolumn([]);
    // setExceletableData([]);
    setInitialData({
      invoiceNumber: "",
      consignmentNumber: "",
      challanNumber: "",
      lcNumber: "",
    });
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    loadBuyerOptions(1);

  };


  var columns2 = [
    { title: "id", field: "id", hidden: true, filtering: false },

    {
      title: "SL",
      field: "sl",
      filtering: false,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "ACTION",
      grow: 5,
      screenLeft: true,
      render: (rowData) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ backgroundColor: "#96581a", height: "35px" }}


              onClick={() => {
                feedbackRowGen(rowData);
                sethandleShowRoll(true);
              }
              }
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >

              <span style={{ fontSize: "15px", color: "white" }}> Upload Roll</span>
            </button>
          </li>
        </ul>
      ),
      grow: 5,
    },

    {
      title: "ACTION",
      grow: 5,
      screenLeft: true,
      render: (rowData) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ backgroundColor: "#76781a", height: "35px" }}


              onClick={() => {
                loadRollData(rowData.id);
                sethandleViewRoll(true);
              }
              }
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Check Roll"
            >
              {/* <i className="fa fa-edit"></i> */}
              <span style={{ fontSize: "15px", color: "white" }}> Check Roll</span>
            </button>
          </li>
        </ul>
      ),
      grow: 5,
    },

    {
      title: "Item",
      field: "item",
      width: "150px"

    },

    {
      title: "PDM / Item Code",
      field: "itemCode",
      width: "150px"
    },

    {
      title: "Fabric Colour",
      field: "color",
      width: "150px"
    },


    {
      title: "Order Qty",
      field: "orderQty",
      filtering: false,
    },

    // {
    //   title: "Previous Received",
    //   field: "previousReceived",
    // },



    {
      title: "Required Qty",
      field: "requiredQty",
      filtering: false,
    },

    {
      title: "INV Unit Qty",
      field: "invUnitQty",
      filtering: false,

    },

    {
      title: "RCV Unit Qty",
      field: "rcvUnitQty",
      filtering: false,


    },
    {
      title: "INV Roll Qty",
      field: "invRollQty",

    },
    {
      title: "RCV Roll Qt",
      field: "rcvRollQty",

    },
    
    {
      title: "Description",
      field: "itemDetails",
      width: "350px"
    },
  ];

  var columnsRoll = [
    { title: "id", field: "id", hidden: true },

    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Style",
      field: "style",
    
    },

    {
      title: "Item Name",
      field: "itemName",
     
    },

    {
      title: "PDM/Item Code",
      field: "pdmoritemcode",
     
    },

    {
      title: "Description",
      field: "description",
      width: "30%"
      
    },

    {
      title: "Consignment",
      field: "consignment",
    },
    {
      title: "Bale No",
      field: "bellNo",
    },

    {
      title: "ROLL NO",
      field: "rollNo",
    },

    {
      title: "LOT NO",
      field: "lotNo",
    },

    {
      title: "UOM",
      field: "uom",
    },

    {
      title: "ROLL QTY(yds)",
      field: "rollQty",
    },
    {
      title: "ROLL WIDTH",
      // field: "rollWidth",
      // length:5,
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="text"
            style={inputStyle}          
            defaultValue={parseFloat(props.rollWidth).toFixed(3)}
            key={props.sl}
           
          />
        );
      },
      
    },

    {
      title: "ROLL COLOR",
      field: "rollColor",
    },
    {
      title: "ROLL SHRINKAGE WARP",
      field: "rollShrinkageWarp",
    },
    {
      title: "ROLL SHRINKAGE WEFT",
      // field: "rollShrinkageWeft",
      field: "rollshrinkageWeft",
    },

    {
      title: "ROLL SHADE",
      field: "rollShade",
    },
    {
      title: "Net Weight",
      field: "netweight",
    },
    {
      title: "Gross Weight",
      field: "grossweight",
    },
  ];

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
            <div className="form-row pt-2">


              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                          options={buyerOption}
                          onChange={(e) => {
                            setrows([]);
                            loadSeason(e.value);
                           
                            handleChangeSeason(e.value, '0')
                            setSelectedBuyer({ label: e.label, value: e.value });
                            setSelectedInvoice({ label: '', value: 0 });
                            setInvoiceOption([]);
                            setSelectedSeason({ label: '', value: 0 });
                            // loadInvoice(e.value, '0','0');
                            // loadDataList(selectedInvoice.label,e.value,0,0);
                          }}
                          value={{ value: selectedBuyer.value, label: selectedBuyer.label }}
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
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                            options={seasonOption}
                            onChange={(e) => {
                              setrows([]);
                              setSelectedInvoice({ label: '', value: 0 });
                              setSelectedSeason({ label: e.label, value: e.value });
                               loadInvoice(selectedBuyer.value, e.label,'0');
                              // setSelectedInvoice({ label: '', value: 0 });

                              //  loadDataList(selectedInvoice.label,selectedBuyer.value,e.value,0);
                            }}
                            value={{ value: selectedSeason.value, label: selectedSeason.label }}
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
                    <label className="control-label required">Invoice No:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                          options={invoiceOption}
                          onInputChange={(val) => {
                            if (typeof val === "string") {
                              loadInvoice(selectedBuyer.value, selectedSeason.label, val);
                            }
                          }}

                          onChange={(e) => {

                            setrows([]);
                            handleChangeInvoice(e.value);
                            setSelectedInvoice({ label: e.label, value: Math.ceil(e.smv) });
                            //  loadDataList(e.label,0,0,0);
                          }}
                          value={{ value: selectedInvoice.value, label: selectedInvoice.label }}
                        />

                      )}
                      name="invoiceNo"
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

            








            </div>

            
            <div className="form-row  pt-2">             
        

                <div className="form-group col-md-12">
                <div className="pull-right">
                <ul className="list-inline m-0" style={{ paddingLeft: "50px" }}>
                      <>
                      <li className="list-inline-item">
                      <label className="control-label" style={{backgroundColor:"#b75a18b0", color:"white"
                                  , fontWeight:"bolder", fontSize:"17px", height: "43px", width: "250px", paddingTop:"7px", paddingRight:"10px"}}>Invoice Total Roll(yds): {selectedInvoice.value}</label>
                        </li>
                        <li className="list-inline-item"  style={{height: "40px"}} >
                          <Upload
                          style={{height: "40px"}}
                           disabled={selectedInvoice.label =='' || selectedSupplier.label ==''?true:false}
                            // className="pl-6"
                            name="file"
                            beforeUpload={fileHandler}
                            onRemove={() => setrows([])}
                            multiple={false}
                          >
                            <Button  style={{height: "40px"}} disabled={selectedInvoice.label =='' || selectedSupplier.label ==''?true:false} type="upload">Upload Excel File</Button>
                          </Upload>
                        </li>




                        <li className="list-inline-item">
                          <Button
                            disabled={selectedInvoice.label ==''?true:false}
                            onClick={(e) => {
                              downloadxls(e);
                            }}
                            className="btn btn-success"
                            style={{ height: "40px" }}
                          >
                            Export
                            <i className="fa fa-download" aria-hidden="true"></i>{" "}
                          </Button>
                        </li>

                        <li className="list-inline-item">
                        <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                        </li>

                        <li className="list-inline-item">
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
                        </li>

                      </>
                    </ul>

                </div>
              </div>


            
            </div>
          </div>

          <div hidden
            className="card-body"
            style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
          >



            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Received Date:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="receiveDate"
                      id="receiveDate"
                      value={invoiceData.ReceivedDate == undefined ? "" : invoiceData.ReceivedDate}
                      // defaultValue={receiveDate}                    
                      // onChange={(e) => {
                      //   setReceiveDate(e.target.value);

                      // }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Invoice No:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="invoiceNumber"
                      value={invoiceData.InvoiceNo == undefined ? "" : invoiceData.InvoiceNo}
                      // onChange={onChangeInvoice}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Invoice Date:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="invoiceDate"
                      id="invoiceDate"
                      value={invoiceData.InvoiceDate == undefined ? "" : invoiceData.InvoiceDate}
                      // defaultValue={invoiceDate}
                      // value={fromdate}
                      // onChange={(e) => {
                      //   setInvoiceDate(e.target.value);

                      // }}
                      ref={register}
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
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="consignmentNumber"
                      // value={initialData.consignmentNumber}
                      // onChange={onInputChange}
                      value={invoiceData.ConsignmentNo == undefined ? "" : invoiceData.ConsignmentNo}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>




            </div>

            <div className="form-row pt-2">

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Challan No:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="challanNumber"
                      value={invoiceData.ChallanNo == undefined ? "" : invoiceData.ChallanNo}

                      onChange={onInputChange}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">L / C No:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="lcNumber"
                      value={invoiceData.LcNo == undefined ? "" : invoiceData.LcNo}
                      onChange={onInputChange}

                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>



              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Fabric Wash Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="lcNumber"
                      value={invoiceData.washtype == undefined ? "" : invoiceData.washtype}
                      onChange={onInputChange}

                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group pull-right col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Transport Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="lcNumber"
                      value={invoiceData.transportType == undefined ? "" : invoiceData.transportType}
                      onChange={onInputChange}

                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>






            </div>



            <div className="form-row  pt-2">



              <div className="form-group pull-right col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Item Group:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="lcNumber"
                      value={invoiceData.itemgroup == undefined ? "" : invoiceData.itemgroup}
                      onChange={onInputChange}

                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>

                  <button className="btn btn-primary" onClick={resetForm}>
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

            </div>


          </div>
        </div>
      </div>


      {rows.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="Roll List"
                // onSelectionChange={handleSelectChange}
                columns={columnsRoll}
                data={rows}
                icons={tableIcons}
                // style={{
                //   whiteSpace: "pre",
                //   overflowY: "auto",
                //   overflowX: "auto",
                //   textOverflow: "ellipsis",
                // }}
                options={{
                  // grouping: true,
                  tableLayout: "fixed",
                  filtering: false,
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

                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                  },
                  cellStyle: {
                    // backgroundColor: "#05AABE",
                    // color: "#fff",
                    height: 8,
                    padding: 2,
                    textAlign: "center",
                  },
                  rowStyle: {
                    // fontSize: "13px",
                    // border: "none",
                    height: 8,
                    padding: 2,
                  },
                  width: "600px",
                  maxBodyHeight: "2000px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                editable={{
            
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                         handleRowDelete(deleteData, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>

          <div>
      <div className="form-row">
      <div className="form-group col-md-3">
      </div>
      <div className="form-group col-md-5 " style={{   height:"40px"
         , backgroundColor:"#1a8cff",  }}>
          <div className="pull-left" style={{ marginRight: "1.5em", marginTop:"10px", height:"25px", fontSize:"15px"
         ,  color:"White", fontWeight:"bolder" }}>
            <label style={{marginLeft:"40px"}}> No Of Roll: {totalRollQty}</label>
            <label style={{marginLeft:"120px"}}> Roll Yds: {totalRollWidth.toFixed(3)}</label>
           
          </div>
        </div>
        <div className="form-group col-md-4">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-primary"
                 onClick={handleSubmitRoll}
                //  disabled={  Math.ceil(selectedInvoice.value) >= (Math.ceil(totalRollWidth) - 1) &&  Math.ceil(selectedInvoice.value) <= ((Math.ceil(totalRollWidth) + 1) )  ? false : true}
                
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
      )}

      <React.Fragment>
        <Modal
          show={handleShowRoll}
          // onHide={handleCloseFeedbackSlNo}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              setrows([]);
              sethandleShowRoll(false);
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Upload Roll Details</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>

            <div>

              <div
                className="card-body"
                style={{ backgroundColor: "#D3ECA7", paddingTop: "5px", paddingLeft: "5px" }}
              >

                <div className="form-row pt-2">

                  <div className="col-md-12 pull-right">
                    <div className="row form-group">
                      <ul className="list-inline m-0" style={{ paddingLeft: "50px" }}>
                        <>
                          <li className="list-inline-item  pl-6">
                            <Upload
                              className="pl-6"
                              name="file"
                              beforeUpload={fileHandler}
                              onRemove={() => setrows([])}
                              multiple={false}
                            >
                              <Button type="upload">Upload Excel File</Button>
                            </Upload>
                          </li>




                          <li className="list-inline-item">
                            <Button
                              onClick={(e) => {
                                downloadxls(e);
                              }}
                              className="btn btn-success"
                              style={{ height: "40px" }}
                            >
                              Export
                              <i className="fa fa-download" aria-hidden="true"></i>{" "}
                            </Button>
                          </li>

                        </>
                      </ul>
                    </div>
                  </div>


                </div>
              </div>
            </div>
            {ExceletableData && ExceletableData.length > 0 ? (
              <>
                <div
                  className="row form-group"
                // style={{ marginTop: 20, overflowX: "scroll"}}
                >
                  <Table
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      width: "100%",
                      paddingLeft: "10px",
                      paddingRight: "10px"
                    }}
                    pagination={false}
                    components={components}
                    // rowClassName={() => "editable-row"}
                    dataSource={rows}
                    columns={columns}
                    bordered
                  //size="middle"
                  //  scroll={{ x: "calc(800px + 50%)", y: 240 }}
                  />
                </div>
                <br />

              </>
            ) : (
              <div
                style={{
                  top: "50%",
                  left: "40%",
                  width: "100%",
                  height: "50px",
                  color: "white",
                  position: "absolute",
                  textAlign: "center",
                  margin: "auto",
                  paddingLeft: "10px",
                  paddingRight: "10px"
                }}
              >
                <h1 style={{ margin: "auto" }}>Please Create Template First</h1>
              </div>
            )}

          </Modal.Body>
          <Modal.Footer

          >
            <Button variant="primary"
              onClick={handleSubmitRoll}
            >
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => { setrows([]); sethandleShowRoll(false) }}
            >
              Close
            </Button>

          </Modal.Footer>
        </Modal>
      </React.Fragment>

      <React.Fragment>
        <Modal
          show={handleViewRoll}
          // onHide={handleCloseFeedbackSlNo}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              setrows([]);
              sethandleViewRoll(false);
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Roll Details</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {columnsRoll.length > 0 ? (
              <>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      title="Po List"
                      // onSelectionChange={handleSelectChange}
                      columns={columnsRoll}
                      data={rollData}
                      icons={tableIcons}
                      style={{
                        whiteSpace: "pre",
                        overflowY: "auto",
                        overflowX: "auto",
                        textOverflow: "ellipsis",
                      }}
                      options={{
                        selection: false,
                        showTitle: false,
                        toolbar: true,
                        search: true,
                        paging: false,

                        headerStyle: {
                          // position: "static",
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
                          backgroundColor: "#05AABE",
                          color: "#fff",
                          height: 25,
                          padding: 2,
                          textAlign: "center",
                        },
                        rowStyle: {
                          // fontSize: "13px",
                          // border: "none",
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
                <br />

              </>
            ) : (
              <div
                style={{
                  top: "50%",
                  left: "40%",
                  width: "100%",
                  height: "50px",
                  color: "white",
                  position: "absolute",
                  textAlign: "center",
                  margin: "auto",
                  paddingLeft: "10px",
                  paddingRight: "10px"
                }}
              >
                <h1 style={{ margin: "auto" }}>Please Create Template First</h1>
              </div>
            )}

          </Modal.Body>
          <Modal.Footer

          >

            <Button
              variant="danger"
              onClick={(e) => { setrows([]); sethandleViewRoll(false) }}
            >
              Close
            </Button>

          </Modal.Footer>
        </Modal>
      </React.Fragment>

    </>
  );
}

export default RollCreate;
