import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import ReportBaseURL from "src/axios/ReportUrl";

function WhTransGatePass() {
  const globalValue = useContext(GlobalValue);
  const [btnEnableDisable, setBtnEnableDisable] = useState(false);
  const [transferDate, setTransferDates] = useState("");
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [whCompanyOption, setWhCompanyOption] = useState([]);
  const [selectedWhCompany, setSelectedWhCompany] = useState({
    label: "",
    value: "",
  });
  const [selectedToWh, setSelectedToWH] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [transporterOption, setTransporterOption] = useState([]);
  const [selectedTransporter, setSelectedTransporter] = useState({
    label: "",
    value: "",
  });
  const [driverName, setDriverName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [coverVanOption, setCoverVanOption] = useState([]);
  const [selectedCoverVanNo, setSelectedCoverVanNo] = useState({
    label: "",
    value: "",
  });
  const [driverOption, setDriverOption] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState({
    label: "",
    value: "",
    mobile: "",
    license: "",
  });
  const [securityLock, setSecuritylock] = useState("");
  const [challanIsFinalCheckBox, setChallanIsFinalCheckBox] = useState(0);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
    phoneno: "",
  });
  const [receiptMobile, setReceiptMobile] = useState("");
  const [data, setData] = useState([]);
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadUserOptions();
    loadCompany();
    loadBuyer();
    loadTransporter();
    loadWarehouse();
    GetGetPassPendingList("", "", "", "");
  }, []);

  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);

    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          element.phoneno = element.phoneno;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadWarehouse = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse/${encodeURIComponent("0")}`)
      .then((res) => {
        setWhCompanyOption(res.data.res);
      });
  };

  const loadBuyer = () => {
    return instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => {
        console.log("Buyer", res.data.res);
        setBuyerOption(res.data.res);
      });
  };

  const loadTransporter = () => {
    return instance
      .post(`CustomInformation/GetDropDownTransporter`)
      .then((res) => {
        setTransporterOption(res.data.res);
      });
  };

  const handleChangeTransporter = (transporterId) => {
    var transporterId = transporterId;
    instance
      .post(
        `CustomInformation/GetDropDownCoverVan/${encodeURIComponent(
          transporterId
        )}`
      )
      .then((res) => {
        setCoverVanOption(res.data.res);
      });
  };

  const handleChangeLicense = (licenseNo) => {
    debugger;
    var licenseNo = licenseNo;

    instance
      .post(
        `CustomInformation/GetDriverNameMobileNo/${encodeURIComponent(
          licenseNo
        )}`
      )
      .then((res) => {
        setDriverOption(res.data.res);
      });
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    if (e == "ResetAll") {
      setBtnEnableDisable(false);
      setData([]);
      GetGetPassPendingList("", "", "", "");
      setTransferDates("");
      setSelectedWhCompany({
        label: "",
        value: "",
      });
      setSelectedToWH({
        label: "",
        value: "",
      });
      setSelectedBuyer({
        label: "",
        value: "",
      });
      setSelectedCompany({
        label: "",
        value: "",
      });
      setSelectedUser({
        label: "",
        value: "",
        phoneno: "",
      });
      setReceiptMobile("");
      setSelectedTransporter({
        label: "",
        value: "",
      });
      setSelectedCoverVanNo({
        label: "",
        value: "",
      });
      setDriverName("");
      setMobileNo("");

      setSelectedDriver({
        label: "",
        value: "",
        mobile: "",
        license: "",
      });
      setSecuritylock("");
      setChallanIsFinalCheckBox(0);
    } else {
      debugger;
      if (parseInt(challanIsFinalCheckBox) == 1) {
        setSelectedBuyer({
          label: "",
          value: "",
        });
        GetGetPassPendingList(
          transferDate,
          selectedWhCompany.value,
          selectedToWh.value,
          ""
        );

        setSelectedCompany({
          label: "",
          value: "",
        });
        setSelectedUser({
          label: "",
          value: "",
          phoneno: "",
        });
        setReceiptMobile("");
        setSelectedTransporter({
          label: "",
          value: "",
        });
        setSelectedCoverVanNo({
          label: "",
          value: "",
        });
        setDriverName("");
        setMobileNo("");

        setSelectedDriver({
          label: "",
          value: "",
          mobile: "",
          license: "",
        });
        setSecuritylock("");
        setChallanIsFinalCheckBox(0);
      }
    }
  };

  const handelChangeIsFinalCheckBox = (e) => {
    debugger;
    if (e.target.checked == true) {
      if (
        selectedCompany.value &&
        selectedUser.value &&
        receiptMobile &&
        selectedTransporter.value &&
        selectedCoverVanNo.value &&
        selectedDriver.label &&
        selectedDriver.mobile &&
        securityLock &&
        selectedDriver.license
      ) {
        setChallanIsFinalCheckBox(1);
        setBtnEnableDisable(false);
      } else {
        toast.error(`Please select all basic information`);
        setChallanIsFinalCheckBox(0);
      }
    } else {
      setChallanIsFinalCheckBox(0);
    }
  };

  // const handelChangeIsFinalCheckBox = (e) => {
  //   debugger;
  //   if (e.target.checked == true) {
  //     if (selectedCompany.value == "") {
  //       toast.error(`Please select company name`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (selectedUser.value == "") {
  //       toast.error(`Please select receipt person`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (receiptMobile == "") {
  //       toast.error(`Please select receipt person mobile`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (selectedTransporter.value == "") {
  //       toast.error(`Please select transporter`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (selectedCoverVanNo.value == "") {
  //       toast.error(`Please select cover van`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (selectedDriver.label == "") {
  //       toast.error(`Please select driver name`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (selectedDriver.mobile == "") {
  //       toast.error(`Please select driver contact nuber`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (securityLock == "") {
  //       toast.error(`Please select security lock`);
  //       setChallanIsFinalCheckBox(0);
  //     } else if (selectedDriver.license == "") {
  //       toast.error(`Please select license no`);
  //       setChallanIsFinalCheckBox(0);
  //     } else {
  //       setChallanIsFinalCheckBox(1);
  //     }
  //   } else {
  //     setChallanIsFinalCheckBox(0);
  //   }
  // };

  const handleViews = () => {
    debugger;
    const TransferDate = transferDate;
    const FromWhId = selectedWhCompany.value;
    const ToWhId = selectedToWh.value;
    const buyerId = selectedBuyer.value;
    const transporterId = selectedTransporter.value
      ? selectedTransporter.value
      : 0;
    const transporterName = selectedTransporter.label
      ? selectedTransporter.label
      : "";
    const coverVanId = selectedCoverVanNo.value ? selectedCoverVanNo.value : 0;
    const coverVanNo = selectedCoverVanNo.label ? selectedCoverVanNo.label : "";
    const driverId = selectedDriver.value ? selectedDriver.value : 0;
    const driverName = selectedDriver.label ? selectedDriver.label : "";
    const driverMobile = selectedDriver.mobile ? selectedDriver.mobile : "";
    const securitylock = securityLock ? securityLock : "";
    const isfinal = challanIsFinalCheckBox;
    const UserId = globalValue.userid;
    const ADLoginId = globalValue.adloginid;
    const CompanyId = selectedCompany.value ? selectedCompany.value : 0;
    const receiptby = selectedUser.value ? selectedUser.value : 0;
    const receiptbymobile = receiptMobile ? receiptMobile : "";
    const licenseno = selectedDriver.license ? selectedDriver.license : "";

    if (TransferDate && FromWhId && ToWhId && buyerId) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Finishing/WhTrasferGatePass/WhTrasferGatePass.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&TransferDate=" +
        TransferDate +
        "&FromWhId=" +
        FromWhId +
        "&ToWhId=" +
        ToWhId +
        "&buyerId=" +
        buyerId +
        "&transporterId=" +
        transporterId +
        "&transporterName=" +
        transporterName +
        "&coverVanId=" +
        coverVanId +
        "&coverVanNo=" +
        coverVanNo +
        "&driverId=" +
        driverId +
        "&driverName=" +
        driverName +
        "&driverMobile=" +
        driverMobile +
        "&securitylock=" +
        securitylock +
        "&isfinal=" +
        isfinal +
        "&UserId=" +
        UserId +
        "&ADLoginId=" +
        ADLoginId +
        "&CompanyId=" +
        CompanyId +
        "&receiptby=" +
        receiptby +
        "&receiptbymobile=" +
        receiptbymobile +
        "&licenseno=" +
        licenseno;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();

      setTimeout(function () {
        resetForm("");
      }, 2000);
    } else {
      setBtnEnableDisable(false);
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  const handleGatePassViews = (row) => {
    debugger;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/WhTrasferGatePass/WhTrasferGatePassView.aspx?";
    src = src + "tkcnfrce=" + Token + "&TransId=" + row.Id;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
    resetForm("");
  };

  const GetGetPassPendingList = async (
    transferDates,
    FromWhId,
    ToWhId,
    buyerId
  ) => {
    debugger;

    const vTransferDate = transferDates ? transferDates : "0";
    const vFromWhId = FromWhId ? FromWhId : "0";
    const vToWhId = ToWhId ? ToWhId : "0";
    const vbuyerId = buyerId ? buyerId : "0";

    instance
      .post(
        `WarehouseStockReceived/get_gate_pass_pending_list/${encodeURIComponent(
          vTransferDate
        )}/${encodeURIComponent(vFromWhId)}/${encodeURIComponent(
          vToWhId
        )}/${encodeURIComponent(vbuyerId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setData(result);
        }
      });
  };

  var columns = [
    {
      title: "report",
      render: (row) => (
        <div>
          <button
            style={{
              borderRadius: "4px",
              width: "100px",
              color: "#000000",
              margin: "-15px",
              fontWeight: "bold",
              marginLeft: "3px",
            }}
            className="btn btn-primary"
            onClick={() => handleGatePassViews(row)}
          >
            gate pass
          </button>
        </div>
      ),
    },
    {
      title: "Trans Date",
      field: "TransferDate",
    },
    {
      title: "Gate Pass No",
      field: "GatePassNo",
    },
    {
      title: "Challan No",
      field: "ChallanNo",
    },
    {
      title: "From WH",
      field: "FromWhName",
    },
    {
      title: "To Wh",
      field: "ToWhName",
    },
    {
      title: "Buyer",
      field: "BuyerName",
    },
    {
      title: "Tot ctn",
      field: "TotalCarton",
      // headerStyle: {
      //   minWidth: 10,
      //   maxWidth: 10,
      //   textAlign: "center",
      //   backgroundColor: "#039be5",
      // },
      // cellStyle: {
      //   minWidth: 10,
      //   maxWidth: 10,
      // },
    },
    {
      title: "Tot Pcs",
      field: "TotalPcs",
    },
    {
      title: "Tot Cbm",
      field: "TotalCbm",
      grow: 1,
    },
    {
      title: "Create By",
      field: "CreateBy",
    },
    {
      title: "Create Date",
      field: "CreateDate",
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Transfer Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={transferDate}
                      // value={fromdate}
                      onChange={(e) => {
                        setTransferDates(e.target.value);
                        setChallanIsFinalCheckBox(0);
                        setBtnEnableDisable(false);
                        setData([]);
                        GetGetPassPendingList(e.target.value, "", "", "");
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Warehouse:</label>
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
                          options={whCompanyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setData([]);
                            setSelectedWhCompany({
                              label: e.label,
                              value: e.value,
                            });
                            setChallanIsFinalCheckBox(0);
                            setBtnEnableDisable(false);
                            setData([]);
                            GetGetPassPendingList(
                              transferDate,
                              e.value,
                              "",
                              ""
                            );
                            // getLineCapacity(e.value);
                          }}
                          value={{
                            value: selectedWhCompany.value,
                            label: selectedWhCompany.label,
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Transfer WH:
                    </label>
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
                          options={whCompanyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setChallanIsFinalCheckBox(0);
                            setBtnEnableDisable(false);
                            setData([]);
                            setSelectedToWH({
                              label: e.label,
                              value: e.value,
                            });
                            setData([]);
                            GetGetPassPendingList(
                              transferDate,
                              selectedWhCompany.value,
                              e.value,
                              ""
                            );
                          }}
                          value={{
                            value: selectedToWh.value,
                            label: selectedToWh.label,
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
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
                            setChallanIsFinalCheckBox(0);
                            setBtnEnableDisable(false);
                            setData([]);
                            GetGetPassPendingList(
                              transferDate,
                              selectedWhCompany.value,
                              selectedToWh.value,
                              e.value
                            );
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
            </div>
            <div
              className="form-row"
              style={{
                backgroundColor: "#EBF4FA",
                paddingTop: "14px",
                borderRadius: "4px",
              }}
            >
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Company:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="transporter"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={companyOption ? companyOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedCompany({
                                label: val.label,
                                value: val.value,
                              }),
                              setChallanIsFinalCheckBox(0)
                              // InsertGatePassNo()
                            )
                          }
                          value={{
                            label: selectedCompany.label,
                            value: selectedCompany.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Receipt By:</label>
                  </div>
                  <div className="col-lg-7">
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
                          options={userList ? userList : []}
                          onInputChange={(val) => {
                            if (typeof val === "string") {
                              loadUserOptions(val);
                            }
                          }}
                          onChange={(val) => {
                            debugger;
                            setSelectedUser({
                              label: val.label,
                              value: val.value,
                            });
                            setReceiptMobile(val.phoneno ? val.phoneno : "");
                            setChallanIsFinalCheckBox(0);
                          }}
                          value={{
                            label: selectedUser.label,
                            value: selectedUser.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Receipt By Mobile:</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      value={receiptMobile}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        debugger;
                        setReceiptMobile(e.target.value);
                        setChallanIsFinalCheckBox(0);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Transporter:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="transporter"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={transporterOption ? transporterOption : []}
                          onChange={(val) => {
                            debugger;
                            onChange(
                              (val.value, val.label),
                              handleChangeTransporter(val.value),
                              setSelectedTransporter({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedDriver({
                                label: "",
                                value: "",
                                mobile: "",
                                license: "",
                              }),
                              setDriverOption([]),
                              setCoverVanOption([]),
                              setSelectedCoverVanNo({
                                value: "",
                                label: "",
                              }),
                              setDriverName(""),
                              setMobileNo(""),
                              setChallanIsFinalCheckBox(0)
                            );
                          }}
                          value={{
                            label: selectedTransporter.label,
                            value: selectedTransporter.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Cover Van No:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="covervanno"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={coverVanOption ? coverVanOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              handleChangeLicense(val.value),
                              setSelectedDriver({
                                label: "",
                                value: "",
                                mobile: "",
                                license: "",
                              }),
                              setSelectedCoverVanNo({
                                label: val.label,
                                value: val.value,
                              }),
                              setChallanIsFinalCheckBox(0)
                            )
                          }
                          value={{
                            label: selectedCoverVanNo.label,
                            value: selectedCoverVanNo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Driver Name:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="covervanno"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={driverOption ? driverOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              //setPoOption([]),
                              //setSelectedPo({ label: "", value: "" }),

                              setSelectedDriver({
                                label: val.label,
                                value: val.value,
                                mobile: val.text,
                                license: val.text1,
                              }),
                              setChallanIsFinalCheckBox(0)
                            )
                          }
                          value={{
                            label: selectedDriver.label,
                            value: selectedDriver.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Mobile No :
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="mobileno"
                        id="mobileno"
                        value={selectedDriver.mobile}
                      />
                    </div>
                  </div>
                </div>
              </div>{" "}
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      License No:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="license"
                        id="license"
                        value={selectedDriver.license}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Security Lock:</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="securitylock"
                      id="securitylock"
                      value={securityLock}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        debugger;
                        setSecuritylock(e.target.value);
                        setChallanIsFinalCheckBox(0);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3 mt-3">
                <div className="row form-group">
                  <label
                    className="col-md-4  control-label"
                    style={{ color: "black", fontWeight: "bold" }}
                  >
                    Is Gate Pass?
                  </label>
                  <div className="col-lg-2">
                    <input
                      style={{ height: "20px", width: "20px" }}
                      type="checkbox"
                      id="isFinal"
                      checked={challanIsFinalCheckBox === 1 ? "checked" : ""}
                      onChange={handelChangeIsFinalCheckBox}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="form-group col-md-12 justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "2.5em" }}
                    >
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-primary"
                        onClick={() => {
                          if (parseInt(challanIsFinalCheckBox) == 1) {
                            setBtnEnableDisable(true);
                          }
                          handleViews();
                        }}
                        disabled={btnEnableDisable}
                      >
                        <i
                          className="fa fa-pencil-square-o"
                          style={{ color: "cyan" }}
                        >
                          {" "}
                        </i>{" "}
                        generate gate pass
                      </button>
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-danger"
                        onClick={(e) => {
                          resetForm("ResetAll");
                        }}
                      >
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <br></br>
            {data.length > 0 && (
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="CARTON GATE PASS PENDING LIST"
                    columns={columns}
                    data={data}
                    style={{
                      boxShadow: "none",
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                    options={{
                      filtering: false,
                      selection: false,
                      search: true,
                      toolbar: true,
                      paging: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 20,
                        fontSize: "12px",
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        fontSize: "12px",
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
                      },
                      width: "900px",
                      minBodyHeight: "450px",
                      maxBodyHeight: "450px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default WhTransGatePass;
