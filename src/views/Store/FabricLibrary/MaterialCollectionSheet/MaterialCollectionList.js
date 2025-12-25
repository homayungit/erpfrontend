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
import LibraryCre from "../Library/LibraryCreate";
import StCodeCreate from "../StCodeGenerate/Child";
import { Button, Modal } from "react-bootstrap";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
// require("./Customstyles.css");

function MaterialCategoryList() {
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
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [entryByOption, setEntryByOption] = useState([{ label: "SCO", value: 1 },{ label: "SOSL", value: 2 }]);
  const [selectedEntryBy, setSelectedEntryBy] = useState({ label: "", value: 0 });
  const [showModalCopyTo, setShowModalCopyTo] = useState(false);
  const [copyToDisable, setCopyToDisable] = useState(false);

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [seasonOptionCopy, setSeasonOptionCopy] = useState([]);
  const [selectedSeasonCopy, setSelectedSeasonCopy] = useState({ label: "", value: 0 });
  const [styleOptionCopy, setStyleOptionCopy] = useState([]);
  const [selectedStyleCopy, setSelectedStyleCopy] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
  const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({
    label: "",
    value: 0,
  });
  const [colorid, setColorId] = useState(0);
  const [title, setTitle] = useState("");
  const [searchBuyer, setSearchBuyer] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleSeason, setTitleSeason] = useState("");
  const [pendingListData, setPendingListData] = useState();
  const [pendingListDataOld, setPendingListDataOld] = useState();
  const [titleColor, setTitleColor] = useState("");
  const [titleR3Code, setTitleR3Code] = useState("");

  const [copyToBuyer, seCtopyToBuyer] = useState({ label: "", value: 0 });
  const [copyToBrand, seCtopyToBrand] = useState({ label: "", value: 0 });
  const [collectionMasterId, setCollectionMasterId] = useState(0);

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

  const loadSeason = (buyer, year) => {
    debugger;
    setSelectedSeasonCopy({ label: "", value: 0 });
    setSelectedStyleCopy([]);
    setStyleOptionCopy([]);

    var buyer = buyer;
    var year = year;
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOptionCopy(res.data.res));
  };

  const loadStyle = (buyer, brand, season, sampletype) => {
    debugger;

    setStyleOptionCopy([]);

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(sampletype)}`
      )
      .then((res) => {
        setStyleOptionCopy(res.data.res);
      });
  };

  const loadR3ColorCode = (buyer, season, style, search) => {
    debugger;
    instance
      .post(
        `materialcollection/get_gmtr3_colorcode/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => setR3ColorCodeOption(res.data.res));
  };

  const loadGmtColor = (search) => {
    debugger;
    instance
      .post(`materialcollection/get_gmtcolor/${encodeURIComponent(search)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadDetailsData = async (buyer, season, style, r3code, color) => {
   debugger
    if (buyer && r3code && season && style) {
    
      var colorid = 0;
      if (selectedColor.value > 0) {
        setColorId(selectedColor.value);
        colorid = selectedColor.value;
      } else {
        var masterData = {};
        masterData.id = 0;
        masterData.colorname = (color ? color : "").trim();
        masterData.remarks = "";
        masterData.active = 1;

        const master = { ...masterData, ...globalValue };

        debugger;
        await instance
          .post("materialcollection/CreateUpdateColor", JSON.stringify(master))
          .then((res) => {
            var res = parseInt(res.data.res);
            setColorId(res);
            colorid = res;
          
          });
      }

      if (colorid && collectionMasterId) {
      
        var masterData = {};
      masterData.id = collectionMasterId ? collectionMasterId : 0;
      masterData.buyerid = buyer;
      masterData.seasonid = season;
      masterData.brandid = copyToBrand.value;
      masterData.yearid = selectedYear.value;
      masterData.styleid = style;
      masterData.r3_model_color_code = (
        r3code ? r3code : ""
      ).trim();
      masterData.gmtcolorid = colorid;
      const master = { ...masterData, ...globalValue };


        instance
          .post(
            "materialcollection/Str_Lib_MaterialCollectionCopy",
          JSON.stringify(master)
          )
          .then((res) => {

            var result = res.data.res;
            if(result == 'Successfully Copied'){

              var delayInMilliseconds = 1000; //1 second
              loadDataList();
              setCopyToDisable(false);
              setTimeout(function () {
                setShowModalCopyTo(false)
                resetModal();
                toast.success('All the Item Successfully Copied')
              }, delayInMilliseconds);

             
             
              
            
            }else{
              toast.error('This Item Already Exists');
             
            }


          });
      }
    } else {
      toast.error("Please select all the required fields");
    }
  };



  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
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
     // detailsData : [],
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
                    "materialcollection/DeleteMaterialCollection",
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
    getPolyDate();
    loadYear();
  }, [page]);

  const resetForm = ()=>{
    window.location.reload();
 
  }

  const resetModal = ()=>{
    setCollectionMasterId(0);
    seCtopyToBuyer({label:'', value:0});
    seCtopyToBrand({label:'', value:0})
    setSelectedYear({ label: '', value: 0 });
    setSelectedSeasonCopy({ label: '', value: 0 });
    setSeasonOptionCopy([]);
    setSelectedStyleCopy({ label: '', value: 0 });
    setStyleOptionCopy([]); 
    setSelectedR3ColorCode({ label: '', value: 0 });
    setR3ColorCodeOption([]);
    setSelectedColor({ label: '', value: 0 });
   
  }

  const handleCloseCopyTo = () => {
  
    setShowModalCopyTo(false);
  };

  const loadYear = () => {
    var currentYear = 2024;
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      // var details = res.data.res;

      // var year = details.filter((x) => x.label == currentYear);
      // yearVal = year[0].value;
      // setSelectedYear({ label: currentYear, value: yearVal });
    });
  };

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
    debugger;
    const win = window.open(
      "/#/fabric-library/material-collection/edit/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const handleSTCode = (row)=>{
    debugger;
    const win = window.open(
      "/#/library/accessories/edit-link-stcode/" + row.id,
      "_blank"
    );
    // win.focus();
  }

  const handleSFCode = (row) => {
    var buyerid=row.buyerid;
    var seasonid=row.seasonid;
    var styleid=row.styleid;
    var r3_model_color_code=row.r3_model_color_code;
    var color=row.gmtcolorid;
   var x=encodeURIComponent(r3_model_color_code );

   var y=decodeURIComponent(x );
    const win = window.open(
      "/#/fabric/library/LibraryCreateFromDevelopment/" + buyerid +"/"+ seasonid+"/"+ styleid +"/"+encodeURIComponent(r3_model_color_code )+"/"+ encodeURIComponent(color),
      "_blank"
    );
    win.focus();
    
    console.log(row,"STROW")
  }
  
  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);


  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SampleRequisition/SampleRequisition.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + id;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const loadDataList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    var param1 = selectedBuyer.value?selectedBuyer.value:'0';
    var param2 = selectedSeason.value?selectedSeason.value:'0';
    var param3 = selectedStyle.value?selectedStyle.value:'0';
    var param4 = selectedEntryBy.label?selectedEntryBy.label:'0';
    await instance
    .post(
        "materialcollection/materialcollectiongrid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4,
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

  const handleCopy = (row) => {
    debugger
    setCollectionMasterId(row.id);
    loadSeason(row.buyerid, row.year);
    loadGmtColor('0');
    setShowModalCopyTo(true)
    seCtopyToBuyer({label:row.buyer, value:row.buyerid});
    seCtopyToBrand({label:row.brand, value:row.brandid})
    setSelectedYear({ label: row.year, value: row.yearid });
  };

  const columns = [
    { name: "SL", cell: (row, index) => index + 1 },

    {
      name: "Create Date",
      selector: "collectiondate",
      title: "Create Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },

    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 5 },
    { name: "Brand", selector: "brand", sortable: true, wrap: true, grow: 5 },
    { name: "Year", selector: "year", sortable: true, wrap: true, grow: 5 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 3 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 5 },

    {
      name: "R3/Model/Color Code",
      selector: "r3_model_color_code",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 5 },
    { name: "Entry By", selector: "entryby", sortable: true, wrap: true, grow: 2},
    {
      name: "Action",
      width: "250px",
      grow: 5,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
      

            <button
              className="btn btn-outline-warning pr-2 pl-2 pt-1 pb-1"
             onClick={() => handleCopy(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="ST Code"
            >
            Copy
            </button>

            <button
              className="btn btn-outline-success pr-2 pl-2 pt-1 pb-1"
             onClick={() => handleSTCode(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="ST Code"
            >
            ST
            </button>

            <button
              className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
             onClick={() => handleSFCode(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="ST Code"
            >
            SF
            </button>

            <button
              className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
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
                className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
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

  const handlePendingList = async()=>{
    await instance
    .post("BomProcess/get_ho_bomdata_pending_list")
    .then((res) => {
      setPendingListData(JSON.parse(res.data.res));
      console.log(JSON.parse(res.data.res));
      setPendingListDataOld(JSON.parse(res.data.res));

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
     
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };

  
  
  const onChangeColorName = async (e) => {
    e.preventDefault();
    setTitleColor(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if (
          item.color){
        if (
          item.color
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

  const onChangeR3Code = async (e) => {
    e.preventDefault();
    setTitleR3Code(e.target.value);
    console.log(e);
    if(e.target.value){
      var searchData = pendingListData.filter((item) => {
        if (
          item.r3code){
        if (
          item.r3code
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
     
    }else{
      var dt=[...pendingListDataOld]
      setPendingListData(dt);
      
    }
  };
  
  const handleReceive = (row)=>{
    var bomid = row.bomid;
    var Color = row.color?row.color:'0';
    var R3Code = row.r3code?row.r3code:'0'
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
                .post("BomProcess/decline_bom/"+row.bomid)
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
  //         />
  //       </div>
  //    ),
    
   
  //     selector: "bom_ref",
  //     title: "Bom  No.",
  //     wrap: true,
  //   },
  
 
  //   {
  //     name: (
  //       <div>
  //         Buyer
  //         <input
  //           id="buyer"
  //           type="text"
  //           placeholder="Search..."
  //           value={searchBuyer}
  //           onChange={(e) => onChangeBuyer(e)}
  //           style={{ width: "80%", color:"Black" }}
  //           autoFocus={true}
  //         />
  //       </div>
  //    ),
  //     selector: "buyer",
  //     title: "BuyerName",
  //     wrap: true,
  //   },
  //   {
  //     name: "Year",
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
  //           id="buyer"
  //           type="text"
  //           placeholder="Search..."
  //           value={titleSeason}
  //           onChange={(e) => onChangeSeason(e)}
  //           style={{ width: "80%", color:"Black" }}
  //         />
  //       </div>
  //    ),
     
  //     selector: "season",
  //     title: "SeasonName",
  //     wrap: true,
  //   },
  //   {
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
  //         />
  //       </div>
  //    ),
  //     selector: "style",
  //     title: "style",
  //     wrap: true,
  //   },
    
  //   {
  //     name: (
  //       <div>
  //        Color Name
  //         <input
  //           id="rStyleeq"
  //           type="text"
  //           placeholder="Search..."
  //           value={titleColor}
  //           onChange={(e) => onChangeColorName(e)}
  //           style={{ width: "80%", color:"Black" }}
  //         />
  //       </div>
  //    ),
  //     selector: "color",
  //     title: "style",

  //     wrap: true,
  //   },

  //   {
  //     name: (
  //       <div>
  //        R3 Code
  //         <input
  //           id="rStyleeq"
  //           type="text"
  //           placeholder="Search..."
  //           value={titleR3Code}
  //           onChange={(e) => onChangeR3Code(e)}
  //           style={{ width: "80%", color:"Black" }}
  //         />
  //       </div>
  //    ),
  //     selector: "r3code",
  //     title: "R3 Code",

  //     wrap: true,
  //   },

  //   {
  //     name: "Action",
  //     width: "250px",
  //     grow: 5,
  //     left: true,
  //     selector: (row) => (
  //       <ul className="list-inline m-0">
  //         <li className="list-inline-item">
  //           <button
  //             className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
  //             onClick={() => handleReceive(row)}
  //             type="button"
  //             data-toggle="tooltip"
  //             data-placement="top"
  //             title="Report"
  //           >
  //            Receive
  //           </button>

  //           <button
  //             className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
  //             onClick={() => handleDecline(row)}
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

  const AddNew = () => {
    history.push("/fabric-library/material-collection/create");
  };

  return (
    <>



      <div>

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
     
       


        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}>
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
               
                <div className="form-group col-md-3">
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
                <div className="form-group col-md-3">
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Entry By :</label>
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
                              options={entryByOption}
                              onChange={(e) => {
                                setSelectedEntryBy({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedEntryBy.value,
                                label: selectedEntryBy.label,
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
              <div className="pull-left">

                <button
                  className="btn btn-danger pull-right"
                   onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>

                <button
                  type="button"


                  onClick={() => {
                    loadDataList(selectedBuyer.value, selectedSeason.value, selectedStyle.value, selectedEntryBy.label)
                  }}

                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-search"> </i> Find{" "}
                </button>

               

              </div>
            </div>


              </div>
            </div>
          </div>
        </div>
        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
              title="Material Collection List"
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
              No data found for this Buyer and Season !!
            </h1>
          )}
          <br />
        </div>
      </div>

        {/* ------------Delivery Modal------------------------------------ */}
        <Modal
        size="xl"
        // dialogClassName="my-modal"
        show={showModalCopyTo}
        onHide={() => handleCloseCopyTo()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {/* <i
              className="fa fa-bars"
              aria-hidden="true"
              style={{ color: "green" }}
            ></i>{" "} */}
            &nbsp;&nbsp;&nbsp;&nbsp; <b>Copy To</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Grid container spacing={1}>
              {/* <div className="form-row"> */}
                <div className="row col-md-12">
                  <div className="form-group col-md-4">
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                         To Buyer:
                        </label>
                      </div>
                      <div className="col-md-7 pb-0">
                        <input
                        readOnly
                          type="text"
                          style={inputStyle}
                          name="copyToBuyer"
                          id="copyToBuyer"
                          defaultValue={copyToBuyer.label}
                          onChange={(e) => {
                            debugger;
                            seCtopyToBuyer(e.target.value);
                          }}
                        />
                      </div>

                      
                    </div>
                  </div>

                  <div className="form-group col-md-4">
                    <div className="row">
                      <div className="col-lg-5 text-right">
                        <label className="control-label required">
                        To Brand:
                        </label>
                      </div>
                      <div className="col-lg-7">
                      <input
                      readOnly
                          type="text"
                          style={inputStyle}
                          name="copyToBrand"
                          id="copyToBrand"
                          defaultValue={copyToBrand.label}
                          onChange={(e) => {
                            debugger;
                            seCtopyToBrand(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-4">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5  control-label">To Year:</label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            //reloadList();
                            setCopyToDisable(false);
                            loadSeason(copyToBuyer.value, e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle([]);
                            setR3ColorCodeOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });

                            setSelectedColor({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

                  <div className="form-group col-md-4">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5  control-label required">
                   To Season:
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOptionCopy}
                          onChange={(e) => {
                            setCopyToDisable(false);
                            setSelectedSeasonCopy({
                              label: e.label,
                              value: e.value,
                            });
                            loadStyle(
                              copyToBuyer.value,
                              copyToBrand.value ? copyToBrand.value : "0",
                              e.value,
                              '0'
                            );
                            setSelectedStyleCopy([]);
                            setR3ColorCodeOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });

                            setSelectedColor({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedSeasonCopy.value,
                            label: selectedSeasonCopy.label,
                          }}
                        
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-4">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5  control-label required">
                   To Style:
                  </label>
                  <div className="col-md-7 ">
                  <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOptionCopy}
                          onChange={(e) => {
                            setCopyToDisable(false);
                            loadR3ColorCode(
                              copyToBuyer.value,
                              selectedSeasonCopy.value,
                              e.value,
                              "0"
                            );
                            setR3ColorCodeOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });

                            setSelectedColor({ label: "", value: 0 });
                            setSelectedStyleCopy({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedStyleCopy.value,
                            label: selectedStyleCopy.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-4">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5  control-label required">
                   To R3/Model/Color Code:
                  </label>
                  <div className="col-md-7 ">
                  <Autocomplete
                    id={"combo-box-demo"}
                    freeSolo
                    autoComplete
                    includeInputInList
                    value={{
                      value: selectedR3ColorCode.value
                        ? selectedR3ColorCode.value
                        : "",
                      label: selectedR3ColorCode.label
                        ? selectedR3ColorCode.label
                        : "",
                    }}
                    options={r3ColorCodeOption ? r3ColorCodeOption : []}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, val) => {
                      if (val) {
                        setCopyToDisable(false);
                        setSelectedR3ColorCode({
                          label:
                            val.value === 0 ? e.target.innerText : val.label,
                          value: val.value ? val.value : 0,
                        });
                      }
                    }}
                    onInputChange={(e, value) => {
                      if (value) {
                        setCopyToDisable(false);
                        loadR3ColorCode(
                          selectedBuyer.value,
                          selectedSeason.value,
                          selectedStyle.value,
                          value
                        );
                      
                        setSelectedColor({ label: "", value: 0 });
                        setSelectedR3ColorCode({
                          label: value,
                          value: 0,
                        });
                      } else {
                        loadR3ColorCode(
                          selectedBuyer.value,
                          selectedSeason.value,
                          selectedStyle.value,
                          "0"
                        );
                      
                        setSelectedR3ColorCode({ label: "", value: 0 });
                        setSelectedColor({ label: "", value: 0 });
                      }
                    }}
                    style={{
                      background: "white",
                      color: "black",
                      borderRadius: "4px",
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        inputProps={{
                          ...params.inputProps,
                          style: { fontSize: 14 },
                        }}
                        variant="standard"
                      />
                    )}
                  />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-4">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5  control-label required">
                   To  Gmt Color:
                  </label>
                  <div className="col-md-7 ">
                  <Autocomplete
                    id={"combo-box-demo"}
                    freeSolo
                    autoComplete
                    includeInputInList
                    value={{
                      value: selectedColor.value ? selectedColor.value : "",
                      label: selectedColor.label ? selectedColor.label : "",
                    }}
                    options={colorOption ? colorOption : []}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, val) => {
                      if (val) {
                        setCopyToDisable(false);
                        setSelectedColor({
                          label:
                            val.value === 0 ? e.target.innerText : val.label,
                          value: val.value ? val.value : 0,
                        });
                      }
                    }}
                    onInputChange={(e, value) => {
                      if (value) {
                        setCopyToDisable(false);
                        loadGmtColor(value);
                        setSelectedColor({
                          label: value,
                          value: 0,
                        });
                      } else {
                        loadGmtColor("0");
                        setSelectedColor({ label: "", value: 0 });
                      }
                    }}
                    style={{
                      background: "white",
                      color: "black",
                      borderRadius: "4px",
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        inputProps={{
                          ...params.inputProps,
                          style: { fontSize: 14 },
                        }}
                        variant="standard"
                      />
                    )}
                  />
                  </div>
                </div>
              </div>
            </div>
               
                </div>
               
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button Button variant="danger" onClick={() => handleCloseCopyTo()}>
            Close
          </Button>
          <Button disabled = {copyToDisable} Button variant="success" onClick={() => {
             setCopyToDisable(()=>true);
            loadDetailsData(
                      copyToBuyer.value,
                      selectedSeasonCopy.value,
                      selectedStyleCopy.value ? selectedStyleCopy.value : "0",
                      selectedR3ColorCode.label,
                      selectedColor.label ? selectedColor.label : "0"
                    )}}>
            Copy Data
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Delivery Modal------------------------------------ */}
    </>
  );
}
export default MaterialCategoryList;
