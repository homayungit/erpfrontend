import React, { useContext, useEffect, useState } from "react";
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

const EditBsOperation = (props) => {
  const globalValue = useContext(GlobalValue);
  const [isArtwork, setIsArtwork] = useState(false);
  const [isDensity, setIsDensity] = useState(false);
  const [isWashRecipe, setIsWashRecipe] = useState(false);
  const [isDataSheet, setIsDataSheet] = useState(false);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    operationName: "",
    remarks: "",
    active: "",

    isartwork: "",
    isdensity: "",
    iswashrecipe: "",
    isdatasheetchange: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(`Operation/GetById/${
      encodeURIComponent(Id)}`);
    debugger;
    seteditdata(result.data.res);

    setIsArtwork(result.data.res.isartwork === 1 ? true : false);
    setIsDensity(result.data.res.isdensity === 1 ? true : false);
    setIsWashRecipe(result.data.res.iswashrecipe === 1 ? true : false);
    setIsDataSheet(result.data.res.isdatasheetchange === 1 ? true : false);
  };
  const schema = Yup.object().shape({
    id: Yup.string(),
    operationName: Yup.string().required("Operation Name is required"),
    active: Yup.number(),
    isartwork: Yup.bool(),
    isdensity: Yup.bool(),
    iswashrecipe: Yup.bool(),
    isdatasheetchange: Yup.bool(),
    remarks: Yup.string(),
  });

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

  const { register, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    debugger;
    var isartwork = 0;
    var isdensity = 0;
    var iswashrecipe = 0;
    var isdatasheetchange = 0;

    // var isartwork = editdata.isartwork === 1 ? 1 : 0;
    // var isdensity = editdata.isdensity === 1 ? 1 : 0;
    // var iswashrecipe = editdata.iswashrecipe === 1 ? 1 : 0;
    // var isdatasheetchange = editdata.isdatasheetchange === 1 ? 1 : 0;
    if (isArtwork === true) {
      isartwork = 1;
    } else {
      isartwork = 0;
    }
    if (isDensity === true) {
      isdensity = 1;
    } else {
      isdensity = 0;
    }
    if (isWashRecipe === true) {
      iswashrecipe = 1;
    } else {
      iswashrecipe = 0;
    }
    if (isDataSheet === true) {
      isdatasheetchange = 1;
    } else {
      isdatasheetchange = 0;
    }

    var finaldata = {
      ...data,
      isartwork: isartwork,
      isdensity: isdensity,
      iswashrecipe: iswashrecipe,
      isdatasheetchange: isdatasheetchange,
      ...globalValue,
    };
    console.log(finaldata);
    await instance
      .post("Operation/CreateUpdate", JSON.stringify(finaldata))
      .then((res) => history.goBack())
      .catch((error) => console.log(error))
      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  return (
    <div>
      {editdata.id > 0 ? (
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div className="row ">
            <input
              type="hidden"
              name="id"
              defaultValue={editdata.id}
              ref={register}
            />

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
                      defaultValue={editdata.operationName}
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
                      defaultValue={editdata.remarks || ""}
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
                      defaultChecked={editdata.isartwork == 1 ? true : false}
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
                      defaultChecked={editdata.isdensity == 1 ? true : false}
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
                      defaultChecked={editdata.iswashrecipe == 1 ? true : false}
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
                      defaultChecked={
                        editdata.isdatasheetchange == 1 ? true : false
                      }
                      ref={register}
                      style={{ marginRight: "10px" }}
                    />{" "}
                    Is DataSheet
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className="row form-group ">
            <div className="col-lg-5">
              <ul className="list-inline m-0  pull-right">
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
  );
};

export default EditBsOperation;
