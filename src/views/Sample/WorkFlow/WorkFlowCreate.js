import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import jwt_decode from "jwt-decode";
import * as Yup from "yup";

function WorkFlowCreate() {
  const history = useHistory();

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
    //licenseno: Yup.string().required("License No is required"),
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
  var decoded = jwt_decode(token);

  const globalValue = useContext(GlobalValue);

  const [TaskName, setTaskName] = useState();
  const [SlNo, setSlNo] = useState();
  const [WorkFlowTypeOption, setWorkFlowTypeOption] = useState([]);
  const [selectedWorkFlowType, setSelectedWorkFlowType] = useState({
    label: "",
    value: "",
  });
  const [Remarks, setRemarks] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  useEffect(() => {
    WorkflowType();
  }, []);

  const WorkflowType = () => {
    instance.post(`MaterialsRequisition/get_workflow_type`).then((res) => {
      setWorkFlowTypeOption(res.data.res);
    });
  };

  const resetForm = (e) => {
    setSelectedWorkFlowType({ label: "", value: "" });
    setSlNo("");
    setTaskName("");
    setRemarks("");
    setIsSubmitDisabled(false);
  };

  const postAllData = () => {
    debugger;
    const masterData = {};

    masterData.id = 0;
    masterData.slno = SlNo ? SlNo : 0;
    masterData.taskname = TaskName;
    masterData.workflowtypeid = selectedWorkFlowType.value
      ? selectedWorkFlowType.value
      : 0;
    masterData.remarks = Remarks;
    masterData.active = 1;
    masterData.ssogno = 0;

    const master = { ...masterData, ...globalValue };

    if (masterData.taskname) {
      instance
        .post(
          "MaterialsRequisition/CreateUpdateCommonTask",
          JSON.stringify(master)
        )
        .then(
          (res) =>
            res.data.res == "Duplicate found"
              ? toast.error(res.data.res)
              : toast.success("Saved"),
          resetForm()
        )
        .catch((error) => {
          setIsSubmitDisabled(false);
        });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
      setIsSubmitDisabled(false);
    }
  };

  return (
    <>
      <ToastLoad />

      <div className="row ">
        <div className="col-md-5">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-3  control-label required">SL NO:</label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="number"
                  placeholder="Enter SL NO"
                  style={inputStyle}
                  name="SlNo"
                  id="SlNo"
                  value={SlNo}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setSlNo(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Task Name:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter Task Name"
                  style={inputStyle}
                  name="TaskName"
                  id="TaskName"
                  value={TaskName}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setTaskName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Workflow Type:
              </label>
              <div className="col-md-7">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={WorkFlowTypeOption}
                      onChange={(e) => {
                        setSelectedWorkFlowType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedWorkFlowType.value,
                        label: selectedWorkFlowType.label,
                      }}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                  // isDisabled={data.length>0}
                />
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-3  control-label">Remarks:</label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter Remarks"
                  style={inputStyle}
                  name="Remarks"
                  id="Remarks"
                  value={Remarks}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setRemarks(e.target.value);
                  }}
                />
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
                onClick={(e) => {
                  setIsSubmitDisabled(true);
                  postAllData();
                }}
                disabled={isSubmitDisabled}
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
    </>
  );
}
export default WorkFlowCreate;
