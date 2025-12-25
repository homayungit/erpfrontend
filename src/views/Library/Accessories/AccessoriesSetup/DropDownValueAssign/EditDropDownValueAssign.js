import React, { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { DeviceHub } from "@material-ui/icons";

function EditAccessoriesType() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  const schema = Yup.object().shape({
    buyername: Yup.string().required("Buyer Name is required"),
    country: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #F45AA6",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
    fontSize: "14px",
  };

  const [isDisabled, setIsDisabled] = useState(true);
  const [accessoriesTypeOption, setAccessoriesTypeOption] = useState([]);
  const [selectedAccessoriesType, setSelectedAccessoriesType] = useState({
    label: "",
    value: "",
  });
  const [attributeTagTypeOption, setAttributeTagTypeOption] = useState([]);
  const [selectedAttributeTagType, setSelectedAttributeTagType] = useState({
    label: "",
    value: "",
  });

  const [listData, setListData] = useState([]);
  const [dropdownValue, setDropdownValue] = useState();

  useEffect(() => {
    GetByID();
    loadAccessoriesType();
  }, []);

  const loadAccessoriesType = async () => {
    const res = await instance.post(
      `AccesoriesType/get_str_lib_accessories_type`
    );
    setAccessoriesTypeOption(res.data.res);
  };
  const loadAttributeTagType = async (value) => {
    const accTypeId = value;
    const res = await instance.post(
      `AccesoriesType/get_Str_Lib_AttributeTagTypeByAccTypeId/${encodeURIComponent(accTypeId)}`
    );
    setAttributeTagTypeOption(res.data.res);
  };

  function resetForm(e) {
    e.preventDefault();
    reset();
    setDropdownValue("");
  }

  const GetByID = async () => {
    debugger;
    const headers = {
      "Content-Type": "application/json",
    };
    const result = await instance.post(
      `AccesoriesType/get_str_lib_attribute_tag_type_by_id/${encodeURIComponent(Id)}`,
      { headers }
    );
    const vResult = result.data.res;
    setSelectedAccessoriesType({
      label: vResult.accessoriesTypeName,
      value: vResult.accessoriesTypeId,
    });
    setSelectedAttributeTagType({
      label: vResult.attributeTagTypeName,
      value: vResult.attributeTagTypeId,
    });
    loadAttributeTagType(vResult.accessoriesTypeId);
    setDropdownValue(vResult.dropDownValue);
  };


  const postAllData = async () => {
    debugger;
    var DetailArray = [];
    let errorCount = 0;

    DetailArray.push({
      id: Id,
      accessoriesTypeId: selectedAccessoriesType.value,
      attributeTagTypeId: selectedAttributeTagType.value,
      dropDownValue: dropdownValue,
      active: 1,
      ssogno: 1,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    });

    if (
      DetailArray[0].dropDownValue == null ||
      DetailArray[0].dropDownValue == ""
    ) {
      errorCount += 1;
    }
    if (DetailArray.length > 0 && errorCount == 0) {
      debugger;
      await instance
        .post(
          "AccesoriesType/AddUpdateAttributeTagType",
          JSON.stringify(DetailArray)
        )
        .then((res) => {
          debugger;

          const result = res.data.res;
          result == "Created"
            ? toast.success("Saved")
            : result == "Updated"
            ? toast.success("Updated")
            : result == "Deleted"
            ? toast.success("Deleted")
            : toast.success("Error");

          GetByID();
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please enter all required fields...");
    }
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
      <ToastLoad />
      {Id > 0 ? (
        <div className="row">
          <div
            className="col-md-5"
            style={{
              backgroundColor: "#A3DFC9",
              padding: "10px",
              paddingTop: "20px",
              borderRadius: "5px",
            }}
          >
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                Accessories Type:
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
                      options={accessoriesTypeOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedAccessoriesType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAccessoriesType.value,
                        label: selectedAccessoriesType.label,
                      }}
                    />
                  )}
                  name="dropdownValue"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                Attribute Tag Type:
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
                      options={attributeTagTypeOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedAttributeTagType({
                          label: e.label,
                          value: e.value,
                        });
                        loadAttributeTagType(e.vlaue);
                      }}
                      value={{
                        value: selectedAttributeTagType.value,
                        label: selectedAttributeTagType.label,
                      }}
                      isDisabled={selectedAccessoriesType.value ? false : true}
                    />
                  )}
                  name="attributeTagType"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-4  control-label required">Value:</label>
              <div className="col-md-8 ">
                <input
                  disabled={selectedAttributeTagType.value ? false : true}
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="remarks"
                  placeholder="Enter value"
                  value={dropdownValue}
                  onChange={(e) => {
                    setDropdownValue(e.target.value);
                  }}
                  ref={register}
                />
              </div>
            </div>

            <div className="row form-group">
              <div className="col-lg-12">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      style={{ borderRadius: "5px" }}
                      // type="submit"
                      onClick={postAllData}
                      className="btn btn-primary"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Update"
                    >
                      <i className="fa fa-floppy-o"></i> Update
                    </button>
                  </li>
                  <li className="list-inline-item">
                    <button
                      style={{ borderRadius: "5px" }}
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
                      style={{ borderRadius: "5px" }}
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
        </div>
      ) : (
        <LoaderBar />
      )}
    </div>
  );
}

export default EditAccessoriesType;
