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

function InspectionOfferEdit() {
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
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [searchDisplay, setSearchDisplay] = useState(true);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [masterId, setMasterId] = useState();

  const [isView, setisView] = useState(false);
  const [userList, setUserList] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [inspectionOfferDate, setInspectionOfferDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);

  const [sendFromOption, setSendFromOption] = useState();
  const [selectedSentFrom, setSelectedSentForm] = useState({
    label: "",
    value: "",
  });
  const [inspectionBy, setInspectionBy] = useState("");

  const [inspectionStatusOption, setInspectionStatusOption] = useState([
    { label: "Prefinal", value: "Prefinal" },
    { label: "Final", value: "Final" },
  ]);

  const [selectedInspectionStatus, setSelectedInspectionStatus] = useState({
    label: "",
    value: "",
  });


  useEffect(() => {
    GetMasterByID();
    //loadSentFrom();
  }, []);

  const GetMasterByID = async () => {
    instance
      .post(`Inspection/get_inspection_master_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        debugger;
        if (result !== null) {
          setMasterId(result[0].id);
          setInspectionOfferDate(result[0].InspectionOfferDate);

          selectedUser.value = result[0].InspectionedBy;
          setInspectionBy(result[0].BuyerRepresentative);
          selectedUser.label = result[0].userName;

          setTotalBalance(result[0].InspectionTotalCartonQty);

          var vArray = result[0].details;

          var list = [];
          //var list2 = [];
          //var total=0;

          vArray.forEach((element) => {
            if (element.InspectionDetailId > 0) {
              element.tableData = { checked: true };

              list.push(element);
              //list2.push(element);
              //total=parseInt(total)+parseInt(element.Balance);
            } else {
              element.tableData = { checked: false };

              list.push(element);
            }
          });

          if (list.length > 0) {
            setData(list);
            setDetailData(list);
            setIsSubmitDisabled(false);
            setTotalDisplay(true);
            //setSelectedPOList(list2);
          }
        }
      });
  };

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    //debugger;
    return instance
      .post(`Common/GetDropDownUser/${
        encodeURIComponent(id)}`)
      .then((res) => setUserList(res.data.res));
  };

  const loadBuyer = () => {
    return instance
      .post(`Common/get_ppc_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(`Common/get_ppc_season/${
        encodeURIComponent(value)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (styleName) => {
    //debugger;
    var param1 = styleName ? styleName : 0;

    instance
      .post(`Common/get_send_finish_goods_style/${param1}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (po) => {
    var param1 = po ? po : 0;

    instance
      .post(`Common/get_send_finish_goods_po/${param1}`)
      .then((res) => setPoOption(res.data.res));
  };

  const loadSentFrom = () => {
    instance
      .post(`Inspection/get_send_by_for_send_carton`)
      .then((res) => setSendFromOption(res.data.res));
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
      field: "ShortName",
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
      title: "INSPECTION STATUS",
      field: "InspectionOfferStatus",
      width: "180px",
      render: (props, olddata) => {
        //debugger
        return (
          <Controller
            control={control}
            name="styleId"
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
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={inspectionStatusOption ? inspectionStatusOption : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedInspectionStatus({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.InspectionOfferStatus = val.label)
                  )
                }
                value={{
                  //  label: selectedWarehouseLine.label,
                  //  value: selectedWarehouseLine.value,
                  label: props.InspectionOfferStatus,
                  value: selectedInspectionStatus.value,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "TAKE CARTON",
      field: "InspectionCarton",
      width: "140px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.InspectionCarton || ""}
            onChange={(e) => {
              var checkBalance = parseInt(props.ReceivedCartonQty);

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
              if (parseInt(value) > parseInt(props.ReceivedCartonQty)) {
                props.InspectionCarton = parseInt(checkBalance);
                e.target.value = parseInt(checkBalance);
                setData((data) => [...data]);

                //Calculation totl send carton

                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total = parseInt(total) + parseInt(e.InspectionCarton);
                  }
                });
                setTotalBalance(parseInt(total));

                toast.error(
                  "Send Carton value cannot be more than total quantity"
                );
              } else {
                props.InspectionCarton = parseInt(e.target.value);
                setData((data) => [...data]);

                //Calculation totl send carton
                var total = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total = parseInt(total) + parseInt(e.InspectionCarton);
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
      field: "ReceivedCartonQty",
    },
    {
      title: "PREVIOUS INSPECTION",
      field: "PreviousInspCarton",
    },
    {
      title: "TOTAL CARTON",
      field: "TotalCarton",
    },
    // {
    //   title: "PCS PER CARTON",
    //   field: "PcsPerCarton",
    // },
    // {
    //   title: "SHIP DATE",
    //   field: "CbmId",
    // },
    // {
    //   title: "INSPECTION STATUS",
    //   field: "InspectionStatus",
    // },
    // {
    //   title: "SHIP DATE",
    //   field: "ShipDate",
    // },
    // {
    //   title: "PCD",
    //   field: "PCD",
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
        parseInt(total) + parseInt(e.InspectionCarton ? e.InspectionCarton : 0);
    });

    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  const postAllData = () => {
    debugger;
    var totalInspectinQty = 0;
    const masterData = {};

    if (inspectionOfferDate && selectedUser.value) {
      if (data.length > 0 && detailData.length > 0) {
        //Master data save
        data.forEach((data) => {
          if (data.tableData.checked) {
            totalInspectinQty =
              parseInt(totalInspectinQty) + parseInt(data.InspectionCarton);
          }
        });

        masterData.id = masterId;
        masterData.InspectionOfferDate = inspectionOfferDate;
        masterData.InspectionedBy = selectedUser.value;
        masterData.BuyerRepresentative = inspectionBy;
        masterData.InspectionTotalCartonQty = parseInt(totalInspectinQty);
        masterData.InspectionStatus = 0;
        masterData.active = 1;
        masterData.ssogno = 0;
        masterData.comments = "";
        const master = { ...masterData, ...globalValue };

        instance
          .post("Inspection/CreateUpdateMaster", JSON.stringify(master))

          .then((res) => {
            var vMasterId = res.data.res;

            if (parseInt(vMasterId) > 0) {
              data.forEach((data) => {
                if (data.tableData.checked || data.InspectionDetailId > 0) {
                  console.log(data);
                  instance
                    .post(
                      "Inspection/CreateUpdateInspectionDetails",
                      JSON.stringify({
                        id: data.InspectionDetailId,
                        inspectionmasterid: masterId,
                        warehousedetailsid: data.WarehouseStockDetailsId,
                        receivedcartonqty: data.TotalCarton,
                        receivedavailableqty: data.ReceivedCartonQty,
                        inspectioncartonqty: data.InspectionCarton,
                        inspectionstatus: 0,
                        companyid: data.CompanyId,
                        floorname: data.FloorName,
                        buyerid: data.BuyerId,
                        seasonid: data.SeasonId,
                        styleid: data.StyleId,
                        pono: data.PoNo,
                        inspectionofferstatus: data.InspectionOfferStatus,
                        feedback: "",
                        active: data.tableData.checked == true ? 1 : 0,
                        ssogno: 0,
                        comments: "",
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                      //toast.success(`Successfully Saved Details!!!`)
                    });
                }
              });

              toast.success(`Successfully Updated`);
              setTimeout(function () {
                //resetForm();
                backToList();
              }, 1000);
            } else {
              setTimeout(function () {
                toast.error(`Data not saved!!!`);
              }, 1000);
            }
          });
      } else {
        setTimeout(function () {
          toast.error(`Details data not found!!!`);
        }, 1000);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  // const postAllData = () => {
  //   debugger;
  //   var totalInspectinQty = 0;
  //   const masterData = {};

  //   if (inspectionOfferDate && selectedUser.value) {
  //     if (data.length > 0 && detailData.length > 0) {
  //       //Master data save
  //       data.forEach((data) => {
  //         if (data.tableData.checked) {
  //           totalInspectinQty =
  //             parseInt(totalInspectinQty) + parseInt(data.InspectionCarton);
  //         }
  //       });

  //       masterData.id = masterId;
  //       masterData.InspectionOfferDate = inspectionOfferDate;
  //       masterData.InspectionedBy = selectedUser.value;
  //       masterData.BuyerRepresentative = inspectionBy;
  //       masterData.InspectionTotalCartonQty = parseInt(totalInspectinQty);
  //       masterData.InspectionStatus = 0;
  //       masterData.active = 1;
  //       masterData.ssogno = 0;
  //       masterData.comments = "";
  //       const master = { ...masterData, ...globalValue };

  //       instance
  //         .post("Inspection/CreateUpdateMaster", JSON.stringify(master))

  //         .then((res) => {
  //           var vMasterId = res.data.res;

  //           if (parseInt(vMasterId) > 0) {
  //             data.forEach((data) => {
  //               if (data.tableData.checked || data.InspectionDetailId > 0) {
  //                 console.log(data);
  //                 instance
  //                   .post(
  //                     "Inspection/CreateUpdateInspectionDetails",
  //                     JSON.stringify({
  //                       id: data.InspectionDetailId,
  //                       inspectionmasterid: masterId,
  //                       warehousedetailsid: data.WarehouseStockDetailsId,
  //                       receivedcartonqty: data.TotalCarton,
  //                       receivedavailableqty: data.ReceivedCartonQty,
  //                       inspectioncartonqty: data.InspectionCarton,
  //                       pcspercarton: data.PcsPerCarton,
  //                       cbmid: data.CbmId,
  //                       inspectionstatus: 0,
  //                       feedback: "",
  //                       active: data.tableData.checked == true ? 1 : 0,
  //                       ssogno: 0,
  //                       comments: "",
  //                       companyid: data.CompanyId,
  //                       floorname: data.FloorName,
  //                       buyerid: data.BuyerId,
  //                       seasonid: data.SeasonId,
  //                       styleid: data.StyleId,
  //                       //operation: data.Operation,
  //                       pono: data.PoNo,
  //                       color: data.Color,
  //                       size: data.Size,
  //                       shipdate: data.ShipDate ? data.ShipDate : null,
  //                       pcd: data.PCD ? data.PCD : null,
  //                       buydate: data.BuyDate ? data.BuyDate : null,
  //                       protono: data.ProtoNo,
  //                       setcode: data.SetCode,
  //                       destinationplace: data.DestinationPlace,
  //                       deliveryplace: "",
  //                       itemnumber: data.ItemNumber,
  //                       userid: globalValue.userid,
  //                       adloginid: globalValue.adloginid,
  //                     })
  //                   )
  //                   .then((res) => {
  //                     //toast.success(`Successfully Saved Details!!!`)
  //                   });
  //               }
  //             });

  //             toast.success(`Successfully Updated`);
  //             setTimeout(function () {
  //               //resetForm();
  //               backToList();
  //             }, 1000);
  //           } else {
  //             setTimeout(function () {
  //               toast.error(`Data not saved!!!`);
  //             }, 1000);
  //           }
  //         });
  //     } else {
  //       setTimeout(function () {
  //         toast.error(`Details data not found!!!`);
  //       }, 1000);
  //     }
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Ins. Offer Date:
                    </label>
                  </div>
                  <div className="col-lg-6">
                    <input
                      type="datetime-local"
                      style={inputStyle}
                      name="date"
                      id="date"
                      // defaultValue={date}
                      value={inspectionOfferDate}
                      onChange={(e) => {
                        debugger;
                        setInspectionOfferDate(e.target.value);
                      }}
                      readOnly
                    />
                    <p
                      style={{
                        fontSize: "11px",
                        marginBottom: "0px",
                        color: "#1684e9",
                      }}
                    >
                      (MM/DD/YYYY HH:MI AM)
                    </p>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label pull-right">
                      Assign To:
                    </label>
                  </div>

                  <div className="col-lg-8 ">
                    <Controller
                      control={control}
                      name="id"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              width: 400,
                            }),
                          }}
                          //getOptionLabel={(e) => e.username}
                          //getOptionValue={(e) => e.id}
                          options={userList}
                          // onInputChange={(val) => {
                          //   if (typeof val === "string") {
                          //     //loadUserOptions(val);
                          //     //   setisView(false);
                          //   }
                          // }}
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
                          isDisabled
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label pull-right">
                      Inspection By:
                    </label>
                  </div>

                  <div className="col-lg-8 ">
                    <input
                      disabled
                      type="text"
                      style={inputStyle}
                      name="inspectionBy"
                      min="0"
                      step="0.01"
                      value={inspectionBy}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setInspectionBy(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="form-row"> */}
            <div className="form-row justify-content-md-end ">
              <div className="form-group col-md-3">
                <div className="row  bg-info p-2 mr-3 ">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Total Send Carton:</label>
                  </div>
                  <div className="col-lg-7">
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
              maxBodyHeight: "900px",
              minBodyHeight: "300px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid>
      {/* <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title=""
            onSelectionChange={handleSelectChange}
            columns={columns}
            data={data}
            icons={tableIcons}

            // options={{
            //   paging: false,
            //   headerStyle: {
            //     position: "sticky",
            //     top: "0",
            //     backgroundColor: "#066791",
            //     color: "#fff",
            //     fontSize: "10px",
            //   },
            //   maxBodyHeight: "500px",

            //   selection: true,

            // }}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              selection: true,
              showTitle: false,
              toolbar: true,
              search: true,
              paging: true,
              headerStyle: {
                position: "static",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                // <--- ADD THIS AND IT WILL WORK
                height: 10,
                fontSize: "14px",
                overflow: "hidden",
              },
              cellStyle: {
                backgroundColor: "#05AABE",
                color: "#fff",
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
              maxBodyHeight: "500px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid> */}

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
                disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
              </button>
              {/* <button className="btn btn-danger" onClick={resetForm}>
                <i className="fa fa-repeat "> </i> Reset
              </button> */}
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

export default InspectionOfferEdit;
