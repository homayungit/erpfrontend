import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import jwt_decode from "jwt-decode";

function GatePassReturnStockEntry() {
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
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "#FFFD8F",
    fontSize: "16px",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    window.close();
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;

  const globalValue = useContext(GlobalValue);

  const { Id, CompanyType } = useParams();
  const [masterId, setMasterId] = useState();
  const [data, setData] = useState([]);
  const [detaislData, setDetailData] = useState([]);
  const [packingDate, setPackingDate] = useState(null);
  const [IsSubmitDisabled, setIsSubmitDisabled] = useState(false);

  useEffect(() => {
    GetMasterByID();
  }, []);

  const GetMasterByID = async () => {
    debugger;
    console.log(CompanyType);
    instance
      .post(
        `stock_balance_declaration/get_stock_return_data/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(CompanyType)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setData([...result]);
          setDetailData([...result[0].detailsData]);
        }
      });
  };

  var columns = [
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Po",
      field: "Po",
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
      title: "Avail Qty",
      field: "AvailableShipmentQty",
    },
    {
      title: "Received Qty",
      field: "ShipmentQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            // defaultValue={props.ShipmentQty || ""}
            value={props.ShipmentQty || ""}
            onChange={(e) => {
              var value = e.target.value;

              if (parseInt(value) > parseInt(props.AvailableShipmentQty)) {
                props.ShipmentQty = 0;
                setDetailData((detaislData) => [...detaislData]);
                toast.error(
                  "Shipment quantity cannot be more than total quantity"
                );
              } else {
                props.ShipmentQty = parseInt(value);
                setDetailData((detaislData) => [...detaislData]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Item",
      field: "Item",
    },
    {
      title: "Unit",
      field: "Unit",
    },
    {
      title: "Buy Date",
      field: "BuyDate",
    },
    {
      title: "Ship Date",
      field: "ShipDate",
    },
  ];

  var columns2 = [
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Avail Qty",
      field: "AvailableShipmentQty",
    },
    {
      title: "Received Qty",
      field: "ShipmentQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            // defaultValue={props.ShipmentQty || ""}
            value={props.ShipmentQty || ""}
            onChange={(e) => {
              var value = e.target.value;

              if (parseInt(value) > parseInt(props.AvailableShipmentQty)) {
                props.ShipmentQty = 0;
                setDetailData((detaislData) => [...detaislData]);
                toast.error(
                  "Received quantity cannot be more than total quantity"
                );
              } else {
                props.ShipmentQty = parseInt(value);
                setDetailData((detaislData) => [...detaislData]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Avail Roll",
      field: "AvailableRollQty",
    },
    {
      title: "Roll",
      field: "RollQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            // defaultValue={props.ShipmentQty || ""}
            value={props.RollQty || ""}
            onChange={(e) => {
              var value = e.target.value;

              if (parseInt(value) > parseInt(props.AvailableRollQty)) {
                props.RollQty = 0;
                setDetailData((detaislData) => [...detaislData]);
                toast.error(
                  "Received roll qty cannot be more than total quantity"
                );
              } else {
                props.RollQty = parseInt(value);
                setDetailData((detaislData) => [...detaislData]);
              }
            }}
          />
        );
      },
    },
    {
      title: "Item Type",
      field: "ItemType",
    },
    {
      title: "Item",
      field: "Item",
    },
    {
      title: "Uom",
      field: "UomName",
    },
    {
      title: "Description",
      field: "GiDescription",
    },
  ];

  const postAllData = () => {
    debugger;

    var DetailArray = [];

    if (detaislData.length > 0) {
      detaislData.forEach((elem) => {
        if (parseInt(elem.ShipmentQty) > 0) {
          DetailArray.push({
            id: 0,
            masterid: 0,
            reqid: elem.ReqId,
            buyerid: elem.BuyerId,
            seasonid: elem.SeasonId,
            styleid: elem.StyleId,
            po: elem.Po || null,
            // styleid: elem.Styleid.toString(),
            color: elem.Color,
            size: elem.Size,
            gmttypeid: elem.GmtTypeId || 0,
            buydate: elem.BuyDate || null,
            shipdate: elem.ShipDate || null,
            returnqty: elem.ShipmentQty,
            // store & generl item columns
            gibuyername: elem.ItemType == "General Item" ? elem.Buyer : "",
            storestylename: elem.ItemType == "Store Item" ? elem.Style : "",
            rollqty: elem.RollQty || 0,
            giitemname: elem.ItemType == "General Item" ? elem.Item : "",
            itemtype: elem.ItemType,
            storeitemid: elem.StoreItemId || 0,
            uomid: elem.UomId || 0,
            item: elem.Item,
            unit: elem.Unit,
            gidescription: elem.GiDescription,
          });
        }
      });
    }

    const masterData = {};
    masterData.id = 0;
    masterData.returnid = 0;
    masterData.companyid = data[0]?.CompanyId;
    masterData.gatepassno = data[0]?.GatePassNo;
    masterData.gatepasstype = data[0]?.GatePassType;
    masterData.itemtype = data[0]?.ShortItemType;
    masterData.gatepassitemtype = data[0]?.ShortGatePassItemType;
    masterData.active = 1;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post(
          "stock_balance_declaration/CreateUpdateStockReturn",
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
            setIsSubmitDisabled(false);
            toast.error(`Data not saved`);
          }
        });
    } else {
      setIsSubmitDisabled(false);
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
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Gate Pass Type:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle1}
                      name="requisitionDate"
                      defaultValue={data[0]?.GatePassType}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Gate Pass:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.GatePassNo}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Company:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.CompanyName}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Challan No:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.ChallanNo}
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
                    <label className="control-label required">
                      Challan Date:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.ChallanDate}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Name of To:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.NameOfTo}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Address:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.NameOfToAddress}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Attention:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.NameOfToAttention}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Refference By:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.ReferenceBy}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Ref Department:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.Department}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Ref Mobile:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.RefMobile}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Item Type:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.GatePassItemType}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Type:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      readOnly
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={data[0]?.ItemType}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-5"></div>

              <div className="form-group col-md-4">
                <dvi className="row">
                  <div className="form-group col-md-9">
                    <div
                      class="list-group-item"
                      style={{
                        backgroundColor: "#FFFD8F",
                        fontWeight: "bold",
                        paddingBottom: "0px",
                        borderRadius: "4px",
                      }}
                    >
                      <p>
                        Rtn Qty: {data[0]?.ReturnQty || 0}&nbsp;&nbsp; ||
                        &nbsp;&nbsp;Rec Qty: {data[0]?.ReceivedQty || 0} ||
                        &nbsp;&nbsp; Available Qty:{" "}
                        {parseInt(data[0]?.ReturnQty || 0) -
                          parseInt(data[0]?.ReceivedQty || 0)}
                      </p>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info"
                      onClick={backToList}
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                  </div>
                </dvi>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title="SHIPMENT DETAILS"
            // onSelectionChange={handleSelectChange}
            columns={
              data[0]?.GatePassType == "Store Item Delivery"
                ? columns2
                : columns
            }
            data={detaislData}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              paging: false,
              // grouping: true,
              // defaultExpanded: false, // Ensures groups are always expanded
              headerStyle: {
                height: 10,
                width: "10%",
                position: "sticky",
                top: "0",
                backgroundColor: "#066791",
                color: "#fff",
                fontSize: "12px",
                fontWeight: "bold",
                textTransform: "Uppercase",
                padding: "2px",
                textAlign: "center",
              },
              cellStyle: {
                backgroundColor: "white",
                color: "black",
                height: "10px",
                width: "10%",
                padding: "1px",
                textAlign: "center",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "10px",
                width: "10%",
                padding: "1px",
                textAlign: "center",
              },
              width: "900px",
              maxBodyHeight: "400px",
              minBodyHeight: "300px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
              selection: false,
            }}
          />
        </Grid>
      </Grid>
      <div className="form-row pt-10">
        <div className="form-group col-md-9"></div>
        <div className="form-group col-md-3">
          <div className="form-row justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <Button
                Button
                variant="success"
                disabled={IsSubmitDisabled ? true : false}
                onClick={() => {
                  setIsSubmitDisabled(true);
                  postAllData();
                }}
                style={{ borderRadius: "4px", fontSize: "12px" }}
              >
                <i className="fa fa-save"></i>
                SUBMIT
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default GatePassReturnStockEntry;
