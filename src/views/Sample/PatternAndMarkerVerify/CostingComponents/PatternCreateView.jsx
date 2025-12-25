import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import $, { error } from "jquery";
import jwt_decode from "jwt-decode";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function PatternCreateView({ Id }) {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  function blink(selector) {
    $(selector).fadeOut(1800, function () {
      $(this).fadeIn(1800, function () {
        blink(this);
      });
    });
    $(selector).css("background-color", "#b83030");
    $(selector).css("padding", "2px");
    $(selector).css("color", "white");
  }

  blink(".blink");

  const history = useHistory();

  const inputStyleNarrow = {
    width: "100%",
    height: "25px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const theme = useTheme();

  // first part
  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);
  const [uploadPictures, setUploadPictures] = useState([]);
  const [styleImage, setStyleImage] = useState([]);

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //   var username = decoded.fullname;

  const [patternStartDate, setPatternStartDate] = useState(null);
  const [patternEndDate, setPatternEndDate] = useState(null);
  const [patternBy, setPatternBy] = useState(null);
  const [patternDocId, setPatternDocId] = useState();

  //**************************** Image
  const [picturesLength, setPicturesLength] = useState(0);
  const [uploadPicturesLength, setUploadPicturesLength] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const backToList = () => {
    window.close();
    reset();
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  /******************Image & Document Download*******************/
  useEffect(() => {
    GetDocumentsById();
  }, []);

  const GetDocumentsById = async () => {
    return await instance
      .post(
        `MerchantConsumption/get_costing_consumption_pattern_doc/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);

        if (result[0].patternby) {
          setPatternStartDate(result[0].patternstartdate);
          setPatternEndDate(result[0].patternenddate);

          if (result[0].documentDetails.length > 0) {
            setPatternDocId(
              result[0].documentDetails[0].id
                ? result[0].documentDetails[0].id
                : 0
            );
            setPictures(result[0].documentDetails);
            setUploadPictures(result[0].documentDetails);

            result[0].documentDetails.forEach((elecment) => {
              let form = new FormData();
              form.append("id", elecment.id);
              form.append("requisitionid", elecment.requisitionid);
              form.append("File", elecment.data);
              form.append("documentUrl", elecment.url);
              form.append("remarks", "");
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);

              instance
                .post(
                  `MerchantConsumption/DownloadCostingConsumptionDocumentsFromFtpServer/${encodeURIComponent(
                    Id
                  )}/${encodeURIComponent(elecment.url)}`,
                  form
                )
                .then((response) => {
                  // resetForm();
                  console.log(response);
                });
            });
          }
        }
      });
  };

  /********************Image Upload***********************/

  return (
    <>
      <div className="card">
        <div
          className="card-body"
          style={{
            paddingTop: "2px",
          }}
        >
          <div
            className="form-row mb-0"
            style={{
              backgroundColor: "#36AE7C",
              borderRadius: "4px",
              padding: "5px 0px 5px 0px",
              margin: "5px 0px 0px 0px",
            }}
          >
            <div className="form-group col-md-3 mb-0">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label text-white">
                    Pattern Master:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyleNarrow}
                    name="pattern-by"
                    value={patternBy ? patternBy : decoded.fullname}
                    ref={register({ required: true })}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3  mb-0">
              <div className="row">
                <div className="col-md-5 text-right">
                  <label className="control-label required  text-white">
                    Pattern Start Date:
                  </label>
                </div>
                <div className="col-md-7">
                  <input
                    type="datetime-local"
                    style={inputStyleNarrow}
                    name="requisitionDate"
                    value={patternStartDate}
                    onChange={(e) => {
                      setPatternStartDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3  mb-0">
              <div className="row">
                <div className="col-md-5 text-right">
                  <label className="control-label required  text-white">
                    Pattern End Date:
                  </label>
                </div>
                <div className="col-md-7">
                  <input
                    type="datetime-local"
                    style={inputStyleNarrow}
                    name="requisitionDate"
                    value={patternEndDate}
                    onChange={(e) => {
                      setPatternEndDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
          </div>

          <br></br>
          <div className="form-group col-md-12 d-flex">
            <div className="col-md-1 d-flex flex-column justify-content-center">
              <label
                className=" d-flex flex-column justify-content-center align-items-center"
                htmlFor="pattern-doc-upload-button"
              >
                <>
                  <i className="fa fa-upload" aria-hidden="true"></i>
                  <h5 className="text-center">Upload File/Photo</h5>
                </>
              </label>
              <input
                // multiple
                // type="file"
                id="pattern-doc-upload-button"
                style={{ display: "none" }}
                // onChange={handleChangeUpload}
              />
            </div>

            {uploadPictures.length > 0
              ? uploadPictures.map((imgurl, index) => (
                  <div className="form-row col-md-9 pt-1">
                    <div className="form-group col-md-1">
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-danger p-3"
                        type="button"
                        // onClick={() => deleteFile(index, imgurl)}
                        disabled="true"
                      >
                        delete
                      </button>
                    </div>
                    <div className="form-group col-md-2">
                      <a
                        href={
                          imgurl.id
                            ? ImageBaseURL + "CostingConsumption/" + imgurl.url
                            : imgurl.url
                        }
                        download="Example-PDF-document"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={
                            imgurl?.id
                              ? ImageBaseURL +
                                "CostingConsumption/" +
                                imgurl?.url
                              : imgurl?.url
                          }
                          alt={
                            parseInt(imgurl.id) > 0
                              ? imgurl?.url
                              : imgurl?.data?.name
                          }
                          width="50"
                          height="50"
                          style={{ border: "2px solid black" }}
                        />
                      </a>
                    </div>
                    <div className="form-group col-md-3">
                      <textarea
                        rows="4"
                        type="text"
                        style={inputStyleNarrow}
                        placeholder="Comments"
                        name="remarks"
                        value={
                          imgurl?.remarks == "undefined" ? "" : imgurl?.remarks
                        }
                        onChange={(e) => {
                          imgurl.remarks = e.target.value;
                          setUploadPictures((uploadPictures) => [
                            ...uploadPictures,
                          ]);
                        }}
                        ref={register({ required: true })}
                        readOnly
                      />
                    </div>
                  </div>
                ))
              : ""}
            <br />
          </div>
        </div>
      </div>
    </>
  );
}
export default PatternCreateView;
