import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";

// require("./Customstyles.css");

function MarkerRatioRequisitionList() {
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [isShow, setIsShow] = useState(false);
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const globalValue = useContext(GlobalValue);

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

  // const [page, setPage] = useState(1);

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
                instance
                  .post(
                    "Laycutting/DeleteProdMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(0, 0, 0, 0, 0);
                      }, 1200);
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
    debugger;
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyle.value ? selectedStyle.value : 0,
      selectedReq.value ? selectedReq.value : 0,
      selectedFloorId.value ? selectedFloorId.value : 0
    );

    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
    GetUserDeletepermission();
  }, []);
  // }, [page]);

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(`Laycutting/Get_cutting_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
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

  // function resetForm2(e) {
  //   e.preventDefault();

  //   setSelectedStyle([]);

  //   setSelectedBuyer([]);
  //   setSelectedSeason({ label: "", value: "" });
  //   setSelectedColor({ label: "", value: "" });

  //   getGridList(0, 0, 0, 0, 0);
  // }

  const handleEdit = (id) => {
    history.push({
      pathname: "/marker-ratio/requisition-edit/" + id,
    });
  };

  const handleNewCut = (id) => {
    // history.push({
    //     pathname: "/marker-ratio/requisition-newcut/" + id,
    // });
    let path = `/marker-ratio/requisition-newcut/` + id;
    history.push(path);
  };

  const [data, setData] = useState({});

  const getGridList = async (byr, sgn, styl, reqno, floor) => {
    setData([]);
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    debugger;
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
    // var param4 = globalValue.userid;
    await instance
      // .post("Planning_unit/pp_job_Grid", data)
      .post(
        "Laycutting/Cut_Lay_Prod_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5
        // data
      )
      .then((res) => {
        setData(res.data.res);
        setIsShow(true);
      })
      .catch((err) => {
        setData({});
      });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadRequisitionNo = (value) => {
    //debugger;
    //var cutNo=value
    return instance
      .post(`Common/get_requisition_no/${
        encodeURIComponent(value)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  // const handleChangeBuyer = (value) => {
  //   setSelectedStyle({ label: "", value: "" });
  //   setStyleOption(null);

  //   var buyer = value;
  //   instance
  //     .post(`Common/buyerwiseseason/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(`Laycutting/GetCuttingBuyerWiseSeason/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(brandId)}`)
      .then((res) => setSeason(res.data.res));
  };

  // const loadStyleOptions = (val) => {
  //   return instance
  //     .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${val}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedBrand.value)}/${
              encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const resetForm = (e) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSelectedReq({ label: "", value: "" });
    setSelectedFloorId({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
    getGridList(0, 0, 0, 0, 0);
    setIsShow(false);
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

  // const countPerPage = 15;
  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    instance
      .post("ProductionAccounts/GetAllMasterDetails/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const columns = [
    {
      name: "Action",
      right: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleNewCut(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <span style={{ fontSize: "12px" }}>New Cut</span>
            </button>

            <button
              // disabled={row.isapproved == 1 ? true : false}
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {/* </li> */}
            {/* <li className="list-inline-item"> */}
            {isdeletePermit === true && (
              <button
                disabled={row.isapproved == 1 ? true : false}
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
      grow: 8,
    },
    { name: "ID", selector: "id", hide: 2000 },
    //{ name: "ID", selector: "id",wrap: true, grow: 2},
    { name: "CUT. NO", selector: "cutno", sortable: true, wrap: true, grow: 2 },
    {
      name: "Company",
      selector: "companyName",
      width: "80px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Floor", selector: "floorName" },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 3 },
    {
      name: "Brand",
      selector: "brandname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
      width: "80px",
      grow: 2,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    // {
    //   name: "Operation",
    //   selector: "operation",
    //   sortable: true,
    //   wrap: true,
    //   grow: 2,
    // },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "PO No", selector: "po", sortable: true, wrap: true, grow: 3 },
    // { name: "Length", selector: "length", width: "100px", sortable: true, wrap: true, grow: 3 },

    {
      name: "Width",
      selector: "width",
      width: "100px",
      hide: 2000,
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Lay QTY", selector: "layqty", width: "100px", sortable: true },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      wrap: true,
      sortable: true,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      wrap: true,
      sortable: true,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      width: "50px",
      wrap: true,
      sortable: true,
    },
    {
      name: "Marker Status",
      selector: "markerStatusName",
      // width: "55px",
      wrap: true,
      sortable: true,
    },

    {
      name: "Approved",
      selector: (row) =>
        row.isapproved === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Approved"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Approved Yet"
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
  ];

  const AddNew = () => {
    history.push("/marker-ratio/requisition-create");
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
                    <label className="control-label">CUT. NO:</label>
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
                            // getGridList(0, 0, 0, e.value, 0);
                            // setSizeOption(null);

                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
                            // setFloorItemOption([]);
                            setSelectedFloorId({ label: "", value: "" });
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
                            // setBuyerOption();
                            // setSelectedBuyer({ label: "", value: "" });
                            // setSeason([]);
                            // setSelectedSeason({ label: "", value: "" });
                            // setStyleOption([]);
                            // setSelectedStyle({ label: "", value: "" });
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
                            // getGridList(e.value, 0, 0, selectedReq.value, 0);
                            // setSizeOption(null);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            // loadBrand(e.value);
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

                            setSelectedPo([]);
                            setPoOption(null);
                            setColorOption([]);
                            setSelectedColor([]);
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

              {/* <div className="form-group col-md-2">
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
              </div> */}
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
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
                              //   selectedReq.value,
                              //   0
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
                              //   selectedReq.value,
                              //   0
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
              <div className="form-row-group col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-info"
                    onClick={() => {
                      getGridList(
                        selectedBuyer.value ? selectedBuyer.value : 0,
                        selectedSeason.value ? selectedSeason.value : 0,
                        selectedStyle.value ? selectedStyle.value : 0,
                        selectedReq.value ? selectedReq.value : 0,
                        selectedFloorId.value ? selectedFloorId.value : 0
                      );
                    }}
                  >
                    <i className="fa fa-search">{/* Find */}</i>
                  </button>
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-danger"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat">{/* Reset */}</i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div
          className="col-md-2"
          style={{ marginTop: "-10px", marginBottom: "-10px" }}
        >
          <button
            style={{ borderRadius: "4px" }}
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
        <ToastLoad />

        {isShow ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "15px" }}
            >
              {/* <h2 className="mt-2 mb-2">Marker Ratio Requisition List</h2> */}
              <Grid container spacing={1}>
                <Grid item xs={12} style={{ borderRadius: "8px" }}>
                  <DataTable
                    style={{ overflow: "auto" }}
                    title="Marker Ratio Requisition List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    // pagination
                    // paginationServer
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
export default MarkerRatioRequisitionList;
