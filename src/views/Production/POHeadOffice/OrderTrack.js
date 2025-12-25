import React, {
  Fragment,
  useContext,
  useEffect,
  useState,
  useRef,
} from "react";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import { toast } from "react-toastify";
import { Button, Modal } from "react-bootstrap";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { trim } from "lodash";
import GlobalValue from "src/GlobalValue";
import { Tooltip } from "@material-ui/core";

function OrderTrack({ allDataList, loadOrderTrack }) {
  const timer = useRef();
  const globalValue = useContext(GlobalValue);
  const [orderTrackData, setOrderTrackData] = useState([]);
  const [orderTrackDataAll, setOrderTrackDataAll] = useState([]);
  const [orderTrackDetailsData, setOrderTrackDetailsData] = useState({});
  const [orderTrackDetailsDataAll, setOrderTrackDetailsDataAll] = useState({});
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [type, setType] = useState();
  const [selectedRow, setSelectedRow] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [orderProductionTrackDetails, setOrderProductionTrackDetails] =
    useState("");

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  useEffect(() => {
    setOrderTrackData(allDataList);
    setOrderTrackDataAll(allDataList);
    // loadOrderTrack();
    loadCompany();
  }, [allDataList]);

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  // const loadOrderTrack = async () => {
  //   await instance
  //     .post(`ProductionOrder/OrderTrackList/${encodeURIComponent(0)}`)
  //     .then((res) => {
  //       var data = JSON.parse(res.data.res);
  //       if (data) {
  //         setOrderTrackData(data);
  //         setOrderTrackDataAll(data);
  //       } else toast.error("No data Found !");
  //     });
  // };

  const loadDetails = async (type, buyerId) => {
    setType(type);
    setIsDetailsModalOpen(true);
    setOrderTrackDetailsData([]);
    setOrderTrackDetailsDataAll([]);
    await instance
      .post(
        `ProductionOrder/OrderTrackDetailsList/${encodeURIComponent(
          type
        )}/${encodeURIComponent(buyerId)}`
      )
      .then((res) => {
        var data = JSON.parse(res.data.res);
        if (data) {
          setOrderTrackDetailsData(data);
          setOrderTrackDetailsDataAll(data);
          setSlicedData(data.slice(0, pageSize));
        }
      });
  };

  const orderCheckColumns = [
    {
      title: (
        <div className="col">
          Buyer Name
          <input
            id="buyerName"
            type="text"
            placeholder="Search..."
            style={{
              width: "80%",
              color: "black",
              border: "1px solid gray",
              borderRadius: "4px",
              padding: "3px",
            }}
            onChange={(e) => {
              if (e.target.value) {
                setOrderTrackData(
                  orderTrackDataAll.filter((val) =>
                    val.buyerName
                      .toLowerCase()
                      .includes(e.target.value.toLowerCase())
                  )
                );
              } else setOrderTrackData(orderTrackDataAll);
            }}
          />
        </div>
      ),
      field: "buyerName",
      sorting: false,
    },
    {
      title: "Matched",
      render: (row) => {
        return (
          <span
            style={{
              cursor: row.matchedCnt > 0 ? "pointer" : "",
              textDecoration: row.matchedCnt > 0 ? "underline" : "none",
              color: row.matchedCnt > 0 ? "red" : "",
            }}
            onClick={() => {
              if (row.matchedCnt > 0) loadDetails("matched", row.buyerId);
            }}
          >
            {row.matchedCnt}
          </span>
        );
      },
      sorting: true,
    },
    {
      title: "Not Matched",
      render: (row) => {
        return (
          <span
            style={{
              cursor:
                row.notMatchedCnt > 0 && row.matchedCnt === 0 ? "pointer" : "",
              textDecoration:
                row.notMatchedCnt > 0 && row.matchedCnt === 0
                  ? "underline"
                  : "none",
              color: row.notMatchedCnt > 0 && row.matchedCnt === 0 ? "red" : "",
            }}
            onClick={() => {
              if (row.notMatchedCnt > 0 && row.matchedCnt === 0)
                loadDetails("notMatched", row.buyerId);
            }}
          >
            {row?.notMatchedCnt}
          </span>
        );
      },
      sorting: true,
    },
    {
      title: "Not Found",
      render: (row) => {
        return (
          <span
            style={{
              cursor:
                row.notFoundCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0
                  ? "pointer"
                  : "",
              textDecoration:
                row.notFoundCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0
                  ? "underline"
                  : "none",

              color:
                row.notFoundCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0
                  ? "red"
                  : "",
            }}
            onClick={() => {
              if (
                row.notFoundCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0
              )
                loadDetails("notFound", row.buyerId);
            }}
          >
            {row.notFoundCnt}
          </span>
        );
      },
      sorting: true,
    },
    {
      title: "New",
      render: (row) => {
        return (
          <span
            style={{
              cursor:
                row.newCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0 &&
                row.notFoundCnt === 0
                  ? "pointer"
                  : "",
              textDecoration:
                row.newCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0 &&
                row.notFoundCnt === 0
                  ? "underline"
                  : "none",

              color:
                row.newCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0 &&
                row.notFoundCnt === 0
                  ? "red"
                  : "",
            }}
            onClick={() => {
              if (
                row.newCnt > 0 &&
                row.matchedCnt === 0 &&
                row.notMatchedCnt === 0 &&
                row.notFoundCnt === 0
              )
                loadDetails("new", row.buyerId);
            }}
          >
            {row.newCnt}
          </span>
        );
      },
      sorting: true,
    },
  ];
  const closeModal = () => {
    setIsDetailsModalOpen(false);
    setOrderTrackDetailsData([]);
    setOrderTrackDetailsDataAll([]);
    setSlicedData([]);
    setFilters({});
    setPageNo(0);
    setSelectedRow([]);
    setSelectedCompany({ label: "", value: "" });
    setType("");
  };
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
      render: (rowData) => {
        return (
          <Tooltip
            title={
              <div
                style={{
                  fontSize: 12,
                  maxWidth: 300,
                  whiteSpace: "normal",
                  wordBreak: "break-word",
                }}
              >
                {!orderProductionTrackDetails && (
                  <i className="fa fa-refresh fa-spin fa-sm" />
                )}
                {orderProductionTrackDetails &&
                orderProductionTrackDetails?.length === 0
                  ? "No Record Found !"
                  : Object.entries(orderProductionTrackDetails || {}).map(
                      ([key, value]) => (
                        <div key={key}>
                          <strong>{key} :</strong> {value}
                        </div>
                      )
                    )}
              </div>
            }
          >
            <div
              style={{
                padding: 2,
                fontSize: 13,
                cursor:
                  type === "notMatched" || type === "notFound" ? "pointer" : "",
              }}
              onMouseEnter={() => {
                setOrderProductionTrackDetails("");
                if (type === "notMatched" || type === "notFound")
                  timer.current = setTimeout(() => {
                    loadOrderProductionTrackDetails(rowData.orderId);
                  }, 1000);
              }}
              onMouseLeave={() => {
                clearTimeout(timer.current);
              }}
            >
              {rowData.orderId}
            </div>
          </Tooltip>
        );
      },
    },
    {
      title: "Style",
      field: "style",
      sortable: true,
    },
    {
      title: "Old Style",
      field: "old_style",
      sortable: true,
    },
    // {
    //   title: "Operation",
    //   field: "operation",
    //   sortable: true,
    // },
    {
      title: "Po",
      field: "po",
      sortable: true,
    },
    {
      title: "Old Po",
      field: "old_po",
      sortable: true,
    },
    {
      title: "Mother Po",
      field: "motherPo",
      sortable: true,
    },
    {
      title: "Old Mother Po",
      field: "old_motherPo",
      sortable: true,
    },
    {
      title: "Color Name",
      field: "colorName",
      sortable: true,
    },
    {
      title: "Old Color Name",
      field: "old_colorName",
      sortable: true,
    },
    {
      title: "Color Code",
      field: "colorCode",
      sortable: true,
    },

    {
      title: "Old Color Code",
      field: "old_colorCode",
      sortable: true,
    },

    {
      title: "Size",
      field: "size",
      sortable: true,
    },
    {
      title: "Old Size",
      field: "old_size",
      sortable: true,
    },
    {
      title: "Order Qty",
      field: "orderQty",
      sortable: true,
    },
    {
      title: "Old Order Qty",
      field: "old_orderQty",
      sortable: true,
    },
    {
      title: "Proto No",
      field: "protoNo",
      sortable: true,
    },
    {
      title: "Old Proto No",
      field: "old_protoNo",
      sortable: true,
    },
    {
      title: "Set Code",
      field: "setCode",
      sortable: true,
    },
    {
      title: "Old Set Code",
      field: "old_setCode",
      sortable: true,
    },
    {
      title: "Delivery Place",
      field: "deliveryPlace",
      sortable: true,
    },
    {
      title: "Old Delivery Place",
      field: "old_deliveryPlace",
      sortable: true,
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
      sortable: true,
    },
    {
      title: "Old Destination Place",
      field: "old_destinationPlace",
      sortable: true,
    },
    {
      title: "Buy Date",
      field: "buyDate",
      sortable: true,
    },
    {
      title: "Old Buy Date",
      field: "old_buyDate",
      sortable: true,
    },
    {
      title: "Shipment Date",
      field: "shipmentDate",
      sortable: true,
    },
    {
      title: "Old Shipment Date",
      field: "old_shipmentDate",
      sortable: true,
    },
  ];
  const [pageNo, setPageNo] = useState(0);
  const [pageSize, setpPageSize] = useState(20);
  const [slicedData, setSlicedData] = useState([]);
  const [filters, setFilters] = useState({});

  const onReloadClick = () => {
    setPageNo(0);
    setOrderTrackDetailsData(orderTrackDetailsDataAll);
    setSlicedData(orderTrackDetailsDataAll.slice(0, pageSize));
  };

  const onPagingClick = (from) => {
    var totalPage = Math.ceil(orderTrackDetailsData.length / pageSize) - 1;
    if (from === "first") {
      setPageNo(0);
      setSlicedData(orderTrackDetailsData.slice(0, pageSize));
    } else if (from === "back" && pageNo !== 0) {
      setPageNo(pageNo - 1);
      setSlicedData(
        orderTrackDetailsData.slice(
          (pageNo - 1) * pageSize,
          (pageNo - 1) * pageSize + pageSize
        )
      );
    } else if (from === "next" && totalPage > pageNo) {
      setPageNo(pageNo + 1);
      setSlicedData(
        orderTrackDetailsData.slice(
          (pageNo + 1) * pageSize,
          (pageNo + 1) * pageSize + pageSize
        )
      );
    } else if (from === "last") {
      setPageNo(totalPage);
      setSlicedData(
        orderTrackDetailsData.slice(
          totalPage * pageSize,
          totalPage * pageSize + pageSize
        )
      );
    }
  };

  const FilterOrderCheckValue = (field, value) => {
    const newFilters = { ...filters, [field]: value?.toLowerCase() };
    setFilters(newFilters);

    const newFilteredData = orderTrackDetailsDataAll.filter((item) =>
      Object.entries(newFilters).every(([key, val]) => {
        if (!val) return true;
        const itemVal = (item[key] ?? "").toString().toLowerCase();
        return itemVal.includes(trim(val));
      })
    );
    setPageNo(0);
    setOrderTrackDetailsData(newFilteredData);
    setSlicedData(newFilteredData.slice(0, pageSize));
    if (field)
      setTimeout(() => {
        document.getElementById(field).focus();
      }, 0);
  };

  const customColumns = columns.map((column) => {
    if (type !== "notMatched" && column.field.includes("old_")) return {};
    else
      return {
        ...column,
        cellStyle: {
          position: "sticky",
          color: column.field.includes("old_") ? "red" : "black",
          padding: "3px",
          textAlign: "center",
          fontSize: "13px",
          backgroundColor: column.field.includes("old_") ? "#f3f3f3ff" : "",
        },
        filterComponent: () =>
          column.field !== "status" && (
            <input
              id={column.field}
              type="text"
              onChange={(e) => {
                FilterOrderCheckValue(column.field, e.target.value);
              }}
              value={filters[column.field]}
              style={{
                position: "sticky",
                top: 0,
                width: "100%",
                height: "25px",
                border: "1px solid grey",
                borderRadius: "3px",
                fontSize: "14px",
                padding: "5px",
                boxSizing: "border-box",
              }}
            />
          ),
      };
  });
  const onRowSelected = (row) => {
    setSelectedRow(
      orderTrackDetailsDataAll.filter((v) => v?.tableData?.checked === true)
    );
  };
  const updateOrder = async () => {
    setIsSubmitDisabled(true);
    if (!selectedCompany.value) {
      toast.warning("Select Company For Mother Po Receive....!!!");
      setIsSubmitDisabled(false);
      return;
    } else if (selectedRow.length > 0) {
      var ids = JSON.stringify(
        selectedRow.map((x) => ({
          id: x.orderId,
          assignFactoryId: selectedCompany.value,
          assignTo: selectedCompany.label,
          ...globalValue,
        }))
      );
      await instance
        .post(
          `ProductionOrder/OrderTrackSelectedNotMatchedList/${encodeURIComponent(
            "getList"
          )}`,
          ids
        )
        .then(async (res) => {
          if (res.data.res)
            await instance
              .post(`ProductionOrder/ho_po_data_update`, res.data.res)
              .then(async (res) => {
                if (parseInt(res.data.isSuccess) > 0) {
                  instance
                    .post(
                      `ProductionOrder/OrderTrackUpdateProductionOrderId/${encodeURIComponent(
                        "updateTrack"
                      )}`,
                      ids
                    )
                    .then(() => {
                      loadOrderTrack();
                      closeModal();
                      setIsSubmitDisabled(false);
                      toast.success("Successfully Processed Data.");
                    });
                } else {
                  toast.error("Error to Process data...!!!");
                }
              });
          else toast.error("Data is not availabel anymore....!!!");
        });
    } else toast.error("Select Data First....!!!");
  };

  const updateProductionOrderId = async () => {
    setIsSubmitDisabled(true);
    if (selectedRow.length > 0) {
      await instance
        .post(
          `ProductionOrder/OrderTrackUpdateProductionOrderId/${encodeURIComponent(
            "matched"
          )}`,
          JSON.stringify(selectedRow.map((x) => ({ id: x.orderId })))
        )
        .then(async (res) => {
          if (res.data.res) {
            toast.success("Successfully Updated....!!!");
            closeModal();
            loadOrderTrack();
          } else {
            toast.error("Failed to Update....!!!");
          }
        });
    } else toast.error("Select Data First....!!!");

    setIsSubmitDisabled(false);
  };

  const deleteProductionOrder = async () => {
    setIsSubmitDisabled(true);
    if (!selectedCompany.value) {
      toast.warning("Select Company For Mother Po Receive....!!!");
      setIsSubmitDisabled(false);
      return;
    } else if (selectedRow.length > 0) {
      await instance
        .post(
          `ProductionOrder/OrderTrackUpdateProductionOrderId/${encodeURIComponent(
            "notFound"
          )}`,
          JSON.stringify(
            selectedRow.map((x) => ({
              id: x.orderId,
              assignFactoryId: selectedCompany.value,
              assignTo: selectedCompany.label,
              ...globalValue,
            }))
          )
        )
        .then(async (res) => {
          if (res.data.res) {
            toast.success("Successfully Deleted....!!!");
            closeModal();
            loadOrderTrack();
          } else {
            toast.error("Failed to Delete....!!!");
          }
        });
    } else toast.error("Select Data First....!!!");

    setIsSubmitDisabled(false);
  };

  const handlePOSubmit = async () => {
    setIsSubmitDisabled(true);
    if (selectedRow.length > 0 && selectedCompany.value) {
      const concatenatedOrderIds = selectedRow
        .map((item) => item.orderId)
        .join(",");
      var masterData = {};
      masterData.ids = concatenatedOrderIds;
      masterData.assignFactoryId = selectedCompany.value;
      masterData.assignTo = selectedCompany.label;
      const master = { ...masterData, ...globalValue };

      await instance
        .post(
          "head_office/HO_Data_Connection_Insert_Bulk",
          JSON.stringify(master)
        )
        .then((res) => {
          var dt = res.data.res;
          if (dt === "Success") {
            toast.success("Procced Done !");
            closeModal();
            loadOrderTrack();
          } else {
            toast.error("Error to procced...");
          }
        });
    } else {
      toast.warn("Please Check Style and select assign Company !");
    }
    setIsSubmitDisabled(false);
  };

  const loadOrderProductionTrackDetails = async (orderId) => {
    await instance
      .post(
        `ProductionOrder/loadOrderProductionTrackDetails/${encodeURIComponent(
          orderId
        )}`
      )
      .then((res) => {
        setOrderProductionTrackDetails(JSON.parse(res.data.res)?.[0] || []);
      });
  };

  return (
    <Fragment>
      <ToastLoad />
      {orderTrackDataAll.length > 0 ? (
        <MaterialTable
          title=""
          columns={orderCheckColumns}
          data={orderTrackData}
          icons={tableIcons}
          style={{
            overflowY: "auto",
            textOverflow: "ellipsis",
          }}
          options={{
            selection: false,
            showTitle: false,
            hideFilterIcons: true,
            toolbar: false,
            search: false,
            paging: false,
            headerStyle: {
              position: "sticky",
              zIndex: 5,
              backgroundColor: "#50C878",
              color: "#fff",
              padding: "3px 0px 3px 0px",
              fontSize: "12px",
              overflow: "hidden",
              textAlign: "center",
            },
            cellStyle: {
              position: "sticky",
              backgroundColor: "white",
              color: "black",
              padding: "3px",
              textAlign: "center",
              fontSize: "14px",
            },
            maxBodyHeight: "650px",
            minBodyHeight: "300px",
            overflowY: "inherit",
            actionsColumnIndex: -1,
            addRowPosition: "first",
          }}
        />
      ) : (
        <LoaderBar />
      )}

      <Modal
        dialogClassName="my-modal"
        show={isDetailsModalOpen}
        onHide={() => (isSubmitDisabled ? "" : closeModal())}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header //closeButton
        >
          {(type === "notMatched" || type === "notFound" || type === "new") && (
            <div className="form-row col-md-12">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required">
                      Assign Factory:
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
              <div
                className="form-group col-md-8"
                style={{ display: "flex", justifyContent: "center" }}
              >
                <h4>
                  <b>
                    {"Total Order Qty : "}
                    {selectedRow
                      .reduce((a, { orderQty }) => a + parseInt(orderQty), 0)
                      .toLocaleString()}
                  </b>
                </h4>
              </div>
            </div>
          )}
        </Modal.Header>
        <Modal.Body
        // style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}
        >
          <>
            <MaterialTable
              title=""
              columns={customColumns}
              data={slicedData}
              icons={tableIcons}
              onSelectionChange={onRowSelected}
              style={{
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
              options={{
                selection: true,
                showTitle: false,
                toolbar: false,
                search: false,
                paging: false,
                filtering: true,
                hideFilterIcons: true,
                headerStyle: {
                  position: "sticky",
                  zIndex: 5,
                  backgroundColor: "#50C878",
                  color: "#fff",
                  padding: "3px 0px 3px 0px",
                  fontSize: "12px",
                  overflow: "hidden",
                  textAlign: "center",
                },
                filterCellStyle: {
                  position: "sticky",
                  top: 39,
                  zIndex: 3,
                  background: "#ffff",
                  padding: "1px",
                },
                maxBodyHeight: "500px",
                minBodyHeight: "500px",
                //height: "650px",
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
                  FilterOrderCheckValue();
                  // onReloadClick();
                }}
              />
              <i
                className="fa fa-chevron-left"
                style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                onClick={() => {
                  onPagingClick("first");
                }}
              />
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
              />
              <i
                className="fa fa-chevron-left"
                style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                onClick={() => {
                  onPagingClick("back");
                }}
              />
              <div style={{ marginLeft: "10px", marginRight: "10px" }}>{`${
                orderTrackDetailsData.length === 0 ? 0 : pageNo * pageSize + 1
              }-${
                orderTrackDetailsData.length === 0
                  ? 0
                  : pageNo * pageSize + pageSize
              } of ${orderTrackDetailsData.length}`}</div>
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
              />
              <i
                className="fa fa-chevron-right"
                style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                onClick={() => {
                  onPagingClick("last");
                }}
              />
              <i
                className="fa fa-chevron-right"
                style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
                onClick={() => {
                  onPagingClick("last");
                }}
              />
            </div>
          </>
        </Modal.Body>
        <Modal.Footer>
          {(type === "notMatched" ||
            type === "matched" ||
            type === "notFound") && (
            <Button
              disabled={isSubmitDisabled}
              onClick={() => {
                if (type === "matched") updateProductionOrderId();
                else if (type === "notMatched") updateOrder();
                else if (type === "notFound") deleteProductionOrder();
              }}
            >
              <i
                className={`fa mr-1 ${
                  isSubmitDisabled ? "fa-refresh fa-spin" : "fa-file-import"
                }`}
              />
              Update
            </Button>
          )}
          {type === "new" && (
            <Button
              disabled={isSubmitDisabled}
              variant="primary"
              onClick={(e) => {
                handlePOSubmit();
              }}
            >
              <i
                className={`fa mr-1 ${
                  isSubmitDisabled ? "fa-refresh fa-spin" : "fa-download"
                }`}
              />
              Receive
            </Button>
          )}
          <Button
            disabled={isSubmitDisabled}
            variant="danger"
            onClick={(e) => closeModal()}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
}

export default React.memo(OrderTrack);
