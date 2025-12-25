import React, { useEffect, useState, useContext, Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory, useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { clone } from "../../../CommonFunction";
import TextBox from "./components/TextBox";
import CheckBox from "./components/CheckBox";
import DateTime from "./components/DateTime";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import PatternView from "./CostingComponents/CostingPatternView.jsx";

function CostingPatternCheck() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [loading, setLoading] = useState(true);
  const { Id, RequisitionNo } = useParams();
  const [value, setValue] = React.useState(0);
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const handleChange = (event, newValue) => {
    console.log(newValue);
    setValue(newValue);
  };
  const theme = useTheme();

  const workFlow = {
    name: `Pattern Check`,
    id: 4,
  };
  const checkList = {
    name: `Pattern Check`,
    id: 1,
  };
  const tableStyle = {
    fontSize: "14px",
  };

  const listClasses = "list-inline-item p-2 text-white rounded";
  const [data, setData] = useState([]);
  const [passFail, setPassFail] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const backToList = () => {
    history.goBack();
    reset();
  };

  // Handle Checkbox
  const handelChangeIsFinalCheckBox = (e) => {
    if (e.target.id == "flexRadioFail") {
      setPassFail(0);
      document.getElementById("flexRadioPass").checked = false;
    } else if (e.target.id == "flexRadioPass") {
      setPassFail(1);
      document.getElementById("flexRadioFail").checked = false;
    } else {
      setPassFail(null);
    }
  };

  useEffect(() => {
    GetAllCheckList();
  }, []);

  const GetAllCheckList = async () => {
    try {
      setLoading(true);
      return instance
        .post(
          `MerchantConsumption/get_all_checklist/${encodeURIComponent(
            parseInt(Id)
          )}/${encodeURIComponent(1)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          result.forEach((master) => {
            master.userid = globalValue.userid;
            master.adloginid = globalValue.adloginid;
            master.groupsoptions.forEach((details) => {
              details.options = JSON.parse(details.options);
            });
          });
          setData(clone(result));
          setPassFail(result[0]?.passfail);

          setLoading(false);
        });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const postAllData = () => {
    if (data.length > 0) {
      var masterData = [];

      data.map((checklist) => {
        checklist.groupsoptions.map((groups, grpIdx) => {
          groups.options.map((option, optnIdx) => {
            var newData = {};

            if (
              (option.optiontype === "TextBox" && option.text) ||
              (option.optiontype === "TextBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.reqid = Id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.datetime = null;
              newData.text = option.text ? option.text : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "CheckBox" && option.checked) ||
              (option.optiontype === "CheckBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.datetime = null;
              newData.text = null;
              newData.check = option.checked;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "DateTime" && option.datetime) ||
              (option.optiontype === "DateTime" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.text = null;
              newData.datetime = option.datetime ? option.datetime : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              masterData.push(Object.assign(newData));
            }
          });
        });
      });

      if (masterData) {
        instance
          .post(
            "MerchantConsumption/AddUpdateCostingPatternCheck",
            JSON.stringify(masterData)
          )
          .then((res) => {
            var response = res.data.res;

            if (parseInt(response) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                setData([]);
                GetAllCheckList();
              }, 2200);
            } else {
              toast.error(`Data not saved!!!`);
              setIsSubmitDisabled(false);
            }
          });
      } else {
        toast.error("Please enter required data first!");
        setIsSubmitDisabled(false);
      }
    } else {
      toast.error("No data found!");
      setIsSubmitDisabled(false);
    }
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-12">
            <AppBar position="static" color="default">
              <Tabs
                value={value}
                onChange={handleChange}
                indicatorColor="secondary"
                textColor="primary"
                aria-label="full width tabs example"
              >
                <Tab
                  style={{ fontSize: "16px" }}
                  label="Pattern Checklist"
                  {...a11yProps(0)}
                  // onClick={getGridList}
                />
                <Tab
                  style={{ fontSize: "16px" }}
                  label="Pattern View"
                  {...a11yProps(1)}
                />
              </Tabs>
            </AppBar>

            {loading ? (
              <LoaderBar />
            ) : (
              <TabPanel
                overflowY="hidden"
                value={value}
                index={0}
                dir={theme.direction}
              >
                <div className="col-md-12">
                  <ul className="list-inline m-0 float-right">
                    <li
                      className={`${listClasses} ${
                        data[0]?.passfail === 1
                          ? "bg-success"
                          : data[0]?.passfail === 0
                          ? "bg-danger"
                          : "bg-warning"
                      } bg-danger`}
                    >
                      <label className="font-weight-bold">Status :</label>
                      <label className="font-weight-bold  pl-2">
                        {data[0]?.passfail === 1
                          ? "Pass"
                          : data[0]?.passfail === 0
                          ? "Fail"
                          : "None"}
                      </label>
                    </li>
                    <li className="list-inline-item ">
                      <button
                        type="button"
                        className="btn btn-info"
                        onClick={(e) => {
                          backToList();
                        }}
                        data-toggle="tooltip"
                        data-placement="Back"
                        title="Back"
                        style={{ borderRadius: "4px" }}
                      >
                        <i className="fa fa-arrow-left"> </i>
                      </button>
                    </li>
                  </ul>
                </div>
                <br />
                <>
                  <div className="table-responsive">
                    <table
                      className="table table-striped "
                      style={{
                        display: "block",
                        height: "65vh",
                        width: "100%",
                        overflowY: "auto",
                        overflowX: "auto",
                        borderBottom: "2px solid gray",
                      }}
                    >
                      <thead
                        className="table-primary"
                        style={{
                          position: "sticky",
                          top: 0,
                          color: "black",
                        }}
                      >
                        <tr>
                          <th style={tableStyle} scope="col">
                            SL
                          </th>
                          <th className="w-auto" style={tableStyle} scope="col">
                            Checklist Name
                          </th>
                          <th className="w-auto" style={tableStyle} scope="col">
                            Type
                          </th>
                          <th className="w-50" style={tableStyle} scope="col">
                            Groups/NON Group
                          </th>
                        </tr>
                      </thead>
                      {data.length > 0 ? (
                        <tbody>
                          {data?.map((elem, idx) => {
                            return (
                              <tr>
                                <th style={tableStyle} scope="row">
                                  {idx + 1}
                                </th>
                                <td style={tableStyle}>{elem.checklistname}</td>
                                <td style={{ fontSize: "14px" }}>
                                  {elem.checklisttype}
                                </td>
                                <td>
                                  {elem.groupsoptions.length > 0 &&
                                    elem.groupsoptions.map((elm, idx2) => {
                                      if (
                                        elm.groupserial === 0 ||
                                        elm.groupname === ""
                                      ) {
                                        return (
                                          <div>
                                            <div className="table-responsive">
                                              <table className="table table-striped table-light">
                                                <tbody>
                                                  <tr>
                                                    <td className="d-flex align-items-center">
                                                      {elm.options.length > 0 &&
                                                        elm.options.map(
                                                          (el, idx3) => {
                                                            return (
                                                              <ul className="list-inline m-0 float-right pt-3 d-flex align-items-center">
                                                                <li className="list-inline-item pr-1 pl-2">
                                                                  <label
                                                                    style={
                                                                      tableStyle
                                                                    }
                                                                  >
                                                                    {el.optionname ===
                                                                    "Default"
                                                                      ? ""
                                                                      : el.optionname}
                                                                  </label>
                                                                </li>
                                                                <li className="list-inline-item pl-1">
                                                                  <label
                                                                    style={
                                                                      tableStyle
                                                                    }
                                                                  >
                                                                    {el.optiontype ===
                                                                    "TextBox" ? (
                                                                      <TextBox
                                                                        key={
                                                                          idx
                                                                        }
                                                                        setData={
                                                                          setData
                                                                        }
                                                                        data={
                                                                          data
                                                                        }
                                                                        idx={
                                                                          idx
                                                                        }
                                                                        idx2={
                                                                          idx2
                                                                        }
                                                                        idx3={
                                                                          idx3
                                                                        }
                                                                      />
                                                                    ) : el.optiontype ===
                                                                      "CheckBox" ? (
                                                                      <CheckBox
                                                                        key={
                                                                          idx
                                                                        }
                                                                        setData={
                                                                          setData
                                                                        }
                                                                        data={
                                                                          data
                                                                        }
                                                                        idx={
                                                                          idx
                                                                        }
                                                                        idx2={
                                                                          idx2
                                                                        }
                                                                        idx3={
                                                                          idx3
                                                                        }
                                                                      />
                                                                    ) : (
                                                                      <DateTime
                                                                        key={
                                                                          idx
                                                                        }
                                                                        setData={
                                                                          setData
                                                                        }
                                                                        data={
                                                                          data
                                                                        }
                                                                        idx={
                                                                          idx
                                                                        }
                                                                        idx2={
                                                                          idx2
                                                                        }
                                                                        idx3={
                                                                          idx3
                                                                        }
                                                                      />
                                                                    )}
                                                                  </label>
                                                                </li>
                                                              </ul>
                                                            );
                                                          }
                                                        )}
                                                    </td>
                                                  </tr>
                                                </tbody>
                                              </table>
                                            </div>
                                          </div>
                                        );
                                      } else {
                                        return (
                                          <div className="table-responsive">
                                            <table className="table table-striped table-secondary">
                                              <tbody>
                                                <tr>
                                                  <td
                                                    style={tableStyle}
                                                    className="w-25"
                                                  >
                                                    {elm.groupname}
                                                  </td>
                                                  <td className="w-75">
                                                    <div className="table-responsive">
                                                      <table className="table table-striped table-light">
                                                        <tbody>
                                                          <tr className="d-flex align-items-center">
                                                            {elm.options
                                                              .length > 0 &&
                                                              elm.options.map(
                                                                (el, idx3) => {
                                                                  return (
                                                                    <ul className="list-inline m-0 float-right pt-3  d-flex align-items-center">
                                                                      <li className="list-inline-item  pr-1 pl-2">
                                                                        <label
                                                                          style={
                                                                            tableStyle
                                                                          }
                                                                        >
                                                                          {el.optionname ===
                                                                          "Default"
                                                                            ? ""
                                                                            : el.optionname}
                                                                        </label>
                                                                      </li>
                                                                      <li className="list-inline-item pl-1 pr-2">
                                                                        <label
                                                                          style={
                                                                            tableStyle
                                                                          }
                                                                        >
                                                                          {el.optiontype ===
                                                                          "TextBox" ? (
                                                                            <TextBox
                                                                              key={
                                                                                idx
                                                                              }
                                                                              setData={
                                                                                setData
                                                                              }
                                                                              data={
                                                                                data
                                                                              }
                                                                              idx={
                                                                                idx
                                                                              }
                                                                              idx2={
                                                                                idx2
                                                                              }
                                                                              idx3={
                                                                                idx3
                                                                              }
                                                                            />
                                                                          ) : el.optiontype ===
                                                                            "CheckBox" ? (
                                                                            <CheckBox
                                                                              key={
                                                                                idx
                                                                              }
                                                                              setData={
                                                                                setData
                                                                              }
                                                                              data={
                                                                                data
                                                                              }
                                                                              idx={
                                                                                idx
                                                                              }
                                                                              idx2={
                                                                                idx2
                                                                              }
                                                                              idx3={
                                                                                idx3
                                                                              }
                                                                            />
                                                                          ) : (
                                                                            <DateTime
                                                                              key={
                                                                                idx
                                                                              }
                                                                              setData={
                                                                                setData
                                                                              }
                                                                              data={
                                                                                data
                                                                              }
                                                                              idx={
                                                                                idx
                                                                              }
                                                                              idx2={
                                                                                idx2
                                                                              }
                                                                              idx3={
                                                                                idx3
                                                                              }
                                                                            />
                                                                          )}
                                                                        </label>
                                                                      </li>
                                                                    </ul>
                                                                  );
                                                                }
                                                              )}
                                                          </tr>
                                                        </tbody>
                                                      </table>
                                                    </div>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table>
                                          </div>
                                        );
                                      }
                                    })}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      ) : (
                        // <LoaderBar />
                        <h2>No Checklist Found For Pattern Check!</h2>
                      )}
                    </table>
                  </div>

                  <div className="col-md-12  ">
                    <ul className="list-inline m-0 float-right">
                      <li className="list-inline-item mr-5">
                        <div className="d-flex align-items-center">
                          <div className="form-check pr-3  d-flex align-items-center">
                            <input
                              className="form-check-input pr-3"
                              style={{
                                transform: "scale(1.5)",
                                accentColor: "green",
                              }}
                              type="radio"
                              name="flexRadioPass"
                              id="flexRadioPass"
                              onChange={(e) => {
                                handelChangeIsFinalCheckBox(e);
                              }}
                              checked={passFail === 1 ? true : false}
                            />
                            <label
                              className="form-check-label pl-3"
                              style={{
                                fontSize: "20px",
                              }}
                              for="flexRadioPass"
                            >
                              Pass
                            </label>
                          </div>
                          <div className="form-check d-flex align-items-center">
                            <input
                              className="form-check-input pr-3"
                              style={{
                                transform: "scale(1.5)",
                                accentColor: "red",
                              }}
                              type="radio"
                              name="flexRadioFail"
                              id="flexRadioFail"
                              onChange={(e) => {
                                handelChangeIsFinalCheckBox(e);
                              }}
                              checked={passFail === 0 ? true : false}
                            />
                            <label
                              className="form-check-label  pl-3 "
                              style={{
                                fontSize: "20px",
                              }}
                              for="flexRadioFail"
                            >
                              Fail
                            </label>
                          </div>
                        </div>
                      </li>
                      <li className="list-inline-item ">
                        <button
                          style={{ borderRadius: "4px" }}
                          type="button"
                          className="btn btn-primary"
                          onClick={(e) => {
                            setIsSubmitDisabled(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisabled}
                        >
                          <i className="fa fa-save pr-2"> </i>
                          Submit
                        </button>
                      </li>
                    </ul>
                  </div>
                </>
                <br />
              </TabPanel>
            )}
            <TabPanel
              overflowY="hidden"
              value={value}
              index={1}
              dir={theme.direction}
            >
              {/* <h5 className="mt-2 mb-2">Pattern View</h5> */}
              <PatternView Id={Id} />
            </TabPanel>
          </div>
        </div>
      </div>
    </Fragment>
  );
}

export default CostingPatternCheck;
