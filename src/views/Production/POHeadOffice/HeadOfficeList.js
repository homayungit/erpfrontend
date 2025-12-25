import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { useTheme } from "@material-ui/core/styles";
import OrderTrack from "../POHeadOffice/OrderTrack";
import BuyerPoList from "../ProductionOrder/BuyerPoList";
import ExpandableStyleList from "./ExpandableStyleList";

////////////////
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import { Button, Modal } from "react-bootstrap";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

require("./styles.css");
function HeadOfficeList() {
  const globalValue = useContext(GlobalValue);

  const theme = useTheme();
  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const [loader, setLoader] = useState(false);
  const [hoPoList, setHoPOList] = useState();
  const [hoPoListOld, setHoPOListOld] = useState();
  const [page, setPage] = useState(1);
  const [orderCheckData, setOrderCheckData] = useState({});
  const [orderCheckDataAll, setOrderCheckDataAll] = useState([]);
  const [toggleStatus, setToggleStatus] = useState();
  const countPerPage = 15;
  const [orderTrackDataAll, setOrderTrackDataAll] = useState([]);

  const onRowExpandGetID = (e, row) => {
    setToggleStatus(e);
  };
  useEffect(() => {
    getOrderList();
    getHoPOList();
  }, [page]);

  const getOrderList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    await instance
      .post(
        "head_office/Get_Order_Check_Grid/?userId=" +
          encodeURIComponent(globalValue.userid),
        data
      )
      .then((res) => {
        if (res.data.res) {
          setOrderCheckData(res.data.res);
          setOrderCheckDataAll(res.data.res.items);
        }
      })
      .catch((err) => {
        setOrderCheckData({});
        setOrderCheckDataAll([]);
      });
  };

  const getHoPOList = async () => {
    setLoader(true);
    await instance
      .post(`head_office/ho_Po_Received_summary_grid`)
      .then((res) => {
        if (res.data.res) {
          var Dt = JSON.parse(res.data.res);
          setHoPOList(Dt);
          setHoPOListOld(Dt);
          setLoader(false);
        }
      })
      .catch((err) => {
        setHoPOList([]);
        setLoader(false);
      });
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    columns: {
      style: {
        minWidth: "auto", // override the row height
        width: "auto", // override the row height
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  // ---------------------------------------

  const [buyerCode, setBuyerCode] = useState("");
  const [buyerShortName, setBuyerShortName] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [seasonName, setSeasonName] = useState("");
  const [yearName, setYearName] = useState("");

  const FilterOrderCheckValue = async (e, from) => {
    var srchvalue = e.target.value.toString().toLowerCase();
    if (from === "buyerCode") setBuyerCode(srchvalue);
    else if (from === "buyerShortName") setBuyerShortName(srchvalue);
    else if (from === "buyerName") setBuyerName(srchvalue);
    else if (from === "brandName") setBrandName(srchvalue);
    else if (from === "seasonName") setSeasonName(srchvalue);
    else if (from === "yearName") setYearName(srchvalue);
    e.preventDefault();

    if (
      (from !== "buyerCode" ? buyerCode : srchvalue) ||
      (from !== "buyerShortName" ? buyerShortName : srchvalue) ||
      (from !== "buyerName" ? buyerName : srchvalue) ||
      (from !== "brandName" ? brandName : srchvalue) ||
      (from !== "seasonName" ? seasonName : srchvalue) ||
      (from !== "yearName" ? yearName : srchvalue)
    ) {
      var searchData = orderCheckDataAll.filter((item) => {
        if (
          item.buyerCode
            .toString()
            .toLowerCase()
            .includes(from !== "buyerCode" ? buyerCode : srchvalue) &&
          item.buyerShortName
            .toString()
            .toLowerCase()
            .includes(from !== "buyerShortName" ? buyerShortName : srchvalue) &&
          item.buyerName
            .toString()
            .toLowerCase()
            .includes(from !== "buyerName" ? buyerName : srchvalue) &&
          item.brandName
            .toString()
            .toLowerCase()
            .includes(from !== "brandName" ? brandName : srchvalue) &&
          item.seasonName
            .toString()
            .toLowerCase()
            .includes(from !== "seasonName" ? seasonName : srchvalue) &&
          item.yearName
            .toString()
            .toLowerCase()
            .includes(from !== "yearName" ? yearName : srchvalue)
        )
          return item;
      });
      if (searchData.length > 0) {
        orderCheckData.items = searchData;
        setOrderCheckData(orderCheckData);
      } else {
        toast.error("No Item Found...!!!");
      }
    } else {
      orderCheckData.items = orderCheckDataAll;
      setOrderCheckData(orderCheckData);
    }

    if (orderCheckData.items.length > 0)
      setTimeout(() => {
        document.getElementById(from).focus();
      }, 0);
  };

  const orderCheckColumns = [
    {
      name: "Buyer Code",
      // name: (
      //   <div className="col">
      //     Buyer Code
      //     <input
      //       id="buyerCode"
      //       type="text"
      //       placeholder="Search..."
      //       value={buyerCode}
      //       onChange={(e) => FilterOrderCheckValue(e, "buyerCode")}
      //       style={{ width: "80%", color: "Black" }}
      //     />
      //   </div>
      // ),
      selector: "buyerCode",
      sortable: true,
      width: "100px",
      left: true,
    },
    {
      //name: "Buyer Short Name",
      name: (
        <div className="col">
          Buyer Short Name
          <input
            id="buyerShortName"
            type="text"
            placeholder="Search..."
            value={buyerShortName}
            onChange={(e) => FilterOrderCheckValue(e, "buyerShortName")}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "buyerShortName",
      sortable: true,
      left: true,
    },
    {
      //name: "Buyer Name",
      name: (
        <div className="col">
          Buyer Name
          <input
            id="buyerName"
            type="text"
            placeholder="Search..."
            value={buyerName}
            onChange={(e) => FilterOrderCheckValue(e, "buyerName")}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "buyerName",
      sortable: true,
    },
    {
      //name: "Brand Name",
      name: (
        <div className="col">
          Brand Name
          <input
            id="brandName"
            type="text"
            placeholder="Search..."
            value={brandName}
            onChange={(e) => FilterOrderCheckValue(e, "brandName")}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "brandName",
      sortable: true,
    },
    {
      //name: "Year",
      name: (
        <div className="col">
          Year
          <input
            id="yearName"
            type="text"
            placeholder="Search..."
            value={yearName}
            onChange={(e) => FilterOrderCheckValue(e, "yearName")}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "yearName",
      sortable: true,
    },
    {
      //name: "Season Name",
      name: (
        <div className="col">
          Season Name
          <input
            id="seasonName"
            type="text"
            placeholder="Search..."
            value={seasonName}
            onChange={(e) => FilterOrderCheckValue(e, "seasonName")}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "seasonName",
      sortable: true,
    },
    {
      name: "Pending",
      selector: "sco_OrderQty",
      sortable: true,
    },
    {
      name: "Fac received",
      selector: "facOrderQty",
      sortable: true,
    },
    // {
    //   name: "Balance ",
    //   selector: (row) => {
    //     return (
    //       <div>{parseInt(row.sco_OrderQty) - parseInt(row.facOrderQty)}</div>
    //     )
    //   },
    //   sortable: true,
    // },
    {
      name: "Total Qty",
      selector: "totalQty",
      sortable: true,
    },
  ];

  useEffect(() => {
    loadOrderTrack();
  }, []);

  const loadOrderTrack = async () => {
    await instance
      .post(`ProductionOrder/OrderTrackList/${encodeURIComponent(0)}`)
      .then((res) => {
        var data = JSON.parse(res.data.res);
        if (data) {
          setOrderTrackDataAll(data);
        }
      });
  };

  /////////////////////////////  Have to Remove For Pending Po

  const { control } = useForm({
    mode: "onTouched",
  });
  const [showPO, setShowPO] = useState(false);
  const handlePOClose = () => setShowPO(false);

  const [showStyle, setShowStyle] = useState(false);
  const handleStyleClose = () => setShowStyle(false);

  const [titleBuyer, setTitleBuyer] = useState("");
  const [titleBuyerShortName, setTitleBuyerShortName] = useState("");
  const [titleBrandName, setTitleBrandName] = useState("");
  const [titleYearName, setTitleYearName] = useState("");

  const [titleSeasonName, setTitleSeasonName] = useState("");

  const [selectedRowsStyleDetails, setSelectedRowsStyleDetails] = useState([]);
  const [selectedRowsPODetails, setSelectedRowsPODetails] = useState([]);

  const [hoPoDetailsList, setHoPODetailsList] = useState();
  const [hoStyleDetailsList, setHoStyleDetailsList] = useState();

  const [totalOrderQty, setTotalOrderQty] = useState(0);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [receiveDisable, setReceiveDisable] = useState(false);

  useEffect(() => {
    getOrderList();
    getHoPOList();
    loadCompany();
  }, [page]);
  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const onChangebuyerName = async (e) => {
    e.preventDefault();
    setTitleBuyer(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = hoPoList.filter((item) => {
        if (item.buyerName) {
          if (
            item.buyerName
              .toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setHoPOList(searchData);
      } else {
        var dt = [...hoPoListOld];
        setHoPOList(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...hoPoListOld];
      setHoPOList(dt);
    }
    setTimeout(() => {
      document.getElementById("buyerName").focus();
    }, 0);
  };
  const onChangeBuyerShortName = async (e) => {
    e.preventDefault();
    setTitleBuyerShortName(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = hoPoList.filter((item) => {
        if (item.buyerShortName) {
          if (
            item.buyerShortName
              .toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setHoPOList(searchData);
      } else {
        var dt = [...hoPoListOld];
        setHoPOList(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...hoPoListOld];
      setHoPOList(dt);
    }
    setTimeout(() => {
      document.getElementById("BuyerShortName").focus();
    }, 0);
  };
  const onChangeBrandName = async (e) => {
    e.preventDefault();
    setTitleBrandName(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = hoPoList.filter((item) => {
        if (item.brandName) {
          if (
            item.brandName
              .toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setHoPOList(searchData);
      } else {
        var dt = [...hoPoListOld];
        setHoPOList(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...hoPoListOld];
      setHoPOList(dt);
    }
    setTimeout(() => {
      document.getElementById("BrandName").focus();
    }, 0);
  };
  const onChangeYearName = async (e) => {
    e.preventDefault();
    setTitleYearName(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = hoPoList.filter((item) => {
        if (item.yearName) {
          if (
            item.yearName
              .toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setHoPOList(searchData);
      } else {
        var dt = [...hoPoListOld];
        setHoPOList(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...hoPoListOld];
      setHoPOList(dt);
    }
    setTimeout(() => {
      document.getElementById("YearName").focus();
    }, 0);
  };
  const onChangeSeasonName = async (e) => {
    e.preventDefault();
    setTitleSeasonName(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = hoPoList.filter((item) => {
        if (item.seasonName) {
          if (
            item.seasonName
              .toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setHoPOList(searchData);
      } else {
        var dt = [...hoPoListOld];
        setHoPOList(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...hoPoListOld];
      setHoPOList(dt);
    }
    setTimeout(() => {
      document.getElementById("SeasonName").focus();
    }, 0);
  };

  const columns = [
    {
      name: "Action",
      width: "250px",

      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleReceivePOWise(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Receive"
            >
              PO Wise
            </button>
            <button
              className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleReceiveStyleWise(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Receive"
            >
              Style Wise
            </button>
          </li>
        </ul>
      ),
      // grow: 6,
    },
    {
      name: (
        <div>
          Buyer Name
          <input
            id="buyerName"
            type="text"
            placeholder="Search..."
            value={titleBuyer}
            onChange={(e) => onChangebuyerName(e)}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "buyerName",
    },
    {
      name: (
        <div>
          Buyer Short Name
          <input
            id="BuyerShortName"
            type="text"
            placeholder="Search..."
            value={titleBuyerShortName}
            onChange={(e) => onChangeBuyerShortName(e)}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "buyerShortName",
    },
    {
      name: (
        <div>
          BrandName
          <input
            id="BrandName"
            type="text"
            placeholder="Search..."
            value={titleBrandName}
            onChange={(e) => onChangeBrandName(e)}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "brandName",
    },
    {
      name: (
        <div>
          YearName
          <input
            id="YearName"
            type="text"
            placeholder="Search..."
            value={titleYearName}
            onChange={(e) => onChangeYearName(e)}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      selector: "yearName",
    },
    {
      name: (
        <div>
          SeasonName
          <input
            id="SeasonName"
            type="text"
            placeholder="Search..."
            value={titleSeasonName}
            onChange={(e) => onChangeSeasonName(e)}
            style={{ width: "80%", color: "Black" }}
          />
        </div>
      ),
      //  name: "SeasonName",
      selector: "seasonName",
    },
    {
      name: "OrderQty",
      selector: "orderQty",
      cell: (row) => row.orderQty.toLocaleString(),
    },
  ];

  const columnModalPO = [
    {
      title: "Downloaded?",
      field: "downloaded",
      hidden:
        hoPoDetailsList &&
        !hoPoDetailsList.some(
          (item) => item.buyerShortName.toLowerCase() === "decathlon"
        ),
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Buyer  Name",
      field: "buyerShortName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Brand Name",
      field: "brandName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Year Name",
      field: "yearName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Season Name",
      field: "seasonName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Style",
      field: "styleName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Style Part Name",
      field: "stylePartName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Po No",
      field: "poNo",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Mother Po",
      field: "motherpo",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Color",
      field: "color",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Model No",
      field: "modelNo",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },

    {
      title: "Size",
      field: "orderSize",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Received Date/Buy Date",
      field: "receivedDate",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Ship Date",
      field: "delDate",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Proto No",
      field: "protoNo",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Item Number",
      field: "sizeCode",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "GMT Item",
      field: "gmtItem",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Order Qty",
      field: "orderQty",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Delivery Place",
      field: "DeliveryPlace",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Port Of Destination Name",
      field: "portOfDestinationName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Extraction Po",
      field: "extractionPo",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Cap Type Group",
      field: "capTypeGroup",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Benificiery Name",
      field: "benificieryName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
  ];

  const [state, setState] = useState({
    page: 0, // current page index
    pageSize: 10, // number of rows per page
  });
  const columnModalStyle = [
    {
      title: "Buyer  Name",
      field: "buyerShortName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Brand Name",
      field: "brandName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Year Name",
      field: "yearName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Season Name",
      field: "seasonName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Style",
      field: "styleName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Style Part Name",
      field: "stylePartName",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },

    {
      title: "Color",
      field: "color",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Model No",
      field: "modelNo",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "Order Receive Date/BuyDate",
      field: "receivedDate",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
    {
      title: "ShipDate",
      field: "delDate",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },

    {
      title: "Order Qty",
      field: "orderQty",
      filtering: true,
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },
  ];

  const handleReceivePOWise = async (row) => {
    console.log(row);
    setShowPO(false);
    setLoader(true);
    await instance
      .post(
        `head_office/hO_Po_Received_summary_grid_by_individual/${encodeURIComponent(
          row.buyerId ? row.buyerId : "0"
        )}/${encodeURIComponent(
          row.brandName ? row.brandName : "0"
        )}/${encodeURIComponent(
          row.yearName ? row.yearName : "0"
        )}/${encodeURIComponent(row.seasonId ? row.seasonId : "0")}`
      )
      .then((res) => {
        if (res.data.res) {
          setShowPO(true);
          setLoader(false);
          var ttl = 0;
          setTotalOrderQty(ttl);
          var Dt = JSON.parse(res.data.res);
          setHoPODetailsList(Dt);
        } else {
          setShowPO(false);
          setLoader(false);
        }
      })
      .catch((err) => {
        setHoPODetailsList([]);
        setShowPO(false);
        setLoader(false);
      });
  };

  const handleReceiveStyleWise = async (row) => {
    console.log(row);
    setShowPO(false);
    setLoader(true);
    await instance
      .post(
        `head_office/hO_Po_Received_summary_style_wise_breakdown/${encodeURIComponent(
          row.buyerId ? row.buyerId : "0"
        )}/${encodeURIComponent(
          row.brandName ? row.brandName : "0"
        )}/${encodeURIComponent(
          row.yearName ? row.yearName : "0"
        )}/${encodeURIComponent(row.seasonId ? row.seasonId : "0")}`
      )
      .then((res) => {
        if (res.data.res) {
          setShowStyle(true);
          setLoader(false);
          var ttl = 0;
          setTotalOrderQty(ttl);
          var Dt = JSON.parse(res.data.res);
          setHoStyleDetailsList(Dt);
        } else {
          setShowStyle(false);
          setLoader(false);
        }
      })
      .catch((err) => {
        setHoStyleDetailsList([]);
        setShowStyle(false);
        setLoader(false);
      });
  };

  const handleRowSelectionPO = (rows) => {
    setSelectedRowsPODetails(rows);
    const tableRow = rows;
    if (tableRow.length > 0) {
      var ttl = 0;
      tableRow.forEach((element) => {
        ttl = ttl + parseInt(element.orderQty);
        setTotalOrderQty(ttl);
      });
    } else {
      var ttl = 0;
      setTotalOrderQty(ttl);
    }

    console.log(rows);
  };

  const handleRowSelectionStyle = (rows) => {
    setSelectedRowsStyleDetails(rows);
    const tableRow = rows;
    if (tableRow.length > 0) {
      var ttl = 0;
      tableRow.forEach((element) => {
        ttl = ttl + parseInt(element.orderQty);
        setTotalOrderQty(ttl);
      });
    } else {
      var ttl = 0;
      setTotalOrderQty(ttl);
    }

    console.log(rows);
  };

  const handleStyleSubmit = async () => {
    if (selectedRowsStyleDetails.length > 0 && selectedCompany.value) {
      let concatenatedIds = selectedRowsStyleDetails.reduce((acc, obj) => {
        let ids = obj.Order_ID.split(",");
        acc.push(...ids);
        return acc;
      }, []);

      let uniqueIds = [...new Set(concatenatedIds)];

      let result = uniqueIds.join(",");

      // console.log(uniqueIds, "UniqueID");

      // console.log(result, "IDs"); // Output: "1,2,3,5,6,7,8,9"
      // toast.success("Hello JSON");
      var counter = 0;
      setLoader(true);

      var masterData = {};
      masterData.ids = result;
      masterData.assignFactoryId = selectedCompany.value;
      masterData.assignTo = selectedCompany.label;
      const master = { ...masterData, ...globalValue };

      // console.log(fdata);
      await instance
        .post(
          "head_office/HO_Data_Connection_Insert_Bulk",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          var dt = res.data.res;
          if (dt === "Success") {
            toast.success("Procced Done");
            setReceiveDisable(false);
            setLoader(false);
            getHoPOList();
            setShowStyle(false);
            setTotalOrderQty(0);
            setSelectedCompany({ label: "", value: "" });
          } else {
            toast.error("Error to procced...");
            setReceiveDisable(false);
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.warn("Please Check Style and select assign Company.!");
    }
  };
  const handlePOSubmit = async () => {
    if (selectedRowsPODetails.length > 0 && selectedCompany.value) {
      const concatenatedOrderIds = selectedRowsPODetails
        .map((item) => item.orderId)
        .join(",");

      setLoader(true);

      var masterData = {};
      masterData.ids = concatenatedOrderIds;
      masterData.assignFactoryId = selectedCompany.value;
      masterData.assignTo = selectedCompany.label;
      const master = { ...masterData, ...globalValue };

      // console.log(fdata);
      await instance
        .post(
          "head_office/HO_Data_Connection_Insert_Bulk",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          var dt = res.data.res;
          if (dt === "Success") {
            setReceiveDisable(false);
            toast.success("Procced Done");
            setLoader(false);
            getHoPOList();
            setShowPO(false);
            setTotalOrderQty(0);
            setSelectedCompany({ label: "", value: "" });
          } else {
            toast.error("Error to procced...");
            setReceiveDisable(false);
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.warn("Please Check Style and select assign Company.!");
    }
  };

  return (
    <Fragment>
      <ToastLoad />
      <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          aria-label="full width tabs example"
          style={{ height: "10px" }}
        >
          <Tab
            style={{
              backgroundColor: "#f7e2a9",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Order Track"
            {...a11yProps(0)}
          />
          <Tab
            style={{
              backgroundColor: "#e6f2ff",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Order Check"
            {...a11yProps(1)}
          />
          <Tab
            style={{
              backgroundColor: "#c6e9b1ff",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Pending Po"
            {...a11yProps(2)}
          />

          <Tab
            style={{
              backgroundColor: "#ffbb99",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Received List"
            {...a11yProps(3)}
          />
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0} dir={theme.direction}>
        <OrderTrack
          allDataList={orderTrackDataAll}
          loadOrderTrack={loadOrderTrack}
        />
      </TabPanel>
      <TabPanel value={value} index={1} dir={theme.direction}>
        {orderCheckData.items ? (
          <DataTable
            title="Style List"
            columns={orderCheckColumns}
            data={orderCheckData.items}
            highlightOnHover={true}
            striped={true}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
            expandableRows={true}
            expandOnRowClicked={true}
            onRowExpandToggled={(e, row) => onRowExpandGetID(e, row)}
            expandableRowsComponent={
              <ExpandableStyleList toggle={toggleStatus} />
            }
          />
        ) : (
          <LoaderBar />
        )}
      </TabPanel>
      <TabPanel value={value} index={2} dir={theme.direction}>
        <Fragment>
          <ToastLoad />
          {hoPoList && hoPoList.length > 0 ? (
            <DataTable
              title="Production Order Pending List"
              columns={columns}
              data={hoPoList}
              fixedHeader
              fixedHeaderScrollHeight="500px"
              highlightOnHover
              customStyles={customStyles}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
            />
          ) : (
            <LoaderBar />
          )}
          <Modal
            dialogClassName="my-modal"
            show={showPO}
            onHide={() => {
              setReceiveDisable(false);
              handlePOClose();
            }}
            backdrop="static"
            keyboard={false}
            centered
          >
            <Modal.Header closeButton>
              <div className="form-row col-md-12">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">
                        Assign Factory:
                      </label>
                    </div>
                    <div className="col-lg-6">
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
                              setReceiveDisable(false);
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
                <div className="form-group col-md-4">
                  <Button
                    disabled={receiveDisable}
                    variant="primary"
                    onClick={(e) => {
                      handlePOSubmit();
                      setReceiveDisable(true);
                    }}
                  >
                    <i
                      className="fa fa-download"
                      style={{ fontSize: "36px" }}
                    ></i>{" "}
                    Receive
                  </Button>
                </div>
                <div className="form-group col-md-3">
                  <h4>
                    <b>Total Order Qty:</b> {totalOrderQty.toLocaleString()}
                  </h4>
                </div>
              </div>
            </Modal.Header>
            <Modal.Body
              style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  {hoPoDetailsList && hoPoDetailsList.length > 0 ? (
                    <div className="table-container">
                      <MaterialTable
                        columns={columnModalPO}
                        data={hoPoDetailsList}
                        title="PO Waiting List"
                        icons={tableIcons}
                        style={{
                          whiteSpace: "pre",
                          overflowY: "auto",
                          overflowX: "auto",
                          textOverflow: "ellipsis",
                        }}
                        localization={{
                          toolbar: {
                            exportCSVName: "Export Excel",
                            exportPDFName: "Export PDF",
                          },
                        }}
                        options={{
                          exportButton: true,
                          exportAllData: true,
                          paging: true, // Enable pagination
                          pageSize: state.pageSize, // Set the page size
                          pageSizeOptions: [10, 20, 30], // Options for the number of rows per page
                          filtering: true,
                          headerStyle: {
                            position: "static",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            height: 10,
                            width: 10,
                            fontSize: "12px",
                            overflow: "hidden",
                            textAlign: "center",
                          },
                          cellStyle: {
                            color: "#000000",
                            height: 25,
                            width: 5,
                            padding: 2,
                            textAlign: "center",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 2,
                          },
                          width: "600px",
                          maxBodyHeight: "600px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                          selection: true,
                          filtering: true,
                        }}
                        onChangePage={(newPage) =>
                          setState((prevState) => ({
                            ...prevState,
                            page: newPage,
                          }))
                        }
                        onChangeRowsPerPage={(newPageSize) =>
                          setState((prevState) => ({
                            ...prevState,
                            pageSize: newPageSize,
                          }))
                        }
                        onSelectionChange={(rows) => {
                          handleRowSelectionPO(rows);
                          setReceiveDisable(false);
                        }}
                      />
                    </div>
                  ) : (
                    <LoaderBar />
                  )}
                </Grid>
              </Grid>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="danger"
                onClick={(e) => {
                  setReceiveDisable(false);
                  handlePOClose();
                }}
              >
                Close
              </Button>
            </Modal.Footer>
          </Modal>

          <Modal
            dialogClassName="my-modal"
            show={showStyle}
            onHide={() => {
              setReceiveDisable(false);
              handleStyleClose();
            }}
            backdrop="static"
            keyboard={false}
            centered
          >
            <Modal.Header closeButton>
              <div className="form-row col-md-12">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">
                        Assign Factory:
                      </label>
                    </div>
                    <div className="col-lg-6">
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
                              setReceiveDisable(false);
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
                <div className="form-group col-md-4">
                  <Button
                    disabled={receiveDisable}
                    variant="primary"
                    onClick={(e) => {
                      setReceiveDisable(true);
                      handleStyleSubmit();
                    }}
                  >
                    <i
                      className="fa fa-download"
                      style={{ fontSize: "36px" }}
                    ></i>{" "}
                    Receive
                  </Button>
                </div>
                <div className="form-group col-md-3">
                  <h4>
                    <b>Total Order Qty:</b> {totalOrderQty.toLocaleString()}
                  </h4>
                </div>
              </div>
            </Modal.Header>
            <Modal.Body
              style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  {hoStyleDetailsList && hoStyleDetailsList.length > 0 ? (
                    <div className="table-container">
                      <MaterialTable
                        columns={columnModalStyle}
                        data={hoStyleDetailsList}
                        title="Style Waiting List"
                        icons={tableIcons}
                        style={{
                          whiteSpace: "pre",
                          overflowY: "auto",
                          overflowX: "auto",
                          textOverflow: "ellipsis",
                        }}
                        localization={{
                          toolbar: {
                            exportCSVName: "Export Excel",
                            exportPDFName: "Export PDF",
                          },
                        }}
                        options={{
                          exportButton: true,
                          exportAllData: true,

                          paging: false,

                          headerStyle: {
                            position: "static",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",

                            height: 10,
                            width: 10,
                            fontSize: "12px",
                            overflow: "hidden",
                            textAlign: "center",
                          },
                          cellStyle: {
                            color: "#000000",
                            height: 25,
                            width: 5,
                            padding: 2,
                            textAlign: "center",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 2,
                          },
                          width: "600px",
                          maxBodyHeight: "600px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                          selection: true,
                          filtering: true,
                        }}
                        onSelectionChange={(rows) => {
                          setReceiveDisable(false);
                          handleRowSelectionStyle(rows);
                        }}
                      />
                    </div>
                  ) : (
                    <LoaderBar />
                  )}
                </Grid>
              </Grid>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="danger"
                onClick={(e) => {
                  setReceiveDisable(false);
                  handleStyleClose();
                }}
              >
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </Fragment>
      </TabPanel>
      <TabPanel value={value} index={3} dir={theme.direction}>
        <BuyerPoList />
      </TabPanel>
    </Fragment>
  );
}

export default HeadOfficeList;
