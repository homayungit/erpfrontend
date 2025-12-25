import React, { useEffect, useState, useContext, Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";

function StoreEdit() {
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { control } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });



  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  const [data, setData] = useState({});
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const [companyOption, setCompanyOption] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [storeOption, setStoreOption] = useState(null);
  const [selectedStore, setSelectedStore] = useState({
    label: "",
    value: "",
  });

  const [rackOption, setRackOption] = useState(null);
  const [selectedRack, setSelectedRack] = useState({
    label: "",
    value: "",
  });

  const [positionOption, setPositionOption] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState({
    label: "",
    value: "",
  });

  const [levelOption, setLevelOption] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState({
    label: "",
    value: "",
  });

  const [binOption, setBinOption] = useState(null);
  const [selectedBin, setSelectedBin] = useState({
    label: "",
    value: "",
  });

  const [binCardOption, setBinCardOption] = useState(null);
  const [selectedBinCard, setSelectedBinCard] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    loadCompanyOptions();
    getStoreList();
    GetUserDeletepermission();
  }, [page]);

  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadStore = (CompanyId) => {
    instance
      .post(`Store/get_store_by_company/${encodeURIComponent(CompanyId)}`)
      .then((res) => setStoreOption(res.data.res));
  };

  const loadRack = (CompanyId, StoreId) => {
    instance
      .post(`Store/get_rack_by_store/${encodeURIComponent(CompanyId)}/${encodeURIComponent(StoreId)}`)
      .then((res) => setRackOption(res.data.res));
  };

  const loadPosition = (CompanyId, StoreId, RackId) => {
    instance
      .post(`Store/get_position_by_rack/${encodeURIComponent(CompanyId)}/${encodeURIComponent(StoreId)}/${encodeURIComponent(RackId)}`)
      .then((res) => setPositionOption(res.data.res));
  };

  const loadLevel = (CompanyId, StoreId, RackId, PositionId) => {
    instance
      .post(
        `Store/get_level_by_position/${encodeURIComponent(CompanyId)}/${encodeURIComponent(StoreId)}/${encodeURIComponent(RackId)}/${encodeURIComponent(PositionId)}`
      )
      .then((res) => setLevelOption(res.data.res));
  };

  const loadBin = (CompanyId, StoreId, RackId, PositionId, LevelId) => {
    instance
      .post(
        `Store/get_bin_by_level/${encodeURIComponent(CompanyId)}/${encodeURIComponent(StoreId)}/${encodeURIComponent(RackId)}/${encodeURIComponent(PositionId)}/${encodeURIComponent(LevelId)}`
      )
      .then((res) => setBinOption(res.data.res));
  };

  const loadBinCard = (
    CompanyId,
    StoreId,
    RackId,
    PositionId,
    LevelId,
    BinId
  ) => {
    instance
      .post(
        `Store/get_bin_card_by_bin/${encodeURIComponent(CompanyId)}/${encodeURIComponent(StoreId)}/${encodeURIComponent(RackId)}/${encodeURIComponent(PositionId)}/${encodeURIComponent(LevelId)}/${encodeURIComponent(BinId)}`
      )
      .then((res) => setBinCardOption(res.data.res));
  };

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

  const getStoreList = async () => {
    var CompanyId = selectedCompany.value ? selectedCompany.value : "0";
    var StoreId = selectedStore.value ? selectedStore.value : "0";
    var RackId = selectedRack.value ? selectedRack.value : "0";
    var PositionId = selectedPosition.value ? selectedPosition.value : "0";
    var LevelId = selectedLevel.value ? selectedLevel.value : "0";
    var BinId = selectedBin.value ? selectedBin.value : "0";
    var BinCardId = selectedBinCard.value ? selectedBinCard.value : "0";

    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    setData([]);

    instance
      .post(
        "Store/Str_Store_Grid/?param1=" +
        CompanyId +
        "&param2=" +
        StoreId +
        "&param3=" +
        RackId +
        "&param4=" +
        PositionId +
        "&param5=" +
        LevelId +
        "&param6=" +
        BinId +
        "&param7=" +
        BinCardId,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const Search = (e) => {
    var CompanyId = selectedCompany.value ? selectedCompany.value : "0";
    var StoreId = selectedStore.value ? selectedStore.value : "0";
    var RackId = selectedRack.value ? selectedRack.value : "0";
    var PositionId = selectedPosition.value ? selectedPosition.value : "0";
    var LevelId = selectedLevel.value ? selectedLevel.value : "0";
    var BinId = selectedBin.value ? selectedBin.value : "0";
    var BinCardId = selectedBinCard.value ? selectedBinCard.value : "0";

    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    setData([]);

    instance
      .post(
        "Store/Str_Store_Grid/?param1=" +
        CompanyId +
        "&param2=" +
        StoreId +
        "&param3=" +
        RackId +
        "&param4=" +
        PositionId +
        "&param5=" +
        LevelId +
        "&param6=" +
        BinId +
        "&param7=" +
        BinCardId,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getStoreListForReset = (e) => {
    var CompanyId = "0";
    var StoreId = "0";
    var RackId = "0";
    var PositionId = "0";
    var LevelId = "0";
    var BinId = "0";
    var BinCardId = "0";

    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    setData([]);

    instance
      .post(
        "Store/Str_Store_Grid/?param1=" +
        CompanyId +
        "&param2=" +
        StoreId +
        "&param3=" +
        RackId +
        "&param4=" +
        PositionId +
        "&param5=" +
        LevelId +
        "&param6=" +
        BinId +
        "&param7=" +
        BinCardId,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const columns = [
    {
      name: "ID",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "COMPANY",
      selector: "companyname",
      sortable: true,
    },
    {
      name: "STORE",
      selector: "storename",
      sortable: true,
    },
    {
      name: "RACK",
      selector: "rackname",
      sortable: true,
    },
    {
      name: "POSITION",
      selector: "positionname",
      sortable: true,
    },
    {
      name: "LEVEL",
      selector: "levelname",
      sortable: true,
    },
    {
      name: "BIN",
      selector: "binname",
      sortable: true,
    },
    {
      name: "BIN CARD",
      selector: "bincardname",
      sortable: true,
    },
    {
      name: "Action",
      width: "20",
      right: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm"
                style={{ borderRadius: "3px" }}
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
                  className="btn btn-danger btn-sm"
                  style={{ borderRadius: "3px" }}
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

  const AddNew = () => {
    history.push("/store/setup/store/store-create");
  };

  const handleDelete = (row) => {
    const masterData = {};
    masterData.companyid = 0;

    masterData.storeid = 0;
    masterData.storename = "";

    masterData.rackid = 0;
    masterData.rackname = "";

    masterData.positionid = 0;
    masterData.positionname = "";

    masterData.levelid = 0;
    masterData.levelname = "";

    masterData.binid = 0;
    masterData.binname = "";

    masterData.bincardid = row.bincardid;
    masterData.bincardname = "";

    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.remarks = "";
    masterData.delstatus = "DelBinCard";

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
                  .post("Store/DeleteStore", JSON.stringify(master))
                  .then((res) => getStoreList())
                  .catch((error) => console.log(error))
                  .finally(toast.success("Successfully Deleted"));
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

  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/store/setup/store/store-edit/" + id,
    });
  };

  const resetForm = (e) => {
    setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setStoreOption([]);
    setSelectedStore({ label: "", value: "" });
    setRackOption([]);
    setSelectedRack({ label: "", value: "" });
    setPositionOption([]);
    setSelectedPosition({ label: "", value: "" });
    setLevelOption([]);
    setSelectedLevel({ label: "", value: "" });
    setBinOption([]);
    setSelectedBin({ label: "", value: "" });
    setBinCardOption([]);
    setSelectedBinCard({ label: "", value: "" });
    loadCompanyOptions();
    getStoreListForReset();
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right pl-1">
                      <label className="control-label ">Company: </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });

                              setStoreOption([]);
                              setSelectedStore({ label: "", value: "" });
                              setRackOption([]);
                              setSelectedRack({ label: "", value: "" });
                              setPositionOption([]);
                              setSelectedPosition({ label: "", value: "" });
                              setLevelOption([]);
                              setSelectedLevel({ label: "", value: "" });
                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              loadStore(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right pl-1">
                      <label className="control-label">Store: </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={storeOption}
                            onChange={(e) => {
                              setSelectedStore({
                                label: e.label,
                                value: e.value,
                              });

                              setRackOption([]);
                              setSelectedRack({ label: "", value: "" });
                              setPositionOption([]);
                              setSelectedPosition({ label: "", value: "" });
                              setLevelOption([]);
                              setSelectedLevel({ label: "", value: "" });
                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              loadRack(
                                selectedCompany.value,
                                e.value ? e.value : 0
                              );
                            }}
                            value={{
                              value: selectedStore.value,
                              label: selectedStore.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right pl-1">
                      <label className="control-label">Rack: </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={rackOption}
                            onChange={(e) => {
                              setSelectedRack({
                                label: e.label,
                                value: e.value,
                              });

                              setPositionOption([]);
                              setSelectedPosition({ label: "", value: "" });
                              setLevelOption([]);
                              setSelectedLevel({ label: "", value: "" });
                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              loadPosition(
                                selectedCompany.value,
                                selectedStore.value,
                                e.value ? e.value : 0
                              );
                            }}
                            value={{
                              value: selectedRack.value,
                              label: selectedRack.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right pl-1">
                      <label className="control-label">Position: </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={positionOption}
                            onChange={(e) => {
                              setSelectedPosition({
                                label: e.label,
                                value: e.value,
                              });

                              setLevelOption([]);
                              setSelectedLevel({ label: "", value: "" });
                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              loadLevel(
                                selectedCompany.value,
                                selectedStore.value,
                                selectedRack.value,
                                e.value ? e.value : 0
                              );
                            }}
                            value={{
                              value: selectedPosition.value,
                              label: selectedPosition.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right pl-1">
                      <label className="control-label">Level: </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={levelOption}
                            onChange={(e) => {
                              setSelectedLevel({
                                label: e.label,
                                value: e.value,
                              });

                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              loadBin(
                                selectedCompany.value,
                                selectedStore.value,
                                selectedRack.value,
                                selectedPosition.value,
                                e.value ? e.value : 0
                              );
                            }}
                            value={{
                              value: selectedLevel.value,
                              label: selectedLevel.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right pl-1">
                      <label className="control-label">Bin: </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={binOption}
                            onChange={(e) => {
                              setSelectedBin({
                                label: e.label,
                                value: e.value,
                              });

                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              loadBinCard(
                                selectedCompany.value,
                                selectedStore.value,
                                selectedRack.value,
                                selectedPosition.value,
                                selectedLevel.value,
                                e.value ? e.value : 0
                              );
                            }}
                            value={{
                              value: selectedBin.value,
                              label: selectedBin.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right pl-1">
                      <label className="control-label">Bin Card: </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={binCardOption}
                            onChange={(e) => {
                              setSelectedBinCard({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedBinCard.value,
                              label: selectedBinCard.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div
                  className="form-group col-md-3 "
                  style={{ textAlign: "center" }}
                >
                  <button
                    type="button"
                    className="btn btn-info"
                    style={{ borderRadius: "4px" }}
                    onClick={Search}
                  >
                    <i className="fa fa-search"></i>
                  </button>
                  <button
                    style={{ borderRadius: "3px" }}
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-2">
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
          <div className="col-md-2"></div>
        </div>

        {data.items ? (
          <DataTable
            title="Store List"
            columns={columns}
            data={data.items}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={data.totalCount}
            paginationPerPage={countPerPage}
            // touchScrollEnabled={true}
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
        <br />
      </div>
    </Fragment>
  );
}

export default StoreEdit;
