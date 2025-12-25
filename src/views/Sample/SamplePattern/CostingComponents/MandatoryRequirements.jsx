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
function MandatoryRequirements({
  minimumOrderQty,
  setMandatoryRequirementsData,
  mandatoryRequirementsData,
  isDisabled,
}) {
  return (
    <>
      {mandatoryRequirementsData.length > 0 && (
        <div className="form-row pt-1">
          <div className="form-group col-md-3">
            <h3>Mandatory Requirements</h3>
            {mandatoryRequirementsData.map(
              (em, index) =>
                em.commoninfoid == 1 && (
                  <div className="row">
                    <div className="col-md-1">
                      <input
                        disabled={isDisabled === true ? true : false}
                        type="checkbox"
                        id="followastechpack"
                        style={{ height: "28px", width: "20px" }}
                        checked={em.ischecked === 0 ? "" : "checked"}
                        onChange={(e) => {
                          debugger;

                          if (em.ischecked == 0) {
                            em.ischecked = 1;
                          } else {
                            em.ischecked = 0;
                          }
                          setMandatoryRequirementsData(() => [
                            ...mandatoryRequirementsData,
                          ]);
                        }}
                      />
                    </div>
                    <div className="col-md-11 text-left">
                      <label className="control-label">{em.tagname}</label>
                    </div>
                  </div>
                )
            )}
          </div>

          <div className="form-group col-md-3">
            <h3>Fabric Special Instruction</h3>
            {mandatoryRequirementsData.map(
              (em, index) =>
                em.commoninfoid == 2 && (
                  <div className="row">
                    <div className="col-md-1">
                      <input
                        disabled={isDisabled === true ? true : false}
                        type="checkbox"
                        id="followastechpack"
                        style={{ height: "28px", width: "20px" }}
                        checked={em.ischecked === 0 ? "" : "checked"}
                        onChange={(e) => {
                          debugger;

                          if (em.ischecked == 0) {
                            em.ischecked = 1;
                          } else {
                            em.ischecked = 0;
                          }
                          setMandatoryRequirementsData(() => [
                            ...mandatoryRequirementsData,
                          ]);
                        }}
                      />
                    </div>
                    <div className="col-md-11 text-left">
                      <label className="control-label">{em.tagname}</label>
                    </div>
                  </div>
                )
            )}
          </div>

          <div className="form-group col-md-3">
            <h3>Body Parts Special Instruction</h3>
            {mandatoryRequirementsData.map(
              (em, index) =>
                em.commoninfoid == 3 && (
                  <div className="row">
                    <div className="col-md-1">
                      <input
                        disabled={isDisabled === true ? true : false}
                        type="checkbox"
                        id="followastechpack"
                        style={{ height: "28px", width: "20px" }}
                        checked={em.ischecked === 0 ? "" : "checked"}
                        onChange={(e) => {
                          debugger;

                          if (em.ischecked == 0) {
                            em.ischecked = 1;
                          } else {
                            em.ischecked = 0;
                          }
                          setMandatoryRequirementsData(() => [
                            ...mandatoryRequirementsData,
                          ]);
                        }}
                      />
                    </div>
                    <div className="col-md-11 text-left">
                      <label className="control-label">{em.tagname}</label>
                    </div>
                  </div>
                )
            )}
          </div>

          <div className="form-group col-md-3">
            <h3>Marker Type</h3>
            {mandatoryRequirementsData.map(
              (em, index) =>
                em.commoninfoid == 4 && (
                  <div className="row">
                    <div className="col-md-1">
                      <input
                        disabled={isDisabled === true ? true : false}
                        type="checkbox"
                        id="followastechpack"
                        style={{ height: "28px", width: "20px" }}
                        checked={em.ischecked === 0 ? "" : "checked"}
                        onChange={(e) => {
                          debugger;

                          if (em.ischecked == 0) {
                            em.ischecked = 1;
                          } else {
                            em.ischecked = 0;
                          }
                          setMandatoryRequirementsData(() => [
                            ...mandatoryRequirementsData,
                          ]);
                        }}
                      />
                    </div>
                    <div className="col-md-11 text-left">
                      <label className="control-label">{em.tagname}</label>
                    </div>
                  </div>
                )
            )}
          </div>
        </div>
      )}
    </>
  );
}
export default MandatoryRequirements;
