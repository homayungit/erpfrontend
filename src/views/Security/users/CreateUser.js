import React, { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import instance from "../../../axios/axiosHeader";
import "moment";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import AsyncSelect from "react-select/async";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import Select from "react-select";
import $ from "jquery";
function CreateUser() {
  const globalValue = useContext(GlobalValue);

  const [rowSelectValue, setrowSelectValue] = useState();

  //console.log(globalValue);
  const history = useHistory();

  const [companys, setcompanys] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const schema = Yup.object().shape({
    id: Yup.string(),
    employeeid: Yup.string().required("Employee ID is required"),

    fullname: Yup.string().required("Full Name is required"),
    username: Yup.string().required("User Name is required"),
    email: Yup.string().required("Email is required").email("Email is invalid"),
    password: Yup.string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
    usertypeid: Yup.object().shape({
      id: Yup.string().required("Please Select"),
    }),
    dob: Yup.string(),
    doj: Yup.string(),
    unitid: Yup.object().shape({
      id: Yup.string(),
    }),
    departmentid: Yup.object().shape({
      id: Yup.string(),
    }),
    sectionid: Yup.object().shape({
      id: Yup.string(),
    }),
    subsectionid: Yup.object().shape({
      id: Yup.string(),
    }),
    designation: Yup.string(),
    phoneno: Yup.string(),
  });
  function resetForm(e) {
    e.preventDefault();
    reset({
      usertypeid: {
        id: "",
        typename: "",
      },
    });
  }
  useEffect(() => {
    getcompanyList();
    loadCompany();
  }, [page]);
  const backToList = () => {
    history.goBack();
    reset();
  };
  const getcompanyList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)
    var Id = 0;
    await instance
      .post(`UserInfos/UserWiseCompany/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        setcompanys(res.data.res);
        console.log("companylist", res.data.res);
      })
      .catch((err) => {
        setcompanys({});
      });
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

  // ---------------------------------------

  const columns = [
    {
      name: "ID",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "User ID",
      selector: "userid",
      hide: 2000,
    },
    {
      name: "Active",
      selector: "active",
      hide: 2000,
    },
    {
      name: "Company ID",
      selector: "companyid",
      hide: 2000,
    },
    {
      name: "Company Short Name",
      selector: "shortname",
      sortable: true,
    },
    {
      name: "Company Name",
      selector: "companyname",
      sortable: true,
    },
    {
      name: "Is Default",
      selector: "isdefault",
      cell: (row) => (
        <div data-tag="allowRowEvents">
          <input
            type="checkbox"
            defaultChecked={row.isdefault == 1 ? true : false}
            onChange={(e) => {
              row.isdefault = e.target.checked == true ? 1 : 0;
            }}
          />
        </div>
      ),
    },
  ];

  ///-----Dropdown Load
  const [selectedUserType, setSelectedUserType] = useState(null);

  const [selectedCompany, setSelectedCompany] = useState([]);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedSubSection, setSelectedSubSection] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedSyncCompany, setSelectedSyncCompany] = useState({
    label: "",
    value: "",
  });


  const loadUserTypeOptions = () => {
    return instance
      .post("Common/GetDropDownUserType")
      .then((res) => res.data.res);
  };
  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => res.data.res);
  };
  const loadUnitOptions = () => {
    return instance.post("Common/GetDropDownUnit").then((res) => res.data.res);
  };
  const loadSectionOptions = () => {
    return instance
      .post("Common/GetDropDownSection")
      .then((res) => res.data.res);
  };
  const loadSubSectionOptions = () => {
    return instance
      .post("Common/GetDropDownSubSection")
      .then((res) => res.data.res);
  };
  const loadDepartmentOptions = () => {
    return instance
      .post("Common/GetDropDownDepartment")
      .then((res) => res.data.res);
  };
  // handle selection
  const handleChangeUserType = (value) => {
    setSelectedUserType(value);
  };
  const handleChangeCompany = (value) => {
    setSelectedCompany(value);
    console.log(value);
  };
  const handleChangeDepartment = (value) => {
    setSelectedDepartment(value);
  };
  const handleChangeUnit = (value) => {
    setSelectedUnit(value);
  };
  const handleChangeSection = (value) => {
    setSelectedSection(value);
  };
  const handleChangeSubSection = (value) => {
    setSelectedSubSection(value);
  };
  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${
        encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const handleSync =()=>{
  
    if(selectedSyncCompany.value){
        $('#employeeid').val('')
        var val=selectedSyncCompany.label;
        if (val === "SSL") {
            $.ajax({
              url: "http://192.168.15.20:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                // console.log(JSON.stringify(data));
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "SSL",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                        if(res.status===200||res.status==="200"){
                            toast.success("Successfully Sync")
                        }
                      console.log(res);
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //  alert("Request: "+JSON.stringify(request));
              },
            });
          }
          if (val === "SOL") {
            $.ajax({
              url: "http://192.168.1.31:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "SOL",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                      console.log(res);
                      if(res.status===200||res.status==="200"){
                        toast.success("Successfully Sync")
                    }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //alert("Request: "+JSON.stringify(request));
              },
            });
          }
          if (val === "SCO") {
            $.ajax({
              url: "http://192.168.2.212:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "SCO",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                      console.log(res);
                      if(res.status===200||res.status==="200"){
                        toast.success("Successfully Sync")
                    }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //alert("Request: "+JSON.stringify(request));
              },
            });
          }
          if (val === "CNS") {
            $.ajax({
              url: "http://192.168.4.11:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "CNS",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                      console.log(res);
                      if(res.status===200||res.status==="200"){
                        toast.success("Successfully Sync")
                    }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //alert("Request: "+JSON.stringify(request));
              },
            });
          }
          if (val === "SAL") {
            $.ajax({
              url: "http://192.168.3.130:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "SAL",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                      console.log(res);
                      if(res.status===200||res.status==="200"){
                        toast.success("Successfully Sync")
                    }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //alert("Request: "+JSON.stringify(request));
              },
            });
          }
          if (val === "SARA_Production") {
            $.ajax({
              url: "http://192.168.5.2:91//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "SARA_Production",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                      console.log(res);
                      if(res.status===200||res.status==="200"){
                        toast.success("Successfully Sync")
                    }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //alert("Request: "+JSON.stringify(request));
              },
            });
          }
          if (val === "SCO_BUYING") {
            $.ajax({
              url: "http://192.168.2.212:93//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "SCO_BUYING",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                      console.log(res);
                      if(res.status===200||res.status==="200"){
                        toast.success("Successfully Sync")
                    }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //alert("Request: "+JSON.stringify(request));
              },
            });
          }
          if (val === "SARA_SCO") {
            $.ajax({
              url: "http://192.168.32.3:991//api/anotherapps/getemployeeforsnowtexerp?active=1&companyName=sng&floorName=&lineName=",
              type: "GET",
              data: {
                numberOfWords: 10,
              },
              dataType: "json",
              success: function (data) {
                if (data.length > 0) {
                  var finaldata = {
                    id: 0,
                    cmnpy: "SARA_SCO",
                    employee: data,
                  };
                  console.log(finaldata);
                  instance
                    .post("MasterLineInfo/CreateUpdateAllEmployee", finaldata)
                    .then((res) => {
                      console.log(res);
                      if(res.status===200||res.status==="200"){
                        toast.success("Successfully Sync")
                    }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                }
              },
              error: function (request, error) {
                //alert("Request: "+JSON.stringify(request));
              },
            });
          }
    }else{
        toast.error("Please select Company to Sync User.!!!")
    }
  }
  const handleSearchUser=()=>{
   
var id=$('#employeeid').val();
    console.log($('#employeeid').val()); // Reference by form input's `name` tag
if(id){
    instance
    .post(`UserInfos/get_payroll_data/${
      encodeURIComponent(id)}`)
    .then((res) => {
     if(res.data.res==="No Employee Found by this ID"){
        toast.error(res.data.res)
     }else if(res.data.res==="Already exists"){
        toast.error(res.data.res);
     }else{
        toast.success(res.data.res)
        
     }
      console.log("companylist", res.data.res);
    })
    .catch((err) => {
      setcompanys({});
    });
}else{
    toast.error('Please Input Employee ID First')
}
 

  }
  ///-----Dropdown

  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const onSubmit = async (data) => {
    var array = [];
    if (rowSelectValue) {
      debugger;
      rowSelectValue.forEach((element) => {
        array.push({ ...element, active: 1, id: 0 });
      });
    }
    var companylist = [];
    if (array.length > 0) {
      companylist = array;
    }

    var usertype = data.usertypeid.id;
    //var company = data.companyid.id;

    var unit = data.unitid.id;
    var department = data.departmentid.id;
    var section = data.sectionid.id;
    var subsection = data.subsectionid.id;

    var finaldata = {};
    if (!data.dob & !data.doj) {
      finaldata = { ...data, dob: null, doj: null };
    } else if (!data.dob) {
      finaldata = { ...data, dob: null };
    } else if (!data.doj) {
      finaldata = { ...data, doj: null };
    } else {
      finaldata = { ...data };
    }
    var fdata = {
      ...finaldata,
      usertypeid: usertype,
      unitid: unit,
      departmentid: department,
      sectionid: section,
      subsectionid: subsection,
      companylist: companylist,
      ...globalValue,
    };
    //console.log(fdata);
    await instance
      .post("UserInfos/CreateUpdate", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("Saved"),
        getcompanyList(),
        reset()
      )
      .catch((error) => console.log(error));
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const firstRow = [
    {
      label: "Designation",
      type: "text",
      name: "designation",
      id: "designation",
      placeholder: "Enter Designation",
    },
    // {
    //   label: "Employee ID",
    //   type: "text",
    //   name: "employeeid",
    //   placeholder: "Enter Employee ID",
    // },
    {
      label: "Phone No",
      type: "text",
      name: "phoneno",
      id: "phoneno",
      placeholder: "Enter Phone No",
    },
  ];

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-5">
            <div className="form-horizontal">
            <div className="row form-group" style={{backgroundColor:"green"}}>
                <label className="col-md-3  control-label required">
                Employee ID:
                </label>
                <div className="col-md-4 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="employeeid"
                    id="employeeid"
                    placeholder="Enter  Employee ID"
                    ref={register}
                  />
                  {errors.employeeid && (
                    <span style={{ color: "hotpink" }}>
                      {errors.employeeid.message}
                    </span>
                  )}
                </div>
                <div className="col-md-4 ">
                <button
                type="button"
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Search"
                  onClick={handleSearchUser}
                >
                  <i className="fa fa-plus"></i> Create User
                </button>
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Full Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="fullname"
                    id="fullname"
                    placeholder="Enter Full Name"
                    ref={register}
                  />
                  {errors.fullname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.fullname.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  User Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="username"
                    id="username"
                    placeholder="Enter Username"
                    ref={register}
                  />
                  {errors.username && (
                    <span style={{ color: "hotpink" }}>
                      {errors.username.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Password:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="password"
                    style={inputStyle}
                    name="password"
                    id="password"
                    placeholder="Enter Password"
                    ref={register}
                  />
                  {errors.password && (
                    <span style={{ color: "hotpink" }}>
                      {errors.password.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Email:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="email"
                    style={inputStyle}
                    name="email"
                    id="email"
                    placeholder="Enter Email"
                    ref={register}
                  />
                  {errors.email && (
                    <span style={{ color: "hotpink" }}>
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  User Type:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="usertypeid"
                    as={
                      <AsyncSelect
                        cacheOptions
                        defaultOptions
                        value={selectedUserType}
                        getOptionLabel={(e) => e.typename}
                        getOptionValue={(e) => e.id}
                        loadOptions={loadUserTypeOptions}
                        //onInputChange={handleInputChange}
                        onChange={handleChangeUserType}
                      />
                    }
                  />
                  {errors.usertypeid && (
                    <span style={{ color: "hotpink" }}>
                      {errors.usertypeid.id.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label">Date of Join:</label>
                <div className="col-md-8 ">
                  <input
                    type="date"
                    style={inputStyle}
                    name="doj"
                    id="doj"
                    ref={register}
                  />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label">
                  Date of Birth:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="date"
                    style={inputStyle}
                    name="dob"
                    id="dob"
                    ref={register}
                  />
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label">Unit:</label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="unitid"
                    as={
                      <AsyncSelect
                        cacheOptions
                        defaultOptions
                        value={selectedUnit}
                        getOptionLabel={(e) => e.unitname}
                        getOptionValue={(e) => e.id}
                        loadOptions={loadUnitOptions}
                        //onInputChange={handleInputChange}
                        onChange={handleChangeUnit}
                      />
                    }
                  />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label">Department:</label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="departmentid"
                    as={
                      <AsyncSelect
                        cacheOptions
                        defaultOptions
                        value={selectedDepartment}
                        getOptionLabel={(e) => e.departmentname}
                        getOptionValue={(e) => e.id}
                        loadOptions={loadDepartmentOptions}
                        //onInputChange={handleInputChange}
                        onChange={handleChangeDepartment}
                      />
                    }
                  />
                </div>
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-3  control-label">Section:</label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="sectionid"
                  as={
                    <AsyncSelect
                      cacheOptions
                      defaultOptions
                      value={selectedSection}
                      getOptionLabel={(e) => e.sectionname}
                      getOptionValue={(e) => e.id}
                      loadOptions={loadSectionOptions}
                      //onInputChange={handleInputChange}
                      onChange={handleChangeSection}
                    />
                  }
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">Sub-Section:</label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="subsectionid"
                  as={
                    <AsyncSelect
                      cacheOptions
                      defaultOptions
                      value={selectedSubSection}
                      getOptionLabel={(e) => e.subsectionname}
                      getOptionValue={(e) => e.id}
                      loadOptions={loadSubSectionOptions}
                      //onInputChange={handleInputChange}
                      onChange={handleChangeSubSection}
                    />
                  }
                />
              </div>
            </div>
            <div className="form-horizontal">
              {firstRow.map((c, ix) => (
                <div className="row form-group" key={ix}>
                  <label className="col-md-3  control-label">{c.label}:</label>
                  <div className="col-md-8 ">
                    <input
                      type={c.type}
                      style={inputStyle}
                      name={c.name}
                      id={c.id}
                      placeholder={c.placeholder}
                      ref={register}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-md-5">
            <div className=" row form-group">
              <div className="row col-md-6">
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
                          onChange(e.label);

                          setSelectedSyncCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSyncCompany.value,
                          label: selectedSyncCompany.label,
                        }}
                      />
                    )}
                    name="Company"
                    control={control}
                  />
                </div>
              </div>
              <div className="col-md-5">
              <button
                 // type="submit"
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                  onClick={handleSync}
                >
                  <i className="fa fa-refresh"></i> Sync All User
                </button>
                </div>
            </div>
            <div className="row form-group">
              {companys ? (
                <DataTable
                  title="Company List"
                  columns={columns}
                  data={companys}
                  highlightOnHover
                  customStyles={customStyles}
                  noHeader={true}
                  onSelectedRowsChange={(row) =>
                    setrowSelectValue(row.selectedRows)
                  }
                  selectableRows // add for checkbox selection
                  Clicked
                />
              ) : (
                <LoaderBar />
              )}
            </div>
          </div>
        </div>

        <div className="row form-group">
          <div className="col-lg-10 offset-sm-8">
            <ul className="list-inline m-0">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-plus"></i> Save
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
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreateUser;
