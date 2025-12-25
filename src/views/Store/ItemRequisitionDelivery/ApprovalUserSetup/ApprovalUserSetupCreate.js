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

function ApprovalUserSetupCreate() {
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
  const [data, setData] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [userTypeOption, setUserTypeOption] = useState([
    { label: "Admin", value: 1 },
    { label: "Approval", value: 2 },
  ]);
  const [selectedUserType, setSelectedUserTepe] = useState({
    label: "Approval",
    value: 2,
  });
  const [approvalUserOption, setApprovalUserOption] = useState([]);
  const [selectedApprovalUser, setSelectedApprovalUser] = useState({
    label: "",
    value: 0,
  });

  const [assignUserOption, setAssignUserOption] = useState([]);
  const [selectedAssignUser, setSelectedAssignUser] = useState({
    label: "",
    value: 0,
  });

  useEffect(() => {
    loadApprovalUser();
    loadAssignedUser();
  }, []);

  const loadApprovalUser = (searchTxt) => {
    var search = searchTxt ? searchTxt : "0";

    instance
      .post(`ItemDeliveryReq/get_approval_users/${encodeURIComponent(search)}`)
      .then((res) => {
        setApprovalUserOption(res.data.res);
      });
  };

  const loadAssignedUser = (searchTxt) => {
    var search = searchTxt ? searchTxt : "0";
    instance
      .post(`ItemDeliveryReq/get_all_users/${encodeURIComponent(search)}`)
      .then((res) => {
        setAssignUserOption(res.data.res);
      });
  };

  const schema = Yup.object().shape({
    teamname: Yup.string().required("Team name is required"),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    // setSelectedPerson({ label: "", value: 0 });
    // setSelectedApprovalPerson({ label: "", value: 0 });
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      width: 4,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Assigned Person",
      field: "AssignedUserName",
    },
  ];

  const handleRowAdd = () => {
    if (
      selectedUserType.label &&
      selectedApprovalUser.label &&
      selectedAssignUser.label
    ) {
      var tableRowData = {};
      var newData = [];
      var vExistRecCheck = 0;

      data.map((e) => {
        if (parseInt(e.AssignedUserId) == parseInt(selectedAssignUser.value)) {
          vExistRecCheck = 1;
        }
      });

      if (parseInt(vExistRecCheck) == 0) {
        tableRowData.Id = 0;

        tableRowData.AssignedUserId = selectedAssignUser.value;
        tableRowData.AssignedUserName = selectedAssignUser.label;

        newData.push(tableRowData);
        setData((data) => [...data, ...newData]);

        setSelectedAssignUser({ label: "", value: 0 });
      } else {
        toast.error(`Assign person already added`);
      }
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const deleteData = [...data];
    var index = deletedData.tableData.id;

    deleteData.splice(index, 1);
    setData([...deleteData]);

    toast.success("Deleted");
    resolve();
  };

  const postAllData = async () => {
    if (selectedUserType.value && selectedApprovalUser.value) {
      var DetailArray = [];
      var masterData = {};

      data.forEach((data) => {
        DetailArray.push({
          id: 0,
          assigneduserid: data.AssignedUserId,
          active: 1,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });

      if (DetailArray.length > 0) {
        masterData.id = 0;
        masterData.usertypeid = selectedUserType.value;
        masterData.approvaluserid = selectedApprovalUser.value;

        masterData.detailData = DetailArray;

        const master = { ...masterData, ...globalValue };

        await instance
          .post("ItemDeliveryReq/AddUpdateApprovalUser", JSON.stringify(master))
          .then((res) => {
            if (parseInt(res.data.res) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                // resetForm();
                backToList();
              }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
              setIsSubmitDisable(false);
            }
          });
      } else {
        toast.error(`Details data not found!!!`);
        setIsSubmitDisable(false);
      }
    } else {
      toast.error(`Please select all required filed.`);
      setIsSubmitDisable(false);
    }
  };

  const postAdminUserData = async () => {
    if (selectedUserType.value && selectedApprovalUser.value) {
      var masterData = {};

      masterData.id = 0;
      masterData.usertypeid = selectedUserType.value;
      masterData.approvaluserid = selectedApprovalUser.value;
      masterData.detailData = [];

      const master = { ...masterData, ...globalValue };

      await instance
        .post("ItemDeliveryReq/AddUpdateApprovalUser", JSON.stringify(master))
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            toast.success(`Successfully Saved`);
            setTimeout(function () {
              backToList();
            }, 1200);
          } else {
            toast.error(`Data not saved!!!`);
            setIsSubmitDisable(false);
          }
        });
    } else {
      toast.error(`Please select all required filed.`);
      setIsSubmitDisable(false);
    }
  };

  return (
    <div>
      <ToastLoad />

      <div className="row ">
        <div className="col-md-6">
          <div className="form-horizontal">
            <div className="form-group">
              <div className="row">
                <div className="col-md-3 text-right">
                  <label className="control-label required">User Type:</label>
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
                        options={userTypeOption}
                        onChange={(e) => {
                          setSelectedUserTepe({
                            value: e.value,
                            label: e.label,
                          });
                          setSelectedApprovalUser({
                            label: "",
                            value: 0,
                          });
                          setSelectedAssignUser({
                            label: "",
                            value: 0,
                          });
                          setData([]);
                        }}
                        value={{
                          value: selectedUserType.value,
                          label: selectedUserType.label,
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
                  <label className="control-label required">
                    {selectedUserType.label == "Admin"
                      ? "User Name:"
                      : "Approval User:"}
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
                        options={approvalUserOption}
                        onChange={(e) => {
                          setSelectedApprovalUser({
                            value: e.value,
                            label: e.label,
                          });
                          setSelectedAssignUser({
                            label: "",
                            value: 0,
                          });
                          setData([]);
                        }}
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            loadApprovalUser(val);
                          }
                        }}
                        value={{
                          value: selectedApprovalUser.value,
                          label: selectedApprovalUser.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            {selectedUserType.label == "Approval" && (
              <div className="form-group">
                <div className="row">
                  <div className="col-md-3 text-right">
                    <label className="control-label required">
                      Assigned Person:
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
                          options={assignUserOption}
                          onChange={(e) => {
                            setSelectedAssignUser({
                              value: e.value,
                              label: e.label,
                            });
                          }}
                          onInputChange={(val) => {
                            if (typeof val === "string") {
                              loadAssignedUser(val);
                            }
                          }}
                          value={{
                            value: selectedAssignUser.value,
                            label: selectedAssignUser.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            )}
            <div className="row form-group">
              <div className="col-lg-11 ">
                <ul className="list-inline m-0 pull-right">
                  {selectedUserType.label == "Admin" ? (
                    <li className="list-inline-item">
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-primary"
                        onClick={() => {
                          setIsSubmitDisable(true);
                          postAdminUserData();
                        }}
                        disabled={isSubmitDisable}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i> Submit
                      </button>
                    </li>
                  ) : (
                    <li className="list-inline-item">
                      <button
                        className="btn btn-primary"
                        data-toggle="tooltip"
                        data-placement="top"
                        style={{ borderRadius: "5px" }}
                        onClick={handleRowAdd}
                      >
                        <i className="fa fa-plus-circle"></i>add to list
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {selectedUserType.label == "Approval" && (
          <div className="col-md-6">
            <div className="row form-group">
              <div className="col-md-12">
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns}
                      title="Challan Details"
                      icons={tableIcons}
                      data={data}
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
                        actionsColumnIndex: -0,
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
            <div className="row form-group">
              <div className="col-lg-12">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      style={{ borderRadius: "4px" }}
                      className="btn btn-primary"
                      onClick={() => {
                        setIsSubmitDisable(true);
                        postAllData();
                      }}
                      disabled={isSubmitDisable}
                      // disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </li>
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
        )}
      </div>
    </div>
  );
}

export default ApprovalUserSetupCreate;
