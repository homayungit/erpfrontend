import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { Button, Modal } from "react-bootstrap";
import { toast } from "react-toastify";
require("../LayoutCheck/LayoutCheck.css");

function LayoutCheck() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const globalValue = useContext(GlobalValue);
  const classes = useStyles();
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [isShow, setIsShow] = useState(false);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });

  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);

  const [buyer, setBuyer] = useState([]);

  const [layoutData, setLayoutData] = useState(null);
  const [paperLayoutData, setPaperLayoutData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyer(res.data.res));
  };

  const inputStyle = {
    width: "100%",
    height: "25px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const onInputChange = (e, idx) => {
    debugger;
    var oldData;
    if (e.target.type === "checkbox") {
      var checkedStatus = e.target.checked === true ? 1 : 0;
      oldData = { ...layoutData[idx], [e.target.name]: checkedStatus };
    } else {
      oldData = { ...layoutData[idx], [e.target.name]: e.target.value };
    }

    layoutData[idx] = oldData;
    let dataToAdd = [...layoutData];
    setLayoutData(dataToAdd);
  };

  const handleCloseModal = (value) => {
    setShowModal(false);
  };

  const resetForm = (e) => {
    e.preventDefault();

    setSelecteCompany({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setFromDate(null);
    setToDate(null);
    loadFromdateTodate();
    setLayoutData(null);
    setIsShow(false);
    reset({ buyer: null, fromdate: null, todate: null });
  };

  useEffect(() => {
    loadCompany();
    loadBuyerOptions();
    loadFromdateTodate();
  }, []);
  const loadFromdateTodate = () => {
    return instance.post(`PlanningDashboard/GetFromDateTodate`).then((res) => {
      var result = JSON.parse(res.data.res);
      // console.log(result);
      setFromDate(result[0].FromDate);
      let startdate = new Date(result[0].FromDate);
      const yyyy = startdate.getFullYear();
      let mm = startdate.getMonth() + 2;
      let dd = startdate.getDate();
      if (dd < 10) dd = "0" + dd;
      if (mm < 10) mm = "0" + mm;

      const endDate = yyyy + "-" + mm + "-" + dd;
      setToDate(endDate);
    });
  };
  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", floor: "" });

    return instance
      .post(`Common/getFloorByCompany/${companyid}`)
      .then((res) => setFloor(res.data.res));
  };
  function myFunction(myInput, cell) {
    var input, filter, table, tr, td, i;
    input = document.getElementById(myInput);
    filter = input.value.toUpperCase();
    table = document.getElementById("SearchTable");
    tr = table.getElementsByTagName("tr");
    for (i = 0; i < tr.length; i++) {
      td = tr[i].getElementsByTagName("td")[cell];
      if (td) {
        if (td.innerHTML.toUpperCase().indexOf(filter) > -1) {
          tr[i].style.display = "";
        } else {
          tr[i].style.display = "none";
        }
      }
    }
  }

  const handelDateChange = (e) => {
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    setToDate(e.target.value);
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    { mode: "onTouched" }
  );

  const StyleCheckDataSubmit = () => {
    debugger;
    if (layoutData.length > 0) {
      debugger;
      var temp = [];
      layoutData.forEach((elem) => {
        if (elem.Ischecked === 1) {
          elem.Id = elem.Id ? elem.Id : 0;
          elem.userid = globalValue.userid;
          elem.adloginid = globalValue.adloginid;
          temp.push(elem);
        }
      });

      debugger;
      if (temp.length > 0) {
        instance
          .post(
            "PaperLayout/CreateUpdateStyleLayoutCheck",
            JSON.stringify(temp)
          )
          .then((res) => {
            debugger;
            console.log(res.data.res);
            if (res.data.res) {
              toast.success(`Success`);
              setLayoutData([]);
              getLayoutData();
              // setIsShow(false);
            } else {
              toast.error(`Data not submitted`);
            }
          });
      } else {
        toast.error(`Please check before submit`);
      }
    }
  };

  const backToList = () => {
    history.goBack();
    reset();
  };
  const getLayoutData = () => {
    var buyerid = selectedBuyer.value ? selectedBuyer.value : "0";
    var floorid = selectedFloor.value ? selectedFloor.value : "0";
    var companyid = selectedCompany.value ? selectedCompany.value : "0";

    instance
      .post(
        `PaperLayout/GetLayoutData/${
          encodeURIComponent(fromdate)}/${
            encodeURIComponent(todate)}/${
              encodeURIComponent(buyerid)}/${
                encodeURIComponent(companyid)}/${
                  encodeURIComponent(floorid)}`
      )
      .then((res) => {
        var result = res.data.res;
        setLayoutData(null);
        if (result) {
          // console.log(JSON.parse(result));
          setLayoutData(JSON.parse(result));
          setIsShow(true);
        } else {
          toast.error("No Data Found...!!!");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const getPaperLayoutData = (buyerid, seasonid, style, operation) => {
    instance
      .post(
        `PaperLayout/GetPaperLayout/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result) {
          console.log(JSON.parse(result));
          setPaperLayoutData(JSON.parse(result));
          setShowModal(true);
        } else {
          toast.warn("No paper layout found for this Style.");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleView = (id) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/MasterPaperLayout/MasterPaperLayout.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };
  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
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
                            options={company ? company : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadFloor(val.label),
                                setLayoutData(null),
                                setIsShow(false)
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
              </div>

              <div className="col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label ">Floor :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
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
                            options={floor ? floor : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                setSelecteFloor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setLayoutData(null),
                                setIsShow(false)
                              );
                            }}
                            value={{
                              label: selectedFloor.label,
                              value: selectedFloor.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Buyer :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="buyerId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={buyer ? buyer : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedBuyer({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setLayoutData(null),
                                setIsShow(false)
                              )
                            }
                            value={{
                              label: selectedBuyer.label,
                              value: selectedBuyer.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">From Date: </label>
                  </div>
                  <div className="col-lg-5">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      //defaultValue={fromdate}
                      value={fromdate}
                      onChange={handelDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">To Date: </label>
                  </div>
                  <div className="col-lg-5">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todate}
                      onChange={handelCloseDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="pull-right">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={getLayoutData}
                        className="btn btn-primary"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i className="fa fa-search"></i>Search
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        // type="reset"
                        // className="btn btn-danger"
                        // onClick={resetForm}
                        // data-toggle="tooltip"
                        // data-placement="Reset"
                        // title="Reset"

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
            </div>
          </div>
        </div>
      </div>

      {isShow ? (
        <div className="row ml-0 mr-1">
          <div className="col-lg-12">
            <div className="row">
              <div
                style={{
                  width: "100%",
                  height: "500px",
                  overflow: "auto",
                  border: "1px solid black",
                }}
                className="fixTableHead"
              >
                <table
                  style={{ width: "100%", fontSize: "15px" }}
                  className="mytable"
                  id="SearchTable"
                >
                  <tr
                    style={{
                      textAlign: "center",
                      background: "mediumseagreen",
                      color: "black",
                    }}
                  >
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      SL
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Layout Date
                      <br />
                      <input
                        type="text"
                        id="myInput1"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput1", 1);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      {" "}
                      Floor
                      <br />
                      <input
                        type="text"
                        id="myInput2"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput2", 2);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      {" "}
                      Line
                      <br />
                      <input
                        type="text"
                        id="myInput3"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput3", 3);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      {" "}
                      Buyer
                      <br />
                      <input
                        type="text"
                        id="myInput4"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput4", 4);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Season
                      <br />
                      <input
                        type="text"
                        id="myInput5"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput5", 5);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Style
                      <br />
                      <input
                        type="text"
                        id="myInput6"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput6", 6);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Parts
                      <br />
                      <input
                        type="text"
                        id="myInput7"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput7", 7);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Special M/C
                      <br />
                      <input
                        type="text"
                        id="myInput8"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput8", 8);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Special Attach.
                      <br />
                      <input
                        type="text"
                        id="myInput9"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput9", 9);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Method
                      <br />
                      <input
                        type="text"
                        id="myInput10"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput10", 10);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Comments
                      <br />
                      <input
                        type="text"
                        id="myInput11"
                        className="myInput"
                        onKeyUp={() => {
                          myFunction("myInput11", 11);
                        }}
                        placeholder="Search.."
                      />
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Checked ?
                    </th>
                    <th
                      style={{
                        fontSize: "15px",
                        background: "mediumseagreen",
                        fontWeight: "bold",
                      }}
                    >
                      Layout
                    </th>
                  </tr>
                  {layoutData &&
                    layoutData.map((element, idx) => {
                      return (
                        <tr
                          className={
                            element.Ischecked === 0
                              ? "isNotcheckcl"
                              : "ischeckcl"
                          }
                          style={{ textAlign: "center" }}
                          key={idx}
                        >
                          {" "}
                          <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                            {idx + 1}
                          </td>
                          <td
                            key={idx + 500}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {element.LayoutDate}
                          </td>
                          <td
                            key={idx + 600}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {element.FloorName}
                          </td>
                          <td
                            key={idx + 600 + 1000}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {element.Line}
                          </td>
                          <td
                            key={idx + 700}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {element.Buyer}
                          </td>
                          <td
                            key={idx + 800}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {element.SeasonName}
                          </td>
                          <td
                            key={idx + 900}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {element.Style}
                          </td>
                          <td
                            key={idx + 1000}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {element.OperationID}
                          </td>
                          <td
                            key={idx + 1000 + 200}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {/* {element.SpecialMC} */}
                            <input
                              type="text"
                              style={inputStyle}
                              name="SpecialMC"
                              value={element.SpecialMC}
                              onChange={(e) => onInputChange(e, idx)}
                              placeholder="Special M/C..."
                              //ref={register}
                            />
                          </td>
                          <td
                            key={idx + 1000 + 300}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            <input
                              type="text"
                              style={inputStyle}
                              name="SpecialAttachment"
                              value={element.SpecialAttachment}
                              onChange={(e) => onInputChange(e, idx)}
                              placeholder="Special Attach..."
                              //ref={register}
                            />
                            {/* {element.SpecialAttachment} */}
                          </td>
                          <td
                            key={idx + 1000 + 400}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {/* {element.Method} */}
                            <input
                              type="text"
                              style={inputStyle}
                              name="Method"
                              value={element.Method}
                              onChange={(e) => onInputChange(e, idx)}
                              placeholder="Method..."
                              //ref={register}
                            />
                          </td>
                          <td
                            key={idx + 1001 + 500}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            {/* {element.SpecialComments} */}
                            <input
                              type="text"
                              style={inputStyle}
                              name="SpecialComments"
                              value={element.SpecialComments}
                              onChange={(e) => onInputChange(e, idx)}
                              placeholder="Comments..."
                              //ref={register}
                            />
                          </td>
                          <td
                            key={idx + 1001 + 600}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            <input
                              type="checkbox"
                              style={inputStyle}
                              name="Ischecked"
                              // value={element.Ischecked== 1 ? true : false}
                              defaultChecked={
                                element.Ischecked == 1 ? true : false
                              }
                              onChange={(e) => onInputChange(e, idx)}
                              // onChange={(e) => { row.isdefault = (e.target.checked == true ? 1 : 0) }}
                            />
                            {/* {element.SpecialAttachment} */}
                          </td>
                          <td
                            key={idx + 1001 + 700}
                            style={{ fontSize: "12px", fontWeight: "bold" }}
                          >
                            <input
                              type="submit"
                              name="Layout"
                              value="Layout"
                              onClick={(e) =>
                                getPaperLayoutData(
                                  element.BuyerId,
                                  element.SeasonId,
                                  element.Style,
                                  element.OperationID
                                )
                              }
                              // onChange={(e) => onInputChange(e, idx)}
                              // onChange={(e) => { row.isdefault = (e.target.checked == true ? 1 : 0) }}
                            />
                            {/* {element.SpecialAttachment} */}
                          </td>
                        </tr>
                      );
                    })}
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div> </div>
      )}
      {isShow ? (
        <div className="row form-group">
          <div className="col-lg-10 offset-sm-10">
            <ul className="list-inline m-2">
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={StyleCheckDataSubmit}
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="submit"
                >
                  <i className="fa fa-floppy-o"></i> submit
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
      ) : (
        <div> </div>
      )}

      <Modal
        dialogClassName="my-modal"
        show={showModal}
        onHide={() => handleCloseModal(true)}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Paper Layout Summary</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <table className="table" style={{ width: "100%" }}>
              <thead className="thead-dark">
                <tr>
                  <th>Buyer Name</th>
                  <th>Season Name</th>
                  <th>Style Name</th>
                  <th>Operation</th>
                  <th>Size</th>
                  <th>ItemName</th>
                  <th>TotalWorkstation</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {paperLayoutData &&
                  paperLayoutData.map((elem, id) => {
                    return (
                      <tr style={{ fontSize: "12px", fontWeight: "bold" }}>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {elem.BuyerName}
                        </td>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {elem.SeasonName}
                        </td>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {elem.StyleName}
                        </td>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {elem.OperationName}
                        </td>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {elem.Size}
                        </td>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {elem.ItemName}
                        </td>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {elem.TotalWorkstation}
                        </td>
                        <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                          <button
                            style={{ background: "#8071ce", width: "40px" }}
                            className="btn btn-default btn-sm rounded-0"
                            onClick={() => handleView(elem.Id)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="View"
                          >
                            {/* View <i className="fa fa-eye" aria-hidden="true"></i> */}
                            <i className="fa fa-eye"></i>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => handleCloseModal(true)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default LayoutCheck;
