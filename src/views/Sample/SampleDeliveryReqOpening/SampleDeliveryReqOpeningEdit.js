import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
// require("./Customstyles.css");

function SampleDeliveryReqOpeningEdit() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const { Id } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "15px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    textAlign: "Center",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadDataList();
  }, [page]);

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    data?.forEach((e) => {
      if (parseInt(e.DeliveryQty) > 0) {
        DetailArray.push({
          id: e.id,
          deliveryreqid: Id,
          openingstockid: e.openingId,
          deliveryqty: e.DeliveryQty,
          deliverystatus: 0,
          size: e.Size,
          model: e.Model,
          comments: "",
          active: 1,
          isreturn: e.isreturn,
        });
      } else if (parseInt(e.DeliveryQty) == 0 && e.id > 0) {
        DetailArray.push({
          id: e.id,
          deliveryreqid: Id,
          openingstockid: e.openingId,
          deliveryqty: e.DeliveryQty,
          deliverystatus: 0,
          size: e.Size,
          model: e.Model,
          comments: "",
          active: 0,
          isreturn: e.isreturn,
        });
      }
    });

    var masterData = {};
    masterData.id = Id;
    masterData.company = DetailArray[0].Company;
    masterData.buyer = DetailArray[0].Buyer;
    masterData.brand = DetailArray[0].BrandName;
    masterData.season = DetailArray[0].Season;
    masterData.style = DetailArray[0].Style;
    masterData.color = DetailArray[0].Color;
    masterData.model = DetailArray[0].model;
    masterData.isCheck = 1;
    masterData.detailsData = DetailArray;
    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post(
          "processstock/Smp_OpeningDeliveryRequisition",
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
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Details data not found`);
      setIsSubmitDisabled(false);
    }
  };

  //   const handleEdit = (row) => {
  //     debugger;
  //     const win = window.open(
  //       "/#/sample/sample-delivery-req-view/" + row.id,
  //       "_blank"
  //     );
  //     win.focus();
  //   };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-delivery-req-view/" + row.id,
    });
  };

  const [data, setData] = useState([]);
  const loadDataList = () => {
    instance
      .post(`processstock/get_openingstock_byid/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result.length > 0) {
          setData(result);
        } else {
          toast.error("No Data Found");
        }
      });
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

  var sizeColumns = [
    {
      title: "Company",
      field: "Company",
    },

    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Brand",
      field: "BrandName",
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
      title: "Model",
      field: "Model",
    },
    {
      title: "Size",
      field: "Size",
    },

    {
      title: "Available Qty",
      field: "AvailableQty",
    },
    {
      title: "Delivery Qty",
      field: "DeliveryQty",
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              style={inputStyleTabColumn}
              defaultValue={props.DeliveryQty ? props.DeliveryQty : ""}
              onChange={(e) => {
                if (parseInt(e.target.value) > parseInt(props.AvailableQty)) {
                  e.target.value = parseInt(props.AvailableQty);

                  toast.error(
                    "Delivery quantity cannot be more than total quantity"
                  );
                } else {
                  props.DeliveryQty = e.target.value;
                }

                setData((data) => [...data]);
              }}
            />
          </div>
        );
      },
    },
    {
      title: "is return",
      field: "isreturn",
      filtering: true,
      cellStyle: { textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        fontSize: "13px",
        paddingLeft: "25px",
      },
      render: (rowData) => (
        <input
          style={{
            ...inputStyle1,
            accentColor: "green",
            cursor: "pointer",
            width: "18px",
            height: "18px",
          }}
          type="checkbox"
          checked={rowData.isreturn == 1}
          onChange={(e) => {
            const checked = e.target.checked ? 1 : 0;
            rowData.isreturn = checked;
            setData((data) => [...data]);
          }}
        />
      ),
    },
  ];
  return (
    <>
      <div>
        <ToastLoad />

        <div className="form-group col-md-12">
          {data.length > 0 ? (
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={sizeColumns}
                    data={data}
                    options={{
                      filtering: false,
                      selection: false,
                      search: false,
                      toolbar: false,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "center",
                        textTransform: "uppercase",
                        paddingTop: "6px",
                        paddingBottom: "6px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 15,
                        textAlign: "center",
                        // paddingLeft:"5px",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 15,
                        padding: 2,
                      },

                      width: "600px",
                      maxBodyHeight: "480px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
          ) : (
            ""
          )}
        </div>
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="form-group col-md-4 justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      setIsSubmitDisabled(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisabled}
                    style={{ borderRadius: "4px" }}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={backToList}
                    className="btn btn-info pull-right"
                    style={{ borderRadius: "4px" }}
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
      </div>
    </>
  );
}
export default SampleDeliveryReqOpeningEdit;
