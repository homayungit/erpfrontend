import React, { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";

function DefectEdit() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    await instance.post(`Defect/get_Defect_by_id/${encodeURIComponent(Id)}`)
      .then((result) => {
        var val = result.data.res;
        if (val) {
          setSelectedDefectZone({
            value: val.defectzoneid,
            label: val.defectzonename,
          });
          setDefectZoneType(val.defectzonetypename);
          setDefectZoneTypeId(val.id);
        } else {
          toast.error("No data found !");
        }

      });
  };

  const [defectZoneOption, setDefectZoneOption] = useState([]);
  const [selectedDefectZone, setSelectedDefectZone] = useState({
    value: 0,
    label: "",
  });
  const [defectZoneType, setDefectZoneType] = useState("");
  const [defectZoneTypeId, setDefectZoneTypeId] = useState(0);

  const schema = Yup.object().shape({
    DefectZone: Yup.string().required("Defect Zone is required"),
    DefectZoneType: Yup.string().required("Defect Zone Type is required")
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const resetForm = () => {
    setDefectZoneType("");
  }



  const onSubmit = async () => {

    if (defectZoneType && selectedDefectZone.value) {
      var fdata = {
        id: defectZoneTypeId,
        defectzoneid: selectedDefectZone.value,
        defectzonetypename: defectZoneType,
        ...globalValue
      };

      await instance
        .post("Defect/AddUpdateDefect", JSON.stringify(fdata))
        .then(
          (res) => {
            if (res.data.res === "Success") {
              toast.success("Successfully Saved !");
            } else {
              toast.warning(res.data.res);
            }
          }
        )
        .catch((error) => console.log(error));

    } else {
      toast.error("Enter Required Fields !");
    }
  };

  return (
    <div>
      <ToastLoad />
      <div className="row ">
        <div className="col-md-5">

          <div className="form-horizontal">

            <div className="row form-group">
              <label className="col-md-3 control-label required">
                Defect Zone:
              </label>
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
                      value={{
                        value: selectedDefectZone.value,
                        label: selectedDefectZone.label,
                      }}
                    />
                  )}
                  name="DefectZone"
                  control={control}
                />
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Defect Zone Type:
              </label>
              <div className="col-md-8 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="DefectZoneType"
                  placeholder="Enter Defect Zone Type"
                  value={defectZoneType}
                  onChange={(e) => {
                    setDefectZoneType(e.target.value);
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
                className="btn btn-primary"
                data-toggle="tooltip"
                data-placement="top"
                title="Save"
                onClick={() => {
                  onSubmit();
                }}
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

    </div>
  );
}

export default DefectEdit;
