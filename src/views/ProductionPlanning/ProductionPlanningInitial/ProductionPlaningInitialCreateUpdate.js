import React, { useContext, useEffect, useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { Controller } from "react-hook-form";
import Select from "react-select";

function ProductionPlanningInitial() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [checkbox, setcheckbox] = useState(true);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const { Id } = useParams();

  var initialValue = {
    id: "",
    operatorHelper: "",
    avgSMV: "",
    avgEffi: "",
    workinghour: "",
  };

  const [editdata, seteditdata] = useState(initialValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  useEffect(() => {
    //GetByID();
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  function onChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    setcheckbox(e.target.checked);
  }

  // const GetByID = async () => {
  //     const result = await instance.post(`ProductionPlanning/Get`);
  //     seteditdata(result.data.res.[0]);
  // };

  const GetByID = async (value) => {
    debugger;
    const result = await instance
      .post(`ProductionPlanning/Get/${
        encodeURIComponent(value)}`)
      .then((res) => {
        seteditdata((f) => initialValue);
        seteditdata(res.data.res[0]);
      });

    //console.log(editdata);
  };

  const schema = Yup.object().shape({
    buyer: Yup.string().required("Buyer is required"),
    operatorHelper: Yup.string().required("Operator Helper is required"),
    avgSMV: Yup.string().required("Average SMV is required"),
    avgEffi: Yup.string().required("Average Efficiency is required"),
    workinghour: Yup.string().required("Working Hour is required"),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };

  const onSubmit = async (data) => {
    debugger;
    var fdata = { ...data, ...globalValue };
    fdata.buyer = selectedBuyer.value;
    fdata.id = fdata.id ? fdata.id : 0;
    console.log(fdata);
    await instance
      .post("ProductionPlanning/CreateUpdate", JSON.stringify(fdata))
      .catch((error) => console.log(error))
      .finally(toast.success("Successfully updated!!!"));

    selectedBuyer.label = "";
    selectedBuyer.value = "";
    seteditdata((f) => initialValue);
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  return (
    <Fragment>
      <ToastLoad />

      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <input
            type="hidden"
            name="id"
            value={editdata.id}
            onChange={onInputChange}
            ref={register}
          />

          <div className="col-md-5">
            <div className="form-horizontal">
              <div className="row form-group">
                <div className="col-lg-3 text-right">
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
                          GetByID(e.value);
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
                  {errors.buyer && (
                    <span style={{ color: "hotpink" }}>
                      {errors.buyer.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Operator Helper:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="operatorHelper"
                    value={editdata.operatorHelper}
                    onChange={onInputChange}
                    placeholder="Enter Operator Helper"
                    ref={register}
                  />
                  {errors.operatorHelper && (
                    <span style={{ color: "hotpink" }}>
                      {errors.operatorHelper.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Average SMV:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="avgSMV"
                    value={editdata.avgSMV}
                    onChange={onInputChange}
                    placeholder="Enter Average SMV"
                    ref={register}
                  />
                  {errors.avgSMV && (
                    <span style={{ color: "hotpink" }}>
                      {errors.avgSMV.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Average Efficiency:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="avgEffi"
                    value={editdata.avgEffi}
                    onChange={onInputChange}
                    placeholder="Enter Average Efficiency"
                    ref={register}
                  />
                  {errors.avgEffi && (
                    <span style={{ color: "hotpink" }}>
                      {errors.avgEffi.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Working Hour:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="workinghour"
                    value={editdata.workinghour}
                    onChange={onInputChange}
                    placeholder="Enter Working Hour"
                    ref={register}
                  />
                  {errors.workinghour && (
                    <span style={{ color: "hotpink" }}>
                      {errors.workinghour.message}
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
                  <i className="fa fa-floppy-o"></i> Update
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
    </Fragment>
  );
}

export default ProductionPlanningInitial;
