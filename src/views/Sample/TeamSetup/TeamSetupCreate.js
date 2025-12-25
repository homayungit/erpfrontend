import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";

function TeamSetupCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const [rows, setrows] = useState([]);
  const [detailsData, setDetailsData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [refPersonOption, setRefPersonOption] = useState();
  const [selectedRefPerson, setSelectedRefPerson] = useState({
    label: "",
    value: 0,
  });

  const [coLeaderOption, setCoLeaderOption] = useState();
  const [selectedCoLeader, setSelectedCoLeader] = useState({
    label: "",
    value: 0,
  });

  const [teamZoneOption, setTeamZoneOption] = useState([
    {
      label: "Pattern",
      value: "Pattern",
    },
    {
      label: "Marker",
      value: "Marker",
    },
    {
      label: "Merchant  ",
      value: "Merchant  ",
    },
    {
      label: "Sample",
      value: "Sample",
    },
  ]);
  const [selectedTeamZone, setSelectedTeamZone] = useState({
    label: "",
    value: "",
  });
  const [teamTaskOption, setTeamTaskOption] = useState([]);
  const [selectedTeamTask, setSelectedTeamTask] = useState({
    label: "",
    value: "",
  });
  const [selectedTeamTaskPerson, setSelectedTeamTaskPerson] = useState({
    label: "",
    value: "",
  });

  // ==================== file upload ================

  const components = {
    body: {},
  };

  useEffect(() => {
    loadRefPerson();
  }, []);

  const loadRefPerson = () => {
    setRefPersonOption([]);
    setSelectedRefPerson({ label: "", value: 0 });

    instance
      .post(`SendToWash/get_all_user_by_department/${encodeURIComponent(17)}`)
      .then((res) => {
        setRefPersonOption(res.data.res);
      });
  };

  const loadTeamTask = (taskZoneName) => {
    instance
      .post(`teamSetup/get_team_task_list/${encodeURIComponent(taskZoneName)}`)
      .then((res) => {
        setTeamTaskOption(res.data.res);
      });
  };

  // ====================================== file upload complete =====================

  const schema = Yup.object().shape({
    teamname: Yup.string().required("Team name is required"),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    setSelectedRefPerson({ label: "", value: 0 });
    setSelectedCoLeader({ label: "", value: 0 });
    setSelectedTeamZone({ label: "", value: 0 });
    setSelectedTeamTask({ label: "", value: 0 });
    setSelectedTeamTaskPerson({ label: "", value: 0 });
    setrows([]);
    setIsSubmitDisabled(false);
    setDetailsData([]);
    reset();
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  const onSubmit = async (data) => {
    debugger;
    var DetailArray = [];

    data.id = 0;
    data.active = 1;
    data.ssogno = 0;

    detailsData?.forEach((e) => {
      DetailArray.push({
        id: e.Id,
        teamsetupid: 0,
        teamzone: e.TeamZone,
        teamtaskid: e.TeamTaskId,
        responsiblepersonid: e.ResponsiblePersonId,
        active: 1,
      });
    });

    //data.buyerid = selectedBuyer.value;
    data.teamleadid = parseInt(selectedRefPerson.value);
    data.teamcoleadid = parseInt(selectedCoLeader.value);
    data.detaildata = DetailArray;

    var fdata = { ...data, ...globalValue };

    if (selectedRefPerson.value && data.teamname) {
      await instance
        .post("teamSetup/CreateUpdateTeam", JSON.stringify(fdata))
        .then((res) => {
          res.data.res == "Created"
            ? toast.success(res.data.res)
            : toast.warning(res.data.res);

          if (res.data.res == "Created") {
            reset();
            resetForm();
          }
        })
        .catch((error) => {
          setIsSubmitDisabled(false);
        });
    } else {
      toast.error("Please select a buyer");
      setIsSubmitDisabled(false);
    }
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      width: 5,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Team Zone",
      field: "TeamZone",
    },
    {
      title: "Team Task",
      field: "TeamTaskName",
    },
    {
      title: "Responsible Person",
      field: "ResponsiblePersonName",
    },
  ];

  const handleRowAdd = () => {
    if (
      selectedTeamZone.label &&
      selectedTeamTask.value &&
      selectedTeamTaskPerson.value
    ) {
      var tableRowData = {};
      var newData = [];
      var vExistRecCheck = 0;

      detailsData.map((e) => {
        if (
          e.TeamZone == selectedTeamZone.label &&
          e.TeamTaskId == selectedTeamTask.value &&
          e.ResponsiblePersonId == selectedTeamTaskPerson.value
        ) {
          vExistRecCheck = 1;
        }
      });

      if (parseInt(vExistRecCheck) == 0) {
        tableRowData.Id = 0;
        tableRowData.TeamZone = selectedTeamZone.label;

        tableRowData.TeamTaskName = selectedTeamTask.label;
        tableRowData.TeamTaskId = selectedTeamTask.value;

        tableRowData.ResponsiblePersonId = selectedTeamTaskPerson.value;
        tableRowData.ResponsiblePersonName = selectedTeamTaskPerson.label;
        tableRowData.teamsetupid = 0;

        newData.push(tableRowData);
        setDetailsData([...detailsData, ...newData]);

        setSelectedTeamTaskPerson({ label: "", value: "" });
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const deleteData = [...detailsData];
    var index = deletedData.tableData.id;

    deleteData.splice(index, 1);
    setDetailsData([...deleteData]);

    toast.success("Deleted");
    resolve();
  };

  return (
    <div>
      <ToastLoad />

      <div className="row ">
        <div className="col-md-5">
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            {" "}
            <div className="form-horizontal">
              {/* 
              <div className="row form-group">
                <div className="col-md-3 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="teamleadid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div> */}

              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Team Name:
                </label>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="teamname"
                    // placeholder="Team Name"
                    ref={register}
                  />
                  {errors.teamname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.teamname.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="form-group">
                <div className="row">
                  <div className="col-md-3 text-right">
                    <label className="control-label required">Team Lead:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="teamleadid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={refPersonOption}
                          onChange={(e) => {
                            setSelectedRefPerson({
                              value: e.value,
                              label: e.label,
                            });
                          }}
                          value={{
                            value: selectedRefPerson.value,
                            label: selectedRefPerson.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <div className="row">
                  <div className="col-md-3 text-right">
                    <label className="control-label ">Co-Lead:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="teamcoleadid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={refPersonOption}
                          onChange={(e) => {
                            setSelectedCoLeader({
                              value: e.value,
                              label: e.label,
                            });
                          }}
                          value={{
                            value: selectedCoLeader.value,
                            label: selectedCoLeader.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label">Remarks:</label>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    placeholder="Remarks"
                    ref={register}
                  />
                  {errors.remarks && (
                    <span style={{ color: "hotpink" }}>
                      {errors.remarks.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <div className="col-lg-11">
                  <ul className="list-inline m-0 pull-right">
                    {rows.length == 0 && (
                      <li className="list-inline-item">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={isSubmitDisabled}
                          style={{ borderRadius: "4px" }}
                        >
                          <i className="fa fa-floppy-o"></i> Save
                        </button>
                      </li>
                    )}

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
            </div>
          </form>
        </div>
        <div
          className="col-md-5"
          style={{
            backgroundColor: "#A3DFC9",
            padding: "10px",
            paddingTop: "20px",
            borderRadius: "5px",
          }}
        >
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-md-3 text-right">
                <label className="control-label required">Team Zone:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  control={control}
                  name="teamleadid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={teamZoneOption}
                      onChange={(e) => {
                        setSelectedTeamZone({
                          label: e.label,
                          value: e.value,
                        });

                        setSelectedTeamTask({
                          value: "",
                          label: "",
                        });

                        loadTeamTask(e.label);
                      }}
                      value={{
                        value: selectedTeamZone.value,
                        label: selectedTeamZone.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
            <div className="form-group">
              <div className="row">
                <div className="col-md-3 text-right">
                  <label className="control-label required">Team Task:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="teamleadid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={teamTaskOption}
                        onChange={(e) => {
                          setSelectedTeamTask({
                            value: e.value,
                            label: e.label,
                          });
                        }}
                        value={{
                          value: selectedTeamTask.value,
                          label: selectedTeamTask.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group">
              <div className="row">
                <div className="col-md-3 text-right">
                  <label className="control-label ">Responsible Person:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="teamcoleadid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={refPersonOption}
                        onChange={(e) => {
                          setSelectedTeamTaskPerson({
                            value: e.value,
                            label: e.label,
                          });
                        }}
                        value={{
                          value: selectedTeamTaskPerson.value,
                          label: selectedTeamTaskPerson.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="row form-group">
              <div className="col-lg-11 ">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      className="btn btn-primary"
                      data-toggle="tooltip"
                      data-placement="top"
                      //   title="Save"
                      style={{ borderRadius: "5px" }}
                      onClick={handleRowAdd}
                    >
                      <i className="fa fa-plus-circle"></i> Add to list
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                {/* {data.length > 0 && ( */}
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns}
                      title="Challan Details"
                      icons={tableIcons}
                      data={detailsData}
                      style={{
                        boxShadow: "none",
                        whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                      // localization={{
                      //   toolbar: {
                      //     exportCSVName: "Export Excel",
                      //     exportPDFName: "Export PDF",
                      //   },
                      // }}
                      options={{
                        // exportButton: true,
                        // exportAllData: true,
                        toolbar: false,
                        paging: false,
                        search: false,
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
                        // row: {
                        //   transition: "all 300ms ease 0s",
                        //  backgroundColor: "white",
                        //  color: "black",
                        //  opacity: "6.2 !important",
                        // },

                        maxBodyHeight: 400,
                        actionsColumnIndex: -1,
                        addRowPosition: "last",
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
                {/* )} */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamSetupCreate;
