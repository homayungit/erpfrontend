import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ImageBaseURL from "src/axios/ImageUrl";
import { confirmAlert } from "react-confirm-alert";

function Documents({
  setPictures,
  pictures,
  setPicturesShow,
  picturesShow,
  isDisabled,
}) {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  const globalValue = useContext(GlobalValue);

  const handleChangeUpload = (e, documenttype) => {
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
        documenttypeid: documenttype,
        documentname: file.name,
      });

      console.log("pictures >> ", pictures);
    });

    setPictures([...pictures, ...tempArr]);
    setPicturesShow(true);
  };

  const handleDownload = async (fileName) => {
    debugger;
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_API}MerchantConsumption/DownloadFileS/${
          encodeURIComponent(fileName)}`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();

      // Cleanup
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading file ${fileName}:`, error);
    }
  };
  function deleteFile(e, data) {
    debugger;

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    `MerchantConsumption/delete_documentDetails_by_id/${
                      encodeURIComponent(data.id)}/${
                        encodeURIComponent(globalValue.userid)}`
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      const s = pictures.filter((item, index) => index !== e);
                      setPictures(s);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  }

  return (
    <>
      <div className="form-row pt-1">
        <div className="form-group col-md-2">
          <label htmlFor="upload-button-1">
            <>
              <span className="fa-stack fa-2x mt-3 mb-2">
                <i className="fas fa-circle fa-stack-2x" />
                <i className="fas fa-store fa-stack-1x fa-inverse" />
              </span>
              <h5 className="text-center">Tech Pack</h5>
            </>
          </label>
          <input
            // single
            disabled={isDisabled === true ? true : false}
            type="file"
            accept="application/pdf"
            id="upload-button-1"
            style={{ display: "none" }}
            onChange={(e) => {
              handleChangeUpload(e, 1);
            }}
          />

          {pictures.length > 0
            ? pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 1 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2">
                            <button
                              disabled={isDisabled === true ? true : false}
                              style={{
                                padding: ".25rem .4rem",
                                fontSize: ".875rem",
                                lineHeight: "1.6",
                                borderRadius: ".2rem",
                              }}
                              // style={{ height: "5px", width: "5px" }}
                              className="btn btn-danger m-0 rounded-0"
                              onClick={() => deleteFile(index, imgurl)}
                              type="button"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Delete"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </div>

                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
                            <a
                              href={
                                imgurl.id
                                  ? ImageBaseURL +
                                    "CostingConsumption/" +
                                    imgurl.url
                                  : imgurl.url
                              }
                              download="Example-PDF-document"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                onClick={() => handleDownload(imgurl.url)}
                                src={
                                  imgurl.id
                                    ? ImageBaseURL +
                                      "SampleImages/" +
                                      imgurl.url
                                    : imgurl.url
                                }
                                alt={imgurl.documentname}
                              />
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              rows="4"
                              type="text"
                              style={inputStyle}
                              placeholder="Comments"
                              name="remarks"
                              value={
                                imgurl.remarks == "undefined"
                                  ? ""
                                  : imgurl.remarks
                              }
                              onChange={(e) => {
                                debugger;
                                imgurl.remarks = e.target.value;
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            : ""}

          <br />
        </div>

        <div className="form-group col-md-2">
          <label htmlFor="upload-button-2">
            <>
              <span className="fa-stack fa-2x mt-3 mb-2">
                <i className="fas fa-circle fa-stack-2x" />
                <i className="fas fa-store fa-stack-1x fa-inverse" />
              </span>
              <h5 className="text-center">Pattern File</h5>
            </>
          </label>
          <input
            disabled={isDisabled === true ? true : false}
            multiple
            type="file"
            id="upload-button-2"
            style={{ display: "none" }}
            onChange={(e) => {
              handleChangeUpload(e, 2);
            }}
          />

          {pictures.length > 0
            ? pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 2 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2">
                            <button
                              disabled={isDisabled === true ? true : false}
                              style={{
                                padding: ".25rem .4rem",
                                fontSize: ".875rem",
                                lineHeight: "1.6",
                                borderRadius: ".2rem",
                              }}
                              // style={{ height: "5px", width: "5px" }}
                              className="btn btn-danger m-0 rounded-0"
                              onClick={() => deleteFile(index, imgurl)}
                              type="button"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Delete"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </div>

                          <div className="form-group col-md-9">
                            <img
                              onClick={() => handleDownload(imgurl.url)}
                              src={
                                imgurl.id
                                  ? ImageBaseURL +
                                    "CostingConsumption/" +
                                    imgurl.url
                                  : imgurl.url
                              }
                              alt={imgurl.documentname}
                              width="200"
                              height="200"
                              style={{
                                border: "2px solid black",
                                color: "#1890ff",
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              rows="4"
                              type="text"
                              style={inputStyle}
                              placeholder="Comments"
                              name="remarks"
                              value={
                                imgurl.remarks == "undefined"
                                  ? ""
                                  : imgurl.remarks
                              }
                              onChange={(e) => {
                                debugger;
                                imgurl.remarks = e.target.value;
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            : ""}

          <br />
        </div>

        <div className="form-group col-md-2">
          <label htmlFor="upload-button-3">
            <>
              <span className="fa-stack fa-2x mt-3 mb-2">
                <i className="fas fa-circle fa-stack-2x" />
                <i className="fas fa-store fa-stack-1x fa-inverse" />
              </span>
              <h5 className="text-center">BOM</h5>
            </>
          </label>
          <input
            disabled={isDisabled === true ? true : false}
            multiple
            type="file"
            accept="application/pdf"
            id="upload-button-3"
            style={{ display: "none" }}
            onChange={(e) => {
              handleChangeUpload(e, 3);
            }}
          />

          {pictures.length > 0
            ? pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 3 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2">
                            <button
                              disabled={isDisabled === true ? true : false}
                              style={{
                                padding: ".25rem .4rem",
                                fontSize: ".875rem",
                                lineHeight: "1.6",
                                borderRadius: ".2rem",
                              }}
                              // style={{ height: "5px", width: "5px" }}
                              className="btn btn-danger m-0 rounded-0"
                              onClick={() => deleteFile(index, imgurl)}
                              type="button"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Delete"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </div>

                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
                            <a
                              href={
                                imgurl.id
                                  ? ImageBaseURL +
                                    "CostingConsumption/" +
                                    imgurl.url
                                  : imgurl.url
                              }
                              download="Example-PDF-document"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                onClick={() => handleDownload(imgurl.url)}
                                src={
                                  imgurl.id
                                    ? ImageBaseURL +
                                      "CostingConsumption/" +
                                      imgurl.url
                                    : imgurl.url
                                }
                                alt={imgurl.documentname}
                              />
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              rows="4"
                              type="text"
                              style={inputStyle}
                              placeholder="Comments"
                              name="remarks"
                              value={
                                imgurl.remarks == "undefined"
                                  ? ""
                                  : imgurl.remarks
                              }
                              onChange={(e) => {
                                debugger;
                                imgurl.remarks = e.target.value;
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            : ""}

          <br />
        </div>

        <div className="form-group col-md-2">
          <label htmlFor="upload-button-4">
            <>
              <span className="fa-stack fa-2x mt-3 mb-2">
                <i className="fas fa-circle fa-stack-2x" />
                <i className="fas fa-store fa-stack-1x fa-inverse" />
              </span>
              <h5 className="text-center">Measurement</h5>
            </>
          </label>
          <input
            disabled={isDisabled === true ? true : false}
            multiple
            type="file"
            accept="application/pdf"
            id="upload-button-4"
            style={{ display: "none" }}
            onChange={(e) => {
              handleChangeUpload(e, 4);
            }}
          />

          {pictures.length > 0
            ? pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 4 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2">
                            <button
                              disabled={isDisabled === true ? true : false}
                              style={{
                                padding: ".25rem .4rem",
                                fontSize: ".875rem",
                                lineHeight: "1.6",
                                borderRadius: ".2rem",
                              }}
                              // style={{ height: "5px", width: "5px" }}
                              className="btn btn-danger m-0 rounded-0"
                              onClick={() => deleteFile(index, imgurl)}
                              type="button"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Delete"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </div>

                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
                            <a
                              href={
                                imgurl.id
                                  ? ImageBaseURL +
                                    "CostingConsumption/" +
                                    imgurl.url
                                  : imgurl.url
                              }
                              download="Example-PDF-document"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                onClick={() => handleDownload(imgurl.url)}
                                src={
                                  imgurl.id
                                    ? ImageBaseURL +
                                      "CostingConsumption/" +
                                      imgurl.url
                                    : imgurl.url
                                }
                                alt={imgurl.documentname}
                              />
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              rows="4"
                              type="text"
                              style={inputStyle}
                              placeholder="Comments"
                              name="remarks"
                              value={
                                imgurl.remarks == "undefined"
                                  ? ""
                                  : imgurl.remarks
                              }
                              onChange={(e) => {
                                debugger;
                                imgurl.remarks = e.target.value;
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            : ""}

          <br />
        </div>

        <div className="form-group col-md-2">
          <label htmlFor="upload-button-5">
            <>
              <span className="fa-stack fa-2x mt-3 mb-2">
                <i className="fas fa-circle fa-stack-2x" />
                <i className="fas fa-store fa-stack-1x fa-inverse" />
              </span>
              <h5 className="text-center">Ref Style Upload</h5>
            </>
          </label>
          <input
            disabled={isDisabled === true ? true : false}
            multiple
            type="file"
            accept="application/pdf"
            id="upload-button-5"
            style={{ display: "none" }}
            onChange={(e) => {
              handleChangeUpload(e, 5);
            }}
          />

          {pictures.length > 0
            ? pictures.map(
                (imgurl, index) =>
                  imgurl.documenttypeid == 5 && (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2">
                            <button
                              disabled={isDisabled === true ? true : false}
                              style={{
                                padding: ".25rem .4rem",
                                fontSize: ".875rem",
                                lineHeight: "1.6",
                                borderRadius: ".2rem",
                              }}
                              // style={{ height: "5px", width: "5px" }}
                              className="btn btn-danger m-0 rounded-0"
                              onClick={() => deleteFile(index, imgurl)}
                              type="button"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Delete"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </div>

                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
                            <a
                              href={
                                imgurl.id
                                  ? ImageBaseURL +
                                    "CostingConsumption/" +
                                    imgurl.url
                                  : imgurl.url
                              }
                              download="Example-PDF-document"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                onClick={() => handleDownload(imgurl.url)}
                                src={
                                  imgurl.id
                                    ? ImageBaseURL +
                                      "CostingConsumption/" +
                                      imgurl.url
                                    : imgurl.url
                                }
                                alt={imgurl.documentname}
                              />
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="form-group col-md-12">
                        <div className="row">
                          <div className="form-group col-md-2 text-right">
                            <label className="control-label">Comments:</label>
                          </div>

                          <div className="form-group col-md-9">
                            <textarea
                              rows="4"
                              type="text"
                              style={inputStyle}
                              placeholder="Comments"
                              name="remarks"
                              value={
                                imgurl.remarks == "undefined"
                                  ? ""
                                  : imgurl.remarks
                              }
                              onChange={(e) => {
                                debugger;
                                imgurl.remarks = e.target.value;
                                setPictures((pictures) => [...pictures]);
                              }}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
              )
            : ""}

          <br />
        </div>
      </div>
    </>
  );
}
export default Documents;
