import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function WarehouseLineCapacityReport() {
  const [companyOption, setCompanyOption] = useState([]);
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
    loadCompany();
  }, []);

  const loadCompany = () => {
    instance
      .post(`Common/GetDropDownCompany`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSelectedCompany({ value: "", label: "" });
  };

  const handleViews = () => {
    debugger;

    debugger;
    // if (selectedCompany.value ? selectedCompany.value : 0) {
    var Token = localStorage.getItem("token");
    const companyId = selectedCompany.value ? selectedCompany.value : 0;

    var src =
      ReportBaseURL +
      "Finishing/WarehouseLineCapacity/WarehouseLineCapacity.aspx?";
    src = src + "tkcnfrce=" + Token + "&companyId=" + companyId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
    // } else {
    //   toast.error("Please Select All The Required Fields...!!!");
    // }
  };

  return (
    <>
      <ToastLoad />

      <div
        className="card-body"
        style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
      >
        <div className="form-row">
          <div className="form-group col-md-4">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Company:</label>
              </div>
              <div className="col-lg-6">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={companyOption}
                      onChange={(e) => {
                        onChange(e.label);
                        // setData([]);
                        setSelectedCompany({
                          label: e.label,
                          value: e.value,
                        });
                        // GetWarehouseLine(e.value ? e.value : 0);
                      }}
                      value={{
                        value: selectedCompany.value,
                        label: selectedCompany.label,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-6 justify-content-end">
            <div className="pull-right" style={{ marginRight: "2.5em" }}>
              <button className="btn btn-primary" onClick={() => handleViews()}>
                <i className="fa fa-search"> </i> View
              </button>
              <button className="btn btn-danger" onClick={resetForm}>
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default WarehouseLineCapacityReport;
