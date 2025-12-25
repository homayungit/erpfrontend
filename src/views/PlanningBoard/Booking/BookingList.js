import React, { useState, useEffect, useContext } from "react";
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
import ReportBaseURL from "src/axios/ReportUrl";
// require("./Customstyles.css");

function EtdAtdList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [buydateOption, setBuydateOption] = useState();
  const [selectedBuydate, setSelectedBuydate] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);

  const [title, setTitle] = useState("");
  const [searchBuyer, setSearchBuyer] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleSeason, setTitleSeason] = useState("");
  const [pendingListData, setPendingListData] = useState();
  const [pendingListDataOld, setPendingListDataOld] = useState();
  const [titleYear, setTitleYear] = useState("");


  const loadReqOptions = () => {
    setSelectedReq({ label: "", value: 0 });
    instance
      .post(`BomProcess/get_bom_no`)
      .then((res) => setReqOption(res.data.res));
  };
  const loadYear = () => {
    setSelectedReq({ label: "", value: 0 });
    instance
      .post(`BomProcess/get_bom_year`)
      .then((res) => setYearOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("BomProcess/get_bom_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (buyer,val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`BomProcess/get_bom_season/${encodeURIComponent(buyer)}/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season, buydate) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`BomProcess/get_bom_style/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedYear.label)}/${
          encodeURIComponent(season)}/${
          encodeURIComponent(buydate)}`)
      .then((res) => setStyleOption(res.data.res));
  };


  const loadBuyDate = (style,color) => {
   
    instance
      .post(`BomProcess/get_bom_buydate/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedYear.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(style)}/${
          encodeURIComponent(color)}`)
      .then((res) => setBuydateOption(res.data.res));
  };

  const loadColor = (style) => {

    instance
      .post(`BomProcess/get_bom_color/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(selectedYear.value)}/${
          encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(style)}`)
      .then((res) => setColorOption(res.data.res));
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
                      loadDataList();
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
    handlePendingList();
    loadDataList();
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
    loadYear();
    getPolyDate();
  }, [page]);

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setFromDate(today);
    // setCurrentDate(today);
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
    const win = window.open(
      "/#/store/requirement-sheet/requirement-sheet-edit/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);



  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "StoreRoom/RequirementSheetView/RequirementSheetView.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&Id=" +
      id +
      "&FromDate=" +
      "0" +
      "&ToDate=" +
      "0" +
      "&BuyerId=" +
      row.buyerid +
      "&SeasonId=" +
      row.seasonid +
      "&StyleId=" +
      "0" +
      "&OrderGroup=" +
      "0" +
      "&PONo=" +
      "0";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };
  // byr, sgn, styl, date, reqId
  const loadDataList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // selectedReq.value

    var param1 = selectedBuydate.label?selectedBuydate.label:'0';
    var param2 = selectedBuyer.value?selectedBuyer.value:'0';
    var param3 = selectedYear.label?selectedYear.label:'0';
    var param4 = selectedSeason.value?selectedSeason.value:'0';
    var param5 = selectedStyle.value?selectedStyle.value:'0';
    var param6 =  selectedColor.label?selectedColor.label:'0'

    await instance

      .post(
        "RequirementSheet/get_grid_material_booking/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
        console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const resetForm = () => {
    window.location.reload();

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

  const countPerPage = 15;

  // const Search = (e) => {
  //     var param = $("#search").val() === undefined ? 0 : $("#search").val();
  //     e.preventDefault();
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };

  //     instance
  //         .post("RequirementSheet/Str_RequirementSheet_Grid_new/?param1=" + param, data)
  //         .then((res) => {
  //             setData(res.data.res);

  //         })
  //         .catch((err) => {
  //             setData({});
  //         });
  // };

  const columns = [
    { name: "SL", cell: (row, index) => index + 1 },
   
    {
      name: "Buyer",
      selector: "buyername",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Year",
      selector: "year",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Season",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Style",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "BuyDate",
      selector: "buydate",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Bom_Ref",
      selector: "bomno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
      grow: 7,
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
              className="btn btn-info rounded-0"
              onClick={() => handleReceive(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>

          </li>
        </ul>
      ),
      grow: 3,
    },
  ];



  
  const handlePendingList = async()=>{
    await instance
    .post("BomProcess/get_booking_data_pending_list")
    .then((res) => {
      var result = JSON.parse(res.data.res);
      if(result.length>0){
        setPendingListData(result);
        setPendingListDataOld(result);
      }

    })
    .catch((err) => {
      console.log(err);
    });
  }


  const onChange = async (e) => {
    e.preventDefault();
    setTitle(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if (
          item.bom_ref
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
      setTimeout(() => { document.getElementById('req').focus(); }, 0)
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
          item.style){
        if (
          item.style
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
      
      setTimeout(() => { document.getElementById('rStyleeq').focus(); }, 0)
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };


  const onChangeBuyer = async (e) => {
    e.preventDefault();
    setSearchBuyer(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if(item.buyer){
          if (
            item.buyer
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
      setTimeout(() => { document.getElementById('reqBuyer').focus(); }, 0)
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };

  
  const onChangeYear = async (e) => {
    e.preventDefault();
    setTitleYear(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if(item.year){
          if (
            item.year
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
      setTimeout(() => { document.getElementById('reqYear').focus(); }, 0)

    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };

  const onChangeSeason = async (e) => {
    e.preventDefault();
    setTitleSeason(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if(item.season){
          if (
            item.season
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
      setTimeout(() => { document.getElementById('reqSeason').focus(); }, 0)
      
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };
  
  const handleReceive = (row)=>{
    debugger;
    const win = window.open(
      "/#/planning/material-booking-details/" + row.id,
      "_blank"
    );
    // win.focus();
  }

  const generateRequirementsheet = (row)=>{
  

    instance
    .post(`BomProcess/get_bom_data_requirementsheet/${row.bomid}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if(result){
          // setData(result);
          // setDataRequirementSheed(result);
          if(result[0].fbuyerid &&   result[0].fseasonid && result[0].styleid)
            {
              var masterData = {};
              masterData.id = 0;
              masterData.bom_ref = result[0].bom_ref;
              masterData.bomid = result[0].bomid;
              masterData.buyerid = result[0].fbuyerid;
              masterData.brandid = result[0].fbrandid;
            
              masterData.seasonid = result[0].fseasonid;
              masterData.ordertype = result[0].ordertype;
              masterData.styleid = result[0].styleid;
              masterData.ordergroup = result[0].ordergroup;
              masterData.pono = result[0].pono;
              masterData.modelcolor = result[0].gmtcolor;
              masterData.styleno = result[0].style;
              masterData.itemgroupid = result[0].itemgroupid;
              masterData.bomData = result;
        
              const master = { ...masterData, ...globalValue };
        
        
            instance
              .post("BomProcess/Str_Ho_BOM_Row_Data_Receive_requirementsheet", JSON.stringify(master))
              .then((res) => {
                debugger
                if (res.data.res != "Success") {
                  toast.error("Requirementsheet Already Created on this Style");
                } else {
                   toast.success("Successfully Requirementsheet Created");
        
                   setPendingListData([]);
                    setPendingListDataOld([]);
                    
                  var delayInMilliseconds = 1000;
                   
                  setTimeout(function () {
                    handlePendingList();
                    
                  }, delayInMilliseconds);
        
                }
              })
              .catch((error) => console.log(error));
        
        
        
            }else{
              toast.error("All required fields does not have value....")
            }
        }
      })
  }
  

  const handleDecline = (row)=>{
 var userid = globalValue.userid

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
                .post("BomProcess/decline_booking/"+row.bomid+'/'+userid)
                .then((res) => {
                  var dt= res.data.res
                //  if(dt[0].ID>0){
                  debugger
                  setPendingListData([]);
                  setPendingListDataOld([]);
                 handlePendingList();
                 toast.success("Successfully Declined");
                //  }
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
                            options={buyerOption}
                            onChange={(e) => {
                              setSelectedSeason({label:"",value:0});
                              setSeasonOption([]);
                              setSelectedYear({label:"",value:0});
                              setSelectedStyle({label:"",value:0});
                              setStyleOption([]);
                              setSelectedColor({label:"",value:0});
                              setColorOption([]);
                              setSelectedBuydate({label:"",value:0});
                              setBuydateOption([]);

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
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Year:</label>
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
                            options={yearOption}
                            onChange={(e) => {
                              handleChangeBuyer(selectedBuyer.value,e.label);
                              setSelectedSeason({label:"",value:0});
                              setSeasonOption([]);
                            setSelectedStyle({label:"",value:0});
                              setStyleOption([]);
                              setSelectedColor({label:"",value:0});
                              setColorOption([]);
                              setSelectedBuydate({label:"",value:0});
                              setBuydateOption([]);
                              setSelectedYear({
                                label: e.label,
                                value: e.value,
                              });
                         
                            }}
                            value={{
                              value: selectedYear.value,
                              label: selectedYear.label,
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
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Season:</label>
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
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadBuyDate(e.value);
                                setSelectedStyle({label:"",value:0});
                                setStyleOption([]);
                                setSelectedColor({label:"",value:0});
                                setColorOption([]);
                                setSelectedBuydate({label:"",value:0});
                                setBuydateOption([]);

                                handleChangeSeason(e.value,'0');
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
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
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Buy Date:</label>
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
                            options={buydateOption}
                            onChange={(e) => {
                              handleChangeSeason(selectedSeason.value,e.label);
                              setSelectedBuydate({
                                label: e.label,
                                value: e.value,
                              });
                              
                           
                            }}
                            value={{
                              value: selectedBuydate.value,
                              label: selectedBuydate.label,
                            }}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}

                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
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
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadColor(e.value);
                                loadBuyDate(e.value,'0');
                                setSelectedColor({label:"",value:0});
                                setColorOption([]);
                                setSelectedBuydate({label:"",value:0});
                                setBuydateOption([]);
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

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Color/Model:</label>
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
                            options={colorOption}
                            onChange={(e) => {
                              loadBuyDate(selectedStyle.value,e.label);
                              setSelectedBuydate({label:"",value:0});
                                setBuydateOption([]);
                              setSelectedColor({
                                label: e.label,
                                value: e.value,
                              });
                              
                             
                            }}
                            value={{
                              value: selectedColor.value,
                              label: selectedColor.label,
                            }}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                  
                      />
                    </div>
                  </div>
                </div>

                

                <div className="form-group col-md-12">
                  <div className="pull-right">
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        loadDataList();

                       
                      }}
                      data-toggle="tooltip"
                      data-placement="Find"
                      title="Find"
                    >
                      <i className="fa fa-search"> </i>
                    </button>
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-danger ml-3"
                      onClick={resetForm}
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
          </div>
        </div>

        <br />
        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
              title="Booking List"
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
              //noHeader={true}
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
              Please select to your Buyer and Season !!
            </h1>
          )}
          <br />
        </div>
      </div>
    </>
  );
}
export default EtdAtdList;
