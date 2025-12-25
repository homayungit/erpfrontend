import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { ReactExcel, readFile, generateObjects } from "@ramonak/react-excel";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import tableIcons from "src/views/table_mui/TableMui";

import MainChartExample from "src/views/charts/MainChartExample";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Chart from "react-google-charts";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import Select from "react-select";
import TabPanel from "src/reusable/TabPanel";
import ReportBaseURL from "src/axios/ReportUrl";
import Dropdown from "react-bootstrap/Dropdown";
import { parseInt } from "lodash";

function BuyerIeSmvList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const AddNew = () => {
    history.push("/sample/buyer-ie-smv-create");
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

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

  const [data, setData] = useState([]);

  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [sampleOption, setSampleOption] = useState([]);
  const [selectedSample, setSelectedSample] = useState({
    label: "",
    value: "",
  });
  const [StyleTypeOption, setStyleTypeOption] = useState([]);

  const globalValue = useContext(GlobalValue);

  useEffect(() => {
    loadBuyer();
  }, []);

  useEffect(() => {
    getGridList(page, 0);
  }, [page]);

  const loadBuyer = () => {
    instance.post(`sample/get_sampleCommentBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadBrand = (buyerId) => {
    instance
      .post(`sample/get_sampleCommentBrand/${encodeURIComponent(buyerId)}`)
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const loadSeason = (buyerId, brandId) => {
    instance
      .post(
        `sample/get_sampleCommentSeason/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, brandId, seasonId) => {
    instance
      .post(
        `sample/get_sampleCommentStyle/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadSampleType = (buyerId, brandId, seasonId, styleId) => {
    instance
      .post(
        `sample/get_sampleCommentSampleType/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        setSampleOption(res.data.res);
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
      });
  };

  const changeButtonColor = (Id) => {
    document.getElementById(Id).className = "formatForButton";
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const getGridList = async (newPage, reset) => {
    var data = {
      skip: (newPage - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedBuyer.value && reset == 0 ? selectedBuyer.value : "0";
    var param2 = selectedBrand.value && reset == 0 ? selectedBrand.value : "0";
    var param3 =
      selectedSeason.value && reset == 0 ? selectedSeason.value : "0";
    var param4 = selectedStyle.value && reset == 0 ? selectedStyle.value : "0";
    var param5 =
      selectedSample.value && reset == 0 ? selectedSample.value : "0";
    var param6 = "0";

    await instance
      .post(
        "sample/Sample_IEBuyerSmv_Grid/?param1=" +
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
        setData([]);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleEdit = (Id) => {
    history.push({
      pathname: "/sample/buyer-ie-smv-edit/" + Id,
    });
  };

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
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
                debugger;
                instance
                  .post(
                    "PackingList/DeletePackingListMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) == 999) {
                      toast.error(
                        "Data not deleted (This PO already inspection offered)"
                      );
                    } else {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList();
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

  const resetForm = (e) => {
    setSelectedBuyer({
      label: e.label,
      value: e.value,
    });
    setBrandOption([]);
    setSelectedBrand({
      label: "",
      value: "",
    });
    setSeasonOption([]);
    setSelectedSeason({
      label: "",
      value: "",
    });
    setStyleOption([]);
    setSelectedStyle({
      label: "",
      value: "",
    });
    setSampleOption([]);
    setSelectedSample({
      label: "",
      value: "",
    });
    getGridList(1, 0);
  };

  var columns = [
    {
      name: "Buyer",
      selector: "buyerName",
      wrap: true,
    },
    {
      name: "Brand",
      selector: "brandName",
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
      name: "Sample Type",
      selector: "sampleTypeName",
      wrap: true,
    },
    {
      name: "ACTION",
      right: true,
      width: "12%",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              disabled={row.StatusDesc == 1 ? true : false}
              onClick={() => handleEdit(row.masterId)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
              height="5px"
            >
              <i className="fa fa-edit"></i>
            </button>
            {/* {isdeletePermit === true && (
              <button
                disabled={row.status == 1 ? true : false}
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
                height="5px"
              >
                <i className="fa fa-trash"></i>
              </button>
            )} */}
          </li>
        </ul>
      ),
      // grow: 3,
    },
  ];

  const PackingListReport = (packingMasterId) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/PackingList/PackingList.aspx?";
    src = src + "tkcnfrce=" + Token + "&PackingListId=" + packingMasterId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadBrand(e.value);
                            loadSeason(e.value, "0");
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setBrandOption([]);
                            setSelectedBrand({
                              label: "",
                              value: "",
                            });
                            setSeasonOption([]);
                            setSelectedSeason({
                              label: "",
                              value: "",
                            });
                            setStyleOption([]);
                            setSelectedStyle({
                              label: "",
                              value: "",
                            });
                            setSampleOption([]);
                            setSelectedSample({
                              label: "",
                              value: "",
                            });
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          isDisabled={data.length > 0}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3 pb-0">
                <div className="row p-0">
                  <div className="col-md-4 text-right pb-0">
                    <label className="control-label">Brand:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={brandOption}
                          onChange={(e) => {
                            loadSeason(selectedBuyer.value, e.value);
                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                            setSeasonOption([]);
                            setSelectedSeason({
                              label: "",
                              value: "",
                            });
                            setStyleOption([]);
                            setSelectedStyle({
                              label: "",
                              value: "",
                            });
                            setSampleOption([]);
                            setSelectedSample({
                              label: "",
                              value: "",
                            });
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                          isDisabled={data.length > 0}
                        />
                      )}
                      name="brandid"
                      control={control}
                      ref={register({ required: true })}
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
                              loadStyle(
                                selectedBuyer.value,
                                selectedBrand.value ? selectedBrand.value : "0",
                                e.value
                              );
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              setStyleOption([]);
                              setSelectedStyle({
                                label: "",
                                value: "",
                              });
                              setSampleOption([]);
                              setSelectedSample({
                                label: "",
                                value: "",
                              });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled={data.length > 0}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Style/CC/Article :
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="styleid"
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
                              loadSampleType(
                                selectedBuyer.value,
                                selectedBrand.value ? selectedBrand.value : "0",
                                selectedSeason.value,
                                e.value
                              );
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              setSampleOption([]);
                              setSelectedSample({
                                label: "",
                                value: "",
                              });
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                            isDisabled={data.length > 0}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row p-0">
                  <div className="col-md-4 text-right pb-0">
                    <label className="control-label">Sample Type:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={sampleOption}
                          onChange={(e) => {
                            setSelectedSample({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSample.value,
                            label: selectedSample.label,
                          }}
                          isDisabled={data.length > 0}
                        />
                      )}
                      name="buyerid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-9 d-flex justify-content-end">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    getGridList();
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
            style={{ borderRadius: "5px" }}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
      </div>
      <ToastLoad />
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <DataTable
            style={{ overflow: "auto" }}
            title=""
            columns={columns}
            data={data.items}
            icons={tableIcons}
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
        </Grid>
      </Grid>
    </>
  );
}
export default BuyerIeSmvList;
