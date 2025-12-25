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
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ReportBaseURL from "src/axios/ReportUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}


function MarkerRatioList() {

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

  const theme = useTheme();
  const history = useHistory();
  const [page, setPage] = useState(1);
  const [selectedSize, setSelectedSize] = useState([]);

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [data, setData] = useState({});
  const [isShow, setIsShow] = useState(false);
  const countPerPage = 15;

  const globalValue = useContext(GlobalValue);

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [value, setValue] = useState(0);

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
    getGridList(false, value, 1)
    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
  }, []);


  const handleChange = (event, newValue) => {
    setValue(newValue);
    setData({});
    getGridList(false, newValue, 1)
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/MarkerRatioEntry/MarkerRatioCreate/" + id,
    });
  };

  const getGridList = async (isReset, tabNo, pageNo) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    var param1 = !isReset && selectedBuyer.value ? selectedBuyer.value : "0";
    var param2 = !isReset && selectedSeason.value ? selectedSeason.value : "0";
    var param3 = !isReset && selectedStyle.value ? selectedStyle.value : "0";
    var param4 = !isReset && selectedReq.value ? selectedReq.value : "0";
    var param5 = !isReset && selectedFloorId.value ? selectedFloorId.value : "0";
    var param6 = tabNo;

    var fnName = "";
    if (tabNo === 0) fnName = "Cut_Lay_Prod_Ratio_Grid";
    else fnName = "Cut_Lay_Prod_Need_Correction_And_Complete_Grid";

    await instance
      .post(
        "Laycutting/" + fnName + "/?param1=" +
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
        param6
        , data
      )
      .then((res) => {
        setData(res.data.res);
        setIsShow(true);
      })
      .catch((err) => {
        setData({});
      });
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  // const getGridList = async () => {
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };

  //     await instance
  //         .post("Laycutting/Cut_Lay_Prod_Grid", data)
  //         .then((res) => {
  //             setData(res.data.res);
  //         })
  //         .catch((err) => {
  //             setData({});
  //         });
  // };


  const columns = [
    {
      name: "Action",
      width: "180px",
      center: true,
      selector: (row) => (
        <ul className="list-inline mt-1 mb-1 ml-0 mr-0 p-0">
          <li className="list-inline-item m-0 p-0">
            <button
              className="btn btn-success rounded-2 p-2"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            > Marker Info
            </button>
            {//row.qrCode &&
              value === 2 &&
              <button
                className="btn btn-warning rounded-2 p-2 text-dark"
                onClick={() => generateSticker(row.id, row.qrCode)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Sticker"
              > Sticker
              </button>}
          </li>
        </ul>
      ),
    },
    {
      name: "CUT. NO",
      selector: "cutno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Company",
      selector: "companyName",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Floor", selector: "floorName", hide: 2000 },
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
      width: "80px",
      wrap: true,
      grow: 1,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      width: "80px",
      wrap: true,
      grow: 1,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Po No", selector: "po", sortable: true, wrap: true, grow: 3 },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "Table No", selector: "tableno", width: "100px", hide: 2000 },
    {
      name: "Length",
      selector: "length",
      width: "70px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Width",
      selector: "width",
      width: "90px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Lay QTY",
      selector: "layqty",
      width: "80px",
      sortable: true,
      grow: 1,
    },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      grow: 3,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      width: "100px",
      sortable: true,
      grow: 3,
    },
    {
      name: "Marker Status",
      selector: "markerStatusName",
      width: "100px",
      sortable: true,
      grow: 2,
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
    getGridList(true, value, 1);
    setIsShow(false);
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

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

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(`Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(`Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(buyer)}/${encodeURIComponent(brandId)}`)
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

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };


  const generateSticker = (CutId, QrCode) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Cutting/MarkerSticker/MarkerSticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&CutId=" +
      CutId +
      "&QrCode=" +
      QrCode;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };


  // const loadStyleOptions = (val) => {
  //   return instance
  //     .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${val}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };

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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={reqOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // getGridList(0, 0, 0, e.value);
                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            // handleChangeBuyer(e.value);
                            // getGridList(e.value, 0, 0, selectedReq.value);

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

                            handleChangeBrand(e.value);

                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });

                            // handleChangeBrand(e.value);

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
              <div className="form-group col-md-6 ">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      getGridList(false, value, 1);
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    style={{ borderRadius: "4px" }}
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

      {/* <div>
        <ToastLoad />
        {isShow ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Pending Marker List"
                    columns={columns}
                    data={data.items.sort((a, b) => (a["id"] > b["id"] ? -1 : 1))}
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
      </div> */}


      <div className="form-row">
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            // variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab
              label="Pending"
              {...a11yProps(0)}
            />
            <Tab
              label="Need Correction"
              {...a11yProps(1)}
            />
            <Tab
              label="Done"
              {...a11yProps(2)}
            />
          </Tabs>

        </AppBar>

        <TabPanel
          value={value}
          index={0}
          dir={theme.direction}
          overflowy="hidden"
          style={{ width: "100%" }}
        >
          {data.items ?
            <DataTable
              title="Pending Marker List"
              columns={columns}
              data={data.items.sort((a, b) => (a["id"] > b["id"] ? -1 : 1))}
              highlightOnHover
              customStyles={customStyles}
              noHeader={true}
            /> : <LoaderBar />
          }
        </TabPanel>

        <TabPanel
          value={value}
          index={1}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ?
            <DataTable
              title="Pending Marker List"
              columns={columns}
              data={data.items.sort((a, b) => (a["id"] > b["id"] ? -1 : 1))}
              highlightOnHover
              customStyles={customStyles}
              noHeader={true}
            /> : <LoaderBar />
          }
        </TabPanel>
        <TabPanel
          value={value}
          index={2}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ?
            <DataTable
              title="Pending Marker List"
              columns={columns}
              data={data.items.sort((a, b) => (a["id"] > b["id"] ? -1 : 1))}
              highlightOnHover
              customStyles={customStyles}
              noHeader={true}
            /> : <LoaderBar />
          }
        </TabPanel>
      </div>
    </>
  );
}
export default MarkerRatioList;
