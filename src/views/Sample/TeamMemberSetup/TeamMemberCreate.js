import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import Select from "react-select";
import { toast } from "react-toastify";

function SendToWashCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle2 = {
    width: "100%",
    height: "30px",
    border: "2px solid #d17243",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const animatedComponents = makeAnimated();

  const globalValue = useContext(GlobalValue);
  const [priority, setPriority] = useState(null);
  const [employeeRole, setEmployeeRole] = useState("");
  // first part
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [cadEmployeeOption, setCadEmployeeOption] = useState();
  const [selectedCadEmployee, setSelectedCadEmployee] = useState({
    label: "",
    value: 0,
  });

  const [generalEmployeeOption, setGeneralEmployeeOption] = useState();
  const [selectedGeneralEmployee, setSelectedGeneralEmployee] = useState({
    label: "",
    value: 0,
  });

  const [teamExist, setTeamExist] = useState([]);
  const [teamOption, setTeamOption] = useState();
  const [selectedTeam, setSelectedTeam] = useState({ label: "", value: 0 });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [finalData, setFinalData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);
  // patternNo setPatternNo

  const [data, setData] = useState([]);
  const [dataDelete, setDataDelete] = useState([]);
  const [workFlowData, setWorkFlowData] = useState([]);
  const [fullData, setFullData] = useState([]);
  const [newData, setNewData] = useState([]);

  useEffect(() => {
    loadBuyerOptions();
    loadCadEmployee("0");
    loadGeneralEmployee("0");
    loadTeam();
  }, []);

  const loadWorkFlow = async (teamid, buyerid) => {
    var vTeamid = teamid ? teamid : "0";
    var vBuyerid = buyerid ? buyerid : "0";

    instance
      .post(`teamSetup/get_commonWorkFlow_list/${
        encodeURIComponent(vTeamid)}/${
          encodeURIComponent(vBuyerid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(result);
        if (result !== null) {
          result.forEach((element) => {
            if (element.detailsid > 0) {
              element.tableData = { checked: true };
            } else {
              element.tableData = { checked: false };
            }
          });
          setWorkFlowData(result);
        }
      });
  };

  const loadGeneralEmployee = (employee) => {
    debugger;
    var department = 0;
    var name = employee == "" ? "0" : employee;

    instance
      .post(`teamSetup/get_cadEmployee_list/${
        encodeURIComponent(department)}/${
          encodeURIComponent(name)}`)
      .then((res) => setGeneralEmployeeOption(res.data.res));
  };

  const loadCadEmployee = (employee) => {
    var department = 17;
    var name = employee == "" ? "0" : employee;

    // setSelectedCadEmployee({label:"", value:0})
    // setCadEmployeeOption([]);
    instance
      .post(`teamSetup/get_cadEmployee_list/${
        encodeURIComponent(department)}/${
          encodeURIComponent(name)}`)
      .then((res) => setCadEmployeeOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const teamExistCheck = (buyerId) => {
    debugger;
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance.post(`teamSetup/get_teamname_by_buyer/${
      encodeURIComponent(buyerId)}`).then((res) => {
      var result = res.data.res;
      if (result.length > 0) {
        loadEmployee(result[0].value, buyerId);
        setTeamExist(res.data.res);
        setSelectedTeam({ label: result[0].label, value: result[0].value });

        loadWorkFlow(result[0].value, buyerId);
      }
    });
  };

  const addEmployeeToList = () => {
    if (
      selectedBuyer.value &&
      selectedTeam.value &&
      selectedCadEmployee.value &&
      priority
    ) {
      const { length } = data;
      const id = length + 1;
      const found = data.some(
        (el) => el.id == selectedCadEmployee.value || el.priorityno == priority
      );
      if (!found) {
        data.push({
          detailsid: 0,
          id: 0,
          teamid: selectedTeam.value,
          teambuyerid: selectedBuyer.value,
          employeeName: selectedCadEmployee.label,
          employeeid: parseInt(selectedCadEmployee.value),
          employeeroll: employeeRole,
          priorityno: parseInt(priority),
          active: 1,
        });
        setSelectedCadEmployee({ label: "", value: 0 });
        setPriority(0);
        setEmployeeRole("");
      } else {
        toast.error("Employee or Priority already in the list");
      }

      setData((data) => [...data]);
    } else {
      toast.error("Please select a buyer and Team");
    }
  };

  const loadEmployee = async (teamid, buyerid) => {
    debugger;
    // var teamid =  selectedTeam.value;
    // var buyerid =  selectedBuyer.value;
    instance
      .post(`teamSetup/get_employee_list/${
        encodeURIComponent(teamid)}/${
          encodeURIComponent(buyerid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(result);
        if (result !== null) {
          // result.forEach((element) => {
          //   if (element.detailsid > 0) {
          //     element.tableData = { checked: true };
          //   } else {
          //     element.tableData = { checked: false };
          //   }
          // });

          setData(result);
        }
      });
  };

  const loadTeam = () => {
    debugger;
    instance
      .post(`teamSetup/get_team_list/${
        encodeURIComponent("0")}`)
      .then((res) => setTeamOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    debugger;
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const resetForm = () => {
    setSelectedTeam({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedBrand({ label: "", value: 0 });
    setPriority(null);
    setEmployeeRole("");
    setData([]);
    setWorkFlowData([]);
    setFullData([]);
    setNewData([]);
    setTeamExist([]);
    setIsSubmitDisabled(false);
  };

  const handleRowDelete = (deletedData, resolve, status) => {
    debugger;
    // if(deletedData.id ==0){
    const daDelete = [...data];
    const index = deletedData.tableData.id;
    // dataDelete[index].active = 2
    daDelete.splice(index, 1);

    setData([...daDelete]);

    if (deletedData.detailsid != 0) {
      data[index].active = 2;
      var deleteSize = {
        detailsid: deletedData.detailsid,
        id: deletedData.detailsid,
        // "teamid": deletedData.value,
        // "teambuyerid": deletedData.employeeid,
        employeeName: deletedData.employeeName,
        employeeid: parseInt(deletedData.userid),
        employeeroll: deletedData.employeeroll,
        priorityno: parseInt(deletedData.priorityno),

        // id : deletedData.id,
        // detailsid : deletedData.detailsid,
        active: 2,
      };
    }
    setDataDelete([...dataDelete, deleteSize]);
    resolve();
  };

  const postSaveFn = () => {
    const masterData = {};
    debugger;
    var workFlowDataArray = [];

    if (workFlowData.length > 0) {
      workFlowData.forEach((e) => {
        if (e.tableData.checked == true || parseInt(e.detailsid) > 0) {
          var vActive = 0;

          if (e.tableData.checked == false && parseInt(e.detailsid) > 0) {
            vActive = 2;
          } else {
            vActive = 1;
          }

          workFlowDataArray.push({
            id: parseInt(e.detailsid) ? parseInt(e.detailsid) : 0,
            teamid: 0,
            teambuyerid: 0,
            taskid: parseInt(e.Id),
            workflowno: parseInt(e.workflowno ? e.workflowno : 0),
            employeeid: parseInt(e.generalEmployeeId),
            responsibility: e.responsibility,
            remarks: "",
            active: parseInt(vActive),
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    }

    masterData.id = 0;
    masterData.teamid = selectedTeam.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.brandid = selectedBrand.value;
    masterData.active = 1;
    masterData.detaildata = [...data, ...dataDelete];
    masterData.workFlowDetailsData = workFlowDataArray;

    const master = { ...masterData, ...globalValue };
    debugger;
    instance
      .post("teamSetup/AddUpdateBuyerTeamMember", JSON.stringify(master))
      .then((res) => {
        var vMasterId = parseInt(res.data.res);

        if (parseInt(vMasterId)) {
          toast.success(`Successfully Saved`);

          setTimeout(function () {
            resetForm();
            setData([]);
            setWorkFlowData([]);
          }, 1000);
        } else {
          toast.error(`Data not saved`);
          setIsSubmitDisabled(false);
        }
      });
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      filtering: false,
      center: true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
      width: "20px",
    },
    {
      title: "Employee Name",
      field: "employeeName",
      width: "100px",
    },
    // {
    //   title: "Employee ID",
    //   field: "employeeid",
    //   width: "100px",
    // },

    {
      title: "Employee Priority",
      field: "priorityno",
      width: "50px",
      filtering: false,
    },
    {
      title: "Employee Role",
      field: "employeeroll",
      width: "200px",
      filtering: false,
    },
  ];

  var workflowcolumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      filtering: false,
      center: true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
      width: "20px",
    },
    {
      title: "Task Name",
      field: "taskname",
      width: "100px",
    },

    // {
    //   title: "Workflow",
    //   field: "workflowno",
    //   width: "50px",
    //   filtering: false,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         defaultValue={props.workflowno == 0 ? "" : props.workflowno}
    //         onChange={(e) => {
    //           if (
    //             e.target.value == "" ||
    //             e.target.value == "undefined" ||
    //             e.target.value == undefined
    //           ) {
    //             props.workflowno = 0;
    //           }
    //           props.workflowno = e.target.value;
    //           // setData((data) => [...data]);
    //         }}
    //       />
    //     );
    //   },
    // },

    {
      title: "Employee",
      field: "EmployeeName",
      width: "250px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="id"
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
                getOptionValue={(e) => e.label}
                options={generalEmployeeOption ? generalEmployeeOption : []}
                onInputChange={(val) => {
                  if (typeof val === "string") {
                    loadGeneralEmployee(val);
                  }
                }}
                onChange={(val) =>
                  onChange(
                    (val.label, val.value),
                    (props.generalEmployeeId = val.value),
                    (props.generalEmployeeName = val.label)
                  )
                }
                value={{
                  label: props.generalEmployeeName,
                  value: props.generalEmployeeId,
                }}
              />
            )}
          />
        );
      },
    },

    {
      title: "Responsibility",
      field: "responsibility",
      width: "100px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.responsibility == 0 ? "" : props.responsibility}
            onChange={(e) => {
              props.responsibility = e.target.value;
            }}
          />
        );
      },
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({ label: e.label, value: e.value });
                          loadBrand(e.value);
                          teamExistCheck(e.value);
                          loadWorkFlow("0", e.value);
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={
                          data.length > 0 || (fullData.length && true)
                        }
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled={data.length > 0 && true}
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Team Name:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={teamOption}
                        onChange={(e) => {
                          setSelectedTeam({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedTeam.value,
                          label: selectedTeam.label,
                        }}
                        isDisabled={
                          teamExist.length > 0 || (fullData.length && true)
                        }
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-left">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedBuyer.value && selectedTeam.value ? (
        <div className="form-row pt-1">
          <div className="form-group col-md-6">
            <div>
              <div className="form-row pt-1">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Team Member:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="cadEmployeeOption"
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
                            getOptionValue={(e) => e.label}
                            options={cadEmployeeOption ? cadEmployeeOption : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadCadEmployee(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                // refreshVreviousData(),
                                setSelectedCadEmployee({
                                  label: val.label,
                                  value: val.value,
                                })
                                // setData([])
                              )
                            }
                            value={{
                              label: selectedCadEmployee.label,
                              value: selectedCadEmployee.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Priority No:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="number"
                        style={inputStyle}
                        name="priority"
                        value={priority}
                        onChange={(e) => {
                          setPriority(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Employee Role:</label>
                    </div>
                    <div className="col-md-8">
                      <input
                        type="text"
                        style={inputStyle}
                        name="employeeRole"
                        value={employeeRole}
                        onChange={(e) => {
                          setEmployeeRole(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-1">
                  <div className="pull-left">
                    <button
                      className="btn btn-primary"
                      style={{ height: "30px", width: "25px" }}
                      // paddingTop: "5px"
                      onClick={(e) => {
                        addEmployeeToList();
                      }}
                    >
                      <i
                        className="fa fa-plus"
                        style={{ marginLeft: "-10px", marginTop: "-2px" }}
                      ></i>
                    </button>
                  </div>
                </div>
              </div>

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="TEAM EMPLOYEE LIST"
                    // onSelectionChange={handleSelectChange}
                    columns={columns}
                    data={data}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      overflowX: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      filtering: false,
                      paging: false,
                      selection: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,
                        width: 10,
                        fontSize: "12px",
                        textAlign: "center",
                      },
                      cellStyle: {
                        color: "#000000",
                        height: 25,
                        padding: 2,
                        textAlign: "center",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
                      },
                      width: "600px",
                      maxBodyHeight: "600px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                    editable={{
                      onRowDelete: (deleteData) =>
                        new Promise((resolve, reject) => {
                          setTimeout(() => {
                            handleRowDelete(deleteData, resolve);
                            resolve();
                          }, 700);
                        }),
                    }}
                  />
                </Grid>
              </Grid>

              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div className="pull-right" style={{ marginRight: ".1em" }}>
                      <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          setIsSubmitDisabled(true);
                          postSaveFn();
                        }}
                        disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-group col-md-6">
            {/* <div> */}
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="WORKFLOW LIST"
                  // onSelectionChange={handleSelectChange}
                  columns={workflowcolumns}
                  data={workFlowData}
                  icons={tableIcons}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    overflowX: "auto",
                    textOverflow: "ellipsis",
                  }}
                  options={{
                    filtering: false,
                    paging: false,
                    selection: true,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,
                      width: 10,
                      fontSize: "12px",
                      textAlign: "center",
                    },
                    cellStyle: {
                      color: "#000000",
                      height: 25,
                      padding: 2,
                      textAlign: "center",
                      fontWeight: "boalder",
                    },
                    rowStyle: {
                      height: 25,
                      padding: 2,
                    },
                    width: "600px",
                    maxBodyHeight: "600px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
          </div>
        </div>
      ) : null}
    </>
  );
}
export default SendToWashCreate;
