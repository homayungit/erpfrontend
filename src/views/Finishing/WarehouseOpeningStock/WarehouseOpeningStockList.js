import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";

function WarehouseOpeningStockList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStyleList, setSelectedStyleList] = useState(null);

  const [buyerOption, setBuyerOption] = useState();
  const [styleOption, setStyleOption] = useState(null);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [isDisplay, setIsDisplay] = useState(false);
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const globalValue = useContext(GlobalValue);

  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const loadBuyerOptions = () => {
    return instance
      .post(
        `Planning_unit/get_buyer_by_incharge/${encodeURIComponent(
          globalValue.userid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (ses, cap, search) => {
    var season = ses == undefined || ses == "" ? 0 : ses;
    var captype = cap == undefined || cap == "" ? 0 : cap;

    return instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          captype
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPoOption = (buyerId, seasonId, styleId, po) => {
    setPoOption(null);
    instance
      .post(
        `Common/get_po_by_buyer_season_multi_style/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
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

  const [page, setPage] = useState(1);
  const [page1, setPage1] = useState(null);

  const handleDelete = (row) => {
    var finaldata = {};

    var finaldata = {
      id: row.id,
      isCheck: 0,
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
                    "openingStock/AddUpdateWarehouseOpeningStockMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      loadPoList();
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

  useEffect(() => {
    loadPoList(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyleList ? selectedStyleList : 0,
      selectedPo.label ? selectedPo.label : 0
    );
    loadBuyerOptions();

    GetUserDeletepermission();
  }, [page]);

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

  function resetForm2(e) {
    e.preventDefault();

    setStyleOption([]);
    setSelectedStyle([]);
    setSelectedStyleList(null);
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setPoOption([]);
    setSelectedPo({ label: "", value: 0 });
    loadPoList(0, 0, 0, 0);
  }

  const handleEdit = (row) => {
    history.push({
      pathname: "/fin/edit-opening-stock/" + row.id,
    });
  };

  const [data, setData] = useState({});

  const loadPoList = async (byr, sgn, styl, po) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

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
        ? selectedStyleList == "" || undefined
          ? 0
          : selectedStyleList
        : styl;
    var param4 =
      po == undefined
        ? selectedPo.label == "" || undefined
          ? 0
          : selectedPo.label
        : po;
    //var  param3 = styl==undefined?0:styl;

    var param5 = globalValue.userid;

    await instance
      .post(
        "openingStock/warehouse_opening_stock_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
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
        setData({});
        setIsDisplay(false);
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

  const countPerPage = 15;
  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("Planning_unit/pp_job_Grid/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const columns = [
    {
      name: "Company",
      selector: "companyname",
      wrap: true,
    },
    { name: "Buyer", selector: "buyer", wrap: true },
    { name: "Season", selector: "season", wrap: true },
    { name: "Style", selector: "style", wrap: true },
    { name: "Color", selector: "color", wrap: true },
    { name: "PO", selector: "po", wrap: true },
    {
      name: "Line",
      selector: "warehouseLine",
      wrap: true,
    },
    {
      name: "Tot Ctn",
      selector: "totalCarton",
      wrap: true,
    },
    {
      name: "Tot Pcs",
      selector: "totalPcsQty",
      wrap: true,
    },
    {
      name: "Loose Ctn",
      selector: "loosecarton",
      wrap: true,
    },
    {
      name: "Action",
      width: "150px",
      grow: 5,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row)}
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
      grow: 3,
    },
  ];

  const AddNew = () => {
    history.push("/fin/create-opening-stock");
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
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
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSeason([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle([]);
                              setSelectedStyleList(null);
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
                      <label className="col-md-4  control-label required">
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
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                setStyleOption([]);
                                setSelectedStyle([]);
                                setSelectedStyleList(null);
                                loadStyleOptions(e.value, 0, 0);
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Style:
                      </label>
                      <div className="col-md-7">
                        <Controller
                          control={control}
                          name="size"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              isMulti
                              isClearable
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 99999,
                                }),
                              }}
                              className="basic-multi-select"
                              classNamePrefix="select"
                              options={styleOption ? styleOption : []}
                              value={selectedStyle}
                              components={animatedComponents}
                              onChange={(e) => {
                                if (e) {
                                  setSelectedStyle(e);

                                  var style = e.map(function (item) {
                                    return item["label"];
                                  });
                                  var styleGrp = style.toString();
                                  setSelectedStyleList(styleGrp);
                                  loadPoOption(
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    styleGrp,
                                    0
                                  );
                                  setSelectedPo({ value: "", label: "" });
                                } else {
                                  setSelectedStyle([]);
                                  setSelectedStyleList(null);
                                }
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">PO:</label>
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
                            options={poOption ? poOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setPoOption([]),
                                setSelectedPo({ label: "", value: "" }),

                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (e !== "") {
                                loadPoOption(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyleList,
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

                <div className="form-group col-md-2">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      if (
                        selectedBuyer.value &&
                        selectedSeason.value &&
                        selectedStyleList
                      ) {
                        loadPoList(
                          selectedBuyer.value ? selectedBuyer.value : 0,
                          selectedSeason.value ? selectedSeason.value : 0,
                          selectedStyleList ? selectedStyleList : 0,
                          selectedPo.label ? selectedPo.label : 0
                        );
                      } else {
                        toast.error(
                          "Please Select All The Required Fields...!"
                        );
                      }
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={resetForm2}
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
        {isDisplay == true &&
          (data.items ? (
            <div className="tab-content">
              <div
                className="tab-pane fade show active"
                id="home"
                style={{ marginTop: "25px" }}
              >
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <DataTable
                      title="Process Bulletin List"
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
          ))}
      </div>
    </>
  );
}
export default WarehouseOpeningStockList;
