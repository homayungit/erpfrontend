import React, { useContext, useState, useEffect, Fragment } from "react";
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
import { Checkbox } from "antd";
import Grid from "@material-ui/core/Grid";
import DataTable from "react-data-table-component";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import "./calender.css";

function CreateCalender() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    todate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),
    companyid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    isproductionday: Yup.bool(),
  });

  function resetForm(e) {
    e.preventDefault();
    setshowGrid(false);
    setUsers({});
    reset({
      holiDayTypeid: {
        value: "",
        label: "",
      },
      dayid: {
        value: "",
        label: "",
      },
      companyid: {
        value: "",
        label: "",
      },
    });
  }

  const [selectedHoliDayType, setSelectedHoliDayType] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState(null);

  const [checkbox, setcheckbox] = useState(false);
  const [showGrid, setshowGrid] = useState(false);

  const loadHoliDayTypeOptions = () => {
    return instance
      .post("Common/GetDropDownHoliDayType")
      .then((res) => res.data.res);
  };
  const loadHCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => res.data.res);
  };
  const loadDayOptions = () => {
    return instance.post("Common/GetDropDownDay").then((res) => res.data.res);
  };

  // handle selection
  const handleChangeHoliDayType = (value) => {
    debugger;
    setSelectedHoliDayType(value);
  };
  const handleChangeCompany = (value) => {
    debugger;
    setSelecteCompany(value);
  };
  const handleChangeDay = (value) => {
    setSelectedDay(value);
  };

  const { register, handleSubmit, errors, control, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  function onChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    setcheckbox(e.target.checked);
  }
  const onSubmit = async (data) => {
    var isproductionday = 0;
    if (checkbox == true) {
      isproductionday = 1;
    }
    var finaldata = {};
    if (!data.fromdate & !data.todate) {
      finaldata = { ...data, fromdate: null, todate: null };
    } else if (!data.fromdate) {
      finaldata = { ...data, fromdate: null };
    } else if (!data.todate) {
      finaldata = { ...data, todate: null };
    } else {
      finaldata = { ...data };
    }

    var fdata = {
      ...finaldata,
      isproductionday: isproductionday,
    };
    fdata.id = 0;
    fdata.holiDayTypeid = parseInt(finaldata.holiDayTypeid.value);
    fdata.companyid = parseInt(finaldata.companyid.value);
    fdata.dayid = finaldata.dayid.label;
    if (fdata.holiDayTypeid === 1) {
      if (
        fdata.dayid === "" ||
        fdata.dayid == undefined ||
        fdata.dayid == "undefined"
      ) {
        toast.error("Please Select Day.");
        return;
      } else {
        console.log(fdata);
        await instance
          .post("Calender/CreateUpdate", JSON.stringify(fdata))
          .then(
            (res) =>
              res.data.res == "Duplicate found"
                ? toast.success(res.data.res)
                : toast.success("Saved"),
            setUsers({}),
            setshowGrid(false),
            reset({
              holiDayTypeid: { value: "", label: "" },
              dayid: { value: "", label: "" },
              companyid: { value: "", label: "" },
            })
          )
          .catch((error) => console.log(error));
      }
    } else {
      console.log(fdata);
      await instance
        .post("Calender/CreateUpdate", JSON.stringify(fdata))
        .then(
          (res) =>
            res.data.res == "Duplicate found"
              ? toast.success(res.data.res)
              : toast.success("Saved"),
          setUsers({}),
          setshowGrid(false),
          reset({
            holiDayTypeid: {
              value: "",
              label: "",
            },
            dayid: {
              value: "",
              label: "",
            },
            companyid: {
              value: "",
              label: "",
            },
          })
        )
        .catch((error) => console.log(error));
    }
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  // // ---------------------------------------

  const [users, setUsers] = useState({});
  const [holiday, setholiday] = useState();
  const [productions, setproductions] = useState();

  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const Search = (e) => {
    e.preventDefault();
    var isproductionday = 0;
    if (checkbox == true) {
      isproductionday = 1;
    }
    var datas = getValues();
    datas.isproductionday = isproductionday;
    console.log(datas);
    if (
      datas.fromdate === "" ||
      datas.todate === "" ||
      datas.holiDayTypeid === undefined ||
      datas.holiDayTypeid.value === "" ||
      datas.companyid === undefined ||
      datas.companyid.value === ""
    ) {
      toast.error("Select Required Field");
      return;
    } else {
      setshowGrid(true);
      setholiday(datas.holiDayTypeid.label);
      setproductions(datas.isproductionday === 1 ? "On" : "Off");
      var param1 = datas.fromdate;
      var param2 = datas.todate;
      var param3 = datas.holiDayTypeid.value;
      var param4 = datas.isproductionday;
      var param5 = datas.companyid.value;
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      //console.log(param)

      instance
        .post(
          "Calender/GetAll/?param1=" +
            param1 +
            "&param2=" +
            param2 +
            "&param3=" +
            param3 +
            "&param4=" +
            param4 +
            "&param5=" +
            param5,
          data
        )
        .then((res) => {
          setUsers(res.data.res);
          //  console.log(res.data.res);
        })
        .catch((err) => {
          setUsers({});
        });
    }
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
  const columns = [
    {
      name: "ID ",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
    },
    {
      name: "Date",
      selector: (row) =>
        row.date == null ? "" : moment(row.date).format("DD-MM-yyyy"),
      sortable: true,
    },
    {
      name: "Day",
      selector: "dayid",
      sortable: true,
    },
    {
      name: "Holiday Type",
      selector: "holidayTypeName",
      sortable: true,
    },
    {
      name: "Production Day",
      selector: "productionDay",
      sortable: true,
    },
  ];

  // ---------------------------------------
  return (
    <Grid container spacing={1}>
      <Grid item xs={5}>
        <div>
          <ToastLoad />
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <div className="row ">
              <div className="col-md-12">
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Company:
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="companyid"
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          value={selectedCompany}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadHCompanyOptions}
                          //onInputChange={handleInputChange}
                          onChange={handleChangeCompany}
                        />
                      }
                    />
                    {errors.companyid && (
                      <span style={{ color: "hotpink" }}>
                        {errors.companyid.value.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    From Date:
                  </label>
                  <div className="col-md-7 ">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      ref={register}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    To Date:
                  </label>
                  <div className="col-md-7 ">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      ref={register}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    HoliDay Type:
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="holiDayTypeid"
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          value={selectedHoliDayType}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadHoliDayTypeOptions}
                          //onInputChange={handleInputChange}
                          onChange={handleChangeHoliDayType}
                        />
                      }
                    />
                    {errors.holiDayTypeid && (
                      <span style={{ color: "hotpink" }}>
                        {errors.holiDayTypeid.value.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label ">Day:</label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="dayid"
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          value={selectedDay}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.label}
                          loadOptions={loadDayOptions}
                          //onInputChange={handleInputChange}
                          onChange={handleChangeDay}
                          // isDisabled={selectedHoliDayType !== 1 ? true : false}
                        />
                      }
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-3 "></div>
                  <div className="col-md-8 ">
                    <label>
                      <input
                        type="checkbox"
                        name="iscommon"
                        onChange={onChange}
                        ref={register}
                        style={{ marginRight: "10px" }}
                      />{" "}
                      Is Productionday
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="row form-group">
              <div className="col-lg-10 ">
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
                  <li className="list-inline-item">
                    <button
                      type="button"
                      onClick={Search}
                      className="btn btn-info"
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-search"> </i> Search
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </form>
        </div>
      </Grid>
      <Grid item xs={7}>
        {showGrid ? (
          <Fragment>
            <ToastLoad />
            <div className="GridDiv" id="GridDiv">
              <div className="row">
                <div className="col-md-8 offset-sm-2 ">
                  <ul className="list-inline m-0 float-right">
                    <li className="list-inline-item">
                      <label
                        style={{
                          fontSize: "14px",
                          color: "red",
                          fontWeight: "bold",
                        }}
                      >
                        Total number of production {productions} days between
                        this range: {users.totalData}
                      </label>
                    </li>
                    <li className="list-inline-item">
                      <label
                        style={{
                          fontSize: "14px",
                          color: "#1d1d06",
                          fontWeight: "bold",
                        }}
                      >
                        {holiday} Production {productions} days between this
                        range: {users.totalCount}
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="col-md-2"></div>
              </div>
              <br />

              <DataTable
                columns={columns}
                data={users.items}
                highlightOnHover
                // onChangePage={(page) => setPage(page)}
                customStyles={customStyles}
                noHeader={true}
                responsive={true}
                fixedHeader={true}
                height="50%"
              />
              <br />
            </div>
          </Fragment>
        ) : null}
      </Grid>
    </Grid>
  );
}

export default CreateCalender;
