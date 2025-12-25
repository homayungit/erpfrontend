import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import { useTheme } from "@material-ui/core/styles";
import Select from "react-select";
import { Button, Modal } from "react-bootstrap";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import LoaderBar from "src/reusable/LoaderBar";

function SampleCancelPlanningApprove() {
  const theme = useTheme();
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const customStyles = {
    title: {
      style: {
        fontSize: "14px",
        paddingLeft: "1px",
        paddinRight: "0px",
      },
    },
    rows: {
      style: {
        minHeight: "38px",
        paddingLeft: "10px",
        paddinRight: "0px",
      },
    },
    headCells: {
      style: {
        paddingLeft: "10px",
        paddinRight: "0px",
        fontSize: "11px",
        fontWeight: "250",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        paddingLeft: "0px",
        paddinRight: "0px",
        fontSize: "12px",
      },
    },
  };
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [reqDate, setReqDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);
  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);
  const [isModalShow, setIsModalShow] = useState(false);
  const [sizeDetails, setSizeDetails] = useState([]);
  const [requisition, setRequisition] = useState({});
  const [value, setValue] = useState(0);

  const [isApproveModalShow, setIsApproveModalShow] = useState(false);

  const columns = [
    {
      name: "Sample Cancel",
      width: "170px",
      center: true,
      selector: (row) => (
        <ul className="list-inline mb-0" style={{ marginBottom: 0 }}>
          <li className="list-inline-item m-0">
            <button
              disabled={row.isApprovedPlanning > 0}
              className="btn btn-info px-2 py-1 rounded"
              onClick={() => handleOpenApproveModal(row)}
              type="button"
              title="Approve"
            >
              Approve
            </button>
          </li>

          <li className="list-inline-item m-0">
            <button
              className="btn btn-warning px-2 py-1 rounded"
              onClick={() => handleOpenModal(row)}
              type="button"
              title="Size Details"
            >
              Size Details
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
    },
    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
    },
    {
      name: "Material Date",
      selector: (row) => row.materialdate,
      sortable: true,
      wrap: true,
      cell: (row) => {
        if (!row.materialdate) return "";
        const d = new Date(row.materialdate);
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        return `${day}-${month}-${year}`;
      },
    },

    {
      name: "Delivery Date",
      selector: "buyerdate",
      title: "Buyer Delivery Date",
      sortable: true,
      wrap: true,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      width: "70px",
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
      wrap: true,
    },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
    },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
    },

    {
      name: "SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "Job ?",
      selector: (rowData) =>
        rowData.isjobdone != 0 ? (
          <div
            style={{
              color: "blue",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Done
          </div>
        ) : (
          <div
            style={{
              color: "Red",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Not Done
          </div>
        ),
    },
    {
      name: "Cancel Type",
      selector: (row) => (
        <div style={{ fontWeight: "bold" }}>{row.cancelType}</div>
      ),
      sortable: true,
      width: "70px",
    },
  ];

  const columnsSizeDetails = [
    {
      title: "Style Type",
      field: "styleType",
      sortable: true,
      wrap: true,
    },
    {
      title: "Gmt Type",
      field: "gmtType",
      sortable: true,
      wrap: true,
    },
    {
      title: "Model",
      field: "model",
      sortable: true,
      wrap: true,
    },
    {
      title: "Color",
      field: "color",
      sortable: true,
      wrap: true,
    },
    {
      title: "Size",
      field: "size",
      sortable: true,
      wrap: true,
    },
    {
      title: "Smv",
      field: "smv",
      sortable: true,
      width: "20px",
    },
    {
      title: "Qty",
      field: "qty",
      sortable: true,
      wrap: true,
    },
    {
      title: "New Qty",
      render: (row) => {
        return (
          <input
            disabled
            type="number"
            style={inputStyle}
            value={row.newQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              setSizeDetails(
                sizeDetails.map((v) =>
                  v.id === row.id
                    ? { ...v, newQty: parseInt(e.target.value) }
                    : v
                )
              );
            }}
          />
        );
      },
    },
  ];
  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    var d = date || 0;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          val
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    loadReqOptions();
  }, []);

  const handleOpenModal = (row) => {
    setIsModalShow(true);
    getSampleSizeDetails(row.id);
    setRequisition(row);
  };

  const handleCloseModal = () => {
    setIsModalShow(false);
    setSizeDetails([]);
    setRequisition("");
  };

  const handleOpenApproveModal = (row) => {
    setIsApproveModalShow(true);
    setRequisition(row);
  };

  const handleCloseApproveModal = () => {
    setIsApproveModalShow(false);
    setRequisition("");
  };
  const SampleCancelApprove = () => {
    setIsApproveModalShow(false);
    instance
      .post(
        `MerchantSample/sample_cancel_approve/${encodeURIComponent(
          "PlanningApprove"
        )}/${encodeURIComponent(requisition.id)}/${encodeURIComponent(
          globalValue.userid
        )}`
      )
      .then((res) => {
        if (parseInt(res.data.res) > 0) {
          toast.success("Approved Successfully !");
          setRequisition("");
          loadDataList(false, value);
        } else {
          toast.error("Failed To Approve !");
        }
      });
  };
  const getSampleSizeDetails = (ReqId) => {
    instance
      .post(
        `MerchantSample/get_merchant_sample_size_details/${encodeURIComponent(
          ReqId
        )}`
      )
      .then((res) => {
        var v = JSON.parse(res.data.res);
        if (v) setSizeDetails(v);
      });
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData({});
    loadDataList(true, newValue);
  };

  useEffect(() => {
    loadDataList(false, value);
  }, [page]);

  const loadDataList = async (isReset, tabNo) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };
    var param1 = "PlanningApprove";
    var param2 = !isReset && selectedReq.value ? selectedReq.value : "0";
    var param3 = !isReset && selectedBuyer.value ? selectedBuyer.value : "0";
    var param4 = !isReset && selectedSeason.value ? selectedSeason.value : "0";
    var param5 = !isReset && selectedStyle.value ? selectedStyle.value : "0";
    var param6 = tabNo;

    await instance
      .post(
        "MerchantSample/SampleRequisitionPlanningApprovalForCancel/?param1=" +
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
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const resetForm = () => {
    setReqDate("");
    setFromDate("");
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    loadDataList(true, value);
  };

  return (
    <>
      <ToastLoad />
      <div>
        <div
          className="form-row col-md-12 card-body p-0 pt-2 mb-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-row col-md-11">
            <div className="form-group col-md-2 m-0 p-0">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req No:</label>
                </div>
                <div className="col-md-8 pl-0 m-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={reqOption}
                        onChange={(e) => {
                          // handleChangeBuyer(e.value);
                          setSelectedReq({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        value={{
                          value: selectedReq.value,
                          label: selectedReq.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2 m-0 p-0">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer:</label>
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
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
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
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2 m-0 p-0">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season:</label>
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
                            handleChangeSeason(e.value);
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
            <div className="form-group col-md-2 m-0 p-0">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style :</label>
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
          </div>
          <div className="form-row col-md-1">
            <div className="form-group col-md-12 m-0 p-0">
              <div className="pull-right m-0 p-0 pr-4">
                <button
                  type="button"
                  className="btn btn-info p-2 rounded"
                  onClick={() => {
                    loadDataList(false, value);
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger p-2 rounded"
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
                label="Pending"
                {...a11yProps(0)}
              />
              <Tab
                style={{
                  backgroundColor: "#FFA500",
                  fontWeight: "bolder",
                  fontSize: "13px",
                }}
                label="Approved"
                {...a11yProps(1)}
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
              <DataTable
                title="Sample Requisition List"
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
              <DataTable
                title="Sample Requisition List"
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
            ) : (
              <LoaderBar />
            )}
          </TabPanel>
        </div>
        {/* 
        {checkLengthForData > 0 ? (
          <DataTable
            title="Sample Requisition List"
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
        ) : (
          <h3
            className="control-label text-center bg bg-info"
            style={{
              padding: "15px",
              color: "#fff",
              fontWeight: "bold",
            }}
          >
            No Data Found !!
          </h3>
        )} */}
        <br />
      </div>

      {/* ------------ Modal------------------------------------ */}
      <Modal
        size="lg"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>{requisition?.requisitionno}</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          <div>
            <MaterialTable
              title="Size Details"
              columns={columnsSizeDetails}
              data={sizeDetails}
              icons={tableIcons}
              options={{
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#066791",
                  color: "#fff",
                  fontSize: "10px",
                  padding: "0px 15px 0px",
                },
                cellStyle: {
                  padding: "0px 15px 0px",
                },
                maxBodyHeight: "300px",
              }}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Modal------------------------------------ */}

      {/* ------------ PENDING APPROVAL------------------------------------ */}
      <Modal
        size="sm"
        show={isApproveModalShow}
        onHide={() => handleCloseApproveModal()}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>{requisition?.requisitionno}</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <b>Are You Sure To Approve !</b>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseApproveModal()}
            style={{ borderRadius: "4px" }}
          >
            No
          </Button>{" "}
          <Button
            disabled={requisition?.isCancelRequested > 0}
            Button
            variant="success"
            onClick={() => SampleCancelApprove()}
            style={{ borderRadius: "4px" }}
          >
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------PENDING APPROVAL------------------------------------ */}
    </>
  );
}
export default SampleCancelPlanningApprove;
