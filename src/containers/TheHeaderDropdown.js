import React, { useState, useEffect, useContext } from "react";
import {
  CBadge,
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CImg,
} from "@coreui/react";
import { Button, Modal, Header, Form, Card, Row, Col } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import DataTable from "react-data-table-component";

import CIcon from "@coreui/icons-react";
import { useHistory, useParams } from "react-router-dom";
import jwt_decode from "jwt-decode";
import instance from "src/axios/axiosHeader";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { ErrorMessage } from "@hookform/error-message";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";

import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import { Url_15_15 } from "src/config";
// -----------for report-----------------
import $ from "jquery";
import ReportBaseURL from "src/axios/ReportUrl";
import { useFlexLayout } from "react-table";
// -----------for report-----------------
import(
  "../views/CuttingRoomManagement/SewingStockTransfer/SewingStockTransferList.css"
);
const TheHeaderDropdown = () => {
  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
        // width: "500px",
      },
    },
  };
  //====================================

  // States for notification
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const [fromdates, setFromDates] = useState(null);
  const [notifyOption, setNotifyOption] = useState(null);
  const [selectedNotification, setSelectedNotification] = useState({
    label: "",
    value: "",
  });
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [lineOption, setLineOption] = useState();
  const [selectedLineId, setSelectedLineId] = useState({
    label: "",
    value: "",
  });

  const [data, setData] = useState([]);

  // states for change password profile

  const [profileShow, setProfileShow] = useState(false);
  const [notiShow, setNotiShow] = useState(false);

  const [submitPass, setSubmitPass] = useState(true);
  const [inputNewPass, setInputNewPass] = useState(true);
  const [inputConfirmPass, setInputConfirmPass] = useState(true);

  const [changePasswordShow, setChangePasswordShow] = useState(false);
  const [err, setErr] = useState();
  const [errNew, setErrNew] = useState();
  const [errConfirm, setErrConfirm] = useState();

  const [cssClass, setCssClass] = useState();
  const [cssClassNew, setCssClassNew] = useState();
  const [cssClassConfirm, setCssClassConfirm] = useState();

  const [userProfile, setUserProfile] = useState();
  const [password, setPassword] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [email, setEmail] = useState({
    oldEmail: "",
    newEmail: "",
    confirmEmail: "",
  });

  const handleProfileClose = () => setProfileShow(false);
  const handleNotiClose = () => {
    setSelectedBuyer({ value: "", label: "  " });
    setBuyerOption([]);
    setSelectedFloorId({ value: "", label: "  " });
    setSelectedFloorId([]);
    setSelectedCompany({ value: "", label: "  " });
    setCompany([]);
    setSelectedLineId({ value: "", label: "  " });
    setLineOption([]);
    setSelectedNotification({ value: "", label: "  " });
    setNotifyOption([]);
    setFromDates(null);
    getDate();
    setData([]);
    setNotiShow(false);
  };

  const handleChangePasswordClose = () => {
    setChangePasswordShow(false);
    setErr("");
    setErrNew("");
    setErrConfirm("");
    setInputNewPass(true);
  };

  const handleProfileShow = () => setProfileShow(true);
  const handleNotiShow = () => {
    loadNotificationList(fromdates ? fromdates : "0", 0, 0, 0, 0, 0);
    loadBuyerOptions();
    loadCompanyOptions();
    loadNotificationType();
    loadFloorOption();
    loadLineId();
    setNotiShow(true);
  };

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const handleChangePasswordShow = () => setChangePasswordShow(true);

  const [changeEmailShow, setChangeEmailShow] = useState(false);
  const handleChangeEmailShow = () => setChangeEmailShow(true);
  const handleChangeEmailClose = () => {
    setChangeEmailShow(false);
    setErr("");
    setErrNew("");
    setErrConfirm("");
    setInputNewPass(true);
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const labelStyle = {
    fontSize: "15px",
    fontWeight: "400",
    display: "flex",
    justifyContent: "flex-start",
  };

  const token = localStorage.getItem("token");
  //console.log(token);
  var decoded = jwt_decode(token);
  const id = decoded.userid;
  //console.log(decoded);
  var username = decoded.fullname;
  var photo = "";
  if (decoded.photo) {
    var baseURL = `${Url_15_15}:40/`;
    photo = baseURL + decoded.photo;
  } else {
    photo = `${Url_15_15}:3000/avatars/No-Image.png`;
  }

  const history = useHistory();
  function logout() {
    window.localStorage.clear(); //clear all localstorage
    window.localStorage.removeItem("token");
    history.push("/login");
  }

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const GetUserProfile = async () => {
    // debugger;
    const headers = {
      "Content-Type": "application/json",
    };

    var result = await instance.post(
      `UserInfos/UserProfile/${encodeURIComponent(id)}`,
      {
        headers,
      }
    );
    //  console.log(JSON.parse(result.data.res))
    setUserProfile(JSON.parse(result.data.res));
  };

  useEffect(() => {
    loadBuyerOptions();
    GetUserProfile();
    setPassword((f) => password);
    setEmail((e) => email);
    getDate();
    // loadNotificationList(0, 0, 0, 0, 0);
  }, [password, email]);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDates(today);
    //loadBuyerOptions(today);
    // loadBuyerOptions();
    // setCurrentDate(today);
  };

  const loadNotificationType = () => {
    return instance
      .post("Common/get_notification_type")
      .then((res) => setNotifyOption(res.data.res));
  };

  const loadCompanyOptions = () => {
    return instance
      .post("Common/get_notification_company")
      .then((res) => setCompany(res.data.res));
  };
  const loadFloorOption = () => {
    return instance
      .post("Common/get_notification_floor")
      .then((res) => setFloorItemOption(res.data.res));
  };
  const loadLineId = () => {
    return instance
      .post("Common/get_notification_line")
      .then((res) => setLineOption(res.data.res));
  };

  // handle old password
  const handleOldPass = (e) => {
    if ((userProfile[0]?.Password).toString() === e.target.value) {
      setInputNewPass(false);
      setErr("Password matched");
      setCssClass("text-success");
    } else {
      setInputNewPass(true);
      setErr("Password doesn't match");
      setCssClass("text-danger");
    }
  };

  // handle new password
  const handleNewPass = (e) => {
    if (e.target.value.length < 6) {
      setInputConfirmPass(true);
      setSubmitPass(true);
      setErrNew("Password must be atleast 6 characters!");
      document.getElementById("confirmPass").value = "";
      setCssClassNew("text-danger");
    } else {
      setInputConfirmPass(false);
      setPassword({
        ...password,
        [e.target.name]: e.target.value,
      });
      if (password.oldPassword === "") {
        if (e.target.value === password.oldPassword) {
          setErrNew("Meet requirements!");
          setCssClassNew("text-success");
        } else {
          setSubmitPass(true);
          setErrConfirm("Doesn't matched with new password!");
          setCssClassConfirm("text-danger");
          setErrNew("Meet requirements!");
          setCssClassNew("text-success");
        }
      } else {
        setErrNew("Meet requirements!");
        setCssClassNew("text-success");
      }
    }
  };

  // handle confirm password
  const handleConfirmPass = (e) => {
    if (e.target.value == password.newPassword) {
      setSubmitPass(false);
      setPassword({
        ...password,
        [e.target.name]: e.target.value,
      });
      setErrConfirm("Matched with new password");
      setCssClassConfirm("text-success");
    } else {
      setSubmitPass(true);
      setErrConfirm("Doesn't matched with new password!");
      setCssClassConfirm("text-danger");
    }
  };
  // change password
  const ChangePassword = async () => {
    if (password.newPassword !== password.confirmPassword) {
      toast.error("Confirm Password doesn't not matched");
    } else {
      instance
        .post(
          `UserInfos/ChangePassword/${encodeURIComponent(
            password.confirmPassword
          )}/${encodeURIComponent(id)}`
        )
        .then((res) => {
          console.log(res);
          const status = res.status;
          if (status == 200) {
            logout();
          }
        });
    }
  };

  // handle new Email
  const handleNewEmail = (e) => {
    var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    var targetValue = e.target.value;
    if (!targetValue.match(mailformat)) {
      setInputConfirmPass(true);
      setSubmitPass(true);
      setErrNew("Invalid Email!");
      document.getElementById("confirmEml").value = "";
      setCssClassNew("text-danger");
    } else {
      setInputConfirmPass(false);
      setEmail({
        ...email,
        [e.target.name]: e.target.value,
      });
      if (password.oldPassword === "") {
        if (e.target.value === password.oldPassword) {
          setErrNew("Valid Email!");
          setCssClassNew("text-success");
        } else {
          setSubmitPass(true);
          setErrConfirm("Doesn't matched with new email!");
          setCssClassConfirm("text-danger");
          setErrNew("Valid Email!");
          setCssClassNew("text-success");
        }
      } else {
        setErrNew("Valid Email!");
        setCssClassNew("text-success");
      }
    }
  };

  // handle confirm Email
  const handleConfirmEmail = (e) => {
    if (e.target.value == email.newEmail) {
      setSubmitPass(false);
      setEmail({
        ...email,
        [e.target.name]: e.target.value,
      });
      setErrConfirm("Matched with new Email");
      setCssClassConfirm("text-success");
    } else {
      setSubmitPass(true);
      setErrConfirm("Doesn't matched with new Email!");
      setCssClassConfirm("text-danger");
    }
  };

  // change Email
  const ChangeEmail = async () => {
    if (email.newEmail !== email.confirmEmail) {
      toast.error("Confirm Email doesn't not matched");
    } else {
      instance
        .post(
          `UserInfos/ChangeEmail/${encodeURIComponent(
            email.confirmEmail
          )}/${encodeURIComponent(id)}`
        )
        .then((res) => {
          console.log(res);
          const status = res.status;
          if (status == 200) {
            toast.success("You have successfully changed your Email!!");
            handleChangeEmailClose();
            setEmail(email.confirmEmail);
            //logout();
          }
        });
    }
  };

  const resetForm = (e) => {
    // setFromDates("");

    setSelectedBuyer({ value: "", label: "  " });
    setBuyerOption([]);
    setSelectedFloorId({ value: "", label: "  " });
    setSelectedFloorId([]);
    setSelectedCompany({ value: "", label: "  " });
    setCompany([]);
    setSelectedLineId({ value: "", label: "  " });
    setLineOption([]);
    setSelectedNotification({ value: "", label: "  " });
    setNotifyOption([]);
    setFromDates(null);

    setData([]);

    getDate();
    loadNotificationList(0, 0, 0, 0, 0, 0);

    loadBuyerOptions();
    loadCompanyOptions();
    loadNotificationType();
    loadFloorOption();
    loadLineId();
  };

  const loadNotificationList = (dt, byr, noti, cmpny, flr, line) => {
    debugger;

    // var date = fromdates ? fromdates : dt;
    // var company = selectedCompany.value ? selectedCompany.value : cmpny;
    // var notificationId = selectedNotification.value
    //   ? selectedNotification.value
    //   : noti;
    // var floorId = selectedFloorId.value ? selectedFloorId.value : flr;
    // var lineId = selectedLineId.value ? selectedLineId.value : line;

    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    return instance
      .post(
        `PlanningDashboard/get_notification_list/${encodeURIComponent(
          dt
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          noti
        )}/${encodeURIComponent(cmpny)}/${encodeURIComponent(
          flr
        )}/${encodeURIComponent(line)}`
      )

      .then((res) => {
        if (res.data.res) {
          var result = JSON.parse(res.data.res);
          setData(result);
          // setTotalDisplay(true);
        } else {
          toast.error("No Data Found ...!!!");
          setData([]);
        }
      });
  };

  const conditionalRowStyles = [
    {
      when: (row) => row.notificationType != null,
      style: {
        backgroundColor: "green",
        color: "white",
        "&:hover": {
          cursor: "pointer",
        },
      },
    },
    {
      when: (row) => row.notificationType === "Job Change",
      style: {
        color: "#19B38A",
      },
    },
    {
      when: (row) => row.notificationType === "Job Split",
      style: {
        color: "#8A19B3",
      },
    },
    {
      when: (row) => row.notificationType === "Downloaded Job Change",
      style: {
        color: "blue",
      },
    },
    {
      when: (row) => row.notificationType === "New Job Add",
      style: {
        color: "goldenRod",
      },
    },
    {
      when: (row) => row.notificationType === "Return Job",
      style: {
        color: "red",
      },
    },
  ];
  
  var columns = [
    {
      name: "Sl",
      selector: (row, index) => (row.index = index + 1),
      grow: 0.5,
      // sortable: true,
      // wrap: true,
    },
    {
      name: "Date",

      selector: "Date",
      grow: 1,
      sortable: true,
      wrap: true,
    },
    {
      name: "Buyer",
      selector: "buyer",
      grow: 1,
      sortable: true,
      wrap: true,
    },
    {
      name: "NOTIFICATION TYPE",
      selector: "notificationType",
      grow: 1,
      sortable: true,
      wrap: true,
    },
    {
      name: "PREVIOUS CONDITION",
      selector: "previousCondition",
      grow: 3,
      sortable: true,
      wrap: true,
    },
    {
      name: "RIGHT CONDITION",
      selector: "rightCondition",
      grow: 3,
      sortable: true,
      wrap: true,
    },
    {
      name: "NOTIFICATION",
      selector: "notification",
      grow: 3,
      sortable: true,
      wrap: true,
    },
    // {
    //   title: "PREVIOUS CONDITION",
    //   field: "previousCondition",
    // },
    // {
    //   title: "RIGHT CONDITION",
    //   field: "rightCondition",
    // },
    // {
    //   title: "NOTIFICATION",
    //   field: "notification",
    // },

    // {
    //   title: "ACTION",
    //   // field: "Transfer",

    //   render: (props, olddata, row) => {
    //     debugger;
    //     return (
    //       <button
    //         className="btn btn-primary rounded-0"
    //         // style={{ fontSize: '0.75rem' }}
    //         // style={{ width: "150px", textAlign: "left" }}
    //         onClick={() => (openModal(props), setShowModalProp(true))}
    //         type="button"
    //         data-toggle="tooltip"
    //         data-placement="top"
    //         title="Transfer"
    //         // disabled={isTransferDisabled}
    //       >
    //         Transfer
    //         {/* <i className="fa fa-trash"></i> */}
    //       </button>
    //     );
    //   },
    // },
  ];

  const rowMouseEnter = (row, event) => {
    style: {
      row.backgroundColor = "red";
    }
  };

  return (
    <>
      <CDropdown inNav className="c-header-nav-items mx-2" direction="down">
        <CDropdownToggle className="c-header-nav-link" caret={false}>
          <div className="c-avatar">
            <CImg
              src={photo}
              className="c-avatar-img"
              alt="admin@bootstrapmaster.com"
              style={{ borderRadius: "50%", height: "40px", width: "40px" }}
            />
          </div>
        </CDropdownToggle>
        <CDropdownMenu className="pt-0" placement="bottom-end">
          <CDropdownItem header tag="div" color="light" className="text-center">
            <strong
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "#1476df",
                fontFamily: "unset",
              }}
            >
              {username}
            </strong>
          </CDropdownItem>
          {/* <CDropdownItem>
          <CIcon name="cil-bell" className="mfe-2" />
          Updates
          <CBadge color="info" className="mfs-auto">
            42
          </CBadge>
        </CDropdownItem>
        <CDropdownItem>
          <CIcon name="cil-envelope-open" className="mfe-2" />
          Messages
          <CBadge color="success" className="mfs-auto">
            42
          </CBadge>
        </CDropdownItem>
        <CDropdownItem>
          <CIcon name="cil-task" className="mfe-2" />
          Tasks
          <CBadge color="danger" className="mfs-auto">
            42
          </CBadge>
        </CDropdownItem>
        <CDropdownItem>
          <CIcon name="cil-comment-square" className="mfe-2" />
          Comments
          <CBadge color="warning" className="mfs-auto">
            42
          </CBadge>
        </CDropdownItem> */}
          {/* <CDropdownItem header tag="div" color="light" className="text-center">
          <strong>Settings</strong>
        </CDropdownItem> */}
          {/* <CDropdownItem>
          <CIcon name="cil-user" className="mfe-3" />
          Profile
        </CDropdownItem>
        <CDropdownItem>
          <CIcon name="cil-settings" className="mfe-3" />
          
          Change Password
        </CDropdownItem> */}
          <CDropdownItem onClick={handleNotiShow}>
            <CIcon name="cil-bell" className="mfe-3 " />
            Notification
          </CDropdownItem>
          <CDropdownItem onClick={handleProfileShow}>
            <CIcon name="cil-user" className="mfe-3 " />
            Profile
          </CDropdownItem>

          <CDropdownItem onClick={handleChangePasswordShow}>
            <CIcon name="cil-settings" className="mfe-3" />
            Change Password
          </CDropdownItem>

          <CDropdownItem onClick={handleChangeEmailShow}>
            <CIcon name="cil-settings" className="mfe-3" />
            Change Email
          </CDropdownItem>

          {/* <CDropdownItem>
          <CIcon name="cil-credit-card" className="mfe-2" />
          Payments
          <CBadge color="secondary" className="mfs-auto">
            42
          </CBadge>
        </CDropdownItem>
        <CDropdownItem>
          <CIcon name="cil-file" className="mfe-2" />
          Projects
          <CBadge color="primary" className="mfs-auto">
            42
          </CBadge>
        </CDropdownItem>
        <CDropdownItem divider /> */}
          <CDropdownItem onClick={logout}>
            <CImg
              src={photo}
              className="c-avatar-img"
              alt="admin@bootstrapmaster.com"
              style={{ borderRadius: "50%", height: "10px", width: "10px" }}
            />{" "}
            &nbsp; &nbsp; Logout
          </CDropdownItem>
        </CDropdownMenu>
      </CDropdown>

      {/* Notification Modal */}
      <Modal
        // style={{width: "90vh"}}
        show={notiShow}
        onHide={handleNotiClose}
        size="lg"
        dialogClassName="my-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: "3rem" }}>Notification</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <>
            <ToastLoad />
            <div className="card">
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row">
                  {/* Date */}
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Date: </label>
                      </div>
                      <div className="col-lg-8">
                        <input
                          type="date"
                          style={inputStyle}
                          name="fromdate"
                          id="fromdate"
                          value={fromdates}
                          // value={fromdate}
                          onChange={(e) => {
                            setFromDates(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Buyer */}
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Buyer:</label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={buyerOption}
                              onChange={(e) => {
                                onChange(e.label);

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
                          name="buyer"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Notification Type */}
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-6 text-right">
                        <label className="control-label">
                          Notification Type:{" "}
                        </label>
                      </div>
                      <div className="col-lg-6">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={notifyOption}
                              onChange={(e) => {
                                onChange(e.label);
                                // handleChangeBuyer(e.value);
                                // getGridList(0, 0, 0, 0, e.value);
                                // setSizeOption(null);

                                setSelectedNotification({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedNotification.value,
                                label: selectedNotification.label,
                              }}
                            />
                          )}
                          name="notificationtype"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Company */}
                  <div className="form-group col-md-2">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-6  control-label">
                          Company :
                        </label>
                        <div className="col-md-6">
                          <Controller
                            control={control}
                            name="company"
                            render={({ onChange, value, label, name, ref }) => (
                              <Select
                                options={company}
                                onChange={(e) => {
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
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floor */}
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Floor:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={floorItemOption}
                              onChange={(e) => {
                                onChange(e.label);
                                // handleChangeBuyer(e.value);
                                // getGridList(0, 0, 0, 0, e.value);
                                // setSizeOption(null);

                                setSelectedFloorId({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedFloorId.value,
                                label: selectedFloorId.label,
                              }}
                            />
                          )}
                          name="floor"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Line */}
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label">Line :</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={lineOption}
                              onChange={(e) => {
                                onChange(e.label);
                                // handleChangeBuyer(e.value);
                                // getGridList(0, 0, 0, 0, e.value);
                                // setSizeOption(null);

                                setSelectedLineId({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedLineId.value,
                                label: selectedLineId.label,
                              }}
                            />
                          )}
                          name="line"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Find */}
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          loadNotificationList(
                            fromdates ? fromdates : "0",
                            selectedBuyer.value ? selectedBuyer.value : 0,
                            selectedNotification.value
                              ? selectedNotification.value
                              : 0,
                            selectedCompany.value ? selectedCompany.value : 0,
                            selectedFloorId.value ? selectedFloorId.value : 0,
                            selectedLineId.value ? selectedLineId.value : 0
                          )
                        }
                      >
                        <i className="fa fa-search"> </i> Find
                      </button>
                      <button className="btn btn-danger" onClick={resetForm}>
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Grid overflowY="auto" container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    style={{ overflow: "auto" }}
                    title="Notification List"
                    fixedHeader
                    fixedHeaderScrollHeight="500px"
                    columns={columns}
                    data={data}
                    highlightOnHover
                    onRowClicked={rowMouseEnter}
                    // pagination
                    // paginationServer
                    // paginationTotalRows={data.totalCount}
                    // paginationPerPage={countPerPage}
                    touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    conditionalRowStyles={conditionalRowStyles}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                  <br />
                </Grid>
              </Grid>
              {/* <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title=""
                    // onSelectionChange={handleSelectChange}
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
                      showTitle: false,
                      toolbar: false,
                      search: false,
                      paging: true,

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
                        textAlign: "center",
                      },
                      cellStyle: {
                        backgroundColor: "white",
                        color: "black",
                        height: "15px",
                        padding: "1px",
                        textAlign: "center",
                      },
                      rowStyle: {
                        fontSize: "13px",
                        border: "none",
                        height: "10px",
                        padding: "1px",
                      },
                      width: "600px",
                      maxBodyHeight: "600px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                    editable={{
                      onRowClick: (rowData) =>
                        new Promise((resolve, reject) => {
                          setTimeout(() => {
                            // handleRowTransfer(rowData, resolve);
                            resolve();
                          }, 700);
                        }),
                    }}
                  />
                </Grid>
              </Grid> */}
            </div>
          </>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={handleNotiClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Profile Modal */}
      <Modal
        // style={{width: "90vh"}}
        show={profileShow}
        onHide={handleProfileClose}
        size="lg"
        // dialogClassName="modal-90w"
      >
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: "3rem" }}>User Profile</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row>
            <Col xs="6">
              <Table striped bordered hover>
                <tbody>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Full Name:
                    </td>
                    <td
                      style={{
                        width: "60%",
                        fontSize: "1.3rem",
                        fontWeight: "400",
                      }}
                    >
                      {userProfile ? userProfile[0].FullName : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      User Name:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile ? userProfile[0].UserName : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Employee ID:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile ? userProfile[0].EmployeeID : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      User Role:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile ? userProfile[0].TypeName : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Designation:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile ? userProfile[0].Designation : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Section:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile
                        ? userProfile[0].CompanyInfo[0].SectionName
                        : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Sub Section:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile
                        ? userProfile[0].CompanyInfo[0].SubSectionName
                        : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Department:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile
                        ? userProfile[0].CompanyInfo[0].DepartmentName
                        : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Email:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile ? userProfile[0]?.Email : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      Phone:
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile ? userProfile[0].PhoneNo : ""}
                    </td>
                  </tr>
                </tbody>
              </Table>
            </Col>
            <Col xs="6">
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                      Company Short Name
                    </td>
                    <td
                      style={{
                        width: "55%",
                        fontSize: "1.5rem",
                        fontWeight: "500",
                      }}
                    >
                      Compay Full Name
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile
                        ? userProfile[0].CompanyInfo[0].ShortName
                        : ""}
                    </td>
                    <td style={{ fontSize: "1.3rem", fontWeight: "400" }}>
                      {userProfile
                        ? userProfile[0].CompanyInfo[0].CompanyName
                        : ""}
                    </td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
          {/* <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Full Name: </Form.Label>
                    <Form.Control type="password" placeholder="Password" />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>User Name: </Form.Label>
                    <Form.Control type="password" placeholder="Password" />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>User Id: </Form.Label>
                    <Form.Control type="password" placeholder="Password" />
                  </Form.Group> */}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={handleProfileClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Change Password  */}
      <Modal show={changePasswordShow} onHide={handleChangePasswordClose}>
        <Modal.Header closeButton>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Enter Old Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Enter New Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Confirm New Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group> */}

          <div>
            <div className="ui form" style={{ marginBottom: "15px" }}>
              <div className="field">
                <label style={labelStyle}>Enter Old Password</label>
                <input
                  // required
                  placeholder="Enter Old Password"
                  style={inputStyle}
                  // ref={register("oldPassword", {
                  //   required: "error message",
                  // })}
                  name="oldPassword"
                  type="password"
                  // onChange={handleChange}
                  onChange={handleOldPass}
                />
                {err && <p className={cssClass}>{err}</p>}
              </div>
            </div>

            <div className="ui form" style={{ marginBottom: "15px" }}>
              <div className="field">
                <label style={labelStyle}>
                  Enter New Password (min 6 char)
                </label>
                <input
                  id="newPass"
                  style={inputStyle}
                  placeholder="Enter New Password"
                  // {...register("newPassword", {
                  //   required: "error message",
                  // })}
                  name="newPassword"
                  type="password"
                  // onChange={handleChange}
                  onChange={handleNewPass}
                  disabled={inputNewPass}
                />
                {errNew && <p className={cssClassNew}>{errNew}</p>}
              </div>
            </div>

            <div className="ui form" style={{ marginBottom: "15px" }}>
              <div className="field">
                <label style={labelStyle}>Confirm New Password</label>
                <input
                  // required
                  id="confirmPass"
                  placeholder="Confirm New Password"
                  style={inputStyle}
                  // ref={register("confirmPassword", {
                  //   required: "error message",
                  // })}
                  name="confirmPassword"
                  type="password"
                  onChange={handleConfirmPass}
                  disabled={inputConfirmPass}
                />
                {errConfirm && <p className={cssClassConfirm}>{errConfirm}</p>}
              </div>
            </div>

            <input
              className="btn btn-success"
              style={{ marginTop: "20px", fontWeight: "600", fontSize: "15px" }}
              type="submit"
              disabled={submitPass}
              onClick={ChangePassword}
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={handleChangePasswordClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Change Email  */}
      <Modal show={changeEmailShow} onHide={handleChangeEmailClose}>
        <Modal.Header closeButton>
          <Modal.Title>Change Email</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Enter Old Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Enter New Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Confirm New Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group> */}

          <div>
            <div className="ui form" style={{ marginBottom: "15px" }}>
              <div className="field">
                <label style={labelStyle}>Enter Your Password</label>
                <input
                  // required
                  placeholder="Password"
                  style={inputStyle}
                  // ref={register("oldPassword", {
                  //   required: "error message",
                  // })}
                  name="oldPassword"
                  type="password"
                  // onChange={handleChange}
                  onChange={handleOldPass}
                />
                {err && <p className={cssClass}>{err}</p>}
              </div>
            </div>

            <div className="ui form" style={{ marginBottom: "15px" }}>
              <div className="field">
                <label style={labelStyle}>Enter New Email</label>
                <input
                  id="newEml"
                  style={inputStyle}
                  placeholder="Email"
                  // {...register("newPassword", {
                  //   required: "error message",
                  // })}
                  name="newEmail"
                  type="email"
                  // onChange={handleChange}
                  onChange={handleNewEmail}
                  disabled={inputNewPass}
                />
                {errNew && <p className={cssClassNew}>{errNew}</p>}
              </div>
            </div>

            <div className="ui form" style={{ marginBottom: "15px" }}>
              <div className="field">
                <label style={labelStyle}>Confirm New Email</label>
                <input
                  // required
                  id="confirmEml"
                  placeholder="Confirm New Email"
                  style={inputStyle}
                  // ref={register("confirmPassword", {
                  //   required: "error message",
                  // })}
                  name="confirmEmail"
                  type="email"
                  onChange={handleConfirmEmail}
                  disabled={inputConfirmPass}
                />
                {errConfirm && <p className={cssClassConfirm}>{errConfirm}</p>}
              </div>
            </div>

            <input
              className="btn btn-success"
              style={{ marginTop: "20px", fontWeight: "600", fontSize: "15px" }}
              type="submit"
              disabled={submitPass}
              onClick={ChangeEmail}
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={handleChangeEmailClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default TheHeaderDropdown;
