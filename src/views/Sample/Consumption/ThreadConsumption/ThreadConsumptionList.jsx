import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import instance from "src/axios/axiosHeader";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import tableIcons from "src/views/table_mui/TableMui";

import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import Select from "react-select";

function ThreadConsumptionList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const AddNew = () => {
    history.push("/sample/thread-consumption-create");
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
  const [pendingListData, setPendingListData] = useState();
  const [pendingListDataOld, setPendingListDataOld] = useState();

  const [titleBuyer, setTitleBuyer] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleArticle, setTitleArticle] = useState("");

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
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  useEffect(() => {
    loadBuyer();
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : "0",
      selectedSeason.value ? selectedSeason.value : "0",
      selectedStyle.value ? selectedStyle.value : "0"
    );
    GetUserDeletepermission();
    handlePendingList();
  }, [page]);

  const handlePendingList = async () => {
    await instance
      .post("MaterialsReceive/get_ho_thread_notification")
      .then((res) => {
        if (JSON.parse(res.data.res).length > 0) {
          setPendingListData(JSON.parse(res.data.res));
          console.log(JSON.parse(res.data.res));
          setPendingListDataOld(JSON.parse(res.data.res));
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const onChangeStyleName = async (e) => {
    e.preventDefault();
    setTitleStyle(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.StyleName) {
          if (
            item.StyleName.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("rStyleeq").focus();
    }, 0);
  };

  const onChangeBuyerName = async (e) => {
    e.preventDefault();
    setTitleBuyer(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.BuyerName) {
          if (
            item.BuyerName.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("BuyerName").focus();
    }, 0);
  };

  const onChangeArticle = async (e) => {
    e.preventDefault();
    setTitleArticle(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.Article) {
          if (
            item.Article.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("Article").focus();
    }, 0);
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

  const { control } = useForm({
    mode: "onTouched",
  });

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
    return instance
      .post(
        `MaterialsReceive/get_consumption_style/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const getGridList = async (byr, sgn, styl) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = byr;
    var param2 = sgn;
    var param3 = styl;
    var param4 = "0";
    var param5 = "0";
    var param6 = "0";

    await instance
      .post(
        "MaterialsReceive/GirdThreadConsumption/?param1=" +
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
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListForReset = async () => {
    var data = {
      skip: 1,
      take: 15,
    };

    var param1 = "0";
    var param2 = "0";
    var param3 = "0";
    var param4 = "0";
    var param5 = "0";
    var param6 = "0";

    await instance
      .post(
        "MaterialsReceive/GirdThreadConsumption/?param1=" +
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
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/sample/thread-consumption-edit/" + id,
    });
  };
  const columnsPendingList = [
    {
      name: "Request On",
      selector: "RequestOn",
      title: "RequestOn",
      sortable: true,
      wrap: true,
    },
    {
      // name: "BuyerName",
      name: (
        <div>
          Buyer Name
          <input
            id="BuyerName"
            type="text"
            placeholder="Search..."
            value={titleBuyer}
            onChange={(e) => onChangeBuyerName(e)}
            style={{ width: "80%", color: "Black" }}
            //  autoFocus={true}
          />
        </div>
      ),
      selector: "BuyerName",
      title: "BuyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Year",
      selector: "Year",
      title: "Year",
      sortable: true,
      wrap: true,
    },
    {
      name: "SeasonName",
      selector: "SeasonName",
      title: "SeasonName",
      sortable: true,
      wrap: true,
    },
    {
      // name: "StyleName",
      name: (
        <div>
          Style Name
          <input
            id="rStyleeq"
            type="text"
            placeholder="Search..."
            value={titleStyle}
            onChange={(e) => onChangeStyleName(e)}
            style={{ width: "80%", color: "Black" }}
            // autoFocus={true}
          />
        </div>
      ),
      selector: "StyleName",
      title: "StyleName",
      //   sortable: true,
      wrap: true,
    },
    {
      name: (
        <div>
          Article
          <input
            id="Article"
            type="text"
            placeholder="Search..."
            value={titleArticle}
            onChange={(e) => onChangeArticle(e)}
            style={{ width: "80%", color: "Black" }}
            //   autoFocus={true}
          />
        </div>
      ),
      selector: "Article",
      title: "Article",
      // sortable: true,
      wrap: true,
    },
    {
      name: "Color",
      selector: "Color",
      title: "Color",
      sortable: true,
      wrap: true,
    },
    {
      name: "Model",
      selector: "Model",
      title: "Model",
      sortable: true,
      wrap: true,
    },
    {
      name: "OrderQty",
      selector: "OrderQty",
      title: "OrderQty",
      sortable: true,
      wrap: true,
    },
    {
      name: "OrderType",
      selector: "OrderType",
      title: "OrderType",
      sortable: true,
      wrap: true,
    },
  ];
  const handleDelete = (row) => {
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
                    "MaterialsReceive/SampleThreadConsumptionDelete",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          selectedBuyer.value ? selectedBuyer.value : "0",
                          selectedSeason.value ? selectedSeason.value : "0",
                          selectedStyle.value ? selectedStyle.value : "0"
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

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setData([]);
    getGridListForReset();
  };

  var columns = [
    {
      name: "Consumption Stage",
      selector: "consumptionstage",
      wrap: true,
    },
    {
      name: "buyer",
      selector: "buyername",
      wrap: true,
    },
    {
      name: "season",
      selector: "seasonname",
      wrap: true,
    },
    {
      name: "style",
      selector: "stylename",
      wrap: true,
    },
    {
      name: "Color",
      selector: "colorname",
      wrap: true,
    },
    {
      name: "Model",
      selector: "model",
      wrap: true,
    },
    {
      name: "Gmt Type",
      selector: "gmttypename",
      wrap: true,
    },
    {
      name: "Sample Type",
      selector: "sampletype",
      wrap: true,
    },
    {
      name: "Size",
      selector: "sizename",
      wrap: true,
    },
    {
      name: "ACTION",
      right: true,
      width: "15%",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              onClick={() => handleEdit(row.id)}
              type="button"
              className="btn btn-outline-primary btn-md"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true ? (
              <button
                className="btn btn-outline-danger btn-md"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                disabled="true"
                className="btn btn-outline-danger btn-md"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{
            backgroundColor: "#b6e2b6",
            paddingTop: "0px",
            paddingBottom: "initial",
            marginTop: "-15px",
          }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Buyer:</label>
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
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });

                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });
                          handleChangeBuyer(e.value);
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
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            loadStyle(selectedBuyer.value, e.value);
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
                  <label className="control-label  required">Style:</label>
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
                        options={styleOption}
                        onChange={(val) => {
                          setSelectedStyle({
                            label: val.label,
                            value: val.value,
                          });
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
            <div className="form-group col-md-3 pull-left">
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-info ml-3"
                // onClick={resetForm}
                onClick={() => {
                  getGridList(
                    selectedBuyer.value ? selectedBuyer.value : "0",
                    selectedSeason.value ? selectedSeason.value : "0",
                    selectedStyle.value ? selectedStyle.value : "0"
                  );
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
      <DataTable
        title="Pending List"
        columns={columnsPendingList}
        data={pendingListData}
        fixedHeader
        fixedHeaderScrollHeight="200px"
        highlightOnHover
        customStyles={customStyles}
        paginationComponentOptions={{
          noRowsPerPage: true,
        }}
      />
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
export default ThreadConsumptionList;
