import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import TabPanel from "src/reusable/TabPanel";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

require("./styles.css");

function MatchStyleList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index) => {
    setValue(index);
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });


  const Reset = () => {
    setSelectedBuyer({ label: "", value: "" });
    setDataGrid([]);
  };

 
  const loadStyleList = () => {
  
          var buyer = selectedBuyer.label;
         
          return instance
            .post(
              `head_office/get_ho_style_data/${
                encodeURIComponent(buyer)}`
            )
            .then((res) => {
              var result = JSON.parse(res.data.res);
              // setData(result);
              setDataGrid(result);
            });
      
       
        
      };

      const postAllData = () => {
  
        var buyer = selectedBuyer.label;
       
        return instance
          .post(
            `head_office/get_ho_style_data_insert_update/${
              encodeURIComponent(buyer)}`
          )
          .then((res) => {
           if( res.data.res==="Data Not Found"){
            setDataGrid([]);
           }else{
            var result = JSON.parse(res.data.res);
            // setData(result);
            setDataGrid(result);
           }
           
          });
    
     
      
    };

      


  // const loadBuyerOptions = () => {
    
  //    instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
  // };

  
  const loadBuyerOptions = ( date) => {
    return instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };


  // const handleChangeBuyer = (value) => {
   
  //   var id = value;
  //   instance
  //     .post(`Common/GetDropDownStylebyBuyerId/${id}`)
  //     .then((res) => setStyleValue(res.data.res));
  // };

  // // ---------------------------------------

  const [menus, setmenus] = useState({});
  const [approveMenus, setApproveMenus] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  useEffect(() => {
     loadBuyerOptions();
    // const reloadCount = localStorage.getItem("hoStyle");
    // if (reloadCount < 1) {
    //   localStorage.setItem("hoStyle", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("hoStyle");
    // }
  }, []);
 
  //--------------------------------------
  const [dataGrid, setDataGrid] = useState([]); //table data
  
  const columns2 = [
    {
      title: "Status",
      field: "Status",


    },
    {
      title: "Style",
      field: "STYLENO",
       

      // cellStyle: {
      //   marginLeft: 0,
      //   MarginRight: 0,
      //   textAlign: "center",
      // },
      // headerStyle: {
      //   marginLeft: 0,
      //   MarginRight: 0,
      //   textAlign: "center",
      // },

    },
    {
      title: "Size",
      field: "SIZES",

      // cellStyle: {
      //   marginLeft: 0,
      //   MarginRight: 0,
      //   textAlign: "center",
      // },
      // headerStyle: {
      //   marginLeft: 0,
      //   MarginRight: 0,
      //   textAlign: "center",
      // },

    },

    {
      title: "Gmt-Type",
      field: "GMTTYPE",


    },
    {
      title: "SMV",
      field: "SMV",


    },

    {
      title: "Operation",
      field: "OPERATION",

      cellStyle: {
        marginLeft: 0,
        MarginRight: 0,
        textAlign: "center",
      },
      headerStyle: {
        marginLeft: 0,
        MarginRight: 0,
        textAlign: "center",
      },

    },
    
    // {
    //   name: "Action",
    //   width: "30",
    //   right: true,
    //   selector: (row) => (
    //     <div className="pull-right">
    //       <ul className="list-inline m-0">
    //         <li className="list-inline-item">
    //           <button
    //             className="btn btn-warning btn-sm rounded-0"
    //             onClick={() => handleEdit(row)}
    //             type="button"
    //             data-toggle="tooltip"
    //             data-placement="top"
    //             title="View"
    //           >
    //             <i className="fa fa-eye"></i>
    //           </button>

    //           <button
    //             className="btn btn-danger btn-sm rounded-0"
    //             // onClick={() => handleDelete(row)}
    //             type="button"
    //             data-toggle="tooltip"
    //             data-placement="top"
    //             title="Delete"
    //             disabled={row.isApproved === 0 ? false : true}
    //           >
    //             <i className="fa fa-trash"></i>
    //           </button>
    //         </li>
           
    //       </ul>
    //     </div>
    //   ),
    // },
  ];
  
  
  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/ie/stylebulletin/edit-stylebulletin/" + id,
      state: { detail: row },
    });
  };

  const handleView = (row) => {
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/ProcessBulletin/ProcessBulletin.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };


  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-2">
           
          </div>
          <div className="col-md-10 ">
            <div className="row">
            <div className="form-group col-md-5">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                          
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                           
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                {" "}
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={loadStyleList}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={Reset}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <br />

        {dataGrid.length > 0 ? (
        <div>
        <Grid container spacing={1}>
        <Grid item xs={12}>
          <div>
            { selectedBuyer.label  ? (
              <span
                style={{
                  color: "white",
                  padding: "8px",
                  fontFamily: "Arial",
                  backgroundColor: "rgb(117 28 57)",
                  textAlign: "right",
                }}
              >
                <u>
                  {selectedBuyer.label}
                </u>
              </span>
            ) : (
              ""
            )}

            {/* {iserror && (
              <Alert severity="error">
                {errorMessages.map((msg, i) => {
                  return <div key={i}>{msg}</div>;
                })}
              </Alert>
            )} */}
          </div>
          
          <MaterialTable
            title="Style list"
            columns={columns2}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            data={dataGrid}
            localization={{
              toolbar: {
                exportCSVName: "Export Excel",
                exportPDFName: "Export PDF",
              },
            }}
            options={{
              exportButton: true,
              exportAllData: true,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "12px",
              },
              maxBodyHeight: 400,
              actionsColumnIndex: -1,
              addRowPosition: "first",
              overflowY: "scroll",
            }}
            // editable={{
            //   onRowUpdate:
            //     editdata.isApproved === 0
            //       ? (newData, oldData) =>
            //           new Promise((resolve) => {
            //             // debugger;
            //             handleRowUpdate(newData, oldData, resolve);
            //           })
            //       : null,

            //   onRowAdd:
            //     editdata.isApproved === 0
            //       ? (newData) =>
            //           new Promise((resolve) => {
            //             handleRowAdd(newData, resolve);
            //           })
            //       : null,
            //   onRowDelete:
            //     editdata.isApproved === 0
            //       ? (oldData) =>
            //           new Promise((resolve) => {
            //             handleRowDelete(oldData, resolve);
            //           })
            //       : null,
            // }}
          />
        </Grid>
        {/* <Grid item xs={3}></Grid> */}
      </Grid>

      <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                      onClick={postAllData}
                   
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
      ) : null}


      </div>
    </Fragment>
  );
}

export default MatchStyleList;
