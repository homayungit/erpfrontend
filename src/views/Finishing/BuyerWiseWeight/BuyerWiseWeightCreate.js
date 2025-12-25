import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import MaterialTable from "material-table";
import { Button, Modal } from "react-bootstrap";

function BuyerWiseWeightCreate() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const AddNew = () => {
    history.push("/cutting/accessories/line-req-create");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const [sizeDetails, setSizeDetails] = useState([]);
  const [subSizeDetails, setSubSizeDetails] = useState([]);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [buyDateOption, setBuyDateOption] = useState(null);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: 0,
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [showModal, setShowModal] = useState(false);
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [submitDisabled, setIsSubmitDisabled] = useState(false);

  useEffect(() => {
    loadBuyer();
  }, []);

  const loadBuyer = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeason = (buyerId) => {
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    instance
      .post(
        `Packing/get_warehouse_style_by_buyer_season/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadBuyDate = async (styleId) => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    await instance
      .post(
        `Packing/get_warehouse_buydate_by_buyer_season_style/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => setBuyDateOption(res.data.res));
  };
  const loadPo = async (styleId, buyDate) => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    await instance
      .post(
        `Packing/get_warehouse_po_by_buyer_season_style_buydate/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadColor = async (styleId, buyDate, po) => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    await instance
      .post(
        `Packing/get_warehouse_color_by_buyer_season_style_buydate_po/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(po)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const FindData = async () => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    var styleId = selectedStyle.value || 0;
    var buyDate = selectedBuyDate.label || 0;
    var po = selectedPo.label || 0;
    var color = selectedColor.label || 0;
    if (
      (buyerId > 1 && seasonId !== 0 && styleId !== 0 && color !== 0) ||
      (buyerId == 1 &&
        buyDate !== 0 &&
        seasonId !== 0 &&
        styleId !== 0 &&
        color !== 0)
    ) {
      setSizeDetails([]);
      await instance
        .post(
          `Packing/get_buyer_wise_packing_size_list/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
            styleId
          )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          var val = JSON.parse(res.data.res);
          if (val) setSizeDetails(val);
          else toast.error("No Data Found !");
        });
    } else {
      toast.error("Enter Required Fields First !");
    }
  };

  const submit = async () => {
    setIsSubmitDisabled(true);
    var detailData = [];
    var subDetailsData = [];
    sizeDetails.forEach((v) => {
      if (
        parseFloat(v.grossWeight || 0) > 0 ||
        parseFloat(v.grossWeight || 0) > 0
      ) {
        detailData.push({
          id: v.weightDetailsId,
          size: v.size,
          itemNumber: v.itemNumber,
          itemStatus: v.itemStatus,
          pCBQty: parseInt(v.pCBQty),
          grossWeight: parseFloat(v.grossWeight || 0),
          netWeight: parseFloat(v.netWeight || 0),
        });

        v.sizeWiseWeight.forEach((w) => {
          if (
            parseFloat(w.grossWeight || 0) > 0 ||
            parseFloat(w.netWeight || 0) > 0
          ) {
            subDetailsData.push({
              id: w.szwtId,
              buyerId: v.buyerId,
              seasonId: v.seasonId,
              styleId: v.styleId,
              buyDate: selectedBuyDate.label || "",
              po: v.poNo,
              color: v.color,
              size: v.size,
              splitedSize: w.size,
              grossWeight: parseFloat(w.grossWeight || 0),
              netWeight: parseFloat(w.netWeight || 0),
            });
          }
        });
      }
    });

    var masterData = {
      id: sizeDetails.find((v) => v.weightMasterId > 0)?.weightMasterId || 0,
      buyerId: parseInt(selectedBuyer.value) || 0,
      seasonId: parseInt(selectedSeason.value) || 0,
      styleId: parseInt(selectedStyle.value) || 0,
      buyDate: selectedBuyDate.label || "",
      po: selectedPo.label || "",
      color: selectedColor.label || "",
      active: 1,
      detailData: detailData,
      subDetailsData: subDetailsData,
      ...globalValue,
    };

    if (detailData.length > 0) {
      await instance
        .post("Packing/BuyerWiseWeightCreateUpdate", JSON.stringify(masterData))
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            toast.success("Successfull !");
            resetForm();
          } else {
            toast.error("Failed To Submit !");
          }
        })
        .catch((err) => {
          toast.error("Failed To Submit !");
        });
    } else {
      toast.error("Add Data First !");
    }
    setIsSubmitDisabled(false);
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setBuyDateOption([]);
    setSelectedBuyDate({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeDetails([]);
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      width: "100px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Size",
      field: "size",
    },
    {
      title: "Item Number",
      field: "itemNumber",
    },
    {
      title: "Item Status",
      field: "itemStatus",
    },
    {
      title: "PCB Qty",
      field: "pCBQty",
    },
    {
      title: "Gross Weight Per CTN",
      field: "grossWeight",
      render: (rowData) => (
        <div className="pl-5 pr-5">
          <input
            type="number"
            style={inputStyle}
            defaultValue={rowData.grossWeight || ""}
            onChange={(e) => {
              rowData.grossWeight = e.target.value;
            }}
          />
        </div>
      ),
    },
    {
      title: "Net Weight Per CTN",
      field: "netWeight",
      centered: true,
      render: (rowData) => (
        <div className="pl-5 pr-5">
          <input
            type="number"
            style={inputStyle}
            defaultValue={rowData.netWeight || ""}
            onChange={(e) => {
              rowData.netWeight = e.target.value;
            }}
          />
        </div>
      ),
    },
    {
      title: "Size Wise Weight",
      field: "sizeWiseWeight",
      centered: true,
      render: (rowData) => (
        <button
          //disabled={rowData.isAssort === 0}
          className="btn btn-success p-2 m-0"
          onClick={() => openModal(rowData)}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="Edit"
        >
          <i className="fa fa-plus" />
        </button>
      ),
    },
  ];

  var columns2 = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Size",
      field: "size",
    },
    {
      title: "Gross Weight Per Pcs",
      field: "grossWeight",
      render: (rowData) => (
        <div className="pl-2 pr-2">
          <input
            type="number"
            style={inputStyle}
            defaultValue={rowData.grossWeight || ""}
            onChange={(e) => {
              setSizeDetails(
                sizeDetails.map((outer) =>
                  outer.buyerId === subSizeDetails.buyerId &&
                  outer.seasonId === subSizeDetails.seasonId &&
                  outer.styleId === subSizeDetails.styleId &&
                  outer.poNo === subSizeDetails.poNo &&
                  outer.color === subSizeDetails.color &&
                  outer.size === subSizeDetails.size &&
                  outer.itemStatus === subSizeDetails.itemStatus
                    ? {
                        ...outer,
                        sizeWiseWeight: outer.sizeWiseWeight.map((inner) =>
                          inner.size === rowData.size
                            ? { ...inner, grossWeight: e.target.value }
                            : inner
                        ),
                      }
                    : outer
                )
              );
            }}
          />
        </div>
      ),
    },
    {
      title: "Net Weight Per Pcs",
      field: "netWeight",
      centered: true,
      render: (rowData) => (
        <div className="pl-2 pr-2">
          <input
            type="number"
            style={inputStyle}
            defaultValue={rowData.netWeight || ""}
            onChange={(e) => {
              setSizeDetails(
                sizeDetails.map((outer) =>
                  outer.buyerId === subSizeDetails.buyerId &&
                  outer.seasonId === subSizeDetails.seasonId &&
                  outer.styleId === subSizeDetails.styleId &&
                  outer.poNo === subSizeDetails.poNo &&
                  outer.color === subSizeDetails.color &&
                  outer.size === subSizeDetails.size &&
                  outer.itemStatus === subSizeDetails.itemStatus
                    ? {
                        ...outer,
                        sizeWiseWeight: outer.sizeWiseWeight.map((inner) =>
                          inner.size === rowData.size
                            ? { ...inner, netWeight: e.target.value }
                            : inner
                        ),
                      }
                    : outer
                )
              );
            }}
          />
        </div>
      ),
    },
  ];

  const openModal = (rowData) => {
    setShowModal(true);
    setSubSizeDetails(rowData);
  };
  const closeModal = () => {
    setShowModal(false);
    setSubSizeDetails([]);
  };
  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />
      <div className="card mb-2">
        <div
          className="card-body form-row rounded p-0 pt-2 pb-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Buyer:</label>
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
                        setSeasonOption([]);
                        setSelectedSeason({ label: "", value: 0 });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: 0 });
                        setBuyDateOption([]);
                        setSelectedBuyDate({ label: "", value: "" });
                        setPoOption([]);
                        setSelectedPo({ label: "", value: "" });
                        setColorOption([]);
                        setSelectedColor({ label: "", value: "" });
                        setSizeDetails([]);
                        loadSeason(e.value);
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
                <label className="col-md-4  control-label required">
                  Season:
                </label>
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
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          setBuyDateOption([]);
                          setSelectedBuyDate({ label: "", value: "" });
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setSizeDetails([]);
                          loadStyle(e.value);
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
                <label className="col-md-4  control-label required">
                  Style :
                </label>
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
                          setBuyDateOption([]);
                          setSelectedBuyDate({ label: "", value: "" });
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setSizeDetails([]);
                          loadBuyDate(e.value);
                          loadPo(e.value, "0");
                          loadColor(e.value, 0, 0);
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
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label
                  className={`col-md-4  control-label ${
                    selectedBuyer.value == 1 ? "required" : ""
                  }`}
                >
                  Buy Date :
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="BuyDate"
                    render={() => (
                      <Select
                        isDisabled={selectedBuyer.value != 1}
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={buyDateOption}
                        onChange={(e) => {
                          setSelectedBuyDate({
                            label: e.label,
                            value: e.value,
                          });
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setSizeDetails([]);
                          loadPo(selectedStyle.value || 0, e.label);
                          loadColor(selectedStyle.value || 0, e.label, 0);
                        }}
                        value={{
                          value: selectedBuyDate.value,
                          label: selectedBuyDate.label,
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
                <label className="col-md-4  control-label">Po :</label>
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
                        options={poOption}
                        onChange={(e) => {
                          setSelectedPo({
                            label: e.label,
                            value: e.value,
                          });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setSizeDetails([]);
                          loadColor(
                            selectedStyle.value || 0,
                            selectedBuyDate.label || 0,
                            e.label
                          );
                        }}
                        value={{
                          value: selectedPo.value,
                          label: selectedPo.label,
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
                <label className="col-md-4  control-label required">
                  Color :
                </label>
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
                        options={colorOption}
                        onChange={(e) => {
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          });
                          setSizeDetails([]);
                        }}
                        value={{
                          value: selectedColor.value,
                          label: selectedColor.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-group col-md-12 d-flex justify-content-end p-0 m-0">
            <button
              id="Find"
              className="btn btn-primary rounded m-0 mr-2"
              onClick={() => FindData()}
            >
              <i className="fa fa-search"> </i> Find
            </button>
            <button
              className="btn btn-danger rounded m-0 mr-2"
              onClick={resetForm}
            >
              <i className="fa fa-repeat"> </i> Reset
            </button>
            <button
              onClick={backToList}
              className="btn btn-info rounded m-0 mr-2"
            >
              <i className="fa fa-arrow-left"> </i> Back
            </button>
          </div>
        </div>
      </div>
      {sizeDetails.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                data={sizeDetails}
                style={{
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    textAlign: "center",
                    color: "white",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  cellStyle: {
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  maxBodyHeight: 600,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>
          <div className="pull-right m-2">
            <button
              id="Search"
              className="btn btn-success rounded"
              disabled={submitDisabled}
              onClick={() => submit()}
            >
              Submit
            </button>
          </div>
        </div>
      )}

      <React.Fragment>
        <Modal
          show={showModal}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "#03A791" }}
            onClick={(e) => closeModal()}
            closeButton
          >
            <Modal.Title></Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-lg-12">
              <MaterialTable
                columns={columns2}
                data={subSizeDetails.sizeWiseWeight}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",
                    textAlign: "center",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    color: "white",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  cellStyle: {
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  maxBodyHeight: 300,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="danger"
              className="rounded"
              onClick={(e) => closeModal()}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}

export default BuyerWiseWeightCreate;
