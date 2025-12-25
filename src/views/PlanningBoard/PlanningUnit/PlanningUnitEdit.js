import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { Paper } from "@material-ui/core";
import makeAnimated from "react-select/animated";
import $, { error, map } from "jquery";
function PlanningUnitEdit() {
  const history = useHistory();
  const { Id } = useParams();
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

  const backToList = () => {
    history.goBack();
    reset();
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [masterId, setMasterId] = useState(null);
  const globalValue = useContext(GlobalValue);

  const [unitName, setUnitName] = useState(null);
  const [incharge, setIncharge] = useState(null);
  const [remarks, setRemarks] = useState(null);
  const [data, setData] = useState([]);
  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState(null);
  const [InputSupervisorValue, setInputSupervisorValue] = useState(null);
  const [selectedInputSupervisor, setSelectedInputSupervisor] = useState({
    label: "",
    value: "",
  });
  const [companyOption, setCompanyOption] = useState(null);
  const [selectedCompanyList, setSelectedCompanyList] = useState(null);
  const [selectedStyleNameList, setSelectedStyleNameList] = useState(null);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });



  useEffect(() => {
    loadCompanyOptions();
    loadLines();
  }, [Id]);

  const loadInputSuperVisor = (search) => {
    return instance
      .post(`Common/get_all_user_for_incharge/${
        encodeURIComponent(search)}`)
      .then((res) => setInputSupervisorValue(res.data.res));
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompanyOptions = () => {
    // debugger;
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadLines = () => {
    debugger;
    instance
      .post(`Planning_unit/get_Planning_unit_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        setMasterId(result[0].id);
        setUnitName(result[0].unitname);
        setIncharge(result[0].incharge);
        setRemarks(result[0].remarks);
        setSelecteCompany(result[0].companys);
        // setSelecteCompany({
        //     label: result[0].company,
        //     value: result[0].companyid,
        // })

        setSelectedInputSupervisor({
          label: result[0].FullName,
          value: result[0].incharge,
        });

        setSelectedBuyer({
          label: result[0].company,
          value: result[0].companyid,
        });

        // setData(result[0].lineData);

        result[0].lineData.forEach((element) => {
          if (element.active === 1) {
            element.tableData = { checked: true };
          }
        });
        // debugger;
        setData(result[0].lineData);
        loadBuyerOptions();

        /*Bind Company Data*/
        setSelectedCompanyList(result[0].companys);
        setSelecteCompany(result[0].companyData);
      })
      .catch((err) => {
        toast.error(err);
      });
  };

  const checkMasterData = () => {
    if (unitName && incharge) {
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
    if (selectedCompany.length > 0) {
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
        if (element.active == 1) {
          if (element.slno > 0) {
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
          }
        }
      });

      // debugger;

      const masterData = {};
      masterData.companyid = selectedBuyer.value;
      masterData.id = masterId;
      masterData.unitname = unitName;
      masterData.incharge = selectedInputSupervisor.value.toString();
      masterData.companys = selectedCompanyList;
      masterData.remarks = remarks;
      masterData.active = 1;

      const master = { ...masterData, ...globalValue };
      // const lineData = {pdata};

      // && nosl == false

      if (checkMasterData() && nosl == false) {
        instance
          .post(
            "Planning_unit/Pp_Planning_Units_Insert",
            JSON.stringify(master)
          )
          .then((res) => {
            if (res.data.res === "Duplicate found") {
              toast.error("Unit Name Already Exists");
            } else {
              setMasterId(parseInt(res.data.res));
              toast.success(`Successfully Saved`);

              pdata.forEach((element, idx, arr) => {
                instance
                  .post(
                    "Planning_unit/Pp_Planning_Unit_Lines_Insert",
                    JSON.stringify({
                      id: element.id == undefined ? 0 : element.id,
                      planningunitid: masterId,
                      lineid: element.lineid,
                      slno: element.slno,
                      active: element.active,
                      adloginid: globalValue.adloginid,
                      userid: globalValue.userid,
                    })
                  )
                  .then((res) => {
                    if (idx === arr.length - 1) {
                      toast.success("Successfully saved");
                      backToList();
                      resetForm();
                    }
                  })
                  .catch((error) => toast.error(error));
              });
            }
          });
      } else {
        toast.error("Data not saved");
      }
    } else {
      toast.error("Please select required fields");
    }
  };

  const resetForm = (e) => {
    setUnitName("");
    setIncharge("");
    setRemarks("");
    setData([]);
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
                        // disabled
                        type="text"
                        style={inputStyle}
                        name="unitName"
                        defaultValue={unitName}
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
                        id="styleId"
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
                                debugger;
                                // setSelectedStyleList(null)
                                console.log(selectedCompanyList);
                                console.log(selectedCompany);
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

              {/* <div className="form-group col-md-4">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label pt-3 required">
                                            In-Charge:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                name="incharge"
                                                style={inputStyle}

                                                defaultValue={incharge}
                                                onChange={(e) => {
                                                    setIncharge(e.target.value)
                                                }}
                                                ref={register({ required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div> */}

              {/* <div className="form-group col-md-4 ">
                                <div className="form-horizontal pull-right pr-5">
                                    <div className="row form-group">
                                        <button
                                            className="btn btn-primary"
                                            onClick={postAllData}
                                        //  onContextMenu={contextMenu}
                                        // disabled={masterId}
                                        > <i className="fa fa-floppy-o "></i>
                                            Submit
                                        </button>
                                        <button
                                            className="btn btn-danger"
                                            onClick={backToList}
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
                        value={remarks}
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
                <div className="form-horizontal pull-right pr-5">
                  <div className="row form-group">
                    <button
                      className="btn btn-primary"
                      onClick={postAllData}
                      //  onContextMenu={contextMenu}
                      // disabled={masterId}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Submit
                    </button>
                    <button className="btn btn-danger" onClick={backToList}>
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
        </div>
      </div>
    </>
  );
}
export default PlanningUnitEdit;
