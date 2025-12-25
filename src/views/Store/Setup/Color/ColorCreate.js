import React, { useContext,useState,useEffect } from "react";
import { useForm,Controller } from "react-hook-form";
import  Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import { Table,Upload } from "antd";
import { Button, Modal } from "react-bootstrap";
import { post } from "jquery";
import $ from "jquery";
import XLSX from "xlsx";
import { ExcelRenderer } from "react-excel-renderer";
import moment from "moment";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";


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


var initialDate = [{
	"title": "Item Color",
	"dataIndex": "colorname",
	"type": "Text",
	"SerialNo": 1
},{
	"title": "Similar Color",
	"dataIndex": "similarColor",
	"type": "Text",
	"SerialNo": 2
},
 {
	"title": "Remarks",
	"dataIndex": "remarks",
	"type": "Text",
	"SerialNo": 3
}]

function ColorCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  useEffect(() => {
    loadItemGroupOptions();
    handleChangeBuyer(1);
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  
 };


  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const [itemGroupData,setItemGroupData]=useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({ label: "", value: ""});
  
  const [itemCategoryData,setItemCategoryData]=useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({ label: "", value: ""});
  const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
  const [ExceletableData, setExceletableData] = useState();
  const [column, setcolumn] = useState(initialDate);
  const [rows, setrows] = useState([]);
  const [errorMessage, seterrorMessage] = useState([]);

  const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });


  // ==================== file upload ================

  
const components = {
  body: {},
};

// const columns = column.map((col) => {
//   if (!col.editable) {
//     return col;
//   }

//   return {
//     ...col,
//     onCell: (record) => ({
//       record,

//       dataIndex: col.dataIndex,
//       title: col.title,
//       handleSave: this.handleSave,
//     }),
//   };
// });



const handleRowDelete = (deletedData, resolve) => {
  const dataDelete = [...rows];
  const index = deletedData.tableData.id;

  dataDelete.splice(index, 1);

  setrows([...dataDelete]);
  resolve();
};


  const downloadxls = (e) => {
debugger
    console.log(xlxsHeaderData);
    e.preventDefault();
    const ws = XLSX.utils.json_to_sheet(xlxsHeaderData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SheetJS");
    /* generate XLSX file and send to client */
    XLSX.writeFile(wb,1 + "_ItemColor_template.xlsx");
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
                    rowValue.filter((f) => f.Name == e.title)[0].Value; //+ ',';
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

          
        }
      }
    });
    return false;
  };



  var columns = [
    { title: "id", field: "id", hidden: true },
 
  {
    title: "SL",
    field: "sl",
    render: (rowData) =>
      rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
  },

  {
    title: "Item Color",
    field: "colorname",
  },
  {
    title: "Similar Color",
    field: "similarColor",
  },

  {
    title: "Remarks",
    field: "remarks",
  }
];


  // ====================================== file upload complete =====================


    const loadItemGroupOptions = () => {
      instance
        .post("Common/GetDropDownItemGroup")
        .then((res) => setItemGroupData(res.data.res));
    };
    
    const loadItemCategoryOptions = (groupId) => {
      //debugger
       instance
        .post(`Common/GetDropDownItemCategory/${encodeURIComponent(groupId)}`)
        .then((res) => {
          setItemCategoryData(res.data.res);
         // console.log(res.data.res);
        });
    };
  
  const schema = Yup.object().shape({
  
  
    colorname: Yup.string().required("Item Color is required"),   
    similarColor: Yup.string(),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    setrows([]);
    setSelectedItemGroup({label:"", value:""});
    setSelectedItemCategory({label:"", value:""});
    
    // e.preventDefault();
    reset();
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  const onSubmit = async (data) => {
    debugger
    data.id = 0;
    data.active = 1;
    data.ssogno=0;
   
    data.buyerid = selectedBuyer.value;
    
    var fdata = { ...data, ...globalValue };
    if(selectedBuyer.value != '' || selectedBuyer.value != 0 ){
      await instance
      .post("Item/AddUpdateItemColor", JSON.stringify(fdata))
      .then(
        (res) => 
        res.data == "Created"
          ? toast.success(res.data)
          : toast.warning(res.data),
        reset()
      )
      .catch((error) => console.log(error));
    }else{
      toast.error("Please select a Buyer");
    }
    
  };


  
  var errorArray = [];
  const handleSubmitItem = (e) => {
    debugger
    e.preventDefault();
    
    if(selectedBuyer.value != '' || selectedBuyer.value != 0 ){

      var counter = 0;

    rows.forEach((element) => {
   
      (async (element) => {
        if (element != null) {
          var fdata = {
            ...element,         
            buyerid: selectedBuyer.value,
            active: 1,
            id : 0,     
            // grnid: grnId,      
            ...globalValue,
          };
        
          await instance
            .post("Item/AddUpdateItemColor", JSON.stringify(fdata))
            .then((res) => {
      
             
              counter = counter + 1;
           
            })
            .catch((error) => console.log(error));
        }
        if (rows.length === counter) {
         
          toast.success(`Successfully uploaded!!!`);
         
        }
      })(element);
    });
    setrows([]);
    $(".ant-upload-list-item-card-actions-btn").trigger("click");

    }else{
     toast.error(`Please select a buyer`)
    }

    
  };




  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-6">
            <div className="form-horizontal">

            <div className="form-group">
                            <div className="row">
                                <div className="col-md-5 text-right">
                                    <label className="control-label required">Buyer:</label>
                                </div>
                                <div className="col-md-7">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={buyerOption}
                                                    onChange={(e) => {
                                                               
                                                                setSelectedBuyer({  label: e.label, value: e.value  });
                                                              
                                                            }}
                                                    value={{ value: selectedBuyer.value, label: selectedBuyer.label}}
                                                  
                                                    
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
                
              {rows.length==0&&(
                 <div>
                <div  className="row form-group">
                <label className="col-md-5  control-label required">
                Color Name:
                </label>
                <div className="col-md-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="colorname"
                    placeholder="Enter Item Color"
                    ref={register}
                  />
                  {errors.colorname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.colorname.message}
                    </span>
                  )}
                </div>
              </div>

              <div  className="row form-group">
                <label className="col-md-5  control-label">
                Similar Color:
                </label>
                <div className="col-md-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="similarColor"
                    placeholder="Enter Item Similar Color"
                    ref={register}
                  />
                 
                </div>
              </div>

<div className="row form-group">
<label className="col-md-5  control-label">
Remarks :
</label>
<div className="col-md-7">
  <input
    type="text"
    style={inputStyle}
    name="remarks"
    placeholder="remarks"
     ref={register}
  />
 
</div>
</div>


  </div>              
              )}
              
             
              
            
              
            </div>
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-6">
            <ul className="list-inline m-0 pull-right">

            <li className="list-inline-item">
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

