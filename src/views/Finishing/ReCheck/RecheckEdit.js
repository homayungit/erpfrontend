import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";

function RecheckEdit() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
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

  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

  const [inspectionRecheckDate, setInspectionRecheckDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);


  useEffect(() => {
    // const reloadCount = localStorage.getItem("InspectionOfferCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem("InspectionOfferCreate", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("InspectionOfferCreate");
    // }
    getRecheckInspectionData();
  }, []);

  const getRecheckInspectionData = async () => {
    await instance
      .post(`RecheckInspection/get_recheck_inspection_by_id/${
        encodeURIComponent(Id)}`)

      .then((res) => {
        var Result = JSON.parse(res.data.res);
        if (Result == null) {
          toast.error(`Data not found!!!`);
        } else {
          var total = 0;
          Result.forEach((e) => {
            total = parseInt(total) + parseInt(e.TakeRecheckInspectionQty);
            e.tableData = { checked: true };
          });
          setTotalBalance(parseInt(total));

          setData(Result);
          setIsSubmitDisabled(false);
          setInspectionRecheckDate(Result[0].recheckdate);
        }
      })
      .catch((err) => {
        setData([]);
      });
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      width: "5px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "COMPANY",
      field: "Company",
    },
    {
      title: "FLOOR",
      field: "FloorName",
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
      field: "PoNo",
    },
    // {
    //   title: "COLOR",
    //   field: "Color",
    // },
    // {
    //   title: "SIZE",
    //   field: "Size",
    // },
    {
      title: "TAKE CARTON",
      field: "TakeRecheckInspectionQty",
      width: "140px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.TakeRecheckInspectionQty || ""}
            onChange={(e) => {
              var value;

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
              debugger;
              if (
                parseInt(value) > parseInt(props.AvailableRecheckInspectionQty)
              ) {
                props.TakeRecheckInspectionQty = parseInt(
                  props.AvailableRecheckInspectionQty
                );
                e.target.value = parseInt(props.AvailableRecheckInspectionQty);
                setData((data) => [...data]);

                //Calculation totl send carton

                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) +
                      parseInt(e.AvailableRecheckInspectionQty);
                  }
                });
                setTotalBalance(parseInt(total));

                toast.error(
                  "Inspection Carton value cannot be more than total quantity"
                );
              } else {
                props.TakeRecheckInspectionQty = parseInt(e.target.value);
                setData((data) => [...data]);

                //Calculation totl send carton
                var total = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) + parseInt(e.TakeRecheckInspectionQty);
                  }
                });
                setTotalBalance(parseInt(total));
              }
            }}
          />
        );
      },
    },
    {
      title: "AVAILABLE CARTON",
      field: "AvailableRecheckInspectionQty",
    },
    {
      title: "PREVIOUS INS CTN",
      field: "PreviousRecheckInspectionQty",
    },
    {
      title: "TOTAL CARTON",
      field: "TotalInspectionQty",
    },
    // {
    //   title: "PCS PER CARTON",
    //   field: "PcsPerCarton",
    // },
    // {
    //   title: "SHIP DATE",
    //   field: "ShipDate",
    // },
    // {
    //   title: "BUY DATE",
    //   field: "BuyDate",
    // },
    // {
    //   title: "PROTO NO",
    //   field: "ProtoNo",
    // },
    // {
    //   title: "SET CODE",
    //   field: "SetCode",
    // },
    // {
    //   title: "DESTINATION PLACE",
    //   field: "DestinationPlace",
    // },
    // {
    //   title: "DELIVERY PLACE",
    //   field: "DeliveryPlace",
    // },
    // {
    //   title: "ITEM NUMBER",
    //   field: "ItemNumber",
    // },
  ];

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    var total = 0;
    row.forEach((e) => {
      total =
        parseInt(total) +
        parseInt(e.TakeRecheckInspectionQty ? e.TakeRecheckInspectionQty : 0);
    });

    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  const postAllData = () => {
    if (data.length > 0) {
      data.forEach((data) => {
        if (data.tableData.checked) {
          instance
            .post(
              "RecheckInspection/CreateUpdateRecheckInspection",
              JSON.stringify({
                id: data.id,
                recheckdate: inspectionRecheckDate,
                inspectionmasterid: data.InspectionMasterId,
                inspectiondetailsid: data.InspectionDetailsId,
                companyid: data.CompanyId,
                floorname: data.FloorName,
                buyerid: data.BuyerId,
                seasonid: data.SeasonId,
                styleid: data.StyleId,
                pono: data.PoNo,
                cartonqty: 0,
                recheckcartonqty: data.TakeRecheckInspectionQty,
                recheckstatus: 0,
                feedback: "",
                comments: "",
                ssogno: 0,
                userid: globalValue.userid,
                adloginid: globalValue.adloginid,
              })
            )
            .then((res) => {
              //toast.success(`Successfully Saved Details!!!`)
            });
        }
      });

      toast.success(`Successfully Update`);
      setTimeout(function () {
        backToList();
      }, 1000);
    } else {
      setTimeout(function () {
        toast.error(`Details data not found!!!`);
      }, 1000);
    }
  };

  // const postAllData = () => {
  //   if (data.length > 0) {
  //     data.forEach((data) => {
  //       if (data.tableData.checked) {
  //         instance
  //           .post(
  //             "RecheckInspection/CreateUpdateRecheckInspection",
  //             JSON.stringify({
  //               id: data.id,
  //               recheckdate: inspectionRecheckDate,
  //               inspectionmasterid: data.InspectionMasterId,
  //               inspectiondetailsid: data.InspectionDetailsId,
  //               companyid: data.CompanyId,
  //               floorname: data.FloorName,
  //               buyerid: data.BuyerId,
  //               seasonid: data.SeasonId,
  //               styleid: data.StyleId,
  //               pono: data.PoNo,
  //               color: data.Color,
  //               size: data.Size,
  //               shipdate: data.ShipDate ? data.ShipDate : null,
  //               pcd: null,
  //               buydate: data.BuyDate ? data.BuyDate : null,
  //               protono: data.ProtoNo,
  //               setcode: data.SetCode,
  //               destinationplace: data.DestinationPlace,
  //               deliveryplace: data.DeliveryPlace,
  //               itemnumber: data.ItemNumber,
  //               cartonqty: 0,
  //               pcspercarton: data.PcsPerCarton,
  //               cbmid: data.CbmId,
  //               recheckcartonqty: data.TakeRecheckInspectionQty,
  //               recheckstatus: 0,
  //               feedback: "",
  //               comments: "",
  //               ssogno: 0,
  //               userid: globalValue.userid,
  //               adloginid: globalValue.adloginid,
  //             })
  //           )
  //           .then((res) => {
  //             //toast.success(`Successfully Saved Details!!!`)
  //           });
  //       }
  //     });

  //     toast.success(`Successfully Update`);
  //     setTimeout(function () {
  //       backToList();
  //     }, 1000);
  //   } else {
  //     setTimeout(function () {
  //       toast.error(`Details data not found!!!`);
  //     }, 1000);
  //   }
  // };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Recheck Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={inspectionRecheckDate}
                        value={inspectionRecheckDate}
                        onChange={(e) => {
                          setInspectionRecheckDate(e.target.value);
                        }}
                        ref={register({ required: true })}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-4">
                <div className="row col-lg-10 bg-info p-3 ml-3">
                  <div className="col-lg-6 text-right">
                    <label className="control-label">
                      Total Inspection Carton:
                    </label>
                  </div>
                  <div className="col-lg-6">
                    <input
                      readOnly
                      type="number"
                      style={inputStyle}
                      name="totalBalance"
                      min="0"
                      step="0.01"
                      value={totalBalance}
                      ref={register({ required: true })}
                      onChange={(e) => {}}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title=""
            onSelectionChange={handleSelectChange}
            columns={columns}
            data={data}
            icons={tableIcons}
            style={{
              // whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              selection: true,
              showTitle: false,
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
                fontSize: "12px",
                overflow: "hidden",
                textAlign: "center",
                position: "sticky",
              },
              cellStyle: {
                backgroundColor: "white",
                color: "black",
                height: "15px",
                padding: "1px",
                textAlign: "center",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "10px",
                padding: "1px",
              },
              width: "600px",
              maxBodyHeight: "450px",
              minBodyHeight: "350px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid>

      <div>
        <div className="form-row justify-content-end">
          <div className="form-group col-md-4 justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  setIsSubmitDisabled(true);
                  postAllData();
                }}
                // disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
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
export default RecheckEdit;
