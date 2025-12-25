import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import tableIcons from "src/views/table_mui/TableMui";
import { sample } from "lodash";

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.background.paper,
    width: "1080",
  },
}));

const inputStyle = {
  width: "100%",
  height: "38px",
  border: "1px solid #ced4da",
  borderRadius: "0.25rem",
  color: "black",
  backgroundColor: "white",
};

const InternalMovementCreate = React.memo(function () {
  const classes = useStyles();
  const history = useHistory();
  const { register, control, reset } = useForm({ mode: "onTouched" });
  const globalValue = useContext(GlobalValue);

  const [requisitionDate, setRequisitionDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString("en-GB").replace(",", "");
  });

  const [masterData, setMasterData] = useState({
    requisitionNo: "",
    company: { label: "", value: 0 },
    buyer: { label: "", value: 0 },
    purpose: "",
    sampleType: { label: "", value: 0 },
  });

  const [companyOption, setCompanyOption] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [details, setDetails] = useState([]);
  const [seasonOption, setSeasonOption] = useState([]);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: 0 });

  const [availableQty, setAvailableQty] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false);

  const [initialData, setInitialData] = useState({
    availableQty: 0,
    takenQty: 0,
    purpose: "",
  });

  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });

  const [handleShowFeedbackSlNo, sethandleShowFeedbackSlNo] = useState(false);

  const backToList = () => {
    history.goBack();
    reset();
  };
  useEffect(() => {
    loadCompany();
    loadSampleOptions();
    getPolyDate();
  }, []);

  const loadCompany = async () => {
    try {
      const res = await instance.post("Common/get_poly_company/0");
      debugger;
      setCompanyOption(res.data.res);
      //selectedcompany = res.data.res[0].value;
    } catch (error) {
      console.error("Error loading companies:", error);
    }
  };

  const loadAvailableQty = async (
    companyId,
    buyerId,
    styleId,
    colorId,
    sizeId
  ) => {
    try {
      const res = await instance.post(
        `InternalMovements/get_available_qty/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(colorId)}/${encodeURIComponent(sizeId)}`
      );
      setAvailableQty(res.data.res[0].itemId);
    } catch (error) {
      console.error("Error loading available qty:", error);
    }
  };

  const loadBuyerOptions = async () => {
    try {
      const res = await instance.post("InternalMovements/get_buyer_list");
      setBuyerOption(res.data.res);
      setMasterData((prevData) => ({
        ...prevData,
        buyer: { label: "", value: 0 },
        season: { label: "", value: 0 }, // Added season reset
        style: { label: "", value: 0 },
        color: { label: "", value: 0 },
        size: { label: "", value: 0 },
        purpose: "",
      }));
      setAvailableQty(0);
      setInitialData((prevData) => ({
        ...prevData,
        takenQty: 0,
      }));
    } catch (error) {
      console.error("Error loading buyers:", error);
    }
  };

  const loadSeason = async (buyerId) => {
    try {
      const res = await instance.post(
        `InternalMovements/get_season_list/${encodeURIComponent(buyerId)}`
      );
      setSeasonOption(res.data.res);
      debugger;
    } catch (error) {
      console.error("Error loading seasons:", error);
    }
  };

  const loadStyleOptions = async (companyId, buyerId) => {
    try {
      const res = await instance.post(
        `InternalMovements/get_style_list/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}`
      );
      debugger;
      setStyleOption(res.data.res);
      setSelectedStyle = res.data.res[0].value;
    } catch (error) {
      console.error("Error loading styles:", error);
    }
  };

  const loadColorOptions = async (companyId, buyerId, styleId) => {
    try {
      const res = await instance.post(
        `InternalMovements/get_style_wise_color_list/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(styleId)}`
      );
      setColorOption(res.data.res);
      setSelectedColor = res.data.res[0].value;
    } catch (error) {
      console.error("Error loading colors:", error);
    }
  };

  const loadSizeOptions = async (companyId, buyerId, styleId, colorId) => {
    try {
      const res = await instance.post(
        `InternalMovements/get_color_wise_size_list/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(colorId)}`
      );
      setSizeOption(res.data.res);
      setSelectedSize = res.data.res[0].value;
    } catch (error) {
      console.error("Error loading sizes:", error);
    }
  };

  const loadSampleOptions = async () => {
    const res = await instance.post("MerchantSample/get_sample_type");
    console.log(res.data.res);
    return setSampleTypeOption(res.data.res);
  };

  const generateRequisitionNo = async (buyer, company) => {
    try {
      const res = await instance.post(
        `InternalMovements/GenerateRequisitionNo/${encodeURIComponent(
          buyer.value
        )}/${encodeURIComponent(company.value)}`
      );
      setMasterData((prevData) => ({
        ...prevData,
        requisitionNo: res.data.res[0].label,
      }));
    } catch (error) {
      console.error("Error generating requisition number:", error);
    }
  };

  const AddToList = () => {
    console.log(selectedSampleType.value);
    if (
      selectedSampleType.value &&
      masterData.season.value &&
      masterData.style.value &&
      masterData.color.value &&
      masterData.size.value
    ) {
      if (initialData.takenQty > availableQty) {
        toast.error("Taken quantity cannot be greater than available quantity");
        return;
      }
      const newDetail = {
        sampletype: selectedSampleType.label,
        SampleTypeId: selectedSampleType.value,
        season: masterData.season.label,
        seasonid: masterData.season.value,
        style: masterData.style.label,
        styleid: masterData.style.value,
        color: masterData.color.label,
        colorid: masterData.color.value,
        size: masterData.size.label,
        sizeid: masterData.size.value,
        itemId: availableQty,
        takenQty: initialData.takenQty,
      };
      debugger;
      setDetails((prevDetails) => [...prevDetails, newDetail]);
      setMasterData((prevData) => ({
        ...prevData,
        sampleType: { label: "", value: 0 },
        season: { label: "", value: 0 },
        style: { label: "", value: 0 },
        color: { label: "", value: 0 },
        size: { label: "", value: 0 },
      }));
      setAvailableQty(0); // Reset availableQty
      setInitialData((prevData) => ({
        ...prevData,
        takenQty: 0, // Reset takenQty
        purpose: "", // Reset purpose
      }));
      setIsDisabled(true); // Disable fields after adding to list
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const getPolyDate = () => {
    const d = new Date();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const year = String(d.getFullYear());
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    const seconds = String(d.getSeconds()).padStart(2, "0");
    const today = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    setRequisitionDate(today);
  };

  const postSaveFn = async () => {
    debugger;
    const formattedRequisitionDate = new Date(requisitionDate).toISOString();
    console.log("mypostData", details);
    const postData = {
      RequisitionNo: masterData.requisitionNo,
      RequisitionDate: formattedRequisitionDate,
      CompanyID: masterData.company.value,
      BuyerID: masterData.buyer.value,
      Purpose: masterData.purpose,
      Active: 1,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
      Details: details.map((detail) => ({
        SampleTypeId: detail.SampleTypeId,
        SeasonID: detail.seasonid,
        StyleID: detail.styleid,
        ColorID: detail.colorid,
        SizeID: detail.sizeid,
        AvailableQty: detail.itemId,
        TakenQty: detail.takenQty,
        Active: 1,
      })),
    };
    debugger;
    try {
      await instance.post(
        "InternalMovements/insert_internal_movement_requisition",
        JSON.stringify(postData)
      );
      toast.success("Successfully saved!");
      resetForm();
      history.push("/sample/internal-movement/list");
    } catch (error) {
      toast.error("Error saving data!");
      console.error("Error saving data:", error);
    }
  };

  const resetForm = () => {
    setMasterData({
      requisitionNo: "",
      company: { label: "", value: 0 },
      buyer: { label: "", value: 0 },
      season: { label: "", value: 0 },
      style: { label: "", value: 0 },
      color: { label: "", value: 0 },
      size: { label: "", value: 0 },
      purpose: "",
    });
    setDetails([]);
    setAvailableQty(0);
    setInitialData({
      availableQty: 0,
      takenQty: 0,
      purpose: "",
    });
    setSampleTypeOption([]);
    setSeasonOption([]);
    setStyleOption([]);
    setColorOption([]);
    setSizeOption([]);
    setIsDisabled(false);
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1 mt-3">
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label required">
                    Requisition Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    value={requisitionDate}
                    readOnly
                    ref={register}
                    disabled={isDisabled}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    value={masterData.requisitionNo}
                    ref={register({ required: true })}
                    disabled={isDisabled}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label required">Company</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange }) => (
                      <Select
                        disabled={isDisabled}
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e);
                          loadBuyerOptions();
                          setMasterData((prevData) => ({
                            ...prevData,
                            company: {
                              label: e.label,
                              value: e.value,
                            },
                          }));
                          if (masterData.buyer.label) {
                            generateRequisitionNo(masterData.buyer, e);
                          }
                        }}
                        value={{
                          value: masterData.company.value,
                          label: masterData.company.label,
                        }}
                      />
                    )}
                    name="company"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0 mt-3">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        disabled={isDisabled}
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          loadSeason(e.value);
                          loadStyleOptions(masterData.company.value, e.value);
                          loadColorOptions(
                            masterData.company.value,
                            e.value,
                            selectedStyle.value
                          );
                          loadSizeOptions(
                            masterData.company.value,
                            e.value,
                            selectedStyle.value,
                            selectedColor.value
                          );
                          setMasterData((prevData) => ({
                            ...prevData,
                            buyer: { label: e.label, value: e.value },
                            style: { label: "", value: 0 },
                            sampleType: { label: "", value: 0 },
                            season: { label: "", value: 0 },
                            color: { label: "", value: 0 },
                            size: { label: "", value: 0 },
                            purpose: "",
                          }));
                          setAvailableQty(0);
                          setInitialData((prevData) => ({
                            ...prevData,
                            takenQty: 0,
                          }));
                          if (masterData.company.label) {
                            generateRequisitionNo(e, masterData.company);
                          }
                        }}
                        value={{
                          value: masterData.buyer.value,
                          label: masterData.buyer.label,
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
                  <label className="col-md-4 control-label required mt-3">
                    Season:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          disabled={isDisabled}
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setMasterData((prevData) => ({
                              ...prevData,
                              season: { label: e.label, value: e.value },
                            }));
                          }}
                          value={{
                            value: masterData.season?.value || "",
                            label: masterData.season?.label || "Select Season",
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
                  <label className="col-md-4 control-label required mt-3">
                    Style:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            loadColorOptions(
                              masterData.company.value,
                              masterData.buyer.value,
                              e.value
                            );
                            setMasterData((prevData) => ({
                              ...prevData,
                              style: { label: e.label, value: e.value },
                            }));
                          }}
                          value={{
                            value: masterData.style?.value || "",
                            label: masterData.style?.label || "Select Style",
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
                  <label className="col-md-4 control-label required mt-3">
                    Color:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="colorid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            loadSizeOptions(
                              masterData.company.value,
                              masterData.buyer.value,
                              masterData.style.value,
                              e.value
                            );
                            setMasterData((prevData) => ({
                              ...prevData,
                              color: { label: e.label, value: e.value },
                            }));
                          }}
                          value={{
                            value: masterData.color?.value || "",
                            label: masterData.color?.label || "Select Color",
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
                  <label className="col-md-4 control-label required mt-3">
                    Size:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="sizeId"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={sizeOption}
                          onChange={(e) => {
                            loadAvailableQty(
                              masterData.company.value,
                              masterData.buyer.value,
                              masterData.style.value,
                              masterData.color.value,
                              e.value
                            );
                            setMasterData((prevData) => ({
                              ...prevData,
                              size: { label: e.label, value: e.value },
                            }));
                            const selectedSizeOption = sizeOption.find(
                              (option) => option.value === e.value
                            );
                            if (selectedSizeOption) {
                              setAvailableQty(selectedSizeOption.itemId);
                            }
                          }}
                          value={{
                            value: masterData.size?.value || "",
                            label: masterData.size?.label || "Select Size",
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
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Sample Type:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    defaultValue={{
                      value: selectedSampleType.value,
                      label: selectedSampleType.label,
                    }}
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        defaultValue={{
                          value: selectedSampleType.value,
                          label: selectedSampleType.label,
                        }}
                        options={sampleTypeOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedSampleType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSampleType.value,
                          label: selectedSampleType.label,
                        }}
                      />
                    )}
                    name="sampletype"
                    control={control}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Available Qty</label>
                </div>
                <div className="col-md-8">
                  <input
                    autoComplete="off"
                    type="number"
                    style={inputStyle}
                    name="availableQty"
                    value={availableQty}
                    onChange={(e) =>
                      setInitialData({
                        ...initialData,
                        availableQty: e.target.value,
                      })
                    }
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Taken Qty</label>
                </div>
                <div className="col-md-8">
                  <input
                    autoComplete="off"
                    type="number"
                    style={inputStyle}
                    name="takenQty"
                    value={initialData.takenQty}
                    onChange={(e) =>
                      setInitialData((prevData) => ({
                        ...prevData,
                        takenQty: parseFloat(e.target.value),
                      }))
                    }
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Purpose:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    autoComplete="off"
                    style={inputStyle}
                    name="purpose"
                    value={masterData.purpose}
                    ref={register({ required: true })}
                    onChange={(e) =>
                      setMasterData({
                        ...masterData,
                        purpose: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-12 mr-0 pr-0">
              <div className="d-flex justify-content-end">
                <button className="btn btn-primary rounded" onClick={AddToList}>
                  <i className="fa fa-plus-circle"></i> Add To List
                </button>
                <button className="btn btn-danger rounded" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button onClick={backToList} className="btn btn-info rounded">
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </div>
            <div className="form-group col-md-12 d-flex justify-content-end p-0 m-0">
              <button
                style={{ height: "30px", paddingTop: "5px" }}
                className="btn btn-primary m-0"
                onClick={(e) => {
                  postSaveFn();
                }}
                // disabled={isSubmitDisabled}
              >
                <i className="fa fa-floppy-o"></i> Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="form-group col-md-12">
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
              icons={tableIcons}
              columns={[
                { title: "Sample Type", field: "sampletype" },
                { title: "Season", field: "season" },
                { title: "Style", field: "style" },
                { title: "Color", field: "color" },
                { title: "Size", field: "size" },
                //{ title: "Available Qty", field: "itemId" },
                { title: "Taken Qty", field: "takenQty" },
              ]}
              data={details}
              options={{
                filtering: false,
                selection: false,
                search: false,
                toolbar: false,
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  color: "#fff",
                  height: 10,
                  fontSize: "12px",
                  textAlign: "center",
                },
                cellStyle: {
                  position: "sticky",
                  color: "#000000",
                  height: 15,
                  textAlign: "center",
                  fontWeight: "bold",
                },
                rowStyle: {
                  height: 15,
                  padding: 2,
                },
                width: "600px",
                maxBodyHeight: "600px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
          </Grid>
        </Grid>
      </div>
    </>
  );
});

export default InternalMovementCreate;
