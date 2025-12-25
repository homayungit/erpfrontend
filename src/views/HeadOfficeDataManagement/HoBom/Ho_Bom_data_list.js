import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import SizeList from "src/views/Setup/Size/SizeList";
import ftpImageBaseURL from "src/axios/FtpServerImageURL";
import ImageBaseURL from "src/axios/ImageUrl";
import MyDialog from "../../IE/StyleManagement/MyDialog";
import { confirmAlert } from "react-confirm-alert";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function Ho_Bom_data_list() {
  const linkRef = useRef();
  const { Id } = useParams();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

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

  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const backToList = () => {
    // history.goBack();
    window.close();
    reset();
  };


  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);


  // first part
  const [companyOptionFirst, setCompanyOptionFirst] = useState([]);
  const [selectedCompanyFirst, setSelectedCompanyFirst] = useState({
    label: "",
    value: "",
  });
  const [buyerOptionFirst, setBuyerOptionFirst] = useState();
  const [selectedBuyerFirst, setSelectedBuyerFirst] = useState({
    label: "",
    value: 0,
  });
  const [yearOptionFirst, setYearOptionFirst] = useState([]);
  const [selectedYearFirst, setSelectedYearFirst] = useState({
    label: "",
    value: 0,
  });
  const [seasonOptionFirst, setSeasonOptionFirst] = useState([]);
  const [selectedSeasonFirst, setSelectedSeasonFirst] = useState({
    label: "",
    value: 0,
  });
  const [styleOptionFirst, setStyleOptionFirst] = useState([]);
  const [selectedStyleFirst, setSelectedStyleFirst] = useState({
    label: "",
    value: 0,
  });
  const [requisitionOption, setRequisitionOption] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });



  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);

  const [title, setTitle] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleArticle, setTitleArticle] = useState("");
  const [pendingListData, setPendingListData] = useState();
  const [pendingListDataOld, setPendingListDataOld] = useState();

  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);


  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    handlePendingList("0", "0", "0", "0", "0");
    loadBuyerOptionsFirst();
    handleChangeStyle("0", "0", "0", "0", "0");
    loadSampleType();
    loadYear();

  }, []);

  const handleChangeStyle = (company, buyer, year, season, style) => {
    instance
      .post(
        `hoRequisition/get_all_requisition/${company}/${buyer}/${year}/${season}/${style}`
      )
      .then((res) => setRequisitionOption(res.data.res));
  };



  const onChange = async (e) => {
    e.preventDefault();
    setTitle(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if (
          item.RequisitionNo
            .toString()
            .toLowerCase()
            .includes(e.target.value.toLowerCase())
        ) {
          return item;
        }
      });
      if(searchData.length>0){
        setPendingListData(searchData);
      }else{
        var dt=[...pendingListDataOld]
        setPendingListData(dt);
        toast.error("No Item Found...!!!")
      }
     
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };


  const onChangeStyleName = async (e) => {
    e.preventDefault();
    setTitleStyle(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if (
          item.StyleName){
        if (
          item.StyleName
            .toString()
            .toLowerCase()
            .includes(e.target.value.toLowerCase())
        ) {
          return item;
        }
      }
      });
      if(searchData.length>0){
        setPendingListData(searchData);
      }else{
        var dt=[...pendingListDataOld]
        setPendingListData(dt);
        toast.error("No Item Found...!!!")
      }
     
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };


  
  const onChangeArticle = async (e) => {
    e.preventDefault();
    setTitleArticle(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if(item.Article){
          if (
            item.Article
              .toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      
      });
      if(searchData.length>0){
        setPendingListData(searchData);
      }else{
        var dt=[...pendingListDataOld]
        setPendingListData(dt);
        toast.error("No Item Found...!!!")
      }
     
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };

  const handleReceive = (row)=>{
    var bomid = row.bomid;
    var Color = row.gmtcolor?row.gmtcolor:'0';
    var R3Code = row.r3colorcode?row.r3colorcode:'0'
    debugger;
    const win = window.open(
      "/#/ho-data-connection/bom-data-received/" + bomid+'/'+R3Code+'/'+Color,
      "_blank"
    );
    // win.focus();
  }

  
  const handleDecline = (row)=>{


    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Decline this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
               instance
                .post("sample/get_ho_requisition_deline/"+row.ID)
                .then((res) => {
                  var dt=JSON.parse(res.data.res)
                 if(dt[0].ID>0){
                  debugger
                handlePendingList();
                 toast.success("Successfully Declined");
                 }
                })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Decline it!
            </button>
          </div>
        );
      },
    });
 
  }

  const handlePendingList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };


    var param1 = selectedBuyerFirst.value?selectedBuyerFirst.value:'0';
    var param2 = selectedYearFirst.label?selectedYearFirst.label:'0';
    var param3 = selectedSeasonFirst.value?selectedSeasonFirst.value:'0';
    var param4 = selectedStyleFirst.value?selectedStyleFirst.value:'0';
    var param5 = selectedRequisition.value?selectedRequisition.value:'0';

    await instance

      .post(
        "BomProcess/GET_GRID_Ho_Bom/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
        data
      )
      .then((res) => {
        var result = res.data.res;
        if(result){
          setData(res.data.res);
          console.log("respondes" + res.data.res);
        }else{
          toast.error("No Data Found")
        }
        
      
      })
      .catch((err) => {
        setData({});
      });
  };


  const columns=[
    {
      name: "Bom. No",
      selector: "bom_ref",
      title: "BOM No.",
      sortable: true,
      wrap: true,
    
    },
 
    {
      name: "Buyer",
      selector: "buyer",
      title: "buyer",
      sortable: true,
      wrap: true,
    },
    {
      name: "Year",
      selector: "year",
      title: "Year",
      sortable: true,
      wrap: true,
    },
    {
      name: "SeasonName",
      selector: "season",
      title: "SeasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style",
      selector: "style",
      title: "Style",
      sortable: true,
      wrap: true,
    },
 
    {
      name: "R3 Code",
      selector: "r3colorcode",
      title: "R3 Code",
      sortable: true,
      wrap: true,
    },
    {
      name: "Color",
      selector: "gmtcolor",
      title: "Color",
      sortable: true,
      wrap: true,
    },
    {
      name: "Action",
      width: "250px",
      grow: 5,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleReceive(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
             Receive
            </button>

            <button
              className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleDecline(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
             Decline
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },

  ]


  const loadSampleType = () => {
    instance
      .post("sample/get_sampletype")
      .then((res) => setSampleOption(res.data.res));
    setSelectedSample({ label: "", value: 0 });
    // setData([]);
  };

  const loadYear = () => {
    var currentYear = new Date().getFullYear();
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      var details = res.data.res;

      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      setSelectedYear({ label: currentYear, value: yearVal });
      setSelectedYearFirst({ label: currentYear, value: yearVal });
    });

    // setData([]);
  };



  const loadBrand = (buyerId) => {
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${buyerId}`)
      .then((res) => setBrandOption(res.data.res));
  };






  const loadBuyerOptionsFirst = () => {
    instance
      .post(`BomProcess/get_buyer`)
      .then((res) => setBuyerOptionFirst(res.data.res));
  };

  const handleChangeSeasonFirst = ( buyer, year, season) => {
    debugger
    instance
      .post(
        `BomProcess/get_style/${buyer}/${year}/${season}`
      )
      .then((res) => setStyleOptionFirst(res.data.res));
  };

  const handleChangeStyleFirst = ( buyer, year, season, style) => {
    instance
      .post(
        `BomProcess/get_BomNo/${buyer}/${year}/${season}/${style}`
      )
      .then((res) => setRequisitionOption(res.data.res));
  };

  const handleChangeBuyerFirst = ( BuyerID, year) => {
    debugger;
    if ( BuyerID && year) {
      instance
        .post(`BomProcess/get_season/${BuyerID}/${year}`)
        .then((res) => setSeasonOptionFirst(res.data.res));
    } else {
      toast.error("Please Select All the Required Fields");
    }
  };
  // First


  const resetForm = () => {
    handlePendingList("0", "0", "0", "0", "0");
    handleChangeStyle("0", "0", "0", "0", "0");
    setData([]);
    setSelectedRequisition({ label: "", value: 0 });
    setSelectedCompanyFirst({ label: "", value: 0 });
    setSelectedBuyerFirst({ label: "", value: 0 });
  
    setSelectedSeasonFirst({ label: "", value: 0 });
    setSeasonOptionFirst([]);
    setSelectedStyleFirst({ label: "", value: 0 });
    setStyleOptionFirst([]);


    setData([]);
  };


  return (
    <>
      <ToastLoad />
 


      <div className="card">
       
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                          options={buyerOptionFirst}
                          onChange={(e) => {
                            setSelectedBuyerFirst({
                              label: e.label,
                              value: e.value,
                            });

                            handleChangeBuyerFirst(
                              e.value,
                              selectedYearFirst.label
                            );
                            // handleChangeStyleFirst(
                            //   selectedCompanyFirst.value,
                            //   e.value,
                            //   "0",
                            //   "0",
                            //   "0"
                            // );
                            setSeasonOptionFirst([]);
                            setSelectedSeasonFirst({ label: "", value: "" });

                            setStyleOptionFirst([]);
                            setSelectedStyleFirst({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedBuyerFirst.value,
                            label: selectedBuyerFirst.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Year:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="year"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={yearOption}
                            onChange={(e) => {
                              setSelectedYearFirst({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeBuyerFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                e.label
                              );
                              handleChangeStyleFirst(
                                selectedCompanyFirst.value,
                                selectedBuyerFirst.value,
                                e.label,
                                "0",
                                "0"
                              );
                              setSeasonOptionFirst([]);
                              setSelectedSeasonFirst({ label: "", value: "" });

                              setStyleOptionFirst([]);
                              setSelectedStyleFirst({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedYearFirst.value,
                              label: selectedYearFirst.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>


              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="season"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOptionFirst}
                            onChange={(e) => {
                              setSelectedSeasonFirst({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOptionFirst([]);
                              setSelectedStyleFirst({ label: "", value: "" });

                              handleChangeSeasonFirst(
                                selectedBuyerFirst.value,
                                selectedYearFirst.label,
                                e.value
                              );
                              // handleChangeStyleFirst(
                              //   selectedCompanyFirst.value,
                              //   selectedBuyerFirst.value,
                              //   selectedYearFirst.label,
                              //   e.value,
                              //   "0"
                              // );

                              setStyleOptionFirst([]);
                              setSelectedStyleFirst({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedSeasonFirst.value,
                              label: selectedSeasonFirst.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Style/Article
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="style"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOptionFirst}
                            onChange={(e) => {
                              setRequisitionOption([]);
                              setSelectedRequisition({ label: "", value: 0 });

                              handleChangeStyleFirst(
                               
                                selectedBuyerFirst.value,
                                selectedYearFirst.label,
                                selectedSeasonFirst.value,
                                e.value
                              );
                           

                              // handleClearRows();
                              setSelectedStyleFirst({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedStyleFirst.value,
                              label: selectedStyleFirst.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Bom No :
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="style"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={requisitionOption}
                            onChange={(e) => {
                              setData([]);

                              setSelectedRequisition({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedRequisition.value,
                              label: selectedRequisition.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className=" pull-left">
                  <button
                    id="btnAddNew"
                    className="btn btn-primary"
                    type="button"
                    onClick={() => {
                      handlePendingList();
                    }}
                  >
                    <i className="fa fa-search"></i> Find
                  </button>
                  <button
                    id="btnreset"
                    className="btn btn-danger"
                    type="button"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"></i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
      
       

      </div>


      {data.items ? (
          <DataTable
            title="Bom List"
            columns={columns}
            data={data.items}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={data.totalCount}
            paginationPerPage={countPerPage}
            // touchScrollEnabled={true}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
          />
        ) : (
          <LoaderBar />
        )}
      
      {/* <div className="tab-content">
          {data.length > 0 ? (
            <DataTable
              title="Sample Requisition List"
              columns={columns}
              data={data.items}
             
              fixedHeader
              fixedHeaderScrollHeight="600px"
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          ) : (
            <h1
              className="control-label text-center bg bg-info"
              style={{
                fontSize: "30px",
                padding: "15px",
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              
            </h1>
          )}
          <br />
        </div> */}


    </>
  );
}
export default Ho_Bom_data_list;
