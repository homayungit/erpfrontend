import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import moment from "moment";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Table, Button, Upload } from "antd";
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import $ from "jquery";
import { ExcelRenderer } from "react-excel-renderer";
import AsyncSelect from "react-select/async";
import TableCell from '@material-ui/core/TableCell';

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
    "title": "Id",
    "dataIndex": "detailsid",
    "type": "Number",
    "SerialNo": 1,
    
  },

  {
    "title": "Supplier",
    "dataIndex": "SupplierName",
    "type": "Text",
    "SerialNo": 2,
    
  },
  {
    "title": "Supplier Brand",
    "dataIndex": "BrandName",
    "type": "Text",
    "SerialNo": 3
  },
  {
    "title": "Article",
    "dataIndex": "ArticleName",
    "type": "Text",
    "SerialNo": 4
  },
  {
    "title": "Construction/ Substrate",
    "dataIndex": "Construction",
    "type": "Text",
    "SerialNo": 5
  },
  {
    "title": "Finishing",
    "dataIndex": "Finishing",
    "type": "Text",
    "SerialNo": 6
  },
  {
    "title": "Count/Ply",
    "dataIndex": "Ply",
    "type": "Text",
    "SerialNo": 7
  },
  {
    "title": "Ticket",
    "dataIndex": "TicketNo",
    "type": "Text",
    "SerialNo": 8
  },
  {
    "title": "Style Part",
    "dataIndex": "PartName",
    "type": "Text",
    "SerialNo": 9
  },
  {
    "title": "Gmt Color",
    "dataIndex": "ColorName",
    "type": "Text",
    "SerialNo": 10
  },
  {
    "title": "Gmt Qty",
    "dataIndex": "Qty",
    "type": "Text",
    "SerialNo": 11
  },

   {
  "title": "Standard Packing (Meter)",
  "dataIndex": "ConversionValue",
  "type": "Number",
  "SerialNo": 12
},
{
  "title": "Thread Color",
  "dataIndex": "ThreadColor",
  "type": "Text",
  "SerialNo": 13
},

{
"title": "Shad Code",
"dataIndex": "ShadCode",
"type": "Text",
"SerialNo": 14
},
{
  "title": "Tex",
  "dataIndex": "TexName",
  "type": "Text",
  "SerialNo": 15
},
{
  "title": "Consumption",
  "dataIndex": "Consumption",
  "type": "Number",
  "SerialNo": 16
}, 
{
  "title": "Placement",
  "dataIndex": "Placement",
  "type": "Text",
  "SerialNo": 17
},
{
  "title": "Layout/ReCone",
  "dataIndex": "ReCone",
  "type": "Number",
  "SerialNo": 18
},  {
  "title": "Comments",
  "dataIndex": "Comments",
  "type": "Text",
  "SerialNo": 19
}, 
{
  "title": "Required Cone",
  "dataIndex": "RequiredConsumption",
  "type": "Number",
  "SerialNo": 20
},  {
  "title": "Total Cone",
  "dataIndex": "totalCone",
  "type": "Number",
  "SerialNo": 21
}]


function HoThreadConsumptionEdit() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const { Id, Hoversion,Fcversion } = useParams();

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const defaultImageSrc = "/img/Blank.jpg";
  const initValue = {
    id: 0,
    styleId: 0,
    styleName: "",
    frontImageName: "",
    frontImageSrc: defaultImageSrc,
    frontImageFile: null,
    backImageName: "",
    backImageSrc: defaultImageSrc,
    backImageFile: null,
  };
  const [recone, setRecone] = useState();
  const [values, setValues] = useState(initValue);
  const [tableid, setTableId] = useState(null);
  const [rowId, setRowId] = useState(0);
  const [show, setShow] = useState(false);
  const [data, setData] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [buyerOption, setBuyerOption] = useState([]);
   const [ExceletableData, setExceletableData] = useState();
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);
  const [column, setcolumn] = useState(initialDate);
  const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: "",
  });

  const [qty, setQty] = useState(null);

  const [thradeColorShade, setThradeColorShade] = useState();
  const [brand, setBrand] = useState();
  const [tex, setTex] = useState();
  const [thradeMeter, setThradeMeter] = useState();
  const [garmentsPart, setGarmentsPart] = useState();
  const [isChecked, setIsChecked] = useState(0);
  const [finishing, setFinishing] = useState("");


  const [selectedConStage, setSelectedConStage] = useState({
    label: "",
    value: "",
  });

  const [placement, setPlacement] = useState();

  //Details Information
  const [supplierOption, setSupplierOption] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [color, setColor] = useState();
  const [shadeCode, setShadCode] = useState();
  const [constructionOption, setConstructionOption] = useState();
  const [selectedConstruction, setSelectedConstruction] = useState({
    label: "",
    value: "",
  });
  const [finishingOption, setFinishingOption] = useState();
  const [selectedFinishing, setSelectedFinishing] = useState({
    label: "",
    value: "",
  });
  const [texOption, setTexOption] = useState([]);
  const [selectedTex, setSelectedTex] = useState({
    label: "",
    value: "",
  });
  const [plyOption, setPlyOption] = useState();
  const [selectedPly, setSelectedPly] = useState({
    label: "",
    value: "",
  });
  const [ticketOption, setTicketOption] = useState();
  const [selectedTicket, setSelectedTicket] = useState({
    label: "",
    value: "",
  });
  const [shadeCodeOption, setShadeCodeOption] = useState();
  const [selectedShadeCode, setSelectedShadeCode] = useState({
    label: "",
    value: "",
  });
  const [threadColorOption, setThreadColorOption] = useState();
  const [selectedThreadColor, setSelectedThreadColor] = useState({
    label: "",
    value: "",
  });
  const [standardPacking, setStandardPacking] = useState();
  const [comments, setComments] = useState();
  const [consumption, setConsumption] = useState();
  const [requiredConsumption, setRequiredConsumption] = useState();
  const [standardPackageOption, setStandardPackageOption] = useState();
  const [selectedStandardPackage, setSelectedStandardPackage] = useState({
    label: "",
    value: "",
  });


