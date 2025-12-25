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
import { Button, Modal } from "react-bootstrap";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function SampleBulkDataCollectList() {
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
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);
  const [isModalShow, setIsModalShow] = useState(false);
  const [sampleBulkDetails, setSampleBulkDetails] = useState([]);
  const [requisition, setRequisition] = useState();

  const columns = [
    {
      name: "Action",
      width: "130px",
      center: true,
      selector: (row) => (
        <ul className="list-inline mb-0" style={{ marginBottom: 0 }}>
          <li className="list-inline-item" style={{ marginRight: "2px" }}>
            <button
              disabled={row.isCancelRequested > 0}
              className="btn btn-success px-2 py-1 rounded"
              onClick={() =>
                history.push(`/sample/sample-bulk-data-to-req-create/${row.id}`)
              }
              type="button"
              title="Create Production Requisition"
            >
              <i className="fa fa-edit" />
            </button>
            <button
              disabled={row.isCancelRequested > 0}
              className="btn btn-info px-2 py-1 rounded"
              onClick={() => handleOpenModal(row)}
              type="button"
              title="Details"
            >
              <i className="fa fa-list-ul" />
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
      name: "Year",
      selector: "year",
      sortable: true,
      wrap: true,
    },
    {
      name: "QTY",
      selector: "qty",
      sortable: true,
      wrap: true,
    },
  ];

  const columnsSizeDetails = [
    {
      title: "Buyer",
      field: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Year",
      field: "yearName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Season",
      field: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Style",
      field: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Sample Type",
      field: "sampleType",
      sortable: true,
      wrap: true,
    },
    {
      title: "Color",
      field: "color",
      sortable: true,
    },
    {
      title: "Color Code",
      field: "colorCode",
      sortable: true,
    },
    {
      title: "Size",
      field: "sizeName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Destination Port",
      field: "destPortName",
      sortable: true,
      wrap: true,
    },
    {
      title: "Req Qty",
      field: "qty",
      sortable: true,
      wrap: true,
    },
    {
      title: "Del Req Qty",
      field: "delReqQty",
      sortable: true,
      wrap: true,
    },
  ];
  const loadReqOptions = (text) => {
    instance
      .post(
        `MerchantSample/get_sample_bulk_data_reqno/${encodeURIComponent(
          text || "0"
        )}`
      )
      .then((res) => {
        setReqOption(res.data.res);
      });
  };

  const loadBuyerOptions = () => {
    instance
      .post("MerchantSample/get_sample_bulk_data_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadYearOptions = (buyerId) => {
    instance
      .post(
        `MerchantSample/get_sample_bulk_data_year/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => setYearOption(res.data.res));
  };

  const loadSeasonOptions = (yearId) => {
    instance
      .post(
        `MerchantSample/get_sample_bulk_data_season/${encodeURIComponent(
          selectedBuyer.value || "0"
        )}/${encodeURIComponent(yearId)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadReqOptions();
    loadBuyerOptions();
    GetUserDeletepermission();
  }, []);

  useEffect(() => {
    loadDataList(false);
  }, [page]);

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

  const handleOpenModal = (row) => {
    setIsModalShow(true);
    SampleBulkDataCollectList(row.id);
    setRequisition(row);
  };

  const handleCloseModal = () => {
    setSampleBulkDetails([]);
    setIsModalShow(false);
  };

  const SampleBulkDataCollectList = (ReqId) => {
    instance
      .post(
        `MerchantSample/get_merchant_sample_bulk_data_collect_details/${encodeURIComponent(
          ReqId
        )}`
      )
      .then((res) => {
        var v = JSON.parse(res.data.res);
        if (v) setSampleBulkDetails(v);
      });
  };

  const loadDataList = async (isReset) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };
    var param1 = "0";
    var param2 = !isReset && selectedReq.value ? selectedReq.value : "0";
    var param3 = !isReset && selectedBuyer.value ? selectedBuyer.value : "0";
    var param4 = !isReset && selectedYear.value ? selectedYear.value : "0";
    var param5 = !isReset && selectedSeason.value ? selectedSeason.value : "0";
    var param6 = "0";
    await instance
      .post(
        "MerchantSample/SampleMerchentBulkDataCollectGrid/?param1=" +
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
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setYearOption([]);
    setSelectedYear({ label: "", value: 0 });
    loadDataList(true);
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
                          setSelectedReq({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedYear({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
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
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedYear({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          loadYearOptions(e.value);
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
                  <label className="col-md-4  control-label">Year :</label>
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
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSeason({ label: "", value: 0 });
                            loadSeasonOptions(e.value);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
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
          </div>
          <div className="form-row col-md-1">
            <div className="form-group col-md-12 m-0 p-0">
              <div className="pull-right m-0 p-0 pr-4">
                <button
                  type="button"
                  className="btn btn-info p-2 rounded"
                  onClick={() => {
                    loadDataList(false);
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
        )}
        <br />
      </div>

      {/* ------------ Modal------------------------------------ */}
      <Modal
        size="xl"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <b>{"REQ : " + requisition?.requisitionno}</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "0px", paddingTop: "0px" }}>
          <div>
            <MaterialTable
              title="Details"
              columns={columnsSizeDetails}
              data={sampleBulkDetails}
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
          </Button>{" "}
          {/* <Button
            disabled={requisition?.isCancelRequested > 0}
            Button
            variant="success"
            onClick={() =>
              SampleBulkDataCollectList("Partial", requisition?.id)
            }
            style={{ borderRadius: "4px" }}
          >
            Save
          </Button> */}
        </Modal.Footer>
      </Modal>
      {/* ------------End Modal------------------------------------ */}
    </>
  );
}
export default SampleBulkDataCollectList;
