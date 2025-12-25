import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { LineOutlined } from "@ant-design/icons";
// require("./Customstyles.css");

function PPMeetingStatusList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);

  const [status, setStatus] = useState([]);

  const [selectedStatus, setSelectedStatus] = useState({
    label: "",
    value: "",
  });

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (style) => {
    var season = selectedSeason.value ? selectedSeason.value : 0;

    instance
      .post(
        `Common/getLineFromDashboardAfterToday/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(style)}`
      )
      .then((res) => {
        debugger;
        // setSelectedLine({ label: res.data.res[0], value: res.data.res[0] });
        if (res.data.res.length > 0) {
          setLineOption(res.data.res);
          setSelectedLine({
            label: res.data.res[0] ? res.data.res[0].label : "",
            value: res.data.res[0] ? res.data.res[0].value : "",
          });
        } else {
          toast.error("No line found.!!!");
        }
      });
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  const postAllData = () => {
    debugger;
    var masterData = {};

    const buyer = selectedBuyer.value;
    const season = selectedSeason.value;
    const style = selectedStyle.value;
    const line = selectedLine.label;
    const status = selectedStatus.label;

    if (fromdate && buyer && season && style && line && status) {
      masterData.id = 0;
      masterData.buyerid = buyer;
      masterData.seasonid = season;
      masterData.styleid = style;
      masterData.lineid = line;
      masterData.status = status;
      masterData.date = fromdate ? fromdate : "";

      const master = { ...masterData, ...globalValue };

      instance
        .post("Grn/CreateUpdatePPMeetingStatus", JSON.stringify(master))
        .then((res) => {
          var masterId = res.data.res;
          if (masterId) {
            toast.success("Successfully saved");
            resetForm();
            // setTimeout(function () {
            //   loadDataList(0, 0, 0, 0, 0, 0);
            // }, 800);
          }
        });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    // e.preventDefault();
    setFromDate("");
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setLineOption([]);
    setSelectedLine({ label: "", value: "" });
    setStatus([]);
    setSelectedStatus({ label: "", value: "" });
    loadBuyerOptions();
    loadDataList(0, 0, 0, 0, 0, 0);
  };

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      isCheck: 0,
      ...globalValue,
    };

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
                  .post(
                    "Grn/DeletePP_Meeting_Master",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      loadDataList(0, 0, 0, 0, 0, 0);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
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

  useEffect(() => {
    loadDataList(0, 0, 0, 0, 0, 0);
    loadBuyerOptions();
    GetUserDeletepermission();

    getPolyDate();
  }, [page]);

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setFromDate(today);
    // setCurrentDate(today);
  };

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

  const handleEdit = (row) => {
    // const win = window.open(
    //   "/store/pp-meeting-status/meeting-status-edit/" + row.id
    //   //"_blank"
    // );
    // win.focus();

    history.push("/store/pp-meeting-status/meeting-status-edit/" + row.id);
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async (byr, sgn, styl, line, status, fromdate) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = byr ? byr : 0;
    var param2 = sgn ? sgn : 0;
    var param3 = styl ? styl : 0;
    var param4 = line ? line : 0;
    var param5 = status ? status : 0;
    var param6 = fromdate ? fromdate : 0;

    await instance

      .post(
        "Grn/PP_Meeting_Status_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        debugger;
        setData(res.data.res);
        console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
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
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const countPerPage = 15;

  // const Search = (e) => {
  //     var param = $("#search").val() === undefined ? 0 : $("#search").val();
  //     e.preventDefault();
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };

  //     instance
  //         .post("RequirementSheet/Str_RequirementSheet_Grid_new/?param1=" + param, data)
  //         .then((res) => {
  //             setData(res.data.res);

  //         })
  //         .catch((err) => {
  //             setData({});
  //         });
  // };

  const columns = [
    // { name: "SL", cell: (row, index) => index + 1 },
    {
      name: "PP Meeting Date",
      selector: "ppMeetingDate",
      // width: "100px",
      sortable: true,
    },

    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Line",
      selector: "lineName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Status",
      selector: "status",
      sortable: true,
      wrap: true,
    },

    {
      name: "Action",
      width: "250px",
      grow: 3,
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {/* <button
              className="btn btn-info rounded-0"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button> */}

            <button
              className="btn btn-success m-0 rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button>
            {isdeletePermit === true && (
              <button
                className="btn btn-danger m-0 rounded-0"
                onClick={() => handleDelete(row)}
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
      ),
      grow: 3,
    },
  ];

  const AddNew = () => {
    history.push("/store/pp-meeting-status/meeting-status-create");
  };

  return (
    <>
      <div>
        {/* <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div> */}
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
                        PP Meeting Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        // defaultValue={fromdate}
                        value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                          //   loadDataList(0, 0, 0, e.target.value, 0);
                          //   loadReqOptions(e.target.value);
                          //   loadReqOptions(e.target.value);
                          //   setSelectedReq({ label: "", value: 0 });
                          //   setSelectedBuyer({ label: "", value: 0 });
                          //   setSelectedSeason({ label: "", value: 0 });
                          //   setSelectedStyle({ label: "", value: 0 });
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setLineOption([]);
                              setSelectedLine({ label: "", value: "" });
                              setStatus([]);
                              setSelectedStatus({ label: "", value: "" });
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeSeason(e.value);

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setLineOption([]);
                                setSelectedLine({ label: "", value: "" });
                                setStatus([]);
                                setSelectedStatus({ label: "", value: "" });
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Style :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });

                                setLineOption([]);
                                setSelectedLine({ label: "", value: "" });
                                setStatus([]);
                                setSelectedStatus({ label: "", value: "" });
                                handleChangeStyle(e.value);

                                setStatus([]);
                                setSelectedStatus({ label: "", value: "" });
                                setStatus([
                                  {
                                    label: "Done",
                                    value: "Done",
                                  },
                                  {
                                    label: "Not Done",
                                    value: "Not Done",
                                  },
                                ]);
                              }}
                              value={{
                                value: selectedStyle.value,
                                label: selectedStyle.label,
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
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Line :
                      </label>
                      <div className="col-md-8">
                        <textarea
                          readOnly
                          id="textarea"
                          name="w3review"
                          rows="4"
                          style={{ width: "100%" }}
                          value={selectedLine.label}
                          // onChange={(e) => {
                          //   setSetCustomSample(e.target.value);
                          // }}
                          // defaultValue={
                          //   checkedValue
                          //     ? checkedValue.map((data) => {
                          //         return `${data}`;
                          //       })
                          //     : ""
                          // }
                        ></textarea>
                        {/* <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={lineOption}
                              onChange={(e) => {
                                setSelectedLine({
                                  label: e.label,
                                  value: e.value,
                                });

                                setStatus([]);
                                setSelectedStatus({ label: "", value: "" });
                                setStatus([
                                  {
                                    label: "Done",
                                    value: "Done",
                                  },
                                  {
                                    label: "Not Done",
                                    value: "Not Done",
                                  },
                                ]);
                              }}
                              value={{
                                value: selectedLine.value,
                                label: selectedLine.label,
                              }}
                            />
                          )}
                          ref={register}
                        /> */}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Status:</label>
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
                            options={status}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedStatus({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedStatus.value,
                              label: selectedStatus.label,
                            }}
                          />
                        )}
                        name="status"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-3">
                  <button
                    id="btnAddNew"
                    className="btn btn-primary"
                    type="button"
                    onClick={postAllData}
                  >
                    <i className="fa fa-save"></i> Save
                  </button>
                  <button
                    id="btnreset"
                    className="btn btn-danger"
                    type="button"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"></i> Reset
                  </button>
                </div>
                <div className="col-md-3">
                  <button
                    id="btnAddNew"
                    className="btn btn-primary"
                    type="button"
                    onClick={() => {
                      loadDataList(
                        selectedBuyer.value ? selectedBuyer.value : 0,
                        selectedSeason.value ? selectedSeason.value : 0,
                        selectedStyle.value ? selectedStyle.value : 0,
                        0,
                        // selectedLine.value ? selectedLine.value : 0,
                        selectedStatus.label ? selectedStatus.label : 0,
                        fromdate ? fromdate : 0
                      );
                    }}
                  >
                    <i className="fa fa-search"></i> Find
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <br />
        <div className="tab-content">
          {/* {checkLengthForData > 0 ? ( */}
          <DataTable
            title="PP Meeting Status List"
            columns={columns}
            data={data.items}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={data.totalCount}
            paginationPerPage={countPerPage}
            // touchScrollEnabled={true}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            //noHeader={true}
          />
          {/* ) : (
            <h1
              className="control-label text-center bg bg-info"
              style={{
                fontSize: "30px",
                padding: "15px",
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              Please select to your Buyer and Season !!
            </h1>
          )} */}
          <br />
        </div>
      </div>
    </>
  );
}
export default PPMeetingStatusList;
