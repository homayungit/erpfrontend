import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import { Hidden } from "@material-ui/core";
import $ from "jquery";
import { forEach } from "lodash";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function SendToWashEdit() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle2 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "white",
    backgroundColor: "black",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const { Id } = useParams();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  // first part

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [orderGroupOption, setOrderGroupOption] = useState(null);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [bulkOrderGroup, setBulkOrderGroup] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: 0,
  });
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

  const [finalData, setFinalData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);

  //second part
  const [totalSendToWash, setTotalSendToWash] = useState(0);
  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });

  const [statusOption, setStatusOption] = useState([
    { label: "Bulk", value: 1 },
    { label: "Sample", value: 2 },
    { label: "Re Wash", value: 3 },
  ]);
  const [selectedStatus, setSelectedStatus] = useState({
    label: "Bulk",
    value: 1,
  });

  const [bulkSend, setBulkSend] = useState(0);
  const [sampleSend, setSampleSend] = useState(0);
  const [reSend, setReSend] = useState(0);

  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
    stcode: "",
    hscode: "",
    bitemcode: "",
    itemname: "",
    remarks: "",
  });

  const [itemColorData, setItemColorData] = useState([]);
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });

  const [itemGMTData, setItemGMTData] = useState(0);
  const [selectedItemGMT, setSelectedItemGMT] = useState({
    label: "",
    value: 0,
  });

  const [orderQty, setOrderQty] = useState(null);
  const [operation, setOperation] = useState("");
  const [cuttingQty, setCuttingQty] = useState(null);
  const [totalCuttingQty, setTotalCuttingQty] = useState(null);
  const [totalCuttingQtyCal, setTotalCuttingQtyCal] = useState(null);
  const [balanceQty, setBalanceQty] = useState(null);
  const [requisiNo, setRequisiNo] = useState(null);
  const [manRequisiNo, setManRequisiNo] = useState(null);

  const [checkValidated, setCheckValidated] = useState(false);
  const [consignmentNo, setConsignmentNo] = useState(null);
  const [patternNo, setPatternNo] = useState(null);

  // -------------
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [departmentOption, setDepartmentOption] = useState();
  const [selectedDepartment, setSelectedDepartment] = useState({
    label: "",
    value: 0,
  });

  const [refPersonOption, setRefPersonOption] = useState();
  const [selectedRefPerson, setSelectedRefPerson] = useState({
    label: "",
    value: 0,
  });

  const [washOption, setWashOption] = useState([]);
  const [selectedWash, setSelectedWash] = useState([]);
  const [bulkWash, setBulkWash] = useState("0");
  const [bulkWashLabel, setBulkWashLabel] = useState("0");

  const [factoryOption, setFactoryOption] = useState();
  const [selectedFactory, setSelectedFactory] = useState({
    value: 0,
    label: "",
    address: "",
    contactperson: "",
    contactno: "",
    email: "",
  });

  const [challanNo, setChallanNo] = useState(null);
  const [through, setThrough] = useState(null);
  const [gatePassNo, setGatePassNo] = useState(null);
  const [minusVal, setMinusVal] = useState(null);
  // ---------------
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
  const [LicenseNo, setLicenseNo] = useState();
  const [data, setData] = useState([]);

  useEffect(() => {
    GetByID(0);
    loadBuyerOptions();
    loadItemGroupOptions();

    onChangeValidateFn();
    loadFloorId();
    loadCompany();
    loadDepartment();
    loadSampleType();
  }, []);

  const loadVehicleNoOption = (value) => {
    const param = value || "0";
    instance
      .post(`SendToWash/get_vehicle_no/${encodeURIComponent(param)}`)
      .then((res) => {
        setVehicleNoOption(res.data.res);
      });
  };

  const loadDriverNameOption = (value) => {
    const param = value || "0";
    instance
      .post(`SendToWash/get_driver_name/${encodeURIComponent(param)}`)
      .then((res) => {
        setDriverNameOption(res.data.res);
      });
  };

  const handleSelectChange = (row) => {
    //   debugger
    //   var totalQty = 0;
    //  if( row.length>0){
    //     row.forEach((element) => {
    //       debugger;
    //       if (element.tableData.checked == true) {
    //         totalQty = ((totalSendToWash + parseInt(element.SendToWash?element.SendToWash:0)) -  parseInt(element.SendQty));
    //         // totalQty += parseInt(element.SendToWash);
    //       }
    //     });
    //     setTotalSendToWash(Math.ceil(totalQty));
    //   }else{
    //     setTotalSendToWash(totalSendToWash);
    //   }
  };

  const loadSampleType = () => {
    return instance.post("MerchantSample/get_sample_type").then((res) => {
      //console.log(res.data.res);
      setSampleTypeOption(res.data.res);
    });
  };

  const loadDepartment = () => {
    instance.post(`SendToWash/get_all_departments`).then((res) => {
      setDepartmentOption(res.data.res);
      // setSelectedDepartment({label:res.data.res[36].label, value:res.data.res[36].value});
      // loadRefPerson(res.data.res[36].value);
    });
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadBuyerNominatedFactory = (buyer) => {
    // debugger
    //   setFactoryOption([]);
    //   setSelectedFactory({ value: 0, label: '', address: '', contactperson: '', contactno:'', email:'' });
    instance
      .post(
        `SendToWash/get_all_BuyerNominated_factory/${encodeURIComponent(buyer)}`
      )
      .then((res) => setFactoryOption(res.data.res));
  };
  const loadWashType = (value) => {
    debugger;
    var washCompanyId = value;
    instance
      .post(
        `SendToWash/get_washType_by_WashCompany/${encodeURIComponent(
          washCompanyId
        )}`
      )
      .then((res) => setWashOption(res.data.res));
  };

  const loadRefPerson = (departmentid) => {
    instance
      .post(
        `SendToWash/get_all_user_by_department/${encodeURIComponent(
          departmentid
        )}`
      )
      .then((res) => setRefPersonOption(res.data.res));
  };

  const GetByID = async (status) => {
    debugger;
    if (Id > 0) {
      if (status == 1) {
        instance
          .post(
            `SendToWash/get_ppc_output_for_wash_by_id/${encodeURIComponent(Id)}`
          )
          .then((rlt) => {
            var result = JSON.parse(rlt.data.res);
            if (result) {
              setData(result);
              setBulkSend(1);
              setSampleSend(0);
              setReSend(0);

              setOperation(result[0].operation);
              setSelectedBuyer({
                label: result[0].buyer,
                value: result[0].buyerid,
              });
              setSelectedSeason({
                label: result[0].season,
                value: result[0].seasonid,
              });
              setSelectedStyle({
                label: result[0].style,
                value: result[0].styleid,
              });
              setSelectedFactory({
                label: result[0].WashCompany,
                value: result[0].WashCompanyId,
              });
              setSelectedDepartment({
                label: result[0].DepartmentName,
                value: result[0].RefDepartment,
              });
              setSelectedRefPerson({
                label: result[0].refUser,
                value: result[0].RefPersonId,
              });
              setThrough(result[0].Through);
              setBulkWashLabel(result[0].WashType);
              setGatePassNo(result[0].gatepassno);
              setSelectedCompany({
                label: result[0].companyname,
                value: result[0].CompanyId,
              });
              setChallanNo(result[0].ChallanNo);

              setSelectedVehicleNo({
                label: result[0].VehicleNo,
                value: result[0].VehicleNo,
              });
              setSelectedDriverName({
                label: result[0].DriverName,
                value: result[0].DriverName,
              });
              setDriverMobile(result[0].DriverMobile);
              setLicenseNo(result[0].LicenseNo);

              setFromDate(result[0].SendDate);
              loadBuyerNominatedFactory(result[0].buyerid);
              loadRefPerson(result[0].RefDepartment);
              // setTotalSendToWash(result[0].TotalSent)

              var total = 0;
              result.map((a) => {
                if (a.detailsid > 0) {
                  total = total + a.SendQty;
                }
              });
              setTotalSendToWash(total);
            } else {
              setBulkSend(0);
              setSampleSend(0);
              setReSend(0);
              toast.warn("No Data Found");
            }
          });
      } else if (status == 2) {
        instance
          .post(
            `SendToWash/get_ppc_output_for_wash_by_sample_id/${encodeURIComponent(
              Id
            )}`
          )
          .then((rlt) => {
            var result = JSON.parse(rlt.data.res);
            if (result) {
              setData(result);
              setBulkSend(0);
              setSampleSend(1);
              setReSend(0);

              var total = 0;
              result.map((a) => {
                if (a.detailsid > 0) {
                  total = total + a.SendQty;
                }
              });
              setTotalSendToWash(total);
            } else {
              setBulkSend(0);
              setSampleSend(0);
              setReSend(0);
              toast.warn("No Data Found");
            }
          });
      } else if (status == 3) {
        instance
          .post(
            `SendToWash/get_ppc_output_for_wash_resend_id/${encodeURIComponent(
              Id
            )}`
          )
          .then((rlt) => {
            var result = JSON.parse(rlt.data.res);
            if (result) {
              setData(result);
              setBulkSend(0);
              setSampleSend(0);
              setReSend(1);

              var total = 0;
              result.map((a) => {
                if (a.detailsid > 0) {
                  total = total + a.SendQty;
                }
              });
              setTotalSendToWash(total);
            } else {
              setBulkSend(0);
              setSampleSend(0);
              setReSend(0);
              toast.warn("No Data Found");
            }
          });
      }
    } else {
      backToList();
    }
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const getinventorydata = () => {
    setData([]);

    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.label &&
      selectedFloorId.value &&
      orderQty > 0 &&
      bulkPO != "0" &&
      bulkModel != "0"
    ) {
      get_cutfabric_reqNo();

      instance
        .post(
          `Grn/get_inventory_for_requisition/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.label
          )}/${encodeURIComponent(bulkPO)}/${encodeURIComponent(
            bulkModel
          )}/${encodeURIComponent(bulkBuyDateLabel)}/${
            selectedFloorId.value == ""
              ? encodeURIComponent("0")
              : encodeURIComponent(selectedFloorId.value)
          }`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
          } else {
            toast.warn("No Data Found");
          }

          // if (result != null) {
          //   result.forEach(function(item, i)
          //   {
          //       result[i].cuttingQty = orderQty;

          //   });
          //   setData(result);

          // }else{
          //   toast.warning("No Data Found")
          // }
        });
    } else {
      toast.warning("Please Enter all the required fields");
      setSelectedItemGroup({ label: "", value: "" });
    }
  };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(
        `Grn/get_buydate/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
      )
      .then((res) => setBuyDateOption(res.data.res));

    setData([]);
  };

  const handleChangeOrderPo = (styleValue, ordergroupValue, poVal) => {
    debugger;

    setSelectedModel([]);
    setBulkModel("0");

    instance
      .post(
        `Grn/get_gmt_size_for_model/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          styleValue
        )}/${
          ordergroupValue == ""
            ? encodeURIComponent("0")
            : encodeURIComponent(ordergroupValue)
        }/${poVal == "" ? encodeURIComponent("0") : encodeURIComponent(poVal)}`
      )
      .then((res) => setModelOption(res.data.res));
  };

  const handleChangeOrderGMT = (style, po, color, buydate) => {
    debugger;

    // setBuyDateOption(null);

    instance
      .post(
        `Grn/get_orderqty_for_requisition/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(buydate)}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setOrderQty(res.data.res == null ? 0 : result[0].orderQty);
        //  setCuttingQty(res.data.res== null?0:result[0].orderQty);
        setCuttingQty(null);
        setTotalCuttingQty(res.data.res == null ? null : result[0].totalCut);
        setTotalCuttingQtyCal(res.data.res == null ? null : result[0].totalCut);
        setBalanceQty(
          res.data.res == null ? null : result[0].orderQty - result[0].totalCut
        );
      });
  };

  const get_cutfabric_reqNo = () => {
    debugger;
    if (selectedBuyer.value && selectedSeason.value && selectedStyle.label) {
      instance
        .post(
          `Grn/get_cutfabric_reqNo/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.label
          )}/${encodeURIComponent(bulkPO)}/${encodeURIComponent(
            bulkModel
          )}/${encodeURIComponent(bulkBuyDateLabel)}/${
            selectedFloorId.value == ""
              ? encodeURIComponent("0")
              : encodeURIComponent(selectedFloorId.value)
          }`
        )
        .then((res) => {
          var result = res.data.res[0].label;
          setRequisiNo(result);
        });
    }
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle([]);
    // setStyleOption(null);
    setSelectedPO([]);
    setPOOption(null);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedPO([]);
    setSelectedModel([]);
    setModelOption(null);
    setSelectedBuyDate([]);
    setBuyDateOption(null);
    setOrderQty(null);
    setCuttingQty(null);
    setTotalCuttingQty(null);
    setBalanceQty(null);
    setRequisiNo("");
    setManRequisiNo("");
    setSelectedOrderGroup([]);
    setOrderGroupOption(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/GetDropDownOrderGroup/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOrderGroupOption(res.data.res));
  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue) => {
    debugger;
    instance
      .post(
        `Common/GetDropDownPOByStore/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          styleValue
        )}/${encodeURIComponent(ordergroupValue)}`
      )
      .then((res) => setPOOption(res.data.res));
  };

  const handleChangeOrderQty = (seasonid, styleIdGrp, orderGpGrp, poValue) => {
    // instance
    //   .post(
    //     `Common/GetDropDownOrderQuantityByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setOrderQty(res.data));
    // instance
    //   .post(
    //     `Common/GetDropDownGMTSizeByStore/${selectedBuyer.value}/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}`
    //   )
    //   .then((res) => setItemGMTData(res.data.res));
    // setSelectedItemGMT({ label: "", value: 0 });
  };

  const loadItemGroupOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
  };
  const loadItemCategoryOptions = (e) => {
    instance
      .post(`Common/GetDropDownItemCategory/${encodeURIComponent(e)}`)
      .then((res) => {
        setItemCategoryData(res.data.res);
      });
    setItemData([]);
    setSelectedItemCategory({ label: "", value: 0 });
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };
  const loadItemOptions = (e) => {
    instance
      .post(`Common/GetDropDownItemForStore/${encodeURIComponent(e)}`)
      .then((res) => setItemData(res.data.res));
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
    });
  };

  // const initialLoadOptions = () => {
  //   instance
  //     .post("Common/GetDropDownLayCutFabricColor")
  //     .then((res) => setItemColorData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemSupplier")
  //     .then((res) => setSupplierData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemUOM")
  //     .then((res) => setItemUOMData(res.data.res));
  //   instance
  //     .post("Common/GetDropDownItemBrand")
  //     .then((res) => setItemBrandData(res.data.res));
  // };

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Status",
      field: "washstatus",
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "Item",
      field: "item",
    },
    {
      title: "Po",
      field: "Po",
    },

    {
      title: "Color",
      field: "Color",
    },

    // {
    //   title: "Size",
    //   field: "Size",
    // },

    {
      title: "Production Qty",
      field: "ProductionQty",
    },

    // {
    //   title: "Sent To Wash",
    //   field: "SendQty",
    // },
    {
      title: "Available",
      field: "available",
    },

    {
      title: "Send Qty",

      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            // style={inputStyle2}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.SendToWash}
            onChange={(e) => {
              debugger;
              //var totalissueQty = 0;
              // debugger;
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value) > parseFloat(props.available)
                // || parseInt(value) < 0
              ) {
                setTotalSendToWash(
                  totalSendToWash +
                    parseInt(props.available) -
                    parseInt(props.SendToWash == null ? 0 : props.SendToWash)
                );
                props.SendToWash = parseFloat(checkBalance);
                e.target.value = parseFloat(checkBalance);
                // props.bundlesize = 0;
                props.totalbundle = 0;
                props.loosepcs = 0;
                setData((data) => [...data]);

                toast.error("send qty cannot be greater than available qty");
              } else {
                debugger;
                if (props.tableData.checked == true) {
                  setTotalSendToWash(
                    totalSendToWash +
                      parseInt(
                        e.target.value == "" || e.target.value == null
                          ? 0
                          : e.target.value
                      ) -
                      parseInt(props.SendToWash ? props.SendToWash : 0)
                  );
                  // props.availableBalance =  (parseFloat(props.requiredQty) - (parseFloat(props.totalYdsIssue) + parseFloat(e.target.value ==''|| e.target.value== null?0:e.target.value))).toFixed(2)
                  props.SendToWash = parseInt(e.target.value);
                  // props.bundlesize = 0;
                  // props.totalbundle = 0;
                  // props.loosepcs = 0;
                  props.totalbundle = Math.floor(
                    e.target.value / parseInt(props.bundlesize)
                  );
                  props.loosepcs =
                    Math.floor(e.target.value) % parseInt(props.bundlesize);
                  setData((data) => [...data]);
                } else {
                  //  props.SendToWash = 0;
                  e.target.value = 0;

                  toast.error("Please select the row");
                }
              }
            }}
          />
        );
      },
    },
    {
      title: "Bundle Pcs",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            key={props.sl}
            style={inputStyle}
            defaultValue={props.bundlesize}
            value={props.bundlesize}
            onChange={(e) => {
              debugger;
              //var totalissueQty = 0;
              // debugger;
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              // if (
              //   parseFloat(value) > parseFloat(props.available)

              // ) {

              //   toast.error(
              //     "Issue yds cannot be greater than available yds"
              //   );
              // } else {

              // setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.SendToWash?props.SendToWash:0));
              props.bundlesize = parseInt(e.target.value);
              props.totalbundle = Math.floor(
                props.SendToWash / parseInt(e.target.value)
              );
              props.loosepcs =
                Math.floor(props.SendToWash) % parseInt(e.target.value);
              setData((data) => [...data]);
              // }
            }}
          />
        );
      },
    },
    {
      title: "Total Bundle",
      field: "totalbundle",
    },
    {
      title: "Loose Pcs",
      field: "loosepcs",
    },
    {
      title: "Comments",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            key={props.sl}
            style={inputStyle}
            onChange={(e) => {
              props.comments = e.target.value;
            }}
          />
        );
      },
    },
    // {
    //   title: "Ship Date",
    //   field: "ShipDate",
    // },
    // {
    //   title: "Buy Date",
    //   field: "BuyDate",
    // },
    // {
    //   title: "Destination Place",
    //   field: "DestinationPlace",
    // },
    // {
    //   title: "Item Number",
    //   field: "ItemNumber",
    // },
    // {
    //   title: "SetCode",
    //   field: "SetCode",
    // },
    // {
    //   title: "ProtoNo",
    //   field: "ProtoNo",
    // },
  ];

  var columnsSample = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Status",
      field: "washstatus",
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "Item",
      field: "item",
    },
    {
      title: "Po",
      field: "Po",
    },

    {
      title: "Color",
      field: "Color",
    },

    // {
    //   title: "Size",
    //   field: "Size",
    // },

    {
      title: "Production Qty",
      field: "ProductionQty",
    },

    {
      title: "Sent To Wash",
      field: "SendQty",
    },
    {
      title: "Available",
      field: "available",
    },

    {
      title: "Send Qty",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            key={props.sl}
            style={inputStyle}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.SendToWash}
            onChange={(e) => {
              debugger;
              //var totalissueQty = 0;
              // debugger;
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value) > parseFloat(props.available)
                // || parseInt(value) < 0
              ) {
                setTotalSendToWash(
                  totalSendToWash +
                    parseInt(props.available) -
                    parseInt(props.SendToWash == null ? 0 : props.SendToWash)
                );
                props.SendToWash = parseFloat(checkBalance);
                e.target.value = parseFloat(checkBalance);
                props.bundlesize = 0;
                props.totalbundle = 0;
                props.loosepcs = 0;
                setData((data) => [...data]);

                toast.error("Issue yds cannot be greater than available yds");
              } else {
                setTotalSendToWash(
                  totalSendToWash +
                    parseInt(
                      e.target.value == "" || e.target.value == null
                        ? 0
                        : e.target.value
                    ) -
                    parseInt(props.SendToWash ? props.SendToWash : 0)
                );
                // props.availableBalance =  (parseFloat(props.requiredQty) - (parseFloat(props.totalYdsIssue) + parseFloat(e.target.value ==''|| e.target.value== null?0:e.target.value))).toFixed(2)
                props.SendToWash = parseInt(e.target.value);
                // props.bundlesize = 0;
                // props.totalbundle = 0;
                // props.loosepcs = 0;
                props.totalbundle = Math.floor(
                  e.target.value / parseInt(props.bundlesize)
                );
                props.loosepcs =
                  Math.floor(e.target.value) % parseInt(props.bundlesize);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "Bundle Pcs",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            key={props.sl}
            style={inputStyle}
            defaultValue={props.bundlesize}
            onChange={(e) => {
              debugger;
              //var totalissueQty = 0;
              // debugger;
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value) > parseFloat(props.available)
                // || parseInt(value) < 0
              ) {
                toast.error("Issue yds cannot be greater than available yds");
              } else {
                // setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.SendToWash?props.SendToWash:0));
                props.bundlesize = parseInt(e.target.value);
                props.totalbundle = Math.floor(
                  props.SendToWash / parseInt(e.target.value)
                );
                props.loosepcs =
                  Math.floor(props.SendToWash) % parseInt(e.target.value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Total Bundle",
      field: "totalbundle",
    },
    {
      title: "Loose Pcs",
      field: "loosepcs",
    },

    {
      title: "Comments",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            key={props.sl}
            style={inputStyle}
            onChange={(e) => {
              props.comments = e.target.value;
            }}
          />
        );
      },
    },
  ];

  var columnsReSend = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Status",
      field: "washstatus",
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "Item",
      field: "item",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Po",
      field: "Po",
    },
    {
      title: "Received Qty",
      field: "ReceivedQty",
    },

    {
      title: "Re-Wash To Wash",
      field: "ReSendQty",
    },
    {
      title: "Available",
      field: "available",
    },

    {
      title: "Send Qty",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            key={props.sl}
            style={inputStyle}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.SendToWash}
            onChange={(e) => {
              debugger;
              //var totalissueQty = 0;
              // debugger;
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value) > parseFloat(props.available)
                // || parseInt(value) < 0
              ) {
                setTotalSendToWash(
                  totalSendToWash +
                    parseInt(props.available) -
                    parseInt(props.SendToWash == null ? 0 : props.SendToWash)
                );
                props.SendToWash = parseFloat(checkBalance);
                e.target.value = parseFloat(checkBalance);
                props.bundlesize = 0;
                props.totalbundle = 0;
                props.loosepcs = 0;
                setData((data) => [...data]);

                toast.error("Issue yds cannot be greater than available yds");
              } else {
                setTotalSendToWash(
                  totalSendToWash +
                    parseInt(
                      e.target.value == "" || e.target.value == null
                        ? 0
                        : e.target.value
                    ) -
                    parseInt(props.SendToWash ? props.SendToWash : 0)
                );
                // props.availableBalance =  (parseFloat(props.requiredQty) - (parseFloat(props.totalYdsIssue) + parseFloat(e.target.value ==''|| e.target.value== null?0:e.target.value))).toFixed(2)
                props.SendToWash = parseInt(e.target.value);
                props.totalbundle = Math.floor(
                  e.target.value / parseInt(props.bundlesize)
                );
                props.loosepcs =
                  Math.floor(e.target.value) % parseInt(props.bundlesize);
                // props.bundlesize = 0;
                // props.totalbundle = 0;
                // props.loosepcs = 0;
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "Bundle Pcs",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            key={props.sl}
            style={inputStyle}
            defaultValue={props.bundlesize}
            value={props.bundlesize}
            onChange={(e) => {
              debugger;
              //var totalissueQty = 0;
              // debugger;
              var checkBalance = props.available;

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              var total = 0;

              if (
                parseFloat(value) > parseFloat(props.available)
                // || parseInt(value) < 0
              ) {
                toast.error("Issue yds cannot be greater than available yds");
              } else {
                // setTotalSendToWash((totalSendToWash + parseInt(e.target.value==''|| e.target.value == null?0:e.target.value)) - parseInt(props.SendToWash?props.SendToWash:0));
                props.bundlesize = parseInt(e.target.value);
                props.totalbundle = Math.floor(
                  props.SendToWash / parseInt(e.target.value)
                );
                props.loosepcs =
                  Math.floor(props.SendToWash) % parseInt(e.target.value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Total Bundle",
      field: "totalbundle",
    },
    {
      title: "Loose Pcs",
      field: "loosepcs",
    },

    {
      title: "Comments",
      // field: "cuttingQty",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            key={props.sl}
            style={inputStyle}
            onChange={(e) => {
              props.comments = e.target.value;
            }}
          />
        );
      },
    },
  ];

  const resetForm = () => {
    setData([]);
    setManRequisiNo("");
    setRequisiNo("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption(null);
    setSelectedSeason({ label: "", value: 0 });

    setSelectedStyle({ label: "", value: 0 });
    setSelectedStyle([]);
    setTotalSendToWash(0);
    setPOOption([]);
    setSelectedPO(null);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);
    setBuyDateOption([]);
    setBulkBuyDate("0");
    setSelectedBuyDate([]);
    setSelectedFloorId({ label: "", value: 0 });
    setFromDate(null);

    setSelectedItemGroup({ label: "", value: 0 });
    setOrderQty(0);
    setCuttingQty(0);
    setTotalCuttingQty(0);
    setBalanceQty(0);

    // setCheckValidated(false);
  };
  const addItemFn = () => {
    debugger;
    var Sizelist = [];
    data.forEach((element) => {
      if (element.tableData.checked == true) {
        Sizelist.push(element);
      }
    });

    setSelectedFinalList(Sizelist);
    // setGmtSizeModalSetup(false);

    if (Sizelist.length > 0) {
      var listItem = [];
      Sizelist.forEach((element) => {
        if (element.consumption > 0)
          finalData.push({
            id: data.length + 1,
            RequirementSheetDetailId: element.RequirementSheetDetailId,
            itemid: element.ItemId,
            itemname: element.itemname,
            pdmcode: element.pdmcode,
            itemdescription: selectedItem.remarks,
            itemcolorname: element.itemcolorname,
            remarks: "",
            cuttingQty: element.cuttingQty,
            consumption: element.consumption,
            requiredQty: element.requiredQty,
            active: 1,
            comments: "",
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
      });

      listItem = [];
      setSelectedFinalList([]);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...finalData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setFinalData([...dataDelete]);
    resolve();
  };

  const onChangeValidateFn = (
    buyerVal,
    seasonVal,
    itemGroupVal,
    itemCategoryVal,
    itemVal,
    itemColorVal,
    supplierVal,
    itemUOMVal,
    consumptionVal
  ) => {
    //console.log(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
    //selectedSupplier.value,selectedItemUOM.value,orderQty,consumption)
    if (
      buyerVal > 0 &&
      seasonVal > 0 &&
      itemGroupVal > 0 &&
      itemCategoryVal > 0 &&
      itemVal > 0 &&
      itemColorVal > 0 &&
      supplierVal > 0 &&
      itemUOMVal > 0 &&
      orderQty > 0 &&
      consumptionVal > 0
    ) {
      setCheckValidated(true);
    } else {
      setCheckValidated(false);
    }
  };

  const postSaveFn = (masterData) => {
    debugger;
    if (parseInt(totalSendToWash) > 0) {
      var DetailArray = [];
      var ResendArray = [];

      if (data.length > 0) {
        data.forEach((elem) => {
          if (
            parseInt(elem.SendToWash) > 0 &&
            elem.tableData.checked == true &&
            (elem.washstatus == "Bulk" || elem.washstatus == "Sample") &&
            parseInt(elem.bundlesize) > 0
          ) {
            DetailArray.push({
              id: elem.detailsid,
              sendtomasterid: elem.id,
              seasonid: elem.seasonid,
              styleid: elem.styleid,
              washstatus: elem.washstatus,
              washrate: 0.0,
              washtype: bulkWashLabel,
              pono: elem.Po,
              color: elem.Color,
              size: elem.Size,
              shipdate: elem.ShipDate ? elem.ShipDate : null,
              buydate: elem.BuyDate ? elem.BuyDate : null,
              protono: elem.ProtoNo,
              setcode: elem.SetCode ? elem.SetCode : null,
              destinationplace: elem.DestinationPlace,
              deliveryplace: elem.DeliveryPlace,
              itemnumber: elem.ItemNumber,
              sendqty: elem.SendToWash,
              active: 1,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
              comments: elem.comments,
              sampletype: elem.sampletype,
              bundlesize: elem.bundlesize,
              loosepcs: elem.loosepcs,
              totalbundle: elem.totalbundle,
            });
          } else if (
            parseInt(elem.SendToWash) > 0 &&
            elem.tableData.checked == true &&
            elem.washstatus == "Re Wash" &&
            parseInt(elem.bundlesize) > 0
          ) {
            ResendArray.push({
              id: elem.detailsid,
              sendtomasterid: elem.id,
              seasonid: elem.seasonid,
              styleid: elem.styleid,
              washstatus: elem.washstatus,
              washrate: 0.0,
              washtype: bulkWashLabel,
              color: elem.Color,
              resendqty: elem.SendToWash,
              totalbundle: elem.totalbundle,
              bundlesize: elem.bundlesize,
              loosepcs: elem.loosepcs,
              active: 1,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
              comments: elem.comments,
            });
          }
        });
      }

      const masterData = {};
      masterData.id = Id;
      masterData.companyid = selectedCompany.value;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.washcompanyid = selectedFactory.value;
      masterData.gatepassno = gatePassNo;
      masterData.challanno = challanNo;
      masterData.senddate = fromdate;
      masterData.refdepartment = selectedDepartment.value;
      masterData.refpersonid = selectedRefPerson.value;
      masterData.through = through;
      masterData.washtype = bulkWashLabel;
      masterData.washrate = 0.0;
      masterData.isclosed = 0;
      masterData.active = 1;
      masterData.smptypeid = selectedSampleType.value;
      masterData.detaildata = DetailArray;
      masterData.resenddata = ResendArray;

      masterData.vehicleno = selectedVehicleNo.label;
      masterData.drivername = selectedDriverName.label;
      masterData.drivermobile = DriverMobile;
      masterData.licenseno = LicenseNo;

      const master = { ...masterData, ...globalValue };

      if (DetailArray.length > 0 || ResendArray.length > 0) {
        instance
          .post("SendToWash/CreateUpdateMaster", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);

            if (parseInt(vMasterId)) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                resetForm();
                backToList();
              }, 1500);
            } else {
              toast.error(`Data not saved`);
            }
          });
      } else {
        toast.error("Please select from the list.");
      }
    } else {
      // setSubmitBtnEnDis(false);
      toast.error(
        `Data Not Saved, Please select all the required fields and input Qty`
      );
    }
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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Company:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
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
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Gate Pass No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="gatePassNo"
                    value={gatePassNo}
                    ref={register}
                    onChange={(e) => {
                      setGatePassNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Challan No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="challanNo"
                    value={challanNo}
                    ref={register}
                    onChange={(e) => {
                      setChallanNo(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Send Date: </label>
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
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          // loadBuyerNominatedFactory(e.value);
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={data.length > 0 && true}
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
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(e.value);

                            handleChangeOrderQty(e.value, "0", "0", "0");
                            onChangeValidateFn(
                              selectedBuyer.value,
                              e.value,
                              0,
                              selectedItemCategory.value,
                              selectedItem.value,
                              selectedItemColor.value
                            );
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeStyle(
                              e.value
                            );
                    
                          
                            handleChangeOrderGroup(e.value, "0");
                            handleChangeOrderPo(e.value, "0", "0");
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Wash Company:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={factoryOption}
                        onChange={(e) => {
                          loadWashType(e.value);
                          setSelectedFactory({
                            value: e.value,
                            label: e.label,
                            address: e.address,
                            contactperson: e.contactperson,
                            contactno: e.contactno,
                            email: e.email,
                          });
                        }}
                        value={{
                          value: selectedFactory.value,
                          label: selectedFactory.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Wash Type:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="bulkWashLabel"
                    min="0"
                    step="1"
                    value={bulkWashLabel}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>

          {selectedFactory.address && (
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Company Address:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="orderqty"
                      min="0"
                      step="1"
                      value={selectedFactory.address}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Contact Person:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      // autocomplete="off"
                      type="number"
                      style={inputStyle}
                      // name="cuttingQty"
                      // min="0"
                      // step="1"
                      value={selectedFactory.contactperson}
                      // defaultValue={cuttingQty}
                      // ref={register}
                      //  onWheel={(e) => e.target.blur()}
                      onChange={(e) => {}}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Mobile:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      autocomplete="off"
                      type="number"
                      style={inputStyle}
                      name="totalCuttingQty"
                      min="0"
                      step="1"
                      value={selectedFactory.contactno}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Email:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="number"
                      style={inputStyle}
                      name="balanceQty"
                      min="0"
                      step="1"
                      value={selectedFactory.email}
                      ref={register}
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Ref. Department:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={departmentOption}
                        onChange={(e) => {
                          loadRefPerson(e.value);
                          setRefPersonOption([]);
                          setSelectedRefPerson({ label: "", value: 0 });

                          setSelectedDepartment({
                            value: e.value,
                            label: e.label,
                          });
                        }}
                        value={{
                          value: selectedDepartment.value,
                          label: selectedDepartment.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Ref. Person:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={refPersonOption}
                        onChange={(e) => {
                          setSelectedRefPerson({
                            value: e.value,
                            label: e.label,
                          });
                        }}
                        value={{
                          value: selectedRefPerson.value,
                          label: selectedRefPerson.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Through:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="through"
                    min="0"
                    step="1"
                    value={through}
                    onChange={(e) => {
                      setThrough(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Send Status:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={statusOption}
                        onChange={(e) => {
                          GetByID(e.value);
                          //  setData([]);
                          setSelectedStatus({
                            value: e.value,
                            label: e.label,
                          });
                        }}
                        value={{
                          value: selectedStatus.value,
                          label: selectedStatus.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Sample Type:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleTypeOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedSampleType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSampleType.value,
                          label: selectedSampleType.label,
                        }}
                      />
                    )}
                    name="sample type"
                    control={control}
                  />
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Wash Type:</label>
                </div>
                <div className="col-md-8">
                <input
                     readOnly
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="bulkWashLabel"
                    min="0"
                    step="1"
                    value={bulkWashLabel}
                   
                    ref={register}
                    
                  />
              
                </div>
              </div>
            </div> */}

            <div
              className="form-group col-md-3"
              style={{
                paddingTop: "7px",
                backgroundColor: "#e1bb66e0",
                color: "WHITE",
                fontWeight: "bolder",
                fontSize: "15px",
              }}
            >
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Sending Today :</label>
                </div>
                <div className="col-md-8 ">{totalSendToWash}</div>
              </div>
            </div>
            {/* <div className="form-group col-md-3" style={{paddingTop: "7px", backgroundColor: "#e1bb66e0",color: "WHITE",  fontWeight: "bolder", fontSize: "15px"}}>
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Selected Total :</label>
                </div>
                <div className="col-md-8 ">
                  {totalSendToWash}
                 
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-6">
              <div className="pull-right">
                {/* <button
                  className="btn btn-primary"
                  disabled={data && data.length > 0}
                  style={{ height: "30px", paddingTop: "5px" }}
                    onClick={getPoList}
                >
                  <i className="fa fa-search"> </i> Find
                </button> */}

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                {/* <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {data.length > 0 && bulkSend == 1 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={"Wash Sent List"}
                onSelectionChange={handleSelectChange}
                icons={tableIcons}
                data={data}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: true,
                  filtering: false,
                  exportButton: true,
                  exportAllData: true,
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

                  maxBodyHeight: 500,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>

          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              {" "}
              <div
                className="form-row"
                style={{
                  paddingTop: "5px",
                  backgroundColor: "#B6E2B6",
                }}
              >
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Vehicle No:</label>
                    </div>
                    <div className="col-md-8">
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
                    <div className="col-lg-8">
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
                            // disabled={
                            //   parseInt(editdata?.serial) > 0 ? true : false
                            // }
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
                                // setPo();
                                // setStyle();
                                // setColor();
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
                </div>{" "}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Mobile:</label>
                    </div>
                    <div className="col-md-8 pb-0">
                      <input
                        type="text"
                        style={inputStyle}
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
                      <label className="control-label">License No:</label>
                    </div>
                    <div className="col-md-8 pb-0">
                      <input
                        type="text"
                        style={inputStyle}
                        name="LicenseNo"
                        value={LicenseNo}
                        onChange={(e) => {
                          setLicenseNo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {data.length > 0 && sampleSend == 1 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columnsSample}
                title={"Wash Sent List"}
                onSelectionChange={handleSelectChange}
                icons={tableIcons}
                data={data}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: true,
                  filtering: false,
                  exportButton: true,
                  exportAllData: true,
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

                  maxBodyHeight: 500,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>

          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {data.length > 0 && reSend == 1 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columnsReSend}
                title={"Wash Sent List"}
                onSelectionChange={handleSelectChange}
                icons={tableIcons}
                data={data}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: true,
                  filtering: false,
                  exportButton: true,
                  exportAllData: true,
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

                  maxBodyHeight: 500,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>

          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default SendToWashEdit;
