import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
// require("./Customstyles.css");

function SampleJobList() {
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState([]);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [fromdate, setFromDate] = useState();

  const loadReqOptions = () => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`SamplePlanning/get_sample_jobno`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("SamplePlanning/get_sample_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });

    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
    // setCurrentDate(today);
  };

  const [page, setPage] = useState(1);

  const handleDelete = (row) => {
    debugger;
    var finaldata = {
      id: row.id,
      isCheck: 0,
      ...globalValue,
    };

    if (row.createdby === parseInt(globalValue.userid)) {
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
                      "SamplePlanning/DeleteSamplJob",
                      JSON.stringify(finaldata)
                    )
                    .then((res) => {
                      if (res) {
                        toast.success("SuccessFully Deleted");
                        loadJobs();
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
    } else {
      toast.error("You did not create the Job");
    }
  };

  useEffect(() => {
    loadJobs(0, 0, 0, 0, 0);
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
    getPolyDate();
  }, [page]);

  const resetForm = () => {
    loadJobs(0, 0, 0, 0, 0);
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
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
    const win = window.open("/#/sample/planning/jobs-edit/" + row.id, "_blank");
    win.focus();
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  // const loadDataList = async (byr,sgn,styl) => {
  //     debugger
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };
  //     await instance .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + byr + "&param2=" + sgn+ "&param3=" + styl + "&param4=" +globalValue.userid, data )
  //         .then((res) => {
  //             setData(res.data.res);
  //             console.log("respondes"+res.data.res)
  //             setCheckLengthForData(res.data.res?res.data.res.length:0);
  //         }) .catch((err) => { setData({}); });
  // };

  const loadJobs = async (byr, sgn, styl, date, reqId) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = date === undefined ? 0 : date;
    var param2 = reqId === undefined ? 0 : reqId;
    var param3 = byr === undefined ? 0 : byr;
    var param4 = sgn === undefined ? 0 : sgn;
    var param5 = styl === undefined ? 0 : styl;

    await instance

      .post(
        "SamplePlanning/sampleJobList/?param1=" +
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
    {
      name: "SL",
      grow: 1,
      wrap: true,
      cell: (row, index) => (page - 1) * countPerPage + index + 1,
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 3 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 3 },

    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Total Pcs",
      selector: "totalpcs",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Manpower",
      selector: "manpower",
      sortable: true,
      wrap: true,
      grow: 2,
    },

    {
      name: "Work Hour",
      selector: "workinghour",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Total Hour",
      selector: "totalhour",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Efficiency",
      selector: "efficiency",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Proposed Date",
      selector: "proposeDate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Action",
      width: "150px",
      grow: 3,
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              disabled={row.isplanned > 0 ? true : false}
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
                disabled={row.isplanned > 0 ? true : false}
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
    },
  ];

  const AddNew = () => {
    history.push("/sample/planning/jobs-create");
  };

  return (
    <>
      <ToastLoad />
      <div className="col-md-2 p-0" style={{ marginTop: "-15px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <div className="card mb-2">
        <div>
          <div
            className="card-body p-0 m-0 pt-2"
            style={{ backgroundColor: "#b6e2b6" }}
          >
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Req No:</label>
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
                          options={reqOption}
                          onChange={(e) => {
                            // handleChangeBuyer(e.value);
                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
                            loadJobs(0, 0, 0, fromdate, e.value);
                            setSelectedBuyer({ label: "", value: 0 });
                            setSelectedSeason({ label: "", value: 0 });
                            setSelectedStyle({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedReq.value,
                            label: selectedReq.label,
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

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                            loadJobs(
                              e.value,
                              0,
                              0,
                              fromdate,
                              selectedReq.value
                            );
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season:</label>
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
                              loadJobs(
                                selectedBuyer.value,
                                e.value,
                                0,
                                fromdate,
                                selectedReq.value
                              );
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style :</label>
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
                              loadJobs(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e.value,
                                fromdate,
                                selectedReq.value
                              );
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

              <div className="form-group col-md-4">
                <div className="pull-right">
                  <button
                    type="button"
                    className="btn btn-danger rounded"
                    onClick={resetForm}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    <i className="fa fa-repeat"> </i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="tab-content">
        {checkLengthForData > 0 ? (
          <DataTable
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
            noHeader={true}
          />
        ) : (
          <LoaderBar />
        )}
        <br />
      </div>
    </>
  );
}
export default SampleJobList;
