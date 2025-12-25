import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

function CreateBsOperation() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const globalValue = useContext(GlobalValue);
  const [isArtwork, setIsArtwork] = useState(false);
  const [isDensity, setIsDensity] = useState(false);
  const [isWashRecipe, setIsWashRecipe] = useState(false);
  const [isDataSheet, setIsDataSheet] = useState(false);
  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    operationName: Yup.string().required("Operation Name is required"),
    remarks: Yup.string(),
    isartwork: Yup.bool(),
    isdensity: Yup.bool(),
    iswashrecipe: Yup.bool(),
    isdatasheetchange: Yup.bool(),
    active: Yup.number(),
  });
  function resetForm(e) {
    e.preventDefault();
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  function onArtworkChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    setIsArtwork(e.target.checked);
  }

  function onDensityChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    setIsDensity(e.target.checked);
  }

  function onWashRecipeChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    setIsWashRecipe(e.target.checked);
  }

  function onDataSheetChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    setIsDataSheet(e.target.checked);
  }

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const onSubmit = async (data) => {
    debugger;
    var isartwork = 0;
    var isdensity = 0;
    var iswashrecipe = 0;
    var isdatasheetchange = 0;
    if (isArtwork === true) {
      isartwork = 1;
    }
    if (isDensity === true) {
      isdensity = 1;
    }
    if (isWashRecipe === true) {
      iswashrecipe = 1;
    }
    if (isDataSheet === true) {
      isdatasheetchange = 1;
    }

    data.active = 1;
    var fdata = {
      ...data,
      isartwork: isartwork,
      isdensity: isdensity,
      iswashrecipe: iswashrecipe,
      isdatasheetchange: isdatasheetchange,
      ...globalValue,
    };

    //console.log(fdata);

    await instance
      .post("Operation/CreateUpdate", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data.res == "Duplicate found"
            ? toast.warning(res.data.res)
            : toast.success("Saved"),

        setIsArtwork(false),
        setIsDensity(false),
        setIsWashRecipe(false),
        setIsDataSheet(false),
        reset()
      )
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
                  Operation Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="operationName"
                    placeholder="Enter Operation Name"
                    ref={register}
                  />
                  {errors.operationName && (
                    <span style={{ color: "hotpink" }}>
                      {errors.operationName.message}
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
                    placeholder="Enter Remarks"
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row ">
          <div className="col-md-8">
            <div className="row form-group">
              <div className="col-md-2 "></div>
              <div className="col-md-2 ">
                <label>
                  <input
                    type="checkbox"
                    name="isartwork"
                    onChange={onArtworkChange}
                    defaultChecked={isArtwork}
                    ref={register}
                    style={{ marginRight: "10px" }}
                  />{" "}
                  Is Artwork
                </label>
              </div>
              <div className="col-md-2 ">
                <label>
                  <input
                    type="checkbox"
                    name="isdensity"
                    onChange={onDensityChange}
                    defaultChecked={isDensity}
                    ref={register}
                    style={{ marginRight: "10px" }}
                  />{" "}
                  Is Density
                </label>
              </div>
              <div className="col-md-2 ">
                <label>
                  <input
                    type="checkbox"
                    name="iswashrecipe"
                    onChange={onWashRecipeChange}
                    defaultChecked={isWashRecipe}
                    ref={register}
                    style={{ marginRight: "10px" }}
                  />{" "}
                  Is WashRecipe
                </label>
              </div>
              <div className="col-md-2 ">
                <label>
                  <input
                    type="checkbox"
                    name="isdatasheetchange"
                    onChange={onDataSheetChange}
                    defaultChecked={isDataSheet}
                    ref={register}
                    style={{ marginRight: "10px" }}
                  />{" "}
                  Is DataSheet
                </label>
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

export default CreateBsOperation;
