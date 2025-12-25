import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import jwt_decode from "jwt-decode";
import * as Yup from "yup";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";

function CommoninfoCreate() {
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

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  const globalValue = useContext(GlobalValue);

  const [commonInfoOption, setCommonInfoOption] = useState([]);
  const [selectedCommonInfo, setSelectedCommonInfo] = useState({
    label: "",
    value: "",
  });
  const [tagName, setTagName] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    GetCommonInfo();
  }, []);

  const GetCommonInfo = () => {
    instance.post(`sample/get_common_information`).then((res) => {
      setCommonInfoOption(res.data.res);
    });
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      width: "5%",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Common Info Name",
      field: "commoninfoname",
    },
    {
      title: "Info Tag Name",
      field: "tagname",
    },
  ];

  const AddToList = () => {
    debugger;
    if (selectedCommonInfo.value && tagName) {
      var masterData = {},
        vExistDataCheck = 0;

      data.map((e) => {
        if (
          selectedCommonInfo.value == e.commoninfoid &&
          tagName == e.tagname
        ) {
          vExistDataCheck = 1;
        }
      });

      if (parseInt(vExistDataCheck) == 0) {
        masterData.id = 0;
        masterData.commoninfoid = selectedCommonInfo.value;
        masterData.commoninfoname = selectedCommonInfo.label;
        masterData.tagname = tagName;

        data.push(masterData);
        setData((data) => [...data]);
        setTagName("");
      } else {
        toast.warning(`Data already added`);
      }
    } else {
      toast.error(`Please Select All Required Fields!!!`);
    }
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

    data?.forEach((e) => {
      DetailArray.push({
        id: e.id,
        commoninfoid: e.commoninfoid,
        tagname: e.tagname,
        active: 1,
        ssogno: 0,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    if (DetailArray.length > 0) {
      instance
        .post("sample/CreateUpdateCommonInfo", JSON.stringify(DetailArray))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              resetForm();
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
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
              <div className="col-md-4">
                <button
                  className="btn btn-primary"
                  onClick={AddToList}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-plus"></i>add to list
                </button>
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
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

      {data.length > 0 && (
        <>
          <div className="row ">
            <div className="col-md-6">
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    columns={columns}
                    title="Packing Details"
                    icons={tableIcons}
                    data={data}
                    style={{
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
                      exportButton: false,
                      exportAllData: true,
                      paging: false,
                      search: false,
                      toolbar: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        fontSize: "11px",
                        textTransform: "uppercase",
                      },
                      rowStyle: {
                        transition: "all 300000ms ease 0s",
                        backgroundColor: "white",
                        color: "black",
                        opacity: "6.2 !important",
                      },
                      maxBodyHeight: 400,
                      actionsColumnIndex: -1,
                      addRowPosition: "last",
                    }}
                    // editable={{
                    //   onRowDelete: (deleteData) =>
                    //     new Promise((resolve, reject) => {
                    //       setTimeout(() => {
                    //         handleRowDelete(deleteData, resolve);
                    //         resolve();
                    //       }, 700);
                    //     }),
                    // }}
                  />
                </Grid>
              </Grid>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 ">
              <ul className="list-inline m-0 pull-right">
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
                    <i className="fa fa-floppy-o"></i> Save
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </>
  );
}
export default CommoninfoCreate;
