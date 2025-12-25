import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import jwt_decode from "jwt-decode";
import { useParams } from "react-router-dom/cjs/react-router-dom.min";

function SMPBuyerIeSmvEdit() {
  const history = useHistory();
  const { Id, Version } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [sampleOption, setSampleOption] = useState([]);
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await instance
      .post(
        `sample/get_sample_IE_Buyer_Smv_Details/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(Version)}`
      )
      .then((res) => {
        var val = JSON.parse(res.data.res)[0];
        debugger;
        if (val) {
          setSelectedBuyer({
            label: val.buyerName,
            value: val.buyerId,
          });
          setSelectedBrand({
            label: val.brandName,
            value: val.brandId,
          });
          setSelectedSeason({
            label: val.seasonName,
            value: val.seasonId,
          });
          setSelectedStyle({
            label: val.styleName,
            value: val.styleId,
          });
          setSelectedSample({
            label: val.sampleTypeName,
            value: val.sampleTypeId,
          });
          setData(val.StyleTypes);
        }
      });
  };

  const postAllData = async () => {
    setIsSubmitDisabled(true);
    if (
      data.some((val) =>
        val.operations.some(
          (op) =>
            parseFloat(op.OperationId) === 0 &&
            (parseFloat(op.Smv) === 0 || !op.Smv)
        )
      )
    ) {
      toast.error("Enter Required Fields !");
      return;
    }
    var detailsData = [];
    data.forEach((val) =>
      val.operations.forEach((operation) => {
        if (parseFloat(operation.Smv) > 0)
          detailsData.push({
            id: operation.SmvDetailsId,
            styleTypeId: parseInt(val.styleTypeId),
            operationId: parseInt(operation.OperationId),
            smv: parseFloat(operation.Smv),
            version: val.version,
            active: 1,
          });
      })
    );

    var masterData = {
      id: Id,
      buyerId: parseInt(selectedBuyer.value),
      brandId: parseInt(selectedBrand.value),
      seasonId: parseInt(selectedSeason.value),
      styleId: parseInt(selectedStyle.value),
      sampleTypeId: parseInt(selectedSample.value),
      active: 1,
      detailsData: detailsData,
      userid: parseInt(globalValue.userid),
      adloginid: globalValue.adloginid,
    };

    if (detailsData.length > 0) {
      await instance
        .post("sample/sample_IE_Buyer_Smv_Create", JSON.stringify(masterData))
        .then((res) => {
          console.log(res.data.res);
          if (parseInt(res.data.res) > 0) {
            sendIEdataToHeadOffice(parseInt(res.data.res));
            toast.success("Successful !");
            loadData();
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

  const sendIEdataToHeadOffice = (masterId) => {
    instance.post(
      `hoRequisition/get_SOSL_IE_Sample_Data/${encodeURIComponent(masterId)}`
    );
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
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
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled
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
                  <label className="col-md-4  control-label required">
                    Style/CC/Article :
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          isDisabled
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Sample Type:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleOption}
                        value={{
                          value: selectedSample.value,
                          label: selectedSample.label,
                        }}
                        isDisabled
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-9  d-flex justify-content-end">
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-primary"
                onClick={backToList}
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </div>
          </div>
          {data.length > 0 && (
            <div>
              <div className="row">
                <div className="col-md-12 ">
                  {data.map((val) => {
                    return (
                      <div
                        style={{ backgroundColor: "white", marginTop: "5px" }}
                      >
                        <div className="form-row p-2">
                          <div className="form-group row col-md-12 d-flex justify-content-between align-items-center">
                            <h2 className="pl-5">{val.styleTypeName}</h2>
                            <h5>Version : {val.version}</h5>
                          </div>

                          {val.operations.map((operation) => (
                            <div className="form-group col-md-2">
                              <div className="row">
                                <div className="col-lg-7 text-right">
                                  <label
                                    className={`control-label ${
                                      operation.OperationId !== 0
                                        ? ""
                                        : "required"
                                    }`}
                                  >
                                    {operation.OperationName}:
                                  </label>
                                </div>
                                <div className="col-md-5 pb-0">
                                  <input
                                    id={
                                      "StyleOption" +
                                      val.styleTypeId +
                                      "Operation" +
                                      operation.OperationId
                                    }
                                    type="number"
                                    style={inputStyle}
                                    value={operation.Smv}
                                    readOnly={operation.CreatedBy > 0}
                                    onChange={(e) => {
                                      setData(
                                        data.map((obj) =>
                                          obj.operations
                                            ? {
                                                ...obj,
                                                operations: obj.operations.map(
                                                  (inner) =>
                                                    obj.styleTypeId ===
                                                      val.styleTypeId &&
                                                    inner.OperationId ===
                                                      operation.OperationId
                                                      ? {
                                                          ...inner,
                                                          Smv:
                                                            e.target.value || 0,
                                                        }
                                                      : inner
                                                ),
                                              }
                                            : obj
                                        )
                                      );
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="d-flex justify-content-end mt-4">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-success"
                  isDisabled={isSubmitDisabled}
                  onClick={() => {
                    postAllData();
                  }}
                >
                  Submit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export default SMPBuyerIeSmvEdit;
