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
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";

// require("./Customstyles.css");

function LaywiseCuttingList() {
  // const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [selectedSize, setSelectedSize] = useState([]);
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const globalValue = useContext(GlobalValue);

  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState({});

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [styleOption, setStyleOption] = useState([]);
  const [isShow, setIsShow] = useState(false);
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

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
                    "Laycutting/CreateUpdateMaster",
                    JSON.stringify(finaldata)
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
    loadFloorId();
  }, []);
  // }, [page]);

  //   const loadRequisitionNo = () => {
  //     return instance
  //       .post("Common/get_requisition_no")
  //       .then((res) => setReqOption(res.data.res));
  //   };

  const loadRequisitionNo = (value) => {
    //debugger;
    //var cutNo=value
    return instance
      .post(`Common/get_requisition_no/${
        encodeURIComponent(value)}`)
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
    history.push({
      pathname: "/LaywiseCutting/LaywiseCuttingEdit/" + id,
    });
  };

  const getGridList = async (byr, sgn, styl, reqno, floor) => {
    // setIsShow(false);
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
        "Laycutting/Cut_Lay_Prod_Search_Grid/?param1=" +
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
      .post(
        "ProductionAccounts/GetAllMasterDetails/?param1=" + param //data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

      const SendDataToHo = (masterId) => {
        debugger;
        if (masterId) {
          return instance
            .post(`Laycutting/get_consumption_Stock_data/${masterId}`)
           
        }
      };


  const columns = [
    {
      name: "Action",
      //  width: "60",
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <span style={{ fontSize: "10px" }}> Lay Input</span>
              {/* <i className="fa fa-edit">Lay Input</i> */}
            </button>
               <button
              className="btn btn-warning btn-sm rounded-0"
              onClick={() => SendDataToHo(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="send"
            >
              <span style={{ fontSize: "10px" }}> Send Kafka</span>
             
            </button>


            {/* <button className="btn btn-danger btn-sm rounded-0"
                          onClick={() => handleDelete(row)}
                        
                          type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i>
                          </button> */}
          </li>
        </ul>
      ),
      grow: 7,
    },
    { name: "Cut No", selector: "cutno", sortable: true, wrap: true, grow: 5 },
    { name: "ID", selector: "id", hide: 2000 },
    {
      name: "Company",
      selector: "companyName",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Floor",
      selector: "floorName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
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
      grow: 3,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Operation",
      selector: "operation",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "Po No", selector: "po", sortable: true, wrap: true, grow: 3 },
    // { name: "Length", selector: "length", width: "100px", sortable: true, wrap: true, grow: 3 },
    {
      name: "Width",
      selector: "width",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Lay QTY", selector: "layqty", width: "100px", sortable: true },
  ];

  const AddNew = () => {
    history.push("/LaywiseCutting/LaywiseCuttingCreate");
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  // const handleChangeBuyer = (value) => {
  //   setSelectedStyle({ label: "", value: "" });
  //   setStyleOption(null);

  //   var buyer = value;
  //   instance
  //     .post(`Common/buyerwiseseason/${buyer}`)
  //     .then((res) => setSeason(res.data.res));
  // };

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(`Laycutting/Get_cutting_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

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

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const resetForm = (e) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setSelectedFloorId({ label: "", value: "" });

    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
    getGridList(0, 0, 0, 0, 0);
    setData({});
    setIsShow(false);
  };

  //   const resetForm = (e) => {
  //     setSelectedReq({ label: "", value: "" });
  //     setSelectedBuyer({ label: "", value: "" });
  //     setStyleOption(null)
  //     setSelectedStyle({ label: "", value: "" });
  //     setSeason(null)
  //     setSelectedSeason({ label: "", value: "" });

  //     loadBuyerOptions();
  //     loadRequisitionNo();
  //     loadFloorId();
  //     setSelectedFloorId({ label: "", value: "" });
  //     getGridList(0,0,0,0);

  //   };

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
                      <label className="col-md-4  text-right">Season :</label>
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
              {/* <h2 className="mt-2 mb-2">Laywise Cutting List</h2> */}
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Process Bulletin List"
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
export default LaywiseCuttingList;
