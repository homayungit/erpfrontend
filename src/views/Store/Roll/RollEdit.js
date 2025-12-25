import React, { useContext, useEffect, useState, useRef } from "react";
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
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
} from "src/CommonFunction";
 require("./styles.css");
// import { withStyles } from 'material-ui/styles';

function RollEdit() {
  const nodeRef = useRef(null);
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const backToList = () => {
    history.goBack();
    reset();
  };
  const {
    buyerid,
    seasonid,
    invoiceno,
  } = useParams();


  const [data, setData] = useState([]);
  const [newData, setNewData] = useState([]);

  useEffect(() => {

    GetByID(buyerid,seasonid,invoiceno);
  }, [invoiceno]);



  const GetByID = async (buyerid,seasonid,invoiceno) => {
    debugger;
    return instance
      .post(`Grn/get_RollDetails/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}/${
            encodeURIComponent(invoiceno)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        setData(result);
      });
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    storename: Yup.string().required("Store name is required"),
    storetypeid: Yup.string(),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  
  const resetForm = (e) => {
   
  };

  

  var columns = [
    // { title: "id", field: "sl"},
    {
      title: "Id",
      field: "sl",
      filtering: false,

      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
  
    {
      title: "Style",
      field: "style",
      width: 150,
      // defaultGroupOrder: 1,
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.style}
            key={props.sl}
           
            onChange={(e) => {
              props.style = e.target.value;
             
            }}
          />
        );
      },
    },

    {
      title: "Item",
      field: "itemName",
      width: 150,
      // defaultGroupOrder: 1,
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.itemName}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.itemName = e.target.value;
             
            }}
          />
        );
      },
    },

    {
      title: "PDM/Item Code",
      field: "pdm_ItemCode",
    
      width: 150,
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.pdm_ItemCode}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.pdm_ItemCode = e.target.value;
             
            }}
          />
        );
      },
    },
    {
      title: "Item Colour",
      field: "rollcolor",
      width: 150,
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rollcolor}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.rollcolor = e.target.value;
             
            }}
          />
        );
      },
    },
    {
      title: "UOM",
      field: "uom",
      filtering: true,

      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.uom}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.uom = e.target.value;
             
            }}
          />
        );
      },
    },

    {
      title: "Consignment",
      field: "consignment",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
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
      title: "Bale No",
      field: "bellNo",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.bellNo}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.bellNo = e.target.value;
             
            }}
          />
        );
      },
    },

    {
      title: "Roll No",
      field: "rollno",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rollno}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.rollno = e.target.value;
             
            }}
          />
        );
      },
    },
    {
      title: "Lot No",
      field: "lotno",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.lotno}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.lotno = e.target.value;
             
            }}
          />
        );
      },
    },

    {
      title: "Roll Qty",
      field: "rollqty",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rollqty}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.rollqty = e.target.value;
             
            }}
          />
        );
      },
    },

    {
      title: "Roll Width",
      field: "rollwidth",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rollwidth}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.rollwidth = e.target.value;
              //  setData((data) => [...data])
            }}
          />
        );
      },
    },

    {
      title: "Net Weight",
      field: "netweight",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.netweight}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.netweight = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "Gross Weight",
      field: "grossweight",
      filtering: true,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.grossweight}
            key={props.sl}
            min="0"
            onChange={(e) => {
              props.grossweight = e.target.value;
            }}
          />
        );
      },
    },

  ];


  const postAllData = async (masterData) => {
     debugger;
    // masterData.active = 1;
    // masterData.ssogno = 0;
    var DetailArray = [];

    data.forEach((elecment) => {
      if (elecment.tableData.checked == true ) {
        DetailArray.push({
          id: elecment.id,
          itemName: elecment.itemName,
          pdmoritemcode: elecment.pdm_ItemCode,
          description: elecment.description,
          rollno: elecment.rollno,
          lotno: elecment.lotno,
          uom: elecment.uom,
          rollqty: elecment.rollqty.toString(),
          rollwidth: elecment.rollwidth,
          rollcolor: elecment.rollcolor,
          rollshrinkagewarp:  '0',
          rollshrinkageWeft:  '0',
          rollShade:  '0',
          consignment:  elecment.consignment,
          bellNo:  elecment.bellNo,
          style:  elecment.style,
          netweight:  elecment.netweight,
          grossweight:  elecment.grossweight,
          locationCode:  elecment.locationCode,
          active: 1,
  
        });
      }
      
    });

    // masterData.buyerId = data[0].buyerId;
    // masterData.seasonId =  data[0].seasonId;
    // masterData.invoice =  data[0].invoice;
    // masterData.grnid    =      0;
    // masterData.isCheck= 2;
    // masterData.detailData = DetailArray;
    // masterData.userid= globalValue.userid;
    // masterData.adloginid= globalValue.adloginid;

    // const master = { ...masterData, ...globalValue };


    var fdata = {
   
      detailData : DetailArray,
      buyerId: data[0].buyerId,
      seasonId:  data[0].seasonId,
      invoice: data[0].invoice,
      active: 1,
      id: 0,
      isCheck: 2,
      grnid: 0,
      ...globalValue,
    };

     
      if(DetailArray.length>0){
      
            instance
              .post(
                "Grn/Str_Roll_Details_Insert",
                JSON.stringify(fdata))
              
              .then((res) => {
              
               
              })
              .catch((error) => console.log(error))
              .finally(reset());
         
        var delayInMilliseconds = 2000; //1 second
        toast.success("Successfully saved");
          setTimeout(function() {
            backToList();
            setData([]);
          }, delayInMilliseconds);
      }
     else{
      toast.error("Please select a row");
     }
     
            
            
  };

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
      {/* {data.length > 0 || newData.length>0?( */}
      {data.length > 0 || newData.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title="Roll List"
                nodeRef={nodeRef}
                columns={columns}
                data={data}
                // parentChildData={(row, data) => data.find(a => a.rollcolor === row.rollcolor)}
                options={{
                
                  filtering: true,
                  selection: true,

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
                    height: 25,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },

                  rowStyle: {
                    height: 25,
                    padding: 2,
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

          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    //  onClick={postAllData}
                    onClick={postAllData}
                    // disabled={planned === 0 ? false : true}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                   Submit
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
      ) : null}

    </>
  );
}

export default RollEdit;
