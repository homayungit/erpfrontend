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

function RequirementSheetList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "37px",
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


  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
 
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`Grn/req_no_for_search/${
        encodeURIComponent(d)}/${
          encodeURIComponent(globalValue.userid)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`RequirementSheet/get_requirementsheet_style/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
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
   // handlePendingList();
    loadDataList();
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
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

    var param1 = selectedBuyer.value?selectedBuyer.value:'0';
    var param2 = selectedSeason.value?selectedSeason.value:'0';
    var param3 = selectedStyle.label?selectedStyle.label:'0';
    var param4 = globalValue.userid;
    var param5 = fromdate?fromdate:'0';
    var param6 = selectedReq.value?selectedReq.value:'0';

    await instance

      .post(
        "RequirementSheet/Str_RequirementSheet_Grid_new/?param1=" +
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
      name: "Req. No",
      selector: "bomno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Buyer",
      selector: "buyername",
      sortable: true,
      wrap: true,
      grow: 5,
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
    // {
    //   name: "Item Group",
    //   selector: "ordergroup",
    //   sortable: true,
    //   wrap: true,
    //   grow: 5,
    // },
    { name: "PO No.", selector: "pono", sortable: true, wrap: true, grow: 5 },
    // {
    //   name: "Order QTY",
    //   selector: "orderqty",
    //   width: "100px",
    //   sortable: true,
    //   grow: 3,
    // },
    // {
    //   name: "Required Qty",
    //   selector: "requiredqty",
    //   width: "100px",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },
    // { name: "Supplier", selector: "suppliername", width: "100px", sortable: true, wrap: true, grow: 3 },
    // { name: "Item Color", selector: "itemcolorname", width: "100px", sortable: true, wrap: true, grow: 3 },
    // { name: "Item Brand", selector: "itembrandname", width: "100px", sortable: true, wrap: true, grow: 3 },
    // { name: "Buyer Brand", selector: "buyerbrand", width: "100px", sortable: true, wrap: true, grow: 3 },
    // { name: "Create Date", selector: "created", width: "100px", sortable: true, wrap: true, grow: 3 },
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
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>

            <button
              className="btn btn-success m-0 rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button>
            {isdeletePermit === true && (
              <button
                className="btn btn-danger m-0 rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const AddNew = () => {
    history.push("/store/requirement-sheet/requirement-sheet-create");
  };

  // const columnsPendingList=[
  //   {
     
  //     name: (
  //       <div>
  //         Bom. No
  //         <input
  //           id="req"
  //           type="text"
  //           placeholder="Search..."
  //           value={title}
  //           onChange={(e) => onChange(e)}
  //           style={{ width: "80%", color:"Black" }}
  //         //  autoFocus={true}
  //         />
  //       </div>
  //    ),
    
   
  //     selector: "bom_ref",
  //     title: "Bom  No.",
  //    // sortable: true,
  //     wrap: true,
  //     grow: 2,
  //   },
  
 
  //   {
  //     name: (
  //       <div>
  //         Buyer
  //         <input
  //           id="reqBuyer"
  //           type="text"
  //           placeholder="Search..."
  //           value={searchBuyer}
  //           onChange={(e) => onChangeBuyer(e)}
  //           style={{ width: "80%", color:"Black" }}
  //           // autoFocus={true}
  //         />
  //       </div>
  //    ),
  //     selector: "buyer",
  //     title: "BuyerName",
  //     // sortable: true,
  //     wrap: true,
  //     grow: 2,
  //   },
  //   {
  //     name: (
  //       <div>
  //         Year
  //         <input
  //           id="reqYear"
  //           type="text"
  //           placeholder="Search..."
  //           value={titleYear}
  //           onChange={(e) => onChangeYear(e)}
  //           style={{ width: "80%", color:"Black" }}
  //          // autoFocus={true}
  //         />
  //       </div>
  //    ),

  //     selector: "year",
  //     title: "year",
  //     sortable: true,
  //     wrap: true,
  //   },
  //   {
  //     name: (
  //       <div>
  //         Season
  //         <input
  //           id="reqSeason"
  //           type="text"
  //           placeholder="Search..."
  //           value={titleSeason}
  //           onChange={(e) => onChangeSeason(e)}
  //           style={{ width: "80%", color:"Black" }}
  //          // autoFocus={true}
  //         />
  //       </div>
  //    ),
     
  //     selector: "season",
  //     title: "SeasonName",
  //     wrap: true,
  //   },
  //   {
  //     // name: "StyleName",
  //     name: (
  //       <div>
  //        Style Name
  //         <input
  //           id="rStyleeq"
  //           type="text"
  //           placeholder="Search..."
  //           value={titleStyle}
  //           onChange={(e) => onChangeStyleName(e)}
  //           style={{ width: "80%", color:"Black" }}
  //          // autoFocus={true}
  //         />
  //       </div>
  //    ),
  //     selector: "style",
  //     title: "style",
  //  //   sortable: true,
  //     wrap: true,
  //   },
  //   {
  //     name: "Buy Date",
  //     selector: "buydate",
  //     title: "Buy Date",
  //     wrap: true,
  //   },
  //   // {
  //   //   name: "R3 Code",
  //   //   selector: "r3code",
  //   //   title: " R3 Code",
  //   //   wrap: true,
  //   // },
  
  //   {
  //     name: "Action",
  //     width: "250px",
  //     grow: 5,
  //     left: true,
  //     selector: (row) => (
  //       <ul className="list-inline m-0">
  //         <li className="list-inline-item">
  //           <button
  //             className="btn btn-outline-success pr-2 pl-2 pt-1 pb-1"
  //              onClick={() => generatebom(row)}
  //             type="button"
  //             data-toggle="tooltip"
  //             data-placement="top"
  //             title="Report"
  //           >
  //            Generate
  //           </button>
  //           <button
  //             className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
  //              onClick={() => handleReceive(row)}
  //             type="button"
  //             data-toggle="tooltip"
  //             data-placement="top"
  //             title="Report"
  //           >
  //            View
  //           </button>

  //           <button
  //             className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
  //              onClick={() => handleDecline(row)}
  //             type="button"
  //             data-toggle="tooltip"
  //             data-placement="top"
  //             title="Report"
  //           >
  //            Decline
  //           </button>
  //         </li>
  //       </ul>
  //     ),
  //     grow: 3,
  //   },

  // ]

  
  // const handlePendingList = async()=>{
  //   await instance
  //   .post("BomProcess/get_booking_data_pending_list")
  //   .then((res) => {
  //     var result = JSON.parse(res.data.res);
  //     if(result.length>0){
  //       setPendingListData(result);
  //       setPendingListDataOld(result);
  //     }

  //   })
  //   .catch((err) => {
  //     console.log(err);
  //   });
  // }


  // const onChange = async (e) => {
  //   e.preventDefault();
  //   setTitle(e.target.value);
  //   console.log(e);
  //   if(e.target.value){
  //     var searchData = pendingListData.filter((item) => {
  //       if (
  //         item.bom_ref
  //           .toString()
  //           .toLowerCase()
  //           .includes(e.target.value.toLowerCase())
  //       ) {
  //         return item;
  //       }
  //     });
  //     if(searchData.length>0){
  //       setPendingListData(searchData);
  //     }else{
  //       var dt=[...pendingListDataOld]
  //       setPendingListData(dt);
  //       toast.error("No Item Found...!!!")
  //     }
  //     setTimeout(() => { document.getElementById('req').focus(); }, 0)
  //   }else{
  //     var dt=[...pendingListDataOld]
  //     setPendingListData(dt);
      
  //   }
  // };

  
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
      "/#/ho-data-connection/booking-data-received/" + row.bomid,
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
                   
                  // setTimeout(function () {
                  //   handlePendingList();
                    
                  // }, delayInMilliseconds);
        
                }
              })
              .catch((error) => console.log(error));
        
        
        
            }else{
              toast.error("All required fields does not have value....")
            }
        }
      })
  }
  
  
  const generatebom = (row)=>{
    var userid = globalValue.userid
   
       confirmAlert({
         customUI: ({ onClose }) => {
           return (
             <div className="alert alert-success">
               <h1>Are you sure?</h1>
               <p>You want to Receive this BOM?</p>
               <button className="btn btn-danger" onClick={onClose}>
                 No
               </button>{" "}
               <button
                 className="btn btn-success"
                 onClick={() => {
                  instance
                  .post(`BomProcess/get_bom_data_to_create_requirementsheet/${row.bomid}/${1}`)
                   .then((res) => {
                     var dt= res.data.res
                   //  if(dt[0].ID>0){
                     debugger
                     setPendingListData([]);
                     setPendingListDataOld([]);
                    // handlePendingList();
                    toast.success("Successfully Declined");
                   //  }
                   })
                     .catch((error) => console.log(error))
                     .finally();
                   onClose();
                 }}
               >
                 Yes, Receive it!
               </button>
             </div>
           );
         },
       });
    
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
                //  handlePendingList();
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
    // <>
      <div style={{margin:"-23px"}}>
      {/* <DataTable
              title="SCO BOM DATA"
               columns={columnsPendingList}
               data={pendingListData}
             
              fixedHeader
              fixedHeaderScrollHeight="200px"
              highlightOnHover
              customStyles={customStyles}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
            /> */}

        {/* <div className="col-md-2"> */}
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        {/* </div> */}
        <ToastLoad />
        <div className="card">
          {/* <div> */}
            <div
              className="card-body"
              // style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Date: </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        defaultValue={fromdate}
                        // value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                         
                          loadReqOptions(e.target.value);
                          loadReqOptions(e.target.value);
                          setSelectedReq({ label: "", value: 0 });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Req No:</label>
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
                            options={reqOption}
                            onChange={(e) => {
                              // handleChangeBuyer(e.value);
                              setSelectedReq({
                                label: e.label,
                                value: e.value,
                              });
                              
                              setSelectedBuyer({ label: "", value: 0 });
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                            }}
                            value={{
                              value: selectedReq.value,
                              label: selectedReq.label,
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
                              handleChangeBuyer(e.value);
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
                                handleChangeSeason(e.value);
                            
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
                  <div className="pull-right">
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        loadDataList(
                          selectedBuyer.value,
                          selectedSeason.value,
                          selectedStyle.label,
                          fromdate,
                          selectedReq.value
                        );

                       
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
          {/* </div> */}
        </div>
        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
              // title="Requirement Sheet List"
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
    // </>
  );
}
export default RequirementSheetList;
