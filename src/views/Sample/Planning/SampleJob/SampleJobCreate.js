import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { useTheme } from "@material-ui/core/styles";

require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleJobCreate() {
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, reset } = useForm({
    mode: "onTouched",
    //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const backToList = () => {
    history.goBack();
    reset();
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const globalValue = useContext(GlobalValue);

  // -------------Sample Employee
  const [sampleManData, setSampleManData] = useState([]);
  const [technologistData, setTechnologistData] = useState([]);
  const [lineChiefData, setLineChiefData] = useState([]);
  const [supervisorData, setSupervisorData] = useState([]);
  const [qualityData, setQualityData] = useState([]);
  const [technicianData, setTechnicianData] = useState([]);

  const [remarks, setRemarks] = useState("");

  const [employeeList, setEmployeeList] = useState([]);
  const [selectedEmployeeList, setSelectedEmployeeList] = useState([]);

  const [employeeOption, setEmployeeOption] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState({
    label: "",
    value: "",
  });

  const [selectedTechnologist, setSelectedTechnologist] = useState({
    label: "",
    value: "",
  });
  const [selectedLineChief, setSelectedLineChief] = useState({
    label: "",
    value: "",
  });
  const [selectedSupervisor, setSelectedSupervisor] = useState({
    label: "",
    value: "",
  });
  const [selectedQuality, setSelectedQuality] = useState({
    label: "",
    value: "",
  });
  const [selectedTechnician, setSelectedTechnician] = useState({
    label: "",
    value: "",
  });

  const [requisitionOption, setRequisitionOption] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: "",
  });

  const [rulesOption, setRulesOption] = useState([]);
  const [selectedRules, setSelectedRules] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [sampleQty, setSampleQty] = useState([]);
  const [sampleManpower, setSampleManpower] = useState(null);
  const [numberOfHours, setNumberOfHours] = useState(null);
  const [totalHours, setTotalHours] = useState(0);
  const [efficiency, setEfficiency] = useState();

  const [editData, setEditData] = useState([]);
  const [sampleManRemarks, setSampleManRemarks] = useState("");
  const [technologistRemarks, setTechnologistRemarks] = useState("");
  const [lineChiefRemarks, setLineChiefRemarks] = useState("");
  const [supervisorRemarks, setSupervisorRemarks] = useState("");
  const [qualityRemarks, setQualityRemarks] = useState("");
  const [technicianRemarks, setTechnicianRemarks] = useState("");

  const [proposedDate, setProposedDate] = useState(null);

  const resetJobs = (e) => {
    setEditData([]);
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedRequisition({ label: "", value: 0 });
    loadRequisition("0", "0", "0", "0");
    setSampleManpower("");
    setNumberOfHours("");
    setSampleQty([]);
    setTotalHours("");
    setProposedDate(null);
    setEfficiency("");
  };

  useEffect(() => {
    loadBuyer();
    getSampleEmployee("Sample", "0", "0");
    loadRequisition("0", "0", "0", "0");
  }, []);

  const addSampleMan = (status) => {
    debugger;
    if (selectedRequisition.value) {
      if (status === "sampleman") {
        if (selectedEmployee.value && efficiency) {
          const found = sampleManData.some(
            (el) => el.employeeid === selectedEmployee.value
          );
          if (!found) {
            setSampleManData([
              ...sampleManData,
              {
                id: 0,
                employeeid: selectedEmployee.value,
                employeeInfo: selectedEmployee.label,
                remarks: sampleManRemarks,
                employeetype: "sampleman",
              },
            ]);
            setSelectedEmployee({ label: "", value: 0 });
            setSampleManRemarks("");

            setSampleManpower(() => sampleManData.length + 1);
            // var totalSmv = (parseInt(sampleQty[0].qty?sampleQty[0].qty:0) * parseFloat(sampleQty[0].smv));
            // var workingHour =
            //   ((sampleManData.length + 1) * 60 * sampleQty[0].effeciency) /
            //   100;
            var wh = Math.ceil(
              (parseInt(sampleQty[0]?.qty ? sampleQty[0]?.qty : 0) *
                parseFloat(sampleQty[0]?.smv)) /
                ((efficiency / 100) * 60 * (sampleManData.length + 1))
            );
            var totalHour = parseFloat(
              (parseInt(sampleQty[0]?.qty ? sampleQty[0]?.qty : 0) *
                parseFloat(sampleQty[0]?.smv)) /
                ((efficiency / 100) * 60)
            );
            // var NoOfHours = Math.ceil(totalHour / (sampleManData.length + 1));
            // var actualHour = (parseFloat(totalSmv) / parseFloat(workingHour));
            setNumberOfHours(() => wh);
            setTotalHours(() => Math.ceil(totalHour));
          } else {
            toast.error("Same employee already added");
          }
        } else {
          toast.error("Please Select Sample Man and set  efficiency first");
        }
      } else if (status === "technologist") {
        if (selectedTechnologist.value) {
          const found = technologistData.some(
            (el) => el.employeeid === selectedTechnologist.value
          );
          if (!found) {
            setTechnologistData([
              ...technologistData,
              {
                id: 0,
                employeeid: selectedTechnologist.value,
                employeeInfo: selectedTechnologist.label,
                remarks: technologistRemarks,
                employeetype: "technologist",
              },
            ]);
            setSelectedTechnologist({ label: "", value: 0 });
            setTechnologistRemarks("");
          } else {
            toast.error("Same Technologist already added");
          }
        } else {
          toast.error("Please Select Technologist First");
        }
      } else if (status === "linechief") {
        if (selectedLineChief.value) {
          const found = lineChiefData.some(
            (el) => el.employeeid === selectedLineChief.value
          );
          if (!found) {
            setLineChiefData([
              ...lineChiefData,
              {
                id: 0,
                employeeid: selectedLineChief.value,
                employeeInfo: selectedLineChief.label,
                remarks: lineChiefRemarks,
                employeetype: "linechief",
              },
            ]);
            setSelectedLineChief({ label: "", value: 0 });
            setLineChiefRemarks("");
          } else {
            toast.error("Same Line Chief already added");
          }
        } else {
          toast.error("Please Select Line Chief First");
        }
      } else if (status === "supervisor") {
        if (selectedSupervisor.value) {
          const found = supervisorData.some(
            (el) => el.employeeid === selectedSupervisor.value
          );
          if (!found) {
            setSupervisorData([
              ...supervisorData,
              {
                id: 0,
                employeeid: selectedSupervisor.value,
                employeeInfo: selectedSupervisor.label,
                remarks: supervisorRemarks,
                employeetype: "supervisor",
              },
            ]);
            setSelectedSupervisor({ label: "", value: 0 });
            setSupervisorRemarks("");
          } else {
            toast.error("Same Supervisor already added");
          }
        } else {
          toast.error("Please Select Supervisor First");
        }
      } else if (status === "quality") {
        if (selectedQuality.value) {
          const found = qualityData.some(
            (el) => el.employeeid === selectedQuality.value
          );
          if (!found) {
            setQualityData([
              ...qualityData,
              {
                id: 0,
                employeeid: selectedQuality.value,
                employeeInfo: selectedQuality.label,
                remarks: qualityRemarks,
                employeetype: "quality",
              },
            ]);
            setSelectedQuality({ label: "", value: 0 });
            setQualityRemarks("");
          } else {
            toast.error("Same Quality Man already added");
          }
        } else {
          toast.error("Please Select Quality Man First");
        }
      } else if (status === "mechanic") {
        if (selectedTechnician.value) {
          const found = technicianData.some(
            (el) => el.employeeid === selectedTechnician.value
          );
          if (!found) {
            setTechnicianData([
              ...technicianData,
              {
                id: 0,
                employeeid: selectedTechnician.value,
                employeeInfo: selectedTechnician.label,
                remarks: technicianRemarks,
                employeetype: "mechanic",
              },
            ]);
            setSelectedTechnician({ label: "", value: 0 });
            setTechnicianRemarks("");
          } else {
            toast.error("Same Technician already added");
          }
        } else {
          toast.error("Please Select Technician First");
        }
      }
    } else {
      toast.error("Please select a requisition first");
    }
  };

  const handleRowDelete = (deletedData, resolve, status) => {
    if (status === "sampleman") {
      const dataDelete = [...sampleManData];
      const index = deletedData.tableData.id;

      dataDelete.splice(index, 1);
      setSampleManData([...dataDelete]);

      setSampleManpower(() => dataDelete.length);

      var wh = Math.ceil(
        (parseInt(sampleQty[0]?.qty ? sampleQty[0]?.qty : 0) *
          parseFloat(sampleQty[0]?.smv)) /
          ((efficiency / 100) * 60 * dataDelete.length)
      );
      var totalHour = parseFloat(
        (parseInt(sampleQty[0]?.qty ? sampleQty[0]?.qty : 0) *
          parseFloat(sampleQty[0]?.smv)) /
          ((efficiency / 100) * 60)
      );

      // var totalHour = parseFloat((parseInt(sampleQty[0].qty ? sampleQty[0].qty : 0) * parseFloat(sampleQty[0].smv) * parseFloat(sampleQty[0].effeciency)) / 60);
      // var NoOfHours = Math.ceil(totalHour / (dataDelete.length));
      // var actualHour = (parseFloat(totalSmv) / parseFloat(workingHour));
      setNumberOfHours(() => wh);
      setTotalHours(() => Math.ceil(totalHour));

      resolve();
    } else if (status === "technologist") {
      const technologistDelete = [...technologistData];
      const index = deletedData.tableData.id;
      technologistDelete.splice(index, 1);
      setTechnologistData([...technologistDelete]);
      resolve();
    } else if (status === "linechief") {
      const lineChiefDelete = [...lineChiefData];
      const index = deletedData.tableData.id;
      lineChiefDelete.splice(index, 1);
      setLineChiefData([...lineChiefDelete]);
      resolve();
    } else if (status === "supervisor") {
      const supervisorDataDelete = [...supervisorData];
      const index = deletedData.tableData.id;
      supervisorDataDelete.splice(index, 1);
      setSupervisorData([...supervisorDataDelete]);
      resolve();
    } else if (status === "quality") {
      const qualityDataDelete = [...qualityData];
      const index = deletedData.tableData.id;
      qualityDataDelete.splice(index, 1);
      setQualityData([...qualityDataDelete]);
      resolve();
    } else if (status === "mechanic") {
      const technicianDataDelete = [...technicianData];
      const index = deletedData.tableData.id;
      technicianDataDelete.splice(index, 1);
      setTechnicianData([...technicianDataDelete]);
      resolve();
    }

    // else if (status == "print") {
    //   const printDelete = [...printDetailsData];
    //   const index = deletedData.tableData.id;
    //   printDelete.splice(index, 1);
    //   setPrintDetailsData([...printDelete]);
    //   resolve();
    // } else if (status == "wash") {
    //   const washDelete = [...washDetailsData];
    //   const index = deletedData.tableData.id;
    //   washDelete.splice(index, 1);
    //   setWashDetailsData([...washDelete]);
    //   resolve();
    // } else if (status == "embroidery") {
    //   const embroideryDelete = [...embroideryDetailsData];
    //   const index = deletedData.tableData.id;
    //   embroideryDelete.splice(index, 1);
    //   setEmbroideryDetailsData([...embroideryDelete]);
    //   resolve();
    // }
  };

  const getSampleEmployee = (Section, designation, search) => {
    // if(employeeList.length==0 && editData.length==0){
    instance
      .post(
        `SamplePlanning/get_sample_employee/${encodeURIComponent(
          Section
        )}/${encodeURIComponent(designation)}/${encodeURIComponent(search)}`
      )
      .then((res) => {
        var result = res.data.res;
        setEmployeeOption(result);
        // setGmtSizeModalSetup(true);
      })
      .catch((error) => {
        console.log(error);
      });
    // }else{
    //   setGmtSizeModalSetup(true);
    // }
  };

  const emptyCalculation = () => {
    setSampleQty([]);
    setSampleManpower("");
    setNumberOfHours("");
    setTotalHours("");
    setEfficiency("");
  };

  var sampleManDataColumns = [
    // {
    //   title: "SL NO",
    //   render: (rowData) =>
    //   rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    //   width: '20px',
    // },
    {
      title: "Employee Info",
      field: "employeeInfo",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 50,
    },
  ];

  var technologistDataColumns = [
    {
      title: "Employee Info",
      field: "employeeInfo",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 50,
    },
  ];

  var linechiefDataColumns = [
    {
      title: "Employee Info",
      field: "employeeInfo",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 50,
    },
  ];

  var supervisorDataColumns = [
    {
      title: "Employee Info",
      field: "employeeInfo",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 50,
    },
  ];

  var qualityDataColumns = [
    {
      title: "Employee Info",
      field: "employeeInfo",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 50,
    },
  ];

  var technicianDataColumns = [
    {
      title: "Employee Info",
      field: "employeeInfo",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 50,
    },
  ];

  const postSaveFn = () => {
    debugger;
    if (
      selectedRequisition.value &&
      selectedRules.value &&
      sampleManpower &&
      numberOfHours &&
      totalHours &&
      efficiency
    ) {
      var masterData = {};
      masterData.id = editData.length > 0 ? editData[0].Id : 0;
      masterData.requisitionid = parseInt(selectedRequisition.value);
      masterData.ruleid = parseInt(selectedRules.value);
      masterData.lineid = 0;
      masterData.manpower = parseInt(sampleManpower);
      masterData.workinghour = parseInt(numberOfHours);
      masterData.totalhour = parseInt(totalHours);
      masterData.totalpcs = parseInt(sampleQty[0].qty);
      masterData.efficiency = parseInt(efficiency);
      masterData.proposedDate = proposedDate;
      masterData.remarks = remarks;

      // masterData.detailsData = selectedEmployeeList;
      masterData.detailsData = [
        ...sampleManData,
        ...technologistData,
        ...lineChiefData,
        ...supervisorData,
        ...qualityData,
        ...technicianData,
      ];
      masterData.isplanned = 0;
      masterData.splitstatus = 0;

      const master = { ...masterData, ...globalValue };

      instance
        .post("SamplePlanning/CreateUpdateSamplJob", JSON.stringify(master))
        .then((res) => {
          var delayInMilliseconds = 1000; //1 second

          if (res.data.res !== "Duplicate found") {
            toast.success("Successfully Saved");
            setTimeout(function () {
              resetJobs();
              // GetJobData(selectedSampleLine.value);
              setEmployeeList([]);
              setSelectedEmployeeList([]);
              backToList();
              // resetForm();
            }, delayInMilliseconds);
          } else {
            toast.error("Jobs already exists with this requisition");
          }

          // setData([]);
          // resetForm();
          // }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
      // setIsSubmitDisabled(false);
    }
  };

  const loadBuyer = () => {
    instance.post(`SamplePlanning/get_sample_buyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadSeason = (buyerid) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedRequisition({ label: "", value: 0 });
    setRequisitionOption([]);
    instance
      .post(`SamplePlanning/get_sample_season/${encodeURIComponent(buyerid)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerid, season) => {
    setSelectedStyle({ label: "", value: 0 });
    setSelectedRequisition({ label: "", value: 0 });
    setRequisitionOption([]);
    instance
      .post(
        `SamplePlanning/get_sample_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadRequisition = (buyer, season, style, search) => {
    setSelectedRequisition({ label: "", value: 0 });
    instance
      .post(
        `SamplePlanning/get_approve_req_list/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => {
        setRequisitionOption(res.data.res);
      });
  };

  const loadRules = (buyer, reqid) => {
    setSelectedRules({ label: "", value: 0 });
    instance
      .post(
        `SamplePlanning/get_rules_byRequisition/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(reqid)}`
      )
      .then((res) => {
        setRulesOption(res.data.res);
      });
  };

  const getSampleQty = (reqid) => {
    instance
      .post(`SamplePlanning/get_sample_pcs_by_req/${encodeURIComponent(reqid)}`)
      .then((res) => {
        debugger;
        // setSampleQty(res.data.res[0]);
        setSampleQty(JSON.parse(res.data.res));
      });
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8">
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
                          loadSeason(e.value);
                          emptyCalculation();
                          // setSampleManpower("");
                          // setNumberOfHours("");
                          // setTotalHours("");
                          // setSampleQty([]);

                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={editData.length > 0 ? true : false}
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">Season:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={seasonOption}
                        onChange={(e) => {
                          onChange(e.label);
                          loadStyle(selectedBuyer.value, e.value);

                          emptyCalculation();
                          setSelectedSeason({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSeason.value,
                          label: selectedSeason.label,
                        }}
                        isDisabled={editData.length > 0 ? true : false}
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Style/Article:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={styleOption}
                        onChange={(e) => {
                          onChange(e.label);
                          loadRequisition(
                            selectedBuyer.value,
                            selectedSeason.value,
                            e.label,
                            "0"
                          );
                          emptyCalculation();
                          setSelectedStyle({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedStyle.value,
                          label: selectedStyle.label,
                        }}
                        isDisabled={editData.length > 0 ? true : false}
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Requisition No:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={requisitionOption ? requisitionOption : []}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        onChange={(e) => {
                          onChange(e.label);
                          getSampleQty(e.value);
                          emptyCalculation();
                          setSelectedRequisition({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedBuyer({
                            label: e.buyername,
                            value: e.buyerid,
                          });
                          setSelectedSeason({
                            label: e.seasonname,
                            value: e.seasonid,
                          });
                          setSelectedStyle({
                            label: e.stylename,
                            value: e.styleid,
                          });
                          loadRules(e.buyerid, e.value);
                        }}
                        onInputChange={(e, value) => {
                          if (value.action === "input-change") {
                            loadRequisition(
                              selectedBuyer.value ? selectedBuyer.value : "0",
                              selectedSeason.value ? selectedSeason.value : "0",
                              selectedStyle.label ? selectedStyle.label : "0",
                              e ? e : "0"
                            );
                          }
                        }}
                        value={{
                          value: selectedRequisition.value,
                          label: selectedRequisition.label,
                        }}
                        isDisabled={editData.length > 0 ? true : false}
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">Rule:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={rulesOption}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedRules({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedRules.value,
                          label: selectedRules.label,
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">Efficiency:</label>
                </div>
                <div className="col-md-8">
                  <input
                    // readOnly
                    type="number"
                    style={inputStyle}
                    name="efficiency"
                    defaultValue={efficiency}
                    onChange={(e) => {
                      setEfficiency(parseInt(e.target.value));
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Manpower:</label>
                </div>
                <div className="col-md-8">
                  <input
                    disabled={!efficiency ? true : false}
                    type="number"
                    style={inputStyle}
                    name="sampleManpower"
                    defaultValue={sampleManpower}
                    onChange={(e) => {
                      setSampleManpower(parseInt(e.target.value));

                      var wh = Math.ceil(
                        (parseInt(sampleQty[0]?.qty ? sampleQty[0]?.qty : 0) *
                          parseFloat(sampleQty[0]?.smv)) /
                          ((efficiency / 100) * 60 * parseInt(e.target.value))
                      );
                      var totalHour = parseFloat(
                        (parseInt(sampleQty[0]?.qty ? sampleQty[0]?.qty : 0) *
                          parseFloat(sampleQty[0]?.smv)) /
                          ((efficiency / 100) * 60)
                      );

                      setNumberOfHours(() => wh);
                      setTotalHours(() => Math.ceil(totalHour));
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Number of Hours:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="number"
                    style={inputStyle}
                    name="numberOfHours"
                    value={numberOfHours}
                    onChange={(e) => {
                      debugger;
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6">
              <div className="row">
                {sampleQty && sampleQty.length > 0 && (
                  <div
                    className="col-md-12"
                    style={{
                      backgroundColor: "#666699",
                      paddingTop: "11px",
                    }}
                  >
                    <p style={{ color: "white" }}>
                      {" "}
                      Total Pcs :{" "}
                      <span style={{ fontWeight: "bold", fontSize: "10px" }}>
                        {" "}
                        {sampleQty[0].qty}{" "}
                      </span>{" "}
                      &nbsp; SMV :{" "}
                      <span style={{ fontWeight: "bold", fontSize: "10px" }}>
                        {" "}
                        {sampleQty[0].smv}{" "}
                      </span>
                      &nbsp; Sample Man :{" "}
                      <span style={{ fontWeight: "bold", fontSize: "10px" }}>
                        {" "}
                        {sampleManpower}{" "}
                      </span>
                      &nbsp; Total Working Hour :{" "}
                      <span style={{ fontWeight: "bold", fontSize: "10px" }}>
                        {" "}
                        {totalHours}{" "}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">Proposed Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="proposedDate"
                    min={new Date().toISOString().slice(0, 16)}
                    value={proposedDate}
                    onChange={(e) => {
                      setProposedDate(e.target.value);
                      console.log(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={{
                      ...inputStyle,
                      minHeight: "38px",
                      maxHeight: "100px",
                      overflowY: "auto",
                    }}
                    name="remarks"
                    value={remarks}
                    onChange={(e) => {
                      setRemarks(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-12">
              <div className="pull-right">
                <button
                  onClick={(e) => {
                    postSaveFn();
                  }}
                  // borderRadius ="5px"
                  type="button"
                  className="btn btn-primary rounded-pill"
                  // style={{ height: "25px", paddingTop: "1px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-floppy-o"> </i>{" "}
                  {editData.length > 0 ? "Update Job" : "Create Job"}
                </button>

                <button
                  onClick={(e) => {
                    resetJobs();
                  }}
                  className="btn btn-danger rounded-pill"
                  // style={{ height: "20px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          aria-label="full width tabs example"
        >
          {/* <Tab label="Sewing Production Output" {...a11yProps(0)} /> */}
          <Tab
            style={{
              backgroundColor: "#e6f2ff",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Sample Man"
            {...a11yProps(0)}
          />
          <Tab
            style={{
              backgroundColor: "#b3ffec",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Technologist"
            {...a11yProps(1)}
          />
          <Tab
            style={{
              backgroundColor: "#adebad",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Line Chief"
            {...a11yProps(2)}
          />
          <Tab
            style={{
              backgroundColor: "#ffe699",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Supervisor"
            {...a11yProps(3)}
          />

          <Tab
            style={{
              backgroundColor: "#c6d9ec",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Quality"
            {...a11yProps(4)}
          />

          <Tab
            style={{
              backgroundColor: "#ffb3b3",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Mechanic"
            {...a11yProps(5)}
          />
        </Tabs>
      </AppBar>

      <TabPanel value={value} index={0} dir={theme.direction}>
        <div className="form-row pt-1">
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Sample Man:</label>
              </div>

              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={employeeOption}
                      onChange={(e) => {
                        setSelectedEmployee({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedEmployee.value,
                        label: selectedEmployee.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Remarks:</label>
              </div>
              <div className="col-md-8">
                <textarea
                  rows="4"
                  type="text"
                  style={inputStyle}
                  name="sampleManRemarks"
                  value={sampleManRemarks}
                  onChange={(e) => {
                    setSampleManRemarks(e.target.value);
                  }}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-1">
            <button
              className="btn btn-primary"
              onClick={() => {
                addSampleMan("sampleman");
              }}
              style={{ height: "30px", paddingTop: "5px" }}
            >
              {" "}
              <i className="fa fa-plus-circle"></i> Add
            </button>
          </div>
          <div className="form-group col-md-5">
            {sampleManData.length > 0 ? (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      icons={tableIcons}
                      columns={sampleManDataColumns}
                      data={sampleManData}
                      options={{
                        filtering: false,
                        selection: false,
                        search: false,
                        toolbar: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 10,

                          fontSize: "12px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          position: "sticky",
                          color: "#000000",
                          height: 25,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },
                        rowStyle: {
                          height: 25,
                          padding: 2,
                        },

                        width: "600px",
                        maxBodyHeight: "600px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                      editable={{
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(deleteData, resolve, "sampleman");
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </TabPanel>

      <TabPanel value={value} index={1} dir={theme.direction}>
        <div className="form-row pt-1">
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Technologist:</label>
              </div>

              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={employeeOption}
                      onChange={(e) => {
                        setSelectedTechnologist({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedTechnologist.value,
                        label: selectedTechnologist.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Remarks:</label>
              </div>
              <div className="col-md-8">
                <textarea
                  rows="4"
                  type="text"
                  style={inputStyle}
                  name="technologistRemarks"
                  value={technologistRemarks}
                  onChange={(e) => {
                    setTechnologistRemarks(e.target.value);
                  }}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-1">
            <button
              className="btn btn-primary"
              onClick={() => {
                addSampleMan("technologist");
              }}
              style={{ height: "30px", paddingTop: "5px" }}
            >
              {" "}
              <i className="fa fa-plus-circle"></i> Add
            </button>
          </div>
          <div className="form-group col-md-5">
            {technologistData.length > 0 ? (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      icons={tableIcons}
                      columns={technologistDataColumns}
                      data={technologistData}
                      options={{
                        filtering: false,
                        selection: false,
                        search: false,
                        toolbar: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 10,

                          fontSize: "12px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          position: "sticky",
                          color: "#000000",
                          height: 25,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },
                        rowStyle: {
                          height: 25,
                          padding: 2,
                        },

                        width: "600px",
                        maxBodyHeight: "600px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                      editable={{
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(
                                deleteData,
                                resolve,
                                "technologist"
                              );
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </TabPanel>

      <TabPanel value={value} index={2} dir={theme.direction}>
        <div className="form-row pt-1">
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Line Chief:</label>
              </div>

              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={employeeOption}
                      onChange={(e) => {
                        setSelectedLineChief({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedLineChief.value,
                        label: selectedLineChief.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Remarks:</label>
              </div>
              <div className="col-md-8">
                <textarea
                  rows="4"
                  type="text"
                  style={inputStyle}
                  name="technologistRemarks"
                  value={lineChiefRemarks}
                  onChange={(e) => {
                    setLineChiefRemarks(e.target.value);
                  }}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-1">
            <button
              className="btn btn-primary"
              onClick={() => {
                addSampleMan("linechief");
              }}
              style={{ height: "30px", paddingTop: "5px" }}
            >
              {" "}
              <i className="fa fa-plus-circle"></i> Add
            </button>
          </div>
          <div className="form-group col-md-5">
            {lineChiefData.length > 0 ? (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      icons={tableIcons}
                      columns={linechiefDataColumns}
                      data={lineChiefData}
                      options={{
                        filtering: false,
                        selection: false,
                        search: false,
                        toolbar: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 10,

                          fontSize: "12px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          position: "sticky",
                          color: "#000000",
                          height: 25,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },
                        rowStyle: {
                          height: 25,
                          padding: 2,
                        },

                        width: "600px",
                        maxBodyHeight: "600px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                      editable={{
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(deleteData, resolve, "linechief");
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </TabPanel>

      <TabPanel value={value} index={3} dir={theme.direction}>
        <div className="form-row pt-1">
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Supervisor:</label>
              </div>

              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={employeeOption}
                      onChange={(e) => {
                        setSelectedSupervisor({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedSupervisor.value,
                        label: selectedSupervisor.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Remarks:</label>
              </div>
              <div className="col-md-8">
                <textarea
                  rows="4"
                  type="text"
                  style={inputStyle}
                  name="supervisorRemarks"
                  value={supervisorRemarks}
                  onChange={(e) => {
                    setSupervisorRemarks(e.target.value);
                  }}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-1">
            <button
              className="btn btn-primary"
              onClick={() => {
                addSampleMan("supervisor");
              }}
              style={{ height: "30px", paddingTop: "5px" }}
            >
              {" "}
              <i className="fa fa-plus-circle"></i> Add
            </button>
          </div>
          <div className="form-group col-md-5">
            {supervisorData.length > 0 ? (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      icons={tableIcons}
                      columns={supervisorDataColumns}
                      data={supervisorData}
                      options={{
                        filtering: false,
                        selection: false,
                        search: false,
                        toolbar: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 10,

                          fontSize: "12px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          position: "sticky",
                          color: "#000000",
                          height: 25,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },
                        rowStyle: {
                          height: 25,
                          padding: 2,
                        },

                        width: "600px",
                        maxBodyHeight: "600px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                      editable={{
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(
                                deleteData,
                                resolve,
                                "supervisor"
                              );
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </TabPanel>

      <TabPanel value={value} index={4} dir={theme.direction}>
        <div className="form-row pt-1">
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Quality Man:</label>
              </div>

              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={employeeOption}
                      onChange={(e) => {
                        setSelectedQuality({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedQuality.value,
                        label: selectedQuality.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Remarks:</label>
              </div>
              <div className="col-md-8">
                <textarea
                  rows="4"
                  type="text"
                  style={inputStyle}
                  name="qualityRemarks"
                  value={qualityRemarks}
                  onChange={(e) => {
                    setQualityRemarks(e.target.value);
                  }}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-1">
            <button
              className="btn btn-primary"
              onClick={() => {
                addSampleMan("quality");
              }}
              style={{ height: "30px", paddingTop: "5px" }}
            >
              {" "}
              <i className="fa fa-plus-circle"></i> Add
            </button>
          </div>
          <div className="form-group col-md-5">
            {qualityData.length > 0 ? (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      icons={tableIcons}
                      columns={qualityDataColumns}
                      data={qualityData}
                      options={{
                        filtering: false,
                        selection: false,
                        search: false,
                        toolbar: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 10,

                          fontSize: "12px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          position: "sticky",
                          color: "#000000",
                          height: 25,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },
                        rowStyle: {
                          height: 25,
                          padding: 2,
                        },

                        width: "600px",
                        maxBodyHeight: "600px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                      editable={{
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(deleteData, resolve, "quality");
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </TabPanel>

      <TabPanel value={value} index={5} dir={theme.direction}>
        <div className="form-row pt-1">
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Mechanic:</label>
              </div>

              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={employeeOption}
                      onChange={(e) => {
                        setSelectedTechnician({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedTechnician.value,
                        label: selectedTechnician.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Remarks:</label>
              </div>
              <div className="col-md-8">
                <textarea
                  rows="4"
                  type="text"
                  style={inputStyle}
                  name="technicianRemarks"
                  value={technicianRemarks}
                  onChange={(e) => {
                    setTechnicianRemarks(e.target.value);
                  }}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-1">
            <button
              className="btn btn-primary"
              onClick={() => {
                addSampleMan("mechanic");
              }}
              style={{ height: "30px", paddingTop: "5px" }}
            >
              {" "}
              <i className="fa fa-plus-circle"></i> Add
            </button>
          </div>
          <div className="form-group col-md-5">
            {technicianData.length > 0 ? (
              <div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      icons={tableIcons}
                      columns={technicianDataColumns}
                      data={technicianData}
                      options={{
                        filtering: false,
                        selection: false,
                        search: false,
                        toolbar: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 10,

                          fontSize: "12px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          position: "sticky",
                          color: "#000000",
                          height: 25,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },
                        rowStyle: {
                          height: 25,
                          padding: 2,
                        },

                        width: "600px",
                        maxBodyHeight: "600px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                      editable={{
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(deleteData, resolve, "mechanic");
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </TabPanel>
    </>
  );
}
export default SampleJobCreate;
