import React, { useState, useEffect, useContext } from "react";
import DataTable from "react-data-table-component";
import ReportBaseURL from "src/axios/ReportUrl";
import { useHistory } from "react-router";
import { confirmAlert } from "react-confirm-alert";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
import { Button, Modal } from "react-bootstrap";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";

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

function HOSMV() {
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const globalValue = useContext(GlobalValue);

  const { register, control } = useForm({
    mode: "onTouched",
  });
  const countPerPage = 15;

  const [companyOption, setCompanyOption] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: 0,
  });

  const [buyerOption, setBuyerOption] = useState(null);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState(null);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [partOption, setPartOption] = useState(null);
  const [selectedPart, setSelectedPart] = useState({ label: "", value: 0 });

  const [page, setPage] = useState(1);
  const [value, setValue] = useState(0);
  const [hOSMVData, setHOSMVData] = useState("");
  const [isModalShow, setIsModalShow] = useState(false);
  const [masterId, setMasterId] = useState(0);
  const [hOSMVDetailsData, setHOSMVDetailsData] = useState([]);

  useEffect(() => {
    loadBuyer(0);
  }, []);

  useEffect(() => {
    loadHOSMV(false);
  }, [page]);

  const loadCompany = () => {
    instance
      .post(`Common/get_ho_company`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadBuyer = (companyId) => {
    instance
      .post(`Common/get_ho_buyer_by_company/${encodeURIComponent(companyId)}`)
      .then((res) => setBuyerOption(res.data.res));
  };
  const loadSeason = (buyerId) => {
    var companyId = selectedCompany.value ? selectedCompany.value : 0;
    instance
      .post(
        `Common/get_ho_season_by_buyer_company/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };
  const loadYear = (seasonId) => {
    var companyId = selectedCompany.value ? selectedCompany.value : 0;
    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    instance
      .post(
        `Common/get_ho_year_by_company_buyer_season/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setYearOption(res.data.res));
  };
  const loadStyle = (buyerId, yearId) => {
    var companyId = selectedCompany.value ? selectedCompany.value : 0;
    // var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    instance
      .post(
        `Common/get_ho_style_by_company_buyer_season_year/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(yearId)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadPart = (styleId) => {
    var companyId = selectedCompany.value ? selectedCompany.value : 0;
    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var yearId = selectedYear.value ? selectedYear.value : 0;
    instance
      .post(
        `Common/get_ho_part_by_company_buyer_season_year_style/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(yearId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => setPartOption(res.data.res));
  };

  const loadHOSMV = async (isReset) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedCompany.value && !isReset ? selectedCompany.value : 0;
    var param2 = selectedBuyer.value && !isReset ? selectedBuyer.value : 0;
    var param3 = selectedSeason.value && !isReset ? selectedSeason.value : 0;
    var param4 = selectedYear.value && !isReset ? selectedYear.value : 0;
    var param5 = selectedStyle.value && !isReset ? selectedStyle.value : 0;
    var param6 = selectedPart.value && !isReset ? selectedPart.value : 0;

    await instance
      .post(
        "StyleItem/GET_IE_HO_SMV_GRID/?param1=" +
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
        setHOSMVData(res.data.res);
      })
      .catch((err) => {
        setHOSMVData("");
      });
  };

  const handleOpenModal = (row) => {
    setMasterId(row.masterId);
    loadSMVDetails(row.masterId);
    setIsModalShow(true);
  };
  const handleCloseModal = () => {
    setMasterId(0);
    setIsModalShow(false);
    setHOSMVDetailsData([]);
  };

  const loadSMVDetails = (masterId) => {
    debugger;
    instance
      .post(
        `StyleItem/get_ho_smv_details_by_id/${encodeURIComponent(masterId)}`
      )
      .then((res) => {
        if (res.data.res) setHOSMVDetailsData(JSON.parse(res.data.res));
      });
  };

  const columns = [
    {
      name: "Company",
      selector: "companyName",
      sortable: true,
    },
    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
    },
    {
      name: "Season",
      selector: "seasonName",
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
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Part",
      selector: "partName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Version",
      selector: "versionNo",
      sortable: true,
      wrap: true,
    },
    {
      name: "SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },
    {
      name: "ManPower",
      selector: "lineMp",
      sortable: true,
      wrap: true,
    },
    {
      name: "Working Hour",
      selector: "targetWorkingHour",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Comments",
      selector: "styleComments",
      sortable: true,
      wrap: true,
    },
    {
      name: "Action",
      right: true,
      wrap: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm "
                onClick={() => {
                  handleOpenModal(row);
                }}
                type="button"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const columnsDetails = [
    {
      title: "Moq",
      field: "moq",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      title: "Efficiency",
      field: "efficiencyPercentage",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      title: "TenH",
      field: "tenH",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      title: "OneH",
      field: "oneH",
      sortable: true,
      wrap: true,
      grow: 2,
    },
  ];

  const resetAll = () => {
    // setSelectedCompany({ label: "", value: "" });
    // setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setYearOption([]);
    setSelectedYear({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPartOption([]);
    setSelectedPart({ label: "", value: "" });
    setHOSMVData("");
    loadHOSMV(true);
  };

  return (
    <>
      <div className="card">
        <div
          className="card-body"
          style={{
            backgroundColor: "#b6e2b6",
            paddingTop: "5px",
            paddingBottom: "0px",
          }}
        >
          <div className="form-row pt-2">
            {/* 
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Company:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={companyOption}
                          onChange={(e) => {
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setYearOption([]);
                            setSelectedYear({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPartOption([]);
                            setSelectedPart({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}

                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });
                          setYearOption([]);
                          setSelectedYear({ label: "", value: "" });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });
                          setPartOption([]);
                          setSelectedPart({ label: "", value: "" });
                          loadSeason(e.value);
                          loadStyle(e.value, 0);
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
                  <label className="col-md-4  control-label">Season:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            setYearOption([]);
                            setSelectedYear({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPartOption([]);
                            setSelectedPart({ label: "", value: "" });
                            loadYear(e.value);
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
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPartOption([]);
                            setSelectedPart({ label: "", value: "" });
                            loadStyle(selectedBuyer.value, e.value);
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

            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            // setPartOption([]);
                            // setSelectedPart({ label: "", value: "" });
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

            <div className="form-group col-md-4 d-flex justify-content-end">
              <button
                className="btn btn-info"
                style={{ height: "35px" }}
                onClick={() => {
                  setHOSMVData("");
                  loadHOSMV(false);
                }}
              >
                {" "}
                <i className="fa fa-search"> </i> Find
              </button>
              <button
                className="btn btn-danger"
                style={{ height: "35px" }}
                onClick={() => {
                  resetAll();
                }}
              >
                {" "}
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="card p-0 m-0">
        <div className="card-body pb-0mb-0">
          {!hOSMVData ? (
            <LoaderBar />
          ) : hOSMVData.totalCount < 1 ? (
            <div>No data found!</div>
          ) : (
            <DataTable
              // title="Sample Requisition List"
              title={false}
              columns={columns}
              data={hOSMVData.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={hOSMVData.totalCount}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          )}
        </div>
      </div>

      {/* ------------Modal------------------------------------ */}
      <Modal
        size="l"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>SMV Details</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          <div>
            <Grid container spacing={1}>
              <div className="col-lg-12">
                <MaterialTable
                  columns={columnsDetails}
                  icons={tableIcons}
                  data={hOSMVDetailsData}
                  options={{
                    filtering: false,
                    selection: false,
                    search: false,
                    showTitle: false,
                    toolbar: false,
                    paging: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,
                      width: 200,

                      fontSize: "11px",
                      textAlign: "center",
                      textTransform: "uppercase",
                      padding: "5px",
                    },
                    cellStyle: {
                      position: "sticky",
                      color: "#000000",
                      fontSize: "12px",
                      height: "15px",
                      padding: "1px",
                      textAlign: "center",
                      //fontWeight: "bolder",
                    },
                    rowStyle: {
                      fontSize: "14px",
                      border: "none",
                      height: "10px",
                      padding: "1px",
                    },
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </div>
            </Grid>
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
    </>
  );
}
export default HOSMV;
