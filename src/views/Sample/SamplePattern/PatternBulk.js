import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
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
import ReportBaseURL from "src/axios/ReportUrl";
import { parseInt } from "lodash";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { Button, Modal } from "react-bootstrap";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import TodaysWorkList from "./SampleComponents/TodaysWorkList";
import OverallList from "./SampleComponents/OverallList";
import PreviousPendingList from "./SampleComponents/PreviousPendingList";
import UpcomingList from "./SampleComponents/UpcomingList";
import LoaderBar from "src/reusable/LoaderBar";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}
function PatternSample() {
  const { control, reset } = useForm(
    {
      mode: "onTouched",
    }
  );
  const [value, setValue] = useState(0);
  const theme = useTheme();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    loadDataList(0, 1, newValue);
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [isModalShow, setIsModalShow] = useState(false);
  const [comment, setComment] = useState("");
  const [smpReqId, setSmpReqId] = useState(0);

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
  const [season, setSeason] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [page, setPage] = useState(1);
  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const [selectedRow, setSelectedRow] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState("");
  const countPerPage = 15;


  useEffect(() => {
    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
  }, []);


  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadRequisitionNo = (value) => {
    return instance
      .post(`Common/get_requisition_no/${encodeURIComponent(value)}`)
      .then((res) => setReqOption(res.data.res));
  };
  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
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

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };



  useEffect(() => {
    loadDataList(0, page, value);
  }, [page]);

  const loadDataList = async (isReset, pageNO, tabNo) => {
    var data = {
      skip: (pageNO - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedBuyer.value && isReset === 0 ? selectedBuyer.value : 0;
    var param2 = selectedSeason.value && isReset === 0 ? selectedSeason.value : 0;
    var param3 = selectedStyle.value && isReset === 0 ? selectedStyle.value : 0;
    var param4 = selectedReq.value && isReset === 0 ? selectedReq.value : 0;
    var param5 = selectedFloorId.value && isReset === 0 ? selectedFloorId.value : 0;
    var param6 = globalValue.userid;
    var param7 = tabNo;

    var param8 = "0";
    var param9 = "0";
    var param10 = "0";

    await instance
      .post(
        "MaterialsRequisition/SampleBulkPatternPendingListByParam/?param1=" +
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
        param7 +
        "&param8=" +
        param8 +
        "&param9=" +
        param9 +
        "&param10=" +
        param10,
        data
      )
      .then((res) => {

        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };


  const resetForm = () => {
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedFloorId({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });

    setData([]);
    loadDataList(1, 1, value);
  };

  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SampleRequisition/SampleRequisition.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + id;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleEdit = (row) => {
    history.push({ pathname: "/sample/bulk-pattern-make-edit/" + row.id + "/" + row.version });
  };


  const getCorrection = (reqId) => {
    instance
      .post(`MaterialsRequisition/get_Sample_Bulk_Pattern_Correction_Details_by_id/${encodeURIComponent(reqId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setComment(result[0].comment);
          if (result[0].documentUrl) setSelectedDoc({ data: "", url: result[0].documentUrl });
          instance.post(`MaterialsRequisition/DownloadBulkPatternCorrectionImageFromFtpServer/${encodeURIComponent(reqId)}/${encodeURIComponent(result[0].documentUrl)}`);
        }
      });
  };


  const closeModal = () => {
    setIsModalShow(false);
    setSelectedRow([]);
    setComment("");
    setSelectedDoc("");
  };

  const openModal = (row) => {
    setSelectedRow(row);
    getCorrection(row.id);
    setIsModalShow(true);
  }

  const columns = [
    {
      name: "Action",
      width: "220px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0 p-0">
          <li className="list-inline-item m-0 p-0">
            {row.version > 1 && value !== 3 && <button
              style={{
                borderRadius: "4px",
                fontSize: "10px",
              }}
              className="btn btn-primary btn-sm"
              onClick={() => {
                openModal(row);
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Add Flash Meeting Info"
            >
              <i className="fa fa-plus"></i>
            </button>}
            <button
              style={{
                borderRadius: "4px",
                color: "yellow",
                fontSize: "11px",
              }}
              className="btn btn-outline-info btn-sm"
              onClick={() => handleEdit(row)}
              type="button"
            > Make Pattern
            </button>

          </li>
        </ul>
      ),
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
    {
      name: "Type",
      width: "90px",
      selector: (row) =>
        <div style={{ backgroundColor: row.isSizeSet === 0 ? "#85c1e9" : "#d7bde2", padding: "5px", borderRadius: "5px" }}>
          {row.isSizeSet === 0 ? "Bulk" : "Size Set"}
        </div>
    },
    { name: "Version", width: "70px", selector: (row) => <div style={{ fontWeight: "bold", color: "green" }}>{"V-" + row.version}</div> },
    { name: "CUT. NO", selector: "cutno", sortable: true, wrap: true },
    { name: "Company", selector: "companyName", sortable: true, wrap: true },
    { name: "Floor", selector: "floorName", hide: 2000 },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true },
    {
      name: "Brand",
      selector: "brandname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Season", selector: "seasonName", sortable: true, wrap: true },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    { name: "Po No", selector: "po", sortable: true, wrap: true, grow: 3 },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "Width", selector: "width", hide: 2000 },
    {
      name: "Lay QTY",
      selector: "layqty",
      width: "100px",
      sortable: true,
      grow: 1,
    },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Marker Status",
      selector: "markerStatusName",
      // width: "100px",
      wrap: true,
      sortable: true,
      grow: 2,
    }
  ];


  return (
    <>
      <ToastLoad />

      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px", paddingBottom: "0px" }}
          >
            <div className="col-md-12">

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
                              setSelectedReq({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            onInputChange={(e, value) => {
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
                              setSelectedFloorId({
                                label: e.label,
                                value: e.value,
                              });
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
                      <label className="control-label ">Buyer:</label>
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
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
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
                <div className="form-group col-md-6 d-flex justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        setData([]);
                        loadDataList(0, 1, value);
                      }}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="form-row">
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab
              style={{
                backgroundColor: "#33a05e",
                fontWeight: "bolder",
                fontSize: "13px",
                color: "white",
              }}
              label="Todays Work List"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#FFA500",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Previous Pending List"
              {...a11yProps(1)}
            />
            <Tab
              style={{
                backgroundColor: "#abdbe3",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Upcoming List"
              {...a11yProps(2)}
            />
            <Tab
              style={{
                backgroundColor: "#2596be",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Overall List"
              {...a11yProps(3)}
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
          {data.items ? (
            <TodaysWorkList
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>

        <TabPanel
          value={value}
          index={1}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ? (
            <PreviousPendingList
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>

        <TabPanel
          value={value}
          index={2}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ? (
            <UpcomingList
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              page={page}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>

        <TabPanel
          value={value}
          index={3}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.items ? (
            <OverallList
              key={1}
              checkLengthForData={checkLengthForData}
              data={data}
              setPage={setPage}
              columns={columns}
            />
          ) : (
            <LoaderBar />
          )}
        </TabPanel>
      </div>




      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="l"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => closeModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>{`Cut NO ( ${selectedRow.cutno} )`}</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#b6e2b6" }}>
          <div className="col-lg-12 p-0">

            <div>
              <div className="form-group col-md-12 mt-3">
                <div className="row">
                  <div className="col-lg-2 text-right">
                    <label className="control-label required">
                      Comment :
                    </label>
                  </div>
                  <div className="col-lg-10">

                    <textarea
                      rows="4"
                      style={{
                        width: "100%",
                        borderRadius: "4px",
                        color: "black",
                      }}
                      value={comment}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-2 text-right">
                    <label className="control-label">
                      Doc :
                    </label>
                  </div>
                  <div className="form-group col-md-5 row">
                    {selectedDoc.url && !selectedDoc.data &&
                      <div>
                        <a
                          href={
                            selectedDoc.url
                              ? ImageBaseURL + "SampleImages/" + selectedDoc.url
                              : selectedDoc.url
                          }
                          download="Example-PDF-document"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <img
                            src={
                              selectedDoc.url
                                ? ImageBaseURL +
                                "SampleImages/" +
                                selectedDoc?.url
                                : selectedDoc?.url
                            }
                            alt={
                              selectedDoc.url
                                ? selectedDoc?.url
                                : selectedDoc?.data?.name
                            }
                            width="50"
                            height="50"
                            style={{ border: "2px solid black" }}
                          />
                        </a>
                      </div>}
                  </div>

                </div>
              </div>
            </div>

          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => closeModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Delivery Modal------------------------------------ */}


    </>
  );
}
export default PatternSample;
