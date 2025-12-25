import "./DetailsTable.css";
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { forwardRef } from "react";
import Avatar from "react-avatar";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import Alert from "@material-ui/lab/Alert";
import AddBox from "@material-ui/icons/AddBox";
import ArrowDownward from "@material-ui/icons/ArrowDownward";
import Check from "@material-ui/icons/Check";
import ChevronLeft from "@material-ui/icons/ChevronLeft";
import ChevronRight from "@material-ui/icons/ChevronRight";
import Clear from "@material-ui/icons/Clear";
import DeleteOutline from "@material-ui/icons/DeleteOutline";
import Edit from "@material-ui/icons/Edit";
import FilterList from "@material-ui/icons/FilterList";
import FirstPage from "@material-ui/icons/FirstPage";
import LastPage from "@material-ui/icons/LastPage";
import Remove from "@material-ui/icons/Remove";
import SaveAlt from "@material-ui/icons/SaveAlt";
import Search from "@material-ui/icons/Search";
import ViewColumn from "@material-ui/icons/ViewColumn";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
const tableIcons = {
  Add: forwardRef((props, ref) => <AddBox {...props} ref={ref} />),
  Check: forwardRef((props, ref) => <Check {...props} ref={ref} />),
  Clear: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
  Delete: forwardRef((props, ref) => <DeleteOutline {...props} ref={ref} />),
  DetailPanel: forwardRef((props, ref) => (
    <ChevronRight {...props} ref={ref} />
  )),
  Edit: forwardRef((props, ref) => <Edit {...props} ref={ref} />),
  Export: forwardRef((props, ref) => <SaveAlt {...props} ref={ref} />),
  Filter: forwardRef((props, ref) => <FilterList {...props} ref={ref} />),
  FirstPage: forwardRef((props, ref) => <FirstPage {...props} ref={ref} />),
  LastPage: forwardRef((props, ref) => <LastPage {...props} ref={ref} />),
  NextPage: forwardRef((props, ref) => <ChevronRight {...props} ref={ref} />),
  PreviousPage: forwardRef((props, ref) => (
    <ChevronLeft {...props} ref={ref} />
  )),
  ResetSearch: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
  Search: forwardRef((props, ref) => <Search {...props} ref={ref} />),
  SortArrow: forwardRef((props, ref) => <ArrowDownward {...props} ref={ref} />),
  ThirdStateCheck: forwardRef((props, ref) => <Remove {...props} ref={ref} />),
  ViewColumn: forwardRef((props, ref) => <ViewColumn {...props} ref={ref} />),
};

const api = axios.create({
  baseURL: `https://reqres.in/api`,
});

function validateEmail(email) {
  const re =
    /^((?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]))$/;
  return re.test(String(email).toLowerCase());
}

