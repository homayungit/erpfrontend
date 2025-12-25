import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import makeAnimated from "react-select/animated";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { Paper } from "@material-ui/core";
import AsyncSelect from "react-select/async";

function PlanningUnitCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [root, setroot] = useState([]);
  const [isView, setisView] = useState(false);
  const [selectedId, setSelectedId] = useState({ username: "", id: "" });

  const [masterId, setMasterId] = useState(0);
  const globalValue = useContext(GlobalValue);
  const [error, setError] = useState(false);
  const [unitName, setUnitName] = useState(null);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState(null);

  const [incharge, setIncharge] = useState(null);
  const [remarks, setRemarks] = useState(null);
  const [data, setData] = useState([]);

  const [InputSupervisorValue, setInputSupervisorValue] = useState(null);
  const [selectedInputSupervisor, setSelectedInputSupervisor] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });



  const [companyOption, setCompanyOption] = useState(null);
  const [selectedCompanyList, setSelectedCompanyList] = useState(null);

  const loadUserOptions = () => {
    debugger;
    return instance.post("Common/GetDropDownUser").then(
      (res) => res.data.res
      // console.log(res.data.res)
    );
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const loadCompanyOptions = () => {
    return instance
      .post(`Common/GetDropDownCompany`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadInputSuperVisor = (search) => {
    return instance
      .post(`Common/get_all_user_for_incharge/${
        encodeURIComponent(search)}`)
      .then((res) => setInputSupervisorValue(res.data.res));
  };

  useEffect(() => {
    loadLines();
    loadCompany();
    loadBuyerOptions();
    loadCompanyOptions();
    // loadInputSuperVisor('a','a');
  }, []);

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadLines = () => {
    instance
      .post(`Planning_unit/get_Planning_unit_line`)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        toast.error(err);
      });
  };

  const checkMasterData = () => {
    if (unitName && selectedInputSupervisor.value && selectedCompanyList) {
      return true;
    } else {
      return false;
    }
  };

  var column = [
    { title: "id", field: "id", hidden: true },
    { title: "lineid", field: "lineid", hidden: true },

    { title: "Line Name", field: "linename" },
    { title: "Company", field: "company" },
    // {
    //     title: "Active",
    //     field: "active",
    //     width: "10%",
    //     hidden: true,
    // },
    {
      title: "Line Serial",
      field: "slno",
      render: (props) => {
        return (
          <input
            type="decimal"
            defaultValue={props.slno}
            onChange={(e) => (props.slno = e.target.value)}
            placeholder="Enter Line Serial"
            style={inputStyle}
          />
        );
      },
    },
  ];

  const postAllData = () => {
    var nosl = false;
    var fdata = data;
    const pdata = [];
    const postdata = [];

    fdata.forEach((element, idx) => {
      if (element.tableData.checked === true || element.id > 0) {
        if (element.tableData.checked === true) {
          element.active = 1;
          element.adloginid = globalValue.adloginid;
          element.userid = globalValue.userid;
        } else {
          element.active = 0;
        }
        // isCheckedRequired = false;
        pdata.push(element);
      }
    });

    pdata.forEach((element, idx) => {
      if (element.active == 1 && element.slno > 0) {
        if (element.tableData.checked === true) {
          element.active = 1;
          element.adloginid = globalValue.adloginid;
          element.userid = globalValue.userid;
        } else {
          element.active = 0;
        }
        // isCheckedRequired = false;
        postdata.push(element);
      } else {
        nosl = true;
        setError(true);
        console.log(error);
      }
    });

    const masterData = {};

    masterData.id = 0;
    masterData.companyid = selectedBuyer.value;
    masterData.unitname = unitName;
    // masterData.incharge = incharge;
    masterData.incharge = selectedInputSupervisor.value.toString();
    masterData.companys = selectedCompanyList;
    masterData.remarks = remarks;
    masterData.active = 1;

    const master = { ...masterData, ...globalValue };
    // const lineData = {pdata};

    if (checkMasterData() && nosl == false) {
      instance
        .post("Planning_unit/Pp_Planning_Units_Insert", JSON.stringify(master))
        .then((res) => {
          if (res.data.res === "Duplicate found") {
            toast.error("Unit Name Already Exists");
          } else {
            setMasterId(parseInt(res.data.res));
            toast.success(`Successfully Saved`);

            // lineData.forEach((element, idx, arr) => {

            //     instance.post("Planning_unit/Pp_Planning_Unit_Lines_Insert", JSON.stringify(element))
            //     .then((res) => {
            //         if (idx === arr.length - 1) {
            //             toast.success("Successfully saved");

            //             setData(null);

            //         }
            //     })
            //     .catch((error) => toast.error(error));
            // });
            if (parseInt(res.data.res) > 0) {
              pdata.forEach((element, idx, arr) => {
                instance
                  .post(
                    "Planning_unit/Pp_Planning_Unit_Lines_Insert",
                    JSON.stringify({
                      id: 0,
                      planningunitid: parseInt(res.data.res),
                      lineid: element.lineid,
                      slno: element.slno,
                      active: 1,
                      adloginid: globalValue.adloginid,
                      userid: globalValue.userid,
                    })
                  )
                  .then((res) => {
                    if (idx === arr.length - 1) {
                      toast.success("Successfully saved");
                      resetForm();
                    }
                  })
                  .catch((error) => toast.error(error));
              });
            }
          }
        });
    } else {
      toast.error("Data not saved");
    }
  };

  const resetForm = (e) => {
    setMasterId(0);
    setUnitName(null);
    setUnitName("");
    setIncharge(null);
    setIncharge("");
    setRemarks(null);
    setRemarks("");
    setData([]);
    loadLines();
    setInputSupervisorValue([]);
    setSelectedInputSupervisor({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "15px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> Buyer: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={buyerOption ? buyerOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              // setSelecteCompany({
                              //     label: val.label,
                              //     value: val.value,
                              // }),
                              setSelectedBuyer({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label pt-3 required">
                      Unit Name:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="unitName"
                        // defaultValue={unitName}
                        value={unitName == null ? "" : unitName}
                        onChange={(e) => {
                          setUnitName(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Comany:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            // styles={{
                            //   menu: (provided) => ({
                            //     ...provided,
                            //     zIndex: 99999,
                            //   }),
                            // }}

                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={companyOption ? companyOption : []}
                            value={selectedCompany}
                            components={animatedComponents}
                            styles={{
                              clearIndicator: ClearIndicatorStyles,
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            onChange={(e) => {
                              if (e) {
                                // setSelectedStyleList(null)
                                setSelecteCompany(e);
                                var companyid = e.map(function (item) {
                                  return item["label"];
                                });
                                var styleGrp = companyid.toString();
                                setSelectedCompanyList(styleGrp);
                                console.log(styleGrp);
                              } else {
                                setSelecteCompany([]);
                              }
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-3 ">
                        <div className="form-horizontal pull-right pr-5">
                                    <div className="row form-group">
                                    <button
                                        className="btn btn-primary"
                                        onClick={postAllData}
                                        disabled={masterId}
                                    > <i className="fa fa-floppy-o "></i>
                                        Submit
                                    </button>
                                    <button                                      
                                        className="btn btn-danger"
                                        onClick={resetForm}
                                    >
                                       <i className="fa fa-repeat"> </i> Reset
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-info"
                                        onClick={backToList}
                                        data-toggle="tooltip"
                                        data-placement="Back"
                                        title="Close"
                                    >
                                        <i className="fa fa-arrow-left"> </i> Back
                                    </button>
                                </div>
                            </div>
                            </div> */}
            </div>

            <div className="form-row">
              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label pt-3 required">
                      Planner:
                    </label>
                    <div className="col-md-7 pb-2">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            defaultValue={{
                              label: selectedInputSupervisor.label,
                              value: selectedInputSupervisor.value,
                            }}
                            options={
                              InputSupervisorValue ? InputSupervisorValue : []
                            }
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedInputSupervisor({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadInputSuperVisor(e);
                              }
                            }}
                            value={{
                              label: selectedInputSupervisor.label,
                              value: selectedInputSupervisor.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label pt-3">
                      Remarks:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="remarks"
                        value={remarks == null ? "" : remarks}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setRemarks(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-4 ">
                <div className="form-horizontal pull-right">
                  <div className="row form-group">
                    <button
                      className="btn btn-primary"
                      onClick={postAllData}
                      disabled={masterId}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Submit
                    </button>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                    <button
                      type="button"
                      className="btn btn-info"
                      onClick={backToList}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-8">
          <Paper style={{ padding: "2em", minHeight: "600px" }}>
            {data && (
              <MaterialTable
                columns={column}
                data={data}
                icons={tableIcons}
                title="Line List"
                options={{
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    fontSize: "12px",
                  },
                  maxBodyHeight: "500px",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: true,
                }}
              />
            )}
          </Paper>
          {/* <ul className="list-inline m-0 pull-right">
                            <li className="list-inline-item">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    id="submit"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Save"
                                    onClick={Submit}
                                >
                                    <i className="fa fa-floppy-o"></i> Submit
                                </button>
                            </li>
                            <li className="list-inline-item">
                                <button
                                    type="reset"
                                    onClick={resetForm2}
                                    className="btn btn-danger"
                                    data-toggle="tooltip"
                                    data-placement="Reset"
                                    title="Reset"
                                >
                                    <i className="fa fa-repeat"> </i> Reset
                                </button>
                            </li>
                        </ul> */}
        </div>
      </div>
    </>
  );
}
export default PlanningUnitCreate;
