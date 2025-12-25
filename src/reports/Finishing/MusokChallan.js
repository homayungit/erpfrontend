import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function MusokChallan() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [challanOption, setChallanOption] = useState();
  const [selectedChallanNo, setSelectedChallanNo] = useState({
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
    // loadBuyerOptions();
    loadChallanNo();
  }, []);

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const loadChallanNo = () => {
    return instance
      .post("Challan/get_challan_list_by_challan_no")
      .then((res) => setChallanOption(res.data.res));
  };

  const resetForm = (e) => {
    setFromDates("");
    setToDates("");
  };

  const handleViews = () => {
    const challan = selectedChallanNo.value;
    // const challan = selectedChallanNo.label;

    if (challan) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Finishing/MusokChallan/MusokChallan.aspx?";
      src = src + "tkcnfrce=" + Token + "&challan=" + challan;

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
            <div className="row">
              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-4 text-right pt-3">
                    <label className="control-label">Challan NO:</label>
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
                          options={challanOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedChallanNo({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedChallanNo.value,
                            label: selectedChallanNo.label,
                          }}
                        />
                      )}
                      name="challanno"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-8">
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

export default MusokChallan;
