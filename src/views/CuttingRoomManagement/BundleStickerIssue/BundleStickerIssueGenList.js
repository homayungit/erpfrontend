import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import ReportBaseURL from "src/axios/ReportUrl";
// require("./Customstyles.css");
import LoaderBar from "src/reusable/LoaderBar";

function BundleStickerIssueGenList() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [selectedSize, setSelectedSize] = useState([]);

  const globalValue = useContext(GlobalValue);

  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [isShow, setIsShow] = useState(false);

  const [buyerOption, setBuyerOption] = useState();
  const [styleOption, setStyleOption] = useState([]);

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
  const [data, setData] = useState({});
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  // const [page, setPage] = useState(1);

  // const countPerPage = 15;
  useEffect(() => {
    loadBuyerOptions();
    loadFloorId();
  }, []);

  useEffect(() => {
    // getGridList();
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyle.value ? selectedStyle.value : 0,
      selectedReq.value ? selectedReq.value : 0,
      selectedFloorId.value ? selectedFloorId.value : 0
    );
    loadRequisitionNo(0);
  }, []);
  // }, [page]);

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

  // const loadRequisitionNo = () => {
  //   return instance
  //     .post("Common/get_requisition_no")
  //     .then((res) => setReqOption(res.data.res));
  // };

  const loadRequisitionNo = (value) => {
    //debugger;
    //var cutNo=value
    return instance
      .post(`Common/get_requisition_no/${encodeURIComponent(value)}`)
      .then((res) => setReqOption(res.data.res));
  };

  function resetForm2(e) {
    e.preventDefault();

    setSelectedStyle([]);
    setSelectedBuyer([]);
    setSelectedSeason([]);
    setSelectedColor([]);
    setSelectedSize([]);
    getGridList();
  }

  const handleEdit = (id) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Cutting/BundleSticker/BundleStickerGenerate.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };
  const handleNumberingChart = (id) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Cutting/BundleSticker/NumberingChart.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleDelete = (row) => {
    debugger;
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
                    `CutBundleStickerIssue/bundle_sticker_delete/${encodeURIComponent(
                      finaldata.id
                    )}/${encodeURIComponent(finaldata.userid)}`
                  )
                  .then((res) => {
                    var result = JSON.parse(res.data.res);
                    if (parseInt(result[0].Active) == 2) {
                      toast.success(`SuccessFully Deleted`);
                      getGridList();
                    } else {
                      toast.error(`Error`);
                    }
                  });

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

  const getGridList = async (byr, sgn, styl, reqno, floor) => {
    // setIsShow(false);
    debugger;
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 =
      byr == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : byr;
    var param2 =
      sgn == undefined
        ? selectedSeason.value == "" || undefined
          ? 0
          : selectedSeason.value
        : sgn;
    var param3 =
      styl == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styl;
    var param4 =
      reqno == undefined
        ? selectedReq.value == "" || undefined
          ? 0
          : selectedStyle.value
        : reqno;

    var param5 =
      floor == undefined
        ? selectedFloorId.value == "" || undefined
          ? 0
          : selectedFloorId.value
        : floor;

    await instance
      // .post("Planning_unit/pp_job_Grid", data)
      .post(
        "CutBundleStickerIssue/get_bundle_sticker_create_list/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5
        //data
      )
      .then((res) => {
        setData(res.data.res);
        setIsShow(true);
      })
      .catch((err) => {
        setData({});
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

  const columns = [
    {
      name: "Action",
      width: "20%",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-success btn-sm"
              onClick={() => handleEdit(row.id)}
              type="button"
              style={{ borderRadius: "4px" }}
            >
              <span style={{ fontSize: "10px", fontWeight: "bold" }}>
                Generate Sticker
              </span>
            </button>
            <button
              className="btn btn-outline-info btn-sm"
              onClick={() => handleNumberingChart(row.id)}
              style={{ borderRadius: "4px" }}
              type="button"
            >
              <span style={{ fontSize: "10px", fontWeight: "bold" }}>
                Numbering Chart
              </span>
            </button>
          </li>
        </ul>
      ),
    },

    {
      name: "Cut No",
      selector: "cutno",
      wrap: true,
    },
    {
      name: "Com",
      selector: "companyName",
      wrap: true,
    },
    {
      name: "Floor",
      selector: "floorName",
      wrap: true,
    },
    {
      name: "Buyer",
      selector: "buyer",
      wrap: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      wrap: true,
    },
    {
      name: "Style",
      selector: "styleName",
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operation",
      wrap: true,
    },
    {
      name: "Color",
      selector: "color",
      wrap: true,
    },
    {
      name: "Po No",
      selector: "po",
      wrap: true,
    },
    {
      name: "Length",
      selector: "length",
      wrap: true,
    },
    {
      name: "Width",
      selector: "width",
      wrap: true,
    },
    {
      name: "Lay QTY",
      selector: "layqty",
      wrap: true,
    },
  ];

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(
        `Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  // const handleChangeBuyer = (value) => {
  //   setSelectedStyle({ label: "", value: "" });
  //   setStyleOption(null);

  //   var buyer = value;
  //   instance
  //     .post(`Common/buyerwiseseason/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

  // const loadStyleOptions = (val) => {
  //   return instance
  //     .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${val}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(
          val
        )}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  // const resetForm = (e) => {
  //     setSelectedReq({ label: "", value: "" });
  //     setSelectedBuyer({ label: "", value: "" });
  //     setStyleOption(null)
  //     setSelectedStyle({ label: "", value: "" });
  //     setSeason(null)
  //     setSelectedSeason({ label: "", value: "" });
  //     setSelectedFloorId({ label: "", value: "" });
  //     getGridList(0, 0, 0, 0);

  // };

  const resetForm = (e) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
    setSelectedFloorId({ label: "", value: "" });
    getGridList(0, 0, 0, 0, 0);
    setIsShow(false);
  };

  return (
    <>
      <div>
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
                      <label className="control-label">CUT. No:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={reqOption}
                            onChange={(e) => {
                              onChange(e.label);
                              // handleChangeBuyer(e.value);
                              // getGridList(0, 0, 0, e.value);
                              // setSizeOption(null);

                              setSelectedReq({
                                label: e.label,
                                value: e.value,
                              });
                              // setSeason([]);
                              // setSelectedSeason({ label: "", value: "" });
                              // setStyleOption([]);
                              // setSelectedStyle({ label: "", value: "" });
                            }}
                            onInputChange={(e, value) => {
                              debugger;
                              if (e !== "") {
                                loadRequisitionNo(e);
                              }
                            }}
                            value={{
                              value: selectedReq.value,
                              label: selectedReq.label,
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
                      <label className="control-label">Floor:</label>
                    </div>
                    <div className="col-lg-7">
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
                              // handleChangeBuyer(e.value);
                              // getGridList(0, 0, 0, 0, e.value);
                              // setSizeOption(null);

                              setSelectedFloorId({
                                label: e.label,
                                value: e.value,
                              });
                              //setBuyerOption();
                              //setSelectedBuyer({ label: "", value: "" });
                              //setSeason([]);
                              //setSelectedSeason({ label: "", value: "" });
                              //setStyleOption([]);
                              //setSelectedStyle({ label: "", value: "" });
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
                    <div className="col-lg-7">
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
                              // handleChangeBuyer(e.value);
                              // getGridList(e.value, 0, 0, selectedReq.value);
                              // setSizeOption(null);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              loadBrand(e.value);
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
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
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Brand:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={brandOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedBrand({
                                label: e.label,
                                value: e.value,
                              });

                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });

                              handleChangeBrand(e.value);

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

                              // setSelectedOperation([]);
                              // setOperationValue(null);
                            }}
                            value={{
                              value: selectedBrand.value,
                              label: selectedBrand.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Season :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={season}
                              onChange={(e) => {
                                onChange(e.label);
                                // getGridList(
                                //   selectedBuyer.value,
                                //   e.value,
                                //   0,
                                //   selectedReq.value
                                // );
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadStyleOptions(e.value);
                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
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
                    <div className="col-lg-7">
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
                                // getGridList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   val.value,
                                //   selectedReq.value
                                // ),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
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

                <div className="form-group col-md-6">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        getGridList(
                          selectedBuyer.value ? selectedBuyer.value : 0,
                          selectedSeason.value ? selectedSeason.value : 0,
                          selectedStyle.value ? selectedStyle.value : 0,
                          selectedReq.value ? selectedReq.value : 0,
                          selectedFloorId.value ? selectedFloorId.value : 0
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
        </div>
        <ToastLoad />
        {isShow ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              {/* <h2 className="mt-2 mb-2">Bundle Sticker List</h2> */}
              <Grid container spacing={1}>
                <Grid item xs={12} style={{ borderRadius: "6px" }}>
                  <DataTable
                    style={{ overflow: "auto" }}
                    title=""
                    columns={columns}
                    data={data.items}
                    icons={tableIcons}
                    highlightOnHover
                    // pagination
                    paginationServer
                    // paginationTotalRows={data.totalCount}
                    // paginationPerPage={countPerPage}
                    // paginationComponentOptions={{
                    //   noRowsPerPage: true,
                    // }}
                    // onChangePage={(page) => setPage(page)}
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
export default BundleStickerIssueGenList;
