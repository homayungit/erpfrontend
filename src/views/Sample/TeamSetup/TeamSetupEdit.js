import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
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

function TeamSetupEdit() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    informationname: "",
  };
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

  const [editdata, seteditdata] = useState(initialValue);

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

  useEffect(() => {
    GetByID();
    loadRefPerson();
  }, []);

  const loadTeamTask = (taskZoneName) => {
    instance
      .post(`teamSetup/get_team_task_list/${encodeURIComponent(taskZoneName)}`)
      .then((res) => {
        setTeamTaskOption(res.data.res);
      });
  };

  const loadRefPerson = () => {
    setRefPersonOption([]);
    setSelectedRefPerson({ label: "", value: 0 });

    instance
      .post(`SendToWash/get_all_user_by_department/${encodeURIComponent(17)}`)
      .then((res) => {
        setRefPersonOption(res.data.res);
      });
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(`teamSetup/get_team_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        seteditdata(result[0]);
        setSelectedRefPerson({
          label: result[0].teamlead,
          value: result[0].teamleadid,
        });
        setSelectedCoLeader({
          label: result[0].teamcolea,
          value: result[0].teamcoleadid,
        });

        setDetailsData([...result[0].detailsData]);

        // seteditdata(result[0]);
      });
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    teamname: Yup.string().required("Team name is required"),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    debugger;

    var DetailArray = [];

    detailsData?.forEach((e) => {
      DetailArray.push({
        id: e.Id,
        teamsetupid: e.TeamSetupId,
        teamzone: e.TeamZone,
        teamtaskid: e.TeamTaskId,
        responsiblepersonid: e.ResponsiblePersonId,
        active: e.active,
      });
    });

    data.id = Id;
    data.active = 1;
    data.ssogno = 0;
    data.teamleadid = parseInt(selectedRefPerson.value);
    data.teamcoleadid = parseInt(selectedCoLeader.value);
    data.detaildata = DetailArray;

    var fdata = { ...data, ...globalValue };

    await instance
      .post("teamSetup/CreateUpdateTeam", JSON.stringify(fdata))
      .then((res) => {
        res.data.res == "Updated"
          ? toast.success(res.data.res)
          : toast.warning(res.data.res);

        backToList();
      })
      .catch((error) => {
        setIsSubmitDisabled(false);
      })
      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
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

      if (vExistRecCheck == 0) {
        tableRowData.Id = 0;
        tableRowData.TeamZone = selectedTeamZone.label;
        tableRowData.TeamTaskName = selectedTeamTask.label;
        tableRowData.TeamTaskId = parseInt(selectedTeamTask.value);
        tableRowData.ResponsiblePersonId = parseInt(selectedTeamTaskPerson.value);
        tableRowData.ResponsiblePersonName = selectedTeamTaskPerson.label;
        tableRowData.active = 1;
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
    var newData = [];
    if (deletedData.Id === 0) {
      newData = deleteData.filter(item =>
        item.TeamZone !== deletedData.TeamZone ||
        item.TeamTaskId !== deletedData.TeamTaskId ||
        item.ResponsiblePersonId !== deletedData.ResponsiblePersonId
      )
    } else {
      newData = deleteData.map(item =>
        item.Id === deletedData.Id ? { ...item, active: 2 } : item
      );
    }
    setDetailsData([...newData]);
    // var index = deletedData.tableData.id;
    // deleteData.splice(index, 1);
    // setDetailsData([...deleteData]);

    resolve();
  };

  return (
    <div>
      <ToastLoad />
      {editdata.id > 0 ? (
        <div className="row ">
          <input
            type="hidden"
            name="id"
            defaultValue={editdata.id}
            ref={register}
          />
          <div className="col-md-5">
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Team Name:
                  </label>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="teamname"
                      placeholder="Team Name"
                      defaultValue={editdata.teamname}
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
                      <label className="control-label required">
                        Team Lead:
                      </label>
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
                  <label className="col-md-3 control-label">Remarks:</label>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="remarks"
                      placeholder="Remarks"
                      defaultValue={editdata.remarks}
                      ref={register}
                    />
                    {errors.remarks && (
                      <span style={{ color: "hotpink" }}>
                        {errors.remarks.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="row form-group ">
                  <div className="col-md-11">
                    <ul className="list-inline m-0  pull-right">
                      <li className="list-inline-item">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          style={{ borderRadius: "4px" }}
                          disabled={isSubmitDisabled}
                        >
                          <i className="fa fa-floppy-o"></i> Update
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
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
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
                    <label className="control-label ">
                      Responsible Person:
                    </label>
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
                        data={detailsData.filter(item => item.active === 1)}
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
      ) : (
        <LoaderBar />
      )}
    </div>
  );
}

export default TeamSetupEdit;
