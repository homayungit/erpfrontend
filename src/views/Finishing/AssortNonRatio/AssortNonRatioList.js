import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import LoaderBar from "src/reusable/LoaderBar";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { ColumnValueShowHide } from "src/CommonFunction";

function AssortNonRatioList() {
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const theme = useTheme();
  const [value, setValue] = React.useState(0);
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
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [dates, setDates] = useState(null);

  const [isdeletePermit, setIsdeletePermit] = useState(null);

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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    loadBuyer();
    handleChangeSeason(0, 0, 0);
    handleChangeStyle(0, 0, 0, 0);
    GetUserDeletepermission();
    loadFloorId();
  }, []);

  useEffect(() => {
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : "0",
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0",
      selectedPo.label ? selectedPo.label : "0",
      selectedColor.label ? selectedColor.label : "0",
      dates ? dates : "0",
      selectedFloorId.label ? selectedFloorId.label : "0",
      value == 0 ? "GET_GRID" : "BULK_GRID"
    );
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

  const handleChange = (event, newValue) => {
    debugger;
    setValue(newValue);
    setData([]);

    getGridListForTabChange(
      selectedBuyer.value ? selectedBuyer.value : "0",
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0",
      selectedPo.label ? selectedPo.label : "0",
      selectedColor.label ? selectedColor.label : "0",
      dates ? dates : "0",
      selectedFloorId.label ? selectedFloorId.label : "0",
      newValue == 0 ? "GET_GRID" : "BULK_GRID"
    );
  };

  const getGridList = async (
    buyerId,
    seasonId,
    styleId,
    po,
    colorId,
    date,
    floorId,
    gridCallType
  ) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 =
      buyerId == undefined
        ? selectedBuyer.value == "" || undefined
          ? "0"
          : selectedBuyer.value
        : buyerId;
    var param2 =
      seasonId == undefined
        ? selectedSeason.value == "" || undefined
          ? "0"
          : selectedSeason.value
        : seasonId;
    var param3 =
      styleId == undefined
        ? selectedStyle.value == "" || undefined
          ? "0"
          : selectedStyle.value
        : styleId;
    var param4 =
      po == undefined
        ? selectedPo.label == "" || undefined
          ? "0"
          : selectedPo.label
        : po;
    var param5 =
      colorId == undefined
        ? selectedColor.label == "" || undefined
          ? "0"
          : selectedColor.label
        : colorId;
    var param6 =
      date == undefined ? (dates == null || undefined ? "0" : dates) : date;
    var param7 =
      floorId == undefined
        ? selectedFloorId.label == "" || undefined
          ? "0"
          : selectedFloorId.label
        : floorId;

    await instance
      .post(
        "AssortNonRatio/Assort_NonRationMaster_Grid/?param1=" +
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
          gridCallType,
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

  const getGridListForTabChange = async (
    buyerId,
    seasonId,
    styleId,
    po,
    colorId,
    date,
    floorId,
    gridCallType
  ) => {
    debugger;
    var data = {
      skip: 1,
      take: countPerPage,
    };

    var param1 =
      buyerId == undefined
        ? selectedBuyer.value == "" || undefined
          ? "0"
          : selectedBuyer.value
        : buyerId;
    var param2 =
      seasonId == undefined
        ? selectedSeason.value == "" || undefined
          ? "0"
          : selectedSeason.value
        : seasonId;
    var param3 =
      styleId == undefined
        ? selectedStyle.value == "" || undefined
          ? "0"
          : selectedStyle.value
        : styleId;
    var param4 =
      po == undefined
        ? selectedPo.label == "" || undefined
          ? "0"
          : selectedPo.label
        : po;
    var param5 =
      colorId == undefined
        ? selectedColor.label == "" || undefined
          ? "0"
          : selectedColor.label
        : colorId;
    var param6 =
      date == undefined ? (dates == null || undefined ? "0" : dates) : date;
    var param7 =
      floorId == undefined
        ? selectedFloorId.label == "" || undefined
          ? "0"
          : selectedFloorId.label
        : floorId;

    await instance
      .post(
        "AssortNonRatio/Assort_NonRationMaster_Grid/?param1=" +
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
          gridCallType,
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
        // setPage(15);
        setIsDisplay(false);
      });
  };

  const handleDelete = (row) => {
    var DetailArray = [];
    var masterData = {};
    masterData.id = row.id;
    masterData.packingdate = "";
    masterData.buyerid = 0;
    masterData.companyid = 0;
    masterData.floorname = "";
    masterData.pcbid = 0;
    masterData.pcsqty = 0;
    masterData.cartonqty = 0;
    masterData.cbmid = 0;
    masterData.cbm = parseFloat(0).toFixed(3);
    masterData.percartonweight = parseFloat(0).toFixed(3);
    masterData.comments = "";
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detailsrowdeleteid = 0;
    masterData.tagid = 0;
    masterData.detailData = DetailArray;

    const master = { ...masterData, ...globalValue };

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
                    "AssortNonRatio/DeleteAssortNonRatio",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) > 0) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          "0",
                          "0",
                          "0",
                          "0",
                          "0",
                          "0",
                          "0",
                          value == 0 ? "GET_GRID" : "BULK_GRID"
                        );
                      }, 1200);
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

  const loadBuyer = () => {
    return instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(value)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `AssortNonRatio/get_non_assort_search_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `AssortNonRatio/get_non_assort_search_po/${param1}/${param2}/${param3}/${param4}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handleChangePo = (value) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;

    instance
      .post(
        `Assort/get_assort_search_color/${buyerId}/${seasonId}/${styleId}/${value}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/assort-non-ratio/non-ratio-edit/" + id,
    });
  };

  const resetForm = (e) => {
    setSelectedFloorId({ label: "", value: "" });
    setDates("");
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    getGridListForTabChange(
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      value == 0 ? "GET_GRID" : "BULK_GRID"
    );
    loadBuyer();
    handleChangeSeason(0, 0, 0);
    handleChangeStyle(0, 0, 0, 0);
    setData([]);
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
        position: "sticky",
        fontSize: "13px",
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

  const columns = [
    {
      name: "entry id",
      selector: "id",
      center: true,
      sortable: true,
      // wrap: true,
      width: "105px",
    },
    {
      name: "entry by",
      selector: "entryby",
      center: true,
      sortable: true,
      wrap: true,
      width: "150px",
    },
    {
      name: "date",
      selector: "packingdate",
      center: true,
      sortable: true,
      // wrap: true,
      width: "100px",
    },
    {
      name: "floor",
      selector: "floorname",
      center: true,
      sortable: true,
      // wrap: true,
      width: "100px",
    },
    {
      name: "com.",
      selector: "companyname",
      center: true,
      sortable: true,
      // wrap: true,
      width: "80px",
    },
    {
      name: "BUYER",
      selector: "buyername",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "season",
      selector: "seasonname",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "style",
      selector: "stylename",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.stylename} InitialShowDigit="20" />
      ),
    },
    {
      name: "po",
      //selector: "pono",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.pono} InitialShowDigit="20" />
      ),
    },
    // {
    //   name: "color",
    //   selector: "color",
    //   center: true,
    //   sortable: true,
    //   wrap: true,
    //   grow: 1,
    // },
    {
      name: "size",
      // selector: "size",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.size} InitialShowDigit="20" />
      ),
    },
    {
      name: "CTN",
      selector: "cartonqty",
      center: true,
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "PCS",
      selector: "pcsqty",
      center: true,
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "Action",
      center: true,
      grow: 3,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() => generatePackingSticker("S-" + row.id.toString())}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Generate Sticker"
            >
              Generate Sticker
            </button>
            <button
              disabled={row.sendstatus == 1 ? true : false}
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true && (
              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
    },
  ];

  const columns2 = [
    {
      name: "entry id",
      selector: "tagid",
      center: true,
      sortable: true,
      // wrap: true,
      width: "105px",
    },
    {
      name: "entry by",
      selector: "entryby",
      center: true,
      sortable: true,
      wrap: true,
      width: "150px",
    },
    {
      name: "date",
      selector: "packingdate",
      center: true,
      sortable: true,
      // wrap: true,
      width: "100px",
    },
    {
      name: "floor",
      selector: "floorname",
      center: true,
      sortable: true,
      // wrap: true,
      width: "100px",
    },
    {
      name: "com.",
      selector: "companyname",
      center: true,
      sortable: true,
      // wrap: true,
      width: "80px",
    },
    {
      name: "BUYER",
      selector: "buyername",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "season",
      selector: "seasonname",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "style",
      // selector: "stylename",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.size} InitialShowDigit="20" />
      ),
    },
    {
      name: "po",
      // selector: "pono",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.size} InitialShowDigit="20" />
      ),
    },
    {
      name: "size",
      // selector: "size",
      center: true,
      sortable: true,
      wrap: true,
      grow: 1,
      cell: (row) => (
        <ColumnValueShowHide pValue={row.size} InitialShowDigit="20" />
      ),
    },
    {
      name: "CTN",
      selector: "cartonqty",
      center: true,
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "PCS",
      selector: "pcsqty",
      center: true,
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "Action",
      center: true,
      grow: 3,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() => generatePackingSticker("B-" + row.id.toString())}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Generate Sticker"
            >
              Generate Sticker
            </button>
          </li>
        </ul>
      ),
    },
  ];

  const generatePackingSticker = (assortMasterId) => {
    var IsAssort = 2;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/PackingSticker/generatePackingSticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&MasterId=" +
      assortMasterId +
      "&IsAssort=" +
      IsAssort;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const AddNew = () => {
    history.push("/assort-non-ratio/non-ratio-create");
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
                      value={dates}
                      onChange={(e) => {
                        setDates(e.target.value);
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
                    <label className="col-md-4  control-label">Season:</label>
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
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              handleChangeSeason(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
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
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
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
                    getGridListForTabChange(
                      selectedBuyer.value ? selectedBuyer.value : "0",
                      selectedSeason.value ? selectedSeason.value : "0",
                      selectedStyle.value ? selectedStyle.value : "0",
                      selectedPo.label ? selectedPo.label : "0",
                      selectedColor.label ? selectedColor.label : "0",
                      dates ? dates : "0",
                      selectedFloorId.label ? selectedFloorId.label : "0",
                      value == 0 ? "GET_GRID" : "BULK_GRID"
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
        <div className="col-md-2">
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

        <div className="form-row" style={{ backgroundColor: "#EEF7FF" }}>
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              // indicatorColor="string"
              textColor="primary"
              variant="fullWidth"
              aria-label="full width tabs example"
            >
              <Tab
                style={{
                  backgroundColor: "#E1F0DA",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="Single Sticker List"
                {...a11yProps(0)}
              />
              <Tab
                style={{
                  backgroundColor: "#F7EEDD",
                  fontWeight: "bolder",
                  fontSize: "16px",
                }}
                label="Bulk Sticker List"
                {...a11yProps(1)}
              />{" "}
            </Tabs>
          </AppBar>
          <TabPanel
            value={value}
            index={0}
            dir={theme.direction}
            overflowY="hidden"
            style={{ width: "100%" }}
          >
            {data.items ? (
              <DataTable
                style={{ overflow: "auto" }}
                title="Assort Data List"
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
            ) : (
              <LoaderBar />
            )}
          </TabPanel>
          <TabPanel
            value={value}
            index={1}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            {data.items ? (
              <DataTable
                style={{ overflow: "auto" }}
                title="Assort Data List"
                columns={columns2}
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
            ) : (
              <LoaderBar />
            )}
          </TabPanel>
        </div>

        {/* {data.items ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    style={{ overflow: "auto" }}
                    title="Assort Data List"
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
        )} */}
      </div>
    </>
  );
}

export default AssortNonRatioList;
