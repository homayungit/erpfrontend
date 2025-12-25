import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField, Grid, Typography, Box, Button } from "@material-ui/core";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";
import { Modal } from "react-bootstrap";
import { set } from "lodash";

function StyleReconcilitionAfterShipment() {
  const globalValue = useContext(GlobalValue);
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [po, setPo] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  const [showModal, setShowModal] = useState(false);
  const closeModal = () => setShowModal(false);

  const [primaryId, setPrimaryId] = useState(0);

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "36px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("ppc_linewise_output/get_all_buyer_for_rpt")
      .then((res) => {
        debugger;
        setBuyerOption(res.data.res);
      });
  };

  const handleWastageDetailsModal = async () => {
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "";
    const seasonId = selectedSeason.value ? selectedSeason.value : "";
    const styleId = selectedStyle.value;
    const poNo = selectedPo.label;
    const color = selectedColor.label;
    debugger;
    await instance
      .post(
        `ppc_linewise_output/get_by_buyer_season_style_po_and_colorId/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(poNo)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        if (result && result.length > 0) {
          var data = result[0];
          setPrimaryId(data.Id);
          setRows(
            rows.map((row) => {
              switch (row.dept) {
                case "Cutting":
                  return {
                    ...row,
                    qty: data.CuttingQty,
                    comments: data.CuttingComments,
                  };
                case "Sewing":
                  return {
                    ...row,
                    qty: data.SewingQty,
                    comments: data.SewingComments,
                  };
                case "Wash Balance":
                  return {
                    ...row,
                    qty: data.WashQty,
                    comments: data.WashComments,
                  };
                case "Finishing":
                  return {
                    ...row,
                    qty: data.FinishingQty,
                    comments: data.FinishingComments,
                  };
                case "Merchandising":
                  return {
                    ...row,
                    qty: data.MerchantQty,
                    comments: data.MerchantQtyComments,
                  };
                default:
                  return row;
              }
            })
          );
        } else {
          console.error("No data found");
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });

    setShowModal(true);
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    var brand = "0";
    debugger;

    instance
      .post(
        `ppc_linewise_output/get_all_season_by_buyerid_rpt/${encodeURIComponent(
          buyer
        )}`
      )
      .then((res) => {
        setSeason(res.data.res);
      });
  };

  const handleChangePO = (byr, sgn, style, po) => {
    debugger;
    instance
      .post(
        `ppc_linewise_output/get_all_color_by_buyer_season_styleid_po_rpt/${encodeURIComponent(
          byr
        )}/${encodeURIComponent(sgn)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const handleChangeSeason = (byr, value) => {
    debugger;
    instance
      .post(
        `ppc_linewise_output/get_all_style_by_buyerid_seasonId_rpt/${encodeURIComponent(
          byr
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        debugger;
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (byr, sgn, value) => {
    debugger;
    instance
      .post(
        `ppc_linewise_output/get_all_po_by_buyer_season_styleid_rpt/${encodeURIComponent(
          byr
        )}/${encodeURIComponent(sgn)}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        debugger;
        setPo(res.data.res);
      });
  };
  const backToList = () => {
    history.goBack();
    resetForm();
  };
  const resetForm = (e) => {
    setBrandOption([]);
    setSelectedBrand({ value: "", label: "  " });
    setSeason(null);
    setStyleOption(null);
    setPo(null);
    setSelectedBuyer({ value: "", label: "  " });
    setSelectedSeason({ value: "", label: "  " });
    setSelectedStyle({ value: "", label: "  " });
    setSelectedPo({ value: "", label: "  " });
    setSelectedColor({ value: "", label: "  " });
    setSelectedFloorId({ value: "", label: "  " });
    setSelectedCompany({ value: "", label: "  " });

    setFromDates("");
    setToDates("");
  };

  const [rows, setRows] = useState([
    { id: 1, dept: "Cutting", qty: 0, comments: "" },
    { id: 2, dept: "Sewing", qty: 0, comments: "" },
    { id: 3, dept: "Wash Balance", qty: 0, comments: "" },
    { id: 4, dept: "Finishing", qty: 0, comments: "" },
    { id: 5, dept: "Merchandising", qty: 0, comments: "" },
  ]);
  const resetTextField = () => {
    setRows([
      { id: 1, dept: "Cutting", qty: 0, comments: "" },
      { id: 2, dept: "Sewing", qty: 0, comments: "" },
      { id: 3, dept: "Wash Balance", qty: 0, comments: "" },
      { id: 4, dept: "Finishing", qty: 0, comments: "" },
      { id: 5, dept: "Merchandising", qty: 0, comments: "" },
    ]);
  };

  const handleSave = async () => {
    debugger;
    const payload = {
      Id: primaryId,
      BuyerId: selectedBuyer.value,
      SeasonId: selectedSeason.value,
      StyleId: selectedStyle.value,
      PoNo: selectedPo.value,
      Color: selectedColor.value,
      CuttingQty: rows[0].qty,
      CuttingComments: rows[0].comments,
      SewingQty: rows[1].qty,
      SewingComments: rows[1].comments,
      WashQty: rows[2].qty,
      WashComments: rows[2].comments,
      FinishingQty: rows[3].qty,
      FinishingComments: rows[3].comments,
      MerchantQty: rows[4].qty,
      MerchantQtyComments: rows[4].comments,
      Active: 1,
      userid: globalValue.userid,
      CreatedOn: new Date(),
      adloginid: globalValue.adloginid,
    };

    instance
      .post(
        "ppc_linewise_output/Ppc_Style_Reconciliation_After_Shipment_Wastage_Details_Insert",
        JSON.stringify(payload)
      )
      .then((response) => {
        var data = response.data.res;
        debugger;
        if (response.data.res.length > 0) {
          toast.success("Data Saved Successfully");
          setShowModal(false);
        } else {
          toast.error("Data already exists");
        }
      });

    resetTextField();
    setShowModal(false);
  };

  const handleInputChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  const handleViews = () => {
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "";
    const seasonId = selectedSeason.value ? selectedSeason.value : "";
    const styleId = selectedStyle.value;
    const poNo = selectedPo.label;
    const color = selectedColor.label;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Finishing/StyleReconcilitionAfterShipment/StyleReconcilitionAfterShipment.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&buyerId=" +
      buyerId +
      "&styleId=" +
      styleId +
      "&seasonId=" +
      seasonId +
      "&poNo=" +
      poNo +
      "&color=" +
      color;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <>
      <ToastLoad />

      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              <button
                className="btn btn-link"
                data-toggle="collapse"
                data-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  fontFamily: "Roboto",
                  color: "rgb(60, 141, 188)",
                }}
              ></button>
            </h5>
          </div>
          <div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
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
                              setBrandOption([]);
                              setSelectedBrand({ value: "", label: "  " });
                              setSeason([]);
                              setSelectedSeason({ value: "", label: "  " });
                              setStyleOption([]);
                              setSelectedStyle({ value: "", label: "  " });
                              setPo([]);
                              setSelectedPo({ value: "", label: "  " });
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
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={season}
                              onChange={(e) => {
                                onChange(e.label);

                                setStyleOption([]);
                                setSelectedStyle({ value: "", label: "  " });
                                setPo([]);
                                setSelectedPo({ value: "", label: "  " });
                                handleChangeSeason(
                                  selectedBuyer.value,
                                  e.value
                                );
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
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Style :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="style"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={styleOption}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });

                                setPo([]);
                                setSelectedPo({ value: "", label: "  " });
                                handleChangeStyle(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  e.value
                                );
                              }}
                              value={{
                                value: selectedStyle.value,
                                label: selectedStyle.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Po :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="po"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={po}
                              onChange={(e) => {
                                onChange(e.label);

                                handleChangePO(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  e.value
                                );
                                setSelectedPo({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedColor({ value: "", label: "  " });
                              }}
                              value={{
                                value: selectedPo.value,
                                label: selectedPo.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Color :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="color"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              classNamePrefix="select"
                              cacheOptions
                              defaultOptions
                              styles={{
                                // Fixes the overlapping problem of the component
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={colorOption ? colorOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedColor({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedColor.label,
                                value: selectedColor.value,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-9">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-success"
                      onClick={() => handleWastageDetailsModal()}
                      disabled={
                        !selectedBuyer.value ||
                        !selectedSeason.value ||
                        !selectedStyle.value ||
                        !selectedPo.value ||
                        !selectedColor.value
                      }
                    >
                      Wastage Details
                    </button>

                    <button
                      className="btn btn-primary"
                      onClick={() => handleViews()}
                      disabled={
                        !selectedBuyer.value ||
                        !selectedSeason.value ||
                        !selectedStyle.value ||
                        !selectedPo.value ||
                        !selectedColor.value
                      }
                    >
                      <i className="fa fa-search"> </i> View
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
      <React.Fragment>
        <Modal
          show={showModal}
          onHide={closeModal}
          backdrop="static"
          keyboard={false}
          size="lg"
          aria-labelledby="contained-modal-title-vcenter"
          centered
        >
          <Modal.Header
            closeButton
            style={{
              backgroundColor: "#f0f3f5",
              borderBottom: "1px solid #dee2e6",
            }}
            onClick={() => setShowModal(false)} // Corrected this line
          >
            <Modal.Title>WASTAGE DETAILS</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Box p={2}>
              <Grid container spacing={2} alignItems="center">
                {/* Header Row */}
                <Grid item xs={1}>
                  <Typography fontWeight="bold">SL/NO</Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography fontWeight="bold">Concern Dept</Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography fontWeight="bold">Wastage Qty</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography fontWeight="bold">Wastage Comments</Typography>
                </Grid>

                {/* Data Rows */}
                {rows.map((row, index) => (
                  <React.Fragment key={row.id}>
                    <Grid item xs={1}>
                      {index + 1}.
                    </Grid>
                    <Grid item xs={3}>
                      {row.dept}
                    </Grid>
                    <Grid item xs={2}>
                      <TextField
                        type="number"
                        value={row.qty}
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            "qty",
                            parseInt(e.target.value)
                          )
                        }
                        variant="outlined"
                        size="small"
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        value={row.comments}
                        onChange={(e) =>
                          handleInputChange(index, "comments", e.target.value)
                        }
                        placeholder="(Editable Text Box)"
                        variant="outlined"
                        size="small"
                        fullWidth
                      />
                    </Grid>
                  </React.Fragment>
                ))}

                {/* Save Button */}
                {/* <Grid item xs={12} textAlign="right">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSave}
                  >
                    Save
                  </Button>
                </Grid> */}
              </Grid>
            </Box>
          </Modal.Body>
          <Modal.Footer>
            <button className="btn btn-secondary" onClick={closeModal}>
              Close
            </button>
            {primaryId === 0 ? (
              <button className="btn btn-primary" onClick={handleSave}>
                Save
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleSave}>
                Update
              </button>
            )}
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}

export default StyleReconcilitionAfterShipment;
