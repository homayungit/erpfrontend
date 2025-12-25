import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { set } from "lodash";

function InternalMovementEdit() {
  const linkRef = useRef();
  const { Id } = useParams();
  const globalValue = useContext(GlobalValue);
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const backToList = () => {
    history.goBack();
  };

  const resetform = () => {
    reset();
    setRequisitionDate(null);
    setRequisitionNo(null);
    setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setPurposeOption([]);
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });
    setSizeOption([]);
    setSelectedSize({ label: "", value: 0 });
    setAvailableQty(0);
    setTakenQty(0);
    setChangeTakenQty(0);
    setInitialData({});
    setDetailId(0);
    setMyId(0);
    setStatus(0);
    setAdditionalUpdateBtn(false);
    //setAdditionalInformationUpdate([]);
    //setData([]);
  };

  const history = useHistory();

  const [requisitionDate, setRequisitionDate] = useState(null);
  const [requisitionNo, setRequisitionNo] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [purposeSt, setPurposeOption] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: 0 });
  const [availableQty, setAvailableQty] = useState(0);
  const [takenQty, setTakenQty] = useState(0);
  const [changeTakenQty, setChangeTakenQty] = useState(0);
  const [initialData, setInitialData] = useState({});
  const [detailId, setDetailId] = useState(0);
  const [myId, setMyId] = useState(0);
  const [detailsStatus, setStatus] = useState(0);

  const [additionalUpdateBtn, setAdditionalUpdateBtn] = useState(false);
  const [additionalInformationUpdate, setAdditionalInformationUpdate] =
    useState([]);

  const [data, setData] = useState([]);

  const [masterData, setMasterData] = useState({
    requisitionNo: "",
    company: { label: "", value: 0 },
    buyer: { label: "", value: 0 },
    purpose: "",
  });

    const [sampleTypeOption, setSampleTypeOption] = useState();
    const [selectedSampleType, setSelectedSampleType] = useState({
      label: "",
      value: "",
    });

    const loadSampleOptions = async () => {
      const res = await instance.post("MerchantSample/get_sample_type");
      console.log(res.data.res);
      return setSampleTypeOption(res.data.res);
    };
  const GetByID = async () => {
    debugger;
    try {
      const res = await instance.post(
        `InternalMovements/get_smp_internal_movement_by_masterId/${encodeURIComponent(
          Id
        )}`
      );

      if (typeof res.data.res[0].menujson === "string") {
        debugger;
        var result = JSON.parse(res.data.res[0].menujson);
      } else {
        var result = res.data.res;
      }
      setRequisitionDate(result[0].requisitiondate);
      setRequisitionNo(result[0].requisitionno);
      setCompanyOption(result[0].ShortName);
      var intMovementDetailId = result[0].Details[0].Id;
      setDetailId(intMovementDetailId);
      setMyId(intMovementDetailId);

      if (result[0].Details[0].DetailStatus === 1) {
        setSeasonOption({
          label: result[0].Details[0].SeasonName,
          value: result[0].Details[0].seasonid,
        });
      }

      setSelectedCompany({
        label: result[0].ShortName,
        value: result[0].companyid,
      });
      setBuyerOption(result[0].BuyerName);
      setSelectedBuyer({
        label: result[0].BuyerName,
        value: result[0].buyerid,
      });
      debugger;
      setPurposeOption(result[0].Purpose);
      setAvailableQty(result[0].Details[0].AvailableQty);
      setData(result[0].Details);
      let ds = result[0].Details[0].DetailStatus;
      setStatus(ds);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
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

  const loadBuyerOptions = (companyId) => {
    instance
      .post(
        `InternalMovements/get_buyer_list_by_company/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadStyleOptions = async (companyId, buyerId) => {
    try {
      const res = await instance.post(
        `InternalMovements/get_style_list/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}`
      );
      setStyleOption(res.data.res);
      debugger;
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

  useEffect(() => {
    loadCompany();
    loadSampleOptions();
    GetByID();
  }, []);

  useEffect(() => {
    if (selectedCompany.value) {
      loadBuyerOptions(selectedCompany.value);
    }
  }, [selectedCompany]);

  const AddToList = () => {
    debugger;
    var take = parseInt(takenQty);
    debugger;
    if (take > availableQty) {
      toast.error("Taken Qty cannot be greater than Available Qty");
      return;
    }
    if (
      selectedSeason.value &&
      selectedStyle.value &&
      selectedColor.value &&
      selectedSize.value
    ) {
      var detaildata1 = data.filter((data) => data.Id === detailId);

      const newDetail = {
        Id: detaildata1[0].Id,
        SeasonName: selectedSeason.label,
        seasonid: selectedSeason.value,
        StyleName: selectedStyle.label,
        styleid: selectedStyle.value,
        ColorName: selectedColor.label,
        colorid: selectedColor.value,
        SizeName: selectedSize.label,
        sizeid: selectedSize.value,
        availableqty: availableQty,
        takenqty: parseInt(takenQty),
      };
      debugger;
      const updatedData = data.map((item) =>
        item.Id === detailId ? newDetail : item
      );

      setData(updatedData);

      setSelectedSeason({ label: "", value: 0 });
      setSelectedStyle({ label: "", value: 0 });
      setSelectedColor({ label: "", value: 0 });
      setSelectedSize({ label: "", value: 0 });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const postSaveFn = () => {
    const postData = {
      Id: Id,
      requisitiondate: requisitionDate,
      requisitionno: requisitionNo,
      Purpose: purposeSt,
      companyid: selectedCompany.value,
      buyerid: selectedBuyer.value,
      seasonid: selectedSeason.value,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
      Active: 1,
      Details: data.map((detail) => ({
        Id: detail.Id,
        SeasonID: detail.seasonid,
        StyleID: detail.StyleID,
        ColorID: detail.colorid,
        SizeID: detail.sizeid,
        AvailableQty: detail.availableqty,
        TakenQty: detail.takenqty,
        Active: 1,
      })),
    };

    instance
      .post(
        "InternalMovements/insert_internal_movement_requisition",
        JSON.stringify(postData)
      )
      .then((res) => {
        if (res.data.res === "UPDATED") {
          toast.success("Successfully Updated!");
          setTimeout(() => {
            history.push("/sample/internal-movement/list");
          }, 2000);
        } else {
          toast.error("Update failed. Please try again.");
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        toast.error("An error occurred. Please try again.");
      });
  };

  const deleteStyleDetails = (deletedData, resolve, status) => {};

  const addStyleTypeDetailsToList = () => {
    setAdditionalInformationUpdate([]);
  };

  const editAdditionalInformation = (rowData) => {
    debugger;
    var detailData = data.filter(
      (data) => data.tableData.id === rowData.tableData.id
    );
    setData(detailData);

    var buyerId = selectedBuyer.value;
    loadSeason(buyerId);
    setDetailId(detailData[0].Id);
    setSelectedSampleType({
      label: detailData[0].SampleType,
      value: detailData[0].SampleTypeId,
    });
   
    setSelectedSeason({
      label: detailData[0].SeasonName,
      value: detailData[0].seasonid,
    });

    setSelectedStyle({
      label: detailData[0].StyleName,
      value: detailData[0].StyleID,
    });

    loadStyleOptions(selectedCompany.value, buyerId);
    setSelectedColor({
      label: detailData[0].ColorName,
      value: detailData[0].colorid,
    });

    loadColorOptions(selectedCompany.value, buyerId, selectedStyle.value);
    debugger;
    setSelectedSize({
      label: detailData[0].SizeName,
      value: detailData[0].sizeid,
    });
    loadSizeOptions(
      selectedCompany.value,
      buyerId,
      selectedStyle.value,
      selectedColor.value
    );
    debugger;
    setAvailableQty(detailData[0].availableqty);
    setTakenQty(detailData[0].takenqty);
    debugger;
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
            <div className="form-group col-md-3">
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
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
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
                    value={requisitionNo}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label required">Department</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={departmentOptions}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedDepartment({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedDepartment.value,
                          label: selectedDepartment.label,
                        }}
                      />
                    )}
                    name="department"
                    control={control}
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label required">Company</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                      />
                    )}
                    name="company"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0 mt-3">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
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
                          loadStyleOptions(e.value);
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

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">
                    Season:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);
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

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">
                    Style:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="styleid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadColorOptions(
                              selectedCompany.value,
                              selectedBuyer.value,
                              e.value
                            );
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

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">
                    Color:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="colorid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadSizeOptions(
                              selectedCompany.value,
                              selectedBuyer.value,
                              selectedStyle.value,
                              e.value
                            );
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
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

            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">Size:</label>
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
                            setSelectedSize({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSize.value,
                            label: selectedSize.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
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
                              selectedCompany.value,
                              selectedBuyer.value,
                              selectedStyle.value,
                              selectedColor.value,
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
                            value: selectedSize.value,
                            label: selectedSize.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Sample Type:</label>
                </div>
                <div className="col-lg-7">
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

            <div className="form-group col-md-3">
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

            <div className="form-group col-md-3">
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
                    value={takenQty}
                    onChange={(e) => setTakenQty(e.target.value)}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Purpose:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="purpose"
                    value={purposeSt}
                    onChange={(e) => setPurposeOption(e.target.value)}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-12">
              <div className="d-flex justify-content-end">
                {detailsStatus !== 2 && (
                  <button
                    className={"btn btn-primary"}
                    onClick={AddToList}
                    style={{
                      height: "35px",
                      paddingTop: "5px",
                      marginRight: "10px",
                    }}
                  >
                    <i className="fa fa-plus-circle"></i> Update To List
                  </button>
                )}
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    marginRight: "10px",
                  }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back To List
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetform}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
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
                { title: "Season", field: "SeasonName" },
                { title: "Style", field: "StyleName" },
                { title: "Color", field: "ColorName" },
                { title: "Size", field: "SizeName" },
                { title: "Taken Qty", field: "takenqty" },
                {
                  title: "Action",
                  width: "250px",
                  centre: true,
                  render: (row) => (
                    <div className="pull-right">
                      <ul className="list-inline m-0">
                        <li className="list-inline-item">
                          <button
                            className="btn btn-success btn-sm rounded-0"
                            type="button"
                            data-toggle="tooltip"
                            title="Edit"
                            onClick={() => {
                              debugger;
                              editAdditionalInformation(row);
                            }}
                          >
                            <i className="fa fa-edit"></i>
                          </button>

                          <button
                            disabled={data.isjobdone == 0 ? false : true}
                            className="btn btn-danger btn-sm rounded-0"
                            onClick={() => deleteStyleDetails(row)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Delete"
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </li>
                      </ul>
                    </div>
                  ),
                },
              ]}
              data={data}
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
        <div className="form-group col-md-12 d-flex justify-content-end">
          {detailsStatus !== 2 && (
            <button
              style={{ height: "30px", paddingTop: "5px" }}
              className="btn btn-primary"
              onClick={(e) => {
                postSaveFn();
              }}
              // disabled={isSubmitDisabled}
            >
              <i className="fa fa-floppy-o"></i> Update
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default InternalMovementEdit;
