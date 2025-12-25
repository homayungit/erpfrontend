import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable, { MTableBody } from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import { checkPropTypes, element } from "prop-types";
import { Button, Modal } from "react-bootstrap";
import { TableCell, TableFooter, TableHead, TableRow } from "@material-ui/core";
import $ from "jquery";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function AccessoriesDisburseView() {
  const history = useHistory();
  const { Id, IsApproved, IsDeclined } = useParams();
  const globalValue = useContext(GlobalValue);

  const CuttingFloor = "Cutting Floor";
  const Store = "Store";
  const [masterId, setMasterId] = useState();
  const [tempData, setTempData] = useState([]);

  const [accessoriesData, setAccessoriesData] = useState([]);
  const [accessoriesTotal, setAccessoriesTotal] = useState(0);
  const [showModalProp, setShowModalProp] = useState(false);

  const [isFromSamplePage, setIsFromSamplePage] = useState();
  const [bulkStyle, setBulkStyle] = useState("0");
  const [itemColorOption, setItemColorOption] = useState();
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: "",
  });
  const [itemPdmCodeOption, setItemPdmCodeOption] = useState();
  const [selectedItemPdmCode, setSelectedItemPdmCode] = useState({
    label: "",
    value: 0,
  });

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [nameOfToOption, setNameOfToOption] = useState();
  const [selectedNameOfTo, setSelectedNameOfTo] = useState({
    label: "",
    value: "",
  });

  const [addressOption, setAddressOption] = useState();
  const [selectedAddress, setSelectedAddress] = useState({
    label: "",
    value: "",
  });

  const [attentionOption, setAttentionOption] = useState();
  const [selectedAttention, setSelectedAttention] = useState({
    label: "",
    value: "",
  });

  const [refMobileOption, setRefMobileOption] = useState();
  const [selectedRefMobile, setSelectedRefMobile] = useState({
    label: "",
    value: "",
  });
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [gatePass, setGatePass] = useState(null);
  const [date, setDate] = useState(null);

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");
  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [itemNameOption, setItemNameOption] = useState();
  const [selectedItemName, setSelectedItemName] = useState({
    label: "",
    value: 0,
  });
  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });
  const [selectedRow, setSelectedRow] = useState(null);
  const [toggleDropdown, setToggleDropdown] = useState("Store");
  const [isReturn, setIsReturn] = useState(0);
  // const [accessoriesTotal, setAccessoriesTotal] = useState(0);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [takenFromOption, setTakenFromOption] = useState([
    {
      label: Store,
      value: Store,
    },
    {
      label: CuttingFloor,
      value: CuttingFloor,
    },
  ]);
  const [selectedTakenFrom, setSelectedTakenFrom] = useState({
    label: "",
    value: "",
  });

  const [checkedItems, setCheckedItems] = useState([]);
  const [uncheckedItems, setUncheckedItems] = useState([]);

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyle1 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    // marginRight: "10px",
  };
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  const backToList = () => {
    history.goBack();
    resetForm();
  };

  useEffect(() => {
    GetMasterByID();

    setTakenFromOption([
      {
        label: Store,
        value: Store,
      },
      {
        label: CuttingFloor,
        value: CuttingFloor,
      },
    ]);
    setDate(date);
    setGatePass(gatePass);
    setSelectedCompany({
      label: selectedCompany.label,
      value: selectedCompany.value,
    });
    setSelectedNameOfTo({
      label: selectedNameOfTo.label,
      value: selectedNameOfTo.value,
    });
    setSelectedAddress({
      label: selectedAddress.label,
      value: selectedAddress.value,
    });
    setSelectedAttention({
      label: selectedAttention.label,
      value: selectedAttention.value,
    });
    setSelectedRefMobile({
      label: selectedRefMobile.label,
      value: selectedRefMobile.value,
    });
    setSelectedUser({
      label: selectedUser.label,
      value: selectedUser.value,
    });
    setSelectedBuyer({
      label: selectedBuyer.label,
      value: selectedBuyer.value,
    });
    setSelectedSeason({
      label: selectedSeason.label,
      value: selectedSeason.value,
    });
    setSelectedStyle({
      label: selectedStyle.label,
      value: selectedStyle.value,
    });
    // if (fromsamplepage === false) {
    //   getDate();
    // }
    getDate();
    loadCompany();
    loadUserOptions();
    loadNameOfToOption("");
    loadAddressOption("");
    loadAttentionOption("");
    loadRefMobileOption("");
    loadBuyerOptions();
    handleChangeBuyer(selectedBuyer.value);
    getBuyDate(selectedSeason.value, "0");
    loadStyle(selectedBuyer.value, selectedSeason.value);
    loadItemName(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value,
      0,
      0,
      0
    );
    loadItemColor(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      0,
      selectedStyle.label ? selectedStyle.value : 0,
      0,
      0
    );
    loadItemPdmCodeOptions(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value,
      0,
      0
    );
    loadStoreTypeOptions();
  }, []);

  useEffect(() => {
    const checkedItemsWithZeroQty = checkedItems.filter(
      (elem) =>
        elem.takenQty === 0 ||
        elem.takenQty === "0" ||
        elem.takenQty === "" ||
        elem.takenQty === undefined
    );

    if (checkedItems.length > 0) {
      if (checkedItemsWithZeroQty.length === 0) {
        const newData = checkedItems.reduce((acc, tdt) => {
          const exists = accessoriesData.some((dt) =>
            Object.keys(dt).every((key) => dt[key] === tdt[key])
          );

          if (!exists) {
            acc.id = 0;
            acc.DetailsId = 0;
            acc.push(tdt);
          } else {
            toast.error("Data already added...");
          }

          return acc;
        }, []);

        setAccessoriesData((prevData) => [...prevData, ...newData]);

        const totalTakenQty = newData.reduce(
          (accessoriesTotal, elem) =>
            accessoriesTotal + parseInt(elem.takenQty || 0),
          0
        );
      } else {
        toast.error("Taken Qty can't be zero or empty...");
      }
    }
    // else {
    //   toast.error("Please select Checkbox");
    // }
  }, [checkedItems]);

  const GetMasterByID = async () => {
    instance
      .post(`MerchantSample/get_merchant_accessories_master_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        debugger;
        if (result !== null) {
          var tableData = {};
          var newArr = [];
          setIsFromSamplePage(result[0].isfromsamplepage == 1 ? true : false);
          console.log("isFromsample ", result[0].isfromsamplepage);
          setDate(result[0].Date);
          setMasterId(result[0].Id);
          setSelectedCompany({
            value: result[0].CompanyId,
            label: result[0].CompanyName,
          });
          setIsReturn(result[0].IsReturn);
          setSelectedBuyer({
            value: result[0].BuyerId,
            label: result[0].BuyerName,
          });

          setSelectedNameOfTo({
            label: result[0].NameOfTo,
            value: result[0].NameOfTo,
          });
          setSelectedRefMobile({
            label: result[0].RefMobile,
            value: result[0].RefMobile,
          });
          setSelectedAddress({
            label: result[0].Address,
            value: result[0].Address,
          });
          setSelectedAttention({
            label: result[0].Attention,
            value: result[0].Attention,
          });

          setSelectedUser({
            label: result[0].FullName,
            value: result[0].UserId,
          });
          // setTotal(parseInt(result[0].TotalSum));
          setGatePass(result[0].RequisitionNo);
          // setRequisitionNo(result[0].RequisitionNo);
          // setBuyerCheck(result[0].BuyerId);
          // setDataGetClickedCount(1);
          // setPreviousBuyer(result[0].BuyerName);
          result[0]?.details.map((e) => {
            debugger;
            e.tableData = tableData;
            e.tableData.checked = true;
            newArr.push(e);
          });
          setAccessoriesData(newArr);
          debugger;
          handleChangeBuyer(result[0].BuyerId);
        }
      });
  };

  const loadCompany = async () => {
    await instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadUserOptions = async (id) => {
    id === undefined ? (id = "undefined") : (id = id);
    //
    const res = await instance.post(`Common/GetDropDownUser/${
      encodeURIComponent(id)}`);
    var arr = [];
    var result = res.data.res;
    result.forEach((element) => {
      element.value = element.id;
      element.label = element.username;
      arr.push(element);
    });
    setUserList(arr);
  };

  const loadNameOfToOption = async (value) => {
    const param = value || "0";
    await instance
      .post(`MerchantSample/get_name_of_to/${
        encodeURIComponent(param)}`)
      .then((res) => setNameOfToOption(res.data.res));
  };
  const loadAddressOption = async (value) => {
    const param = value || "0";
    await instance
      .post(`MerchantSample/get_address/${
        encodeURIComponent(param)}`)
      .then((res) => setAddressOption(res.data.res));
  };
  const loadAttentionOption = async (value) => {
    const param = value || "0";
    await instance
      .post(`MerchantSample/get_attention/${
        encodeURIComponent(param)}`)
      .then((res) => setAttentionOption(res.data.res));
  };
  const loadRefMobileOption = async (value) => {
    const param = value || "0";
    await instance
      .post(`MerchantSample/get_ref_mobile/${
        encodeURIComponent(param)}`)
      .then((res) => setRefMobileOption(res.data.res));
  };

  //load buyer options
  const loadBuyerOptions = async () => {
    await instance.post("Common/GetDropDownBuyer").then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  // Buyer Change
  const handleChangeBuyer = async (value) => {
    var buyer = value;
    await instance.post(`Common/buyerwiseseason/${
      encodeURIComponent(buyer)}`).then((res) => {
      setSeason(res.data.res);
    });
  };

  //load Style

  const loadStyle = async (byr, season) => {
    var buyerid = byr;
    var seasonid = season ? season : 0;
    await instance
      .post(`Grn/GetDropDownGrnStyleByBuyerSeason/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const loadItemColor = async (byr, sgn, styl, buydate, pdm, item) => {
    var buyerid = byr;
    var seasonid = sgn;
    var buydate = buydate == undefined || buydate == "" ? "0" : buydate;
    var style = styl == undefined || styl == "" ? "0" : styl;
    var pdm = pdm == undefined || pdm == "" ? "0" : pdm;
    var item = item == undefined || item == "" ? "0" : item;

    await instance
      .post(
        `Grn/GetDropDownGrnItemColor/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(buydate)}/${
                encodeURIComponent(style)}/${
                  encodeURIComponent(pdm)}/${
                    encodeURIComponent(item)}`
      )
      .then((res) => setItemColorOption(res.data.res));
  };

  const loadPo = async (styl) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var style = styl ? styl : "0";

    await instance
      .post(`Grn/GetDropDownPo/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}/${
            encodeURIComponent(style)}`)
      .then((res) => setPoOption(res.data.res));
  };

  const loadItemPdmCodeOptions = async (byr, sgn, styl, suplr) => {
    var buyerid = byr;
    var seasonid = sgn;
    var style = styl;
    var supplierid = suplr;

    await instance
      .post(
        `Grn/GetDropDownGrnItemPdmCode/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(supplierid)}`
      )
      .then((res) => setItemPdmCodeOption(res.data.res));
    // setSelectedBuyer({ label: "", value: 0 });
  };

  const getBuyDate = async (season, style) => {
    await instance
      .post(`Grn/get_buydate/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(season)}/${
          encodeURIComponent(style)}`)
      .then((res) => setBuyDateOption(res.data.res));
  };
  const loadItemName = async (byr, sgn, styl, buydate, pdm) => {
    setSelectedItemName({ label: "", value: 0 });
    var buyerid = byr;
    var seasonid = sgn;
    var buydate = buydate == undefined || buydate == "" ? "0" : buydate;
    var style = styl == undefined || styl == "" ? "0" : styl;
    var pdm = pdm == undefined || pdm == "" ? "0" : pdm;

    await instance
      .post(
        `Grn/GetDropDownGrnItemName/${
        encodeURIComponent(buyerid)}/${
        encodeURIComponent(seasonid)}/${
          encodeURIComponent(buydate)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(pdm)}`
  )
      .then((res) => setItemNameOption(res.data.res));
  };
  const loadStoreTypeOptions = (Id) => {
    instance
      .post(`Common/get_itemgroup_by_requisitionid/${encodeURIComponent(0)}`)
      .then((res) => setItemGroupData(res.data.res));
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setDate(today);
    // loadBuyerOptions(today);
    // setCurrentDate(today);
  };

  const AddToList = () => {
    setAccessoriesTotal(0);
    const newCheckedItems = tempData.filter((elem) => elem.tableData.checked);
    setCheckedItems(newCheckedItems);

    setTempData((prevTempData) =>
      prevTempData.reduce((acc, item) => {
        if (!item.tableData.checked) {
          acc.push(item);
        }
        return acc;
      }, [])
    );
  };

  const resetForm = (e) => {};

  const getAccessoriesData = async () => {
    setTempData([]);
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var buydate = selectedBuyDate.label || "0";
    var styleId = selectedStyle.label || "0";
    var itemColor = selectedItemColor.label || "0";
    var itemGroup = selectedItemGroup.value || "0";

    if (buyerId && seasonId) {
      await instance
        .post(
          `MerchantSample/get_accessiries_data_from_store/${
            encodeURIComponent(buyerId)}/${
              encodeURIComponent(seasonId)}/${
                encodeURIComponent(buydate)}/${
                  encodeURIComponent(styleId)}/${
                    encodeURIComponent(itemColor)}/${
                      encodeURIComponent(itemGroup)}`
        )
        .then((res) => {
          var Result = JSON.parse(res.data.res);
          debugger;
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setTempData(Result);
          }
        });
    } else {
      toast.error("Please Selected All the Required Fields");
    }
  };

  const InsertGatePassNo = async () => {
    const tableName = "FM_Merchant_Accessories_Requisition_Master";
    let gpdata = [];
    gpdata.id = 0;
    gpdata.tableName = tableName;
    gpdata.active = 1;
    gpdata.ssogno = 0;

    var fdata = { ...gpdata, ...globalValue };

    await instance
      .post(
        "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
        JSON.stringify(fdata)
      )
      .then((res) => {
        res.data.res == "Duplicate found"
          ? toast.error("Duplicate Found")
          : // : toast.success("Saved");
            setGatePass(res.data.res);
      })
      .catch((error) => console.log(error));
  };

  const postAccessoriesData = () => {
    debugger;
    var DetailAccessoriesArray = [];
    accessoriesData.forEach((accdata) => {
      debugger;
      if (parseInt(accdata.takenQty) > 0) {
        DetailAccessoriesArray.push({
          id: accdata.DetailsId || 0,
          seasonid: accdata.seasonid,
          seasonname: accdata.seasonname,
          styleid: accdata.styleid,
          stylename: accdata.stylename,
          modelcolor: accdata.modelcolor,
          itemcode: accdata.itemcode,
          itemname: accdata.itemname,
          itemcolor: accdata.itemcolor,
          itemgroup: accdata.itemgroup,
          itemgroup: accdata.garmentssize,
          takenFrom: accdata.takenFrom,
          takenQty: accdata.takenQty,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    if (DetailAccessoriesArray.length > 0) {
      var masterData = {};
      masterData.id = Id;
      masterData.isfromsamplepage = isFromSamplePage === true ? 1 : 0;
      masterData.company = selectedCompany.label || "";
      masterData.companyid = selectedCompany.value || 0;
      masterData.buyerid = selectedBuyer.value || 0;
      masterData.buyername = selectedBuyer.label || "";
      masterData.date = date || "";
      masterData.requisitionno = gatePass || "";
      masterData.isreturn = 0;
      masterData.referenceby = selectedUser.value || 0;
      masterData.nameofto = selectedNameOfTo.label || "";
      masterData.refmobile = selectedRefMobile.label || "";
      masterData.address = selectedAddress.label || "";
      masterData.attention = selectedAttention.label || "";

      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.detaildata = DetailAccessoriesArray;

      const master = { ...masterData, ...globalValue };
      if (
        selectedNameOfTo &&
        selectedRefMobile &&
        selectedAddress &&
        selectedAttention &&
        selectedCompany.value &&
        selectedBuyer.value &&
        selectedUser.label
      ) {
        instance
          .post(
            "MerchantSample/FM_Merchant_Accessories_Insert",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Accessories Saved`);
              GetMasterByID(Id);
              // setTimeout(function () {
              //   resetForSubmit();
              //   resetForm();
              // }, 1000);
            } else {
              toast.error(`Data not saved`);
            }
          });
      } else {
        toast.error("Please select all the required fields...");
      }
    } else {
      toast.error(`Details data not found`);
    }
  };

  const resetForSubmit = (e) => {
    setAccessoriesData([]);
    setTempData([]);
    setSelectedCompany({ label: "", vlaue: "" });
    setSelectedNameOfTo({ label: "", vlaue: "" });
    setSelectedAddress({ label: "", vlaue: "" });
    setSelectedAttention({ label: "", vlaue: "" });
    setSelectedRefMobile({ label: "", vlaue: "" });
    setSelectedUser({ label: "", vlaue: "" });
    setSelectedBuyer({ label: "", vlaue: "" });
    setSelectedSeason({ label: "", vlaue: "" });
    setSelectedStyle({ label: "", vlaue: "" });
    setSelectedBuyDate({ label: "", vlaue: "" });
    setSelectedItemColor({ label: "", vlaue: "" });
    setSelectedItemGroup({ label: "", vlaue: "" });
    setGatePass(null);
  };

  const handleRowDelete = (oldData, resolve) => {
    debugger;
    if (oldData.DetailsId > 0) {
      instance
        .delete(
          `MerchantSample/delete_accessories_details/${
            encodeURIComponent(oldData.DetailsId)}/${
              encodeURIComponent(globalValue.userid)}/${
                encodeURIComponent(globalValue.adloginid)}`
        )
        .then((res) => {
          // const dataDelete = [...data];
          // const index = oldData.tableData.id;
          // dataDelete.splice(index, 1);
          // setData([...dataDelete]);
          resolve();
        })
        .catch((error) => {
          // setErrorMessages(["Delete failed! Server error"]);
          // setIserror(true);
          resolve();
        });
    } else {
      const dataDelete = [...accessoriesData];
      const index = oldData.tableData.id;
      dataDelete.splice(index, 1);
      setAccessoriesData([...dataDelete]);
      resolve();
      toast.error("This data you added now");
    }
  };
  var tempDataColumns = [
    // { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" value={""} style={inputStyle} disabled />;
      },
    },
    // {
    //   title: "Company",
    //   field: "Company",
    // },
    {
      title: "BUYER",
      field: "buyername",
    },
    {
      title: "SEASON",
      field: "seasonname",
    },
    {
      title: "STYLE",
      field: "stylename",
    },
    {
      title: "Model/Color",
      field: "modelcolor",
    },
    {
      title: "Item Code",
      field: "itemcode",
    },
    {
      title: "Item Name",
      field: "itemname",
    },

    {
      title: "Item Color",
      field: "itemcolor",
    },
    {
      title: "Item Group",
      field: "itemgroup",
    },
    {
      title: "Rcv/Grn Qty",
      field: "receivedqty",
    },
    {
      title: "Issue Qty",
      field: "issueUnit",
    },
    {
      title: "Store Balance",
      field: "balanceUnit",
    },

    {
      title: "Taken From",
      field: "takenFrom",
      width: "180px",
      render: (props, olddata) => {
        return (
          // <Controller
          //   control={control}
          //   name="takenFrom"
          //   defaultValue={{
          //     label: "Cutting Floor",
          //     value: "Cutting Floor",
          //   }}
          //   render={({ onChange, onBlur, value }) => (
          //     <Select
          //       options={takenFromOption ? takenFromOption : []}
          //       onChange={(val) => {
          //         onChange(val.value, val.label);
          //         setSelectedTakenFrom({
          //           label: val.label,
          //           value: val.value,
          //         });
          //         props.takenFrom = val.label;
          //         // setTempData((tempData) => [...tempData]);
          //       }}
          //     />
          //   )}
          // />

          <Controller
            defaultValue={{
              label: "Cutting Floor",
              value: "Cutting Floor",
            }}
            control={control}
            name="takenFrom"
            render={({ onChange, value, label, name }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                // defaultOptions

                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                // getOptionLabel={(e) => e.label}
                // getOptionValue={(e) => e.value}
                options={takenFromOption ? takenFromOption : []}
                // onChange={(val) => {
                //   onChange(val.value, val.label);
                //   setSelectedTakenFrom({
                //     label: val.label,
                //     value: val.value,
                //   });
                //   props.takenFrom = val.label;
                //   // setTempData((tempData) => [...tempData]);
                // }}
                onChange={
                  (val) =>
                    onChange(
                      (val.value, val.label),
                      setSelectedTakenFrom({
                        label: val.label,
                        value: val.value,
                      }),
                      (props.takenFrom = val.label),
                      setTempData((tempData) => [...tempData])
                    )

                  // {
                  //   setSelectedTakenFrom({
                  //     label: val.label,
                  //     value: val.value,
                  //   });
                  //   props.takenFrom = val.label;
                  //   setTempData((tempData) => [...tempData]);
                  // }
                }
                value={{
                  label: props.takenFrom,
                  value: props.takenFrom,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "Taken Qty",
      field: "takenQty",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            value={props.takenQty || ""}
            onChange={(e) => {
              // var checkBalance =parseInt(props.AvailableTransferQty);

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (props.takenFrom == "Cutting Floor") {
                if (parseInt(props.issueUnit) >= parseInt(value)) {
                  props.takenQty = parseInt(value);
                } else {
                  toast.error("Taken qty can't greater than issue qty!");
                  props.takenQty = "";
                }
              } else {
                if (parseInt(props.balanceUnit) >= parseInt(value)) {
                  props.takenQty = parseInt(value);
                } else {
                  toast.error(
                    "Taken qty can't greater than Store Balance qty!"
                  );
                  props.takenQty = "";
                }
              }
              setTempData((tempData) => [...tempData]);
            }}
          />
        );
      },
    },
  ];

  var columns = [
    // { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" value={""} style={inputStyle} disabled />;
      },
    },
    // {
    //   title: "Company",
    //   field: "Company",
    // },
    {
      title: "BUYER",
      field: "buyername",
    },
    {
      title: "SEASON",
      field: "seasonname",
    },
    {
      title: "STYLE",
      field: "stylename",
    },
    {
      title: "Model/Color",
      field: "modelcolor",
    },
    {
      title: "Item Code",
      field: "itemcode",
    },
    {
      title: "Item Name",
      field: "itemname",
    },

    {
      title: "Item Color",
      field: "itemcolor",
    },
    {
      title: "Item Group",
      field: "itemgroup",
    },
    {
      title: "Rcv/Grn Qty",
      field: "receivedqty",
    },
    {
      title: "Issue Qty",
      field: "issueUnit",
    },
    {
      title: "Store Balance",
      field: "balanceUnit",
    },

    {
      title: "Taken From",
      field: "takenFrom",
      width: "180px",
      render: (props, olddata) => {
        return (
          <Controller
            defaultValue={{
              label: "Cutting Floor",
              value: "Cutting Floor",
            }}
            control={control}
            name="takenFrom"
            render={({ onChange, value, label, name }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                value={{
                  label: props.takenFrom,
                  value: props.takenFrom,
                }}
                isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "Taken Qty",
      field: "takenQty",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="number"
            style={inputStyle1}
            value={props.takenQty || ""}
            onChange={(e) => {
              // var checkBalance =parseInt(props.AvailableTransferQty);

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (props.takenFrom == "Cutting Floor") {
                if (parseInt(props.issueUnit) >= parseInt(value)) {
                  props.takenQty = parseInt(value);
                } else {
                  toast.error("Taken qty can't greater than issue qty!");
                  props.takenQty = parseInt(props.takenQtyCheck);
                }
              } else {
                if (parseInt(props.balanceUnit) >= parseInt(value)) {
                  props.takenQty = parseInt(value);
                } else {
                  toast.error(
                    "Taken qty can't greater than Store Balance qty!"
                  );
                  props.takenQty = parseInt(props.takenQtyCheck);
                }
              }
              setAccessoriesData((accessoriesData) => [...accessoriesData]);
            }}
          />
        );
      },
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row d-flex justify-content-between pt-2 pb-2 bg-success">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required text-white">
                      Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      // defaultValue={date}
                      value={date || ""}
                      onChange={(e) => {
                        setDate(e.target.value);
                      }}
                      // ref={register}
                      disabled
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
                      defaultValue={{
                        value: selectedCompany.value,
                        label: selectedCompany.label,
                      }}
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          defaultValue={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            if (isFromSamplePage === false) {
                              InsertGatePassNo();
                            }
                            // loadUserOptions();
                            // loadRequisitionNo(e.label);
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
                      name="company"
                      control={control}
                      // ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label text-white required">
                      Requisition No:
                    </label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autoComplete="off"
                      type="text"
                      style={inputStyle}
                      name="requisitionNo"
                      value={gatePass || ""}
                      // defaultValue={gatePass ? gatePass : ""}
                      // ref={register}
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Name Of To:
                    </label>
                  </div>

                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="nameoftoid"
                      defaultValue={{
                        value: selectedNameOfTo.value
                          ? selectedNameOfTo.value
                          : "",
                        label: selectedNameOfTo.label
                          ? selectedNameOfTo.label
                          : "",
                      }}
                      render={({ onChange, value, label, name }) => (
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedNameOfTo.value
                              ? selectedNameOfTo.value
                              : "",
                            label: selectedNameOfTo.label
                              ? selectedNameOfTo.label
                              : "",
                          }}
                          options={nameOfToOption || []}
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

                              setSelectedNameOfTo({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (e) {
                              loadNameOfToOption(value);
                              if (value !== "") {
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;
                                setSelectedNameOfTo({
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
                      // ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Address:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="addressid"
                      defaultValue={{
                        value: selectedAddress.value
                          ? selectedAddress.value
                          : "",
                        label: selectedAddress.label
                          ? selectedAddress.label
                          : "",
                      }}
                      render={({ onChange, value, label, name }) => (
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedAddress.value
                              ? selectedAddress.value
                              : "",
                            label: selectedAddress.label
                              ? selectedAddress.label
                              : "",
                          }}
                          options={addressOption ? addressOption : []}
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

                              setSelectedAddress({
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
                              loadAddressOption(value);
                              if (value !== "") {
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;
                                setSelectedAddress({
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
                      // ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Attention:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="attentionid"
                      defaultValue={{
                        value: selectedAttention.value
                          ? selectedAttention.value
                          : "",
                        label: selectedAttention.label
                          ? selectedAttention.label
                          : "",
                      }}
                      render={({ onChange, value, label, name }) => (
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedAttention.value
                              ? selectedAttention.value
                              : "",
                            label: selectedAttention.label
                              ? selectedAttention.label
                              : "",
                          }}
                          options={attentionOption ? attentionOption : []}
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

                              setSelectedAttention({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (e) {
                              loadAttentionOption(value);
                              if (value !== "") {
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;
                                setSelectedAttention({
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
                      // ref={register}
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
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="referenceby"
                      defaultValue={{
                        value: selectedUser.value,
                        label: selectedUser.label,
                      }}
                      render={({ onChange, value, label, name }) => (
                        <Select
                          classNamePrefix="select"
                          // cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              // width: 400,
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
                          // ref={register}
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
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="refmobileid"
                      defaultValue={{
                        value: selectedRefMobile.value
                          ? selectedRefMobile.value
                          : "",
                        label: selectedRefMobile.label
                          ? selectedRefMobile.label
                          : "",
                      }}
                      render={({ onChange, value, label, name }) => (
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedRefMobile.value
                              ? selectedRefMobile.value
                              : "",
                            label: selectedRefMobile.label
                              ? selectedRefMobile.label
                              : "",
                          }}
                          options={refMobileOption ? refMobileOption : []}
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

                              setSelectedRefMobile({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (e) {
                              loadRefMobileOption(value);
                              if (value !== "") {
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;
                                setSelectedRefMobile({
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
                      // ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      defaultValue={{
                        value: selectedBuyer.value,
                        label: selectedBuyer.label,
                      }}
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          defaultValue={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            handleChangeBuyer(e.value);
                            loadStyle(e.value, 0);
                            // loadConsignmentOptions(e.value, 0, 0, 0);
                            loadItemName(e.value, 0, 0, 0, 0);
                            loadItemColor(e.value, 0, 0, 0, 0, 0);
                            // loadSupplierNameOptions(e.value, 0, 0);
                            loadItemPdmCodeOptions(e.value, 0, 0, 0);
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
                      // ref={register({ required: true })}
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
                        defaultValue={{
                          value: selectedSeason.value,
                          label: selectedSeason.label,
                        }}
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
                            options={season}
                            onChange={(e) => {
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyle(selectedBuyer.value, e.value);
                              getBuyDate(e.value, "0");
                              loadItemName(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0,
                                0
                              );
                              loadItemColor(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0,
                                0,
                                0
                              );

                              loadItemPdmCodeOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0
                              );
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                        // ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Buy Date:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        defaultValue={{
                          value: selectedBuyDate.value,
                          label: selectedBuyDate.label,
                        }}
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
                            options={buydateOption}
                            onChange={(e) => {
                              setSelectedBuyDate({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedBuyDate.value,
                              label: selectedBuyDate.label,
                            }}
                          />
                        )}
                        // ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="Style"
                        defaultValue={{
                          value: selectedStyle.value,
                          label: selectedStyle.label,
                        }}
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

                              setSelectedPo({ label: "", value: "" });

                              loadPo(e.label);
                              loadItemName(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                bulkBuyDateLabel,
                                e.label,
                                0
                              );
                              loadItemColor(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                bulkBuyDateLabel,
                                e.label,
                                0,
                                0
                              );

                              loadItemPdmCodeOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                e.label,
                                0
                              );
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                        // ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Item Color:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      defaultValue={{
                        value: selectedItemColor.value,
                        label: selectedItemColor.label,
                      }}
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemColorOption ? itemColorOption : []}
                          onChange={(e) => {
                            setSelectedItemColor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedItemColor.value,
                            label: selectedItemColor.label,
                          }}
                        />
                      )}
                      name="itemcolor"
                      control={control}
                      // ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group pull-right col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Item Group:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      defaultValue={{
                        value: selectedItemGroup.value,
                        label: selectedItemGroup.label,
                      }}
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemGroupData}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedItemGroup({
                              label: e.label,
                              value: e.value,
                            });

                            //    handleChangeItemGroup(e.value);
                          }}
                          value={{
                            value: selectedItemGroup.value,
                            label: selectedItemGroup.label,
                          }}
                          // isDisabled
                        />
                      )}
                      name="itemgroup"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              {/* <div
                className="form-group col-md-3 justify-content-end"
                style={{ paddingRight: "18px" }}
              >
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      getAccessoriesData();
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div> */}
            </div>

            {tempData.length > 0 && (
              <>
                <div className="form-row mt-3">
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        title="Store Items"
                        // onSelectionChange={handleSelectChangePo}
                        columns={tempDataColumns}
                        data={tempData}
                        icons={tableIcons}
                        style={{
                          // whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                        }}
                        onRowClick={(evt, selectedRow) =>
                          setSelectedRow(selectedRow.tableData.id)
                        }
                        options={{
                          selection: true,
                          showTitle: false,
                          toolbar: false,
                          toolbar: true,
                          search: true,
                          paging: false,

                          headerStyle: {
                            position: "static",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            // <--- ADD THIS AND IT WILL WORK
                            height: 10,
                            width: 10,
                            fontSize: "11px",
                            overflow: "hidden",
                            textAlign: "center",
                            position: "sticky",
                            paddingTop: "3px",
                            paddingBottom: "3px",
                          },

                          cellStyle: {
                            backgroundColor: "white",
                            color: "black",
                            height: "15px",
                            padding: "1px",
                            textAlign: "center",
                          },
                          rowStyle: (rowData) => ({
                            backgroundColor:
                              selectedRow === rowData.tableData.id
                                ? "#EEE"
                                : "#FFF",
                            fontSize: "12px",
                            border: "none",
                            height: "10px",
                            padding: "1px",
                          }),

                          width: "600px",
                          maxBodyHeight: "250px",
                          minBodyHeight: "50px",
                          overflowY: "inherit",
                          actionsColumnIndex: 0,
                          addRowPosition: "first",
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>

                <div className="form-row pt-2">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          AddToList();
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
              </>
            )}
          </div>
        </div>
      </div>

      {accessoriesData.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                // components={{
                //   Body: (props) => (
                //     <>
                //       <MTableBody {...props} />
                //       <TableFooter>
                //         <TableRow>
                //           <TableCell
                //             style={{
                //               backgroundColor: "#6cd7b9",
                //               fontSize: "16px",
                //               textAlign: "right",
                //               fontWeight: "bolder",
                //             }}
                //             colSpan={11}
                //           />
                //           <TableCell
                //             style={{
                //               backgroundColor: "#6cd7b9",
                //               fontSize: "16px",
                //               textAlign: "right",
                //               fontWeight: "bold",
                //             }}
                //             colSpan={1}
                //           >
                //             Total:
                //           </TableCell>
                //           <TableCell
                //             style={{
                //               backgroundColor: "#6cd7b9",
                //               fontSize: "16px",
                //               textAlign: "center",
                //               fontWeight: "bold",
                //             }}
                //             colSpan={1}
                //           >
                //             {accessoriesTotal ? accessoriesTotal : 0}
                //           </TableCell>
                //           <TableCell
                //             style={{
                //               backgroundColor: "#6cd7b9",
                //               fontSize: "16px",
                //               textAlign: "right",
                //               fontWeight: "bold",
                //             }}
                //             colSpan={2}
                //           ></TableCell>
                //         </TableRow>
                //       </TableFooter>
                //     </>
                //   ),
                // }}
                title="Store Items"
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={accessoriesData}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: true,
                  showTitle: true,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "11px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "12px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "420px",
                  minBodyHeight: "50px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                editable={
                  {
                    // onRowUpdate: (newData, oldData) =>
                    //   new Promise((resolve) => {
                    //    // debugger;
                    //       handleRowUpdate(newData, oldData, resolve);
                    //   }),
                    // onRowAdd: (newData) =>
                    //   new Promise((resolve) => {
                    //     handleRowAdd(newData, resolve)
                    //   }),
                    // onRowDelete: (oldData) =>
                    //   new Promise((resolve) => {
                    //     handleRowDelete(oldData, resolve);
                    //   }),
                  }
                }
              />
            </Grid>
          </Grid>
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                {/* {isFromSamplePage === false && (
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      postAccessoriesData();
                    }}
                    disabled={isSubmitDisabled}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    SUBMIT
                  </button>
                )} */}
                {/* {isFromSamplePage === true && ( */}
                {/* <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    postAccessoriesData();
                  }}
                  disabled={isSubmitDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  SUBMIT
                </button> */}
                {/* )} */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default AccessoriesDisburseView;
