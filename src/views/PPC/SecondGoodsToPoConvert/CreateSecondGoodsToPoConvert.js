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

function CreateSecondGoodsToPoConvert() {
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

  const [poStatusOption, setPoStatusOption] = useState([
    {
      label: "Without Poly",
      value: "Without Poly",
    },
    {
      label: "With Poly",
      value: "With Poly",
    },
    // {
    //   label: "With Cartoon",
    //   value: "With Cartoon",
    // },
  ]);
  const [selectedPoStatus, setSelectedPoStatus] = useState({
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

  const [takenPcs, setTakenPcs] = useState(0);

  // const [userList, setUserList] = useState([]);
  // const [selectedUser, setSelectedUser] = useState({
  //   label: "",
  //   value: "",
  // });

  const [orderCompanyOption, setOrderCompanyOption] = useState([]);
  const [selectedOrderCompany, setSelectedOrderCompany] = useState({
    label: "",
    value: "",
  });

  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });

  const [OrderBuyerOption, setOrderBuyerOption] = useState();
  const [selectedOrderBuyer, setSelectedOrderBuyer] = useState({
    label: "",
    value: "",
  });

  const [orderSeasonOptions, setOrderSeasonOptions] = useState(null);
  const [selectedOrderSeason, setSelectedOrderSeason] = useState({
    label: "",
    value: "",
  });

  const [orderStyleOption, setOrderStyleOption] = useState(null);
  const [selectedOrderStyle, setSelectedOrderStyle] = useState({
    label: "",
    value: "",
  });

  const [orderPoOption, setOrderPoOption] = useState(null);
  const [selectedOrderPo, setSelectedOrderPo] = useState({
    label: "",
    value: "",
  });

  const [orderColorOption, setOrderColorOption] = useState(null);

  const [selectedOrderColor, setSelectedOrderColor] = useState({
    label: "",
    value: "",
  });

  const [orderSizeOption, setOrderSizeOption] = useState(null);
  const [selectedOrderSize, setSelectedOrderSize] = useState({
    label: "",
    value: "",
  });

  // const [orderOperationOption, setOrderOperationOption] = useState(null);
  // const [selectedOrderOperation, setSelectedOrderOperation] = useState({
  //   label: "",
  //   value: "",
  // });

  const [orderBuyDateOption, setOrderBuyDateOption] = useState(null);
  const [selectedOrderBuyDate, setSelectedOrderBuyDate] = useState({
    label: "",
    value: "",
  });
  const [orderShipDateOption, setOrderShipDateOption] = useState(null);
  const [selectedOrderShipDate, setSelectedOrderShipDate] = useState({
    label: "",
    value: "",
  });
  const [orderSetCodeOption, setOrderSetCodeOption] = useState(null);
  const [selectedOrderSetCode, setSelectedOrderSetCode] = useState({
    label: "",
    value: "",
  });
  const [orderProtoOption, setOrderProtoOption] = useState(null);
  const [selectedOrderProto, setSelectedOrderProto] = useState({
    label: "",
    value: "",
  });
  const [orderDestinationPlaceOption, setOrderDestinationPlaceOption] =
    useState(null);
  const [selectedOrderDestinationPlace, setSelectedOrderDestinationPlace] =
    useState({
      label: "",
      value: "",
    });

  const [orderDeliveryPlaceOption, setOrderDeliveryPlaceOption] =
    useState(null);
  const [selectedOrderDeliveryPlace, setSelectedOrderDeliveryPlace] = useState({
    label: "",
    value: "",
  });
  const [orderItemNumberOption, setOrderItemNumberOption] = useState(null);
  const [selectedOrderItemNumber, setSelectedOrderItemNumber] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    // getDate();
    getDateTime();
    loadCompany();
    // loadBuyerOptions();
    // loadUserOptions();
    loadOrderCompany();
  }, []);

  const loadOrderCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setOrderCompanyOption(res.data.res);
    });
  };

  const loadFloor = (company) => {
    debugger;
    instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(company)}`)
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadOrderBuyerOptions = (company) => {
    instance
      .post(
        `stock_balance_declaration/get_buyer_by_company/${encodeURIComponent(
          company
        )}`
      )
      .then((res) => setOrderBuyerOption(res.data.res));
  };

  const handleChangeOrderBuyer = (company, value) => {
    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/get_season_by_company_buyer/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setOrderSeasonOptions(res.data.res));
  };

  const handleChangeOrderSeason = (company, buyerId, seasonId, styleName) => {
    debugger;

    var param1 = company ? company : 0;
    var param2 = buyerId ? buyerId : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = styleName ? styleName : 0;

    instance
      .post(
        `stock_balance_declaration/get_style_by_company_buyer_season/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setOrderStyleOption(res.data.res));
  };

  //   const handleChangeSeason = (season) => {
  //     var buyer = selectedBuyer.value;
  //     var season = season;
  //     instance
  //       .post(`Common/getStyleBuyerSeason/${buyer}/${season}`)
  //       .then((res) => setStyleOption(res.data.res));
  //   };

  const loadPoOptionsOnOrderStyleChange = async (
    //cmpny,
    byr,
    sgn,
    styleid,
    po
  ) => {
    //var Cmpny = cmpny ? cmpny : 0;
    var Byr = byr ? byr : 0;
    var Sgn = sgn ? sgn : 0;
    debugger;
    return instance
      .post(
        `stock_balance_declaration/get_po_by_buyer_season_style/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => setOrderPoOption(res.data.res));
  };

  const loadColorOptionOnOrderPoStyleChange = async (
    cmpny,
    byr,
    sgn,
    style,
    po,
    color
  ) => {
    debugger;
    var Cmpny = cmpny ? cmpny : 0;
    var Byr = byr ? byr : 0;
    var Sgn = sgn ? sgn : 0;
    var Style = style ? style : 0;
    var Po = po ? po : 0;
    var Color = color ? color : 0;
    return instance
      .post(
        `stock_balance_declaration/get_color_by_company_buyer_season_style_Po/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}`
      )
      .then((res) => setOrderColorOption(res.data.res));
  };

  const loadSizeOptionOnOrderPoStyleColorChange = async (
    cmpny,
    byr,
    sgn,
    style,
    po,
    color
  ) => {
    debugger;
    var Cmpny = cmpny ? cmpny : 0;
    var Byr = byr ? byr : 0;
    var Sgn = sgn ? sgn : 0;
    var Style = style ? style : 0;
    var Po = po ? po : 0;
    var Color = color ? color : 0;
    return instance
      .post(
        `stock_balance_declaration/get_size_by_company_buyer_season_style_Po_color/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}`
      )
      .then((res) => setOrderSizeOption(res.data.res));
  };

  const handleChangeSize = async (cmpny, byr, sgn, style, po, color, size) => {
    debugger;
    var Cmpny = cmpny ? cmpny : 0;
    var Byr = byr ? byr : 0;
    var Sgn = sgn ? sgn : 0;
    var Style = style ? style : 0;
    var Po = po ? po : 0;
    var Color = color ? color : 0;
    var Size = size ? size : 0;

    instance
      .post(
        `stock_balance_declaration/get_buydate_by_company_buyer_season_style_Po_color_size/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
      )
      .then((res) => setOrderBuyDateOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_shipdate_by_company_buyer_season_style_Po_color_size/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
      )
      .then((res) => setOrderShipDateOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_setcode_by_company_buyer_season_style_Po_color_size/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
      )
      .then((res) => setOrderSetCodeOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_proto_by_company_buyer_season_style_Po_color_size/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
      )
      .then((res) => setOrderProtoOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_destination_place_by_company_buyer_season_style_Po_color_size/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
      )
      .then((res) => setOrderDestinationPlaceOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_delivery_place_by_company_buyer_season_style_Po_color_size/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
      )
      .then((res) => setOrderDeliveryPlaceOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_item_number_by_company_buyer_season_style_Po_color_size/${encodeURIComponent(
          Cmpny
        )}/${encodeURIComponent(Byr)}/${encodeURIComponent(
          Sgn
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
      )
      .then((res) => setOrderItemNumberOption(res.data.res));
  };

  // const loadUserOptions = (id) => {
  //   console.log(id);
  //   id === undefined ? (id = "undefined") : (id = id);
  //   debugger;
  //   return instance.post(`Common/GetDropDownUser/${id}`).then((res) => {
  //     var arr = [];
  //     var result = res.data.res;
  //     result.forEach((element) => {
  //       element.value = element.id;
  //       element.label = element.username;
  //       arr.push(element);
  //     });
  //     setUserList(arr);
  //   });
  // };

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
                    "Laycutting/CreateUpdateMaster",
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
  const loadSecondGoodsData = () => {
    setData([]);
    // setData1([]);
    debugger;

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

    // const companyid = 2;
    // const buyerid = 10;
    // const seasonid = 1169;
    // const styleid = 1814;
    // const color = "Bark";
    // const size = "2XLR";

    debugger;
    if (buyerid && seasonid && styleid && color && size) {
      instance
        .post(
          `stock_balance_declaration/get_second_goods_summary_for_convert/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(size)}/${encodeURIComponent(datee)}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);

          debugger;
          if (result) {
            setData(result);
            // setTableShow(true);

            setTakenPcs(0);
            loadOrderCompany();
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
      .post(`stock_balance_declaration/Get_Second_Goods_Company`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = (companyid) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Second_Goods_Buyer/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (cmpny, value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_Second_Goods_Season/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (cmpny, byr, sgn, styl) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Second_Goods_Style/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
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

  const loadColorOptions = (cmpny, byr, sgn, styl, color) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Second_Goods_Color/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        // allcolor.unshift({ value: "0", label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (cmpny, byr, sgn, styl, color, size) => {
    return instance
      .post(
        `stock_balance_declaration/Get_Second_Goods_Size/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        // allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };
  const resetForm = (e) => {
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption(null);

    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });

    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    setColorOption([]);
    setSizeOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });

    setSelectedNameOfTo("");
    setSelectedAddress("");
    setSelectedAttention("");

    // setUserList([]);
    // setSelectedUser({ label: "", value: "" });
    // loadUserOptions();

    setTakenPcs(0);
    setLeftoverData([]);

    setData([]);
    setTotalTakenQty(0);

    setSelectedPoStatus({ lable: "", value: "" });

    // loadBuyerOptions();
    loadCompany();
    // getGridList(0, 0, 0, 0, 0);
  };

  const resetOrderForm = (e) => {
    setSelectedOrderCompany({ label: "", value: "" });
    setOrderCompanyOption(null);

    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });

    setSelectedOrderBuyer({ label: "", value: "" });
    setOrderBuyerOption(null);

    setSelectedOrderStyle({ label: "", value: "" });
    setOrderStyleOption(null);

    setOrderPoOption(null);
    setSelectedOrderPo({ label: "", value: "" });

    setOrderSeasonOptions(null);
    setSelectedOrderSeason({ label: "", value: "" });

    setOrderColorOption([]);
    setSelectedOrderColor({ label: "", value: "" });

    setOrderSizeOption([]);
    setSelectedOrderSize({ label: "", value: "" });

    setOrderBuyDateOption();
    setSelectedOrderBuyDate({ label: "", value: "" });

    setOrderShipDateOption();
    setSelectedOrderShipDate({ label: "", value: "" });

    setOrderSetCodeOption();
    setSelectedOrderSetCode({ label: "", value: "" });

    setOrderProtoOption();
    setSelectedOrderProto({ label: "", value: "" });

    setOrderDestinationPlaceOption();
    setSelectedOrderDestinationPlace({ label: "", value: "" });

    setOrderDeliveryPlaceOption();
    setSelectedOrderDeliveryPlace({ label: "", value: "" });

    setOrderItemNumberOption();
    setSelectedOrderItemNumber({ label: "", value: "" });
    loadPoOptionsOnOrderStyleChange(
      //  selectedCompany.value,
      selectedBuyer.value,
      selectedSeason.value,
      selectedStyle.value,
      0
    );
    loadFloor(selectedCompany.label);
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

  const handleSecondGoodsToPoConvert = (rowData) => {
    // let company = selectedOrderCompany.value;
    // let floor = selectedFloor.label;
    // let buyer = selectedOrderBuyer.value;
    // let season = selectedOrderSeason.value;
    // let style = selectedOrderStyle.value;
    // let po = selectedOrderPo.label;
    // let color = selectedOrderColor.label;
    // let size = selectedOrderSize.label;

    // let buydate = selectedOrderBuyDate.label;
    // let shipdate = selectedOrderShipDate.label;
    // let setcode = selectedOrderSetCode.value;
    // let proto = selectedOrderProto.value;
    // let destinationplace = selectedOrderDestinationPlace.value;
    // let deliveryplace = selectedOrderDeliveryPlace.value;
    // let itemnumber = selectedOrderItemNumber.value;

    let company = selectedCompany.value;
    let floor = selectedFloor.label;
    let buyer = selectedBuyer.value;
    let season = selectedSeason.value;
    let style = selectedStyle.value;
    let po = selectedOrderPo.label;
    let color = selectedColor.label;
    let size = selectedSize.label;

    let buydate = selectedOrderBuyDate.label;
    let shipdate = selectedOrderShipDate.label;
    let setcode = selectedOrderSetCode.value;
    let proto = selectedOrderProto.value;
    let destinationplace = selectedOrderDestinationPlace.value;
    let deliveryplace = selectedOrderDeliveryPlace.value;
    let itemnumber = selectedOrderItemNumber.value;

    if (
      selectedPoStatus.label &&
      company &&
      floor &&
      buyer &&
      season &&
      style &&
      po &&
      color &&
      size &&
      (orderBuyDateOption.length > 0 && selectedOrderBuyDate.label == ""
        ? false
        : true) &&
      (orderShipDateOption.length > 0 && selectedOrderShipDate.label == ""
        ? false
        : true) &&
      (orderSetCodeOption.length > 0 && selectedOrderSetCode.label == ""
        ? false
        : true) &&
      (orderProtoOption.length > 0 && selectedOrderProto.label == ""
        ? false
        : true) &&
      (orderDestinationPlaceOption.length > 0 &&
      selectedOrderDestinationPlace.label == ""
        ? false
        : true) &&
      (orderDeliveryPlaceOption.length > 0 &&
      selectedOrderDeliveryPlace.label == ""
        ? false
        : true) &&
      (orderItemNumberOption.length > 0 && selectedOrderItemNumber.label == ""
        ? false
        : true) &&
      rowData.takenqty
    ) {
      debugger;
      const poConvertData = {};
      poConvertData.Id = 0;
      poConvertData.postatus = selectedPoStatus.label;
      poConvertData.company = company;
      poConvertData.floor = floor;
      poConvertData.buyer = buyer;
      poConvertData.season = season;
      poConvertData.style = style;
      poConvertData.po = po;
      poConvertData.color = color;
      poConvertData.size = rowData.Size;
      poConvertData.buydate = buydate ? buydate : null;
      poConvertData.shipdate = shipdate ? shipdate : null;
      poConvertData.setcode = setcode;
      poConvertData.proto = proto;
      poConvertData.destinationplace = destinationplace;
      poConvertData.deliveryplace = deliveryplace;
      poConvertData.itemnumber = itemnumber;
      poConvertData.takenqty = rowData.takenqty;
      // poConvertData.detailsid = rowData.DetailsId;

      poConvertData.active = 1;
      const poData = { ...poConvertData, ...globalValue };
      instance
        .post(
          "stock_balance_declaration/PPC_Second_Goods_To_Po_Convert",
          JSON.stringify(poData)
        )
        .then((res) => {
          var result = res.data.res;
          if (result > 0) {
            toast.success(`Successfully Saved`);
            // resetForm();
            setData([]);
            resetOrderForm();
          } else {
            toast.error("Data not converted.");
          }
        });
    } else {
      toast.error("Please select all required fields");
    }
  };
  var columns = [
    {
      title: "id",
      field: "id",
      hidden: true,
    },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    //   editComponent: (rowData) => {
    //     return <input type="text" style={inputStyle} disabled />;
    //   },
    // },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    // {
    //   title: "Total Second Goods",
    //   field: "TotalSecondGoods",
    // },
    {
      title: "Available Second Goods",
      field: "TotalBalance",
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
                  if (parseInt(e.target.value) > props.TotalBalance) {
                    toast.warning("Can't take more than available");
                    props.takenqty = props.TotalBalance;
                    props.AvailableBalance = 0;
                  } else {
                    if (e.target.value == "") {
                      props.AvailableBalance = props.TotalBalance;
                      props.takenqty = "";
                    } else {
                      props.takenqty = parseInt(e.target.value);
                      props.AvailableBalance =
                        props.TotalBalance - parseInt(e.target.value);
                    }
                  }
                }
              });

              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "ACTION",
      filtering: false,
      headerStyle: {
        textAlign: "right",
      },
      cellStyle: {
        textAlign: "right",
      },
      // field: "Transfer",

      render: (props, olddata, row) => {
        // debugger;
        return (
          <button
            className="btn btn-primary rounded-0"
            // style={{ fontSize: '0.75rem' }}
            // style={{ width: "150px", textAlign: "left" }}
            onClick={() => handleSecondGoodsToPoConvert(props)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Transfer"
            // disabled={isTransferDisabled}
          >
            Convert
            {/* <i className="fa fa-trash"></i> */}
          </button>
        );
      },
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
                        Po Status:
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
                            options={poStatusOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedPoStatus({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedPoStatus.value,
                              label: selectedPoStatus.label,
                            }}
                          />
                        )}
                        name="takentype"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                {/* 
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
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                width: 400,
                              }),
                            }}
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
                </div> */}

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

                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });

                              // loadRequisitionNo(e.label);
                              loadBuyerOptions(e.value);
                              loadFloor(e.label);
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

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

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
                                // loadPoOptions(e.value, 0, 0);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });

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
                                loadColorOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.value,
                                  0
                                ),
                                loadSizeOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.value,
                                  0,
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
                                // setData([])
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

                <div className="col-md-3">
                  <div className="pull-right">
                    <div className="row">
                      <div className="col-lg-12">
                        <ul className="list-inline m-0">
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-info ml-1"
                              onClick={() => {
                                loadSecondGoodsData();
                              }}
                              // disabled={leftoverData.length > 0}
                              data-toggle="tooltip"
                              data-placement="Find"
                              title="Find"
                            >
                              {/* <i className="fa fa-search"> </i> */}
                              Find
                            </button>
                          </li>
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-danger ml-1"
                              onClick={resetForm}
                              data-toggle="tooltip"
                              data-placement="Reset"
                              title="Reset"
                            >
                              {/* <i className="fa fa-repeat"> </i> */}
                              Reset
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
                              {/* <i className="fa fa-arrow-left"> </i> */}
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

        {data.length > 0 ? (
          <div>
            <div className="pt-2">
              <div
                className="card-body"
                style={{
                  backgroundColor: "rgb(139 223 139)",
                  paddingTop: "5px",
                }}
              >
                <h1 className="text-center  text-lg font-weight-bold mb-4 mt-2 ">
                  <span className="bg-info p-2">Transfer To</span>
                </h1>
                <div className="form-row">
                  {/* Floor Name  */}

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Floor:</label>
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
                              options={floorOption}
                              onChange={(e) => {
                                onChange(e.label);

                                setSelectedFloor({
                                  label: e.label,
                                  value: e.value,
                                });

                                setSelectedOrderPo({ label: "", value: "" });
                                setOrderPoOption([]);

                                setOrderColorOption([]);
                                setSelectedOrderColor({
                                  label: "",
                                  value: "",
                                });

                                setOrderSizeOption([]);
                                setSelectedOrderSize({
                                  label: "",
                                  value: "",
                                });

                                setOrderBuyDateOption();
                                setSelectedOrderBuyDate({
                                  label: "",
                                  value: "",
                                });

                                setOrderShipDateOption();
                                setSelectedOrderShipDate({
                                  label: "",
                                  value: "",
                                });

                                setOrderSetCodeOption();
                                setSelectedOrderSetCode({
                                  label: "",
                                  value: "",
                                });

                                setOrderProtoOption();
                                setSelectedOrderProto({
                                  label: "",
                                  value: "",
                                });

                                setOrderDestinationPlaceOption();
                                setSelectedOrderDestinationPlace({
                                  label: "",
                                  value: "",
                                });

                                setOrderDeliveryPlaceOption();
                                setSelectedOrderDeliveryPlace({
                                  label: "",
                                  value: "",
                                });

                                setOrderItemNumberOption();
                                setSelectedOrderItemNumber({
                                  label: "",
                                  value: "",
                                });
                                loadOrderBuyerOptions(
                                  selectedOrderCompany.value
                                );
                                loadPoOptionsOnOrderStyleChange(
                                  // selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  0
                                );
                              }}
                              value={{
                                value: selectedFloor.value,
                                label: selectedFloor.label,
                              }}
                            />
                          )}
                          name="floorname"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  {/* PO */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">PO:</label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="orderPO"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                // Fixes the overlapping problem of the component
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={orderPoOption ? orderPoOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.label, val.value),
                                  setSelectedOrderPo({
                                    label: val.label,
                                    value: val.value,
                                  }),

                                  setOrderColorOption([]),
                                  setSelectedOrderColor({
                                    label: "",
                                    value: "",
                                  }),
                                  setOrderSizeOption([]),
                                  setSelectedOrderSize({
                                    label: "",
                                    value: "",
                                  }),

                                  // setOrderOperationOption(),
                                  // setSelectedOrderOperation({
                                  //   label: "",
                                  //   value: "",
                                  // }),
                                  setOrderBuyDateOption(),
                                  setSelectedOrderBuyDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderShipDateOption(),
                                  setSelectedOrderShipDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderSetCodeOption(),
                                  setSelectedOrderSetCode({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderProtoOption(),
                                  setSelectedOrderProto({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDestinationPlaceOption(),
                                  setSelectedOrderDestinationPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDeliveryPlaceOption(),
                                  setSelectedOrderDeliveryPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderItemNumberOption(),
                                  setSelectedOrderItemNumber({
                                    label: "",
                                    value: "",
                                  }),

                                  loadColorOptionOnOrderPoStyleChange(
                                    selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    val.label,
                                    0
                                  ),
                                  handleChangeSize(
                                    selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    val.label,
                                    selectedColor.label,
                                    selectedSize.label
                                  )
                                )
                              }
                              onInputChange={(e, value) => {
                                if (value !== "") {
                                  loadPoOptionsOnOrderStyleChange(
                                    // selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    e
                                  );
                                }
                              }}
                              value={{
                                label: selectedOrderPo.label,
                                value: selectedOrderPo.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Color  */}
                  {/* <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Color:</label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="ordercolor"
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
                              getOptionValue={(e) => e.label}
                              options={orderColorOption ? orderColorOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderColor({
                                    label: val.label,
                                    value: val.label,
                                  }),

                                  setOrderSizeOption([]),
                                  setSelectedOrderSize({
                                    label: "",
                                    value: "",
                                  }),

                                  // setOrderOperationOption(),
                                  // setSelectedOrderOperation({
                                  //   label: "",
                                  //   value: "",
                                  // }),
                                  setOrderBuyDateOption(),
                                  setSelectedOrderBuyDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderShipDateOption(),
                                  setSelectedOrderShipDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderSetCodeOption(),
                                  setSelectedOrderSetCode({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderProtoOption(),
                                  setSelectedOrderProto({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDestinationPlaceOption(),
                                  setSelectedOrderDestinationPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDeliveryPlaceOption(),
                                  setSelectedOrderDeliveryPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderItemNumberOption(),
                                  setSelectedOrderItemNumber({
                                    label: "",
                                    value: "",
                                  }),

                                  loadSizeOptionOnOrderPoStyleColorChange(
                                    selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    selectedOrderPo.label,
                                    val.label
                                  )
                                )
                              }
                              onInputChange={(e, value) => {
                                if (value !== "") {
                                  loadColorOptionOnOrderPoStyleChange(
                                    selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    selectedOrderPo.label,
                                    e
                                  );
                                }
                              }}
                              value={{
                                label: selectedOrderColor
                                  ? selectedOrderColor.label
                                  : "",
                                value: selectedOrderColor
                                  ? selectedOrderColor.label
                                  : "",
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div> */}
                  {/* Size  */}
                  {/* <div className="form-group col-md-3">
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
                              options={orderSizeOption ? orderSizeOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderSize({
                                    label: val.label,
                                    value: val.value,
                                  }),

                                  // setOrderOperationOption(),
                                  // setSelectedOrderOperation({
                                  //   label: "",
                                  //   value: "",
                                  // }),

                                  setOrderBuyDateOption(),
                                  setSelectedOrderBuyDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderShipDateOption(),
                                  setSelectedOrderShipDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderSetCodeOption(),
                                  setSelectedOrderSetCode({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderProtoOption(),
                                  setSelectedOrderProto({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDestinationPlaceOption(),
                                  setSelectedOrderDestinationPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDeliveryPlaceOption(),
                                  setSelectedOrderDeliveryPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderItemNumberOption(),
                                  setSelectedOrderItemNumber({
                                    label: "",
                                    value: "",
                                  }),

                                  handleChangeSize(
                                    selectedCompany.value,
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    selectedOrderPo.label,
                                    selectedOrderColor.label,
                                    val.label
                                  )
                                )
                              }
                              value={{
                                label: selectedOrderSize.label,
                                value: selectedOrderSize.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div> */}

                  {/* Buy Date  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Buy Date:
                        </label>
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
                              options={
                                orderBuyDateOption ? orderBuyDateOption : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderBuyDate({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderBuyDate.label,
                                value: selectedOrderBuyDate.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Ship Date  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Ship Date:
                        </label>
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
                              options={
                                orderShipDateOption ? orderShipDateOption : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderShipDate({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderShipDate.label,
                                value: selectedOrderShipDate.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Set Code  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Set Code:
                        </label>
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
                              options={
                                orderSetCodeOption ? orderSetCodeOption : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  // getGridList(
                                  //   selectedBuyer.value,
                                  //   selectedSeason.value,
                                  //   val.value,
                                  //   selectedReq.value
                                  // ),
                                  setSelectedOrderSetCode({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderSetCode.label,
                                value: selectedOrderSetCode.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Proto  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Proto:</label>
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
                              options={orderProtoOption ? orderProtoOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  // getGridList(
                                  //   selectedBuyer.value,
                                  //   selectedSeason.value,
                                  //   val.value,
                                  //   selectedReq.value
                                  // ),
                                  setSelectedOrderProto({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderProto.label,
                                value: selectedOrderProto.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Destination Place  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Destination Place:
                        </label>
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
                              options={
                                orderDestinationPlaceOption
                                  ? orderDestinationPlaceOption
                                  : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  // getGridList(
                                  //   selectedBuyer.value,
                                  //   selectedSeason.value,
                                  //   val.value,
                                  //   selectedReq.value
                                  // ),
                                  setSelectedOrderDestinationPlace({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderDestinationPlace.label,
                                value: selectedOrderDestinationPlace.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Delivery Place  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Delivery Place:
                        </label>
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
                              options={
                                orderDeliveryPlaceOption
                                  ? orderDeliveryPlaceOption
                                  : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  // getGridList(
                                  //   selectedBuyer.value,
                                  //   selectedSeason.value,
                                  //   val.value,
                                  //   selectedReq.value
                                  // ),
                                  setSelectedOrderDeliveryPlace({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderDeliveryPlace.label,
                                value: selectedOrderDeliveryPlace.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Item Number */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Item Number:
                        </label>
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
                              options={
                                orderItemNumberOption
                                  ? orderItemNumberOption
                                  : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  // getGridList(
                                  //   selectedBuyer.value,
                                  //   selectedSeason.value,
                                  //   val.value,
                                  //   selectedReq.value
                                  // ),
                                  setSelectedOrderItemNumber({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderItemNumber.label,
                                value: selectedOrderItemNumber.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          SecondGoodsToPoConvert();
                        }}
                        // disabled={data1.length > 0 ? true : false}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Convert
                      </button>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>

            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="Sizewise Available Quantity"
                  columns={columns}
                  onSelectionChange={handleSelectChange}
                  data={data}
                  icons={tableIcons}
                  options={{
                    selection: false,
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
          </div>
        ) : null}

        <div>
          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-danger"
                    onClick={(e) => {
                      resetForm();
                      resetOrderForm();
                    }}
                    disabled={data.length > 0 ? false : true}
                  >
                    {" "}
                    Reset All
                  </button>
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
export default CreateSecondGoodsToPoConvert;
