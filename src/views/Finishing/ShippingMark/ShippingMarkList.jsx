import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import MaterialTable from "material-table";

function ShippingMarkList() {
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
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [packingDates, setPackingDates] = useState(null);

  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [isDisplay, setIsDisplay] = useState(false);

  const [caseSlData, setCaseSlData] = useState([]);
  const [showModalCaseSl, setShowModalCaseSl] = useState(false);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    getGridList();
    loadBuyer();
  }, [page]);

  const loadBuyer = () => {
    return instance
      .post(`Packing/get_packing_search_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(`Packing/get_packing_search_season/${encodeURIComponent(value)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Packing/get_packing_search_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (buyerId, seasonId, styleId, po) => {
    //
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `Packing/get_packing_search_po/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });

    getGridList();
    setData([]);
  };

  const getGridList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedBuyer.value || "0";
    var param2 = selectedSeason.value || "0";
    var param3 = selectedStyle.value || "0";
    var param4 = selectedPo.label || "0";

    await instance
      .post(
        "Packing/Fin_Shipping_Mark_Grid/?param1=" +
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
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  var columns = [
    {
      name: "company",
      selector: "company",
      wrap: true,
      // grow: 1,
      // width: "100px",
    },
    {
      name: "buyer",
      selector: "buyername",
      wrap: true,
      // // grow: 1,
      // width: "110px",
    },
    {
      name: "season",
      selector: "seasonname",
      wrap: true,
      // // grow: 1,
      // width: "110px",
    },
    {
      name: "style",
      selector: "stylename",
      wrap: true,
      // width: "60px",
    },
    {
      name: "po no",
      selector: "pono",
      wrap: true,
      // grow: 1,
    },
    {
      name: "po total qty",
      selector: "pototalqty",
      wrap: true,
      // grow: 1,
      // // width: "100px",
    },
    {
      name: "ACTION",
      center: true,
      wrap: true,
      selector: (row) => (
        //render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-primary btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
              onClick={() => {
                getData(row.buyerid, row.seasonid, row.styleid, row.pono);
                handleOpenCaseSl();
              }}
              type="button"
              // disabled={row.buyerid == 25 ? false : true}
            >
              show details
            </button>
            <button
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() =>
                generatePackingSticker(
                  row.buyerid,
                  row.seasonid,
                  row.styleid,
                  row.pono
                )
              }
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Generate Sticker"
            >
              Generate Sticker
            </button>

            {/* <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true ? (
              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                disabled="true"
                className="btn btn-danger btn-sm rounded-0"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )} */}
          </li>
        </ul>
      ),
      grow: 2,
    },
  ];

  const getData = async (BuyerId, SeasonId, StyleId, PoNo) => {
    instance
      .post(
        `Packing/get_shipping_mark_data_by_id/${encodeURIComponent(
          BuyerId
        )}/${encodeURIComponent(SeasonId)}/${encodeURIComponent(
          StyleId
        )}/${encodeURIComponent(PoNo)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setCaseSlData(result);
        }
      });
  };

  const handleCloseCaseSl = () => {
    setShowModalCaseSl(false);
    setCaseSlData([]);
  };

  const handleOpenCaseSl = () => {
    setShowModalCaseSl(true);
  };

  var Columns2 = [
    {
      title: "Sl",
      field: "BoxSlNo",
      defaultSort: "asc",
    },
    {
      title: "Color",
      field: "Color",
      cellStyle: {
        width: "100px",
        minWidth: "100px",
      },
      headerStyle: {
        width: "100px",
        minWidth: "100px",
      },
    },
    {
      title: "Size",
      field: "Size",
      cellStyle: {
        width: "100px",
        minWidth: "100px",
      },
      headerStyle: {
        width: "100px",
        minWidth: "100px",
      },
    },
    {
      title: "PCB",
      field: "Pcb",
    },
    {
      title: "Article",
      field: "ArticleNo",
    },
    {
      title: "Barcode",
      field: "Barcode",
    },
    {
      title: "Size BoxNo",
      field: "SizeBoxSlNO",
    },
    {
      title: "Total BoxNo",
      field: "TotalBoxSlNo",
    },
    {
      title: "NW",
      field: "NetWeight",
    },
    {
      title: "GW",
      field: "GrossWeight",
    },
    {
      title: "MSU",
      field: "MSU",
    },
  ];

  const AddNew = () => {
    history.push("/finishing/shippingmark-create");
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/Packing/PackingEdit/" + id,
    });
  };

  const generatePackingSticker = (BuyerId, SeasonId, StyleId, PoNo) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/ShippingMark/ShippingMark.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&BuyerId=" +
      BuyerId +
      "&SeasonId=" +
      SeasonId +
      "&StyleId=" +
      StyleId +
      "&PoNo=" +
      PoNo;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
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
                    <label className="control-label">Buyer:</label>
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
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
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
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

                              handleChangeSeason(
                                selectedBuyer.value,
                                e.value,
                                0
                              );

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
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
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setPoOption([]),
                              setSelectedPo({ label: "", value: "" }),
                              handleChangeStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              ),

                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" })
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              handleChangeStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <button
                  style={{ borderRadius: "4px" }}
                  className="btn btn-primary"
                  type="button"
                  onClick={AddNew}
                >
                  <i className="fa fa-plus-circle"></i> Add New
                </button>
              </div>
              <div className="form-group col-md-9 justify-content-end">
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
                  <button
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      setData([]);
                      getGridList();
                    }}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat"> </i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <ToastLoad />
        {data.items ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Solid Packing List"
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
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        ) : (
          <LoaderBar />
        )}
      </div>
      <React.Fragment>
        <Modal
          show={showModalCaseSl}
          onHide={() => handleCloseCaseSl()}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            // onClick={(e) => {
            //   handleCloseSendTo();
            // }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                DETAILS
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={Columns2}
                  title=""
                  icons={tableIcons}
                  data={caseSlData}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: false,
                    paging: false,
                    search: true,
                    toolbar: true,
                    title: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      paddingTop: "4px",
                      paddingBottom: "4px",
                    },
                    rowStyle: {
                      transition: "all 300000ms ease 0s",
                      backgroundColor: "white",
                      color: "black",
                      opacity: "6.2 !important",
                    },
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            {/* <Button
              variant="primary"
              onClick={() => {
                setIsSubmitDisabled(true);
                postCaseSlData();
              }}
              style={{ borderRadius: "4px" }}
              disabled={isSubmitDisabled}
            >
              Save
            </Button> */}
            <Button
              variant="danger"
              onClick={(e) => {
                handleCloseCaseSl();
              }}
              style={{ borderRadius: "4px" }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default ShippingMarkList;
