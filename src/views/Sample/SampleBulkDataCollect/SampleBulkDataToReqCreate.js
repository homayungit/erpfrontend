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
import { TableCell, TableFooter, TableHead, TableRow } from "@material-ui/core";
import { element } from "prop-types";
import address from "address";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import AccessoriesGatepass from "../../FactoryMerchandising/Prouction/MerchantSampleRequisiton/components/AccessoriesGatepass";
import ImageBaseURL from "src/axios/ImageUrl";

function MerchantSampleRequisition() {
  const { Id } = useParams();
  const FinishingLine = "Finishing Line";
  const SewingLine = "Sewing Line";
  const AfterClosing = "After Closing";

  const globalValue = useContext(GlobalValue);

  const [showModalProp, setShowModalProp] = useState(false);
  //send to component
  const [accessoriesData, setAccessoriesData] = useState([]);
  const [accessoriesTotal, setAccessoriesTotal] = useState(0);
  //end send to component
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [data2, setData2] = useState([]);
  const [poDetailsData, setPoDetailsData] = useState([]);
  const [poTableId, setPoTableId] = useState([]);
  const [showSampleModal, setShowSampleModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [showMeasurement, setShowSampleType] = useState(false);
  const [newSampleName, setNewSampleName] = useState();

  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
  const [isReturn, setIsReturn] = useState(0);
  const [hasAccessories, setHasAccessories] = useState(false);
  const [total, setTotal] = useState(0);
  const [buyerCheck, setBuyerCheck] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [sampleFromOption, setSampleFromOption] = useState([
    // {
    //   label: SewingLine,
    //   value: SewingLine,
    // },
    // {
    //   label: FinishingLine,
    //   value: FinishingLine,
    // },
  ]);
  const [selectedSampleFrom, setSelectedSampleFrom] = useState({
    label: "",
    value: "",
  });
  const [findClickedCount, setFindClickedCount] = useState(0);
  const [dataGetClickedCount, setDataGetClickedCount] = useState(0);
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

  const [requisitionNo, setRequisitionNo] = useState("");

  const [currentDate, setCurrentDate] = useState(null);
  const [date, setDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);

  const [styleOption, setStyleOption] = useState([]);
  const [styleNotMatchOption, setStyleNotMatchOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [colorNotMatchOption, setColorNotMatchOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  const [transferSeasonOption, setTransferSeasonOption] = useState([]);
  const [selectedTransferSeason, setSelectedTransferSeason] = useState({
    label: "",
    value: "",
  });
  const [transferPoOption, setTransferPoOption] = useState([]);
  const [selectedTransferPo, setSelectedTransferPo] = useState({
    label: "",
    value: "",
  });
  const [gatePass, setGatePass] = useState(null);
  const [totalBalance, setTotalBalance] = useState(0);

  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });

  const [remarks, setRemarks] = useState();
  // const [selectedNameOfTo, setSelectedNameOfTo] = useState(null);
  // const [selectedRefMobile, setSelectedRefMobile] = useState(null);

  // const [selectedAddress, setSelectedAddress] = useState(null);
  // const [selectedAttention, setSelectedAttention] = useState(null);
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

  const [userDeperatment, setUserDepartment] = useState([]);
  const [selectedUserDepartment, setSelectedUserDepartment] = useState({
    label: "",
    value: "",
  });

  const [receivedData, setReceivedData] = useState(null);

  const [toggleDropdown, setToggleDropdown] = useState("PPC");
  const handleCloseSampleModal = () => setShowSampleModal(false);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [sampleBulkDetails, setSampleBulkDetails] = useState([]);
  const [hoStyleOptions, setHoStyleOptions] = useState([]);

  const history = useHistory();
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

  useEffect(() => {
    SampleBulkDataCollectList();
    loadUserDepartment(globalValue.userid);
    loadCompany();
    // loadBuyerOptions();
    // loadSampleOptions();
    setSampleFromOption([
      {
        label: SewingLine,
        value: SewingLine,
      },
      {
        label: FinishingLine,
        value: FinishingLine,
      },
      {
        label: AfterClosing,
        value: AfterClosing,
      },
    ]);
    getDate();
    loadUserOptions();
    loadNameOfToOption("");
    // loadAddressOption("");
    loadAttentionOption("");
    loadRefMobileOption("");
  }, []);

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

  // const AddNew = () => {
  //   history.push("/finishing/po-transfer-order-create");
  // };

  const InsertGatePassNo = async () => {
    const tableName = "FM_Merchant_Sample_Requisition_Master";

    data.id = 0;
    data.tableName = tableName;
    data.active = 1;
    data.ssogno = 0;

    var fdata = { ...data, ...globalValue };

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
  const handelChangeIsReturnCheckBox = (e) => {
    if (e.target.checked == true) {
      setIsReturn(1);
    } else {
      setIsReturn(0);
    }
  };

  const loadNameOfToOption = (value) => {
    const param = value || "0";
    instance
      .post(`MerchantSample/get_name_of_to/${encodeURIComponent(param)}`)
      .then((res) => setNameOfToOption(res.data.res));
  };
  const loadAddressOption = (value) => {
    const param = value || "0";
    instance
      .post(`MerchantSample/get_address/${encodeURIComponent(param)}`)
      .then((res) => setAddressOption(res.data.res));
  };
  const loadAttentionOption = (value) => {
    const param = value || "0";
    instance
      .post(`MerchantSample/get_attention/${encodeURIComponent(param)}`)
      .then((res) => setAttentionOption(res.data.res));
  };
  const loadRefMobileOption = (value) => {
    const param = value || "0";
    instance
      .post(`MerchantSample/get_ref_mobile/${encodeURIComponent(param)}`)
      .then((res) => setRefMobileOption(res.data.res));
  };

  const handelChangeHasAccessoriesCheckBox = (e) => {
    if (e.target.checked == true) {
      setHasAccessories(true);
      setShowModalProp(true);
    } else {
      setShowModalProp(false);
      setHasAccessories(false);
    }
  };

  const loadUserOptions = async (id) => {
    id === undefined ? (id = "undefined") : (id = id);
    //
    await instance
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

  const loadSampleOptions = async () => {
    const res = await instance.post("MerchantSample/get_sample_type");
    return setSampleTypeOption(res.data.res);
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadUserDepartment = (userid) => {
    instance
      .post(`Common/get_department_by_user_id/${encodeURIComponent(userid)}`)
      .then((res) => {
        setUserDepartment(res.data.res);
        setSelectedUserDepartment({
          label: res.data.res[0].label,
          value: res.data.res[0].value,
        });
      });
  };

  const loadBuyerOptions = async (ppcpoly) => {
    var companyid = selectedCompany.value;
    if (companyid == "" || companyid == 0 || companyid == null) {
      toast.error("Please select company...");
      return;
    } else {
      if (ppcpoly === "PPC") {
        return await instance
          .post(
            `MerchantSample/get_buyer_from_ppc/${encodeURIComponent(companyid)}`
          )
          .then((res) => setBuyerOption(res.data.res));
      } else if (ppcpoly === "POLY") {
        return await instance
          .post(
            `MerchantSample/get_ppc_buyer_poly_rpt/${encodeURIComponent(
              companyid
            )}`
          )
          .then((res) => setBuyerOption(res.data.res));
      } else {
        return;
      }
    }
  };

  const handleChangeBuyer = async (cmpny, value) => {
    var company = cmpny;

    var buyer = value;
    if (toggleDropdown === "PPC") {
      return await instance
        .post(
          `MerchantSample/get_season_from_ppc/${encodeURIComponent(
            company
          )}/${encodeURIComponent(buyer)}`
        )
        .then((res) => {
          setSeason(res.data.res);
        });
    } else if (toggleDropdown === "POLY") {
      return await instance
        .post(
          `MerchantSample/get_ppc_season_poly_rpt/${encodeURIComponent(
            company
          )}/${encodeURIComponent(buyer)}`
        )
        .then((res) => {
          setSeason(res.data.res);
        });
    } else {
      return;
    }
  };

  const loadRequisitionNo = async (value) => {
    await instance.post(`MerchantSample/get_requisition_no`).then((res) => {
      // if (res.data.res.length <= 0) {
      //   toast.error("Requisition No not found ...");
      // }

      setRequisitionNo(
        res.data.res ? value + "-" + parseInt(res.data.res[0].value + 1) : ""
      );
      console.log(parseInt(res.data.res[0].value) + 1);
    });
  };

  const handleChangeSeason = async (seasonId) => {
    var companyId = selectedCompany.value;
    var buyerId = selectedBuyer.value;
    if (toggleDropdown === "PPC") {
      await instance
        .post(
          `MerchantSample/get_style_from_ppc/${encodeURIComponent(
            companyId
          )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}`
        )
        .then((res) => {
          var v = res.data.res;
          if (v) {
            const matched = [];
            const notMatched = [];
            hoStyleOptions.forEach((item1) => {
              const isMatch = v.some(
                (item2) =>
                  parseInt(item2.value) === parseInt(item1.value) &&
                  item2.label.toLowerCase() === item1.label.toLowerCase()
              );

              if (isMatch) matched.push(item1);
              else notMatched.push(item1);
            });
            setStyleOption(matched);
            setStyleNotMatchOption(notMatched);

            // setStyleOption(
            //   v.filter((item1) =>
            //     hoStyleOptions.some(
            //       (item2) =>
            //         item2.value.toString().toLowerCase() ===
            //           item1.value.toString().toLowerCase() &&
            //         item2.label.toLowerCase() === item1.label.toLowerCase()
            //     )
            //   )
            // );
          }
        });
    } else if (toggleDropdown === "POLY") {
      await instance
        .post(
          `MerchantSample/get_ppc_style_poly_rpt/${encodeURIComponent(
            companyId
          )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}`
        )
        .then((res) => {
          var v = res.data.res;
          debugger;
          if (v) {
            const matched = [];
            const notMatched = [];
            hoStyleOptions.forEach((item1) => {
              const isMatch = v.some(
                (item2) =>
                  parseInt(item2.value) === parseInt(item1.value) &&
                  item2.label.toLowerCase() === item1.label.toLowerCase()
              );

              if (isMatch) matched.push(item1);
              else notMatched.push(item1);
            });
            setStyleOption(matched);
            setStyleNotMatchOption(notMatched);

            // setStyleOption(
            //   v.filter((item1) =>
            //     hoStyleOptions.some(
            //       (item2) =>
            //         item2.value.toString().toLowerCase() ===
            //           item1.value.toString().toLowerCase() &&
            //         item2.label.toLowerCase() === item1.label.toLowerCase()
            //     )
            //   )
            // );
          }
        });
    } else {
      return;
    }
  };

  const loadPo = async (companyId, buyerId, seasonId, styleId, po) => {
    var param1 = companyId ? companyId : 0;
    var param2 = buyerId ? buyerId : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = styleId ? styleId : 0;
    var param5 = po ? po : 0;

    if (toggleDropdown === "PPC") {
      await instance
        .post(
          `MerchantSample/get_po_from_ppc/${encodeURIComponent(
            param1
          )}/${encodeURIComponent(param2)}/${encodeURIComponent(
            param3
          )}/${encodeURIComponent(param4)}`
        )
        .then((res) => setPoOption(res.data.res));
    } else if (toggleDropdown === "POLY") {
      await instance
        .post(
          `MerchantSample/get_po_from_poly/${encodeURIComponent(
            param1
          )}/${encodeURIComponent(param2)}/${encodeURIComponent(
            param3
          )}/${encodeURIComponent(param4)}`
        )
        .then((res) => setPoOption(res.data.res));
    } else {
      return;
    }
  };

  const loadColor = async (companyId, buyerId, seasonId, styleId, po) => {
    var param1 = companyId ? companyId : 0;
    var param2 = buyerId ? buyerId : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = styleId ? styleId : 0;
    var param5 = po ? po : 0;
    // var param5 = transferPo ? transferPo : 0;
    var colorList = Array.from(
      new Map(
        sampleBulkDetails
          .filter((x) => x.styleId === parseInt(styleId))
          .map(({ color, preFixcolorCode, postFixcolorCode }) => [
            `${color}-${preFixcolorCode}-${postFixcolorCode}`,
            { color, preFixcolorCode, postFixcolorCode },
          ])
      ).values()
    );
    if (toggleDropdown === "PPC") {
      await instance
        .post(
          `MerchantSample/get_color_from_ppc/${encodeURIComponent(
            param1
          )}/${encodeURIComponent(param2)}/${encodeURIComponent(
            param3
          )}/${encodeURIComponent(param4)}/${encodeURIComponent(param5)}`
        )
        .then((res) => {
          var v = res.data.res;
          if (v) {
            const matched = [];
            const notMatched = [];
            debugger;
            v.forEach((item1) => {
              const isMatch = colorList.some(
                (item2) =>
                  item2.color.toLowerCase() === item1.label.toLowerCase() ||
                  item2.preFixcolorCode.toLowerCase() ===
                    item1.label.toLowerCase() ||
                  item2.postFixcolorCode.toLowerCase() ===
                    item1.label.toLowerCase()
              );

              if (isMatch) matched.push(item1);
              else notMatched.push(item1);
            });
            setColorOption(matched);
            setColorNotMatchOption(notMatched);

            // setColorOption(
            //   v.filter((item1) =>
            //     colorList.some(
            //       (item2) =>
            //         item2.label.toLowerCase() === item1.label.toLowerCase()
            //     )
            //   )
            // );
          }
        });
    } else if (toggleDropdown === "POLY") {
      await instance
        .post(
          `MerchantSample/get_ppc_color_poly_rpt/${encodeURIComponent(
            param1
          )}/${encodeURIComponent(param2)}/${encodeURIComponent(
            param3
          )}/${encodeURIComponent(param4)}/${encodeURIComponent(param5)}`
        )
        .then((res) => {
          var v = res.data.res;
          if (v) {
            debugger;
            const matched = [];
            const notMatched = [];

            colorList.forEach((item1) => {
              const isMatch = v.some(
                (item2) =>
                  item2.label.toLowerCase() === item1.label.toLowerCase()
              );

              if (isMatch) matched.push(item1);
              else notMatched.push(item1);
            });
            setColorOption(matched);
            setColorNotMatchOption(notMatched);

            // setColorOption(
            //   v.filter((item1) =>
            //     colorList.some(
            //       (item2) =>
            //         item2.label.toLowerCase() === item1.label.toLowerCase()
            //     )
            //   )
            // );
          }
        });
    } else {
      return;
    }
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const handleCloseProp = () => {
    setShowModalProp(false);
    setHasAccessories(false);
    setAccessoriesData([]);
  };

  const getSampleData = async () => {
    setData2([]);
    var Date = date;
    var companyId = selectedCompany.value;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var po = selectedPo.label ? selectedPo.label : "0";
    var color = selectedColor.label ? selectedColor.label : "0";
    var sampleFormType = selectedSampleFrom.label;

    if (
      Date &&
      companyId &&
      buyerId &&
      seasonId &&
      styleId &&
      po &&
      color &&
      selectedSampleType.label &&
      selectedSampleFrom.label &&
      sampleFormType
    ) {
      if (toggleDropdown === "PPC") {
        await instance
          .post(
            `MerchantSample/get_merchant_bulk_sample_data_for_production_from_ppc/${encodeURIComponent(
              companyId
            )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
              seasonId
            )}/${encodeURIComponent(styleId)}/${encodeURIComponent(
              po
            )}/${encodeURIComponent(color)}/${encodeURIComponent(
              sampleFormType
            )}/${encodeURIComponent(Id)}`
          )
          .then((res) => {
            var Result = JSON.parse(res.data.res);
            // Result = Result.filter((item1) =>
            //   sampleBulkDetails.some((item2) => item1.Size === item2.sizeName)
            // );
            if (Result == null) {
              toast.error(`Data not found!!!`);
            } else {
              setData2(Result);
              setDataGetClickedCount(dataGetClickedCount + 1);
            }
          });
      } else if (toggleDropdown === "POLY") {
        await instance
          .post(
            `MerchantSample/get_merchant_bulk_sample_data_for_production_from_poly/${encodeURIComponent(
              companyId
            )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
              seasonId
            )}/${encodeURIComponent(styleId)}/${encodeURIComponent(
              po
            )}/${encodeURIComponent(color)}/${encodeURIComponent(Id)}`
          )
          .then((res) => {
            var Result = JSON.parse(res.data.res);
            // Result = Result.filter((item1) =>
            //   sampleBulkDetails.some((item2) => item1.Size === item2.sizeName)
            // );
            if (Result == null) {
              toast.error(`Data not found!!!`);
            } else {
              setData2(Result);
              setDataGetClickedCount(dataGetClickedCount + 1);
            }
          });
      }
    } else {
      toast.error("Please Selected All the Required Fields");
    }
  };

  var tempDataColumns = [
    {
      title: "Company",
      field: "Company",
    },
    {
      title: "BUYER",
      field: "BuyerName",
    },
    {
      title: "SEASON",
      field: "SeasonName",
    },
    {
      title: "STYLE",
      field: "StyleName",
    },
    {
      title: "PO",
      field: "Po",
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
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title:
        selectedSampleFrom.label == "After Closing"
          ? "After Closing Qty"
          : "Total Prod. Qty",
      field: "TotalProductionQty",
    },
    {
      title:
        selectedSampleFrom.label == "After Closing"
          ? "Avlbl After Closing Qty"
          : "Avlbl Prod. Qty",
      field: "ProductionQty",
    },
    {
      title: "Poly Qty",
      field: "PolyQty",
    },
    {
      title: "Packing Qty",
      field: "PackingQty",
    },
    {
      title: "Available Poly Qty",
      field: "AvailableQtyForShow",
    },
    {
      title: "Avl Req Qty",
      field: "ReqQty",
    },
    {
      title: "Sample Qty",
      field: "SampleQty",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            name={`sampleqty${props.tableData.id}`}
            type="number"
            style={inputStyle1}
            value={props.SampleQty ? props.SampleQty : ""}
            onChange={(e) => {
              var value = 0;
              if (!e.target.value) {
                value = 0;
              } else if (parseInt(props.ReqQty) < parseInt(e.target.value)) {
                value = 0;
                toast.error("Input QTY Can't Greater Then Ho Req Qty !");
                return;
              } else {
                value = e.target.value;
              }

              if (
                selectedSampleFrom.label == SewingLine ||
                selectedSampleFrom.label == AfterClosing
              ) {
                if (parseInt(props.ProductionQty) < 0) {
                  e.target.value = "";
                  props.SampleQty = "";
                  setData2((data2) => [...data2]);
                  toast.error(`Available production qty in minus figure`);
                } else {
                  if (parseInt(value) > parseInt(props.ProductionQty)) {
                    // Check Taken Qty
                    var TotalTakenProductionQty = 0;
                    if (data.length > 0) {
                      data.forEach((e) => {
                        if (
                          props.BuyerId === e.BuyerId &&
                          props.SeasonId === e.SeasonId &&
                          props.StyleId === e.StyleId &&
                          props.Color === e.Color &&
                          props.Size === e.Size &&
                          props.Po === e.Po &&
                          props.BuyDate === e.BuyDate &&
                          props.ShipDate === e.ShipDate
                        ) {
                          TotalTakenProductionQty =
                            parseInt(TotalTakenProductionQty) +
                            parseInt(e.SampleQty);
                        }
                      });
                    }

                    if (
                      parseInt(TotalTakenProductionQty) + parseInt(value) >
                      parseInt(props.ProductionQty)
                    ) {
                      e.target.value = parseInt(props.ProductionQty);
                      props.SampleQty = parseInt(props.ProductionQty);

                      setData2((data2) => [...data2]);
                    } else {
                      e.target.value = parseInt(props.ProductionQty);
                      props.SampleQty = parseInt(props.ProductionQty);
                    }
                    // Check Taken Qty End

                    setData2((data2) => [...data2]);

                    toast.error(
                      "Taken quantity cannot be more than production qty"
                    );
                  } else {
                    // Calculate previously added qty
                    var TotalTakenProductionQty2 = 0;
                    if (data.length > 0) {
                      data.forEach((e) => {
                        if (
                          props.BuyerId === e.BuyerId &&
                          props.SeasonId === e.SeasonId &&
                          props.StyleId === e.StyleId &&
                          props.Color === e.Color &&
                          props.Size === e.Size &&
                          props.Po === e.Po &&
                          props.BuyDate === e.BuyDate &&
                          props.ShipDate === e.ShipDate
                        ) {
                          TotalTakenProductionQty2 =
                            parseInt(TotalTakenProductionQty2) +
                            parseInt(e.SampleQty);
                        }
                      });
                    }
                    if (
                      parseInt(TotalTakenProductionQty2) + parseInt(value) >
                      parseInt(props.ProductionQty)
                    ) {
                      e.target.value = parseInt(props.ProductionQty);
                      props.SampleQty = parseInt(props.ProductionQty);

                      setData2((data2) => [...data2]);
                      toast.error(
                        `You already added ${parseInt(
                          TotalTakenProductionQty2
                        )} production qty`
                      );
                    } else {
                      props.SampleQty = parseInt(value);
                      setData2((data2) => [...data2]);
                    }
                    // Calculate previously added qty End
                  }
                }
              } else if (selectedSampleFrom.label == FinishingLine) {
                if (parseInt(props.AvailableQtyForShow) < 0) {
                  e.target.value = "";
                  props.SampleQty = "";
                  setData2((data2) => [...data2]);
                  toast.error(`Available poly qty in minus figure`);
                } else {
                  if (parseInt(value) > parseInt(props.AvailableQtyForShow)) {
                    // Check Taken Qty
                    var TotalTakenPolyQty = 0;
                    if (data.length > 0) {
                      data.forEach((e) => {
                        if (
                          props.BuyerId === e.BuyerId &&
                          props.SeasonId === e.SeasonId &&
                          props.StyleId === e.StyleId &&
                          props.Color === e.Color &&
                          props.Size === e.Size &&
                          props.Po === e.Po &&
                          props.BuyDate === e.BuyDate &&
                          props.ShipDate === e.ShipDate
                        ) {
                          TotalTakenPolyQty =
                            parseInt(TotalTakenPolyQty) + parseInt(e.SampleQty);
                        }
                      });
                    }

                    if (
                      parseInt(TotalTakenPolyQty) + parseInt(value) >
                      parseInt(props.AvailableQtyForShow)
                    ) {
                      e.target.value =
                        parseInt(props.AvailableQtyForShow) -
                        parseInt(TotalTakenPolyQty);
                      props.SampleQty =
                        parseInt(props.AvailableQtyForShow) -
                        parseInt(TotalTakenPolyQty);

                      setData2((data2) => [...data2]);
                    } else {
                      e.target.value = parseInt(props.AvailableQtyForShow);
                      props.SampleQty = parseInt(props.AvailableQtyForShow);
                    }
                    // Check Taken Qty End

                    setData2((data2) => [...data2]);
                    toast.error("Taken quantity cannot be more than poly qty");
                  } else {
                    // Calculate previously added qty

                    var TotalTakenPolyQty2 = 0;
                    if (data.length > 0) {
                      data.forEach((e) => {
                        if (
                          props.BuyerId === e.BuyerId &&
                          props.SeasonId === e.SeasonId &&
                          props.StyleId === e.StyleId &&
                          props.Color === e.Color &&
                          props.Size === e.Size &&
                          props.Po === e.Po &&
                          props.BuyDate === e.BuyDate &&
                          props.ShipDate === e.ShipDate
                        ) {
                          TotalTakenPolyQty2 =
                            parseInt(TotalTakenPolyQty2) +
                            parseInt(e.SampleQty);
                        }
                      });
                    }

                    if (
                      parseInt(TotalTakenPolyQty2) + parseInt(value) >
                      parseInt(props.AvailableQtyForShow)
                    ) {
                      e.target.value =
                        parseInt(props.AvailableQtyForShow) -
                        parseInt(TotalTakenPolyQty2);
                      props.SampleQty =
                        parseInt(props.AvailableQtyForShow) -
                        parseInt(TotalTakenPolyQty2);

                      setData2((data2) => [...data2]);
                      toast.error(
                        `You already added ${parseInt(
                          TotalTakenPolyQty2
                        )} poly qty`
                      );
                    } else {
                      props.SampleQty = parseInt(value);
                      setData2((data2) => [...data2]);
                    }
                    // Calculate previously added qty End

                    setData2((data2) => [...data2]);
                  }
                }
              }
            }}
          />
        );
      },
    },
  ];

  var columns = [
    {
      title: "Company",
      field: "Company",
    },
    {
      title: "BUYER",
      field: "BuyerName",
    },
    {
      title: "SEASON",
      field: "SeasonName",
    },
    {
      title: "STYLE",
      field: "StyleName",
    },
    {
      title: "PO",
      field: "Po",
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
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "Production Qty",
      field: "TotalProductionQty",
    },
    {
      title: "Poly Qty",
      field: "PolyQty",
    },
    {
      title: "Sample Qty",
      field: "SampleQty",
    },
    {
      title: "Sample Type",
      field: "SampleType",
    },
    {
      title: "Sample From",
      field: "SampleFrom",
    },
  ];

  var accessoriesColumns = [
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
            render={({ onChange, value, label, name, ref }) => (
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
    },
  ];
  const resetModalForm = () => {
    $("#sampletypecreate").val("");
  };
  const handleSelectChangePo = (row) => {
    if (row.length > 0) {
      var id = row[0].tableData.id;

      // row.forEach((e) => {
      //   if (e.tableData.id == id && e.tableData.checked == true) {
      //     e.tableData.checked = true;
      //   } else {
      //     e.tableData.checked = false;
      //   }
      // });
    }
    setPoDetailsData([...row]);
    // setData([]);
  };

  const handleChangeUpload = (e) => {
    if (e.target.files.length > 0) {
      setSelectedDoc({
        data: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });
    } else {
      setSelectedDoc("");
    }
  };

  const postSampleType = () => {
    //
    const masterData = {};
    masterData.id = 0;
    masterData.sampletype = newSampleName;
    const master = { ...masterData, ...globalValue };
    console.log(master);

    if (masterData.sampletype) {
      instance
        .post("MerchantSample/AddUpdateSampleType", JSON.stringify(master))
        .then((response) => {
          var resl = response.data.res;
          if (resl) {
            if (parseInt(resl)) {
              loadSampleOptions();
              resetModalForm();
              toast.success(`Successfully Saved!!!`);
              setTimeout(function () {
                setShowSampleModal(false);
              }, 500);
            } else {
              toast.error(`Data Already Exists!!!`);
              //toast.error(resl);
            }
          } else {
            toast.error("Error Found!!!");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };
  const handleSelectChange = (row) => {
    var total = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.TransferQty ? e.TransferQty : 0);
    });
    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  const AddToList = (value) => {
    setTotal(0);
    //
    let index;
    var checkBoxCount = 0;

    var tempData = [];
    var tempData2 = [];
    var checkBoxCount = 0;
    var checkSampleQty = 0;
    // Count Checked Data
    data2.map((elem) => {
      if (elem.tableData.checked === true) {
        checkBoxCount += 1;
      }
    });
    // Count Checked data but Sample qty is not greater than zero or undefined
    data2.map((elem) => {
      if (
        elem.tableData.checked === true &&
        (elem.SampleQty == 0 ||
          elem.SampleQty == "0" ||
          elem.SampleQty == "" ||
          elem.SampleQty == undefined)
      ) {
        checkSampleQty += 1;
      }
    });
    //
    if (checkBoxCount > 0) {
      if (checkSampleQty == 0) {
        data2?.map((tdt) => {
          if (tdt.tableData.checked === true) {
            var vCheckExistData = 0;
            data.map((dt) => {
              if (
                dt.BuyerId === tdt.BuyerId &&
                dt.SeasonId === tdt.SeasonId &&
                dt.StyleId === tdt.StyleId &&
                dt.Color === tdt.Color &&
                dt.Size === tdt.Size &&
                dt.Po === tdt.Po &&
                dt.BuyDate === tdt.BuyDate &&
                dt.ShipDate === tdt.ShipDate &&
                dt.SampleFrom === selectedSampleFrom.label &&
                dt.SampleType === selectedSampleType.label
              ) {
                vCheckExistData = 1;
              }
            });

            if (parseInt(vCheckExistData) == 0) {
              tdt.tableData.checked = false;
              tdt.SampleType = selectedSampleType.label;
              tdt.SampleFrom = selectedSampleFrom.label;
              tempData.push(tdt);
            } else {
              toast.error("Data already added...");
            }
          } else {
            tempData2.push(tdt);
          }
        });

        setData(() => [...data, ...tempData]);
        var Array = [...data, ...tempData];
        setData2([]);
        setData2(() => [...tempData2]);
        // resetFormAddToList();
        var totalSampleQty = 0;
        (function () {
          Array.map((elem) => {
            totalSampleQty = totalSampleQty + parseInt(elem.SampleQty);
          });
        })(tempData);

        (function () {
          setTotal(totalSampleQty);
        })(totalSampleQty);
      } else {
        toast.error("Sample Qty can't be zero or empty...");
      }
    } else {
      toast.error("Please select Checkbox");
    }
  };

  const postSampleData = () => {
    var DetailArray = [];
    data.forEach((data) => {
      if (parseInt(data.SampleQty) > 0) {
        DetailArray.push({
          id: 0,
          // company: data.Company,
          // companyid: data.CompanyId,
          // buyerid: data.BuyerId,
          // buyername: data.BuyerName,
          hoReqMasterId: data?.HoReqMasterId || 0,
          hoReqDetailId: data?.HoReqDetailId || 0,
          seasonid: data.SeasonId,
          seasonname: data.SeasonName,
          styleid: data.StyleId,
          stylename: data.StyleName,
          po: data.Po,
          color: data.Color,
          size: data.Size,
          buydate: data.BuyDate,
          shipdate: data.ShipDate,
          sampletype: data.SampleType,
          samplefrom: data.SampleFrom,
          productionqty: data.ProductionQty,
          polyqty: data.PolyQty,
          sampleqty: data.SampleQty,
          // date: date ? date : "",
          // requisitionno: requisitionNo ? requisitionNo : "",

          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });
    debugger;
    if (DetailArray.length > 0) {
      var masterData = {};
      masterData.id = 0;
      masterData.company = selectedCompany.label ? selectedCompany.label : "";
      masterData.companyid = selectedCompany.value ? selectedCompany.value : 0;
      masterData.buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      masterData.buyername = selectedBuyer.label ? selectedBuyer.label : "";
      masterData.date = date ? date : "";
      masterData.requisitionno = gatePass ? gatePass : "";
      masterData.isreturn = isReturn ? isReturn : 0;
      masterData.returndate = isReturn === 1 ? returnDate : null;
      masterData.referenceby = selectedUser.value ? selectedUser.value : 0;
      masterData.nameofto = selectedNameOfTo ? selectedNameOfTo.label : null;
      masterData.refmobile = selectedRefMobile ? selectedRefMobile.label : null;
      masterData.address = selectedAddress ? selectedAddress.label : null;
      masterData.attention = selectedAttention ? selectedAttention.label : null;
      if (
        parseInt(selectedUserDepartment.value) === 9 ||
        parseInt(selectedUserDepartment.value) === 11 ||
        parseInt(selectedUserDepartment.value) === 16
      ) {
        masterData.departmentid = parseInt(selectedUserDepartment.value);
      } else {
        masterData.departmentid = null;
      }

      // masterData.requisitionno = requisitionNo ? requisitionNo : "";

      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.detaildata = DetailArray;
      masterData.remarks = remarks ? remarks : null;
      masterData.docFile = selectedDoc.data ? selectedDoc.data : "";
      masterData.doctUrl = selectedDoc.url ? selectedDoc.url : "";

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
        if (
          parseInt(selectedUserDepartment.value) === 9 ||
          parseInt(selectedUserDepartment.value) === 11 ||
          parseInt(selectedUserDepartment.value) === 16
        ) {
          instance
            .post(
              "MerchantSample/FM_Merchant_Sample_Insert",
              JSON.stringify(master)
            )
            .then((res) => {
              var vMasterId = parseInt(res.data.res);
              if (parseInt(vMasterId) > 0) {
                if (selectedDoc.url) {
                  const formData = new FormData();
                  formData.append("id", parseInt(vMasterId));
                  formData.append(
                    "doctUrl",
                    selectedDoc.url ? selectedDoc.url : ""
                  );
                  formData.append(
                    "docFile",
                    selectedDoc.data ? selectedDoc.data : ""
                  );
                  formData.append("requisitionno", gatePass ? gatePass : "");

                  instance.post(
                    "MerchantSample/FM_Merchant_Sample_Req_File_Insert",
                    formData
                  );
                }

                instance.post(
                  `MerchantSample/smp_bulk_data_to_req_Send_To_Kafka/${encodeURIComponent(
                    vMasterId
                  )}/${encodeURIComponent("0")}`
                );
                toast.success(`Successfully Sample Saved`);
                setTimeout(function () {
                  resetForSubmit();
                  resetForm();
                }, 1000);
              } else {
                toast.error(`Data not saved`);
              }
            });
        } else {
          toast.error("You are not from Merchandising or Quality team...!");
        }
      } else {
        toast.error("Please select all the required fields...");
      }
    } else {
      toast.error(`Details data not found`);
    }
  };

  const postAccessoriesData = () => {
    var DetailAccessoriesArray = [];

    accessoriesData.forEach((accdata) => {
      if (parseInt(accdata.takenQty) > 0) {
        DetailAccessoriesArray.push({
          id: 0,
          seasonid: accdata.seasonid,
          seasonname: accdata.seasonname,
          styleid: accdata.styleid,
          stylename: accdata.stylename,
          modelcolor: accdata.modelcolor,
          itemcode: accdata.itemcode,
          itemname: accdata.itemname,
          itemcolor: accdata.itemcolor,
          itemgroup: accdata.itemgroup,
          takenFrom: accdata.takenFrom,
          takenQty: accdata.takenQty,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    if (DetailAccessoriesArray.length > 0) {
      var masterData = {};
      masterData.id = 0;
      masterData.isfromsamplepage = 1;
      masterData.company = receivedData.companyname || "";
      masterData.companyid = receivedData.companyid || 0;
      masterData.buyerid = parseInt(receivedData.buyerid) || 0;
      masterData.buyername = receivedData.buyername || "";
      masterData.date = receivedData.date || "";
      masterData.requisitionno = receivedData.gatepass || "";
      masterData.isreturn = 0;
      masterData.referenceby = receivedData.refuser || 0;
      masterData.nameofto = receivedData.nameofto || "";
      masterData.refmobile = receivedData.refmobile || "";
      masterData.address = receivedData.address || "";
      masterData.attention = receivedData.attention || "";

      // masterData.requisitionno = requisitionNo ? requisitionNo : "";

      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.detaildata = DetailAccessoriesArray;

      const master = { ...masterData, ...globalValue };
      // if (
      //   selectedNameOfTo &&
      //   selectedRefMobile &&
      //   selectedAddress &&
      //   selectedAttention &&
      //   selectedCompany.value &&
      //   selectedBuyer.value &&
      //   selectedUser.label
      // ) {
      instance
        .post(
          "MerchantSample/FM_Merchant_Accessories_Insert",
          JSON.stringify(master)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Accessories Saved`);
            setTimeout(function () {
              resetForSubmit();
              resetForm();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
      // } else {
      //   toast.error("Please select all the required fields...");
      // }
    } else {
      toast.error(`Details data not found`);
    }
  };

  const resetForm = (e) => {
    window.location.reload();
  };
  const resetFormAddToList = (e) => {
    // setSeason([]);
    // setStyleOption([]);
    // setPoOption([]);
    // setTransferPoOption([]);
    // setSelectedBuyer({ value: "", label: "" });
    // setSelectedSeason({ value: "", label: "" });
    // setSelectedStyle({ value: "", label: "" });
    // setSelectedPo({ value: "", label: "" });
    // setSelectedTransferPo({ value: "", label: "" });
    setData2([]);
    // setPoDetailsData([]);
    // setTransferSeasonOption([]);
    // setSelectedTransferSeason({ value: "", label: "" });
    // setFloorOption([]);
    // setSelectedFloor({ value: "", label: "" });
    // setSelectedSampleType({ label: "", value: "" });
    // setColorOption([]);
    // setSelectedColor({ label: "", value: "" });
    // setSelectedSampleFrom({ label: "", value: "" });

    loadSampleOptions();
    setSampleFromOption([
      {
        label: SewingLine,
        value: SewingLine,
      },
      {
        label: FinishingLine,
        value: FinishingLine,
      },
      {
        label: AfterClosing,
        value: AfterClosing,
      },
    ]);
  };

  const resetForSubmit = (e) => {
    setData([]);
    setAccessoriesData([]);
    setTotalBalance(0);
  };

  const handleDataFromChild = (data) => {
    // Process the data received from the child component
    console.log("Data received from child:", data);
    // const fromChildComponent = {
    //   address: "222",
    //   attention: "Abu Hanif",
    //   buydateid: 0,
    //   buydatename: "",
    //   buyerid: "26",
    //   buyername: "DECATHLON",
    //   companyid: 1,
    //   companyname: "SSL",
    //   date: "2024-01-17",
    //   gatepass: "GP-3279-16480",
    //   itemcolorid: 0,
    //   itemcolorname: "",
    //   itemgroupid: 0,
    //   itemgroupname: "",
    //   nameofto: "Almacen De Muestras",
    //   refmobile: "0135241265",
    //   refuser: 1,
    //   seasonid: "1172",
    //   seasonname: "AW-23",
    //   styleid: "107",
    //   stylename: "340673",
    // };
    setReceivedData(data);
  };

  const postAllData = () => {
    postSampleData();
    if (accessoriesData.length > 0) {
      postAccessoriesData();
    }
  };

  const SampleBulkDataCollectList = () => {
    instance
      .post(
        `MerchantSample/get_merchant_sample_bulk_data_collect_details/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var v = JSON.parse(res.data.res);
        if (v) {
          setSampleTypeOption(
            Array.from(
              new Map(
                v.map(({ sampleTypeId, sampleType }) => [
                  sampleType,
                  { value: sampleTypeId, label: sampleType },
                ])
              ).values()
            )
          );
          setAddressOption(
            Array.from(
              new Map(
                v.map(({ destPortId, destPortName }) => [
                  destPortName,
                  { value: destPortId, label: destPortName },
                ])
              ).values()
            )
          );
          setSelectedBuyer(
            v.map(({ buyerId, buyerName }) => ({
              value: buyerId,
              label: buyerName,
            }))[0]
          );
          // setSelectedSeason(
          //   v.map(({ seasonId, seasonName }) => ({
          //     value: seasonId,
          //     label: seasonName,
          //   }))[0]
          // );
          setSeason(
            Array.from(
              new Map(
                v.map(({ seasonId, seasonName }) => [
                  seasonName,
                  { value: seasonId, label: seasonName },
                ])
              ).values()
            )
          );
          setHoStyleOptions(
            Array.from(
              new Map(
                v.map(({ styleId, styleName }) => [
                  styleName,
                  { value: styleId, label: styleName },
                ])
              ).values()
            )
          );

          // setStyleOption(
          //   Array.from(
          //     new Map(
          //       v.map(({ styleId, styleName }) => [
          //         styleName,
          //         { value: styleId, label: styleName },
          //       ])
          //     ).values()
          //   )
          // );
          setSampleBulkDetails(v);
        }
      });
  };

  const columnsSizeDetails = [
    {
      title: "Buyer",
      field: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Year",
      field: "yearName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Season",
      field: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Style",
      field: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Sample Type",
      field: "sampleType",
      sortable: true,
      wrap: true,
    },
    {
      title: "Color",
      field: "color",
      sortable: true,
    },
    {
      title: "Size",
      field: "sizeName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Destination Port",
      field: "destPortName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Qty",
      field: "qty",
      sortable: true,
      wrap: true,
    },
  ];
  return (
    <>
      <ToastLoad />
      {/* <MaterialTable
        title={"HO Req No : " + sampleBulkDetails[0]?.reqNo}
        columns={columnsSizeDetails}
        data={sampleBulkDetails}
        icons={tableIcons}
        options={{
          paging: false,
          headerStyle: {
            position: "sticky",
            top: "0",
            backgroundColor: "#066791",
            color: "#fff",
            fontSize: "10px",
            padding: "0px 15px 0px",
          },
          cellStyle: {
            padding: "0px 15px 0px",
          },
          maxBodyHeight: "250px",
        }}
      /> */}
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
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={date}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                      }}
                      ref={register}
                      disabled={
                        // findClickedCount
                        //   ? findClickedCount > 0
                        //     ? true
                        //     : false
                        //   : ""
                        data2.length > 0 ? true : false
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">From:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      defaultValue={{
                        value: selectedUserDepartment.value,
                        label: selectedUserDepartment.label,
                      }}
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          defaultValue={{
                            value: selectedUserDepartment.value,
                            label: selectedUserDepartment.label,
                          }}
                          options={userDeperatment}
                          onChange={(e) => {
                            console.log(globalValue);

                            onChange(e.label);
                            setSelectedUserDepartment({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedUserDepartment.value,
                            label: selectedUserDepartment.label,
                          }}
                          isDisabled
                        />
                      )}
                      name="department"
                      control={control}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              {parseInt(selectedUserDepartment.value) === 9 ||
              parseInt(selectedUserDepartment.value) === 16 ||
              parseInt(selectedUserDepartment.value) === 11 ? (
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            defaultValue={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                            options={companyOption}
                            onChange={(e) => {
                              console.log(globalValue);

                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              InsertGatePassNo();
                              loadUserOptions();
                              // loadRequisitionNo(e.label);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                            isDisabled={
                              findClickedCount
                                ? findClickedCount > 0
                                  ? true
                                  : false
                                : ""
                            }
                          />
                        )}
                        name="company"
                        control={control}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
              {parseInt(selectedUserDepartment.value) === 9 ||
              parseInt(selectedUserDepartment.value) === 16 ||
              parseInt(selectedUserDepartment.value) === 11 ? (
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label text-white required">
                        HO Req No:
                      </label>
                    </div>
                    <div className="col-md-7">
                      <input
                        autoComplete="off"
                        type="text"
                        style={{ ...inputStyle, height: "18px" }}
                        name="requisitionNo"
                        value={sampleBulkDetails[0]?.reqNo}
                        ref={register}
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label text-white required">
                        Req No:
                      </label>
                    </div>
                    <div className="col-md-7">
                      <input
                        autoComplete="off"
                        type="text"
                        style={{ ...inputStyle, height: "18px" }}
                        name="requisitionNo"
                        value={gatePass ? gatePass : ""}
                        ref={register}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>

            {parseInt(selectedUserDepartment.value) === 9 ||
            parseInt(selectedUserDepartment.value) === 16 ||
            parseInt(selectedUserDepartment.value) === 11 ? (
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Sample Type:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        defaultValue={{
                          value: selectedSampleType.value,
                          label: selectedSampleType.label,
                        }}
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            defaultValue={{
                              value: selectedSampleType.value,
                              label: selectedSampleType.label,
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
                        name="sampletype"
                        control={control}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Sample From:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        defaultValue={{
                          value: selectedSampleFrom.value,
                          label: selectedSampleFrom.label,
                        }}
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            defaultValue={{
                              value: selectedSampleFrom.value,
                              label: selectedSampleFrom.label,
                            }}
                            options={sampleFromOption ? sampleFromOption : ""}
                            onChange={(e) => {
                              onChange(e.label);

                              if (
                                selectedCompany.value == "" ||
                                selectedCompany.value == 0 ||
                                selectedCompany.value == null
                              ) {
                                toast.error("Please select company...");
                                return;
                              } else {
                                if (e.label == "Sewing Line") {
                                  setToggleDropdown("PPC");
                                  loadBuyerOptions("PPC");
                                } else if (e.label == "Finishing Line") {
                                  setToggleDropdown("POLY");
                                  loadBuyerOptions("POLY");
                                } else {
                                  loadBuyerOptions("PPC");
                                }
                              }

                              setSelectedSampleFrom({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedSampleFrom.value,
                              label: selectedSampleFrom.label,
                            }}
                          />
                        )}
                        name="samplefrom"
                        control={control}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="row form-group">
                      <label className="col-md-2  control-label p-0">
                        IsReturn ?
                      </label>
                      <div className="col-lg-2">
                        <input
                          style={{ height: "20px", width: "20px" }}
                          type="checkbox"
                          id="isFinal"
                          name="isreturn"
                          checked={isReturn === 1 ? "checked" : ""}
                          onChange={handelChangeIsReturnCheckBox}
                          ref={register}
                        />
                      </div>
                      {isReturn === 1 ? (
                        <div className="col-lg-6">
                          <input
                            type="date"
                            style={inputStyle}
                            name="returndate"
                            id="returndate"
                            defaultValue={returnDate}
                            value={returnDate}
                            onChange={(e) => {
                              setReturnDate(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                )}
                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Name Of To:
                        </label>
                      </div>

                      <div className="col-md-7">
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
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              disabled={
                                findClickedCount
                                  ? findClickedCount > 0
                                    ? true
                                    : false
                                  : false
                              }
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
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Address:
                        </label>
                      </div>
                      <div className="col-lg-7">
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
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              disabled={
                                findClickedCount
                                  ? findClickedCount > 0
                                    ? true
                                    : false
                                  : false
                              }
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
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Attention:
                        </label>
                      </div>
                      <div className="col-lg-7">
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
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              disabled={
                                findClickedCount
                                  ? findClickedCount > 0
                                    ? true
                                    : false
                                  : false
                              }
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
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {selectedSampleFrom.label && (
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
                          name="referenceby"
                          defaultValue={{
                            value: selectedUser.value,
                            label: selectedUser.label,
                          }}
                          render={({ onChange, value, label, name, ref }) => (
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
                              isDisabled={
                                findClickedCount
                                  ? findClickedCount > 0
                                    ? true
                                    : false
                                  : false
                              }
                              ref={register}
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
                )}

                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Ref Mobile:
                        </label>
                      </div>
                      <div className="col-lg-7">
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
                          render={({ onChange, value, label, name, ref }) => (
                            <Autocomplete
                              // readOnly={isReadOnly}
                              id={"combo-box-demo"}
                              disabled={
                                findClickedCount
                                  ? findClickedCount > 0
                                    ? true
                                    : false
                                  : false
                              }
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
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Buyer:</label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          defaultValue={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          render={({ onChange, value }) => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={buyerOption}
                              onChange={(e) => {
                                if (
                                  dataGetClickedCount &&
                                  dataGetClickedCount > 0 &&
                                  parseInt(buyerCheck) !== parseInt(e.value)
                                ) {
                                  toast.warning("Please select same buyer...");
                                  return;
                                } else {
                                  setBuyerCheck(e.value);
                                  onChange(e.label);
                                  setSeason([]);
                                  setStyleOption([]);
                                  setPoOption([]);
                                  setColorOption([]);

                                  setSelectedSeason({ value: "", label: "" });
                                  setSelectedStyle({ value: "", label: "" });
                                  setSelectedPo({ value: "", label: "" });
                                  setSelectedColor({ label: "", value: "" });
                                  // setData([]);

                                  handleChangeBuyer(
                                    selectedCompany.value,
                                    e.value
                                  );

                                  setSelectedBuyer({
                                    label: e.label,
                                    value: e.value,
                                  });
                                }
                              }}
                              value={{
                                value: selectedBuyer.value,
                                label: selectedBuyer.label,
                              }}
                            />
                          )}
                          name="buyer"
                          control={control}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {selectedSampleFrom.label && (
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
                            defaultValue={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                defaultValue={{
                                  value: selectedSeason.value,
                                  label: selectedSeason.label,
                                }}
                                options={season}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setStyleOption([]);

                                  setStyleNotMatchOption([]);
                                  setColorNotMatchOption([]);
                                  setPoOption([]);
                                  setSelectedStyle({ value: "", label: "" });
                                  setSelectedPo({ value: "", label: "" });
                                  setColorOption([]);
                                  setSelectedColor({ label: "", value: "" });
                                  // setData([]);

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
                )}
                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4  control-label required">
                          Style :
                        </label>
                        <div className="col-md-7 ">
                          <Controller
                            control={control}
                            name="style"
                            defaultValue={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                options={styleOption}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setPoOption([]);
                                  setSelectedPo({ value: "", label: "" });
                                  setColorOption([]);
                                  setSelectedColor({ label: "", value: "" });

                                  // setData([]);
                                  // setTotalBalance(0);

                                  setSelectedStyle({
                                    label: e.label,
                                    value: e.value,
                                  });

                                  loadColor(
                                    selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    e.value,
                                    0,
                                    0
                                  );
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
                      {styleNotMatchOption.length > 0 && (
                        <div className="row form-group">
                          <label className="col-md-4  control-label">
                            Not Match :
                          </label>
                          <div className="col-md-7 ">
                            <div className="row">
                              {styleNotMatchOption.map((v) => (
                                <span
                                  style={{
                                    color: "white",
                                    backgroundColor: "gray",
                                    padding: "0px 3px 0px 3px",
                                    margin: "2px",
                                    borderRadius: "5px",
                                  }}
                                >
                                  {v.label}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {selectedSampleFrom.label && (
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Color:</label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="color"
                          defaultValue={{
                            label: selectedColor.label,
                            value: selectedColor.value,
                          }}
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
                                  // setData([]),
                                  setTotalBalance(0),
                                  setSelectedTransferPo([]),
                                  setSelectedTransferPo({
                                    value: "",
                                    label: "",
                                  }),

                                  setSelectedColor({
                                    label: val.label,
                                    value: val.value,
                                  }),

                                  setPoOption([]),
                                  setSelectedPo({ value: "", label: "" }),

                                  loadPo(
                                    selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    0
                                  )
                                )
                              }
                              value={{
                                label: selectedColor.label,
                                value: selectedColor.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                          ref={register}
                        />
                      </div>
                    </div>
                    {colorNotMatchOption.length > 0 && (
                      <div className="row form-group">
                        <label className="col-md-4  control-label">
                          Not Match :
                        </label>
                        <div className="col-md-7 ">
                          <div className="row">
                            {colorNotMatchOption.map((v) => (
                              <span
                                style={{
                                  color: "white",
                                  backgroundColor: "gray",
                                  padding: "0px 3px 0px 3px",
                                  margin: "2px",
                                  borderRadius: "5px",
                                }}
                              >
                                {v.label}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      {selectedSampleFrom.label == "After Closing" ? (
                        <label className="control-label">PO:</label>
                      ) : (
                        <label className="control-label required">PO:</label>
                      )}
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="po"
                        defaultValue={{
                          label: selectedPo.label,
                          value: selectedPo.value,
                        }}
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
                            options={poOption ? poOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setTotalBalance(0),
                                setSelectedTransferPo([]),
                                setSelectedTransferPo({
                                  value: "",
                                  label: "",
                                }),

                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedPo.label,
                              value: selectedPo.value,
                            }}
                            isDisabled={
                              selectedSampleFrom.label == "After Closing"
                                ? true
                                : false
                            }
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
                      <label className="control-label ">Remarks:</label>
                    </div>
                    <div className="col-lg-7">
                      <textarea
                        style={inputStyle}
                        name="Remarks"
                        placeholder="Enter Remarks"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        ref={register}
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Attach File :</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="file"
                        id="sample-req-doc"
                        accept="image/*,.pdf"
                        onChange={handleChangeUpload}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="form-group col-md-3 justify-content-end"
                  style={{ paddingRight: "18px" }}
                >
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        setFindClickedCount(findClickedCount + 1);
                        getSampleData();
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
                </div>
                {selectedBuyer.value && (
                  <div className="form-group col-md-3">
                    <div className="row form-group">
                      <label className="col-md-4  control-label p-0">
                        Has Store Item ?
                      </label>
                      <div className="col-lg-7">
                        <input
                          name="hasaccessories"
                          style={{ height: "20px", width: "20px" }}
                          type="checkbox"
                          id="hasAccessories"
                          checked={hasAccessories === true ? "checked" : ""}
                          onChange={handelChangeHasAccessoriesCheckBox}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              ""
            )}
            {parseInt(selectedUserDepartment.value) === 9 ||
            parseInt(selectedUserDepartment.value) === 16 ||
            parseInt(selectedUserDepartment.value) === 11 ? (
              <div className="form-row mt-3">
                {data2.length > 0 && (
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        title="INCREMENT DETAILS"
                        onSelectionChange={handleSelectChangePo}
                        columns={tempDataColumns}
                        data={data2}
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
                          maxBodyHeight: "200px",
                          minBodyHeight: "200px",
                          overflowY: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                        }}
                      />
                    </Grid>
                  </Grid>
                )}
                {data2.length > 0 && (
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
                                AddToList();
                              }}
                              // disabled={data1.length > 0 ? true : false}
                            >
                              {" "}
                              <i className="fa fa-plus"></i>
                              Add To List
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                components={{
                  Body: (props) => (
                    <>
                      <MTableBody {...props} />
                      <TableFooter>
                        <TableRow>
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "right",
                              fontWeight: "bolder",
                            }}
                            colSpan={11}
                          />
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "right",
                              fontWeight: "bold",
                            }}
                            colSpan={1}
                          >
                            Total:
                          </TableCell>
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "center",
                              fontWeight: "bold",
                            }}
                            colSpan={1}
                          >
                            {total ? total : 0}
                          </TableCell>
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "right",
                              fontWeight: "bold",
                            }}
                            colSpan={2}
                          ></TableCell>
                        </TableRow>
                      </TableFooter>
                    </>
                  ),
                }}
                title="Sample Requisition"
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data ? data : ""}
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
              />
            </Grid>
          </Grid>
        </div>
      )}

      {/* Accessories List */}
      {accessoriesData.length > 0 && (
        <div className="mt-3">
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="Accessories Requisition"
                columns={accessoriesColumns}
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
                  search: false,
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
              />
            </Grid>
          </Grid>
        </div>
      )}
      {(data.length > 0 || accessoriesData.length > 0) && (
        <div className="form-group col-md-12">
          <div className="form-row justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  setIsSubmitDisabled(true);
                  postAllData();
                }}
                disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                SUBMIT
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Create SampleType */}
      <React.Fragment>
        <Modal
          show={showSampleModal}
          onHide={handleCloseSampleModal}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setShowSampleModal(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Sample Type Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-md-12">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Sample Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      autoComplete="off"
                      type="text"
                      style={inputStyle}
                      id="sampletypecreate"
                      name="sampletypecreate"
                      placeholder="Enter Sample Type"
                      // value={Length}
                      //ref={register}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setNewSampleName(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postSampleType}>
              Save
            </Button>

            <Button variant="danger" onClick={(e) => setShowSampleModal(false)}>
              Close
            </Button>

            <Button variant="danger" onClick={resetModalForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      <div className="modal-container">
        <Modal
          dialogClassName="my-modal"
          show={showModalProp}
          onHide={() => handleCloseProp()}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>
              <i
                className="fa fa-bars"
                aria-hidden="true"
                style={{ color: "green" }}
              ></i>
              &nbsp;&nbsp;&nbsp;&nbsp; Accessories Requisition
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <AccessoriesGatepass
              setAccessoriesData={setAccessoriesData}
              accessoriesData={accessoriesData}
              accessoriesTotal={accessoriesTotal}
              setAccessoriesTotal={setAccessoriesTotal}
              setShowModalProp={setShowModalProp}
              setHasAccessories={setHasAccessories}
              gatepass={gatePass}
              selectedcompany={selectedCompany}
              selectedbuyer={selectedBuyer}
              selectedseason={selectedSeason}
              selectedstyle={selectedStyle}
              selectednameofto={selectedNameOfTo}
              selectedaddress={selectedAddress}
              selectedattention={selectedAttention}
              selectedrefmobile={selectedRefMobile}
              selecteduser={selectedUser}
              sampledate={date}
              fromsamplepage={true}
              sendDataToParent={handleDataFromChild}
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="danger" onClick={() => handleCloseProp()}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}
export default MerchantSampleRequisition;
