import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function DailyLineWiseProductionStatus() {
  const [fromDate, setFromDate] = useState(null);
  const [floorOption, setFloorOption] = useState();
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });

  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadFloor();
    loadCompanyOptions();
  }, []);
  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompany(res.data.res));
  };

  const loadFloor = (companyid) => {
    setFloorOption(null);
    setSelectedFloor({ label: "", floor: "" });

    return instance
      .post(`Common/getFloorByCompany/${
        encodeURIComponent(companyid)}`)
      .then((res) => setFloorOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setFromDate("");
    setFloorOption([]);
    setSelectedFloor({ value: "", label: "" });
    setSelectedCompany({ value: "", label: "" });
    loadFloor();
  };

  const handleViews = () => {
    debugger;
    const fromdate = fromDate ? fromDate : "";
    const floorId = selectedFloor.label ? selectedFloor.label : "0";
    const company =
      selectedCompany.value === undefined || selectedCompany.value === ""
        ? "0"
        : selectedCompany.value;

    // if ((fromdate !== ""||fromdate!=="undefined" || fromdate!==0) && (floorId!=="" ||floorId!=="undefined"||floorId!==0)) {
    if (fromdate && selectedCompany.value) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "PPC/DailyLinewiseProductionStatus/DailyLinewiseProductionStatus.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&floorId=" +
        floorId +
        "&company=" +
        company;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      debugger;
      toast.error("Please Select All The Required Fields...!!!");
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
                    <label className="control-label required">Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromDate"
                      id="fromDate"
                      // defaultValue={fromDate}
                      value={fromDate}
                      onChange={(e) => {
                        debugger;
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Company :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={company}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              loadFloor(e.label);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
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
                    <label className="control-label ">Floor:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloor.value,
                            label: selectedFloor.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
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

export default DailyLineWiseProductionStatus;
