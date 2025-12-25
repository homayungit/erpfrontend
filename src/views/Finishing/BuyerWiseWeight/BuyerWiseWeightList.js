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

function BuyerWiseWeightList() {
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

  useEffect(() => {
    loadBuyer();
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

  const loadStyle = (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadBuyDate = async (styleId) => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    await instance
      .post(
        `Packing/get_warehouse_buydate_by_buyer_season_style/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => setBuyDateOption(res.data.res));
  };
  const loadPo = async (styleId, buyDate) => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    await instance
      .post(
        `Packing/get_warehouse_po_by_buyer_season_style_buydate/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadColor = async (styleId, buyDate, po) => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    await instance
      .post(
        `Packing/get_warehouse_color_by_buyer_season_style_buydate_po/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(po)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const getGridList = async (isReset, pageNo) => {
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = !isReset && selectedBuyer.value ? selectedBuyer.value : "0";
    var param2 = !isReset && selectedSeason.value ? selectedSeason.value : "0";
    var param3 = !isReset && selectedStyle.value ? selectedStyle.value : "0";
    var param4 =
      !isReset && selectedBuyDate.value ? selectedBuyDate.value : "0";
    var param5 = !isReset && selectedPo.value ? selectedPo.value : "0";
    var param6 = !isReset && selectedColor.value ? selectedColor.value : "0";
    var param7 = "0";

    await instance
      .post(
        "Packing/Fin_Buyer_Wise_Weight_Grid/?param1=" +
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
      name: "Style",
      selector: "styleName",
      sortable: true,
    },
    {
      name: "Buy Date",
      selector: "buyDate",
      sortable: true,
    },
    {
      name: "Po",
      selector: "po",
      sortable: true,
    },
    {
      name: "Color",
      selector: "color",
      sortable: true,
    },
    {
      name: "Action",
      center: true,
      width: "250px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success p-2 m-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {/* <button
              className="btn btn-danger rounded-0"
              onClick={() => handleDelete(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              <i className="fa fa-trash"></i>
            </button> */}
          </li>
        </ul>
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
                    "CuttingRoomMagt/DeleteMaster",
                    JSON.stringify({ ...row, ...globalValue })
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      getGridList();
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
    history.push("/Finishing/buyer-wise-weight-create");
  };

  const handleEdit = (row) => {
    history.push({
      pathname: "/Finishing/buyer-wise-weight-edit/" + row.id,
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
      <div className="card m-0 mb-2">
        <div
          className="card-body form-row p-0 pt-2 pb-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label  ">Buyer:</label>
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
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: 0 });
                        setBuyDateOption([]);
                        setSelectedBuyDate({ label: "", value: "" });
                        setPoOption([]);
                        setSelectedPo({ label: "", value: "" });
                        setColorOption([]);
                        setSelectedColor({ label: "", value: "" });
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
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label  ">Season:</label>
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
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          setBuyDateOption([]);
                          setSelectedBuyDate({ label: "", value: "" });
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          loadStyle(e.value);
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
                <label className="col-md-4  control-label  ">Style :</label>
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
                          setBuyDateOption([]);
                          setSelectedBuyDate({ label: "", value: "" });
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          loadBuyDate(e.value);
                          loadPo(e.value, "0");
                          loadColor(e.value, 0, 0);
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
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label
                  className={`col-md-4  control-label ${
                    selectedBuyer.value == 1 ? " " : ""
                  }`}
                >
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
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          loadPo(selectedStyle.value || 0, e.label);
                          loadColor(selectedStyle.value || 0, e.label, 0);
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
                <label className="col-md-4  control-label">Po :</label>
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
                        options={poOption}
                        onChange={(e) => {
                          setSelectedPo({
                            label: e.label,
                            value: e.value,
                          });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          loadColor(
                            selectedStyle.value || 0,
                            selectedBuyDate.label || 0,
                            e.label
                          );
                        }}
                        value={{
                          value: selectedPo.value,
                          label: selectedPo.label,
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
                <label className="col-md-4  control-label  ">Color :</label>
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
          <div className="form-group col-md-12 d-flex justify-content-end p-0 m-0">
            <button
              id="Search"
              className="btn btn-primary m-0 mr-2 rounded"
              onClick={() => getGridList(false, page)}
            >
              <i className="fa fa-search"> </i> Find
            </button>
            <button
              className="btn btn-danger m-0 mr-2 rounded"
              onClick={resetForm}
            >
              <i className="fa fa-repeat"> </i> Reset
            </button>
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

export default BuyerWiseWeightList;
