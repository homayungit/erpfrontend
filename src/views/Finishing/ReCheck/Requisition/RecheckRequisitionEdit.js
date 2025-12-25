import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";

function RecheckRequisitionEdit() {
  const history = useHistory();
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

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const { Id } = useParams();
  const token = localStorage.getItem("token");
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "DECATHLON",
    value: 26,
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [data, setData] = useState([]);
  const [detaislData, setDetailData] = useState([]);
  const [selectedPo, setSelectedPo] = useState(null);
  const [poOption, setPoOption] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);
  const [currentDate, setCurrentDate] = useState(null);
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [TotalQty, setTotalQty] = useState(0);
  const [TotalPcsQty, setTotalPcsQty] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);


  useEffect(() => {
    GetMasterByID();
  }, []);

  const GetMasterByID = async () => {
    debugger;
    instance.post(`PackingList/get_recheck_data_by_id/${
      encodeURIComponent(Id)}`).then((res) => {
      var result = JSON.parse(res.data.res);

      if (result !== null) {
        setSelectedBuyer({
          label: result[0].BuyerName,
          value: result[0].BuyerId,
        });
        setRequisitionDate(result[0].RecheckReqDate);
        setData(result[0].details);

        // *************summation
        setTotalQty(parseInt(result[0].detailSumData[0].AvailableCartonQty));
        setTotalPcsQty(parseInt(result[0].detailSumData[0].AvailablePcsQty));
        // setTotalCbm(
        //   parseFloat(result[0].detailSumData[0].AvailableCbm).toFixed(3)
        // );
      }
    });
  };

  var columns = [
    // {
    //   title: "STATUS",
    //   field: "StockType",
    //   // field: "PackingStatus",
    //   render: (rowData) => (
    //     <div
    //       style={{
    //         color: rowData.StockType == "Normal" ? "#DA1884" : "Blue",
    //       }}
    //     >
    //       {rowData.StockType}
    //     </div>
    //   ),
    // },
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "Floor",
      field: "FloorName",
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
      field: "PoNo",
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
      title: "Available cnt",
      field: "AvailableCartonQty",
    },
    {
      title: "Take cnt",
      field: "TakeCartonQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.TakeCartonQty || ""}
            onChange={(e) => {
              debugger;
              if (
                parseInt(e.target.value) > parseInt(props.AvailableCartonQty)
              ) {
                props.TakeCartonQty = "";
                e.target.value = "";
                toast.error(
                  `Take Carton quantity cannot be more than total quantity`
                );
              } else {
                props.TakeCartonQty = parseInt(e.target.value);
              }

              setData((data) => [...data]);

              //*************summation
              var vAvailablePcsQty = 0;
              var vTakeCartonQty = 0;
              var vTakeCbm = 0;

              data.map((e) => {
                vAvailablePcsQty =
                  parseInt(vAvailablePcsQty) +
                  parseInt(e.PcsPerQty) * parseInt(e.TakeCartonQty);
                vTakeCartonQty =
                  parseInt(vTakeCartonQty) + parseInt(e.TakeCartonQty);
                // vTakeCbm = parseFloat(vTakeCbm) + parseFloat(e.TakeCbm);
              });

              setTotalQty(parseInt(vTakeCartonQty));
              setTotalPcsQty(parseInt(vAvailablePcsQty));
              // setTotalCbm(parseFloat(vTakeCbm).toFixed(3));
            }}
          />
        );
      },
    },
    {
      title: "Pcb",
      field: "PcsPerQty",
    },
    {
      title: "tot pcs",
      field: "AvailablePcsQty",
    },

    {
      title: "Cbm",
      field: "PerCbm",
    },
    {
      title: "msu",
      field: "CbmName",
    },
    {
      title: "Packing Status",
      field: "PackingStatus",
    },
    // {
    //   title: "PACK MST-ID",
    //   field: "ShipOutPackingMasterId",
    // },
    // {
    //   title: "PACK DTL-ID",
    //   field: "ShipOutPackingDetailsId",
    // },
  ];

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    setDetailData([]);

    //*************summation
    var vAvailablePcsQty = 0;
    var vTakeCartonQty = 0;
    var vTakeCbm = 0;

    row.map((e) => {
      vAvailablePcsQty =
        parseInt(vAvailablePcsQty) +
        parseInt(e.PcsPerQty) * parseInt(e.TakeCartonQty);
      vTakeCartonQty = parseInt(vTakeCartonQty) + parseInt(e.TakeCartonQty);
      // vTakeCbm = parseFloat(vTakeCbm) + parseFloat(e.TakeCbm);
    });

    setTotalQty(parseInt(vTakeCartonQty));
    setTotalPcsQty(parseInt(vAvailablePcsQty));
    // setTotalCbm(parseFloat(vTakeCbm).toFixed(3));

    setDetailData([...row]);
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    if (detaislData.length > 0) {
      detaislData.forEach((elem) => {
        if (elem.tableData.checked == true) {
          DetailArray.push({
            id: elem.id,
            recheckmasterid: elem.RecheckMasterId,
            companyid: elem.CompanyId ? elem.CompanyId : 0,
            floorname: elem.FloorName ? elem.FloorName : "",
            buyerid: elem.BuyerId,
            seasonid: elem.SeasonId,
            styleid: elem.Styleid,
            pono: elem.PoNo,
            color: elem.Color,
            size: elem.Size,
            pcbid: elem.PcbId,
            cbmid: elem.CbmId,
            cartonqty: elem.TakeCartonQty,
            packingstatus: elem.PackingStatus,
            stocktype: elem.StockType,
            packingmasterid: elem.ShipOutPackingMasterId,
            packingdetailsid: elem.ShipOutPackingDetailsId,
            active: 1,
            ssogno: 0,
            comments: "",
          });
        }
      });
    }

    const masterData = {};
    masterData.id = Id;
    masterData.recheckreqdate = requisitionDate;
    masterData.buyerid = selectedBuyer.value;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.comments = "";
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post("PackingList/AddUpdateRecheckMaster", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Updated`);

            setTimeout(function () {
              resetForm();
              backToList();
            }, 2000);
          } else {
            setIsSubmitDisabled(false);
            toast.error(`Data not updated`);
          }
        });
    } else {
      setIsSubmitDisabled(false);
      toast.error(`Details data not found`);
    }
  };

  const resetForm = (e) => {
    window.location.reload(false);
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Requisition Date:</label>
                </div>
                <div className="col-lg-7">
                  <input
                    type="date"
                    style={inputStyle}
                    name="requisitionDate"
                    id="requisitionDate"
                    defaultValue={requisitionDate}
                    onChange={(e) => {
                      setRequisitionDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-lg-7">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          onChange(e.label);

                          setData([]);
                          setDetailData([]);
                          setSelectedColor({ label: "", value: "" });
                          setColorOption([]);
                          setPoOption([]);
                          setSelectedPo(null);
                          setSelectedPoList(null);

                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
              <div className="pull-right" style={{ marginRight: "1em" }}>
                <button
                  style={{ borderRadius: "5px" }}
                  className="btn btn-danger"
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button
                  style={{ borderRadius: "5px" }}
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
      </div>

      {data.length > 0 && (
        <>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="PACKING DETAILS"
                onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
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
                    // textAlign: "center",
                    textAlign: "left",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "5px",
                    // textAlign: "center",
                    textAlign: "left",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    // textAlign: "center",
                    textAlign: "left",
                  },
                  width: "900px",
                  maxBodyHeight: "500px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: true,
                }}
              />
            </Grid>
          </Grid>

          <div
            className="form-row bg-info pt-3 mb-0"
            style={{ borderRadius: "5px", marginTop: "7px" }}
          >
            <div className="form-group col-md-4"></div>
            <div className="form-group col-md-6">
              <div className="row" style={{ color: "black" }}>
                <div className="col-lg-6 text-right">
                  <label className="control-label">Total Carton:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalQty}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total PCS Qty:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalPcsQty}
                    ref={register({ required: true })}
                  />
                </div>
                {/* <div className="col-lg-2 text-right">
                  <label className="control-label">Total CBM:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={TotalCbm}
                    ref={register({ required: true })}
                  />
                </div> */}
              </div>
            </div>
            {/* <div className="form-group col-md-1"></div> */}
            <div className="form-group col-md-2">
              <div className="form-row justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-warning"
                    style={{
                      fontSize: "11px",
                      borderRadius: "5px",
                      marginTop: "-4px",
                      marginBottom: "-5px",
                    }}
                    onClick={(e) => {
                      postAllData();
                      setIsSubmitDisabled(true);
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
          </div>
        </>
      )}
    </>
  );
}
export default RecheckRequisitionEdit;
