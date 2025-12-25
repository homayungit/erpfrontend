import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import jwt_decode from "jwt-decode";

function PoTransferOrderCreate() {
  const globalValue = useContext(GlobalValue);

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [protoNo, setProtoNo] = useState("");
  const [itemNumber, setItemNumber] = useState("");
  const [deliveryPlace, setDeliveryPlace] = useState("");
  const [destinationPlace, setDestinationPlace] = useState("");
  const [setCode, setSetCode] = useState("");
  const [fgModel, setFgModel] = useState("");
  const [colorName, setColorName] = useState("");
  const [poNo, setPoNo] = useState("");
  const [shipDate, setShipDate] = useState("");
  const [buyDate, setBuyDate] = useState("");
  const [size, setSize] = useState("");

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    // marginRight: "10px",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance.post(`Common/buyerwiseseason/${
      encodeURIComponent(buyer)}`).then((res) => {
      setSeason(res.data.res);
    });
  };

  const handleChangeSeason = (value) => {
    var buyer = selectedBuyer.value;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
        encodeURIComponent(value)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSeason([]);
    setStyleOption([]);
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setProtoNo("");
    setItemNumber("");
    setDeliveryPlace("");
    setDestinationPlace("");
    setSetCode("");
    setFgModel("");
    setColorName("");
    setPoNo("");
    setShipDate("");
    setBuyDate("");
    setSize("");
  };

  const postAllData = () => {
    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedBuyer.label &&
      selectedSeason.label &&
      selectedStyle.label &&
      poNo &&
      fgModel &&
      colorName &&
      size &&
      shipDate &&
      buyDate
    ) {
      instance
        .post(
          "PoTransfer/Fin_Po_Transfer_Order_Insert",
          JSON.stringify({
            buyerid: selectedBuyer.value,
            seasonid: selectedSeason.value,
            styleid: selectedStyle.value,
            stylename: selectedStyle.label,
            buyername: selectedBuyer.label,
            seasonname: selectedSeason.label,
            pono: poNo,
            fgmodel: fgModel,
            colorname: colorName,
            size: size,
            shipdate: shipDate,
            buydate: buyDate,
            setcode: setCode,
            destinationplace: destinationPlace,
            deliveryplace: deliveryPlace,
            protono: protoNo,
            itemnumber: itemNumber,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          })
        )
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            toast.success(`Successfully Saved`);
          } else if (parseInt(res.data.res) == 0) {
            toast.warn(`Data already exist`);
          } else {
            toast.error(`Error`);
          }

          setTimeout(function () {
            backToList();
          }, 1200);
        });
    } else {
      setTimeout(function () {
        toast.error(`Please select all required fields`);
      }, 800);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeason([]);
                            setStyleOption([]);
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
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
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyleOption([]);
                              setSelectedStyle({ value: "", label: "" });

                              handleChangeSeason(e.value);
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
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            onChange={(e) => {
                              onChange(e.label);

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
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="poNo"
                      id="poNo"
                      value={poNo}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setPoNo(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      FG Model / Color Code:
                    </label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="fgModel"
                      id="fgModel"
                      value={fgModel}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setFgModel(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Color Name:
                    </label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="colorName"
                      id="colorName"
                      value={colorName}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setColorName(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Size :
                    </label>
                    <div className="col-lg-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="size"
                        id="size"
                        value={size}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setSize(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Ship Date:
                    </label>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="shipDate"
                        id="shipDate"
                        value={shipDate}
                        onChange={(e) => {
                          setShipDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Buy Date:
                    </label>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="buyDate"
                        id="buyDate"
                        value={buyDate}
                        onChange={(e) => {
                          setBuyDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Proto No:</label>
                    <div className="col-lg-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="protoNo"
                        id="protoNo"
                        value={protoNo}
                        onChange={(e) => {
                          setProtoNo(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Set Code:</label>
                    <div className="col-lg-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="setCode"
                        id="setCode"
                        value={setCode}
                        onChange={(e) => {
                          setSetCode(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Destination Place:
                    </label>
                    <div className="col-lg-8">
                      <textarea
                        autocomplete="off"
                        className="col-lg-12"
                        // placeholder="Enter Remarks"
                        value={destinationPlace}
                        onChange={(e) => {
                          setDestinationPlace(e.target.value);
                        }}
                        name="destinationPlace"
                        id="destinationPlace"
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Delivery Place:
                    </label>
                    <div className="col-lg-8">
                      <textarea
                        autocomplete="off"
                        className="col-lg-12"
                        // placeholder="Enter Remarks"
                        value={deliveryPlace}
                        onChange={(e) => {
                          setDeliveryPlace(e.target.value);
                        }}
                        name="deliveryPlace"
                        id="deliveryPlace"
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Item Number:
                    </label>
                    <div className="col-lg-8">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="itemNumber"
                        id="itemNumber"
                        value={itemNumber}
                        onChange={(e) => {
                          setItemNumber(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Created By:
                    </label>
                    <div className="col-lg-8">
                      <input
                        type="text"
                        style={inputStyle}
                        defaultValue={username}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="form-group col-md-3 justify-content-end"
                style={{ paddingRight: "18px" }}
              >
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      // setIsSubmitDisabled(true);
                      postAllData();
                    }}
                    // disabled={isSubmitDisabled}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    SUBMIT
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default PoTransferOrderCreate;
