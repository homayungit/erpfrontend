import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import jwt_decode from "jwt-decode";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";

function CommoninfoEdit() {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    //licenseno: Yup.string().required("License No is required"),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const globalValue = useContext(GlobalValue);
  const [masterId, setMasterId] = useState();
  const [commonInfoOption, setCommonInfoOption] = useState([]);
  const [selectedCommonInfo, setSelectedCommonInfo] = useState({
    label: "",
    value: "",
  });
  const [tagName, setTagName] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    GetByID();
    // GetCommonInfo();
  }, []);

  //   const GetCommonInfo = () => {
  //     instance.post(`sample/get_common_information`).then((res) => {
  //       setCommonInfoOption(res.data.res);
  //     });
  //   };

  const GetByID = async () => {
    return instance
      .post(`sample/get_common_information_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        setSelectedCommonInfo({
          label: result[0].commoninfoname,
          value: result[0].commoninfoid,
        });
        setMasterId(result[0].id);
        setTagName(result[0].tagname);
      });
  };

  const resetForm = (e) => {
    setSelectedCommonInfo({ label: "", value: "" });
    setTagName("");
    setData([]);
    setIsSubmitDisabled(false);
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    DetailArray.push({
      id: masterId,
      commoninfoid: selectedCommonInfo.value,
      tagname: tagName,
      active: 1,
      ssogno: 0,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    });

    if (DetailArray.length > 0) {
      instance
        .post("sample/CreateUpdateCommonInfo", JSON.stringify(DetailArray))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Updated`);

            setTimeout(function () {
              resetForm();
              backToList();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Details data not found`);
      setIsSubmitDisabled(false);
    }
  };

  return (
    <>
      <ToastLoad />

      <div className="row ">
        <div className="col-md-8">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-2  control-label required">
                Common Info Name:
              </label>
              <div className="col-md-4">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={commonInfoOption}
                      onChange={(e) => {
                        setSelectedCommonInfo({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedCommonInfo.value,
                        label: selectedCommonInfo.label,
                      }}
                      isDisabled="true"
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-2  control-label">Info Tag Name:</label>
              <div className="col-md-4">
                <input
                  autocomplete="off"
                  type="text"
                  // placeholder="Enter Remarks"
                  style={inputStyle}
                  name="Remarks"
                  id="Remarks"
                  value={tagName}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setTagName(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <br></br>
      <div className="row">
        <div className="col-md-6 ">
          <ul className="list-inline m-0 text-center">
            <li className="list-inline-item">
              <button
                type="submit"
                onClick={(e) => {
                  setIsSubmitDisabled(true);
                  postAllData();
                }}
                disabled={isSubmitDisabled}
                className="btn btn-primary"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-floppy-o"></i> Update
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="reset"
                onClick={resetForm}
                className="btn btn-danger"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="button"
                onClick={backToList}
                className="btn btn-info"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
export default CommoninfoEdit;
