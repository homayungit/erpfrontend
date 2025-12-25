import React, { useEffect, useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import instance from "src/axios/axiosHeader";
import { Controller, useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import ImageBaseURL from "src/axios/ImageUrl";
import MaterialTable from "material-table";
import { toast } from "react-toastify";
import DataTable from "react-data-table-component";
import { Button, Modal } from "react-bootstrap";

function StyleTechPackList() {
  const { register, control } = useForm({ mode: "onTouched" });

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "35px",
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
  const [data, setData] = useState({});
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [detailsList, setDetailsList] = useState([]);
  const [isModalShow, setIsModalShow] = useState(false);
  const countPerPage = 18;
  const [page, setPage] = useState(1);
  const columns = [
    {
      name: "Buyer",
      selector: "buyerName",
      width: "250px",
      center: true,
    },
    {
      name: "Year",
      selector: "yearName",
      width: "80px",
      center: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      grow: 1,
      center: true,
    },
    {
      name: "Style",
      selector: "styleName",
      grow: 1,
      center: true,
    },
    {
      name: "Details",
      selector: (row) => (
        <button
          className="btn btn-info p-2 rounded"
          onClick={() => {
            handleOpenModal(row);
          }}
        >
          <i className="fa fa-list-ul" />
        </button>
      ),
      center: true,
    },
  ];

  var detailsColumns = [
    { title: "id", field: "id", hidden: true },
    { title: "Version", field: "version", width: "80px" },
    { title: "Revise Date", field: "reviseDateTime", width: "150px" },
    { title: "File Type", field: "fileType", width: "150px" },
    {
      title: "File",
      render: (row) =>
        row.newFileUrl && (
          <img
            onClick={() => handleDownload(row.newFileUrl)}
            src={ImageBaseURL + "SampleImages/" + row.newFileUrl}
            alt={row.newFileUrl}
            width="50"
            height="30"
            style={{
              border: "1px solid black",
              color: "#1890ff",
            }}
          />
        ),
    },
  ];

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    instance
      .post(`Common/get_common_ho_techpack_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadYearOptions = (buyerId) => {
    return instance
      .post(`Common/get_common_ho_techpack_year_by_buyerId/${buyerId}`)
      .then((res) => setYearOption(res.data.res));
  };
  const loadSeasonOptions = (yearId) => {
    var buyerId = selectedBuyer.value || 0;
    return instance
      .post(
        `Common/get_common_ho_techpack_season_by_buyerId_yearId/${buyerId}/${yearId}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };
  const loadStyleOptions = (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    var yearId = selectedYear.value || 0;
    return instance
      .post(
        `Common/get_common_ho_techpack_style_by_buyerId_yearId_seasonId/${buyerId}/${yearId}/${seasonId}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  useEffect(() => {
    getGrid(page, false);
  }, [page]);

  const getGrid = async (newPage, isReset) => {
    var data = {
      skip: (newPage - 1) * countPerPage + 1,
      take: countPerPage,
    };
    var param1 = !isReset && selectedBuyer.value ? selectedBuyer.value : 0;
    var param2 = !isReset && selectedYear.value ? selectedYear.value : 0;
    var param3 = !isReset && selectedSeason.value ? selectedSeason.value : 0;
    var param4 = !isReset && selectedStyle.value ? selectedStyle.value : 0;

    await instance
      .post(
        "sample/Get_Style_TechPack_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4,
        data
      )
      .then((res) => {
        setData([]);
        setData(res.data.res);
        if (res.data.res.items.length < 1) toast.error("No Data Found !");
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleOpenModal = async (row) => {
    setIsModalShow(true);
    getDetails(row);
  };

  const handleCloseModal = async () => {
    setIsModalShow(false);
    setDetailsList([]);
  };

  const getDetails = async (row) => {
    return instance
      .post(
        `sample/get_ho_techpack_details/${row.buyerId}/${row.yearId}/${row.seasonId}/${row.styleId}`
      )
      .then((res) => {
        var val = JSON.parse(res.data.res);

        if (val) setDetailsList(val);
        else toast.error("No Details Exists !");
      });
  };

  const handleDownload = async (fileName) => {
    try {
      const response = await fetch(
        `${
          process.env.REACT_APP_BACKEND_API
        }sample/DownloadFileS/${encodeURIComponent(fileName)}`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading file ${fileName}:`, error);
    }
  };

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: "" });
    setYearOption([]);
    setSelectedYear({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    getGrid(1, true);
  };

  return (
    <>
      <ToastLoad />
      <div
        className="form-row col-md-12 rounded pt-2 pb-0"
        style={{ marginTop: "-15px" }}
      >
        <div className="form-group col-md-2">
          <div className="row">
            <div className="col-lg-4 text-right">
              <label className="control-label">Buyer: </label>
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
                      setSelectedYear({ label: "", value: "" });
                      setSeasonOption([]);
                      setSelectedSeason({ label: "", value: "" });
                      setStyleOption([]);
                      setSelectedStyle({ label: "", value: "" });
                      loadYearOptions(e.value);
                    }}
                    value={{
                      value: selectedBuyer.value,
                      label: selectedBuyer.label,
                    }}
                  />
                )}
                name="reqNo"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-md-2">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Year:</label>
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
                    options={yearOption}
                    onChange={(e) => {
                      setSelectedYear({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedSeason({ label: "", value: "" });
                      setStyleOption([]);
                      setSelectedStyle({ label: "", value: "" });
                      loadSeasonOptions(e.value);
                    }}
                    value={{
                      value: selectedYear.value,
                      label: selectedYear.label,
                    }}
                  />
                )}
                name="reqNo"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-md-2">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Season:</label>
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
                    options={seasonOption}
                    onChange={(e) => {
                      setSelectedSeason({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedStyle({ label: "", value: "" });
                      loadStyleOptions(e.value);
                    }}
                    value={{
                      value: selectedSeason.value,
                      label: selectedSeason.label,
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
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Style:</label>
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
                name="buyerid"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-md-4 p-0 m-0">
          <div className="pull-right m-0 p-0">
            <button
              className="btn btn-info p-2 rounded"
              onClick={() => {
                getGrid(1, false);
              }}
            >
              <i className="fa fa-search" />
            </button>

            <button
              className="btn btn-danger p-2 rounded"
              onClick={() => {
                resetForm();
              }}
            >
              <i className="fa fa-repeat" />
            </button>
          </div>
        </div>
      </div>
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

      <Modal
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        size="xl"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Techpack Files</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <MaterialTable
              title={false}
              columns={detailsColumns}
              data={detailsList}
              icons={tableIcons}
              style={{
                whiteSpace: "pre",
                overflowY: "auto",
                overflowX: "auto",
                textOverflow: "ellipsis",
              }}
              options={{
                showTitle: false,
                toolbar: false,
                search: false,
                paging: false,
                headerStyle: {
                  padding: "0PX",
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  color: "#fff",
                  height: 10,

                  fontSize: "12px",
                  textAlign: "center",
                },
                cellStyle: {
                  color: "black",
                  height: "15px",
                  padding: "1px",
                  textAlign: "center",
                },
                rowStyle: {
                  fontSize: "13px",
                  border: "none",
                  height: "10px",
                  padding: "1px",
                },
                maxBodyHeight: "200px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => handleCloseModal()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default StyleTechPackList;
