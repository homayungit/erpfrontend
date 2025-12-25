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

function PackingList() {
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
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : "0",
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0",
      selectedPo.label ? selectedPo.label : "0",
      selectedColor.label ? selectedColor.label : "0",
      packingDates ? packingDates : "0",
      selectedFloorId.label ? selectedFloorId.label : "0"
    );
    loadBuyer();
    handleChangeSeason(0, 0, 0);
    handleChangeStyle(0, 0, 0, 0);
    GetUserDeletepermission();
    loadFloorId();
  }, [page]);

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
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

  const loadBuyer = () => {
    return instance
      .post(`Packing/get_packing_search_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(`Packing/get_packing_search_season/${encodeURIComponent(value)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Packing/get_packing_search_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (buyerId, seasonId, styleId, po) => {
    //
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `Packing/get_packing_search_po/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handleChangePo = (buyerId, seasonId, styleId, value) => {
    //
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;

    instance
      .post(
        `Packing/get_packing_search_color/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const resetForm = (e) => {
    setPackingDates("");
    setBuyerOption([]);
    setSelectedFloorId({ value: "", label: "" });
    setFloorItemOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });

    getGridList("0", "0", "0", "0", "0", "0", "0");
    loadBuyer();
    handleChangeSeason(0, 0, 0);
    handleChangeStyle(0, 0, 0, 0);
    setData([]);
  };

  const getGridList = async (
    buyerId,
    seasonId,
    styleId,
    po,
    colorId,
    date,
    floorId
  ) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    const dates = packingDates ? packingDates : "0";
    var param1 =
      buyerId == undefined
        ? selectedBuyer.value == null || undefined
          ? "0"
          : selectedBuyer.value
        : buyerId;
    var param2 =
      seasonId == undefined
        ? selectedSeason.value == null || undefined
          ? "0"
          : selectedSeason.value
        : seasonId;
    var param3 =
      styleId == undefined
        ? selectedStyle.value == null || undefined
          ? "0"
          : selectedStyle.value
        : styleId;
    var param4 =
      po == undefined
        ? selectedPo.label == null || undefined
          ? "0"
          : selectedPo.label
        : po;
    var param5 =
      colorId == undefined
        ? selectedColor.label == null || undefined
          ? "0"
          : selectedColor.label
        : colorId;
    var param6 =
      date == undefined ? (dates == null || undefined ? 0 : dates) : date;
    var param7 =
      floorId == undefined
        ? selectedFloorId.label == null || undefined
          ? "0"
          : selectedFloorId.label
        : floorId;

    await instance
      .post(
        "Packing/Fin_Packing_Grid/?param1=" +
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
        param7,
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
      name: "status",
      selector: "polystatus",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      width: "110px",
    },
    {
      name: "PACK DATE",
      selector: "packingdate",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      width: "110px",
    },
    {
      name: "COM",
      selector: "companyname",
      left: true,
      sortable: true,
      wrap: true,
      width: "60px",
    },
    {
      name: "FLOOR",
      selector: "floorname",
      left: true,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "BUYER",
      selector: "buyername",
      left: true,
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "100px",
    },
    {
      name: "SEASON",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "STYLE",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "100px",
    },
    {
      name: "PO",
      selector: "pono",
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "150px",
    },
    {
      name: "COLOR",
      selector: "colorname",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "PCS QTY",
      selector: "pcsqty",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "CTN QTY",
      selector: "cartonqty",
      sortable: true,
      wrap: true,
      grow: 1,
      width: "100px",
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
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() => generatePackingSticker(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Generate Sticker"
            >
              Generate Sticker
            </button>
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true ? (
              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                disabled="true"
                className="btn btn-danger btn-sm rounded-0"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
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
                    "Packing/DeletePackingMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) > 0) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList("0", "0", "0", "0", "0", "0", "0");
                      }, 200);
                    } else {
                      toast.error("Carton already sent. You Cannot delete it");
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
    history.push("/Packing/PackingCreate");
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/Packing/PackingEdit/" + id,
    });
  };

  const generatePackingSticker = (packingMasterId) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/PackingSticker/generatePackingSticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&MasterId=" +
      packingMasterId +
      "&IsAssort=" +
      IsAssort;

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
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Packing Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="dates"
                      id="dates"
                      value={packingDates}
                      onChange={(e) => {
                        setPackingDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Floor:</label>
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
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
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

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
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
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

                              handleChangeSeason(
                                selectedBuyer.value,
                                e.value,
                                0
                              );

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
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
                              setPoOption([]),
                              setSelectedPo({ label: "", value: "" }),
                              handleChangeStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              ),

                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              handleChangeSeason(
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
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              handleChangePo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                val.label
                              ),

                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              handleChangeStyle(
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
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="color"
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
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedColor.label,
                            value: selectedColor.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <button
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    setData([]);
                    getGridList(
                      selectedBuyer.value ? selectedBuyer.value : "0",
                      selectedSeason.value ? selectedSeason.value : "0",
                      selectedStyle.value ? selectedStyle.value : "0",
                      selectedPo.label ? selectedPo.label : "0",
                      selectedColor.label ? selectedColor.label : "0",
                      packingDates ? packingDates : "0",
                      selectedFloorId.label ? selectedFloorId.label : "0"
                    );
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button>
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
export default PackingList;
