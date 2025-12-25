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

function TeamWiseBuyerEdit() {

  const { Id } = useParams();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const [rows, setrows] = useState([]);
  const [detailsData, setDetailsData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: 0,
  });

  const [teamOption, setTeamOption] = useState();
  const [selectedTeam, setSelectedTeam] = useState({ label: "", value: 0 });

  // ==================== file upload ================

  const components = {
    body: {},
  };

  useEffect(() => {
    loadTeamWiseBuyerInfo();
    loadBuyer();
  }, []);

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadTeamWiseBuyerInfo = () => {
    instance
      .post(`teamSetup/getTeamWiseBuyerInfo/${encodeURIComponent(Id)}`)
      .then((res) => {
        var data = JSON.parse(res.data.res);
        setSelectedTeam({ label: data[0].teamname, value: data[0].teamid });
        setDetailsData(data);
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
    setSelectedBuyer({ label: "", value: 0 });
    // setSelectedCoLeader({ label: "", value: 0 });
    // setSelectedTeamZone({ label: "", value: 0 });
    // setSelectedTeamTask({ label: "", value: 0 });
    // setSelectedTeamTaskPerson({ label: "", value: 0 });
    // setSelectedBuyer({ label: "", value: 0 });
    // setrows([]);
    // setIsSubmitDisabled(false);
    // setDetailsData([]);
    // reset();
  }

  const backToList = () => {
    history.goBack();
    reset();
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
      title: "Team Name",
      field: "teamname",
    },
    {
      title: "Buyer",
      field: "buyername",
    }
  ];

  const handleRowAdd = () => {
    if (selectedTeam.value && selectedBuyer.value) {
      var tableRowData = {};
      var vExistRecCheck = 0;

      detailsData.map((e) => {
        if (
          e.teamid == selectedTeam.value &&
          e.buyerid == selectedBuyer.value) {
          vExistRecCheck = 1;
        }
      });

      if (parseInt(vExistRecCheck) == 0) {
        var newData = [];
        tableRowData.id = 0;
        tableRowData.teamid = selectedTeam.value;
        tableRowData.teamname = selectedTeam.label;
        tableRowData.buyerid = selectedBuyer.value;
        tableRowData.buyername = selectedBuyer.label;
        tableRowData.userid = globalValue.userid;
        tableRowData.adloginid = globalValue.adloginid;
        tableRowData.active = 1;

        newData.push(tableRowData);
        setDetailsData([...detailsData, ...newData]);
        resetForm();
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    var deleteData = [...detailsData];
    var newData = [];
    if (deletedData.id === 0) {
      newData = deleteData.filter(item => item.buyerid !== deletedData.buyerid)
    } else {
      newData = deleteData.map(item =>
        item.buyerid === deletedData.buyerid ? { ...item, active: 2 } : item
      );
    }
    //else deleteData[index].active = 2;
    // else deleteData.forEach((val) => {
    //   if (val.buyerid == deletedData.tableData.buyerid) val.active = 2
    // });
    setDetailsData([...newData]);
    resolve();
  };



  const onSubmit = async () => {
    setIsSubmitDisabled(true);
    var newDetailsData = detailsData.filter(item => (item.active === 1 && item.id === 0) || (item.active === 2 && item.id !== 0));
    if (newDetailsData.length > 0) {
      await instance
        .post("teamSetup/createUpdateTeamWiseBuyer", JSON.stringify(newDetailsData))
        .then((res) => {
          if (res.data.res === "Success") {
            reset();
            loadTeamWiseBuyerInfo();
            toast.success("Successfully Edited !");

          } else {
            toast.error("Failed Edit !");
          }
        }).catch((err) => {
          toast.error(err);
        });
    } else {
      toast.error("No changes Found !");
    }
    setIsSubmitDisabled(false);
  };


  return (
    <div>
      <ToastLoad />

      <div className="row ">
        <div className="col-md-5">


          <div className="form-horizontal">

            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Team Name:
              </label>
              <div className="col-md-8">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      value={{
                        value: selectedTeam.value,
                        label: selectedTeam.label,
                      }}
                    //isDisabled={true}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>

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
            </div>

            <div className="row form-group">
              <div className="col-lg-11">
                <ul className="list-inline m-0 pull-right">
                  {rows.length == 0 && (
                    <li className="list-inline-item">

                      <button
                        className="btn btn-primary"
                        data-toggle="tooltip"
                        data-placement="top"
                        style={{ borderRadius: "5px" }}
                        onClick={handleRowAdd}
                      >
                        <i className="fa fa-plus-circle"></i> Add to list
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
              <div className="col-md-12">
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
                <div className="row form-group">
                  <div className="col-lg-12 ">
                    <ul className="list-inline m-0 pull-right">
                      <li className="list-inline-item">

                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={isSubmitDisabled}
                          style={{ borderRadius: "4px" }}
                          onClick={() => {
                            onSubmit();
                          }}
                        >
                          Submit
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamWiseBuyerEdit;
