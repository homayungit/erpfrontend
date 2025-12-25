import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { parseInt } from "lodash";

// require("../../../views/Store/GrnIssue/issue.css");

function EditLeftoverGiftDeclaration() {
  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [page, setPage] = useState(1);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const { gatePassId } = useParams();
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [leftoverData, setLeftoverData] = useState({});

  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [totalTakenQty, setTotalTakenQty] = useState(0);
  const [totalTakenQtyAddedList, setTotalTakenQtyAddedList] = useState(0);

  const [selectedNameOfTo, setSelectedNameOfTo] = useState("");
  const [hoReqNo, setHoReqNo] = useState(null);
  const [selectedRefMobile, setSelectedRefMobile] = useState("");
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

  const [takenTypeOption, setTakenTypeOption] = useState([
    {
      label: "Gift",
      value: "Gift",
    },
    {
      label: "Sample",
      value: "Sample",
    },
    {
      label: "SCO Shipment",
      value: "SCO Shipment",
    },
    {
      label: "SPU Shipment",
      value: "SPU Shipment",
    },
    {
      label: "BTC Shipment",
      value: "BTC Shipment",
    },
    {
      label: "Kill Send To Admin",
      value: "Kill Send To Admin",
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
  const [gatePass, setGatePass] = useState(null);
  const [isReturn, setIsReturn] = useState(0);
  const [isShow, setIsShow] = useState(false);
  const [VehicleNoOption, setVehicleNoOption] = useState();
  const [selectedVehicleNo, setSelectedVehicleNo] = useState({
    label: "",
    value: "",
  });
  const [DriverNameOption, setDriverNameOption] = useState();
  const [selectedDriverName, setSelectedDriverName] = useState({
    label: "",
    value: "",
  });
  const [DriverMobile, setDriverMobile] = useState();
  const [VehicleLockNo, setVehicleLockNo] = useState();
  const [totalCarton, setTotalCarton] = useState();
  const [requisitionBy, setRequisitionBy] = useState();

  useEffect(() => {
    loadUserOptions();
    loadCompany();
    masterById(gatePassId);
  }, []);

  useEffect(() => {
    var sum = 0;
    data1?.map((data) => {
      sum = sum + parseInt(data.takenqty);
    });
    setTotalTakenQtyAddedList(sum);
  }, [data1]);

  const loadVehicleNoOption = (value) => {
    const param = value || "0";
    instance
      .post(
        `stock_balance_declaration/get_vehicle_no/${encodeURIComponent(param)}`
      )
      .then((res) => {
        setVehicleNoOption(res.data.res);
      });
  };

  const loadDriverNameOption = (value) => {
    const param = value || "0";
    instance
      .post(
        `stock_balance_declaration/get_driver_name/${encodeURIComponent(param)}`
      )
      .then((res) => {
        setDriverNameOption(res.data.res);
      });
  };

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

    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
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

  const masterById = (gatePassId) => {
    return instance
      .post(
        `stock_balance_declaration/get_leftover_gift_sample_by_id/${encodeURIComponent(
          gatePassId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result) {
          setGatePass(result[0].GatePassNo);
          setIsReturn(result[0].isReturn);
          setSelectedCompany({
            label: result[0].companyname,
            value: result[0].companyid,
          });
          setSelectedUser({
            label: result[0].RefferenceByName,
            value: result[0].RefferenceById,
          });

          loadCompany();
          loadBuyerOptions(result[0].companyid);
          handleChangeBuyer(result[0].companyid, result[0].buyerid);
          loadStyleOptions(
            result[0].companyid,
            result[0].buyerid,
            result[0].seasonid,
            0
          );
          setSelectedNameOfTo(result[0].nameofto);
          setHoReqNo(result[0].horeqno);
          setSelectedAddress(result[0].address);
          setSelectedAttention(result[0].attention);
          setSelectedRefMobile(result[0].refmobile);

          setSelectedVehicleNo({
            label: result[0].VehicleNo,
            value: result[0].VehicleNo,
          });
          setSelectedDriverName({
            label: result[0].DriverName,
            value: result[0].DriverName,
          });
          setDriverMobile(result[0].DriverMobile);
          setVehicleLockNo(result[0].VehicleLockNo);
          setTotalCarton(result[0].TotalCarton);
          setRequisitionBy(result[0].RequisitionBy);
          setSelectedTakenType({
            label: result[0].takentype,
            value: result[0].takentype,
          });
          if (
            result[0].takentype == "Gift" ||
            result[0].takentype == "Sample"
          ) {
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

          setData1(result[0].details);
          var a = 0;
          result[0].details.map((dt) => {
            a = a + dt.takenqty;
          });
          setTotalTakenQty(a);
          setTotalTakenQtyAddedList(parseInt(a));
        } else {
          toast.error("No Data Found!");
        }
      });
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const inputStyle2 = {
    width: "100%",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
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

  // const handleDelete = (row) => {
  //   var finaldata = {};

  //   var finaldata = {
  //     id: row.id,
  //     ...globalValue,
  //   };

  //   confirmAlert({
  //     customUI: ({ onClose }) => {
  //       return (
  //         <div className="alert alert-success">
  //           <h1>Are you sure?</h1>
  //           <p>You want to delete this record?</p>
  //           <button className="btn btn-danger" onClick={onClose}>
  //             No
  //           </button>{" "}
  //           <button
  //             className="btn btn-success"
  //             onClick={() => {
  //               instance
  //                 .post("/CreateUpdateMaster", JSON.stringify(finaldata))
  //                 .then((res) => {
  //                   if (res) {
  //                     toast.success("SuccessFully Deleted");
  //                     //   getGridList();
  //                   }
  //                 })
  //                 .catch((error) => console.log(error))
  //                 .finally();
  //               onClose();
  //             }}
  //           >
  //             Yes, Delete it!
  //           </button>
  //         </div>
  //       );
  //     },
  //   });
  // };

  const loadData = () => {
    setData([]);
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);
    const datee = date ? date : "";
    const companyid = selectedCompany.value ? selectedCompany.value : 0;
    const buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    const seasonid = selectedSeason.value ? selectedSeason.value : 0;
    const styleid = selectedStyle.value ? selectedStyle.value : 0;
    const color = selectedColor.value ? selectedColor.value : 0;
    const size = selectedSize.value ? selectedSize.value : 0;

    if (buyerid && seasonid && styleid && color && size) {
      instance
        .post(
          `stock_balance_declaration/get_leftover_gift_sample_summary/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(size)}/${encodeURIComponent(datee)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);

          if (result) {
            setData(result);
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

  // const handleRowUpdate = (newData, oldData, resolve) => {
  //   let errorArray = [];
  //   const masterData = {};

  //   masterData.id = oldData.id;
  //   masterData.buyerid = parseInt(oldData.buyerId);
  //   masterData.seasonid = parseInt(oldData.seasonId);
  //   masterData.styleid = parseInt(oldData.styleId);

  //   masterData.takenqty = parseInt(newData.takenPcs);
  //   masterData.takentype = newData.takenType;

  //   masterData.active = 1;
  //   masterData.ssogno = "";
  //   const master = { ...masterData, ...globalValue };

  //   var Udata = { ...newData, ...globalValue };
  //   //console.log(Udata);

  //   instance
  //     .post(
  //       "stock_balance_declaration/PPC_Leftover_And_Sample_Gift_Insert",
  //       JSON.stringify(master)
  //     )
  //     .then((res) => {
  //       //console.log(res.data.res[0].errorlist);
  //       toast.success(res.data.res[0].errorlist);
  //       const dataUpdate = [...data];
  //       const index = oldData.tableData.id;
  //       dataUpdate[index] = Udata;
  //       setData([...dataUpdate]);
  //       resolve();
  //     })
  //     .catch((error) => {
  //       toast.error(error);
  //     });
  // };

  var columns = [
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
      title: "Leftover Available Pcs",
      field: "TotalBalance",
    },

    {
      title: "Gift/Sample",
      field: "GiftSampleTaken",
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

              //--------summation--------
              var total = 0;
              data.map((e) => {
                if (e.tableData.checked === true) {
                  total += e.takenqty;
                }
              });
              setTotalTakenQty(total);
              //--------summation--------
            }}
          />
        );
      },
    },
  ];
  const loadCompany = () => {
    instance
      .post(`stock_balance_declaration/Get_Leftover_Second_Goods_Company`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };
  const loadBuyerOptions = (companyid) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Buyer/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (cmpny, value) => {
    // setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Season/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = async (cmpny, byr, sgn, styl) => {
    return await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Style/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadColorOptions = async (cmpny, byr, sgn, styl, color) => {
    return await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Color/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: "0", label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = async (cmpny, byr, sgn, styl, color, size) => {
    return await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Size/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}`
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
        `stock_balance_declaration/Get_ClosingAndStockBalancePo/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(sgn)}/${encodeURIComponent(
          styl
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const resetForm = (e) => {
    loadUserOptions();
    loadCompany();
    masterById(gatePassId);
  };

  const postAllData = async (row) => {
    debugger;
    var detailErrorList = [];
    var DetailArray = [];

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
            buyer: data.buyer,
            season: data.season,
            style: data.style,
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

    const masterData = {};

    masterData.id = 0;
    masterData.refferenceBy = selectedUser.value;
    masterData.companyid = selectedCompany.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value ? selectedStyle.value : "0";
    masterData.isreturn = isReturn ? isReturn : 0;
    masterData.gatepass = gatePass ? gatePass : "";
    masterData.takentype = selectedTakenType.label;
    masterData.date = date;
    masterData.nameofto = selectedNameOfTo ? selectedNameOfTo : null;
    masterData.horeqno = hoReqNo ? hoReqNo : null;
    masterData.refmobile = selectedRefMobile ? selectedRefMobile : null;
    masterData.address = selectedAddress ? selectedAddress : null;
    masterData.attention = selectedAttention ? selectedAttention : null;
    masterData.vehicleno = selectedVehicleNo.label;
    masterData.drivername = selectedDriverName.label;
    masterData.drivermobile = DriverMobile;
    masterData.vehiclelockno = VehicleLockNo;
    masterData.totalcarton = totalCarton ? parseInt(totalCarton) : 0;
    masterData.requisitionby = requisitionBy;
    masterData.active = 1;
    masterData.ssogno = "";
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    // if (
    //   masterData.buyerid &&
    //   masterData.seasonid &&
    //   masterData.styleid &&
    //   masterData.date &&
    //   masterData.takentype
    // ) {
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
        await instance
          .post(
            "stock_balance_declaration/CreateUpdateLeftoverToGiftSampleMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                backToList();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
            }
          });
      }
    } else {
      toast.error(`Details data not found`);
    }
    // } else {
    //   toast.error(`Please Enter All Required Fields!!!`);
    // }
    setIsSubmitDisabled(false);
  };

  // const postAllData = async (row) => {
  //   var detailErrorList = [];
  //   var DetailArray = [];

  //   if (data1.length > 0) {
  //     data1.forEach((data) => {
  //       if (data.takenqty > 0) {
  //         var check = 0;
  //       } else {
  //         detailErrorList.push(`Error`);
  //       }
  //     });

  //     if (detailErrorList.length == 0) {
  //       data1?.forEach((data) => {
  //         DetailArray.push({
  //           id: data.Id ? data.Id : 0,
  //           masterId: data.MasterId ? data.MasterId : 0,
  //           buyer: data.buyer,
  //           season: data.season,
  //           style: data.style,
  //           color: data.Color,
  //           size: data.Size,
  //           takenqty: parseInt(data.takenqty),
  //           active: 1,
  //           ssogno: "",
  //           userid: globalValue.userid,
  //           adloginid: globalValue.adloginid,
  //         });
  //       });
  //     } else {
  //       toast.error(`Please Enter All Details Required Fields!!!`);
  //     }
  //   } else {
  //     setTimeout(function () {
  //       toast.error(`Details data not found!!!`);
  //     }, 800);
  //   }

  //   const masterData = {};

  //   masterData.id = 0;
  //   masterData.refferenceBy = selectedUser.value;
  //   masterData.companyid = selectedCompany.value;
  //   masterData.buyerid = selectedBuyer.value;
  //   masterData.seasonid = selectedSeason.value;
  //   masterData.styleid = selectedStyle.value ? selectedStyle.value : 0;
  //   masterData.isreturn = isReturn ? isReturn : 0;
  //   masterData.gatepass = gatePass ? gatePass : "";
  //   masterData.takentype = selectedTakenType.label;
  //   masterData.date = date;
  //   masterData.nameofto = selectedNameOfTo ? selectedNameOfTo : null;
  //   masterData.horeqno = hoReqNo ? hoReqNo : null;
  //   masterData.refmobile = selectedRefMobile ? selectedRefMobile : null;
  //   masterData.address = selectedAddress ? selectedAddress : null;
  //   masterData.attention = selectedAttention ? selectedAttention : null;
  //   masterData.vehicleno = selectedVehicleNo.label;
  //   masterData.drivername = selectedDriverName.label;
  //   masterData.drivermobile = DriverMobile;
  //   masterData.vehiclelockno = VehicleLockNo;
  //   masterData.totalcarton = totalCarton ? totalCarton : 0;
  //   masterData.active = 1;
  //   masterData.ssogno = "";
  //   masterData.detaildata = DetailArray;

  //   const master = { ...masterData, ...globalValue };

  //   if (
  //     masterData.buyerid &&
  //     masterData.seasonid &&
  //     masterData.styleid &&
  //     masterData.date &&
  //     masterData.takentype
  //   ) {
  //     if (DetailArray.length > 0) {
  //       if (
  //         (selectedTakenType.label == "Gift" ||
  //           selectedTakenType.label == "Sample") &&
  //         (masterData.nameofto == null ||
  //           masterData.address == null ||
  //           masterData.attention == null)
  //       ) {
  //         toast.error("Please select all required fields.");
  //       } else {
  //         await instance
  //           .post(
  //             "stock_balance_declaration/CreateUpdateLeftoverToGiftSampleMaster",
  //             JSON.stringify(master)
  //           )
  //           .then((res) => {
  //             var vMasterId = parseInt(res.data.res);
  //             if (parseInt(vMasterId) > 0) {
  //               toast.success(`Successfully Saved`);
  //             } else {
  //               toast.error(`Data not saved`);
  //             }
  //           });
  //       }
  //     } else {
  //       toast.error(`Details data not found`);
  //     }
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
  //   }
  //   setIsSubmitDisabled(false);
  // };

  const handleRowAdd1 = (value) => {
    debugger;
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

    if (errorList.length < 1) {
      var checkedLength = 0;
      var totalTakenQuantity = 0;
      var dtExists = 0;
      data.map((dt) => {
        if (dt.tableData.checked === true) {
          if (dt.takenqty > 0) {
            if (data1.length > 0) {
              data1?.map((dt1) => {
                if (dt1.TotalBalance) {
                  if (
                    // dt.TotalBalance === dt1.TotalBalance &&
                    // dt.AvailableBalance === dt1.AvailableBalance &&
                    // dt.GiftSampleTaken === dt1.GiftSampleTaken &&
                    dt.BuyerName === dt1.BuyerName &&
                    dt.SeasonName === dt1.SeasonName &&
                    dt.StyleName === dt1.style &&
                    dt.Color === dt1.Color &&
                    dt.Size === dt1.Size
                  ) {
                    toast.error("Data already added");
                    dtExists += 1;
                    totalTakenQuantity = totalTakenQty;
                  }
                } else {
                  if (
                    dt.BuyerName === dt1.BuyerName &&
                    dt.SeasonName === dt1.SeasonName &&
                    dt.StyleName === dt1.style &&
                    dt.Color === dt1.Color &&
                    dt.Size === dt1.Size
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
                dt.style = selectedStyle.label;
                dt.buyer = dt.BuyerName;
                dt.season = dt.SeasonName;
                dt.Status = "NewAdded";
                data1.push(dt);
              }
            } else {
              checkedLength += 1;
              totalTakenQuantity = totalTakenQty + dt.takenqty;
              dt.takenType = selectedTakenType.label;
              dt.date = date;
              dt.style = selectedStyle.label;
              dt.buyer = dt.BuyerName;
              dt.season = dt.SeasonName;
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
      setTotalTakenQtyAddedList(0);
      setTotalTakenQty(0);
      setData(tempArray);
      setData1([...data1]);
      setData([...tempArray]);
    } else {
      toast.error(`Error Please Enter Required Fields `);
    }
  };

  var columns1 = [
    // { title: "id", field: "id", hidden: true },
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
      title: "Status",
      field: "Status",
    },
    {
      title: "Buyer",
      field: "buyer",
    },
    {
      title: "Season",
      field: "season",
    },
    {
      title: "STYLE",
      field: "style",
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
      title: "Taken Qty",
      field: "takenqty",
    },
  ];

  const handleRowDelete1 = (oldData, resolve) => {
    oldData.ischeck = 0;
    // var detailId = oldData.gatePassId;
    // var userid = globalValue.userid;
    // var adloginid = globalValue.adloginid;
    var DDdata = { ...oldData, ...globalValue };

    instance
      .post(
        "stock_balance_declaration/Leftover_To_Gifts_Sample_Details_Delete",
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
          toast.success("Deleted Successfully");
          masterById(gatePassId);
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
      if (e.tableData.checked === true) {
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
                              if (e.label) {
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
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Address:</label>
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
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        // disabled
                        type="datetime-local"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        // value={fromdate}
                        onChange={(e) => {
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
                            isDisabled={data1?.length > 0 ? true : false}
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
                              setSelectedSeason({ label: "", value: "" });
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
                            // isDisabled={data1?.length > 0 ? true : false}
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
                              // isDisabled={data1?.length > 0 ? true : false}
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
                                loadColorOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.label,
                                  0
                                )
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
                            // isDisabled={data1?.length > 0 ? true : false}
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
                          setGatePass(e.target.value);
                          // setIsSubmitDisabled(false);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Req No:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle1}
                        name="reqNo"
                        id="reqNo"
                        value={hoReqNo}
                        onChange={(e) => {
                          setHoReqNo(e.target.value);
                        }}
                        // ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Vehicle No:</label>
                    </div>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="nameoftoid"
                        defaultValue={{
                          value: selectedVehicleNo.value
                            ? selectedVehicleNo.value
                            : "",
                          label: selectedVehicleNo.label
                            ? selectedVehicleNo.label
                            : "",
                        }}
                        render={({ onChange, value, label, name, ref }) => (
                          <Autocomplete
                            // readOnly={isReadOnly}
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedVehicleNo.value
                                ? selectedVehicleNo.value
                                : "",
                              label: selectedVehicleNo.label
                                ? selectedVehicleNo.label
                                : "",
                            }}
                            options={VehicleNoOption || []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, value) => {
                              if (e) {
                                e.preventDefault();
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;

                                setSelectedVehicleNo({
                                  label: dddd,
                                  value: dddd,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (e) {
                                loadVehicleNoOption(value);
                                if (value !== "") {
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;
                                  setSelectedVehicleNo({
                                    label: dddd,
                                    value: dddd,
                                  });
                                }
                              }
                            }}
                            style={{
                              // width: auto,
                              background: "white",
                              color: "black",
                              // fontWeight: 300,
                            }}
                            renderInput={(params) => (
                              <TextField
                                // type="number"
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Name of Carrier/Driver:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="addressid"
                        defaultValue={{
                          value: selectedDriverName.value
                            ? selectedDriverName.value
                            : "",
                          label: selectedDriverName.label
                            ? selectedDriverName.label
                            : "",
                        }}
                        render={({ onChange, value, label, name, ref }) => (
                          <Autocomplete
                            // readOnly={isReadOnly}
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedDriverName.value
                                ? selectedDriverName.value
                                : "",
                              label: selectedDriverName.label
                                ? selectedDriverName.label
                                : "",
                            }}
                            options={DriverNameOption ? DriverNameOption : []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, value) => {
                              if (e) {
                                e.preventDefault();
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;

                                setSelectedDriverName({
                                  label: dddd,
                                  value: dddd,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (e) {
                                loadDriverNameOption(value);
                                if (value !== "") {
                                  var dddd =
                                    e.target.value === 0
                                      ? e.target.innerText
                                      : e.target.value;
                                  setSelectedDriverName({
                                    label: dddd,
                                    value: dddd,
                                  });
                                }
                              }
                            }}
                            style={{
                              // width: auto,
                              background: "white",
                              color: "black",
                              // fontWeight: 300,
                            }}
                            renderInput={(params) => (
                              <TextField
                                // type="number"
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Mobile:</label>
                    </div>
                    <div className="col-md-7 pb-0">
                      <input
                        type="text"
                        style={inputStyle1}
                        name="DriverMobile"
                        value={DriverMobile}
                        onChange={(e) => {
                          setDriverMobile(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Lock Number:</label>
                    </div>
                    <div className="col-md-7 pb-0">
                      <input
                        type="text"
                        style={inputStyle1}
                        name="VehicleLockNo"
                        value={VehicleLockNo}
                        onChange={(e) => {
                          setVehicleLockNo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Total Carton:</label>
                    </div>
                    <div className="col-md-7 pb-0">
                      <input
                        type="number"
                        style={inputStyle1}
                        name="totalCarton"
                        value={totalCarton}
                        onChange={(e) => {
                          setTotalCarton(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Requisition By:</label>
                    </div>
                    <div className="col-md-7 pb-0">
                      <textarea
                        rows="3"
                        // type="number"
                        style={inputStyle2}
                        name="requisitionBy"
                        value={requisitionBy}
                        onChange={(e) => {
                          setRequisitionBy(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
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
                      <div className="col-lg-3">
                        <div className="d-flex flex-column bg-warning">
                          <label className="control-label text-center">
                            Total Taken Qty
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
                            value={totalTakenQtyAddedList}
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <ul className="list-inline m-0">
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-info ml-3"
                              onClick={() => {
                                loadData();
                              }}
                              style={{ borderRadius: "4px" }}
                            >
                              <i className="fa fa-search"> </i>
                              Find
                            </button>
                          </li>
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-danger ml-3"
                              onClick={resetForm}
                              style={{ borderRadius: "4px" }}
                            >
                              <i className="fa fa-repeat"> </i>
                              Reset
                            </button>
                          </li>
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-info"
                              onClick={backToList}
                              style={{ borderRadius: "4px" }}
                            >
                              <i className="fa fa-arrow-left"> </i>
                              Back
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />

        {data.length > 0 && (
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
        )}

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
                  actionsColumnIndex: 0,
                  addRowPosition: "last",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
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
                      style={{ borderRadius: "4px" }}
                      onClick={(e) => {
                        setIsSubmitDisabled(true);
                        postAllData();
                      }}
                      disabled={isSubmitDisabled}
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
