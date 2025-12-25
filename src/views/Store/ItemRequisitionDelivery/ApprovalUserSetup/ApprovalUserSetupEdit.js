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

function ApprovalUserSetupEdit() {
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

  const [rows, setrows] = useState([]);
  const [data, setData] = useState([]);
  const [detailsData, setDetailsData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [userTypeOption, setUserTypeOption] = useState([
    // { label: "Admin", value: 1 },
    { label: "Approval", value: 2 },
  ]);
  const [selectedUserType, setSelectedUserTepe] = useState({
    label: "",
    value: "",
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
    GetByID();
    // loadApprovalUser();
    loadAssignedUser();
  }, []);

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

  const GetByID = async () => {
    debugger;
    return instance
      .post(`ItemDeliveryReq/get_approval_user_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);

        setSelectedUserTepe({
          label: result[0].UserType,
          value: result[0].UserTypeId,
        });
        setSelectedApprovalUser({
          label: result[0].ApprovalUnerName,
          value: result[0].UserId,
        });

        setData(result[0].DetailsData);
      });
  };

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
    id: Yup.string(),
    teamname: Yup.string().required("Team name is required"),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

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

  const postAllData = async () => {
    if (selectedUserType.value && selectedApprovalUser.value) {
      var DetailArray = [];
      var masterData = {};

      data.forEach((data) => {
        if (parseInt(data.Id) == 0) {
          DetailArray.push({
            id: 0,
            assigneduserid: data.AssignedUserId,
            active: 1,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });

      if (DetailArray.length > 0) {
        masterData.id = Id;
        masterData.usertypeid = selectedUserType.value;
        masterData.approvaluserid = selectedApprovalUser.value;
        masterData.assignuserdtlid = 0;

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

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const handleRowDelete = (deletedData, resolve) => {
    if (parseInt(deletedData.Id) > 0) {
      instance
        .post(
          `ItemDeliveryReq/approval_assign_user_delete/${encodeURIComponent(
            parseInt(deletedData.Id)
          )}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);

          if (parseInt(result[0].Status) > 0) {
            const deleteData = [...data];
            var index = deletedData.tableData.id;

            deleteData.splice(index, 1);
            setData([...deleteData]);

            toast.success("Deleted");
            resolve();
          } else {
            toast.error("Data not deleted");
          }
        });
    } else {
      const deleteData = [...data];
      var index = deletedData.tableData.id;

      deleteData.splice(index, 1);
      setData([...deleteData]);

      toast.success("Deleted");
      resolve();
    }
  };

  function resetForm(e) {
    // setSelectedPerson({ label: "", value: 0 });
    // setSelectedApprovalPerson({ label: "", value: 0 });
  }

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
                          setData([]);
                        }}
                        value={{
                          value: selectedUserType.value,
                          label: selectedUserType.label,
                        }}
                        isDisabled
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
                    Approval User:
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
                        isDisabled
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
            <div className="row form-group">
              <div className="col-lg-11 ">
                <ul className="list-inline m-0 pull-right">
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
                </ul>
              </div>
            </div>
          </div>
        </div>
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
                {/* <li className="list-inline-item">
                  <button
                    type="reset"
                    onClick={resetForm}
                    className="btn btn-danger"
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </li> */}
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
    </div>
  );
}

export default ApprovalUserSetupEdit;
