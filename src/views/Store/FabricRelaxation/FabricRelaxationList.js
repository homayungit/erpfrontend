import React, { useContext, useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Select from "react-select";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import { LineHeightOutlined } from "@ant-design/icons";
import { backdropClasses } from "@material-ui/core";
import { head } from "lodash";

function FabricRelaxationList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const countPerPage = 15;
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [buyDateOption, setBuyDateOption] = useState(null);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: 0,
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  useEffect(() => {
    loadBuyer();
    GetUserDeletepermission();
  }, []);

  useEffect(() => {
    getGridList(false, page);
  }, [page]);

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    getGridList(true, 1);
  };

  const loadBuyer = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeason = (buyerId) => {
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };
  const loadBuyDate = async (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    await instance
      .post(
        `Store/get_relaxation_buydate_by_buyer_season/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setBuyDateOption(res.data.res));
  };
  const loadStyle = (seasonId, buyDate) => {
    var buyerId = selectedBuyer.value || 0;
    // var seasonId = selectedSeason.value || 0;

    instance
      .post(
        `Store/get_relaxation_style_by_buyer_season_buydate/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => {
        debugger;
        setStyleOption(res.data.res);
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

  const getGridList = async (isReset, pageNo) => {
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = !isReset && selectedBuyer.value ? selectedBuyer.value : "0";
    var param2 = !isReset && selectedSeason.value ? selectedSeason.value : "0";
    var param3 =
      !isReset && selectedBuyDate.value ? selectedBuyDate.value : "0";
    var param4 = !isReset && selectedStyle.value ? selectedStyle.value : "0";

    await instance
      .post(
        "Store/Str_Fabric_Relaxation_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const customStyles = {
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "400",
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
    pagination: {
      style: {
        minHeight: "35px",
        height: "35px",
        paddingTop: "2px",
        paddingBottom: "2px",
      },
    },
  };

  const columns = [
    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
    },
    {
      name: "Buy Date",
      selector: "buyDateShow",
      sortable: true,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
    },
    {
      name: "Action",
      width: "200px",
      right: true,
      center: true,
      selector: (row) => (
        <div className="pull-right">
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
            </li>
            <li className="list-inline-item">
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
        </div>
      ),
    },
  ];

  const handleDelete = (row) => {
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
                    "Store/fabric_relaxation_delete",
                    JSON.stringify({ ...row, ...globalValue })
                  )
                  .then((res) => {
                    if (parseInt(res.data) > 0) {
                      toast.success("SuccessFully Deleted");
                      getGridList(false, page);
                    } else {
                      toast.error("Failed To Deleted");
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
    history.push("/store/fabric-relaxation-create");
  };

  const handleEdit = (row) => {
    debugger;
    history.push({
      pathname:
        "/store/fabric-relaxation-edit/" +
        row.buyerId +
        "/" +
        row.seasonId +
        "/" +
        (row.buyDate || "0") +
        "/" +
        row.styleId,
    });
  };

  return (
    <>
      <ToastLoad />
      <button
        style={{ marginTop: "-15px", marginLeft: "0px", marginBottom: "3px" }}
        id="btnAddNew"
        className="btn btn-primary"
        type="button"
        onClick={AddNew}
      >
        <i className="fa fa-plus-circle"></i> Add New
      </button>
      <div className="card mb-2">
        <div
          className="card-body form-row rounded p-0 pt-2 pb-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label p-0 m-0">Buyer:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                        setSeasonOption([]);
                        setSelectedSeason({ label: "", value: 0 });
                        setBuyDateOption([]);
                        setSelectedBuyDate({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: 0 });
                        loadSeason(e.value);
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
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label p-0 m-0">
                  Season:
                </label>
                <div className="col-md-8">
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
                          setBuyDateOption([]);
                          setSelectedBuyDate({ label: "", value: "" });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          loadBuyDate(e.value);
                          loadStyle(e.value, "0");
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
          </div>
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label p-0 m-0">
                  Buy Date :
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="BuyDate"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={buyDateOption}
                        onChange={(e) => {
                          setSelectedBuyDate({
                            label: e.label,
                            value: e.value,
                          });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          loadStyle(selectedSeason.value, e.value);
                        }}
                        value={{
                          value: selectedBuyDate.value,
                          label: selectedBuyDate.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label p-0 m-0">
                  Style :
                </label>
                <div className="col-md-8">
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
          <div className="form-group col-md-4">
            <div className="pull-right">
              <button
                id="Find"
                className="btn btn-primary rounded m-0 mr-2"
                onClick={() => getGridList(false, 1)}
              >
                <i className="fa fa-search"> </i> Find
              </button>
              <button
                className="btn btn-danger rounded m-0 mr-2"
                onClick={resetForm}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      {data.length === 0 ? (
        <LoaderBar />
      ) : data.items.length == 0 ? (
        <div style={{ backgroundColor: "white", padding: "10px" }}>
          No data found !
        </div>
      ) : (
        <DataTable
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
      )}
    </>
  );
}

export default FabricRelaxationList;
