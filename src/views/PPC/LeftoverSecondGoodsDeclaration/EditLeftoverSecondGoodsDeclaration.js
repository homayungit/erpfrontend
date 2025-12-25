import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import * as Yup from "yup";
import MaterialTable from "material-table";
import $, { error } from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
require("../../../views/Store/GrnIssue/issue.css");

// require("./Customstyles.css");

function EditLeftoverGiftDeclaration() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })

  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [leftoverData, setLeftoverData] = useState({});

  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [totalTakenQty, setTotalTakenQty] = useState(0);

  const [selectedNameOfTo, setSelectedNameOfTo] = useState("");
  const [selectedRefMobile, setSelectedRefMobile] = useState(null);

  const [selectedAddress, setSelectedAddress] = useState("");
  const [selectedAttention, setSelectedAttention] = useState("");
  const [renderGiftSample, setRenderGiftSample] = useState(false);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const [date, setDate] = useState(null);
  const [gatePass, setGatePass] = useState(null);

  const [takenTypeOption, setTakenTypeOption] = useState([
    {
      label: "Second Goods",
      value: "Second Goods",
    },
    {
      label: "Leftover",
      value: "Leftover",
    },

    {
      label: "Sample",
      value: "Sample",
    },
  ]);
  const [selectedTakenType, setSelectedTakenType] = useState({
    label: "",
    value: "",
  });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [poData, setPoData] = useState([]);

  const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  const [leftoverPcs, setLeftoverPcs] = useState(0);
  const [balanceAvailable, setBalanceAvailable] = useState(0);
  const [totalBalanceAvailable, setTotalBalanceAvailable] = useState(0);
  const [totalTakenPcs, setTotalTakenPcs] = useState(0);
  const [takenPcs, setTakenPcs] = useState(0);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  //   const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  //   const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  //   const [leftoverPcs, setLeftoverPcs] = useState(0);
  //   const [balanceAvailable, setBalanceAvailable] = useState(0);
  //   const [takenPcs, setTakenPcs] = useState(0);

  //   const [colorOption, setColorOption] = useState([]);
  //   const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [isReturn, setIsReturn] = useState(0);
  const [isShow, setIsShow] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    loadUserOptions();
    // loadBuyerOptions();
    loadCompany();
    masterById(Id);
  }, []);
  const handelChangeIsReturnCheckBox = (e) => {
    if (e.target.checked == true) {
      setIsReturn(1);
    } else {
      setIsReturn(0);
    }
  };
  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    debugger;
    return instance.post(`Common/GetDropDownUser/${
      encodeURIComponent(id)}`).then((res) => {
      var arr = [];
      var result = res.data.res;
      result.forEach((element) => {
        element.value = element.id;
        element.label = element.username;
        arr.push(element);
      });
      setUserList(arr);
    });
  };

  const masterById = (Id) => {
    return instance
      .post(`stock_balance_declaration/get_leftover_second_goods_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        debugger;

        setSelectedCompany({
          label: result[0].companyname,
          value: result[0].companyid,
        });
        setIsReturn(result[0].isreturn);
        loadBuyerOptions(result[0].companyid);
        setSelectedBuyer({
          label: result[0].buyername,
          value: result[0].buyerid,
        });
        setGatePass(result[0].GatePassNo);
        handleChangeBuyer(result[0].companyid, result[0].buyerid);
        setSelectedSeason({
          label: result[0].seasonname,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].stylename,
          value: result[0].styleid,
        });

        setSelectedUser({
          label: result[0].RefferenceByName,
          value: result[0].RefferenceById,
        });

        loadStyleOptions(
          result[0].companyid,
          result[0].buyerid,
          result[0].seasonid,
          0
        );
        loadColorOptions(
          result[0].companyid,
          result[0].buyerid,
          result[0].seasonid,
          result[0].styleid,
          0
        );
        setSelectedNameOfTo(result[0].nameofto);
        setSelectedRefMobile(result[0].refmobile);
        setSelectedAddress(result[0].address);
        setSelectedAttention(result[0].attention);

        // if (result[0].Color == "All Color") {
        //   setSelectedColor({
        //     label: result[0].Color,
        //     value: "0",
        //   });
        // } else {
        //   setSelectedColor({
        //     label: result[0].Color,
        //     value: result[0].Color,
        //   });
        // }

        // if (result[0].Size == "All Size") {
        //   setSelectedSize({
        //     label: result[0].Size,
        //     value: "0",
        //   });
        // } else {
        //   setSelectedSize({
        //     label: result[0].Size,
        //     value: result[0].Size,
        //   });
        // }
        setSelectedTakenType({
          label: result[0].takentype,
          value: result[0].takentype,
        });
        if (result[0].takentype == "Gift" || result[0].takentype == "Sample") {
          setRenderGiftSample(true);
        } else {
          setRenderGiftSample(false);
        }
        setStockAvailableBalance(parseInt(result[0].StockAvailablePcs));
        setSampleGiftPcs(parseInt(result[0].GiftSample));
        setLeftoverPcs(parseInt(result[0].LeftoverPcs));
        setBalanceAvailable(parseInt(result[0].AvailableBalance));
        setDate(result[0].DeclarationDate);
        setTotalBalanceAvailable(result[0].TotalAvailableBalance);
        setTotalTakenPcs(result[0].TotalTakenPcs);
        debugger;
        setData1(result[0].details);
        var a = 0;
        result[0].details.map((dt) => {
          a = a + dt.takenqty;
        });
        setTotalTakenQty(a);
      });
  };

  // const getDateTime = () => {
  //   var vDate;
  //   var now = new Date();
  //   now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  //   vDate = now.toISOString().slice(0, 16);
  //   setDate(vDate);
  //   console.log(date);
  // };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const inputStyle = {
    width: "100%",
    height: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    ":focus": {
      border: "1px solid rgb(179, 219, 255)",
    },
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
                  .post("/CreateUpdateMaster", JSON.stringify(finaldata))
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      //   getGridList();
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
  const loadData = () => {
    setData([]);
    // setData1([]);
    debugger;
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);

    // setSelectedTakenType({ lable: "", value: "" });
    // setTableShow(false);

    const datee = date ? date : "";
    const companyid = selectedCompany.value ? selectedCompany.value : 0;
    const buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    const seasonid = selectedSeason.value ? selectedSeason.value : 0;
    const styleid = selectedStyle.value ? selectedStyle.value : 0;
    const color = selectedColor.value ? selectedColor.value : 0;
    const size = selectedSize.value ? selectedSize.value : 0;
    debugger;
    if (buyerid && seasonid && styleid && color && size) {
      instance
        .post(
          `stock_balance_declaration/get_leftover_second_goods_summary/${
            encodeURIComponent(companyid)}/${
              encodeURIComponent(buyerid)}/${
                encodeURIComponent(seasonid)}/${
                  encodeURIComponent(styleid)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(size)}/${
                        encodeURIComponent(datee)}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);

          debugger;
          if (result) {
            setData(result);
            // setTableShow(true);
            setLeftoverData(result);
            setStockAvailableBalance(parseInt(result[0].StockAvailablePcs));
            setSampleGiftPcs(parseInt(result[0].GiftSample));
            setLeftoverPcs(parseInt(result[0].LeftoverPcs));
            setBalanceAvailable(parseInt(result[0].AvailableBalance));
            setTakenPcs(0);
          } else {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  //   const loadRequisitionNo = () => {
  //     return instance
  //       .post("Common/get_requisition_no")
  //       .then((res) => setReqOption(res.data.res));
  //   };

  const handleRowUpdate = (newData, oldData, resolve) => {
    debugger;
    let errorArray = [];
    const masterData = {};

    masterData.id = oldData.id;
    masterData.buyerid = parseInt(oldData.buyerId);
    masterData.seasonid = parseInt(oldData.seasonId);
    masterData.styleid = parseInt(oldData.styleId);

    masterData.takenqty = parseInt(newData.takenPcs);
    masterData.takentype = newData.takenType;

    masterData.active = 1;
    masterData.ssogno = "";
    const master = { ...masterData, ...globalValue };

    debugger;
    var Udata = { ...newData, ...globalValue };
    //console.log(Udata);
    debugger;
    instance
      .post(
        "stock_balance_declaration/PPC_Leftover_And_Sample_Gift_Insert",
        JSON.stringify(master)
      )
      .then((res) => {
        debugger;
        //console.log(res.data.res[0].errorlist);
        toast.success(res.data.res[0].errorlist);
        const dataUpdate = [...data];
        const index = oldData.tableData.id;
        dataUpdate[index] = Udata;
        setData([...dataUpdate]);
        resolve();
      })
      .catch((error) => {
        toast.error(error);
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

  var columns = [
    {
      title: "id",
      field: "id",
      hidden: true,
    },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "Stock Available Pcs",
      field: "StockAvailablePcs",
    },

    {
      title: "Second Goods/Sample",
      field: "GiftSample",
    },
    {
      title: "Leftover Pcs",
      field: "LeftoverPcs",
    },
    {
      title: "Available Balance",
      field: "AvailableBalance",
    },
    {
      title: "Taken Qty",
      field: "takenqty",
      render: (props, olddata) => {
        return (
          <input
            // disabled={inputDisabled}
            type="number"
            style={inputStyle1}
            value={props.takenqty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              data.forEach((element) => {
                debugger;

                if (element.tableData.id === props.tableData.id) {
                  if (parseInt(e.target.value) > props.CheckAvailableBalance) {
                    toast.warning("Can't take more than available");
                    props.takenqty = props.CheckAvailableBalance;
                    props.AvailableBalance = props.CheckAvailableBalance;
                  } else {
                    if (e.target.value == "") {
                      props.AvailableBalance = props.CheckAvailableBalance;
                      props.takenqty = "";
                    } else {
                      props.takenqty = parseInt(e.target.value);
                      props.AvailableBalance =
                        props.CheckAvailableBalance - parseInt(e.target.value);
                    }
                  }
                }
              });

              setData((data) => [...data]);

              //Calculation total carton
              let vTotalQty = 0;
              data.forEach((e) => {
                if (e.tableData.checked == true) {
                  vTotalQty =
                    parseInt(vTotalQty) + parseInt(e.takenqty ? e.takenqty : 0);
                }
              });
              setTotalTakenQty(vTotalQty);
              // var total = 0;
              // data.forEach((e) => {
              //   var vQty = e.qty ? e.qty : 0;
              //   total = parseInt(total) + parseInt(vQty);
              // });
              // setTotalQuantity(parseInt(total));
            }}
          />
        );
      },
    },
  ];

  const loadCompany = () => {
    instance
      .post(`stock_balance_declaration/Get_ClosingAndStockBalanceCompany`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = (companyid) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceBuyer/${
          encodeURIComponent(companyid)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (cmpny, value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceSeason/${
          encodeURIComponent(cmpny)}/${
            encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (cmpny, byr, sgn, styl) => {
    debugger;
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceStyle/${
          encodeURIComponent(cmpny)}/${
            encodeURIComponent(byr)}/${
              encodeURIComponent(sgn)}/${
                encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadColorOptions = (cmpny, byr, sgn, styl, color) => {
    debugger;
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceColor/${
          encodeURIComponent(cmpny)}/${
            encodeURIComponent(byr)}/${
              encodeURIComponent(sgn)}/${
                encodeURIComponent(styl)}/${
                  encodeURIComponent(color)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: "0", label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (cmpny, byr, sgn, styl, color, size) => {
    // var byr = selectedBuyer.value;
    // var sgn = selectedSeason.value;
    // var styl = selectedStyle.value;
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceSize/${
          encodeURIComponent(cmpny)}/${
            encodeURIComponent(byr)}/${
              encodeURIComponent(sgn)}/${
                encodeURIComponent(styl)}/${
                  encodeURIComponent(color)}/${
                    encodeURIComponent(size)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };

  const loadPoOptions = (sgn, styl, po) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalancePo/${
          encodeURIComponent(selectedCompany.value)}/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(sgn)}/${
                encodeURIComponent(styl)}/${
                  encodeURIComponent(po)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);
    setTotalTakenQty(0);
    setUserList([]);
    setSelectedUser({ label: "", value: "" });
    loadUserOptions();
    setSelectedTakenType({ lable: "", value: "" });
    setSelectedNameOfTo("");
    setSelectedAddress("");
    setSelectedAttention("");

    // loadBuyerOptions();
    loadCompany();
    // getGridList(0, 0, 0, 0, 0);
    setData([]);
  };

  const postAllData = (row) => {
    setIsDisabled(true);
    var detailErrorList = [];
    var DetailArray = [];

    debugger;
    if (data1.length > 0) {
      data1.forEach((data) => {
        if (data.takenqty > 0) {
          var check = 0;
        } else {
          detailErrorList.push(`Error`);
        }
      });

      if (detailErrorList.length == 0) {
        data1?.forEach((data) => {
          DetailArray.push({
            id: data.Id ? data.Id : 0,
            masterId: data.MasterId ? data.MasterId : 0,
            color: data.Color,
            size: data.Size,
            takenqty: parseInt(data.takenqty),
            active: 1,
            ssogno: "",
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        });
      } else {
        toast.error(`Please Enter All Details Required Fields!!!`);
      }
    } else {
      setTimeout(function () {
        toast.error(`Details data not found!!!`);
      }, 800);
    }

    debugger;
    const masterData = {};

    masterData.id = Id;
    masterData.refferenceBy = selectedUser.value;
    masterData.companyid = selectedCompany.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value ? selectedStyle.value : 0;

    // masterData.takenqty = takenPcs;
    // masterData.isreturn = "hj0";
    masterData.isreturn = isReturn ? isReturn : 0;
    masterData.gatepass = gatePass ? gatePass : "";
    masterData.takentype = selectedTakenType.label;
    masterData.date = date;
    masterData.nameofto = selectedNameOfTo ? selectedNameOfTo : null;
    masterData.refmobile = selectedRefMobile ? selectedRefMobile : null;
    masterData.address = selectedAddress ? selectedAddress : null;
    masterData.attention = selectedAttention ? selectedAttention : null;
    // masterData.color = selectedColor.label;
    // masterData.size = selectedSize.label;

    masterData.active = 1;
    masterData.ssogno = "";
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };
    debugger;

    if (
      masterData.buyerid &&
      masterData.seasonid &&
      masterData.styleid &&
      masterData.date &&
      masterData.takentype
      // masterData.gatepass
    ) {
      if (DetailArray.length > 0) {
        if (
          (selectedTakenType.label == "Gift" ||
            selectedTakenType.label == "Sample") &&
          (masterData.nameofto == null ||
            masterData.address == null ||
            masterData.attention == null)
        ) {
          toast.error("Please select all required fields.");
        } else {
          try {
            instance
              .post(
                "stock_balance_declaration/CreateUpdateLeftoverMaster",
                JSON.stringify(master)
              )
              .then((res) => {
                debugger;
                var vMasterId = parseInt(res.data.res);
                if (parseInt(vMasterId) > 0) {
                  toast.success(`Successfully Saved`);
                  setIsDisabled(false);
                  // setTimeout(function () {
                  //   resetForm();
                  // }, 1000);
                } else {
                  toast.error(`Data not saved`);
                }
              })
              .catch(function (err) {
                console.log(err.response.data.errors);
                if (err.response.data.errors) {
                  toast.error(`Data type mismatch`);
                }
              });
          } catch (err) {
            toast.error(`Data not saved`);
          }
        }
      } else {
        toast.error(`Details data not found`);
      }

      // instance
      //   .post(
      //     "stock_balance_declaration/CreateUpdateLeftOver",
      //     JSON.stringify(master)
      //   )
      //   .then((res) => {
      //     debugger;
      //     var vMasterId = parseInt(res.data.res);
      //     if (parseInt(vMasterId) > 0) {
      //       // setPackingMasterId(vMasterId);
      //       // setstickerBtnDisplay(true);
      //       toast.success(`Successfully Saved`);

      //       setTimeout(function () {
      //         resetForm();
      //       }, 1000);
      //       backToList();
      //     } else {
      //       // setIsSubmitDisabled(false);
      //       toast.error(`Data not saved`);
      //     }
      //   });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const handleRowAdd1 = (value) => {
    var tempArray = [];
    let errorList = [];
    var tableRowData1 = {};

    if (
      selectedTakenType.label === "" ||
      selectedTakenType.label === "undefined" ||
      selectedTakenType.label === undefined
    ) {
      errorList.push("Please Enter Taken Type");
    }

    debugger;
    if (errorList.length < 1) {
      var checkedLength = 0;
      var totalTakenQuantity = 0;
      var dtExists = 0;
      data.map((dt) => {
        if (dt.tableData.checked == true) {
          if (dt.takenqty > 0) {
            if (data1.length > 0) {
              data1?.map((dt1) => {
                if (dt1.TotalBalance) {
                  if (
                    dt.StockAvailablePcs === dt1.StockAvailablePcs &&
                    dt.LeftoverPcs === dt1.LeftoverPcs &&
                    dt.GiftSample === dt1.GiftSample &&
                    dt.Color === dt1.Color &&
                    dt.Size === dt1.Size &&
                    dt.CheckAvailableBalance === dt1.CheckAvailableBalance &&
                    parseInt(dt.Id) == parseInt(dt1.Id)
                  ) {
                    toast.error("Data already added");
                    dtExists += 1;
                    totalTakenQuantity = totalTakenQty;
                  }
                } else {
                  if (
                    dt.Color === dt1.Color &&
                    dt.Size === dt1.Size &&
                    // dt.AvailableBalance == 0 &&
                    dt.Id == dt1.Id
                    //dt.CheckAvailableBalance === dt1.CheckAvailableBalance
                  ) {
                    toast.error("Data already added");
                    dtExists += 1;
                    totalTakenQuantity = totalTakenQty;
                  }
                }
              });

              if (dtExists < 1) {
                checkedLength += 1;
                totalTakenQuantity = totalTakenQty + dt.takenqty;
                dt.takenType = selectedTakenType.label;
                dt.date = date;
                data1.push(dt);
              }
            } else {
              checkedLength += 1;
              totalTakenQuantity = totalTakenQty + dt.takenqty;
              dt.takenType = selectedTakenType.label;
              dt.date = date;
              data1.push(dt);
            }
          } else {
            toast.error("Taken Quantity can't be zero.");
          }
        } else {
          tempArray.push(dt);
          totalTakenQuantity = totalTakenQty;
        }
      });
      if (dtExists < 1) {
        if (checkedLength < 1) {
          toast.error("Please select checkbox.");
        }
      }
      setTotalTakenQty(totalTakenQuantity);

      setData(tempArray);
      setData1([...data1]);
      setData([...tempArray]);
      var vTotal = 0;
      data1.map((e) => {
        vTotal += e.takenqty;
      });
      setTotalTakenQty(vTotal);
    } else {
      toast.error(`Error Please Enter Required Fields `);
    }
  };

  var columns1 = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },

    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
    },
    // {
    //   title: "date",
    //   field: "date",
    // },
    {
      title: "Taken Qty",
      field: "takenqty",
    },
  ];

  const handleRowDelete1 = (oldData, resolve) => {
    oldData.ischeck = 0;
    var detailId = oldData.Id;
    var userid = globalValue.userid;
    var adloginid = globalValue.adloginid;
    var DDdata = { ...oldData, ...globalValue };
    debugger;
    instance
      .post(
        "stock_balance_declaration/Leftover_And_Second_Goods_Details_Delete",
        JSON.stringify(DDdata)
      )
      .then((res) => {
        if (res.data.res) {
          const dataDelete = [...data1];
          const index = oldData.tableData.id;
          dataDelete.splice(index, 1);

          var newArr = [];
          dataDelete.map((c) => {
            if (parseInt(c.partcode) === parseInt(oldData.partcode)) {
              newArr.push(c);
            }
            return 0;
          });
          // var newArrFinal = [];
          // newArr.map((d, i) => {
          //   dataDelete.map((c) => {
          //     if (d.tableData.id === c.tableData.id) {
          //       var ind = i + 1;
          //       d.process_index = d.partcode + "." + (ind > 9 ? ind : "0" + ind);
          //       newArrFinal.push(d);
          //       var idata = { ...d, ...globalValue };
          //     }
          //     return 0;
          //   });
          //   return 0;
          // });
          toast.success("Deleted Successfully");
          setData1(dataDelete);
        } else {
          toast.error("Failed");
        }

        resolve();
      })
      .catch((error) => {
        setErrorMessages(["Delete failed! Server error"]);
        setIserror(true);
        resolve();
      });
  };

  const handleSelectChange = (row) => {
    var total = 0;
    row.map((e) => {
      if (e.tableData.checked == true) {
        total += e.takenqty;
      }
      setTotalTakenQty(total);
    });
  };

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
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Taken Type:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={takenTypeOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedTakenType({
                                label: e.label,
                                value: e.value,
                              });
                              if (e.label == "Gift" || e.label == "Sample") {
                                setRenderGiftSample(true);
                              } else {
                                setRenderGiftSample(false);
                                setSelectedNameOfTo(null);
                                setSelectedAddress(null);
                                setSelectedAttention(null);
                              }
                            }}
                            value={{
                              value: selectedTakenType.value,
                              label: selectedTakenType.label,
                            }}
                          />
                        )}
                        name="takentype"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row form-group">
                      <label className="col-md-4  control-label p-0">
                        IsReturn ?
                      </label>
                      <div className="col-lg-7">
                        <input
                          style={{ height: "20px", width: "20px" }}
                          type="checkbox"
                          id="isFinal"
                          checked={isReturn === 1 ? "checked" : ""}
                          onChange={handelChangeIsReturnCheckBox}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Name Of To:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle1}
                          name="description"
                          id="description"
                          value={selectedNameOfTo}
                          onChange={(e) => {
                            setSelectedNameOfTo(e.target.value);
                          }}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Address:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle1}
                          name="description"
                          id="description"
                          // defaultValue={shipDate}
                          value={selectedAddress}
                          onChange={(e) => {
                            setSelectedAddress(e.target.value);
                          }}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {renderGiftSample == true && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Attention:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle1}
                          name="description"
                          id="description"
                          // defaultValue={shipDate}
                          value={selectedAttention}
                          onChange={(e) => {
                            setSelectedAttention(e.target.value);
                          }}
                          // ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Reference By:{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            // cacheOptions
                            // defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                width: 400,
                              }),
                            }}
                            // getOptionLabel={(e) => e.username}
                            // getOptionValue={(e) => e.id}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                                //   setisView(false);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedUser({
                                  label: val.username,
                                  value: val.id,
                                })
                              )
                            }
                            value={{
                              value: selectedUser.value,
                              label: selectedUser.label,
                            }}
                          />
                        )}
                      />
                      {errors.id && (
                        <span style={{ color: "hotpink" }}>
                          {errors.id.id.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* {renderGiftSample == true && ( */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Ref Mobile:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle1}
                        name="refMobile"
                        id="refMobile"
                        value={selectedRefMobile}
                        onChange={(e) => {
                          setSelectedRefMobile(e.target.value);
                        }}
                        // ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
                {/* )} */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        disabled
                        type="datetime-local"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        // value={fromdate}
                        onChange={(e) => {
                          debugger;
                          setDate(e.target.value);
                          // setIsSubmitDisabled(false);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Company:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });

                              setBuyerOption([]);
                              setSelectedBuyer({ label: "", value: "" });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });

                              // loadRequisitionNo(e.label);
                              loadBuyerOptions(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                            isDisabled
                            // isDisabled={
                            //   findClickedCount
                            //     ? findClickedCount > 0
                            //       ? true
                            //       : false
                            //     : ""
                            // }
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              handleChangeBuyer(selectedCompany.value, e.value);
                              // getGridList(e.value, 0, 0, selectedReq.value);
                              // setSizeOption(null);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                            isDisabled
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
                        Season :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={season}
                              onChange={(e) => {
                                onChange(e.label);
                                // getGridList(
                                //   selectedBuyer.value,
                                //   e.value,
                                //   0,
                                //   selectedReq.value
                                // );
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadStyleOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  e.value,
                                  0
                                );
                                loadPoOptions(e.value, 0, 0);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setSelectedPo({ label: "", value: "" });
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                              isDisabled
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
                      <label className="control-label required">Style:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={styleOption ? styleOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadStyleOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  e
                                );
                              }
                            }}
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
                            }}
                            isDisabled
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Color:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSize({ label: "", value: "" }),
                                loadSizeOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  val.label,
                                  0
                                )
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadColorOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  e
                                );
                              }
                            }}
                            value={{
                              label: selectedColor.label,
                              value: selectedColor.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Size:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={sizeOption ? sizeOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setSelectedSize({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadSizeOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  selectedColor.label,
                                  e
                                );
                              }
                            }}
                            value={{
                              label: selectedSize.label,
                              value: selectedSize.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Gate Pass: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="gatepass"
                        id="gatepass"
                        defaultValue={gatePass}
                        // value={date}
                        onChange={(e) => {
                          debugger;
                          setGatePass(e.target.value);
                          // setIsSubmitDisabled(false);
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* <div className="col-md-3">
                  <div className="pull-right">
                    <div className="row">
                      <div className="col-lg-3">
                        <div className="d-flex flex-column bg-warning">
                          <label className="control-label text-center">
                            Total Qty
                          </label>

                          <input
                            readOnly
                            type="text"
                            style={{
                              width: "100%",
                              height: "30px",
                              border: "1px solid #ced4da",
                              borderRadius: "0.25rem",
                              color: "black",
                              textAlign: "center",
                            }}
                            name="total"
                            id="total"
                            value={totalTakenQty}
                          />
                        </div>
                      </div>
                      <div className="col-lg-9">
                        <ul className="list-inline m-0">
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-info ml-3"
                              onClick={() => {
                                loadData();
                              }}
                              // disabled={leftoverData.length > 0}
                              data-toggle="tooltip"
                              data-placement="Find"
                              title="Find"
                            >
                              <i className="fa fa-search"> </i>
                            </button>
                          </li>
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-danger ml-3"
                              onClick={resetForm}
                              data-toggle="tooltip"
                              data-placement="Reset"
                              title="Reset"
                            >
                              <i className="fa fa-repeat"> </i>
                            </button>
                          </li>
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-info"
                              onClick={backToList}
                              data-toggle="tooltip"
                              data-placement="Back"
                              title="Close"
                            >
                              <i className="fa fa-arrow-left"> </i>
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div> */}

                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <div className="row">
                      <div className="col-lg-3">
                        <div className="d-flex flex-column bg-warning">
                          <label className="control-label text-center">
                            Total Qty
                          </label>

                          <input
                            readOnly
                            type="text"
                            style={{
                              width: "100%",
                              height: "30px",
                              border: "1px solid #ced4da",
                              borderRadius: "0.25rem",
                              color: "black",
                              textAlign: "center",
                            }}
                            name="total"
                            id="total"
                            value={totalTakenQty}
                            // value={fromdate}
                          />
                        </div>
                      </div>

                      <div className="col-lg-9">
                        {/* <button
                          type="button"
                          className="btn btn-info ml-3"
                          onClick={() => {
                            loadData();
                          }}
                          // disabled={leftoverData.length > 0}
                          data-toggle="tooltip"
                          data-placement="Find"
                          title="Find"
                        >
                          <i className="fa fa-search"> </i>
                        </button> */}
                        {/* <button
                          type="button"
                          className="btn btn-danger ml-3"
                          // onClick={resetForm}
                          data-toggle="tooltip"
                          data-placement="Reset"
                          title="Reset"
                        >
                          <i className="fa fa-repeat">Reset </i>
                        </button> */}
                        <button
                          className="btn btn-info"
                          onClick={() => {
                            loadData();
                          }}
                        >
                          <i className="fa fa-search"> </i> Search
                        </button>
                        <button className="btn btn-info" onClick={backToList}>
                          <i className="fa fa-arrow-left"> </i> Back To List
                        </button>
                        {/* <button
                          type="button"
                          className="btn btn-info"
                          onClick={backToList}
                          data-toggle="tooltip"
                          data-placement="Back"
                          title="Close"
                        >
                          <i className="fa fa-arrow-left"> </i>
                        </button> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="Sizewise Available Quantity"
                columns={columns}
                onSelectionChange={handleSelectChange}
                data={data}
                icons={tableIcons}
                // options={{
                //   paging: false,
                //   headerStyle: {
                //     position: "sticky",
                //     top: "0",
                //     backgroundColor: "#066791",
                //     color: "#fff",
                //     fontSize: "10px",
                //   },
                //   maxBodyHeight: "300px",
                //   selection: true,
                // }}
                options={{
                  selection: true,
                  exportButton: false,
                  exportAllData: true,
                  toolbar: true,
                  paging: false,
                  search: true,
                  headerStyle: {
                    padding: "10px",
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
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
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
                    onClick={(e) => {
                      handleRowAdd1();
                    }}
                    // disabled={takenPcs > 0 ? false : true}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Add To List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns1}
                title="Sizewise List"
                icons={tableIcons}
                data={data1}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  paging: false,
                  search: false,
                  headerStyle: {
                    padding: "10px",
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
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                editable={{
                  // onRowAdd: (newData) =>
                  //   new Promise((resolve, reject) => {
                  //     setTimeout(() => {
                  //       handleRowAdd(newData, resolve);
                  //     }, 10);
                  //   }),
                  // onRowUpdate: (newData, oldData) =>
                  //   new Promise((resolve, reject) => {
                  //     setTimeout(() => {
                  //       handleRowUpdate1(newData, oldData, resolve);
                  //       resolve();
                  //     }, 10);
                  //   }),
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      debugger;
                      setTimeout(() => {
                        const dataDelete = [...data1];
                        const index = deleteData.tableData.id;
                        dataDelete[index].active = 2;
                        // setDetailData1([...dataDelete]);
                        dataDelete.splice(
                          index,
                          1,
                          (dataDelete[index].active = 2)
                        );
                        dataDelete.splice(index, 1);
                        setData1([...dataDelete]);

                        setTotalTakenQty(totalTakenQty - deleteData.takenqty);
                        resolve();
                      }, 1000);
                      setTimeout(() => {
                        handleRowDelete1(deleteData, resolve);
                        resolve();
                      }, 10);
                    }),
                }}
              />
            </Grid>
          </Grid>
          <div>
            <div>
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={(e) => {
                        postAllData();
                      }}
                      // disabled={data1.length > 0 ? false : true}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ToastLoad />
      </div>
    </>
  );
}
export default EditLeftoverGiftDeclaration;
