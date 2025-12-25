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
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { format } from "date-fns";
import { Visibility } from "@material-ui/icons";
import { Hidden } from "@material-ui/core";

function TnaCreates() {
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

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const globalValue = useContext(GlobalValue);

  const { Id, TnaType, BuyerId } = useParams();
  const [masterId, setMasterId] = useState();
  const [taskAssignStatus, setTaskAssignStatus] = useState(0);
  const [data, setData] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [userList, setUserList] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  useEffect(() => {
    GetMasterByID();
  }, []);

  const loadUserOptions = (id, taskid) => {
    id === undefined ? (id = "undefined") : (id = id);

    return instance
      .post(
        `Common/GetDropDownUserSample/${encodeURIComponent(
          id
        )}/${encodeURIComponent(
          TnaType === "Pattern Recheck" ? "Pattern" : TnaType
        )}/${encodeURIComponent(BuyerId)}/${encodeURIComponent(taskid)}`
      )
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          element.teamtaskid = element.teamtaskid;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  const GetMasterByID = async () => {
    var cntrlr =
      TnaType !== "Pattern Recheck"
        ? "get_sample_tna_data"
        : "get_pattern_recheck_tna";
    instance
      .post(
        `Tna/${cntrlr}/${encodeURIComponent(Id)}/${encodeURIComponent(TnaType)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result !== null) {
          setData(result);
          setMasterId(result[0].TnaId);
          var taskIds = result.map((obj) => obj.TaskId).join(",");
          loadUserOptions(undefined, taskIds);
        }
      });
  };

  // Define GetTaskAssignStatus function with async keyword
  const GetTaskAssignStatus = async (FromDate, ToDate, PersonId) => {
    try {
      const res = await instance.post(
        `Tna/get_tna_task_assign_status/${encodeURIComponent(
          FromDate
        )}/${encodeURIComponent(ToDate)}/${encodeURIComponent(PersonId)}`
      );
      var result = JSON.parse(res.data.res);

      if (result !== null) {
        return result[0].Status;
      }
      return null;
    } catch (error) {
      // Handle error if the request fails
      console.error(error);
      return null;
    }
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:mm
  };

  var columns = [
    {
      title: "Req No",
      field: "RequisitionNo",
    },
    {
      title: "task name",
      field: "TaskName",
    },
    {
      title: "from date time",
      field: "FromDate",
      render: (props, olddata) => {
        return (
          <input
            type="datetime-local"
            style={inputStyle}
            //defaultValue={getCurrentDateTime()}
            value={props.FromDate}
            onChange={(e) => {
              if (props.ToDate) {
                if (e.target.value > props.ToDate) {
                  e.target.value = "";
                  toast.error(`From date can't be Bigger then To date`);
                }
              }
              props.FromDate = e.target.value;
              props.NoTna = 2;
              props.ResponsiblePerson = "";
              props.ResponsiblePersonId = 0;
              setData([...data]);
            }}
            ref={register}
            readOnly={TnaType != "Pattern"}
          />
        );
      },
    },
    {
      title: "to date time",
      field: "ToDate",
      render: (props, olddata) => {
        return (
          <input
            type="datetime-local"
            style={inputStyle}
            //defaultValue={getCurrentDateTime()}
            value={props.ToDate}
            onChange={(e) => {
              if (e.target.value < props.FromDate) {
                e.target.value = "";
                toast.error(`To date cannot be less then from date`);
              } else {
                props.ToDate = e.target.value;
                props.NoTna = 2;
                props.ResponsiblePerson = "";
                props.ResponsiblePersonId = 0;
                setData([...data]);
              }
            }}
            ref={register}
            readOnly={TnaType != "Pattern"}
          />
        );
      },
    },
    {
      title: "responsible person",
      field: "ResponsiblePersonId",
      width: 250,
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    width: 240,
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={
                  userList
                    ? userList.filter(
                        (user) => user.teamtaskid === props.TaskId
                      )
                    : []
                }
                // onInputChange={(val) => {
                //   if (typeof val === "string") {
                //     loadUserOptions(val, props.TaskId);
                //   }
                // }}
                onChange={(val) => {
                  if (props.FromDate && props.ToDate) {
                    const fetchData = async () => {
                      const taskAssignStatus = await GetTaskAssignStatus(
                        props.FromDate,
                        props.ToDate,
                        val.id
                      );
                      if (parseInt(taskAssignStatus) === 0) {
                        props.ResponsiblePerson = val.username;
                        props.ResponsiblePersonId = val.id;
                        props.NoTna = 2;
                        setData([...data]);
                      } else {
                        toast.dark(
                          `Selected person already task assigned for date between`
                        );

                        props.ResponsiblePerson = "";
                        props.ResponsiblePersonId = 0;
                        setData([...data]);
                      }
                    };

                    // Call the async function
                    fetchData();
                  } else if (!props.FromDate && !props.ToDate) {
                    toast.error(`Please select from date & to date`);
                  } else if (!props.FromDate) {
                    toast.error(`Please select from date`);
                  } else if (!props.ToDate) {
                    toast.error(`Please select to date`);
                  }
                }}
                value={{
                  label: props.ResponsiblePerson,
                  value: props.ResponsiblePersonId,
                }}
                isDisabled={
                  props.CreatedBy && props.CreatedBy != globalValue.userid
                }
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "Skip TNA",
      width: "115px",
      hidden: TnaType === "Pattern" ? false : true,
      cellStyle: {
        textAlign: "center",
      },
      render: (row) => {
        return (
          [1, 19, 20, 21].includes(row.TaskId) && (
            <div className="form-check form-check-inline p-0 m-0">
              <input
                className="form-check-input p-0 m-0"
                style={{ height: "17px", width: "17px" }}
                type="checkbox"
                checked={row.NoTna === 1}
                onClick={() => {
                  row.FromDate = "";
                  row.ToDate = "";
                  row.ResponsiblePerson = "";
                  row.ResponsiblePersonId = "";
                  row.NoTna = row.NoTna != 1 ? 1 : 0;
                  setData([...data]);
                }}
              />
            </div>
          )
        );
      },
    },
    {
      title: "Correction",
      width: "100px",
      hidden: TnaType === "Pattern" ? false : true,
      cellStyle: {
        textAlign: "center",
      },
      render: (row) => {
        return (
          [2].includes(row.TaskId) && (
            <div className="form-check form-check-inline p-0 m-0">
              <input
                className="form-check-input p-0 m-0"
                style={{ height: "17px", width: "17px" }}
                type="checkbox"
                checked={row.PatternCorrection === 1}
                onClick={() => {
                  row.PatternCorrection = row.PatternCorrection != 1 ? 1 : 0;
                  setData([...data]);
                }}
              />
            </div>
          )
        );
      },
    },
  ];

  const postAllData = () => {
    var DetailArray = [];
    data.map((elem) => {
      if (
        (elem.ResponsiblePerson &&
          elem.FromDate &&
          elem.ToDate &&
          elem.NoTna == 2) ||
        elem.NoTna == 1
      ) {
        DetailArray.push({
          id: elem.TnaId ? elem.TnaId : 0,
          requisitionid: Id,
          taskid: elem.TaskId,
          responsiblepersonid:
            elem.ResponsiblePersonId && elem.FromDate && elem.ToDate
              ? elem.ResponsiblePersonId
              : null,
          fromdate: elem.FromDate
            ? format(new Date(elem.FromDate), "yyyy-MM-dd HH:mm:ss.SSS")
            : "",
          todate: elem.ToDate
            ? format(new Date(elem.ToDate), "yyyy-MM-dd HH:mm:ss.SSS")
            : "",
          active: 1,
          ssogno: null,
          comments: "",
          noTna: elem.NoTna,
          patternCorrection: elem.PatternCorrection,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    if (DetailArray.length > 0) {
      const masterData = {};
      masterData.id = 0;
      masterData.taskDetailsData = DetailArray;
      const master = { ...masterData, ...globalValue };

      instance
        .post("Tna/AddUpdateTnaData", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);
            setTimeout(function () {
              backToList();
            }, 1000);
          } else {
            setIsSubmitDisabled(false);
            toast.error(`Data not saved`);
          }
        });
    } else {
      setIsSubmitDisabled(false);
      toast.error(`Please select all required filds`);
    }
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  return (
    <>
      <ToastLoad />
      <div className="form-row pt-2">
        <div
          className="form-group col-md-9"
          style={{ padding: "20px 0px 0px 20px" }}
        >
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title={TnaType.toUpperCase() + " TASK CREATE"}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: true,
                  toolbar: true,
                  search: false,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "left",
                    position: "sticky",
                    paddingTop: "15px",
                    paddingBottom: "15px",
                    textTransform: "Uppercase",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "15px",
                    padding: "5px",
                    textAlign: "left",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "600px",
                  minBodyHeight: "600px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
        </div>

        <div className="form-group col-md-9">
          <div className="pull-right">
            <button
              style={{ borderRadius: "5px" }}
              type="button"
              className="btn btn-info"
              onClick={backToList}
            >
              <i className="fa fa-arrow-left"> </i> Back
            </button>
            <button
              style={{ borderRadius: "5px" }}
              className="btn btn-danger"
              onClick={pageReload}
            >
              {" "}
              <i className="fa fa-repeat"> </i> Reset
            </button>
            <button
              className="btn btn-success"
              style={{
                fontSize: "11px",
                borderRadius: "5px",
                marginTop: "-4px",
                marginBottom: "-5px",
              }}
              onClick={(e) => {
                postAllData();
                setIsSubmitDisabled(true);
              }}
              // disabled={isSubmitDisabled}
            >
              {" "}
              <i className="fa fa-floppy-o "></i>
              SUBMIT
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default TnaCreates;
