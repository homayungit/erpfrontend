import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Select from "react-select";
import * as Yup from "yup";
import makeAnimated from "react-select/animated";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

function CreateBuyerConProj() {
  const animatedComponents = makeAnimated();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const schema = Yup.object().shape({
    //id: Yup.number(),
    buyerName: Yup.string().required("Buyer Name is required"),
    sl: Yup.number(0).required("Sl is required"),
    teamLeader: Yup.string().required("Team Leader is required"),
  });
  function resetForm(e) {
    setSelectedBuyerList([]);
    setAllBuyers("");
    e.preventDefault();
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyerList, setSelectedBuyerList] = useState([]);
  const [allBuyers, setAllBuyers] = useState("");

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
  };

  const onSubmit = async (data) => {
    data.id = 0;
    data.active = 1;
    var fdata = { ...data, allBuyers, ...globalValue };
    await instance
      .post("BuyerConProj/CreateUpdate", JSON.stringify(fdata))
      .then((res) => {
        res.data.res == "Duplicate found"
          ? toast.success(res.data.res)
          : toast.success("Saved");
        setSelectedBuyerList([]);
        setAllBuyers("");
        reset();
      })
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-5">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Buyer Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="buyerName"
                    placeholder="Enter Buyer Name"
                    ref={register}
                  />
                  {errors.buyerName && (
                    <span style={{ color: "hotpink" }}>
                      {errors.buyerName.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label ">
                  Related Buyers:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="fabricColorCode"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        isMulti
                        isClearable
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 99999,
                          }),
                        }}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={buyerOption || []}
                        value={selectedBuyerList}
                        components={animatedComponents}
                        onChange={(e) => {
                          if (e) {
                            setSelectedBuyerList(e);
                            var buyers = e.map(function (item) {
                              return item["value"];
                            });
                            setAllBuyers(buyers.toString());
                          } else {
                            setSelectedBuyerList([]);
                          }
                        }}
                      />
                    )}
                  />
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label required">Sl:</label>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    min="0"
                    step="1"
                    type="number"
                    style={inputStyle}
                    name="sl"
                    placeholder="Enter Sl."
                    ref={register}
                  />

                  {/* {errors.sl && <span style={{ color: "hotpink" }}>{errors.sl.message}</span>} */}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Team Leader:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="teamLeader"
                    placeholder="Enter Team Leader Name"
                    ref={register}
                  />
                  {errors.teamLeader && (
                    <span style={{ color: "hotpink" }}>
                      {errors.teamLeader.message}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-5 ">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-floppy-o"></i> Save
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreateBuyerConProj;
