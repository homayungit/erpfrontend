import React, { useEffect, useState, useContext, Fragment } from "react";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

const SampleStageExpiryEdit = () => {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [fetchData, setFetchData] = useState({
    stageExpiryObj: null,
    noOFDays: 0,
    buyerOption: [],
    selectedBuyer: {
      label: "",
      value: 0,
    },
    sampleOption: [],
    selectedSample: {
      label: "",
      value: 0,
    },
  });

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control, reset } = useForm({
    mode: "onTouched",
  });

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) =>
        setFetchData((prev) => ({ ...prev, buyerOption: res.data.res }))
      );
  };

  const loadSampleType = () => {
    instance
      .post("sample/get_sampletype")
      .then((res) =>
        setFetchData((prev) => ({ ...prev, sampleOption: res.data.res }))
      );
  };

  const fetchStageExpiryFunc = async (id) => {
    await instance
      .post(
        "SampleStageExpiry/get_smpStageExpiry_by_id/" + encodeURIComponent(id)
      )
      .then((res) => {
        const result = JSON.parse(res?.data?.res);

        const stageExpiryObj = result ? result[0] : null;
        setFetchData((prev) => ({
          ...prev,
          stageExpiryObj: stageExpiryObj,
          noOFDays: stageExpiryObj?.noOFDays,
          selectedBuyer: {
            label: stageExpiryObj?.BuyerName,
            value: stageExpiryObj?.buyerId,
          },
          selectedSample: {
            label: stageExpiryObj?.SampleType,
            value: stageExpiryObj?.sampleStageId,
          },
        }));
      })
      .catch((err) => {
        console.log("Error to fetch List: ", err?.message);
      });
  };

  useEffect(() => {
    const path = history.location.pathname;
    const id = path.split("/").pop();
    if (id) {
      fetchStageExpiryFunc(id);
      loadBuyerOptions();
      loadSampleType();
    }
  }, [history?.location?.pathname]);

  const submitToUpdateFunc = async () => {
    const buyerId = fetchData?.selectedBuyer?.value;
    const sampleStageId = fetchData?.selectedSample?.value;
    const noOFDays = fetchData?.noOFDays;
    const id = fetchData?.stageExpiryObj?.id;

    if (!buyerId || buyerId == 0) {
      toast.error("Please select Buyer");
      return;
    }
    if (!sampleStageId || sampleStageId == 0) {
      toast.error("Please select Sample Stage");
      return;
    }
    if (!noOFDays || noOFDays == 0) {
      toast.error("Please enter No Of Days");
      return;
    }

    var updatedData = await [
      {
        id,
        buyerId,
        sampleStageId,
        noOFDays,
      },
    ];

    const masterData = await {
      sampleStageList: JSON.stringify(updatedData),
      ...globalValue,
    };

    await instance
      .post("SampleStageExpiry/CreateSampleStageExpiry", masterData)
      .then((res) => {
        const updateResult = res?.data?.res ? res.data.res : null;
        if (updateResult?.statusCode == 200) {
          toast.success(updateResult?.message);
          setTimeout(() => {
            backToList();
            setFetchData({
              stageExpiryObj: null,
              noOFDays: 0,
              buyerOption: [],
              selectedBuyer: {
                label: "",
                value: 0,
              },
              sampleOption: [],
              selectedSample: {
                label: "",
                value: 0,
              },
            });
          }, 1000);
        }
      })
      .catch((err) => {
        toast.error("Failed to Update !");
      });
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <Fragment>
      <ToastLoad />
      <div
        className="card-body"
        style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
      >
        <div className="form-row pt-1">
          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label required">Buyer:</label>
              </div>
              <div className="col-md-8 pb-0">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={fetchData.buyerOption}
                      onChange={(e) => {
                        setFetchData((prev) => ({
                          ...prev,
                          selectedBuyer: {
                            label: e.label,
                            value: e.value,
                          },
                        }));
                      }}
                      value={{
                        value: fetchData?.selectedBuyer.value,
                        label: fetchData?.selectedBuyer.label,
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
          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label required">Sample Stage:</label>
              </div>
              <div className="col-md-8 pb-0">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={fetchData.sampleOption}
                      onChange={(e) => {
                        setFetchData((prev) => ({
                          ...prev,
                          selectedSample: {
                            label: e.label,
                            value: e.value,
                          },
                        }));
                      }}
                      value={{
                        value: fetchData?.selectedSample.value,
                        label: fetchData?.selectedSample.label,
                      }}
                    />
                  )}
                  name="sampleStageId"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label required">No Of Days:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  type="number"
                  style={inputStyle}
                  name="noOFDays"
                  value={fetchData?.noOFDays}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^\d*$/.test(val)) {
                      setFetchData((prev) => ({ ...prev, noOFDays: val }));
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="form-row d-flex justify-content-end mt-2">
          <button
            style={{ height: "30px" }}
            className="btn btn-primary text-center"
            onClick={(e) => {
              submitToUpdateFunc();
            }}
          >
            Submit
          </button>
          <button
            className="btn btn-info text-center"
            onClick={backToList}
            style={{ height: "30px", paddingTop: "5px" }}
          >
            <i className="fa fa-arrow-left"> </i> Back To List
          </button>
        </div>
      </div>
    </Fragment>
  );
};

export default SampleStageExpiryEdit;
