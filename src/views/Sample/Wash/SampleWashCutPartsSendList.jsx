import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";

function SampleWashCutPartsSendList() {
  const [data, setData] = useState([]);
  const globalValue = useContext(GlobalValue);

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
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [packingDates, setPackingDates] = useState(null);

  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [isDisplay, setIsDisplay] = useState(false);
  const [washOption, setWashOption] = useState([
    {
      label: "Send To Wash-1",
      value: "SendToWash-1",
    },
    {
      label: "Send To Rewash-2",
      value: "SendToRewash-2",
    },
    {
      label: "Send To Rewash-3",
      value: "SendToRewash-3",
    },
    {
      label: "Send To Rewash-4",
      value: "SendToRewash-4",
    },
    {
      label: "Send To Rewash-5",
      value: "SendToRewash-5",
    },
  ]);
  const [selectedWash, setSelectedWash] = useState({
    label: "",
    value: "",
  });

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    getGridList("0", "0", "0", "0", "0", "0");
    loadBuyerOptions();
    loadCompany();
    GetUserDeletepermission();
  }, [page]);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const GetUserDeletepermission = async () => {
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

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
  };

  const handleChangeSeason = (season) => {
    var buyer = selectedBuyer.value;

    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadColor = (styleId) => {
    setColorOption([]);
    setSelectedColor({ value: 0, label: "All Color" });

    var CompanyId = selectedCompany.value;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;

    instance
      .post(
        `SampleWash/get_send_wash_color/${encodeURIComponent(
          CompanyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        var color = res.data.res;
        color.unshift({ value: 0, label: "All Color" });
        setColorOption(color);
      });
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedWash({ label: "", value: "" });
    setSelectedCompany({ label: "", value: "" });
    getGridList("0", "0", "0", "0", "0", "0");
  };

  const getGridList = async (
    companyId,
    buyerId,
    seasonId,
    styleId,
    colorId,
    washType
  ) => {
    setData([]);
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    const dates = packingDates ? packingDates : "0";

    var param1 = companyId || "0";
    var param2 = buyerId || "0";
    var param3 = seasonId || "0";
    var param4 = styleId || "0";
    var param5 = colorId || "0";
    var param6 = washType || "0";
    var param7 = "0";
    var param8 = "0";
    var param9 = "0";
    var param10 = "0";

    await instance
      .post(
        "SampleWash/Smp_Wash_CutParts_Send_Grid/?param1=" +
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
          param6 +
          "&param7=" +
          param7 +
          "&param8=" +
          param8 +
          "&param9=" +
          param9 +
          "&param10=" +
          param10,
        data
      )
      .then((res) => {
        setData(res.data.res);

        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  var columns = [
    {
      name: "date",
      selector: "senddate",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      width: "100px",
    },
    {
      name: "wash type",
      selector: "washtype",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      // width: "110px",
    },
    {
      name: "gate pass com",
      selector: "gatepasscompany",
      left: true,
      sortable: true,
      wrap: true,
      // width: "60px",
      grow: 1,
    },
    {
      name: "gate pass no",
      selector: "gatepassno",
      left: true,
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "challan no",
      selector: "challanno",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      // width: "100px",
    },
    {
      name: "com",
      selector: "companyname",
      sortable: true,
      wrap: true,
      // grow: 1,
      //width: "100px",
    },
    {
      name: "buyer",
      selector: "buyername",
      sortable: true,
      wrap: true,
      // grow: 1,
      // width: "100px",
    },
    {
      name: "season",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      // grow: 1,
      // width: "150px",
    },
    {
      name: "style",
      selector: "stylename",
      sortable: true,
      wrap: true,
      // grow: 1,
      //width: "100px",
    },
    {
      name: "qty",
      selector: "sendqty",
      sortable: true,
      wrap: true,
      // grow: 1,
      //width: "100px",
    },
    {
      name: "ACTION",
      center: true,
      wrap: true,
      selector: (row) => (
        //render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-secondary btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "4px",
              }}
              onClick={() => generateSendGatePass(row.id)}
              type="button"
            >
              gate pass
            </button>
            <button
              className="btn btn-outline-primary btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "4px",
              }}
              onClick={() => generateSendChallan(row.id)}
              type="button"
            >
              challan
            </button>
            <button
              className="btn btn-outline-success btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
              onClick={() => handleEdit(row.id)}
              type="button"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true ? (
              <button
                className="btn btn-outline-danger btn-sm"
                style={{
                  height: "26px",
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "blue",
                  borderRadius: "2px",
                }}
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                disabled="true"
                style={{
                  height: "26px",
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "blue",
                  borderRadius: "2px",
                }}
                className="btn btn-outline-danger btn-sm"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 4,
    },
  ];

  const handleDelete = (row) => {
    var finaldata = {};

    var finaldata = {
      id: row.id,
      ...globalValue,
    };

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
                instance
                  .post(
                    "SampleWash/DeleteSampleCutPasrtsWashSend",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) > 0) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          selectedCompany.value || "0",
                          selectedBuyer.value || "0",
                          selectedSeason.value || "0",
                          selectedStyle.value || "0",
                          selectedColor.value || "0",
                          selectedWash.value || "0"
                        );
                      }, 200);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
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

  const AddNew = () => {
    history.push("/sample-wash-cutparts-send-create");
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/sample-wash-cutparts-send-edit/" + id,
    });
  };

  const generateSendGatePass = (SampleWashId) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Sample/WashCutPartsSendGatePass/WashCutPartsSendGatePass.aspx?";
    src = src + "tkcnfrce=" + Token + "&SampleWashId=" + SampleWashId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const generateSendChallan = (SampleWashId) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Sample/WashCutPartsSendChallan/WashCutPartsSendChallan.aspx?";
    src = src + "tkcnfrce=" + Token + "&SampleWashId=" + SampleWashId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <>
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
                    <label className="control-label">Company:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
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
                      name="buyerid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Season:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>{" "}
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              loadColor(e.value);
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Color :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={colorOption}
                            onChange={(e) => {
                              setSelectedColor({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedColor.value,
                              label: selectedColor.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Wash Type:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={washOption}
                          onChange={(e) => {
                            setSelectedWash({
                              value: e.value,
                              label: e.label,
                            });
                          }}
                          value={{
                            value: selectedWash.value,
                            label: selectedWash.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="pull-right">
                  <button
                    className="btn btn-primary"
                    style={{
                      height: "30px",
                      paddingTop: "5px",
                      borderRadius: "4px",
                    }}
                    onClick={() => {
                      getGridList(
                        selectedCompany.value || "0",
                        selectedBuyer.value || "0",
                        selectedSeason.value || "0",
                        selectedStyle.value || "0",
                        selectedColor.value || "0",
                        selectedWash.value || "0"
                      );
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    type="button"
                    onClick={backToList}
                    className="btn btn-info pull-right"
                    style={{
                      height: "30px",
                      paddingTop: "5px",
                      borderRadius: "4px",
                    }}
                  >
                    {" "}
                    <i className="fa fa-arrow-left"> </i> Back To List{" "}
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{
                      height: "30px",
                      paddingTop: "5px",
                      borderRadius: "4px",
                    }}
                  >
                    {" "}
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="col-md-3">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            style={{ borderRadius: "4px" }}
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
        <ToastLoad />
        {data.items ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Solid Packing List"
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
                  />
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        ) : (
          <LoaderBar />
        )}
      </div>
    </>
  );
}
export default SampleWashCutPartsSendList;
