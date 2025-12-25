import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory, useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import MaterialTable from "material-table";
import { Button, Modal } from "react-bootstrap";
import { RoundedCorner } from "@material-ui/icons";

function BuyerWiseWeightEdit() {
  const { Id } = useParams();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const [data, setData] = useState([]);
  const [sizeDetails, setSizeDetails] = useState([]);
  const [subSizeDetails, setSubSizeDetails] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: 0,
  });
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [showModal, setShowModal] = useState(false);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [submitDisabled, setIsSubmitDisabled] = useState(false);

  useEffect(() => {
    FindData();
  }, []);

  const FindData = async () => {
    setSizeDetails([]);
    await instance
      .post(
        `Packing/get_buyer_wise_weight_list_by_id/${encodeURIComponent(Id)}`
      )
      .then((res) => {
        var val = JSON.parse(res.data.res);
        if (val) {
          val = val[0];
          setSelectedBuyer({ label: val.buyerName, value: val.buyerId });
          setSelectedSeason({ label: val.seasonName, value: val.seasonId });
          setSelectedStyle({ label: val.styleName, value: val.styleId });
          setSelectedBuyDate({ label: val.buyDate, value: val.buyDate });
          setSelectedPo({ label: val.po, value: val.po });
          setSelectedColor({ label: val.color, value: val.color });
          setData(val);
          setSizeDetails(val.sizeDetails);
        } else toast.error("No Data Found !");
      });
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
          id: v.weightDetailsId || 0,
          size: v.size,
          grossWeight: parseFloat(v.grossWeight || 0),
          netWeight: parseFloat(v.netWeight || 0),
        });

        v.sizeWiseWeight.forEach((w) => {
          if (
            parseFloat(w.grossWeight || 0) > 0 ||
            parseFloat(w.netWeight || 0) > 0
          ) {
            subDetailsData.push({
              id: w.szwtId || 0,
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
      id: parseInt(data.weightMasterId) || 0,
      buyerId: parseInt(data.buyerId) || 0,
      seasonId: parseInt(data.seasonId) || 0,
      styleId: parseInt(data.styleId) || 0,
      buyDate: data.buyDate || "",
      po: data.po || "",
      color: data.color || "",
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
    FindData();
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
                      isDisabled
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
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
                        isDisabled
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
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
                        isDisabled
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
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
                        isDisabled
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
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
                        isDisabled
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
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
                        isDisabled
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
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
              className="btn btn-danger m-0 mr-2 rounded"
              onClick={resetForm}
            >
              <i className="fa fa-repeat" /> Reset
            </button>
            <button
              id="Find"
              className="btn btn-info m-0 mr-2 rounded"
              onClick={() => history.goBack()}
            >
              <i className="fa fa-arrow-left" /> Back
            </button>
          </div>
        </div>
      </div>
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
      <div>
        <Modal
          show={showModal}
          //backdrop="static"
          keyboard={false}
          size="l"
          centered
          className="rounded"
        >
          <Modal.Header
            style={{ backgroundColor: "#03A791" }}
            onClick={(e) => closeModal()}
            closeButton
          ></Modal.Header>
          <Modal.Body>
            <div className="col-lg-12">
              <MaterialTable
                columns={columns2}
                data={subSizeDetails.sizeWiseWeight}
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
      </div>
    </>
  );
}

export default BuyerWiseWeightEdit;
