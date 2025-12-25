import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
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

function LeftoverGiftDeclaration() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [leftoverData, setLeftoverData] = useState([]);
  const [inputDisabled, setInputDisabled] = useState(true);
  const [totalTakenQty, setTotalTakenQty] = useState(0);

  const [selectedNameOfTo, setSelectedNameOfTo] = useState(null);
  const [selectedRefMobile, setSelectedRefMobile] = useState(null);

  const [selectedAddress, setSelectedAddress] = useState(null);
  const [selectedAttention, setSelectedAttention] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [date, setDate] = useState(null);
  const [gatePass, setGatePass] = useState(null);

  const [takenTypeOption, setTakenTypeOption] = useState([
    {
      label: "V-2/Irregular",
      value: "V-2/Irregular",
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

  const [renderGiftSample, setRenderGiftSample] = useState(false);

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [poData, setPoData] = useState([]);

  const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  const [leftoverPcs, setLeftoverPcs] = useState(0);
  const [balanceAvailable, setBalanceAvailable] = useState(0);
  const [takenPcs, setTakenPcs] = useState(0);

  //   const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  //   const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  //   const [leftoverPcs, setLeftoverPcs] = useState(0);
  //   const [balanceAvailable, setBalanceAvailable] = useState(0);
  //   const [takenPcs, setTakenPcs] = useState(0);

  //   const [colorOption, setColorOption] = useState([]);
  //   const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [isReturn, setIsReturn] = useState(0);
  const [isShow, setIsShow] = useState(false);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [isDisabled, setIsDisabled] = useState(false);
  const InsertGatePassNo = async () => {
    const tableName = "PPC_Leftover_And_Second_Goods_Declaration_Master";

    data.id = 0;
    data.tableName = tableName;
    data.active = 1;
    data.ssogno = 0;

    var fdata = { ...data, ...globalValue };
    debugger;
    await instance
      .post(
        "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
        JSON.stringify(fdata)
      )
      .then((res) => {
        debugger;
        res.data.res == "Duplicate found"
          ? toast.error("Duplicate Found")
          : // : toast.success("Saved");
            setGatePass(res.data.res);
      }, reset())
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    // InsertGatePassNo();
    // getDate();
    getDateTime();
    loadCompany();
    // loadBuyerOptions();
    loadUserOptions();
  }, []);

  // useEffect(() => {
  //   debugger;
  //   if (selectedTakenType.label == "Sample") {
  //     InsertGatePassNo();
  //   }
  // }, [selectedTakenType.label]);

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

  // const getDate = () => {
  //   // '2021-11-28'
  //   let d = new Date();
  //   d.setDate(d.getDate());

  //   let month = String(d.getMonth() + 1);
  //   let day = String(d.getDate());
  //   const year = String(d.getFullYear());

  //   if (month.length < 2) month = "0" + month;
  //   if (day.length < 2) day = "0" + day;

  //   const today = `${year}-${month}-${day}`;
  //   setFromDate(today);
  //   // loadBuyerOptions(today);
  //   // setCurrentDate(today);
  // };

  const getDateTime = () => {
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setDate(vDate);
    console.log(date);
  };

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
                  .post(
                    // "Laycutting/CreateUpdateMaster",
                    JSON.stringify(finaldata)
                  )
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

  const loadGatePass = () => {
    setData([]);

    const tableName = "PPC_Leftover_And_Second_Goods_Declaration_Master";

    if (tableName) {
      instance
        .post(
          `stock_balance_declaration/get_leftover_second_goods_summary/${
            encodeURIComponent(tableName)}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);

          debugger;
          if (result) {
            setData(result);
          } else {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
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

  const handleChangeBuyer = (companyid, value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceSeason/${
          encodeURIComponent(companyid)}/${
            encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (sgn, styl) => {
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceStyle/${
          encodeURIComponent(selectedCompany.value)}/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(sgn)}/${
                encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  // const loadPoOptions = (sgn, styl, po) => {
  //   return instance
  //     .post(
  //       `stock_balance_declaration/Get_ClosingAndStockBalancePo/${selectedBuyer.value}/${sgn}/${styl}/${po}`
  //     )
  //     .then((res) => setPoOption(res.data.res));
  // };

  const loadColorOptions = (styl, color) => {
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceColor/${
          encodeURIComponent(selectedCompany.value)}/${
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
  const loadSizeOptions = (styl, color, size) => {
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    // var styl = selectedStyle.value;
    return instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalanceSize/${
          encodeURIComponent(selectedCompany.value)}/${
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
  const resetForm = (e) => {
    setGatePass(null);
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    // setSelectedNameOfTo();
    // setSelectedAddress();
    // setSelectedAttention();
    setIsReturn(0);
    setSelectedNameOfTo("");
    setSelectedRefMobile("");
    setSelectedAddress("");
    setSelectedAttention("");
    setGatePass(null);

    setColorOption([]);
    setSizeOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });

    setUserList([]);
    setSelectedUser({ label: "", value: "" });
    loadUserOptions();
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);
    setLeftoverData([]);
    setData1([]);
    setData([]);
    setTotalTakenQty(0);

    setSelectedTakenType({ lable: "", value: "" });

    // loadBuyerOptions();
    loadCompany();

    // getGridList(0, 0, 0, 0, 0);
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
            id: 0,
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

    masterData.id = 0;
    masterData.refferenceBy = selectedUser.value;
    masterData.companyid = selectedCompany.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value ? selectedStyle.value : 0;
    masterData.isreturn = isReturn ? isReturn : 0;
    masterData.gatepass = gatePass ? gatePass : "";
    // masterData.takenqty = takenPcs;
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
      masterData.companyid &&
      masterData.buyerid &&
      masterData.seasonid &&
      masterData.styleid &&
      masterData.date &&
      masterData.takentype &&
      masterData.refferenceBy &&
      masterData.refmobile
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
                resetForm();
                setTimeout(function () {
                  resetForm();
                  setIsDisabled(false);
                }, 1000);
              } else {
                toast.error(`Data not saved`);
              }
            });
        }
      } else {
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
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
                    dt.CheckAvailableBalance === dt1.CheckAvailableBalance
                  ) {
                    toast.error("Data already added");
                    dtExists += 1;
                  }
                } else {
                  if (
                    dt.Color === dt1.Color &&
                    dt.Size === dt1.Size //&&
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
      // setTotalTakenQty(totalTakenQuantity);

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
      title: "V-2/Irregular/Sample",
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
              //   var total = 0;
              //   data.forEach((dtt) => {
              //     if (dtt.tableData.checked == true) {
              //       total + dtt.takenqty;
              //     }
              //   });
              //   setTotalTakenQty(total);
            }}
          />
        );
      },
    },
  ];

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
    {
      title: "Taken Type",
      field: "takenType",
    },
    // {
    //   title: "StockAvailablePcs",
    //   field: "StockAvailablePcs",
    // },
    // {
    //   title: "LeftoverPcs",
    //   field: "LeftoverPcs",
    // },
    // {
    //   title: "Second Goods/Sample",
    //   field: "GiftSample",
    // },
    // {
    //   title: "AvailableBalance",
    //   field: "AvailableBalance",
    // },
    // {
    //   title: "Date",
    //   field: "date",
    // },
    {
      title: "Taken Qty",
      field: "takenqty",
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
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Taken Type:
                      </label>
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
                                InsertGatePassNo();
                              } else {
                                setGatePass(null);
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
                      {/* <input
                        type="date"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        // value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setData([]);
                        }}
                        ref={register}
                      /> */}
                      <input
                        type="datetime-local"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        // value={date}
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
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });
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
                                loadStyleOptions(e.value, 0);
                                // loadPoOptions(e.value, 0, 0);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setSelectedPo({ label: "", value: "" });
                                setColorOption([]);
                                setSizeOption([]);
                                setSelectedColor({ label: "", value: "" });
                                setSelectedSize({ label: "", value: "" });
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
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
                                }),
                                setSelectedColor({ label: "", value: "" }),
                                setSelectedSize({ label: "", value: "" }),
                                loadColorOptions(val.value, 0),
                                loadSizeOptions(val.value, 0, 0)
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadStyleOptions(selectedSeason.value, e);
                              }
                            }}
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                {/* <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">PO:</label>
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
                            options={PoOption ? PoOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadPoOptions(
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  e
                                );
                              }
                            }}
                            value={{
                              label: selectedPo.label,
                              value: selectedPo.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div> */}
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
                                val.label === "All Color"
                                  ? loadSizeOptions(selectedStyle.value, 0, 0)
                                  : loadSizeOptions(
                                      selectedStyle.value,
                                      val.label,
                                      0
                                    )
                                // setData([])
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadColorOptions(selectedStyle.value, e);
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
                {/* 
                <div className="col-md-3">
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
                        </button>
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
                         */}
                        <button
                          className="btn btn-info"
                          onClick={() => {
                            loadData();
                          }}
                        >
                          <i className="fa fa-search"> </i> Search
                        </button>
                        <button className="btn btn-danger" onClick={resetForm}>
                          <i className="fa fa-repeat"> </i> Reset
                        </button>
                        <button className="btn btn-info" onClick={backToList}>
                          <i className="fa fa-arrow-left"> </i> Back To List
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />

        {data.length > 0 ? (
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
              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          handleRowAdd1();
                        }}
                        // disabled={data1.length > 0 ? true : false}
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
          </div>
        ) : null}
        {/* table section  */}

        {data1.length > 0 ? (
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
                  // localization={{
                  //   toolbar: {
                  //     exportCSVName: "Export Excel",
                  //     exportPDFName: "Export PDF",
                  //   },
                  // }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    toolbar: false,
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
                  editable={
                    {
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
                      // onRowDelete: (deleteData) =>
                      //   new Promise((resolve, reject) => {
                      //     setTimeout(() => {
                      //       const dataDelete = [...data1];
                      //       const index = deleteData.tableData.id;
                      //       dataDelete[index].active = 2;
                      //       // setDetailData1([...dataDelete]);
                      //       dataDelete.splice(
                      //         index,
                      //         1,
                      //         (dataDelete[index].active = 2)
                      //       );
                      //       dataDelete.splice(index, 1);
                      //       setData1([...dataDelete]);
                      //       if ([...dataDelete]) {
                      //         [...dataDelete].forEach((d) => {
                      //           debugger;
                      //           totalQty1 += parseInt(d.pcsQty);
                      //         });
                      //         setTotalPcsQty(parseInt(totalQty1));
                      //         var aPerCtnPcsQty = [...dataDelete];
                      //         var vPerCtnPcsQty = 0;
                      //         aPerCtnPcsQty.map((data) => {
                      //           // if (index == data.tableData.id) {
                      //           //   vPerCtnPcsQty = 0;
                      //           // }
                      //           // // vPerCtnPcsQty += data.perCtnPcsQty;
                      //           // else {
                      //           //   vPerCtnPcsQty += data.perCtnPcsQty;
                      //           // }
                      //           vPerCtnPcsQty += data.perCtnPcQty;
                      //         });
                      //         // vPerCtnPcsQty =
                      //         //   vPerCtnPcsQty + parseInt(perCtnPcsQty);
                      //         if (aPerCtnPcsQty.length == 0) {
                      //           setCtnQty("");
                      //           setIsDisabled("disabled");
                      //         } else {
                      //           setIsDisabled("");
                      //         }
                      //         setPcbQty(vPerCtnPcsQty);
                      //       }
                      //       // if ([...dataDelete] > 0) {
                      //       //   setIsDisabled("");
                      //       // } else {
                      //       //   // if (totalPcsQty > 0) {
                      //       //   //   setIsDisabled("");
                      //       //   // } else {
                      //       //   //   setIsDisabled("disabled");
                      //       //   // }
                      //       //   setIsDisabled("disabled");
                      //       // }
                      //       debugger;
                      //       if ([...dataDelete].length == 0) {
                      //         setCtnQtyNew(0);
                      //         setFixedCtnQty(0);
                      //       }
                      //       resolve();
                      //     }, 1000);
                      //     setTimeout(() => {
                      //       handleRowDelete1(deleteData, resolve);
                      //       resolve();
                      //     }, 10);
                      //   }),
                    }
                  }
                />
              </Grid>
            </Grid>

            <div>
              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          postAllData();
                        }}
                        disabled={isDisabled}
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
        ) : null}

        <ToastLoad />
      </div>
    </>
  );
}
export default LeftoverGiftDeclaration;
