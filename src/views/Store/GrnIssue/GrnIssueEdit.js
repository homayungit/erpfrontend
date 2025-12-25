import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnLabel,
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

function GrnIssueEdit() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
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
  const [isComplete, setIsComplete] = useState(0);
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

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

  const [finalData, setFinalData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);
  const [patternNo, setPatternNo] = useState(null);
  const [operation, setOperation] = useState("");
  //second part

  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });
  const [newData, setNewData] = useState([]);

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
  const [cuttingQty, setCuttingQty] = useState(null);
  const [totalCuttingQty, setTotalCuttingQty] = useState(null);
  const [totalCuttingQtyCal, setTotalCuttingQtyCal] = useState(null);
  const [balanceQty, setBalanceQty] = useState(null);
  const [requisiNo, setRequisiNo] = useState(null);
  const [manRequisiNo, setManRequisiNo] = useState(null);

  const [checkValidated, setCheckValidated] = useState(false);

  const [data, setData] = useState([]);

  useEffect(() => {
    GetByID();
    loadBuyerOptions();
    loadItemGroupOptions();

    onChangeValidateFn();

    loadFloorId();
  }, []);

  const GetByID = async () => {
    if (Id > 0) {
      instance
        .post(
          `CuttingRoomMagt/get_req_details_by_masterid_for_issue/${encodeURIComponent(
            Id
          )}/${encodeURIComponent("0")}`
        )
        .then((rlt) => {
          var result = JSON.parse(rlt.data.res);
          setData(result);
          setSelectedBuyer({ label: result[0].buyer, value: 0 });
          setSelectedSeason({ label: result[0].season, value: 0 });
          setSelectedStyle({ label: result[0].style, value: 0 });
          setSelectedPO({ label: result[0].PO, value: 0 });
          setSelectedModel({ label: result[0].Color, value: 0 });
          setSelectedBuyDate({ label: result[0].BuyDate, value: 0 });
          setSelectedFloorId({
            label: result[0].FloorName,
            value: result[0].FloorId,
          });
          setSelectedFloorId({
            label: result[0].FloorName,
            value: result[0].FloorId,
          });
          setOrderQty(result[0].orderQty);
          setCuttingQty(result[0].CutQty);
          setTotalCuttingQty(result[0].totalCuttingQty);
          setBalanceQty(result[0].balanceQty);
          setRequisiNo(result[0].RequisitionNo);
          setPatternNo(result[0].patternNo);
          setManRequisiNo(result[0].ManualReqNo);
          setIsComplete(result[0].isComplete);
          setFromDate(result[0].reqDate);
          setOperation(result[0].operation);

          // result.forEach((elecment)=>{
          //   debugger
          //   elecment.invoiceAndConsignment = JSON.parse(elecment.InvoiceDetails);

          //   setData((data)=>[elecment,...data])

          // })

          //   setMasterInfo(rlt.data);
          //   setStyleStore(rlt.data?rlt.data.styleid==''?'0':rlt.data.styleid:'0');
          //   setOrderGroupStore(rlt.data?rlt.data.ordergroup=='All Group'?'0':rlt.data.ordergroup:'0');
          //   setPOStore(rlt.data?rlt.data.pono=='All PO'?'0':rlt.data.pono:'0');

          // loadColor(rlt.data.buyerid);
          //   instance.post("Common/GetDropDownItemSupplier").then((res) => setSupplierData(res.data.res));
          //   instance.post("Common/GetDropDownItemUOM").then((res) => setItemUOMData(res.data.res));
        });
    } else {
      backToList();
    }
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const handelChangeProductionComplete = (e) => {
    if (e.target.checked == true) {
      setIsComplete(1);
    } else {
      setIsComplete(0);
    }
  };

  const handleChangeOrderPo = (styleValue, ordergroupValue, poVal) => {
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
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },

    {
      title: "Item Name",
      field: "itemname",
    },

    {
      title: "Item / PDM Code",
      field: "pdmcode",
    },

    // {
    //   title: "Item Color",
    //   field: "itemcolorname",
    // },

    {
      title: "Item Color",
      field: "itemcolorname",
    },

    {
      title: "Invoice & Consignment",
      field: "consignmentAndInvoice",
      width: "25%",
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="size"
            render={() => (
              <Select
                //  isMulti

                isClearable
                className="basic-multi-select"
                classNamePrefix="select"
                options={props.InvoiceDetails ? props.InvoiceDetails : []}
                components={animatedComponents}
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                onChange={(e) => {
                  if (e) {
                    var check = e;
                    props.consignmentAndInvoice = check;
                    props.issueBalance = e.bal;
                    props.rollBalance = e.balRoll;

                    setData((data) => [...data]);
                    // props.sizeId = sizValLbl;
                  } else {
                    props.consignmentAndInvoice = "";
                    props.issueBalance = parseFloat(props.issueCheck);
                    props.rollBalance = parseFloat(props.rollCheck);
                    setData((data) => [...data]);
                  }
                }}
                defaultValue={props.consignmentAndInvoice}
              />
            )}
            ref={register}
          />
        );
      },
    },

    {
      title: "Roll No",

      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            // value={props.issueRoll}
            min="0"
            step="1"
            onChange={(e) => {
              props.rollNo = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "Pre. Yds",
      field: "totalYdsIssue",
    },

    {
      title: "Pre. Roll",
      field: "totalRollIssue",
    },
    {
      title: "Ava. Roll",
      field: "rollBalance",
    },
    {
      title: "Ava. Yds",
      field: "issueBalance",
    },

    {
      title: "Issue Yds",
      //  field: "issueYds",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.issueYds}
            onChange={(e) => {
              //var totalissueQty = 0;
              //
              var checkBalance = props.issueBalance;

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
                parseFloat(value) > parseFloat(props.issueBalance)
                // || parseInt(value) < 0
              ) {
                props.issueYds = parseFloat(checkBalance);
                e.target.value = parseFloat(checkBalance);
                props.availableBalance = (
                  parseFloat(props.requiredQty) -
                  (parseFloat(props.totalYdsIssue) + parseFloat(checkBalance))
                ).toFixed(2);
                setData((data) => [...data]);

                toast.error("Issue yds cannot be greater than available yds");
              } else {
                props.availableBalance = (
                  parseFloat(props.requiredQty) -
                  (parseFloat(props.totalYdsIssue) +
                    parseFloat(
                      e.target.value == "" || e.target.value == null
                        ? 0
                        : e.target.value
                    ))
                ).toFixed(2);
                props.issueYds = parseFloat(e.target.value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "Issue Roll",
      //  field: "issueRoll",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.issueRoll}
            min="0"
            step="1"
            onChange={(e) => {
              var checkBalance = props.rollBalance;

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
                parseFloat(value) > parseFloat(props.rollBalance)
                // || parseInt(value) < 0
              ) {
                props.issueRoll = parseFloat(checkBalance);
                e.target.value = parseFloat(checkBalance);

                setData((data) => [...data]);

                toast.error("Issue Roll cannot be greater than available Roll");
              } else {
                props.issueRoll = parseFloat(e.target.value);
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },

    {
      title: "Cut. Qty",
      field: "cuttingQty",
    },
    {
      title: "Req Cons.",
      field: "reqConsump",
    },
    {
      title: "Cut Cons.",
      field: "consumption",
    },
    {
      title: "Req. Qty",
      field: "requiredQty",
    },
    {
      title: "Bal.",
      field: "availableBalance",
      // render: (props, olddata) => {
      //   return (
      //     <label

      //       type="number"
      //       style={inputStyle}
      //       value={props.availableBalance}
      //       min="0"
      //       step="1"

      //     />
      //   );
      // },
    },

    {
      title: "Action",

      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item sm">
            <button
              className="btn btn-success  rounded-0"
              onClick={() => AddItemToList(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              Add
            </button>
          </li>
        </ul>
      ),
    },
  ];

  var columnsNew = [
    {
      title: "Item Name",
      field: "itemname",
    },

    {
      title: "Item / PDM Code",
      field: "pdmcode",
    },

    // {
    //   title: "Item Color",
    //   field: "itemcolorname",
    // },

    {
      title: "Item Color",
      field: "itemcolorname",
    },

    {
      title: "Invoice & Consignment",
      field: "consignmentAndInvoice",
    },

    {
      title: "Roll No",
      field: "rollNo",
    },
    {
      title: "Pre. Yds",
      field: "totalYdsIssue",
    },

    {
      title: "Pre. Roll",
      field: "totalRollIssue",
    },
    {
      title: "Ava. Roll",
      field: "rollBalance",
    },
    {
      title: "Ava. Yds",
      field: "issueBalance",
    },

    {
      title: "Issue Yds",
      field: "issueYds",
    },

    {
      title: "Issue Roll",
      field: "issueRoll",
    },

    {
      title: "Cut. Qty",
      field: "cuttingQty",
    },
    {
      title: "Req Cons.",
      field: "reqConsump",
    },
    {
      title: "Cons.",
      field: "consumption",
    },
    {
      title: "Req. Qty",
      field: "requiredQty",
    },
    {
      title: "Bal.",
      field: "balance",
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

  const AddItemToList = (elecment) => {
    if (
      elecment.consignmentAndInvoice.label != undefined &&
      parseFloat(
        elecment.issueYds == null || elecment.issueYds == ""
          ? 0
          : elecment.issueYds
      ) > 0
    ) {
      const found = newData.some(
        (el) =>
          el.requirementsheetdetailid == elecment.RequirementSheetDetailsId &&
          el.consignmentAndInvoice == elecment.consignmentAndInvoice.label
      );

      if (!found) {
        setNewData((newData) => [
          {
            requirementsheetdetailid: elecment.RequirementSheetDetailsId,
            cutreqdetailsid: elecment.cut_fab_req_detailsid,
            cutReqMasterId: elecment.cut_fab_req_masterid,
            itemname: elecment.itemname,
            pdmcode: elecment.pdmcode,
            itemcolorname: elecment.itemcolorname,
            consignmentAndInvoice: elecment.consignmentAndInvoice.label,
            consignment: elecment.consignmentAndInvoice.ConsignmentNo,
            invoice: elecment.consignmentAndInvoice.InvoiceNo,
            buyDate: elecment.consignmentAndInvoice.BuyDate,
            rollNo: elecment.rollNo,
            totalYdsIssue: elecment.totalYdsIssue,
            totalRollIssue: elecment.totalRollIssue,
            issueBalance: elecment.issueBalance,
            rollBalance: elecment.rollBalance,
            issueYds: parseFloat(
              elecment.issueYds == null || elecment.issueYds == ""
                ? 0
                : elecment.issueYds
            ),
            issueRoll: parseFloat(
              elecment.issueRoll == null || elecment.issueRoll == ""
                ? 0
                : elecment.issueRoll
            ),

            cuttingQty: elecment.cuttingQty,
            consumption: elecment.consumption,
            reqConsump: elecment.reqConsump,
            requiredQty: elecment.requiredQty,
            balance: elecment.availableBalance,
          },
          ...newData,
        ]);
      } else {
        toast.error("Same Data Already in the List");
      }
    } else {
      toast.warn("Please select a consignment and issue");
    }
  };

  const postSaveFn = (masterData) => {
    newData.forEach((element) => {
      if (
        parseFloat(
          element.issueYds == null || element.issueYds == ""
            ? 0
            : element.issueYds
        ) > 0
      ) {
        instance
          .post(
            "CuttingRoomMagt/AddUpdateIssue",
            JSON.stringify({
              id: 0,
              requirementsheetdetailid: element.requirementsheetdetailid,
              cutreqdetailsid: element.cutreqdetailsid,
              cutReqMasterId: element.cutReqMasterId,
              itemgroupid: 1,
              consignmentandinvoiceno: element.consignmentAndInvoice,
              consignment: element.consignment,
              invoice: element.invoice,
              buyDate: element.buyDate,
              rollNo: element.rollNo,
              storeid: 0,
              rackid: 0,
              binno: "0",
              location: "0",
              note: "0",
              issueqty: element.issueYds,
              issueroll: element.issueRoll,
              active: 1,
              isComplete: isComplete,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            })
          )
          .then((res) => {});
      }
    });

    toast.success("Successfully saved");

    setTimeout(function () {
      backToList();
    }, 2000);
  };

  const postSaveFn_Bulk = (masterData) => {
    debugger;
    var dataList = [];
    var vRequirementSheetDetailId;

    newData.forEach((element) => {
      if (
        parseFloat(
          element.issueYds == null || element.issueYds == ""
            ? 0
            : element.issueYds
        ) > 0
      ) {
        dataList.push({
          id: 0,
          requirementsheetdetailid: element.requirementsheetdetailid,
          cutreqdetailsid: element.cutreqdetailsid,
          cutReqMasterId: element.cutReqMasterId,
          itemgroupid: 1,
          consignmentandinvoiceno: element.consignmentAndInvoice,
          consignment: element.consignment,
          invoice: element.invoice,
          buyDate: element.buyDate,
          rollNo: element.rollNo,
          storeid: 0,
          rackid: 0,
          binno: "0",
          location: "0",
          note: "0",
          issueqty: element.issueYds,
          issueroll: element.issueRoll,
          active: 1,
          isComplete: isComplete,
        });
      }
    });

    var bulkdata = {
      dataList: dataList,
      isCheck: 1,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };

    vRequirementSheetDetailId = dataList
      .map((item) => item.requirementsheetdetailid)
      .join(",");

    instance
      .post("CuttingRoomMagt/AddUpdateIssueBulk", JSON.stringify(bulkdata))
      .then((res) => {
        if (res.data.res == "Data Stored successfully.")
          sendIssueDataToKafka(dataList[0].cutReqMasterId);
        sendStockBalanceDataToKafka(vRequirementSheetDetailId);
        toast.success("Successfully saved");
      });

    setTimeout(function () {
      backToList();
    }, 2000);
  };

  const sendIssueDataToKafka = (MasterId) => {
    if (MasterId > 0) {
      instance
        .post(
          `CuttingRoomMagt/get_cutting_issue_material_inhands/${encodeURIComponent(
            MasterId
          )}/${encodeURIComponent("0")}`
        )
        .then((rlt) => {});
    }
  };

  const sendStockBalanceDataToKafka = (RequirementSheetDetailId) => {
    if (RequirementSheetDetailId) {
      instance
        .post(
          `CuttingRoomMagt/get_stock_balance/${encodeURIComponent(
            RequirementSheetDetailId
          )}`
        )
        .then((rlt) => {});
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
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                          onChangeValidateFn(
                            e.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            selectedItemColor.value
                          );
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled="true"
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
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
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled="true"
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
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
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled="true"
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Operation:</label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="operation"
                    id="operation"
                    defaultValue={operation}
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
                  <label className="control-label required">PO:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        isDisabled="true"
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={pOOption ? pOOption : []}
                        value={selectedPO}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedPO(e);
                            var poVal = BulkDataToStringFn(e, "value");
                            setBulkPO(poVal);
                            handleChangeOrderPo(
                              selectedStyle.value,
                              "0",
                              poVal
                            );
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              poVal,
                              "0",
                              "0"
                            );

                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              poVal
                            );
                          } else {
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              "0",
                              "0",
                              "0"
                            );
                            handleChangeOrderPo(
                              selectedStyle.value,
                              "0",
                              poVal
                            );
                            setSelectedPO([]);
                            setBulkPO("0");
                          }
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
                  <label className="control-label required">Model/Color:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        isDisabled="true"
                        // isDisabled={data.length>0 && true}
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={modelOption ? modelOption : []}
                        value={selectedModel}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedModel(e);
                            var modelVal = BulkDataToStringFnCustom(e, "label");
                            setSelectedBuyDate([]);
                            setBulkModel(modelVal);
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              bulkPO,
                              modelVal,
                              "0"
                            );

                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              "0",
                              modelVal
                            );
                            setSelectedItemGMT([]);
                          } else {
                            handleChangeOrderGMT(
                              selectedStyle.value,
                              bulkPO,
                              "0",
                              "0"
                            );
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              "0",
                              "0"
                            );
                            setSelectedModel([]);
                            setBulkModel("0");
                            setSelectedItemGMT([]);
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Buy Date:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          isMulti
                          isDisabled="true"
                          // isDisabled={data.length>0 && true}
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={buydateOption ? buydateOption : []}
                          value={selectedBuyDate}
                          components={animatedComponents}
                          styles={{
                            clearIndicator: ClearIndicatorStyles,
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Floor:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        isDisabled="true"
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={floorItemOption}
                        value={{
                          value: selectedFloorId.value,
                          label: selectedFloorId.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Order Quantity:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={orderQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Cutting Quantity:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="number"
                    style={inputStyle}
                    value={cuttingQty}
                    onChange={(e) => {
                      setCuttingQty(parseInt(e.target.value));
                      setTotalCuttingQty(
                        parseInt(
                          totalCuttingQty == null ? 0 : totalCuttingQty
                        ) +
                          parseInt(e.target.value) -
                          parseInt(cuttingQty == null ? 0 : cuttingQty)
                      );
                      setBalanceQty(
                        parseInt(orderQty == null ? 0 : orderQty) -
                          (parseInt(
                            totalCuttingQty == null ? 0 : totalCuttingQty
                          ) +
                            parseInt(e.target.value) -
                            parseInt(cuttingQty == null ? 0 : cuttingQty))
                      );
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Total Cutting Qty:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="totalCuttingQty"
                    min="0"
                    step="1"
                    value={totalCuttingQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Balance:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="balanceQty"
                    min="0"
                    step="1"
                    value={balanceQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="requisiNo"
                    min="0"
                    step="1"
                    value={requisiNo}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Manual Req. No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="manRequisiNo"
                    min="0"
                    step="1"
                    value={manRequisiNo}
                    ref={register}
                    onChange={(e)=>{setManRequisiNo(e.target.value)}}
                    readOnly
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label"> Pattern No:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="text"
                    style={inputStyle}
                    name="patternNo"
                    value={patternNo}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Req. Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    value={fromdate}
                    // value={fromdate}

                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="col-md-1">
              <div className="row form-group">
                <label className="col-md-8  control-label p-0">
                  Is Complete:
                </label>
                <div className="col-lg-4">
                  <input
                    style={{ height: "20px", width: "20px" }}
                    type="checkbox"
                    id="isComplete"
                    checked={isComplete === 1 ? "checked" : ""}
                    onChange={handelChangeProductionComplete}
                    // disabled={
                    //   isComplete == 0
                    //       ? false
                    //       : true

                    // }
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="pull-right">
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
              </div>
            </div>
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={selectedItemGroup.label + " Details"}
                icons={tableIcons}
                data={data}
                // style={{
                //   boxShadow: "none",
                //   whiteSpace: "pre",
                //   overflowY: "auto",
                //   textOverflow: "ellipsis",
                //   overflow: "hidden",
                // }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  // selection: true,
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

                  maxBodyHeight: "600px",
                  minBodyHeight: "400px",
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>

          {/* <div className="card">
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
      </div> */}
        </div>
      )}
      <div></div>
      {newData.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columnsNew}
                title={selectedItemGroup.label + " Fabric  List to Issue"}
                icons={tableIcons}
                data={newData}
                // style={{
                //   boxShadow: "none",
                //   whiteSpace: "pre",
                //   overflowY: "auto",
                //   textOverflow: "ellipsis",
                //   overflow: "hidden",
                // }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  // selection: true,
                  filtering: false,
                  exportButton: true,
                  exportAllData: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#ff6666",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },

                  maxBodyHeight: "600px",
                  minBodyHeight: "400px",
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
                      onClick={postSaveFn_Bulk}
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
export default GrnIssueEdit;
