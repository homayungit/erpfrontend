import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

const TableBasedSpreadCutUtilization = () => {
  const [fromdates, setFromDates] = useState("");
  const [todates, setToDates] = useState("");

  const [reportTypeOption, setReportTypeOption] = useState([
    {
      label: "Table Utilization Details",
      value: 1,
    },
    {
      label: "Table Utilization Summary",
      value: 2,
    },
  ]);
  const [selectedReportTypeId, setSelectedReportTypeId] = useState({
    label: "",
    value: "",
  });
  const [companyOption, setCompanyOption] = useState();
  const [selectedCompanyId, setSelectedCompanyId] = useState({
    label: "",
    value: "",
  });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [tableOption, setTableOption] = useState();
  const [selectedTableId, setSelectedTableId] = useState({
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
  const { register, control, reset } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadCompanyId();
    loadTableId();
  }, []);

  const loadCompanyId = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyOption(res.data.res));
  };
  const loadFloorId = (companyLabel) => {
    const company = encodeURIComponent(companyLabel);

    return instance
      .post(`Common/getFloorByCompany/${company}`)
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadTableId = () => {
    return instance
      .post("cuttingSpreading/GetDropDownCutLayTable")
      .then((res) => setTableOption(res.data.res));
  };

  const resetForm = (e) => {
    loadFloorId();
    loadTableId();
    setSelectedFloorId({
      label: "",
      value: "",
    });
    setSelectedTableId({
      label: "",
      value: "",
    });
    setFromDates("");
    setToDates("");
    reset();
  };

  const handleViews = () => {
    const fromDate = encodeURIComponent(fromdates);
    const toDate = encodeURIComponent(todates);
    const companyId = encodeURIComponent(selectedCompanyId?.value);
    const floorId = encodeURIComponent(selectedFloorId.value ?? "0");
    const tableId = encodeURIComponent(selectedTableId.value ?? "0");
    const reportTypeId = selectedReportTypeId.value;

    const reportURL =
      reportTypeId === 2
        ? "Cutting/CutLay/TableBasedSpreadCutUtilizationSummary/TableBasedSpreadCutUtilizationSummary.aspx?"
        : "Cutting/CutLay/TableBasedSpreadCutUtilization/TableBasedSpreadCutUtilization.aspx?";

    if (fromDate && toDate && companyId && reportTypeId) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + reportURL;
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromDate +
        "&todate=" +
        toDate +
        "&companyId=" +
        companyId +
        "&floorId=" +
        floorId +
        "&tableId=" +
        tableId;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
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
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      onChange={(e) => {
                        setFromDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      onChange={(e) => {
                        setToDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Company:</label>
                  </div>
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadFloorId(e.label);
                            setSelectedCompanyId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedCompanyId.value,
                            label: selectedCompanyId.label,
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
                    <label className="control-label">Floor:</label>
                  </div>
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
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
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
                    <label className="control-label">Table:</label>
                  </div>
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
                          options={tableOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedTableId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedTableId.value,
                            label: selectedTableId.label,
                          }}
                        />
                      )}
                      name="table"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Report Type:
                    </label>
                  </div>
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
                          options={reportTypeOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedReportTypeId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedReportTypeId.value,
                            label: selectedReportTypeId.label,
                          }}
                        />
                      )}
                      name="table"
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
};

export default TableBasedSpreadCutUtilization;
