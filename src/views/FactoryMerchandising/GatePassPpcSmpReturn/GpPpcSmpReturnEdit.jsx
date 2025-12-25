import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import jwt_decode from "jwt-decode";

function GpPpcSmpReturnEdit() {
  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const [masterId, setMasterId] = useState();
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
  };

  useEffect(() => {
    GetMasterByID();
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(
        `MerchantSample/get_merchant_ppc_sample_rtn_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setQuantity(result[0].ReturnQty);
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
        }
      });
  };

  const postAllData = async () => {
    if (selectedBuyer.value && Quantity) {
      var masterData = {};

      masterData.id = Id;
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
            toast.success(`Successfully Updated`);
            setTimeout(function () {
              //   resetForm();
              backToList();
            }, 1200);
          } else {
            toast.error(`Data not update!!!`);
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
                        isDisabled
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
export default GpPpcSmpReturnEdit;
