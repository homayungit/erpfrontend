import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import makeAnimated from "react-select/animated";

function GpPpcSmpReturnCreate() {
  const history = useHistory();

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const globalValue = useContext(GlobalValue);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [Quantity, setQuantity] = useState();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    //  textAlign: "right",
  };

  useEffect(() => {
    loadBuyer();
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: "" });
    setQuantity(0);
    setIsSubmitDisable(false);
  };

  const postAllData = async () => {
    if (selectedBuyer.value && Quantity) {
      var masterData = {};

      masterData.id = 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.returnqty = Quantity;
      masterData.comments = null;
      masterData.ischeck = 1;

      const master = { ...masterData, ...globalValue };

      await instance
        .post(
          "MerchantSample/MerchantPPCSampleReturnAddUpdate",
          JSON.stringify(master)
        )
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            toast.success(`Successfully Saved`);
            setTimeout(function () {
              resetForm();
              //   backToList();
            }, 1200);
          } else {
            toast.error(`Data not saved!!!`);
            setIsSubmitDisable(false);
          }
        });
    } else {
      toast.error(`Please select all required filed.`);
      setIsSubmitDisable(false);
    }
  };

  return (
    <div>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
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
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          setQuantity(0);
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
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Quantity:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="number"
                    style={inputStyle}
                    value={Quantity ? Quantity : ""}
                    onChange={(e) => {
                      setQuantity(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
              <div className="form-row justify-content-end">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => {
                      setIsSubmitDisable(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisable}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i> Submit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{
                      borderRadius: "4px",
                    }}
                  >
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default GpPpcSmpReturnCreate;
