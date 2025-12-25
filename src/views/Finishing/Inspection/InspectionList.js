import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import DataTable from "react-data-table-component";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";

function InspectionList() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "40px",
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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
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
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [inspectionOfferDate, setInspectionOfferDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);
  const [isDisplay, setIsDisplay] = useState(false);
  const [OfferType, setOfferType] = useState([
    { value: "ALL", label: "ALL" },
    { value: "Prefinal", label: "Prefinal" },
    { value: "Final", label: "Final" },
  ]);
  const [selectedOfferType, setSelectedOfferType] = useState({
    label: "ALL",
    value: "ALL",
  });
  const [findTrue, setFindTrue] = useState(1);

  useEffect(() => {
    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);
    loadUserOptions();
    GetUserDeletepermission();
  }, []);

  useEffect(() => {
    if (parseInt(findTrue) == 1) {
      getGridList();
    }
  }, [page]);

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

  const getGridList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedBuyer.value || "0";
    var param2 = selectedSeason.value || "0";
    var param3 = selectedStyle.value || "0";
    var param4 = selectedPo.label || "0";
    var param5 = inspectionOfferDate || "0";
    var param6 = selectedOfferType.label;

    await instance
      .post(
        `Inspection/Fin_Inspection_Offer_Received_Grid/?param1=` +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const getGridListFind = async (status) => {
    debugger;
    var param1, param2, param3, param4, param5, param6;

    var data = {
      skip: 1,
      take: 15,
    };

    if (status == "Find") {
      param1 = selectedBuyer.value || "0";
      param2 = selectedSeason.value || "0";
      param3 = selectedStyle.value || "0";
      param4 = selectedPo.label || "0";
      param5 = inspectionOfferDate || "0";
      param6 = selectedOfferType.label;
    } else {
      param1 = "0";
      param2 = "0";
      param3 = "0";
      param4 = "0";
      param5 = "0";
      param6 = "ALL";
    }

    await instance
      .post(
        `Inspection/Fin_Inspection_Offer_Received_Grid/?param1=` +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setPage(1);
        setData(res.data.res);
        setFindTrue(1);
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => setUserList(res.data.res));
  };

  const loadBuyer = () => {
    return instance
      .post(`Inspection/get_inspection_list_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(
        `Inspection/get_inspection_list_season_by_buyer/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Inspection/get_inspection_list_style_by_season/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, poNo) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = poNo ? poNo : 0;

    instance
      .post(
        `Inspection/get_inspection_list_po_by_buyer_season_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handleEdit = (id) => {
    // history.push({
    //   pathname: "/inspection/inspection-create/" + id,
    // });

    var url = window.location.href.split("#")[0];

    window.open(
      url + "#/inspection/inspection-create/" + id,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleViews = (InspectionMstId, InspectionDtlId) => {
    debugger;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Finishing/InspectionDefectImage/InspectionDefectImage.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&InspectionMstId=" +
      InspectionMstId +
      "&InspectionDtlId=" +
      InspectionDtlId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleViewsPackingRpt = (BuyerId, PoNo) => {
    debugger;
    if (BuyerId && PoNo) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Finishing/BuyerWisePackingList/BuyerWisePackingList.aspx?";
      src = src + "tkcnfrce=" + Token + "&BuyerId=" + BuyerId + "&PoNo=" + PoNo;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  const sendPkListNotificationToKafka = (packingId, buyerId, PoNo) => {
    debugger;
    instance
      .post(
        `Challan/get_export_pk_list_notification/${encodeURIComponent(
          packingId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(PoNo)}`
      )
      .then((rlt) => {
        // toast.success(`Sended to kafka`);
        // console.log("Test");
      });
  };

  const sendDataToKafka = (data) => {
    debugger
    if (data.inspectionofferstatus == "Final" && data.status == "Pass") {
      instance
        .post(
          `Challan/get_shipmentdetails_kafka_by_challanid/${encodeURIComponent(
            data.id
          )}`
        )
        .then((res) => {
          toast.success("Data Successfully sent to Kafka");
        });
    } else {
      toast.error("This Inspection not passed");
    }
  };

  var columns = [
    {
      name: "pack list no",
      selector: "packinglistmstid",
    },
    {
      name: "offer DATE",
      selector: "inspectionOfferDate",
      left: true,
      sortable: true,
      wrap: true,
    },
    {
      name: "gp qc",
      selector: "userName",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 3,
      // width: "100px",
    },
    {
      name: "offer status",
      selector: "inspectionofferstatus",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 3,
      // width: "100px",
    },
    {
      name: "COMPANY",
      selector: "shortName",
      left: true,
      sortable: true,
    },
    {
      name: "BUYER",
      selector: "buyerName",
      left: true,
      sortable: true,
      wrap: true,
    },
    {
      name: "SEASON",
      selector: "seasonName",
      left: true,
      sortable: true,
      wrap: true,
    },
    {
      name: "STYLE",
      selector: "styleName",
      left: true,
      sortable: true,
      wrap: true,
    },
    {
      name: "PO",
      selector: "poNo",
      left: true,
      sortable: true,
      wrap: true,
    },
    {
      name: "cnt",
      selector: "inspectionTotalCartonQty",
    },
    {
      name: "pcs",
      selector: "inspectionPcsQty",
    },
    {
      name: "STATUS",
      selector: "status",
      selector: (rowData) => (
        <div
          style={{
            color:
              rowData.status == "Pass"
                ? "Blue"
                : rowData.status == "Pending"
                ? "Green"
                : rowData.status == "Fail"
                ? "Red"
                : "",
          }}
        >
          {rowData.status}
        </div>
      ),
    },
    {
      name: "ACTION",
      screenLeft: true,
      wrap: true,
      grow: 5,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-primary btn-sm"
              onClick={() => handleViews(row.id, row.inspectiondtlid)}
              type="button"
            >
              <span style={{ fontSize: "10px" }}> Defect rpt</span>
            </button>
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-secondary btn-sm"
              onClick={() => handleEdit(row.id)}
              type="button"
              // disabled={row.status == "Fail" ? true : false}
            >
              <span style={{ fontSize: "10px" }}> Inspection</span>
            </button>
            {isdeletePermit === true && (
              <button
                style={{ borderRadius: "4px" }}
                className="btn btn-outline-info btn-sm"
                onClick={() => {
                  debugger;
                  sendDataToKafka(row);
                  //send to packing report notification & pdf file save into kafka server
                  if (
                    row.status == "Pass" &&
                    row.inspectionofferstatus == "Final"
                  ) {
                    setTimeout(function () {
                      sendPkListNotificationToKafka(
                        row.packinglistmstid,
                        row.buyerid,
                        row.poNo
                      );
                    }, 200);

                    // setTimeout(function () {
                    //   handleViewsPackingRpt(
                    //     row.buyerid,
                    //     row.packinglistmstid.toString() + "-" + row.poNo
                    //   );
                    // }, 200);
                  }
                }}
                type="button"
              >
                <span style={{ fontSize: "10px" }}> Send To Kafka</span>
              </button>
            )}
          </li>
        </ul>
      ),
    },
  ];

  const resetForm = (e) => {
    setFindTrue(2);
    setData([]);
    setDetailData([]);
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setInspectionOfferDate("");
    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);

    getGridListFind("Reset");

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
                    <label className="col-md-4 control-label">
                      Offer Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={inspectionOfferDate}
                        value={inspectionOfferDate}
                        onChange={(e) => {
                          setInspectionOfferDate(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyle(selectedBuyer.value, e.value, 0);
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Offer Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={OfferType}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedOfferType({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedOfferType.label,
                            value: selectedOfferType.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      setData([]);
                      setFindTrue(2);
                      getGridListFind("Find");
                    }}
                  >
                    <i className="fa fa-search"> </i>Find
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{ borderRadius: "4px" }}
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastLoad />
      {data.items && (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <DataTable
              style={{ overflow: "auto", padding: "5px" }}
              //title="Marker Ratio Requisition List"
              columns={columns}
              data={data.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
              fixedHeader
              fixedHeaderScrollHeight="500px"
              // maxHeight={900}
              maxHeight={500}
            />
            <br />
          </Grid>
        </Grid>
      )}
    </>
  );
}
export default InspectionList;
