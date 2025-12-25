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
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";

function SendFinishedgoodsEdit() {
  const history = useHistory();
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

  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [challanNo, setChalanNo] = useState(null);

  const [data, setData] = useState([]);
  const [selectedPOList, setSelectedPOList] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [masterId, setMasterId] = useState();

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
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [packingDate, setPackingDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);

  const [sendFromOption, setSendFromOption] = useState();
  const [selectedSentFrom, setSelectedSentForm] = useState({
    label: "",
    value: "",
  });


  useEffect(() => {
    // const reloadCount = localStorage.getItem("SendFinishedgoodsEdit");
    // if (reloadCount < 1) {
    //   localStorage.setItem("SendFinishedgoodsEdit", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("SendFinishedgoodsEdit");
    // }
    GetMasterByID();
  }, []);

  const GetMasterByID = async () => {
    //debugger
    instance
      .post(`SendFinishGoods/get_cartonlist_sending_by_id/${Id}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        console.log(result);

        if (result !== null) {
          setMasterId(result[0].id);
          setPackingDate(result[0].SendingDate);
          setChalanNo(result[0].SendChallanNo);
          selectedSentFrom.value = result[0].SentFromId;
          selectedSentFrom.label = result[0].SentFrom;

          var vArray = result[0].details;

          setIsSubmitDisabled(false);
          setTotalDisplay(true);

          var total = 0;
          vArray.forEach((e) => {
            total = parseInt(total) + parseInt(e.Balance);
          });
          setTotalBalance(parseInt(total));

          var list = [];
          var list2 = [];

          setData(vArray);
          setSelectedPOList(vArray);
        }
      });
  };

  const handleSelectChange = (row) => {
    //debugger
    var total = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.Balance ? e.Balance : 0);
    });

    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "COMPANY",
      field: "Company",
    },
    {
      title: "FLOOR",
      field: "SentFloor",
    },
    {
      title: "BUYER",
      field: "Buyer",
    },
    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },

    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "ColorId",
    },
    {
      title: "SIZE",
      field: "SizeId",
    },
    {
      title: "PCS QTY",
      field: "PcsQty",
    },
    {
      title: "PCB",
      field: "PcsPerCarton",
    },
    {
      title: "SEND CARTON",
      field: "Balance",
      render: (props, olddata) => {
        return (
          <div>
            {parseInt(props.ReceivedStatus) == 0 ? (
              props.Balance
            ) : (
              <input
                // readOnly={parseInt(props.ReceivedCartonQty) > 0 ? true : false}
                type="number"
                style={inputStyleTabColumn}
                defaultValue={props.Balance}
                onChange={(e) => {
                  if (parseInt(props.ReceivedCartonQty) == 0) {
                    //calculation send carton
                    var checkBalance =
                      parseInt(props.CartonQty) - parseInt(props.PreviousTotal);

                    if (
                      e.target.value == "" ||
                      e.target.value == "undefined" ||
                      e.target.value == undefined
                    ) {
                      var value = 0;
                    } else {
                      value = e.target.value;
                    }
                    //debugger
                    if (parseInt(value) > parseInt(checkBalance)) {
                      props.Balance = parseInt(checkBalance);
                      e.target.value = parseInt(checkBalance);
                      setData((data) => [...data]);

                      //Calculation totl send carton
                      var total = 0;
                      data.forEach((e) => {
                        if (e.tableData.checked) {
                          total =
                            parseInt(total) +
                            parseInt(e.Balance ? e.Balance : 0);
                        }
                      });
                      setTotalBalance(parseInt(total));

                      toast.error(
                        "Send Carton value cannot be more than total quantity"
                      );
                    } else {
                      props.Balance = parseInt(value);
                      setData((data) => [...data]);

                      //Calculation totl send carton
                      var total = 0;
                      data.forEach((e) => {
                        if (e.tableData.checked) {
                          total =
                            parseInt(total) +
                            parseInt(e.Balance ? e.Balance : 0);
                        }
                      });
                      setTotalBalance(parseInt(total));
                    }
                  } else {
                    //calculate received carton

                    if (
                      e.target.value == "" ||
                      e.target.value == "undefined" ||
                      e.target.value == undefined
                    ) {
                      var value = 0;
                    } else {
                      value = e.target.value;
                    }
                    //debugger
                    if (parseInt(value) != parseInt(props.ReceivedCartonQty)) {
                      props.Balance = parseInt(props.BalanceQty);
                      e.target.value = parseInt(props.BalanceQty);
                      setData((data) => [...data]);

                      //Calculation totl send carton
                      var total = 0;
                      data.forEach((e) => {
                        if (e.tableData.checked) {
                          total =
                            parseInt(total) +
                            parseInt(e.Balance ? e.Balance : 0);
                        }
                      });
                      setTotalBalance(parseInt(total));

                      toast.error(
                        "Input and received quantity are not equal"
                        // "Send Carton value cannot be more than total received quantity"
                      );
                    } else {
                      props.Balance = parseInt(value);
                      setData((data) => [...data]);

                      //Calculation totl send carton
                      var total = 0;
                      data.forEach((e) => {
                        if (e.tableData.checked) {
                          total =
                            parseInt(total) +
                            parseInt(e.Balance ? e.Balance : 0);
                        }
                      });
                      setTotalBalance(parseInt(total));
                    }
                  }
                }}
              />
            )}
          </div>
        );
      },
    },
    {
      title: "BALANCE",
      field: "BalanceQty",
    },
    {
      title: "RECEIVED CTN QTY",
      field: "ReceivedCartonQty",
    },
    {
      title: "CBM",
      field: "cbm",
    },
    {
      title: "PER CARTON WEIGHT",
      field: "PerCartonWeight",
    },
    {
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "MEASUREMENT UNIT",
      field: "cbmName",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const postAllData = () => {
    debugger;
    setIsSubmitDisabled(true);
    var DetailArray = [];
    var totalSendCartonQty = 0;
    data.forEach((data) => {
      if (
        data.tableData.checked &&
        parseInt(data.Balance ? data.Balance : 0) >= 0
      ) {
        totalSendCartonQty =
          parseInt(totalSendCartonQty) + parseInt(data.Balance);

        let vValue = data.PerCartonWeight.toString();
        DetailArray.push({
          id: data.sendingId,
          sendingcartonmasterid: masterId,
          companyid: data.CompanyId,
          floorname: data.SentFloor,
          packingdate: packingDate,
          packingmasterid: data.PackingMasterId,
          packingdetailsid: data.PackingDetailsId,
          assortmasterid: data.AssortMasterId,
          assortcartonid: data.AssorCartonId,
          buyer: data.Buyer,
          season: data.Season,
          style: data.Style,
          po: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          cbm: data.cbm ? data.cbm : 0,
          sendcartonqty: data.Balance ? data.Balance : 0,
          pcbid: data.PcbId,
          pcsPerCarton: data.PcsPerCarton,
          itemstatus: data.Status,
          cbmId: data.cbmId,
          active: 1,
          comments: "",
          shipdate: data.ShipDate ? data.ShipDate : null,
          pcd: data.PCD ? data.PCD : null,
          buydate: data.BuyDate ? data.BuyDate : null,
          protono: data.ProtoNo,
          setcode: data.SetCode,
          destinationplace: data.DestinationPlace,
          deliveryplace: "",
          itemnumber: data.ItemNumber,
          percartonweight: data.PerCartonWeight
            ? data.PerCartonWeight.toString()
            : "",
          seasonid: data.SeasonId.toString(),
          styleid: data.StyleId.toString(),
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var masterData = {};

    masterData.id = masterId;
    masterData.sendChallanNo = challanNo;
    masterData.sendingdate = packingDate;
    masterData.totalcartonqty = totalSendCartonQty;
    masterData.sentfrom = selectedSentFrom.value;
    masterData.status = 0;
    masterData.comments = "";
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    debugger;
    if (packingDate) {
      if (data.length > 0 && detailData.length > 0) {
        instance
          .post(
            "SendFinishGoods/AddUpdateSendFinishGoodsMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            debugger;
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Updated`);
              // setIsSubmitDisabled(true);
              setTimeout(function () {
                resetForm();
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
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  // const postAllData = () => {
  //   debugger;
  //   var totalSendCartonQty = 0;
  //   var masterData = {};

  //   if (packingDate) {
  //     // if (data.length > 0 && detailData.length>0) {
  //     if (data.length > 0) {
  //       //Master data save
  //       data.forEach((data) => {
  //         if (data.tableData.checked) {
  //           totalSendCartonQty =
  //             parseInt(totalSendCartonQty) + parseInt(data.Balance);
  //         }
  //       });

  //       masterData.id = masterId;
  //       masterData.sendingdate = packingDate;
  //       masterData.totalcartonqty = totalSendCartonQty;
  //       masterData.sentfrom = selectedSentFrom.value;
  //       masterData.status = 0;
  //       masterData.comments = "";

  //       const master = { ...masterData, ...globalValue };

  //       instance
  //         .post(
  //           "SendFinishGoods/AddUpdateSendFinishGoodsMaster",
  //           JSON.stringify(master)
  //         )
  //         .then((res) => {
  //           var masterid = res.data.res;
  //           if (parseInt(masterid) > 0) {
  //             data.forEach((data) => {
  //               // if(data.tableData.checked)
  //               if (data.tableData.checked) {
  //                 //console.log(data);
  //                 instance
  //                   .post(
  //                     "SendFinishGoods/CreateUpdateSendingFinishGoods",
  //                     JSON.stringify({
  //                       id: data.sendingId,
  //                       sendingcartonmasterid: masterid,
  //                       companyid: data.CompanyId,
  //                       floorname: data.SentFloor,
  //                       packingdate: packingDate,
  //                       packingmasterid: data.PackingMasterId,
  //                       packingdetailsid: data.PackingDetailsId,
  //                       assortmasterid: data.AssortMasterId,
  //                       assortcartonid: data.AssorCartonId,
  //                       buyer: data.Buyer,
  //                       season: data.Season,
  //                       style: data.Style,
  //                       po: data.PoNo,
  //                       color: data.ColorId,
  //                       size: data.SizeId,
  //                       cbm: data.cbm ? data.cbm : 0,
  //                       sendcartonqty: data.Balance,
  //                       pcbid: data.PcbId,
  //                       pcsPerCarton: data.PcsPerCarton,
  //                       itemstatus: data.Status,
  //                       cbmId: data.cbmId,
  //                       active: 1,
  //                       comments: "",
  //                       shipdate: data.ShipDate ? data.ShipDate : null,
  //                       pcd: data.PCD ? data.PCD : null,
  //                       buydate: data.BuyDate ? data.BuyDate : null,
  //                       protono: data.ProtoNo,
  //                       setcode: data.SetCode,
  //                       destinationplace: data.DestinationPlace,
  //                       deliveryplace: "",
  //                       itemnumber: data.ItemNumber,
  //                       percartonweight: data.PerCartonWeight
  //                         ? data.PerCartonWeight.toString()
  //                         : "",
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
  //               resetForm();
  //               backToList();
  //             }, 1200);
  //           } else {
  //             setTimeout(function () {
  //               toast.error(`Data not saved!!!`);
  //             }, 800);
  //           }
  //         });
  //     } else {
  //       setTimeout(function () {
  //         toast.error(`Details data not found!!!`);
  //       }, 800);
  //     }
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
  //   }
  // };

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    //setColorOption([]);
    //setSelectedColor({ label: "", value: "" });
    setPackingDate("");
    setSendFromOption([]);
    setSelectedSentForm({ label: "", value: "" });

    //loadBuyer();
    //loadStyle(0);
    //loadPo(0);

    //getDate();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setTotalDisplay(false);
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
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Sent Date:</label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={packingDate}
                        value={packingDate}
                        onChange={(e) => {
                          setPackingDate(e.target.value);
                        }}
                        ref={register({ required: true })}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Challan No:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      readOnly
                      defaultValue={challanNo}
                      value={challanNo}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3"></div>

              {/* New Row Added  */}
              {totalDisplay && (
                <div className="form-group col-md-3">
                  <div className="row  bg-info p-2 mr-3 ">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Total Send Carton:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalBalance}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              )}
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
              maxBodyHeight: "580px",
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
              maxBodyHeight: "900px",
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
              {/* <button
                className="btn btn-primary"
                onClick={(e) => {
                  debugger;
                  setIsSubmitDisabled(true);
                  postAllData();
                }}
                disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Send
              </button> */}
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

export default SendFinishedgoodsEdit;