function DetailsTable() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const [editdata, seteditdata] = useState([]);
  var MasterID;
  const schema = Yup.object().shape({
    id: Yup.string(),
    buyerId: Yup.string().required("Buyer Name is required"),
    seasonId: Yup.string().required("Season  is required"),
    styleNo: Yup.string().required("Style  is required"),
    smv: Yup.string().required("SMV  is required"),
  });

  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    console.log(editdata);
  };
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  function resetForm(e) {
    e.preventDefault();
    reset();
  }

  const onSubmit = async (data) => {
    var fdata = { ...data, ...globalValue };
    console.log(fdata);

    await instance
      .post("ProcessBulletIn/CreateUpdateMaster", JSON.stringify(fdata))
      .then(
        (res) => (
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("Saved"),
          (MasterID = res.data.res),
          console.log(MasterID)
        )
      )
      .catch((error) => console.log(error));
  };
  const Countries = {
    0: "--Select--",
    1: "Germany",
    2: "USA",
    3: "BD",
    4: "Nepal",
  };
  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Avatar",
      render: (rowData) => (
        <Avatar
          maxInitials={1}
          size={40}
          round={true}
          name={rowData === undefined ? " " : rowData.first_name}
        />
      ),
    },
    { title: "First name", field: "first_name" },
    { title: "Last name", field: "last_name" },
    { title: "email", field: "email" },
    {
      title: "country",
      field: "country",
      lookup: Countries,
      // editComponent: (props) => {
      //   console.log(props);
      //   return (
      //     // <input
      //     //   type="checkbox"
      //     //   checked={props.value}
      //     //   onChange={(e) => props.onChange(e.target.checked)}
      //     // />
      //     <Select  placeholder={<div>Type to search</div>}   name="country"   options={Countries}  />
      //   );
      // },
      // render: (rowdata) => (
      //   <Select  placeholder={<div>Type to search</div>}   name="country"  options={Countries}  />
      // )
    },
  ];
  const [data, setData] = useState([]); //table data

  //for error handling
  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  useEffect(() => {
    api
      .get("/users")
      .then((res) => {
        // ,country: {label:"",value:""} }
        var data = res.data.data;
        var Array = [];
        for (let index = 0; index < data.length; index++) {
          data[index].country = index + 1;
          Array.push(data[index]);
        }
        console.log(Array);
        setData([]);
      })
      .catch((error) => {
        console.log("Error");
      });
  }, []);

  const handleRowUpdate = (newData, oldData, resolve) => {
    debugger;
    let errorList = [];
    if (newData.first_name === "") {
      errorList.push("Please enter first name");
    }
    if (newData.last_name === "") {
      errorList.push("Please enter last name");
    }
    if (newData.email === "" || validateEmail(newData.email) === false) {
      errorList.push("Please enter a valid email");
    }

    if (errorList.length < 1) {
      api
        .patch("/users/" + newData.id, newData)
        .then((res) => {
          const dataUpdate = [...data];
          const index = oldData.tableData.id;
          dataUpdate[index] = newData;
          setData([...dataUpdate]);
          resolve();
          setIserror(false);
          setErrorMessages([]);
        })
        .catch((error) => {
          setErrorMessages(["Update failed! Server error"]);
          setIserror(true);
          resolve();
        });
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };

  const handleRowAdd = (newData, resolve) => {
    //validation
    let errorList = [];
    if (newData.first_name === undefined) {
      errorList.push("Please enter first name");
    }
    if (newData.last_name === undefined) {
      errorList.push("Please enter last name");
    }
    if (newData.email === undefined || validateEmail(newData.email) === false) {
      errorList.push("Please enter a valid email");
    }

    if (errorList.length < 1) {
      //no error
      api
        .post("/users", newData)
        .then((res) => {
          let dataToAdd = [...data];
          debugger;
          dataToAdd.push(newData);
          setData(dataToAdd);
          resolve();
          setErrorMessages([]);
          setIserror(false);
        })
        .catch((error) => {
          setErrorMessages(["Cannot add data. Server error!"]);
          setIserror(true);
          resolve();
        });
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };

  const handleRowDelete = (oldData, resolve) => {
    api
      .delete("/users/" + oldData.id)
      .then((res) => {
        const dataDelete = [...data];
        const index = oldData.tableData.id;
        dataDelete.splice(index, 1);
        setData([...dataDelete]);
        resolve();
      })
      .catch((error) => {
        setErrorMessages(["Delete failed! Server error"]);
        setIserror(true);
        resolve();
      });
  };

  return (
    <div className="App">
      <Grid container spacing={1}>
        <Grid item xs={5}>
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <div className="row ">
              <div className="col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3  control-label">Buyer :</label>
                    <div className="col-md-8 ">
                      {/* <input type="hidden" style={inputStyle} name="masterId" value= /> */}
                      <input
                        type="text"
                        style={inputStyle}
                        name="buyerId"
                        placeholder="Enter Buyer Name"
                        onChange={onInputChange}
                        ref={register}
                      />
                      {errors.Buyer && (
                        <span style={{ color: "hotpink" }}>
                          {errors.Buyer.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="row form-group">
                    <label className="col-md-3  control-label">Season:</label>
                    <div className="col-md-8 ">
                      <input
                        type="text"
                        style={inputStyle}
                        name="seasonId"
                        placeholder="Enter Season"
                        onChange={onInputChange}
                        ref={register}
                      />
                      {errors.Season && (
                        <span style={{ color: "hotpink" }}>
                          {errors.Season.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="row form-group">
                    <label className="col-md-3  control-label">Style:</label>
                    <div className="col-md-8 ">
                      <input
                        type="text"
                        style={inputStyle}
                        name="styleNo"
                        placeholder="Enter Style"
                        onChange={onInputChange}
                        ref={register}
                      />
                    </div>
                  </div>
                  <div className="row form-group">
                    <label className="col-md-3  control-label">SMV:</label>
                    <div className="col-md-8 ">
                      <input
                        type="text"
                        style={inputStyle}
                        name="smv"
                        placeholder="Enter SMV"
                        onChange={onInputChange}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row form-group">
              <div className="col-lg-5 ">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Save"
                    >
                      <i className="fa fa-floppy-o"></i> Save
                    </button>
                  </li>
                  <li className="list-inline-item">
                    <button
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
                </ul>
              </div>
            </div>
          </form>
        </Grid>
        <Grid item xs={7}>
          <div>
            {iserror && (
              <Alert severity="error">
                {errorMessages.map((msg, i) => {
                  return <div key={i}>{msg}</div>;
                })}
              </Alert>
            )}
          </div>
          <MaterialTable
            title="Details List"
            columns={columns}
            data={data}
            icons={tableIcons}
            options={{
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
              },
              maxBodyHeight: "700px",
              actionsColumnIndex: -1,
            }}
            editable={{
              onRowUpdate: (newData, oldData) =>
                new Promise((resolve) => {
                  // debugger;
                  handleRowUpdate(newData, oldData, resolve);
                }),
              onRowAdd: (newData) =>
                new Promise((resolve) => {
                  handleRowAdd(newData, resolve);
                }),
              onRowDelete: (oldData) =>
                new Promise((resolve) => {
                  handleRowDelete(oldData, resolve);
                }),
            }}
          />
        </Grid>
        <Grid item xs={3}></Grid>
      </Grid>
    </div>
  );
}

export default DetailsTable;
