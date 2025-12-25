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
// require("./Customstyles.css");

function SampleDeliveryReqList() {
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
  const [fromdate, setFromDate] = useState("");

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
      .then((res) => setReqOption(res.data.res));
  };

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
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadDataList(0, 0, 0, 0, 0);
    loadBuyerOptions();
    loadReqOptions();
  }, [page]);

  //   const handleEdit = (row) => {
  //     debugger;
  //     const win = window.open(
  //       "/#/sample/sample-delivery-req-view/" + row.id,
  //       "_blank"
  //     );
  //     win.focus();
  //   };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-delivery-req-view/" + row.id,
    });
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async (byr, sgn, styl, date, reqId) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = date ? date : 0;
    var param2 = reqId === (undefined || "" || null) ? 0 : reqId;
    var param3 = byr === (undefined || "" || null) ? 0 : byr;
    var param4 = sgn === (undefined || "" || null) ? 0 : sgn;
    var param5 = styl === (undefined || "" || null) ? 0 : styl;

    await instance
      .post(
        "sample/GetGridSmpDelivaryReq/?param1=" +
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
        console.log(res.data.res);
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

  const columns = [
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
    },
    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Delivery Date",
    //   selector: "buyerdate",
    //   title: "Buyer Delivery Date",
    //   sortable: true,
    //   wrap: true,
    // },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true },
    { name: "Season", selector: "season", sortable: true, wrap: true },
    { name: "Style", selector: "style", sortable: true, wrap: true },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style/Article",
      selector: "description",
      sortable: true,
      wrap: true,
    },
    {
      name: "Smp Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
    },
    {
      name: "SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
    },
    {
      name: "delivery req qty",
      selector: "deliveryqty",
      sortable: true,
      wrap: true,
    },

    // {
    //   name: "Pattern ?",
    //   // selector: "acceptedstatus",
    //   selector: (rowData) =>
    //     rowData.acceptedstatus == "Yes" ? (
    //       <div
    //         style={{
    //           color: "blue",
    //           fontSize: "15px",
    //           fontWeight: "Bold",
    //           backgroundColor: "rgb(234 228 237)",
    //           padding: "5px 5px 5px 5px",
    //           borderRadius: "4px",
    //           textOverflow: "initial",
    //         }}
    //       >
    //         Done
    //       </div>
    //     ) : (
    //       <div
    //         style={{
    //           color: "Red",
    //           fontSize: "15px",
    //           fontWeight: "Bold",
    //           backgroundColor: "rgb(234 228 237)",
    //           padding: "5px 5px 5px 5px",
    //           borderRadius: "4px",
    //           textOverflow: "initial",
    //         }}
    //       >
    //         Not Done
    //       </div>
    //     ),

    //   grow: 4,
    // },
    // {
    //   name: "Job ?",
    //   // selector: "acceptedstatus",
    //   selector: (rowData) =>
    //     rowData.isjobdone !== 0 ? (
    //       <div
    //         style={{
    //           color: "blue",
    //           fontSize: "15px",
    //           fontWeight: "Bold",
    //           backgroundColor: "rgb(234 228 237)",
    //           padding: "5px 5px 5px 5px",
    //           borderRadius: "4px",
    //           textOverflow: "initial",
    //         }}
    //       >
    //         Done
    //       </div>
    //     ) : (
    //       <div
    //         style={{
    //           color: "Red",
    //           fontSize: "15px",
    //           fontWeight: "Bold",
    //           backgroundColor: "rgb(234 228 237)",
    //           padding: "5px 5px 5px 5px",
    //           borderRadius: "4px",
    //           textOverflow: "initial",
    //         }}
    //       >
    //         Not Done
    //       </div>
    //     ),

    //   grow: 4,
    // },
    {
      name: "Action",
      width: "200px",
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-info "
              onClick={() => handleEdit(row)}
              type="button"
            //disabled={row.qty == row.deliveryqty ? true : false}
            >
              <i
                className="fa fa-location-arrow"
                aria-hidden="true"
                style={{
                  fontSize: "20px",
                  color: row.deliveryqty ? "blue" : "yellow",
                  paddingRight: "13px",
                }}
              ></i>
              delivery req
            </button>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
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
                        value={fromdate}
                        // value={fromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                          loadDataList(0, 0, 0, e.target.value, 0);
                          loadReqOptions(e.target.value);
                          setSelectedReq({ label: "", value: 0 });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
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
                              loadDataList(0, 0, 0, fromdate, e.value);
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
                              loadDataList(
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
                                loadDataList(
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
                                loadDataList(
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
                <div className="form-group col-md-2">
                  <div className="pull-right">
                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        loadDataList(0, 0, 0, 0, 0);
                        setSelectedReq({ label: "", value: 0 });
                        setSelectedBuyer({ label: "", value: 0 });
                        setSelectedSeason({ label: "", value: 0 });
                        setSelectedStyle({ label: "", value: 0 });
                        setFromDate("");
                      }}
                      style={{
                        height: "30px",
                        paddingTop: "5px",
                        borderRadius: "4px",
                      }}
                    >
                      {" "}
                      <i className="fa fa-repeat"> </i> Reset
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
              //title="Sample Requisition List"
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
          )}
          <br />
        </div>
      </div>
    </>
  );
}
export default SampleDeliveryReqList;
