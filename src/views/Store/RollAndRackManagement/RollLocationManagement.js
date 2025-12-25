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

function RollLocationManagement() {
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
  const [isShow, setTIsShow] = useState(true);
  const [ScanCode, setScanCode] = useState("");
  const [ScanBin, setScanBin] = useState("");
  const [data, setData] = useState([]);
  const [disableBtn, setDisableBtn] = useState(false);


  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  

  useEffect(() => {
    debugger
    goForScanFieldAutofocus.current.focus();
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

 
  const loadRollData = () => {
    debugger
    var vScanCode = ScanCode;
    var newData = [];
    var duplicateCount = 0;

    if (vScanCode) {
      instance
        .post(`Grn/roll_details_for_rack_management/${encodeURIComponent(vScanCode)}/${encodeURIComponent(ScanBin)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            data?.map((e) => {
              if (parseInt(e.id) === result[0].id) {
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



  const handleEdit = (row) => {
 

    const win = window.open("/#/store/inspection/inspection/" + row.GrnRollId);
    win.focus();
  };

  const postAllData = () => {
    debugger
     if (ScanBin) {
 
     var DetailArray = [];

     data.forEach((elecment) => {
      // if ((elecment.actualYds && elecment.actualWidth) || elecment.id > 0) {
        DetailArray.push({

          id: elecment.id,
          itemName: elecment.item,
          pdmoritemcode: elecment.Pdm_ItemCode,
          description: elecment.description,
          rollno: elecment.RollNo,
          lotno: elecment.LotNo,
          uom: elecment.UOM,
          rollqty: elecment.RollQty.toString(),
          rollwidth: elecment.RollWidth,
          rollcolor: elecment.RollColor,
          rollshrinkagewarp:  '0',
          rollshrinkageWeft:  '0',
          rollShade:  '0',
          consignment:  elecment.consignment,
          bellNo:  elecment.bellNo,
          style:  elecment.style,
          locationCode:  ScanBin,
          active: 1,



        });
      // }
    });

    var fdata = {
       detailData: DetailArray,
      buyerId: DetailArray[0].BuyerId,
      seasonId:  DetailArray[0].SeasonId,
      invoice: DetailArray[0].invoice,
      supplierId: DetailArray[0].SupplierId,
      active: 1,
      id: 0,
      isCheck: 2,
      grnid: 0,
     
      ...globalValue,
    };

    instance
      .post( "Grn/Str_Roll_Details_Insert", JSON.stringify(fdata))
      .then((res) => {});
    toast.success(`Successfully Saved!!!`);
   setData([]);
   setScanBin('');
  }else{
    toast.error(`Please Scan a Bin`);
  }

}

  const resetForm = () => {
    setDisableBtn(false);
    setScanBin('');
    setData([]);
  };


  var columns = [
    {
      title: "SL",
      field: "id",
      filtering: false,

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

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
  
    {
      title: "Item",
      field: "item",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="item"
            defaultValue={props.item}
            key={props.id}
            min="0"
            onChange={(e) => {
              props.item = e.target.value;
             
            }}
          />
        );
      },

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
             
            }}
          />
        );
      },
    },
    {
      title: "Consignment",
      field: "consignment",
      width: "20%",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="RollColor"
            defaultValue={props.consignment}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.consignment = e.target.value;
             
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
             
            }}
          />
        );
      },
    },

    {
      title: "Shade",
      field: "shade",  
      cellStyle: { textAlign: "center" },
    },
    {
      title: "Csv",
      field: "csv",
   
      cellStyle: { textAlign: "center" },
    },
    {
      title: "GSM",
      field: "gsm",
   
      cellStyle: { textAlign: "center" },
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
             
            }}
          />
        );
      },
      cellStyle: { textAlign: "center" },
    },
    {
      title: "Location",
      field: "rack",
      filtering: true,
     
    },
    // {
    //   title: "Bin",
    //   field: "bin",
    //   filtering: false,
     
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
                        Bin or Bin Card Scan:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        // ref={goForScanFieldAutofocus}
                        type="text"
                        id="ScanBin"
                        style={inputStyle}
                        name="ScanBin"
                        value={ScanBin}
                        onChange={(e) => {
                          debugger
                          var res = (e.target.value).substring(0,1);
                        
                          if(res.toUpperCase() =='B'){
                            setScanBin(e.target.value);
                          }else{
                            setScanBin('');
                          }
                          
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
                    <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  toolbar: false,
                  filtering: false,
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
      ) : isShow == false ? (
        <LoaderBar />
      ) : null}
    </>
  );
}
export default RollLocationManagement;
