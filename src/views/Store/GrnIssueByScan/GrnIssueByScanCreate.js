import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory,useParams } from "react-router";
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

function RollLocationManagement() {
  const nodeRef = useRef(null);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();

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
  const [isShow, setTIsShow] = useState(true);
  const [ScanCode, setScanCode] = useState("");
  const [ScanBin, setScanBin] = useState("");
  const [data, setData] = useState([]);
  const [reqData, setReqData] = useState([]);
  const [disableBtn, setDisableBtn] = useState(false);


  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  

  useEffect(() => {
    GetByID();
    goForScanFieldAutofocus.current.focus();
    console.log("Called--");
  }, [page]);



 const GetByID = async () => {
    debugger
  if(Id>0){ 
     instance.post(`CuttingRoomMagt/get_req_details_by_masterid_for_issue/${
      encodeURIComponent(Id)}/${
        encodeURIComponent('0')}`).then((rlt)=>{
        var result = JSON.parse(rlt.data.res);
        setReqData(result)
      });
  }
  else{backToList();}
};



  useEffect(() => {
    debugger
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        // loadRollData();
        $("#find").trigger("click");
        setScanCode("");
      }, 300);
    }
  }, [ScanCode]);

 
  const loadRollData = () => {
    debugger
    var vScanCode = ScanCode;
    var newData = [];
    var duplicateCount = 0;
    var found = 0;
    var matchfound = 1;
    var requirementsheetdetailsid = 0;
    var cutReqDetailsId = 0;
    var BuyDate = '0';


    if (vScanCode) {
      instance
        .post(`Grn/roll_issue_by_scan/${vScanCode}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (data) {
            data?.map((e) => {
              if (parseInt(e.id) === result[0].id) {
                duplicateCount = 1;
              }
            });
          }
          if (parseInt(duplicateCount) == 0) {
             reqData?.map((e) => {
              //  if (e.itemname.toUpperCase() == result[0].item.toUpperCase() && e.pdmcode.toUpperCase() == result[0].Pdm_ItemCode.toUpperCase()  && e.itemcolorname.toUpperCase() ==  result[0].RollColor.toUpperCase() ) {
                if (e.pdmcode.toUpperCase() == result[0].Pdm_ItemCode.toUpperCase()  && e.itemcolorname.toUpperCase() ==  result[0].RollColor.toUpperCase() ) {   
                    requirementsheetdetailsid = e.RequirementSheetDetailsId;
                    cutReqDetailsId = e.cut_fab_req_detailsid;
                    BuyDate = e.BuyDate;
                    matchfound = 0;
                   
               }
              else{
                 found = 1;
               
              }
             });
if(found==1 && matchfound ==1){
  toast.error("Roll does not match with requisition");
}else{
  result[0].requirementsheetdetailsid = requirementsheetdetailsid;
  result[0].cutReqDetailsId = cutReqDetailsId;
  result[0].buyDate = BuyDate;
  // result[0].push({'requirementsheetdetailsid':requirementsheetdetailsid,'cutReqDetailsId':cutReqDetailsId})
   console.log( result[0]);
  newData.push(result[0]);
}
          
          } else {
            toast.error("Duplicate Found");
          }
          setData((data) => [...newData,...data ]);
        });
    }
  };


  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;
    dataDelete.splice(index, 1);
    setData([...dataDelete]);
    resolve();
  };



  const handleEdit = (row) => {
 

    const win = window.open("/#/store/inspection/inspection/" + row.GrnRollId);
    win.focus();
  };

//   const postAllData = () => {
//     debugger
//      if (ScanBin) {
 
//      var DetailArray = [];

//      data.forEach((elecment) => {
//       // if ((elecment.actualYds && elecment.actualWidth) || elecment.id > 0) {
//         DetailArray.push({

//           id: elecment.id,
//           itemName: elecment.item,
//           pdmoritemcode: elecment.Pdm_ItemCode,
//           description: elecment.description,
//           rollno: elecment.RollNo,
//           lotno: elecment.LotNo,
//           uom: elecment.UOM,
//           rollqty: elecment.RollQty.toString(),
//           rollwidth: elecment.RollWidth,
//           rollcolor: elecment.RollColor,
//           rollshrinkagewarp:  '0',
//           rollshrinkageWeft:  '0',
//           rollShade:  '0',
//           consignment:  elecment.consignment,
//           bellNo:  elecment.bellNo,
//           style:  elecment.style,
//           locationCode:  ScanBin,
//           active: 1,



//         });
//       // }
//     });

//     var fdata = {
//        detailData: DetailArray,
//       buyerId: DetailArray[0].BuyerId,
//       seasonId:  DetailArray[0].SeasonId,
//       invoice: DetailArray[0].invoice,
//       supplierId: DetailArray[0].SupplierId,
//       active: 1,
//       id: 0,
//       isCheck: 2,
//       grnid: 0,
     
//       ...globalValue,
//     };

//     instance
//       .post( "Grn/Str_Roll_Details_Insert", JSON.stringify(fdata))
//       .then((res) => {});
//     toast.success(`Successfully Saved!!!`);
//    setData([]);
//    setScanBin('');
//   }else{
//     toast.error(`Please Scan a Bin`);
//   }

// }


const postAllData = (masterData) => { 
  debugger
     data.forEach((element)=>{
         if(parseFloat(element.availableYds== null|| element.availableYds==''?0:element.availableYds)>0){
         instance
         .post("CuttingRoomMagt/AddUpdateIssue", JSON.stringify({
         
        //  id : element.id,
         id : 0,
         requirementsheetdetailid : element.requirementsheetdetailsid,
         cutreqdetailsid:element.cutReqDetailsId,
         cutReqMasterId : Id,
         itemgroupid: 1,
         consignmentandinvoiceno: element.invoice,
         consignment: element.consignment,
         invoice:  element.invoice,
         buyDate: element.buyDate,
         storeid: 0,
         rackid: 0,
         binno: '0',
         location: '0',
         note: '0',
         issueqty: parseFloat(element.availableYds== null|| element.availableYds==''?0:element.availableYds),
         issueroll: parseFloat(1),
         rollCode : element.id.toString(),
         active : 1,
        //  isComplete : isComplete,
         isComplete : 0,
         userid : globalValue.userid,
         adloginid : globalValue.adloginid,
         
         })).then(
           (res) => {
 
           }
 
       )
         }
        
        //else{
        //  toast.error("Please input qty and Consignment No")
        // }
      })
 
             
           toast.success("Successfully saved")
           
           setTimeout(function () {
             backToList()
         }, 2000);
 
   };

   

  const resetForm = () => {
    setDisableBtn(false);
    setScanBin('');
    setData([]);
  };


  var reqColumns = [
   
   
    {
      title: "Item Name",
      field: "itemname",
      align: 'center',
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
      title: "Pre. Yds",
      field: "totalYdsIssue",
      align: 'center',
    },

    {
      title: "Pre. Roll",
      field: "totalRollIssue",
      align: 'center',
    },   
    {
      title: "Cutting Qty",
       field: "cuttingQty",
       align: 'center',

    },
    {
      title: "Consumption",
      field: "consumption",
      align: 'center',

    },
    {
      title: "Required Qty",
      field: "requiredQty",
      align: 'center',

    },
    {
      title: "Balance",
       field: "availableBalance",
       align: 'center',
    },
    
  ];



  var columns = [
    {
      title: "SL",
      field: "id",
      filtering: false,

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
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
      title: "Consignment",
      field: "consignment",
      width: "20%",
    },

    {
      title: "Available (yds)",
      field: "availableYds",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.availableYds}
            defaultValue={props.availableYds}
            min="0"
            step="1"  
            
            onChange={(e) => {
             
              var checkBalance = props.RollQty;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
             

              if (
                parseFloat(value) > parseFloat(props.RollQty) 
              ) {
                props.availableYds = parseFloat(checkBalance);
                e.target.value = parseFloat(checkBalance);
              
                setData((data) => [...data]);

                toast.error(
                  "Issue Roll yds cannot be greater than available Roll yds"
                );
              } else {
               
                props.availableYds = parseFloat(e.target.value);
                setData((data) => [...data]);
              }

            }}
          />
        );
      },
      cellStyle: { textAlign: "center" },
    },

    {
      title: "Shade",
      field: "shade",
      width: "20%",
      cellStyle: { textAlign: "center" },
    },

    {
      title: "CSV",
      field: "csv",
      width: "20%",
      
    },

    {
      title: "GSM",
      field: "gsm",
      width: "20%",
    },

    {
      title: "ROLL COLOR",
      field: "RollColor",
      width: "20%",
    },
    {
      title: "Invoice",
      field: "invoice",
      align: 'center',
    },
    {
      title: "Style",
      field: "Style_No",
      filtering: true,
    },
    {
      title: "UOM",
      field: "UOM",
      cellStyle: { textAlign: "center" },
    },
    {
      title: "ROLL NO",
      field: "RollNo",
    },
    {
      title: "LOT NO",
      field: "LotNo",
      cellStyle: { textAlign: "center" },
    },

    {
      title: "ROLL (yds)",
      field: "RollQty",
      filtering: false,
      cellStyle: { textAlign: "center" },
    },

   
    {
      title: "Rack",
      field: "rack",
      filtering: true,
     
    },
    {
      title: "Bin",
      field: "bin",
      filtering: false,
     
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
                        autoComplete="off"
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
                  <div className="pull-left" style={{ marginRight: "1.5em", marginTop: ".7em"}}>
                    <button
                      id="find"
                      className="btn btn-primary"
                      onClick={loadRollData}
                    >
                      <i className="fa fa-search fa-sm"></i> Find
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
      </div>

   
            
              <div className="form-row pt-2">
              {data.length > 0 ? (
                  <div
                  className="form-group col-md-6 col-sm-6 p-0"
                  style={{
                    borderStyle:"solid",
                    borderRadius: "5px",
                    borderWidth:"3px",
                    borderColor:"Black",
                    overflow: 'auto',
                    width: '50%',
                    height: '48%'
                  }}
                >
                  <div className="row">
                 
        <div>
        
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title=""
                nodeRef={nodeRef}
                columns={columns}
                data={data}
                options={{
                  paging: false,
                  pageSize: 20,
                  search: false,
                  showTitle: false,
                  toolbar: false,
                  thirdSortClick: false,
                  scrollX: true,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,
                    fontSize: "12px",
                    textAlign: "center",
                  },
                  // maxBodyHeight: "200px",
                 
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

          <div className="form-group col-md-12">
           
              <div className="pull-left" style={{marginLeft:""}}>
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setDisableBtn(true);
                    postAllData();
                  }}
                  // disabled={disableBtn}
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
               ) : isShow == false ? (
                <LoaderBar />
                ) : null} 


{reqData.length > 0 ? (
                <div
                  className="form-group col-md-6 col-sm-6 p-0 "
                  style={{
                    borderStyle:"solid",
                    borderRadius: "5px",
                    borderWidth:"3px",
                    borderColor:"red",
                    overflow: 'auto',
                    width: '50%',
                    height: '48%'
                  }}
                >
                  <div className="row">
                
        <div>
        
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title=""
                nodeRef={nodeRef}
                columns={reqColumns}
                data={reqData}

                options={{
                  paging: false,
                  pageSize: 20,
                  search: false,
                  showTitle: false,
                  toolbar: false,
                  thirdSortClick: false,
                  scrollX: true,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,
                    fontSize: "12px",
                    textAlign: "center",
                  },
                  // maxBodyHeight: "200px",
                 
                }}

              />
            </Grid>
          </Grid>
        </div>
   
                  </div>
                </div>
   ) : isShow == false ? (
    <LoaderBar />
  ) : null}
              </div>
            {/* </div> */}
          {/* </div> */}
        {/* </div> */}


      
    </>
  );
}
export default RollLocationManagement;
