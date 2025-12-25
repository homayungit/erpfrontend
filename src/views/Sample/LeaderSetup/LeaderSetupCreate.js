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

function LeaderSetupCreate() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { register, control, handleSubmit, errors, reset } = useForm({});

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: 0,
  });
  const [leadersOption, setLeadersOption] = useState();
  const [selectedProductionLeader, setSelectedProductionLeader] = useState({
    label: "",
    value: 0,
  });
  const [selectedTechnicalLeader, setSelectedTechnicalLeader] = useState({
    label: "",
    value: 0,
  });
  const [leaderData, setLeaderData] = useState([]);

  useEffect(() => {
    loadLine();
    loadRefPerson();
  }, []);

  const loadLine = () => {
    instance
      .post(`Common/GetSampleLine`)
      .then((res) => {
        setLineOption(res.data.res);
      });
  };

  const loadRefPerson = () => {
    instance
      .post(`SendToWash/get_all_user_by_department/${encodeURIComponent(17)}`)
      .then((res) => {
        setLeadersOption(res.data.res);
      });
  };


  const backToList = () => {
    history.goBack();
    reset();
  };



  var columns = [
    {
      title: "SL",
      field: "sl",
      width: 5,
      render: (rowData) => rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Line",
      field: "lineName",
    },
    {
      title: "Leader",
      field: "leaderName",
    },
  ];

  const handleRowAdd = (from, leaderId, leaderName) => {
    if (selectedLine.label && (selectedProductionLeader.label || selectedTechnicalLeader.label)) {
      if (!leaderData.some((item) => item.leaderType === from && item.lineId == selectedLine.value && item.leaderId == leaderId)) {
        setLeaderData([
          ...leaderData,
          {
            id: 0,
            leaderType: from,
            lineId: parseInt(selectedLine.value),
            lineName: selectedLine.label,
            leaderId: parseInt(leaderId),
            leaderName: leaderName,
            active: 1,
            ...globalValue
          }
        ]);
        setSelectedProductionLeader({ label: "", value: 0 });
        setSelectedTechnicalLeader({ label: "", value: 0 });
      }
      else toast.error(`Data already added`);
    } else toast.error(`Please Enter Required Fields!!!`);

  };


  const onSubmit = async () => {
    setIsSubmitDisabled(true);
    if (leaderData.length > 0) {
      await instance
        .post("teamSetup/CreateLineWiseLeader", JSON.stringify(leaderData))
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            toast.success("Successfully Submitted !");
            setSelectedLine({ label: "", value: 0 });
            setSelectedProductionLeader({ label: "", value: 0 });
            setSelectedTechnicalLeader({ label: "", value: 0 });
            setLeaderData([]);
            loadLine();
            //backToList();
          }
          else toast.error("Failed to Submit !");
        })
        .catch((error) => {
          setIsSubmitDisabled(false);
        });
    } else {
      toast.error("Please Add Data First !");
      setIsSubmitDisabled(false);
    }
  };


  const ResetLeader = (from) => {
    setSelectedProductionLeader({ label: "", value: 0 });
    setSelectedTechnicalLeader({ label: "", value: 0 });
    setLeaderData(leaderData.filter((item) => item.leaderType != from));
    setIsSubmitDisabled(false);
  }

  const handleRowDelete = (deletedData, resolve) => {
    setLeaderData(leaderData.filter((item) => !(item.leaderType === deletedData.leaderType && item.leaderId == deletedData.leaderId)));
    toast.success("Deleted");
    resolve();
  };


  return (
    <div>
      <ToastLoad />
      <div>

        <div className="row col-md-5 p-0 mb-3">
          <div className="col-md-7">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Sample Line:</label>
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
                      options={lineOption}
                      onChange={(e) => {
                        setSelectedLine({
                          value: e.value,
                          label: e.label,
                        });
                        setSelectedProductionLeader({ label: "", value: 0 });
                        setSelectedTechnicalLeader({ label: "", value: 0 });
                        setLeaderData([]);
                      }}
                      value={{
                        value: selectedLine.value,
                        label: selectedLine.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div
            className="col-md-5"
            style={{
              backgroundColor: "#A3DFC9",
              padding: "10px",
              paddingTop: "10px",
              borderRadius: "5px",
              margin: "5px"
            }}
          >
            <div className="row">
              <div className="col-md-7">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label  required">Produciton Leader:</label>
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
                          options={leadersOption}
                          onChange={(e) => {
                            setSelectedProductionLeader({
                              value: e.value,
                              label: e.label,
                            });
                          }}
                          value={{
                            value: selectedProductionLeader.value,
                            label: selectedProductionLeader.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="col-lg-5 d-flex justify-content-end">
                <button
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  style={{ borderRadius: "5px" }}
                  onClick={() => handleRowAdd("ProductionLeader", selectedProductionLeader.value, selectedProductionLeader.label)}
                >
                  <i className="fa fa-plus-circle" />
                </button>
                <button
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="top"
                  style={{ borderRadius: "5px" }}
                  onClick={() => ResetLeader("ProductionLeader")}
                >
                  <i className="fa fa-repeat" />
                </button>
              </div>
            </div>
            <div className="col-md-12 p-0">
              <Grid>
                <Grid item xs={12}>
                  <MaterialTable
                    columns={columns}
                    title="Challan Details"
                    icons={tableIcons}
                    data={leaderData.filter((item) => item.leaderType === "ProductionLeader")}
                    style={{
                      boxShadow: "none",
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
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
            </div>
          </div>

          <div
            className="col-md-5"
            style={{
              backgroundColor: "#A3DFC9",
              padding: "10px",
              borderRadius: "5px",
              margin: "5px"
            }}
          >
            <div className="row">
              <div className="col-md-7">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Technical Leader:</label>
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
                          options={leadersOption}
                          onChange={(e) => {
                            setSelectedTechnicalLeader({
                              value: e.value,
                              label: e.label,
                            });
                          }}
                          value={{
                            value: selectedTechnicalLeader.value,
                            label: selectedTechnicalLeader.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="col-lg-5 d-flex justify-content-end">
                <button
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  style={{ borderRadius: "5px" }}
                  onClick={() => handleRowAdd("TechnicalLeader", selectedTechnicalLeader.value, selectedTechnicalLeader.label)}
                >
                  <i className="fa fa-plus-circle" />
                </button>
                <button
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="top"
                  style={{ borderRadius: "5px" }}
                  onClick={() => ResetLeader("TechnicalLeader")}
                >
                  <i className="fa fa-repeat" />
                </button>
              </div>
            </div>
            <div className="col-md-12 p-0">
              <Grid>
                <Grid item xs={12}>
                  <MaterialTable
                    columns={columns}
                    title="Challan Details"
                    icons={tableIcons}
                    data={leaderData.filter((item) => item.leaderType === "TechnicalLeader")}
                    style={{
                      boxShadow: "none",
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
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
            </div>
          </div>

          <div className="col-lg-10 d-flex justify-content-end p-0">
            <button
              className="btn btn-success"
              data-toggle="tooltip"
              data-placement="top"
              style={{ borderRadius: "5px" }}
              onClick={onSubmit}
            >
              <i className="fa fa-file"></i> Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeaderSetupCreate;
