import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { Controller } from "react-hook-form";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";

function EditSeason() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    // history.goBack();
    // reset();
    window.close();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    year: "",
    mainseasonname: "",
    seasonname: "",
    remarks: "",
  };

  const [editdata, seteditdata] = useState(initialValue);
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: "" });
  const [year, setYear] = useState();

  const loadYearOptions = () => {
    return instance
      .post("Common/GetYear")
      .then((res) => setYearOption(res.data.res));
  };

  useEffect(() => {
    GetByID();
    loadYearOptions();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(
      `Season/GetByID/${encodeURIComponent(Id)}`
    );

    seteditdata(result.data.res);
    setSelectedYear({
      label: result.data.res.year,
      value: result.data.res.year,
    });
  };
  const schema = Yup.object().shape({
    mainseasonname: Yup.string().required("Season Name is required"),
    seasonname: Yup.string().required("Season Name is required"),
  });
  const { register, handleSubmit, errors, control, reset } = useForm({
    resolver: yupResolver(schema),
  });
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };
  const onSubmit = async (data) => {
    data.year = selectedYear?.label;
    if (data.year == null) {
      toast.error("Please select Year...");
      return;
    }

    var fdata = {
      id: data.id,
      seasonname: data.seasonname,
      mainseasonname: data.mainseasonname,
      remarks: data.remarks,
      year: data.year,
      ...globalValue,
    };
    debugger;
    await instance
      .post("Season/CreateUpdate", JSON.stringify(fdata))
      .then((res) => {
        if (parseInt(res.data.res) > 0) {
          toast.success("Updated Successfully");
          setTimeout(function () {
            window.close();
          }, 1500);
        } else {
          toast.error("Not Updated");
          // history.goBack();
        }
      })
      .catch((error) => {
        console.log(error);
      })

      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  return (
    <>
      <ToastLoad />

      <div>
        {editdata.id > 0 ? (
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
                    <label className="col-md-3  control-label required">
                      Year :
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="year"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={yearOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedYear({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedYear.value,
                              label: selectedYear.label,
                            }}
                            ref={register}
                          />
                        )}
                      />
                      {errors.year && (
                        <span style={{ color: "hotpink" }}>
                          {errors.year.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="row form-group">
                    <label className="col-md-3  control-label required">
                      Season Name:
                    </label>
                    <div className="col-md-8 ">
                      <input
                        type="text"
                        style={inputStyle}
                        name="mainseasonname"
                        value={editdata.mainseasonname}
                        onChange={onInputChange}
                        placeholder="Enter Season Name"
                        ref={register}
                      />
                      {errors.mainseasonname && (
                        <span style={{ color: "hotpink" }}>
                          {errors.mainseasonname.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="row form-group">
                    <label className="col-md-3  control-label required">
                      Factory Season:
                    </label>
                    <div className="col-md-8 ">
                      <input
                        type="text"
                        style={inputStyle}
                        name="seasonname"
                        value={editdata.seasonname}
                        onChange={onInputChange}
                        placeholder="Enter Factory Season"
                        ref={register}
                      />
                      {errors.seasonname && (
                        <span style={{ color: "hotpink" }}>
                          {errors.seasonname.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="row form-group">
                    <label className="col-md-3  control-label">Remarks:</label>
                    <div className="col-md-8 ">
                      <input
                        type="text"
                        style={inputStyle}
                        name="remarks"
                        value={editdata.remarks || ""}
                        onChange={onInputChange}
                        placeholder="Enter Remarks"
                        ref={register}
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
        ) : (
          <LoaderBar />
        )}
      </div>
    </>
  );
}

export default EditSeason;
