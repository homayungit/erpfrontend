import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import Grid from "@material-ui/core/Grid";

function WorkingHouseList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [lineName, setLineName] = useState("");
  const [remarks, setRemarks] = useState("");
  const [defaultHour, setDefaultHour] = useState("");
  const [data, setData] = useState([]);
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  useEffect(() => {
    loadCompany();
    loadYear();
    getItemList();
    GetUserDeletepermission();
  }, [page]);

  const loadYear = () => {
    debugger;
    var currentYear = new Date().getFullYear();
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      var details = res.data.res;

      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      setSelectedYear({ label: currentYear, value: yearVal });
    });

    // setData([]);
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const processWorkingHour = async () => {
    let company = selectedCompany.value;
    let year = selectedYear.label;
    let workinghour = defaultHour;
    let userid = 1;
    if (company && year && workinghour && userid) {
      return instance
        .post(
          `SamplePlanning/process_working_hour/${encodeURIComponent(
            company
          )}/${encodeURIComponent(year)}/${encodeURIComponent(
            workinghour
          )}/${encodeURIComponent(userid)}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);
          if (result[0].AlreadyExists == 1) {
            toast.error("Working hour already processed for this company");
          } else {
            toast.success("Working hour Successfully Processed");
            setSelectedCompany({
              label: result[0].company,
              value: result[0].companyid,
            });
          }
          //  setData(result);
          //  setSelectedCompany({label:result[0].company, value:result[0].companyid})
          // seteditdata(result[0]);
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  function resetForm(e) {
    setSelectedCompany({ label: "", value: 0 });
    setLineName("");
    setRemarks("");
    // setrows([]);
    // e.preventDefault();
    reset();
  }

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const getItemList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;

    await instance
      .post(
        "SamplePlanning/sampleWorkinghourList/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const columns = [
    {
      name: "ID",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "Company Name",
      selector: "company",
      sortable: true,
    },
    {
      name: "Year",
      selector: "year",
      sortable: true,
    },
    {
      name: "Working Hour",
      selector: "totalworkinghour",
      sortable: true,
    },
    {
      name: "Created Date",
      selector: "createdDate",
      sortable: true,
    },

    {
      name: "Action",
      width: "20",
      right: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            {/* <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
            </li> */}
            <li className="list-inline-item">
              {isdeletePermit === true && (
                <button
                  className="btn btn-danger btn-sm rounded-0"
                  onClick={() => handleDelete(row.id)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                >
                  <i className="fa fa-trash"></i>
                </button>
              )}
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const AddNew = () => {
    history.push("/sample/planning/working-hour-create");
  };

  const handleDelete = (row) => {
    debugger;
    var data = {};
    data.id = row;
    // row.id = row;
    var finaldata = { ...data, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post("Wash/DeleteStyleDeclare", JSON.stringify(finaldata))
                  .then((res) => getItemList())
                  .catch((error) => console.log(error))
                  .finally(toast.success("Successfully Deleted"));
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  const handleEdit = (row) => {
    debugger;
    const id = row.companyid;
    history.push({
      pathname: "/sample/planning/line-edit/" + id,
    });
  };

  return (
    <>
      <ToastLoad />
      <div className="col-md-2 p-0" style={{ marginTop: "-15px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-edit" /> Edit Hour
        </button>
      </div>
      <div className="card mb-2">
        <div
          className="card-body p-0 m-0 pt-2"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Company:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          console.log(e.label);
                          onChange(e.label);

                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Year:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Default Hour:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    rows="4"
                    type="number"
                    style={inputStyle}
                    name="defaultHour"
                    value={defaultHour}
                    onChange={(e) => {
                      setDefaultHour(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="pull-right">
                <button
                  type="button"
                  onClick={(e) => {
                    // setIsSubmitDisabled(true);
                    processWorkingHour();
                  }}
                  // disabled={isSubmitDisabled}
                  className="btn btn-primary rounded"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-floppy-o"> </i> Process
                </button>

                {/* <button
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
                </button> */}

                <button className="btn btn-danger rounded" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DataTable
        title="Process Bulletin List"
        columns={columns}
        data={data.items}
        highlightOnHover
        pagination
        paginationServer
        paginationTotalRows={data.totalCount}
        paginationPerPage={countPerPage}
        paginationComponentOptions={{
          noRowsPerPage: true,
        }}
        onChangePage={(page) => setPage(page)}
        customStyles={customStyles}
        noHeader={true}
      />
    </>
  );
}

export default WorkingHouseList;
