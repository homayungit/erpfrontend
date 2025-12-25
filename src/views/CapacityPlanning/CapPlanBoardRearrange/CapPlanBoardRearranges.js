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
import jwt_decode from "jwt-decode";
import LoaderBar from "src/reusable/LoaderBar";
import AsyncSelect from "react-select/async";
function CapPlanBoardRearranges() {
  const history = useHistory();
  const [isShow, setTIsShow] = useState(true);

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
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [planDate, setPlanDate] = useState();
  const [isProductionDay, setIsProductionDay] = useState("F");
  const [reason, setReason] = useState();
  const [remarks, setRemarks] = useState();
  const [companyData, setCompanyData] = useState();

  useEffect(() => {
    loadUserOptions();
    loadHCompanyOptions();
  }, []);
  const loadHCompanyOptions = () => {
    return instance.post("Common/GetDropDownCompany").then((res) => {
      setCompanyData(res.data.res);
    });
  };
  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    //debugger;
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
        //console.log(arr);
      });
  };

  const handelChangeChallanCheckBox = (e) => {
    //debugger;
    if (e.target.checked == true) {
      setIsProductionDay("B");
    } else {
      setIsProductionDay("F");
    }
  };

  const resetForm = (e) => {
    setPlanDate("");
    setIsProductionDay("F");
    setReason("");
    setSelectedUser({ label: "", value: "" });
    setSelecteCompany({ label: "", value: "" });
    setRemarks("");
  };

  const postAllData = () => {
    const masterData = {};

    masterData.id = 0;
    masterData.companyid = selectedCompany ? selectedCompany.value : "";
    masterData.plandate = planDate;
    masterData.isproductionday = isProductionDay;
    masterData.reason = reason;
    masterData.approvedby = selectedUser.value ? selectedUser.value : 0;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.comments = remarks;

    const master = { ...masterData, ...globalValue };
    debugger;
    if (masterData.plandate && masterData.reason && masterData.companyid) {
      setTIsShow(false);
      instance
        .post(
          "PlanBoardRearrange/CreateCapPlanningBoardRearrange",
          JSON.stringify(master)
        )
        .then((res) => {
          //debugger;
          if (parseInt(res.data.res) > 0) {
            toast.success("Saved");
            setTIsShow(true);
            resetForm();
          } else {
            toast.error("Error");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="row ">
        <div className="col-md-5">
          <div className="form-horizontal">
            {/* <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Company:
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="companyid"
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          value={selectedCompany}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadHCompanyOptions}
                          //onInputChange={handleInputChange}
                          onChange={handleChangeCompany}
                        />
                      }
                    />
                    {errors.companyid && (
                      <span style={{ color: "hotpink" }}>
                        {errors.companyid.value.message}
                      </span>
                    )}
                  </div>
                </div> */}
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Company:
              </label>
              <div className="col-lg-7">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      // getOptionLabel={(e) => e.username}
                      //  getOptionValue={(e) => e.id}
                      options={companyData ? companyData : []}
                      onChange={(e) => {
                        //debugger;

                        setSelecteCompany({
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
                  name="user"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Plan Date:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="date"
                  //placeholder="Enter Cover Van No"
                  style={inputStyle}
                  name="planDate"
                  id="planDate"
                  //min="0"
                  //step="1"
                  value={planDate}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setPlanDate(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">
                Is Production Day:
              </label>
              <div className="col-md-7">
                <input
                  style={{ height: "20px", width: "20px" }}
                  type="checkbox"
                  id="isProductionDay"
                  checked={isProductionDay == "B" ? "checked" : ""}
                  onChange={handelChangeChallanCheckBox}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Reason:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  //placeholder="Enter Cover Van No"
                  style={inputStyle}
                  name="reason"
                  id="reason"
                  //min="0"
                  //step="1"
                  value={reason}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setReason(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">Approved By:</label>
              <div className="col-lg-7">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      // getOptionLabel={(e) => e.username}
                      //  getOptionValue={(e) => e.id}
                      options={userList ? userList : []}
                      onChange={(e) => {
                        //debugger;
                        loadUserOptions(e.label);
                        onChange(e.label);
                        setSelectedUser({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadUserOptions(val);
                          //setisView(false);
                        }
                      }}
                      value={{
                        value: selectedUser.value,
                        label: selectedUser.label,
                      }}
                    />
                  )}
                  name="user"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">Remarks:</label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  //placeholder="Enter Cover Van No"
                  style={inputStyle}
                  name="remarks"
                  id="remarks"
                  //min="0"
                  //step="1"
                  value={remarks}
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
                onClick={postAllData}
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
      {isShow ? <></> : <LoaderBar />}
    </>
  );
}
export default CapPlanBoardRearranges;