{ rows.length==0 &&(
  <li className="list-inline-item">
  <button
    type="submit"
    className="btn btn-primary"
    data-toggle="tooltip"
    data-placement="top"
    title="Save"
  >
    <i className="fa fa-floppy-o"></i> Save
  </button>
</li>
)}

{rows.length>0 &&(
  <li className="list-inline-item">
  <button
    type="submit"
    className="btn btn-primary"
    data-toggle="tooltip"
    data-placement="top"
    title="Submit"
    onClick={(e) => {
      handleSubmitItem(e);
   }}
  >
    <i className="fa fa-floppy-o"></i> Submit
  </button>
</li>
)}

              
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </form>

      {rows && rows.length > 0 ? (
        <>
          {/* <div
            className="row form-group"
           
          >
            <Table
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                  width : "100%",
                  paddingLeft: "10px",
                  paddingRight: "10px"
                }}
              pagination={false}
              components={components}
             
              dataSource={rows}
              columns={columns}
         
             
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
                  backgroundColor: "#05AABE",
                  color: "#fff",
                  height: 25,
                  padding: 2,
                  textAlign: "center",
                },
                rowStyle: {
                 
                  height: 25,
                  padding: 2,
                },
                width: "2000px",
                maxBodyHeight: "2000px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}          
            />


          </div> */}

<Grid container spacing={1}>
 <Grid item xs={12}>
     <MaterialTable
             columns={columns}
             title={'Detail List'}
             icons={tableIcons}
             data={rows}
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

          <br />
         
        </>
      ) : (
        <div
          // style={{
          //   top: "50%",
          //   left: "40%",
          //   width: "100%",
          //   height: "50px",
          //   color: "white",
          //   position: "absolute",
          //   textAlign: "center",
          //   margin: "auto",
          //   paddingLeft: "10px",
          //   paddingRight: "10px"
          // }}
        >
          {/* <h1 style={{ margin: "auto" }}>Please Create Template First</h1> */}
        </div>
      )}

    </div>
  );
}

export default ColorCreate;
