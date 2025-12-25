import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { Button, Modal } from "react-bootstrap";
import { TextField } from "@material-ui/core";
import $ from "jquery";
// require("./styles2.css");

function PreviousCuttingStockEntryEdit() {
  const history = useHistory();
  const { Id } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),

    fabricItem: Yup.string().required("Fabric Item Name is required"),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;

  //   const [iserror, setIserror] = useState(false);
  //   const [errorMessages, setErrorMessages] = useState([]);
  //   const [masterId, setMasterId] = useState(null);
  const globalValue = useContext(GlobalValue);
  const [data, setData] = useState([]);
  const [newData, setNewData] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);

  const [fabricItem, setFabricItem] = useState(null);
  console.log(fabricItem);
  const [po, setPo] = useState(null);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [detailData, setDetailData] = useState([]);
  const [color, setColor] = useState(null);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [size, setSize] = useState(null);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [qty, setQty] = useState(null);
  const [cutStocktableRowNo, setCutStocktableRowNo] = useState(0);


  useEffect(() => {
    // loadFabricItem();
    // loadPo();
    GetPreviousCuttingStockByID();
  }, [Id]);

  const GetPreviousCuttingStockByID = async () => {
    debugger
    instance
      .post(`PreviousCuttingStock/get_previous_cutting_stock_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(result);
        debugger;
        setFabricItem(result[0].fabricitem);
        setPo(result[0].po);
        setColor(result[0].color);
        setSize(result[0].size);
        setQty(result[0].qty);
      });
  };

  const resetForm = (e) => {
    // e.preventDefault();

    selectedfabricItem.value = "";
    selectedfabricItem.label = "";

    selectedPo.value = "";
    selectedPo.label = "";

    selectedColor.value = "";
    selectedColor.label = "";

    selectedSize.value = "";
    selectedSize.label = "";

    setQty(qty);

    setData([]);

    // loadFabricItem();
    // loadPo();
  };

  // ------ Modal Fabric Item -------

  const [lineResponsiblePersoNShow, setlineResponsiblePersoNShow] =
    useState(false);

  const [handleOptionChange, SethandleOptionChange] = useState("OP");

  const handleClose = () => setShow(false);

  const handleCloseOperator = () => {
    setShowOperator(false);
  };
  //const [ModalData, setModalData] = useState([]);

  const [showOperator, setShowOperator] = useState(false);
  const [shadeColorOption, setShadeColorOption] = useState(null);
  const [layMarker, setLayMarker] = useState([]);

  const [show, setShow] = useState(false);

  const postFabricItem = () => {
    const masterData = {};
    masterData.id = 0;
    masterData.fabricItem = fabricItem;
    const master = { ...masterData, ...globalValue };
    console.log(master);
    instance
      .post("Laycutting/Fabric_Item_Insert", JSON.stringify(master))
      .then((response) => {
        var resl = response.data.res;

        if (resl) {
          if (parseInt(resl)) {
            setFabricItem(null);
            fabricItemValue(null);
            loadFabricItem();
            var data_array = resl.split(",");
            selectedfabricItem.label = data_array[1];
            selectedfabricItem.value = parseInt(data_array[0]);
            resetFabricItemForm();

            toast.success(`Successfully Saved!!!`);
            setTimeout(function () {
              setlineResponsiblePersoNShow(false);
            }, 1000);
          } else {
            toast.error(resl);
          }
        } else {
          toast.error("Error Found!!!");
        }
      })
      .catch((error) => console.log(error));
  };

  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });

  const loadFabricItem = () => {
    // debugger
    return instance
      .post("Common/GetDropDownLayCutFabricItem")
      .then((res) => fabricItemValue(res.data.res));
  };

  const resetFabricItemForm = () => {
    $("#fabricItem").val("");
  };

  var columns = [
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
      title: "FABRIC ITEM",
      field: "FabricItem",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.FabricItem
                ? props.rowData.FabricItem
                : props.FabricItem
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "PO NO",
      field: "PoNo",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.rowData.PoNo ? props.rowData.PoNo : props.PoNo}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "COLOR",
      field: "Color",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.Color ? props.rowData.Color : props.Color
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "SIZE",
      field: "Size",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.rowData.Size ? props.rowData.Size : props.Size}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "QUANTITY",
      field: "Qty",
      editComponent: (props) => {
        return (
          <input
            type="number"
            min="0"
            step="1"
            style={inputStyle}
            defaultValue={props.rowData.Qty ? props.rowData.Qty : props.Qty}
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];

  const handleRowAdd = () => {
    //debugger
    let errorList = [];
    setNewData([]);
    const tableRowData = {};
    // debugger;
    if (qty === "" || qty === "undefined" || qty === undefined || qty < 1) {
      errorList.push("Please Enter Quantity");
    }

    if (errorList.length < 1) {
      var checkStatus = 0;
      var slNo = cutStocktableRowNo + 1;

      setCutStocktableRowNo(slNo);

      tableRowData.id = Id;
      tableRowData.sl = slNo;
      tableRowData.FabricItem = fabricItem;
      tableRowData.PoNo = po;
      tableRowData.Color = color;
      tableRowData.Size = size;
      tableRowData.Qty = parseInt(qty);

      newData.push(tableRowData);
      setIsDisabled(true);

      if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
          if (
            // data[i].FabricItem == tableRowData.FabricItem &&
            // data[i].PoNo == tableRowData.PoNo &&
            // data[i].Color == tableRowData.Color &&
            // data[i].Size == tableRowData.Size
            data[i].Qty == tableRowData.Qty
          ) {
            checkStatus = 1;
          }
        }

        if (checkStatus == 0) {
          setData([...data, ...newData]);

          selectedfabricItem.value = "";
          selectedfabricItem.label = "";

          selectedPo.value = "";
          selectedPo.label = "";

          selectedColor.value = "";
          selectedColor.label = "";

          selectedSize.value = "";
          selectedSize.label = "";

          setQty(qty);
        } else {
          toast.error(`Data already added!!!`);
        }
      } else {
        setData([...data, ...newData]);

        selectedfabricItem.value = "";
        selectedfabricItem.label = "";

        selectedPo.value = "";
        selectedPo.label = "";

        selectedColor.value = "";
        selectedColor.label = "";

        selectedSize.value = "";
        selectedSize.label = "";

        setQty(qty);
      }
    } else {
      toast.error(`Quantity must be greater than 0 !!!`);
    }
  };

  const postAllData = () => {
    if (data.length > 0) {
      data.forEach((d) => {
        console.log(d);
        debugger;
        if (d.FabricItem && d.PoNo && d.Color && d.Size && d.Qty) {
          instance
            .post(
              "PreviousCuttingStock/PreviousCuttingStockEntry",
              JSON.stringify({
                id: d.id == undefined ? 0 : d.id,
                layprodmasterid: 0,
                fabricitem: d.FabricItem,
                po: d.PoNo,
                color: d.Color,
                size: d.Size,
                qty: d.Qty,
                active: d.active == undefined || d.active == 0 ? 1 : d.active,
                userid: globalValue.userid,
                adloginid: globalValue.adloginid,
              })
            )
            .then((res) => {});
        }
      });

      toast.success(`Successfully Saved`);
      setTimeout(function () {
        backToList();
      }, 1000);
    } else {
      toast.error(`Details data not found`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{
              backgroundColor: "#b6e2b6",
              paddingTop: "5px",
            }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row ">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      {" "}
                      Fabric Item:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="qty"
                      min="0"
                      step="1"
                      value={fabricItem ? fabricItem : ""}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setQty(e.target.value);
                      }}
                      disabled
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row ">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> PO: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="qty"
                      min="0"
                      step="1"
                      value={po ? po : ""}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setQty(e.target.value);
                      }}
                      disabled
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row ">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> Color: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="qty"
                      min="0"
                      step="1"
                      value={color ? color : ""}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setQty(e.target.value);
                      }}
                      disabled
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row ">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> Size: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="qty"
                      min="0"
                      step="1"
                      value={size ? size : ""}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setQty(e.target.value);
                      }}
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
            <div
              className="form-row "
              style={{
                color: "white",
                backgroundColor: "rgb(6, 103, 145)",
                paddingTop: "15px",
                borderRadius: "2px",
              }}
            >
              <div className="form-group col-md-3">
                <div className="row ">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      {" "}
                      Quantity:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="number"
                      style={inputStyle}
                      name="qty"
                      min="0"
                      step="1"
                      value={qty}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setQty(e.target.value);
                      }}
                      disabled={isDisabled}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label "> </label>
                  </div>
                  <div className="col-lg-6">
                    <button
                      id="btnAddNew"
                      className="btn btn-warning"
                      // style={{ padding: "8px", marginLeft: "150px" }}
                      type="button"
                      onClick={handleRowAdd}
                      disabled={isDisabled}
                    >
                      <i className="fa fa-plus-circle"></i>Add To List
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------   LINE RESPONSIBLE FABRIC ITEM   ------------   */}

      <React.Fragment>
        <Modal
          show={lineResponsiblePersoNShow}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setlineResponsiblePersoNShow(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Fabric Item Create</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* <div className="modal-dialog modal-dialog-scrollable"> */}

            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Fabric Item:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          type="text"
                          style={inputStyle}
                          id="fabricItem"
                          name="fabricItem"
                          placeholder="Enter Fabric Item"
                          value={fabricItem}
                          //ref={register}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            // setFabricItem(e.target.value);
                          }}
                        />
                        {errors.fabricItem && (
                          <span style={{ color: "hotpink" }}>
                            {errors.fabricItem.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postFabricItem}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setlineResponsiblePersoNShow(false)}
            >
              Close
            </Button>

            <Button variant="danger" onClick={resetFabricItemForm}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* {data.length>0 && ( */}
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            columns={columns}
            title="Previous Cutting Stock Details"
            icons={tableIcons}
            data={data}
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
              exportButton: true,
              exportAllData: true,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "12px",
                textTransform: "uppercase",
              },
              maxBodyHeight: 400,
              actionsColumnIndex: -1,
              addRowPosition: "last",
              overflowY: "scroll",
            }}
            editable={{
              //   onRowAdd: (newData) =>
              //     new Promise((resolve, reject) => {
              //       setTimeout(() => {
              //         handleRowAdd(newData, resolve);
              //       }, 10);
              //     }),
              // onRowUpdate: (newData, oldData) =>
              //   new Promise((resolve, reject) => {
              //     setTimeout(() => {
              //       handleRowUpdate(newData, oldData, resolve);
              //       resolve();
              //     }, 10);
              //   }),
              onRowDelete: (oldData) =>
                new Promise((resolve, reject) => {
                  setTimeout(() => {
                    //debugger;
                    const dataDelete = [...data];
                    const index = oldData.tableData.id;
                    dataDelete[index].active = 2;
                    setDetailData([...dataDelete]);
                    setIsDisabled(false);
                    // dataDelete.splice(index,1,  dataDelete[index].active = 2);
                    dataDelete.splice(index, 1);
                    setData([...dataDelete]);

                    resolve();
                  }, 1000);
                }),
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
                onClick={postAllData}
                // disabled={masterId}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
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
        </div>
      </div>
    </>
  );
}
export default PreviousCuttingStockEntryEdit;
