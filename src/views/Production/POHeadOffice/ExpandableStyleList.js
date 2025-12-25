import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import { Paper } from "@material-ui/core";
import { Button } from "react-bootstrap";
import MaterialTable, { MTableToolbar } from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import Grid from "@material-ui/core/Grid";

function ExpandableStyleList(props) {
  const [IsdialogOpen, setIsdialogOpen] = useState(false);
  var sl = "";
  var buyername = "";
  var brandname = "";
  var mainseason = "";
  var year = "";

  const [editdata, seteditdata] = useState();
  const [filterTextList, setFilterTextList] = useState([]);
  if (props.toggle == true) {
    sl = props.data.sl;
    buyername = props.data.buyerShortName;
    brandname = props.data.brandName;
    mainseason = props.data.seasonName;
    year = props.data.yearName;
  }
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [style, setstyle] = useState({});
  const [styleAll, setstyleAll] = useState([]);
  const [slicedData, setSlicedData] = useState([]);
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const getStyleList = (e) => {
    var search = $("#search").val() === undefined ? 0 : $("#search").val();
    //e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    instance
      .post(
        "head_office/Get_Order_Matching_Grid/?buyername=" +
          encodeURIComponent(buyername) +
          "&brandname=" +
          encodeURIComponent(brandname) +
          "&mainseason=" +
          encodeURIComponent(mainseason) +
          "&year=" +
          encodeURIComponent(year) +
          "&search=" +
          encodeURIComponent(search),
        data
      )
      .then((res) => {
        if (res.data.res) {
          setstyle(res.data.res);
          setstyleAll(res.data.res.items);
          setSlicedData(res.data.res.items.slice(0, pageSize));
        }
      })
      .catch((err) => {
        setstyle([]);
      });
  };
  // const GetDetsilsByID = async () => {
  //     const result = await instance.post(`StyleItem/GetDetailsByID/${Id}`);
  //     //setDataGrid(JSON.parse(result.data.res));
  //     console.log(JSON.parse(result.data.res))
  //   };
  const GetByID = async (id) => {
    debugger;
    seteditdata(null);
    //var id = buyerid;
    const result = await instance.post(
      `StyleItem/GetViewByID/${encodeURIComponent(id)}`
    );
    //setmasterId(id);
    var data = JSON.parse(result.data.res);

    seteditdata(data[0]);
  };
  //console.log(editdata);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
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

  useEffect(() => {
    getStyleList();
    GetUserDeletepermission();
  }, []);

  const columns = [
    {
      title: "Status",
      field: "status",
      sortable: true,
      width: "300px",
      render: (rowData) => {
        let className;
        if (rowData.status === "New") className = "bg-warning";
        else if (rowData.status === "Not Found") className = "bg-danger";
        else if (rowData.status === "Matched") className = "bg-success";
        else className = "bg-danger opacity-60";
        return (
          <div
            className={className}
            style={{ padding: "2px", fontWeight: "bold", fontSize: 15 }}
          >
            {rowData.status}
          </div>
        );
      },
    },
    {
      title: "Order Id",
      field: "orderId",
      sortable: true,
      width: "120px",
    },
    {
      title: "Style",
      field: "style",
      sortable: true,
      width: "120px",
    },
    {
      title: "Operation",
      field: "operation",
      sortable: true,
      width: "120px",
    },
    {
      title: "Po",
      field: "po",
      sortable: true,
      width: "120px",
    },
    {
      title: "Mother Po",
      field: "motherPo",
      sortable: true,
      width: "120px",
    },
    {
      title: "Color Name",
      field: "colorName",
      sortable: true,
      width: "120px",
    },
    {
      title: "Color Code",
      field: "colorCode",
      sortable: true,
      width: "120px",
    },

    {
      title: "Size",
      field: "size",
      sortable: true,
      width: "120px",
    },
    {
      title: "Order Qty",
      field: "orderQty",
      sortable: true,
      width: "120px",
    },
    {
      title: "Proto No",
      field: "protoNo",
      sortable: true,
      width: "120px",
    },
    {
      title: "Set Code",
      field: "setCode",
      sortable: true,
      width: "120px",
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
      sortable: true,
      width: "120px",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
      sortable: true,
      width: "120px",
    },
    {
      title: "Buy Date",
      field: "buyDate",
      sortable: true,
      width: "120px",
    },
    {
      title: "Shipment Date",
      field: "shipmentDate",
      sortable: true,
      width: "120px",
    },
  ];

  const handleDelete = (row) => {
    var finaldata = { ...row, ...globalValue };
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
                // instance.post('subsection/Delete', JSON.stringify(finaldata))
                instance
                  .post("StyleItem/Delete", JSON.stringify(finaldata))
                  .then((res) => getStyleList())
                  .catch((error) => console.log(error))
                  .finally(toast.success("SuccessFully Deleted"));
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
  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/ie/stylemanagement/edit-stylemanagement/" + id,
    });
  };
  const showDetails = (row) => {
    debugger;
    const id = row.id;
    //console.log(row);
    GetByID(id);
    setIsdialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsdialogOpen(false);
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const textStyle = {
    fontSize: "15px",
    fontWeight: "400",
    border: "1px solid",
  };
  const headerStyle = {
    fontSize: "18px",
    fontWeight: "400",
    border: "1px solid",
    backgroundColor: "#42daf5",
    textAlign: "center",
  };

  var columnupdatedsizegroup = [
    { title: "Id", field: "id", hidden: true },
    { title: "sizegroupid", field: "sizegroupid", hidden: true },

    {
      title: "IsActive",
      field: "active",
      // width: "10%",
      hidden: true,
    },
    { title: "Size Group Name", field: "sizegroupname", width: "30%" },
    {
      title: "Selected Size",
      field: "sizelist",
      render: (props) => {
        var sizeList = props.sizelist;
        return (
          sizeList &&
          sizeList
            .filter((c) => c.active == 1)
            .map((value, index) => {
              return (
                <label
                  key={index}
                  style={{
                    backgroundColor: "green",
                    color: "#fff",
                    padding: "1px",
                    fontWeight: "bold",
                    marginLeft: "2px",
                  }}
                >
                  {value.sizename}
                </label>
              );
            })
        );
      },
    },
  ];

  const [pageNo, setPageNo] = useState(0);
  const [pageSize, setpPageSize] = useState(20);

  const onPagingClick = (from) => {
    var totalPage = Math.ceil(style.items.length / pageSize) - 1;
    if (from === "first") {
      setPageNo(0);
      setSlicedData(style.items.slice(0, pageSize));
    } else if (from === "back" && pageNo !== 0) {
      setPageNo(pageNo - 1);
      setSlicedData(
        style.items.slice(
          (pageNo - 1) * pageSize,
          (pageNo - 1) * pageSize + pageSize
        )
      );
    } else if (from === "next" && totalPage > pageNo) {
      setPageNo(pageNo + 1);
      setSlicedData(
        style.items.slice(
          (pageNo + 1) * pageSize,
          (pageNo + 1) * pageSize + pageSize
        )
      );
    } else if (from === "last") {
      setPageNo(totalPage);
      setSlicedData(
        style.items.slice(totalPage * pageSize, totalPage * pageSize + pageSize)
      );
    }
  };

  const onReloadClick = () => {
    setPageNo(0);
    style.items = styleAll;
    setstyle(style);
    setSlicedData(styleAll.slice(0, pageSize));
    setValueMapGBL({
      status: "",
      orderId: "",
      buyerName: "",
      brandName: "",
      year: "",
      season: "",
      style: "",
      operation: "",
      po: "",
      motherPo: "",
      colorName: "",
      colorCode: "",
      size: "",
      orderQty: "",
      protoNo: "",
      setCode: "",
      deliveryPlace: "",
      destinationPlace: "",
      buyDate: "",
      shipmentDate: "",
    });
  };

  const [filterList, setFilterList] = useState([]);

  var [valueMapGBL, setValueMapGBL] = useState({
    status: "",
    orderId: "",
    buyerName: "",
    brandName: "",
    year: "",
    season: "",
    style: "",
    operation: "",
    po: "",
    motherPo: "",
    colorName: "",
    colorCode: "",
    size: "",
    orderQty: "",
    protoNo: "",
    setCode: "",
    deliveryPlace: "",
    destinationPlace: "",
    buyDate: "",
    shipmentDate: "",
  });

  const FilterOrderCheckValue = async (field, searchText, cmpid) => {
    setPageNo(0);
    var valueMap = {};
    valueMap.status =
      field !== "status"
        ? valueMapGBL.status
        : searchText.toString().toLowerCase();
    valueMap.orderId =
      field !== "orderId"
        ? valueMapGBL.orderId
        : searchText.toString().toLowerCase();
    valueMap.buyerName =
      field !== "buyerName"
        ? valueMapGBL.buyerName
        : searchText.toString().toLowerCase();
    valueMap.brandName =
      field !== "brandName"
        ? valueMapGBL.brandName
        : searchText.toString().toLowerCase();
    valueMap.year =
      field !== "year" ? valueMapGBL.year : searchText.toString().toLowerCase();
    valueMap.season =
      field !== "season"
        ? valueMapGBL.season
        : searchText.toString().toLowerCase();
    valueMap.style =
      field !== "style"
        ? valueMapGBL.style
        : searchText.toString().toLowerCase();
    valueMap.operation =
      field !== "operation"
        ? valueMapGBL.operation
        : searchText.toString().toLowerCase();
    valueMap.po =
      field !== "po" ? valueMapGBL.po : searchText.toString().toLowerCase();
    valueMap.motherPo =
      field !== "motherPo"
        ? valueMapGBL.motherPo
        : searchText.toString().toLowerCase();
    valueMap.colorName =
      field !== "colorName"
        ? valueMapGBL.colorName
        : searchText.toString().toLowerCase();
    valueMap.colorCode =
      field !== "colorCode"
        ? valueMapGBL.colorCode
        : searchText.toString().toLowerCase();
    valueMap.size =
      field !== "size" ? valueMapGBL.size : searchText.toString().toLowerCase();
    valueMap.orderQty =
      field !== "orderQty"
        ? valueMapGBL.orderQty
        : searchText.toString().toLowerCase();
    valueMap.protoNo =
      field !== "protoNo"
        ? valueMapGBL.protoNo
        : searchText.toString().toLowerCase();
    valueMap.setCode =
      field !== "setCode"
        ? valueMapGBL.setCode
        : searchText.toString().toLowerCase();
    valueMap.deliveryPlace =
      field !== "deliveryPlace"
        ? valueMapGBL.deliveryPlace
        : searchText.toString().toLowerCase();
    valueMap.destinationPlace =
      field !== "destinationPlace"
        ? valueMapGBL.destinationPlace
        : searchText.toString().toLowerCase();
    valueMap.buyDate =
      field !== "buyDate"
        ? valueMapGBL.buyDate
        : searchText.toString().toLowerCase();
    valueMap.shipmentDate =
      field !== "shipmentDate"
        ? valueMapGBL.shipmentDate
        : searchText.toString().toLowerCase();
    setValueMapGBL(valueMap);

    if (
      valueMap.status ||
      valueMap.orderId ||
      valueMap.buyerName ||
      valueMap.brandName ||
      valueMap.year ||
      valueMap.season ||
      valueMap.style ||
      valueMap.operation ||
      valueMap.po ||
      valueMap.motherPo ||
      valueMap.colorName ||
      valueMap.colorCode ||
      valueMap.size ||
      valueMap.orderQty ||
      valueMap.protoNo ||
      valueMap.setCode ||
      valueMap.deliveryPlace ||
      valueMap.destinationPlace ||
      valueMap.buyDate ||
      valueMap.shipmentDate
    ) {
      var searchData = styleAll.filter((item) => {
        if (
          item.status.toString().toLowerCase().includes(valueMap.status) &&
          item.orderId.toString().toLowerCase().includes(valueMap.orderId) &&
          item.buyerName
            .toString()
            .toLowerCase()
            .includes(valueMap.buyerName) &&
          item.brandName
            .toString()
            .toLowerCase()
            .includes(valueMap.brandName) &&
          item.year.toString().toLowerCase().includes(valueMap.year) &&
          item.season.toString().toLowerCase().includes(valueMap.season) &&
          item.style.toString().toLowerCase().includes(valueMap.style) &&
          item.operation
            .toString()
            .toLowerCase()
            .includes(valueMap.operation) &&
          item.po.toString().toLowerCase().includes(valueMap.po) &&
          item.po.toString().toLowerCase().includes(valueMap.motherPo) &&
          item.colorName
            .toString()
            .toLowerCase()
            .includes(valueMap.colorName) &&
          item.colorCode
            .toString()
            .toLowerCase()
            .includes(valueMap.colorCode) &&
          item.size.toString().toLowerCase().includes(valueMap.size) &&
          item.orderQty.toString().toLowerCase().includes(valueMap.orderQty) &&
          item.protoNo.toString().toLowerCase().includes(valueMap.protoNo) &&
          item.setCode.toString().toLowerCase().includes(valueMap.setCode) &&
          item.deliveryPlace
            .toString()
            .toLowerCase()
            .includes(valueMap.deliveryPlace) &&
          item.destinationPlace
            .toString()
            .toLowerCase()
            .includes(valueMap.destinationPlace) &&
          item.buyDate.toString().toLowerCase().includes(valueMap.buyDate) &&
          item.shipmentDate
            .toString()
            .toLowerCase()
            .includes(valueMap.shipmentDate)
        )
          return item;
      });

      if (searchData.length > 0) {
        style.items = searchData;
        setstyle(style);
        setSlicedData(searchData.slice(0, pageSize));
      } else {
        toast.error("No Item Found...!!!");
      }
    } else {
      style.items = styleAll;
      setstyle(style);
      setSlicedData(styleAll.slice(0, pageSize));
    }

    setTimeout(() => {
      document.getElementById(cmpid).focus();
    }, 0);
  };

  const customColumns = columns.map((column) => ({
    ...column,
    filterComponent: () => (
      <input
        id={column.field + sl.toString()}
        type="text"
        onChange={(e) => {
          FilterOrderCheckValue(
            column.field,
            e.target.value,
            column.field + sl.toString()
          );
        }}
        value={valueMapGBL[column.field]}
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "30px",
          border: "1px solid grey",
          borderRadius: "5px",
          fontSize: "14px",
          padding: "5px",
          boxSizing: "border-box",
        }}
      />
    ),
  }));

  return (
    <div className="row">
      <div className="col-md-1"></div>
      <div className="col-md-12">
        <ToastLoad />
        <div className="GridDiv" id="GridDiv">
          {style.items ? (
            <>
              <MaterialTable
                title=""
                columns={customColumns}
                data={slicedData}
                icons={tableIcons}
                style={{
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  filtering: true,
                  hideFilterIcons: true,
                  toolbar: false,
                  search: false,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    zIndex: 5,
                    backgroundColor: "#50C878",
                    color: "#fff",
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                  },
                  cellStyle: {
                    position: "sticky",
                    top: 0,
                    backgroundColor: "white",
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  filterCellStyle: {
                    position: "sticky",
                    top: 50,
                    zIndex: 3,
                    background: "#ffff",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  maxBodyHeight: "400px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
              <div className="col-md-12 row my-4 d-flex justify-content-end">
                <i
                  className="fa fa-rotate-right"
                  style={{
                    cursor: "pointer",
                    fontSize: "25px",
                    color: "grey",
                    marginRight: "25px",
                  }}
                  onClick={() => {
                    onReloadClick();
                  }}
                ></i>
                <i
                  className="fa fa-chevron-left"
                  style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                  onClick={() => {
                    onPagingClick("first");
                  }}
                ></i>
                <i
                  className="fa fa-chevron-left"
                  style={{
                    cursor: "pointer",
                    fontSize: "25px",
                    color: "grey",
                    marginRight: "15px",
                  }}
                  onClick={() => {
                    onPagingClick("first");
                  }}
                ></i>
                <i
                  className="fa fa-chevron-left"
                  style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                  onClick={() => {
                    onPagingClick("back");
                  }}
                ></i>
                <div style={{ marginLeft: "10px", marginRight: "10px" }}>{`${
                  style.items.length === 0 ? 0 : pageNo * pageSize + 1
                }-${
                  style.items.length === 0 ? 0 : pageNo * pageSize + pageSize
                } of ${style.items.length}`}</div>
                <i
                  className="fa fa-chevron-right"
                  style={{
                    cursor: "pointer",
                    fontSize: "25px",
                    color: "grey",
                    marginRight: "15px",
                  }}
                  onClick={() => {
                    onPagingClick("next");
                  }}
                ></i>
                <i
                  className="fa fa-chevron-right"
                  style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                  onClick={() => {
                    onPagingClick("last");
                  }}
                ></i>
                <i
                  className="fa fa-chevron-right"
                  style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                  onClick={() => {
                    onPagingClick("last");
                  }}
                ></i>
              </div>
            </>
          ) : (
            <LoaderBar />
          )}
          <br />
        </div>
      </div>
      <div className="col-md-1"></div>
    </div>
  );
}

export default React.memo(ExpandableStyleList);