const inputStyle = {
  padding: "0px",
  margin: "0px",
  width: "100%",
  height: "35px",
  border: "1px solid #ced4da",
  borderRadius: "0.25rem",
  color: "black",
  backgroundColor: "white",
  outline: "none",
  boxSizing: "border-box",
};


  const inputStyle1 = {
    width: "100%",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  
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
    loadBuyer();
    loadSupplier('0');
    getFinishing('0');
    GetMasterByID();
    loadGmtColor();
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

  }, []);

  const loadGmtColor = async () => {
    debugger;
    instance
      .post(
        `HoThread/get_ho_thread_gmt_color_byid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result !== null) {
         setGmtColorOption(result);
         setSelectedGmtColor({label: result[0]?.label, value:result[0]?.value})
        }
      });
  };



  const GetMasterByID = async () => {
    debugger;
    instance
      .post(
        `HoThread/get_ho_thread_notification_details_byid/${encodeURIComponent(Id)}/${encodeURIComponent(Hoversion)}/${encodeURIComponent(Fcversion)}`
         
       
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result !== null) {
          loadimageAndFiles(result[0].RefStyleId, result[0].RefStyleName);
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setSelectedSeason({
            label: result[0].SeasonName,
            value: result[0].SeasonId,
          });
          setSelectedStyle({
            label: result[0].StyleName,
            value: result[0].StyleId,
          });
    
          setSelectedConStage({
            label: result[0].ConsumptionStage,
            value: result[0].Id,
          });

          // setSelectedGmtColor({
          //   label:  result[0].ColorName,
          //   value:  result[0].detailsid,
          // });

           setQty(result[0].Qty);
         

          setIsChecked(result[0].SampleProvide);
          setData(result);
        }
      });
  };


  const handleEdit = (row) => {
    debugger;
    setTableId(row.tableData.id);
    setRowId(row.detailsid);
   // loadSupplierBrand(row.SupplierId);
    loadSupplierBrand(0);
    getConstruction(row.BrandId);
    getFinishing(row.SupplierId, row.BrandId);
    getTex(row.SupplierId, row.BrandId);
    getPly(row.SupplierId, row.BrandId);
    getTicket(row.SupplierId, row.BrandId);
    getThreadColor(row.SupplierId, row.BrandId);
    getShadeCode(row.SupplierId);
    getShadeCodePacking(
      '0',
      row.SupplierId,
      row.ThreadBrandId ? row.ThreadBrandId : "0",
      "0",
      row.ThreadTexId ? row.ThreadTexId : "0",
      row.ThreadTktId ? row.ThreadTktId : "0"
    );
    setSelectedSupplier({ label: row.SupplierName, value: row.SupplierId });
    setSelectedBrand({ label: row.Brand, value: row.BrandId });
    setSelectedConstruction({ label: row.Construction, value: row.Id });
    setSelectedFinishing({ label: row.Finishing, value: row.Id });
    setSelectedTex({ label: row.Tex, value: row.Id });
    setSelectedPly({ label: row.Ply, value: row.Id });
    setSelectedTicket({ label: row.Ticket, value: row.Id });
    setSelectedThreadColor({ label: row.ThreadColor, value: row.Id });
    setShadCode(row.ShadCode);
    setStandardPacking(row.StandardPacking);
    setConsumption(row.Consumption);
    setRequiredConsumption(row.RequiredConsumption);
    setComments(row.Comments);
    setPlacement(row.Placement);
    setRecone(row.ReCone);
    setSelectedShadeCode({ label: row.ShadCode, value: row.ShadCode });
    setFinishing(row.Finishing);
  };


  const deleteDetailsData = (deletedData) => {
      debugger;
      var userid = globalValue.userid;
      var adloginid = globalValue.adloginid;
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
                   const indexToRemove = deletedData.tableData.id;
                    data.splice(indexToRemove, 1);
                    setData([...data])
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
  


// const deleteDetailsData = (deletedData) => {
//   debugger
//   const indexToRemove = deletedData.tableData.id;
// data.splice(indexToRemove, 1);
// setData([...data])
// }

  // const deleteDetailsData = (deletedData) => {
  //   debugger;
  //   var userid = globalValue.userid;
  //   var adloginid = globalValue.adloginid;
  //   confirmAlert({
  //     customUI: ({ onClose }) => {
  //       return (
  //         <div className="alert alert-success">
  //           <h1>Are you sure?</h1>
  //           <p>You want to delete this record?</p>
  //           <button className="btn btn-danger" onClick={onClose}>
  //             No
  //           </button>{" "}
  //           <button
  //             className="btn btn-success"
  //             onClick={() => {
  //               if (deletedData.Id > 0) {
  //                 instance
  //                   .post(
  //                     `MaterialsReceive/delete_thread_details/${encodeURIComponent(
  //                       deletedData.Id
  //                     )}/${encodeURIComponent(userid)}/${encodeURIComponent(
  //                       adloginid
  //                     )}`
  //                   )
  //                   .then((res) => {
  //                     toast.error("Successfully Deleted");
  //                     const index = deletedData.tableData.id;
  //                     data.splice(index, 1);
  //                     setData([...data]);
  //                   });
  //               } else {
  //                 const index = deletedData.tableData.id;
  //                 data.splice(index, 1);
  //                 setData([...data]);
  //                 toast.error("Successfully Deleted");
  //               }

  //               onClose();
  //             }}
  //           >
  //             Yes, Delete it!
  //           </button>
  //         </div>
  //       );
  //     },
  //   });
  // };



  const backToList = () => {
     history.goBack();
    reset();
  };

  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => setShow(false);

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const getQty = (color) => {
    debugger
    instance.post(`HoThread/get_ho_thread_gmt_qty_by_color_id/${Id}/${color}`).then((res) => {
      var result = res.data.res;
      setQty(result[0].label);
    });
  };


  const loadimageAndFiles = (styleid, style) => {
    debugger;
    instance
      .post(`MaterialsReceive/get_style_image/${encodeURIComponent(styleid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setValues({
            id: result[0].Id,
            styleId: styleid,
            styleName: style,

            frontImageSrc: ImageBaseURL + result[0].FrontImageSrc,

            backImageSrc: ImageBaseURL + result[0].BackImageSrc,
          });
        }
      });
  };


  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
    return instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          0
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };




  const loadSupplier = (search) => {
    instance.post(`HoThread/get_ho_thread_supplier/${search}`).then((res) => {
      setSupplierOption(res.data.res);
    });
  };

  const loadSupplierBrand = (search) => {
    instance
      .post(
        `HoThread/get_ho_thread_brand/${encodeURIComponent(search)}`
          
        
      )
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const getConstruction = (search) => {
    debugger;
    instance

      .post(
        `HoThread/get_ho_thread_construction/${encodeURIComponent(search)}`
          
      )
      .then((res) => {
        var result = res.data.res;
        setConstructionOption(result);
     
      });
  };

  const getFinishing = (search) => {
    instance
      .post(
        `HoThread/get_ho_thread_finish/${encodeURIComponent(search)}`
      )
      .then((res) => {
        setFinishingOption(res.data.res);
      });
  };

  const getTex = (search, supplier, brand, finish) => {
    instance
      .post(
        `HoThread/get_ho_thread_tex/${encodeURIComponent(search)}/${encodeURIComponent(supplier)}/${encodeURIComponent(brand)}/${encodeURIComponent(finish)}`
      )
      .then((res) => {
        setTexOption(res.data.res);
      });
  };

  const getPly = (search, tex) => {
    instance
      .post(
        `HoThread/get_ho_threget_ho_thread_countad_tex/${encodeURIComponent(search )}/${encodeURIComponent(tex)}`
      )
      .then((res) => {
        setPlyOption(res.data.res);
      });
  };

  const getTicket = (supplier, brand, tex, search) => {
    instance
      .post(
        `HoThread/get_ho_thread_ticket/${encodeURIComponent(supplier)}/${encodeURIComponent(brand)}/${encodeURIComponent(tex)}/${encodeURIComponent(search)}`
      )
      .then((res) => {
        setTicketOption(res.data.res);
      });
  };

  const getThreadColor = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_color/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setThreadColorOption(res.data.res);
      });
  };

  const getShadeCode = (suplierId) => {
    instance
      .post(`MaterialsReceive/get_shade_code/${encodeURIComponent(suplierId)}`)
      .then((res) => {
        setShadeCodeOption(res.data.res);
      });
  };

  const getShadeCodePacking = (search, suplierId, brandId,  finish, tex, tkt) => {
    debugger;
    instance
      .post(
        `HoThread/get_ho_thread_standard_packing/${encodeURIComponent(search)}/${encodeURIComponent(suplierId)}/${encodeURIComponent(
          brandId)}/${encodeURIComponent(finish)}/${encodeURIComponent(tex)}/${encodeURIComponent(tkt)}`
        
      )
     .then((res) => {
        var result = res.data.res;
        if (result.length > 0) {
          setStandardPackageOption(result);
          // setShadCode(res.data.res[0].code);
         // setStandardPacking(result[0].label);
        }
      });
  };



    
    const exportToExcel = () => {
      const filteredData = data.map(item => {
        let filteredItem = {};
        gridcolumns.forEach(col => {
          if (item.hasOwnProperty(col.field)) {
             filteredItem[col.title] = item[col.field];
          }
        });
        return filteredItem;
      });

      const ws = XLSX.utils.json_to_sheet(filteredData);

      const header = gridcolumns.map(col => col.title);

      ws["!cols"] = header.map(() => ({ width: 20 })); 

      gridcolumns.forEach((col, idx) => {
        if (col.editable === "never") {
          for (let row = 1; row < filteredData.length + 1; row++) { 
            const cellAddress = XLSX.utils.encode_cell({ r: row, c: idx });
            const cell = ws[cellAddress];
            
            if (cell) {
              if (!cell.s) cell.s = {};  
              cell.s.fill = {
                fgColor: { rgb: "D3D3D3" } 
              };
            }
          }
        }
      
    });


    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([excelFile]), "data.xlsx");
  };

    
  var gridcolumns = [
    {
      title: "Id",
      field: "detailsid",
       hidden: true
    },


    {
      title: "Supplier Brand",
      field: "BrandName",
      filtering: false,
  headerStyle: {
    padding:"0px",
    width: 150,
    minWidth: 150,
    maxWidth: 150,
  },
      cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
  rowStyle:{
 padding:"0px",
  },
      render: (props, olddata) => {
        return (
       
                 <Controller 
  control={control}
  name="season"
  render={({ onChange, value }) => (
    <Select
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
        }),
      }}
      options={brandOption}
      onMenuOpen={() => {
        loadSupplierBrand('0');
      }}
      onInputChange={(inputValue, { action }) => {
        if (action === 'input-change') {
          loadSupplierBrand(inputValue || '0');
        }
      }}
      onChange={(e) => {
        onChange(e.label);
        getTex('0', selectedSupplier.value, e.value, '0');

        // getConstruction('0');

        props.ThreadBrandId = e.value;
        props.BrandName = e.label;

        setData((data) => [...data]);
      }}

      value={{
        value: props.ThreadBrandId,
        label: props.BrandName,
      }}
    />
  )}
/>


        )
     
      },

    },
        {
      title: "Tex",
      field: "TexName",
      editable: 'never',
       headerStyle: {
        textAlign:"center",
         padding:"0px",
    width: 100,
    minWidth: 100,
    maxWidth: 100,
     },
     
  rowStyle:{
 padding:"0px",
  },
        cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
     render: (props, olddata) => {
        return (
       
                 <Controller 
  control={control}
  name="TexName"
  render={({ onChange, value }) => (
    <Select
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
        }),
      }}
      options={texOption}
      onMenuOpen={() => {
       getTex('0',props.SupplierId, props.ThreadBrandId, '0');
      }}
      onInputChange={(inputValue, { action }) => {
        if (action === 'input-change') {
          getTex(inputValue || '0',props.SupplierId, props.ThreadBrandId, '0');
          
        }
      }}
      onChange={(e) => {
        onChange(e.label);
        getPly('0',e.value);
         getTicket(props.SupplierId, props.ThreadBrandId,e.value,'0');

        props.ThreadTexId = e.value;
        props.TexName = e.label;

        setData((data) => [...data]);
      }}

      value={{
        value: props.ThreadTexId,
        label: props.TexName,
      }}
    />
  )}
/>
   )
  },
    },
     {
      title: "Ticket",
      field: "TicketNo",
     editable: 'never',
           cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       headerStyle: {
         textAlign:"center",
    width: 120,
    minWidth: 120,
    maxWidth: 120,
     },
     render: (props, olddata) => {
        return (
       
                 <Controller 
  control={control}
  name="season"
  render={({ onChange, value }) => (
    <Select
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
        }),
      }}
      options={ticketOption}
      onMenuOpen={() => {
          getTicket(props.SupplierId, props.ThreadBrandId,props.ThreadTexId,'0');
      }}
      onInputChange={(inputValue, { action }) => {
        if (action === 'input-change') {
           getTicket(props.SupplierId, props.ThreadBrandId,props.ThreadTexId,inputValue || '0');
        }
      }}
      onChange={(e) => {
        onChange(e.label);
        getShadeCodePacking('0', props.SupplierId, props.ThreadBrandId,'0',props.ThreadTexId?props.ThreadTexId:'0',e.value);

        props.ThreadTktId = e.value;
        props.TicketNo = e.label;

        setData((data) => [...data]);
      }}

      value={{
        value: props.ThreadTktId,
        label: props.TicketNo,
      }}
    />
  )}
/>
   )
  },
    },
    {
      title: "Gmt Color",
      field: "ColorName",
      editable: 'always',
            headerStyle: {
         textAlign:"center",
     },
           
    },
    {
      title: "Gmt Qty",
      field: "Qty",
      editable: 'always',
         headerStyle: {
         textAlign:"center",
     },
         
    },
  
    {
      title: "Std Pac. (Meter)",
      field: "ConversionValue",
      editable: 'never',
            cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       headerStyle: {
    width: 120,
    minWidth: 120,
    maxWidth: 120,
      },
     render: (props, olddata) => {
        return (
       
                 <Controller 
  control={control}
  name="ConversionValue"
  render={({ onChange, value }) => (
    <Select
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
        }),
      }}
      options={standardPackageOption}
      onMenuOpen={() => {
        getShadeCodePacking('0', props.SupplierId, props.ThreadBrandId,'0',props.ThreadTexId?props.ThreadTexId:'0',props.ThreadTktId?props.ThreadTktId:'0');
      }}
      onInputChange={(inputValue, { action }) => {
        if (action === 'input-change') {
           getShadeCodePacking(inputValue || '0', props.SupplierId, props.ThreadBrandId,'0',props.ThreadTexId?props.ThreadTexId:'0',props.ThreadTktId?props.ThreadTktId:'0');
        }
      }}
      onChange={(e) => {
        onChange(e.label);
        getConstruction('0');

        props.MkuId = e.value;
        props.ConversionValue = e.label;

        setData((data) => [...data]);
      }}

      value={{
        value: props.MkuId,
        label: props.ConversionValue,
      }}
    />
  )}
/>


        )
     
      },

    },
        {
      title: "Thread Color",
      field: "ThreadColor",
      editable: 'always',
      cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.ThreadColor}
          
            onChange={(e) => {
              props.ThreadColor = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Shad Code",
      field: "ShadCode",
        cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       editable: 'always',
       render: (props, olddata) => {
         return (
           <input
             type="text"
             style={inputStyle}
             value={props.ShadCode}
           
             onChange={(e) => {
               props.ShadCode = e.target.value;
               setData((data) => [...data]);
             }}
           />
         );
       },
    },

    {
      title: "Consumption",
      field: "Consumption",
      editable: 'always',
            cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
      render: (props, olddata) => {
        return (
          // <input
          //   type="number"
          //   style={inputStyle}
          //   value={props.Consumption}
          //   min="0"
          //   step="1"
          //   max="100"
          //   onChange={(e) => {
          //     props.Consumption = e.target.value;
          //     setData((data) => [...data]);
          //   }}
          // />

             <input
            type="number"
            style={inputStyle}
            value={props.Consumption}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.Consumption = e.target.value;
              var requiredCone = (
                    ((+props.Qty || 0) * (+props.Consumption || 0)) / (+props.ConversionValue || 1)
                  ).toFixed(2);
               var reCone = ((+requiredCone||0) * ((props.WastagePercentage || 0)/100)).toFixed(2);
                props.ReCone =  reCone||0;
                props.RequiredConsumption = requiredCone || 0;

                props.totalCone = ((+requiredCone || 0)  + (+reCone || 0)).toFixed(2);

              setData((data) => [...data]);
            }}
          />

        );
      },
    },
      {
      title: "Wastage %",
      field: "ReCone",
       editable: 'always',
             cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       render: (props, olddata) => {
         return (
           <input
             type="number"
             style={inputStyle}
             value={props.WastagePercentage}
             min="0"
             step="1"
             max="100"
             onChange={(e) => {
              debugger
               props.WastagePercentage = e.target.value;

               var requiredCone = (
                    ((+props.Qty || 0) * (+props.Consumption || 0)) / (+props.ConversionValue || 1)
                  ).toFixed(2);

               var recone = (
                    (requiredCone||0)
                  * (e.target.value/100)).toFixed(2);
 
              props.ReCone =  recone||0
             
              props.totalCone = ((+requiredCone || 0)  + (+recone || 0)).toFixed(2);
               setData((data) => [...data]);
             }}
           />
         );
       },
    },

    {
      title: "Item Placement",
      field: "Placement",
       editable: 'always',
             cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       render: (props, olddata) => {
         return (
           <input
             type="text"
             style={inputStyle}
             value={props.Placement}
           
             onChange={(e) => {
               props.Placement = e.target.value;
               setData((data) => [...data]);
             }}
           />
         );
       },
    },
    // {
    //   title: "Wastage %",
    //   field: "ReCone",
    //    editable: 'always',
    //          cellStyle:{
    //     paddingLeft:"0px",
    //     paddingRight:"1px"
    //   },
    //    render: (props, olddata) => {
    //      return (
    //        <input
    //          type="number"
    //          style={inputStyle}
    //          value={props.ReCone}
    //          min="0"
    //          step="1"
    //          max="100"
    //          onChange={(e) => {
    //            props.ReCone = e.target.value;
    //            setData((data) => [...data]);
    //          }}
    //        />
    //      );
    //    },
    // },
    
    {
      title: "Comments",
      field: "Comments",
       editable: 'always',
             cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       render: (props, olddata) => {
         return (
           <input
             type="text"
             style={inputStyle}
             value={props.Comments}
           
             onChange={(e) => {
               props.Comments = e.target.value;
               setData((data) => [...data]);
             }}
           />
         );
       },
    },
    {
      title: "Required Cone",
      field: "RequiredConsumption",
       editable: 'always',
      
    },
   {
      title: "Wastage Cone",
      field: "ReCone",
       editable: 'always',
     
    },
 {
      title: "Total Cone",
      field: "totalCone",
       editable: 'always',
      
    },

    {
      title: "Supplier",
      field: "SupplierName",
      editable: 'never'
    },
     

    {
      title: "Article",
      field: "ArticleName",
      editable: 'always',
            cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.ArticleName}
          
            onChange={(e) => {
              props.ArticleName = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Construction/ Substrate",
      field: "Construction",
      editable: 'always',
            cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
     headerStyle: {
    width: 150,
    minWidth: 150,
    maxWidth: 150,
      },
     render: (props, olddata) => {
        return (
       
                 <Controller 
  control={control}
  name="Construction"
  render={({ onChange, value }) => (
    <Select
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
        }),
      }}
      options={constructionOption}
      onMenuOpen={() => {
        getConstruction('0');
      }}
      onInputChange={(inputValue, { action }) => {
        if (action === 'input-change') {
          getConstruction(inputValue || '0');
        }
      }}
      onChange={(e) => {
        onChange(e.label);
        props.ConstructionId = e.value;
        props.Construction = e.label;

        setData((data) => [...data]);
      }}

      value={{
        value: props.ConstructionId,
        label: props.Construction,
      }}
    />
  )}
/>


        )
     
      },


    },
    {
      title: "Finishing",
      field: "Finishing",
      editable: 'always',
            cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       headerStyle: {
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    },
     render: (props, olddata) => {
        return (
       
                 <Controller 
  control={control}
  name="season"
  render={({ onChange, value }) => (
    <Select
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
        }),
      }}
      options={finishingOption}
      onMenuOpen={() => {
        getFinishing('0');
      }}

      onChange={(e) => {
        onChange(e.label);
        props.FinishingId = e.value;
        props.Finishing = e.label;

        setData((data) => [...data]);
      }}

      value={{
        value: props.FinishingId,
        label: props.Finishing,
      }}
    />
  )}
/>


        )
     
      
  },
  
    },


    {
      title: "Count/Ply",
      field: "Ply",
      editable: 'always',
            cellStyle:{
        paddingLeft:"0px",
        paddingRight:"1px"
      },
       headerStyle: {
    width: 130,
    minWidth: 130,
    maxWidth: 130,
     },
     render: (props, olddata) => {
        return (
       
                 <Controller 
  control={control}
  name="season"
  render={({ onChange, value }) => (
    <Select
      styles={{
        menu: (provided) => ({
          ...provided,
          zIndex: 9999,
        }),
      }}
      options={plyOption}
      onMenuOpen={() => {
         getPly('0',props.ThreadTexId);
      }}
      onInputChange={(inputValue, { action }) => {
        if (action === 'input-change') {
           getPly(inputValue || '0',props.ThreadTexId);
        }
      }}
      onChange={(e) => {
        onChange(e.label);
        props.Ply = e.value;
        props.Ply = e.label;

        setData((data) => [...data]);
      }}

      value={{
        value: props.Ply,
        label: props.Ply,
      }}
    />
  )}
/>
   )
  },
    },
   
  
   
    {
      title: "Style Part",
      field: "PartName",
      editable: 'always'
    },
    
    {
      title: "Action",
      width: "300px",
      centre: true,
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
  
            {/* <button
              className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
               onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button> */}
              <button
            hidden={row.detailsid>0?true:false}   
                className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
                 onClick={() => deleteDetailsData(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
  
          </li>
        </ul>
      ),
    }
    
  ];



  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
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
              setData(newRows);
              seterrorMessage([]);
              var totalRollQty = 0;
              var totalRollWidth = 0;
          
              // setTotalRollQty(totalRollQty);
    
             
              
            }
          }
        });
        return false;
      };

  // const fileHandler = (fileList) => {
  //   debugger;
  //   let fileObj = fileList;
  //   $(".ant-upload-list-item-card-actions-btn").trigger("click");
  //   if (!fileObj) {
  //     this.setState({
  //       errorMessage: "No file uploaded!",
  //     });
  //     return false;
  //   }
  //   //console.log("fileObj.type:", fileObj.type);
  //   if (
  //     !(
  //       fileObj.type === "application/vnd.ms-excel" ||
  //       fileObj.type ===
  //         "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  //     )
  //   ) {
  //     this.setState({
  //       errorMessage: "Unknown file format. Only Excel files are uploaded!",
  //     });
  //     return false;
  //   }

  //   //just pass the fileObj as parameter
  //   ExcelRenderer(fileObj, (err, resp) => {
  //     if (err) {
  //       console.log(err);
  //     } else {
  //       let newRows = [];
  //       let textVar = "[";

  //       var headerInfo = resp.rows[0];

  //       resp.rows.slice(1).map((row, index) => {
  //         if (row && row.length > 0) {
  //           var rowValue = [];
  //           headerInfo.map((e, eidnx) => {
  //             let rowCell = row[eidnx];

  //             rowCell = rowCell == undefined ? "" : rowCell;
  //             rowValue.push({ Name: e, Value: rowCell });
  //           });

  //           var check = [];
  //           rowValue.forEach((element) => {
  //             if (element.Value !== "") {
  //               check.push(element);
  //             }
  //           });
  //           textVar += "]";
    
  //           console.log(textVar);
  //           newRows = JSON.parse(textVar);
    
    
  //           if (newRows.length === 0) {
  //             toast.error("No data found");
  //             return false;
  //           } else {
  //             setData(newRows);
  //             setrows(newRows);
  //             seterrorMessage([]);
            
  //           }
  //         }
  //       });
  //       textVar += "]";

  //       console.log(textVar);
  //       newRows = JSON.parse(textVar);

  //       if (newRows.length === 0) {
  //         toast.error("No data found");
  //         return false;
  //       } else {
  //         setrows(newRows);
  //         seterrorMessage([]);
  //       }
  //     }
  //   });
  //   return false;
  // };

  const resetForm = () => {
    setSelectedSupplier({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setConstructionOption([]);
    setSelectedConstruction({ label: "", value: "" });
    setFinishingOption([]);
    setSelectedFinishing({ label: "", value: "" });
    setTexOption([]);
    setSelectedTex({ label: "", value: "" });
    setPlyOption([]);
    setSelectedPly({ label: "", value: "" });
    setTicketOption([]);
    setSelectedTicket({ label: "", value: "" });
    setThreadColorOption([]);
    setSelectedThreadColor({ label: "", value: "" });
    setShadCode("");
    setStandardPacking("");
    setConsumption("");
    setRequiredConsumption("");
    setComments("");
    setTableId(null);
    setRowId(0);
    // setData([]);
  };

  // const copyToList = ()=>{
  //   const copyData = data
  //   .filter(elem => elem.tableData?.checked)
  //   .map(elem => ({
  //     detailsid: 0,
  //     SupplierId: elem.SupplierId,
  //     SupplierName: elem.SupplierName,
  //     ThreadBrandId: elem.ThreadBrandId,
  //     BrandName: elem.BrandName,
  //     ArticleName: elem.ArticleName,
  //     Construction: elem.Construction,
  //     ConstructionId: elem.ConstructionId,
  //     Finishing: elem.Finishing,
  //     FinishingId: elem.FinishingId,
  //     TexName: elem.TexName,
  //     ThreadTexId: elem.ThreadTexId,
  //     Ply: elem.Ply,
  //     TicketNo: elem.TicketNo,
  //     ThreadTktId: elem.ThreadTktId,
  //     ColorName: elem.ColorName,
  //     PartName: elem.PartName,
  //     StylePartId: elem.StylePartId,
  //     Qty: elem.Qty,
  //     ThreadColor: elem.ThreadColor,
  //     ShadCode: elem.ShadCode,
  //     ConversionValue: elem.ConversionValue,
  //     MkuId: elem.MkuId,
  //     Consumption: elem.Consumption,
  //     RequiredConsumption: elem.RequiredConsumption,
  //     Comments: elem.Comments,
  //     Placement: elem.Placement,
  //     ReCone: elem.ReCone,
  //     totalCone: elem.totalCone
  //   }));
  
  // setData([...copyData, ...data]);
  
  // }

  const copyToList = () => {
  const copiedRows = data
    .filter(elem => elem.tableData?.checked)
    .map(elem => ({
      detailsid: 0,
      SupplierId: elem.SupplierId,
      SupplierName: elem.SupplierName,
      ThreadBrandId: elem.ThreadBrandId,
      BrandName: elem.BrandName,
      ArticleName: elem.ArticleName,
      Construction: elem.Construction,
      ConstructionId: elem.ConstructionId,
      Finishing: elem.Finishing,
      FinishingId: elem.FinishingId,
      TexName: elem.TexName,
      ThreadTexId: elem.ThreadTexId,
      Ply: elem.Ply,
      TicketNo: elem.TicketNo,
      ThreadTktId: elem.ThreadTktId,
      ColorName: elem.ColorName,
      PartName: elem.PartName,
      StylePartId: elem.StylePartId,
      Qty: elem.Qty,
      ThreadColor: elem.ThreadColor,
      ShadCode: elem.ShadCode,
      ConversionValue: elem.ConversionValue,
      MkuId: elem.MkuId,
      Consumption: elem.Consumption?elem.Consumption:0,
      RequiredConsumption: elem.RequiredConsumption,
      Comments: elem.Comments,
      Placement: elem.Placement,
      ReCone: elem.ReCone?elem.ReCone:0,
      totalCone: elem.totalCone?elem.totalCone:0
    }));


  // const updatedData = [...data, ...copiedRows].sort((a, b) =>
  //   a.ColorName.localeCompare(b.ColorName)
  // );
//  const updatedData = [...data, ...copiedRows].sort((a, b) => {
//   const colorA = a.ColorName || '';
//   const colorB = b.ColorName || '';
//   return colorA.localeCompare(colorB);
// });

  const updatedData = [...data, ...copiedRows].sort((a, b) => {
    const colorA = a.ColorName || "";
    const colorB = b.ColorName || "";

    const colorCompare = colorA.localeCompare(colorB);
    if (colorCompare !== 0) return colorCompare;

    const partA = a.PartName || "";
    const partB = b.PartName || "";

    return partA.localeCompare(partB);
  });

  setData(updatedData);
};


  const addToList = () => {
    debugger;
    if (
      selectedSupplier.value &&
      selectedBrand.value &&
      // selectedConstruction.label &&
      (selectedTex.label || selectedPly.label) &&
      // selectedThreadColor.label &&
      placement &&
      parseInt(selectedStandardPackage.label) > 0 &&
      parseFloat(consumption ? consumption : "0").toFixed(3) > "0" &&
      parseFloat(requiredConsumption ? requiredConsumption : "0").toFixed(3) >
        "0"
    ) {
      var isExist = 0,
        vTempData = [
          {
            // Id: rowId,
            detailsid: rowId,
            SupplierId: selectedSupplier.value,
            SupplierName: selectedSupplier.label,
            ThreadBrandId: selectedBrand.value,
            BrandName: selectedBrand.label,
            Construction: selectedConstruction.label,
            ConstructionId: selectedConstruction.value?selectedConstruction.value:0,
            Finishing: selectedFinishing.label ? selectedFinishing.label : "",
            FinishingId: selectedFinishing.value ? selectedFinishing.value : 0,
            TexName: selectedTex.label,
            ThreadTexId: selectedTex.value,
            Ply: selectedPly.label,
            TicketNo: selectedTicket.label,
            ThreadTktId: selectedTicket.value,
            ColorName: selectedGmtColor.label,
            PartName: data[0].PartName,
            StylePartId: data[0].StylePartId,
            Qty:qty,
            ThreadColor: color?color: "",
            ShadCode: shadeCode ? shadeCode : "",
            ConversionValue:  parseInt(selectedStandardPackage.label),
            MkuId: selectedStandardPackage.value,
            Consumption: parseFloat(consumption).toFixed(3),
            RequiredConsumption: parseFloat(requiredConsumption).toFixed(3),
            Comments: comments,
            Placement: placement,
            ReCone: recone ? recone : 0,
            totalCone:
              parseInt(requiredConsumption) + parseInt(recone ? recone : 0),
          },
        ];

      const index = data.findIndex((item) => item.tableData.id == tableid);
      if (index !== -1) {
        const updatedData = [...data];
        updatedData[index] = { ...updatedData[index], ...vTempData[0] };
        setData(updatedData);
        // const updatedData = [...data];
        // updatedData[index] = { ...updatedData[index], ...vTempData[0] };
        // const updatedItem = updatedData.splice(index, 1)[0];
        // setData([updatedItem, ...updatedData]);
      } else {
        // setData([...data, ...vTempData]);
        setData([vTempData[0], ...data]);
      }

      // setData([...data, ...vTempData]);

      // setSelectedSupplier({ label: "", value: "" });
      // setBrandOption([]);
      // setSelectedBrand({ label: "", value: "" });
      setConstructionOption([]);
      setSelectedConstruction({ label: "", value: "" });
      setFinishingOption([]);
      setSelectedFinishing({ label: "", value: "" });
     // setTexOption([]);
      setSelectedTex({ label: "", value: "" });
      setPlyOption([]);
      setSelectedPly({ label: "", value: "" });
     // setTicketOption([]);
      setSelectedTicket({ label: "", value: "" });
      setThreadColorOption([]);
      setSelectedThreadColor({ label: "", value: "" });
      setShadCode("");
      setColor("");
      setStandardPacking("");
      setSelectedStandardPackage({label: '',value: '',});
      setConsumption("");
      setRequiredConsumption("");
      setComments("");
      setTableId(null);
      setRowId(0);
      setPlacement("");
      setRecone("");
      setShadeCodeOption([]);
      setSelectedShadeCode({ label: "", value: "" });
      setFinishing("");
    } else {
      toast.error("Please select all required fields");
    }
  };

  const postAllData = async () => {
    debugger;
  
      var DetailArray = [];
      var masterData = {};

      data.forEach((data) => {
        // if(parseFloat(data.Consumption)>0){
          DetailArray.push({
            Id: parseInt(data.detailsid),
            ThreadMstId: parseInt(Id),
            StylePartId: parseInt(data.StylePartId),
            ConstructionId:  parseInt(data.ConstructionId),
            ThreadFinishId: parseInt(data.FinishingId),
            SupplierId:  parseInt(data.SupplierId),
            ThreadBrandId: parseInt(data.ThreadBrandId),
            ThreadTexId:  parseInt(data.ThreadTexId),
            ThreadTktId:  parseInt(data.ThreadTktId),
            MkuId : parseInt(data.MkuId),
            GmtColor : (data.ColorName).trim(),
            Qty:  parseInt(data.Qty),
            ItemId: 125,
            ActStatus: 1,
            VersionNo: parseInt(Hoversion),
            FactoryVersionNo: parseInt(Fcversion),
            // MkuId:

            Ply: data.Ply?data.Ply:'',
            ThreadColor: (data.ThreadColor?data.ThreadColor:'').trim(),
            ShadCode: (data.ShadCode?data.ShadCode:'').trim(),
            ItemPlacement: (data.Placement?data.Placement:'').trim(),
            Consumption: data.Consumption,
            RequiredConsumption: (data.RequiredConsumption||0),
            ReCone: (data.ReCone||0),
            TotalCone: (data.totalCone||0),
            WastagePercentage: (data.WastagePercentage||0),
            // RequiredConsumption: (parseFloat((parseFloat(data.Qty) * parseFloat(data.Consumption)) / parseFloat(data.ConversionValue)).toFixed(2)?parseFloat((parseFloat(data.Qty) * parseFloat(data.Consumption)) / parseFloat(data.ConversionValue)).toFixed(2):0),
            // ReCone: data.ReCone?data.ReCone:0,
            // TotalCone: (parseFloat(((parseFloat(data.Qty) * parseFloat(data.Consumption)) /parseFloat(data.ConversionValue)) + parseFloat(data.ReCone)).toFixed(2)?parseFloat(((parseFloat(data.Qty) * parseFloat(data.Consumption)) /parseFloat(data.ConversionValue)) + parseFloat(data.ReCone?data.ReCone:0)).toFixed(2):0),

            Comments: (data.Comments?data.Comments:'').trim(),
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        //}
        
      });

      if (DetailArray.length > 0) {
       
         masterData.detailsData = DetailArray;

        const master = { ...masterData, ...globalValue };

        await instance
          .post(
            "HoThread/HO_ThreadConsumption_Data_update_version",
            JSON.stringify(master)
          )
          .then((res) => {
            if (res.data.res == 'Success') {
              toast.success('Success');
              setTimeout(function () {
                backToList();
              }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
              setIsSubmitDisable(false);
            }
          });
      } else {
        toast.error(`Details data not found!!!`);
        setIsSubmitDisable(false);
      }
    
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;
    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

  return (
    <div>
      <ToastLoad />

      <div className="card">
        <div
          className="card-body"
          // style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
          <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8 pb-0">
                <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    value={ data.length>0?data[0].ThreadReqNo:''}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    value={selectedBuyer.label}
                  />
                </div>

                
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label
                    
                  >
                    Year:
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    value={ data.length>0?data[0].YearName:''}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Season:
                  </label>
                  <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    value={ data.length>0?data[0].SeasonName:''}
                  />
                </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Style:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    value={ data.length>0?data[0].StyleName:''}
                  />
                </div>
              </div>
            </div>

           

         

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Size:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    value={ data.length>0?data[0].SizeName:''}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Ref Style:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    value={ data.length>0?data[0].refStyle:''}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Gmt Color:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={gmtColorOption}
                       
                        onChange={(e) => {
                          onChange(e.label);
                          setConsumption('');
                          setRequiredConsumption('');
                          setSelectedGmtColor({
                            label: e.label,
                            value: e.value,
                          });
                          getQty(e.label);
                       
                        }}
                        value={{
                          value: selectedGmtColor.value,
                          label: selectedGmtColor.label,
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
        </div>
      </div>
      <div className="card">
        <div
          className="card-body"
          // style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          {/* <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Supplier Name:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={supplierOption}
                        onInputChange={(val) => {
                          if (val != '') {
                            loadSupplier(val?val:'0');
                          }
                        }}

                        onChange={(e) => {
                          onChange(e.label);
                          loadSupplierBrand('0')
                          getThreadColor(e.value, "0");
                          getShadeCode(e.value);

                          setBrandOption([]);
                          setSelectedBrand({ label: "", value: "" });
                          setSelectedSupplier({
                            label: e.label,
                            value: e.value,
                          });

                       
                          setConstructionOption([]);
                          setSelectedConstruction({
                            label: "",
                            value: "",
                          });
                       
                          setTexOption([]);
                          setSelectedTex({
                            label: "",
                            value: "",
                          });
                          setPlyOption([]);
                          setSelectedPly({
                            label: "",
                            value: "",
                          });
                       
                        }}
                        value={{
                          value: selectedSupplier.value,
                          label: selectedSupplier.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Supplier Brand:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={brandOption}

                          onInputChange={(val) => {
                            if (val != '') {
                              loadSupplierBrand(val?val:'0');
                            }
                          }}

                          onChange={(e) => {
                            onChange(e.label);
                            getTex('0', selectedSupplier.value, e.value, '0');
                            getConstruction('0');
                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                           
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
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
                  <label className="col-md-4  control-label">
                  Construction/ Substrate:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={constructionOption}

                          onInputChange={(val) => {
                            if (val != '') {
                              getConstruction(val?val:'0');
                            }
                          }}

                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedConstruction({
                              label: e.label,
                              value: e.value,
                            });
                           
                          }}
                          value={{
                            value: selectedConstruction.value,
                            label: selectedConstruction.label,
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
                  <label className="col-md-4  control-label">
                  Finishing:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={finishingOption}

                          onInputChange={(val) => {
                            if (val != '') {
                              getFinishing(val?val:'0');
                            }
                          }}

                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedFinishing({
                              label: e.label,
                              value: e.value,
                            });
                           
                          }}
                          value={{
                            value: selectedFinishing.value,
                            label: selectedFinishing.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>





          </div> */}
          {/* <div className="form-row">
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Tex:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={texOption}
                          onInputChange={(val) => {
                            if (val != '') {
                              getTex(val?val:'0',selectedSupplier.value, selectedBrand.value, selectedFinishing.value?selectedFinishing.value:'0');
                  
                            }
                          }}

                          onChange={(e) => {
                            onChange(e.label);
                            getTicket(selectedSupplier.value, selectedBrand.value,e.value,'0');
                            getPly('0',e.value);
                          
                            setSelectedTex({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedTex.value,
                            label: selectedTex.label,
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
                  <label className="col-md-4  control-label">Count/Ply:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={plyOption}
                          onChange={(e) => {
                            onChange(e.label);
                       

                            setSelectedPly({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedPly.value,
                            label: selectedPly.label,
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
                  <label className="col-md-4  control-label required">Ticket:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={ticketOption}
                          onInputChange={(val) => {
                            if (val != '') {
                              getTicket(selectedSupplier.value, selectedBrand.value,selectedTex.value, val?val:'0');                  
                            }
                          }}

                          onChange={(e) => {
                            onChange(e.label);
                            getShadeCodePacking('0', selectedSupplier.value,selectedBrand.value,'0',selectedTex.value,e.value);
                            setSelectedTicket({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedTicket.value,
                            label: selectedTicket.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div
              className="form-group col-md-3"
              // style={{
              //   backgroundColor: "#FADA7A",
              //   paddingTop: "8px",
              //   borderRadius: "4px",
              // }}
            >
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Thread Color:
                  </label>
                  <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="color"
                    value={color}
                    onChange={(e) => {
                             setColor(e.target.value)
                    }}
                  />
                  </div>
                </div>
              </div>
            </div>
          </div> */}
          {/* <div className="form-row">
           

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Shade Code:</label>
                  <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="shadeCode"
                    value={shadeCode}
                    onChange={(e) => {
                             setShadCode(e.target.value)
                    }}
                  />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Standard Packing (Meter):</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={standardPackageOption}
                          onInputChange={(val) => {
                            if (val != '') {
                              getShadeCodePacking(val?val:'0', selectedSupplier.value,selectedBrand.value,selectedFinishing.value?selectedFinishing.value:'0',selectedTex.value?selectedTex.value:'0',selectedTicket.value?selectedTicket.value:'0');
                  
                            }
                          }}

                          onChange={(e) => {
                            onChange(e.label);
                           
                            setSelectedStandardPackage({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedStandardPackage.value,
                            label: selectedStandardPackage.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>

           
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Consumption:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="number"
                    style={inputStyle}
                    name="consumption"
                    value={consumption}
                    step="0.001"
                    onChange={(e) => {
                      debugger
                      if (qty > 0 &&  parseInt(selectedStandardPackage.label) > 0) {
                        
                        setConsumption(e.target.value);
                        var reqcon =
                          (parseInt(qty) * e.target.value) /
                          parseInt(selectedStandardPackage.label);
                        setRequiredConsumption(Math.ceil(reqcon));
                      } else {
                        toast.error(
                          "Please enter qty and standard packing first"
                        );
                        e.target.value = "";
                      }
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Required Cone:
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="number"
                    style={inputStyle}
                    name="requiredConsumption"
                    value={requiredConsumption}
                    step="0.001"
                    onChange={(e) => {
                      setRequiredConsumption(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div> */}
          {/* <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Layout/ReCone:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="number"
                    style={inputStyle}
                    name="recone"
                    value={recone}
                    onChange={(e) => {
                      setRecone(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Placement:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <textarea
                    rows="2"
                    style={inputStyle1}
                    name="placement"
                    value={placement}
                    onChange={(e) => {
                      setPlacement(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Comments:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <textarea
                    rows="2"
                    style={inputStyle1}
                    name="comments"
                    value={comments}
                    onChange={(e) => {
                      setComments(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 d-flex justify-content-end">
  <div className="d-flex align-items-center gap-2">
  
<button
  type="button"
  style={{ borderRadius: "5px", height: "35px", width:"50px",backgroundColor:"rgb(49 46 46)", color:"wheat", fontWeight:"bold"}}
  onClick={copyToList}
>
 Copy
</button>

    <Upload
      style={{
        borderRadius: "5px",
      }}
      name="file"
      beforeUpload={fileHandler}
      onRemove={() => setrows([])}
      multiple={false}
    >
      <button className="btn btn-primary" style={{ borderRadius: "5px", height: "35px" }}>
        <i className="fa fa-upload"></i>
      </button>
    </Upload>

    <button
      style={{
        borderRadius: "5px",
      }}
      type="button"
      className="btn btn-info"
      onClick={addToList} 
    >
      <i className={tableid == null ? "fa fa-plus" : "fa fa-refresh"}> </i>
    </button>

    <button
      className="btn btn-danger"
      onClick={resetForm}
      style={{
        borderRadius: "4px",
      }}
    >
      <i className="fa fa-repeat"> </i>
    </button>

    <button
      type="button"
      className="btn btn-info"
      onClick={backToList}
      style={{ borderRadius: "4px" }}
    >
      <i className="fa fa-arrow-left"> </i>
    </button>
  </div>
</div>

          </div> */}
       <div className="form-group col-md-12 d-flex justify-content-end">
  <div className="d-flex align-items-center gap-2">
  
<button
  type="button"
  style={{ borderRadius: "5px", height: "35px", width:"50px",backgroundColor:"rgb(49 46 46)", color:"wheat", fontWeight:"bold"}}
  onClick={copyToList}
>
 Copy
</button>

    {/* <Upload
      style={{
        borderRadius: "5px",
      }}
      name="file"
      beforeUpload={fileHandler}
      onRemove={() => setrows([])}
      multiple={false}
    >
      <button className="btn btn-primary" style={{ borderRadius: "5px", height: "35px" }}>
        <i className="fa fa-upload"></i>
      </button>
    </Upload> */}

    {/* <button
      style={{
        borderRadius: "5px",
      }}
      type="button"
      className="btn btn-info"
      onClick={addToList} 
    >
      <i className={tableid == null ? "fa fa-plus" : "fa fa-refresh"}> </i>
    </button> */}

    <button
      className="btn btn-danger"
      onClick={resetForm}
      style={{
        borderRadius: "4px",
      }}
    >
      <i className="fa fa-repeat"> </i>
    </button>

    <button
      type="button"
      className="btn btn-info"
      onClick={backToList}
      style={{ borderRadius: "4px" }}
    >
      <i className="fa fa-arrow-left"> </i>
    </button>
  </div>
</div>
   
          <MaterialTable
  columns={gridcolumns}
  // title="THREAD CONSUMPTION DETAILS"
  icons={tableIcons}
  data={data}
  style={{
    boxShadow: "none",
    whiteSpace: "pre",
    overflowY: "auto",
    textOverflow: "ellipsis",
    overflow: "hidden",
  }}
  components={{
    Toolbar: () => null   // ❗ Removes the title toolbar completely
  }}
  options={{
    selection: true,
    filtering: false,
    search: false,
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
      transition: "all 300ms ease 0s",
      backgroundColor: "white",
      color: "black",
    },
    maxBodyHeight: 800,
    actionsColumnIndex: -1,
    addRowPosition: "last",
    exportButton: false,
  }}
  // actions={[
  //   {
  //     icon: () => <i className="fa fa-download"></i>,
  //     tooltip: "Export to Excel",
  //     isFreeAction: true,
  //     onClick: exportToExcel,
  //   }
  // ]}
/>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => {
                      setIsSubmitDisable(true);
                      postAllData(); 
                    }}
                    // disabled={isSubmitDisable}
                  >
                    <i className="fa fa-floppy-o "></i> Submit
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Modal
            className="row form-group"
            show={show}
            onHide={handleClose}
            backdrop="static"
            keyboard={false}
            size="lg"
            centered
          >
            <Modal.Header
              closeButton
              style={{ backgroundColor: "rgb(90 179 97 / 92%)" }}
            >
              <Modal.Title>Effeciency and Target</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Container>
                <Row>
                  <Col xs={12} md={12} xl={12}>
                    <table
                      style={{ width: "100%", borderCollapse: "collapse" }}
                    >
                      <tr>
                        <td style={{ width: "50%", padding: "10px" }}>
                          <div
                            style={{
                              textAlign: "center",
                              backgroundColor: "#f0f0f0",
                              padding: "10px",
                            }}
                          >
                            <h4>Front Part</h4>
                          </div>
                          <div
                            style={{
                              textAlign: "center",
                              backgroundColor: "white",
                              padding: "10px",
                            }}
                          >
                            <img
                              src={values.frontImageSrc}
                              className="card-img-top"
                              alt="Front Part"
                              style={{ maxWidth: "100%", height: "auto" }}
                            />
                          </div>
                        </td>
                        <td style={{ width: "50%", padding: "10px" }}>
                          <div
                            style={{
                              textAlign: "center",
                              backgroundColor: "#f0f0f0",
                              padding: "10px",
                            }}
                          >
                            <h4>Back Part</h4>
                          </div>
                          <div
                            style={{
                              textAlign: "center",
                              backgroundColor: "white",
                              padding: "10px",
                            }}
                          >
                            <img
                              src={values.backImageSrc}
                              className="card-img-top"
                              alt="Back Part"
                              style={{ maxWidth: "100%", height: "auto" }}
                            />
                          </div>
                        </td>
                      </tr>
                    </table>
                  </Col>
                </Row>
              </Container>
            </Modal.Body>

            <Modal.Footer>
              <Button
                style={{ backgroundColor: "#ff3547", color: "white" }}
                variant="danger"
                onClick={handleClose}
              >
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
    </div>
  );
}
export default HoThreadConsumptionEdit;
