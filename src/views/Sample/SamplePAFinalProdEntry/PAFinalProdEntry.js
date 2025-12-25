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
import LoaderBar from "src/reusable/LoaderBar";
// require("./Customstyles.css");

function PAFinalProdEntry() {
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
    loadBuyerOptions();
    loadReqOptions();
  }, []);
  useEffect(() => {
    loadDataList(0, page);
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
      pathname: "/sample/smp-final-delivery-requisition-view/" + row.id,
    });
  };

  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const loadDataList = async (isReset, pageNo) => {
    if (pageNo == 1) setIsLoading(true);
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate && isReset == 0 ? fromdate : 0;
    var param2 = selectedReq.value && isReset == 0 ? selectedReq.value : 0;
    var param3 = selectedBuyer.value && isReset == 0 ? selectedBuyer.value : 0;
    var param4 =
      selectedSeason.value && isReset == 0 ? selectedSeason.value : 0;
    var param5 = selectedStyle.value && isReset == 0 ? selectedStyle.value : 0;
    debugger;
    await instance
      .post(
        "sample/GetGridFinalSmpDelivaryReq/?param1=" +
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
        setIsLoading(false);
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
      name: "ppc app. qty",
      selector: "deliveryqty",
      sortable: true,
      wrap: true,
    },
    {
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Action",
      width: "200px",
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-primary"
              onClick={() => handleEdit(row)}
              type="button"
              disabled={row.qty == row.deliveryqty ? true : false}
            >
              Req Approve
            </button>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card mb-2">
        <div
          className="card-body form-row p-0 m-0 pt-2"
          style={{ backgroundColor: "#b6e2b6" }}
        >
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
                className="btn btn-info rounded"
                onClick={() => {
                  loadDataList(0, 1);
                }}
                data-toggle="tooltip"
                data-placement="Find"
                title="Find"
              >
                <i className="fa fa-search" />
              </button>
              <button
                className="btn btn-danger rounded"
                onClick={() => {
                  loadDataList(1, 1);
                  setSelectedReq({ label: "", value: 0 });
                  setSelectedBuyer({ label: "", value: 0 });
                  setSelectedSeason({ label: "", value: 0 });
                  setSelectedStyle({ label: "", value: 0 });
                  setFromDate("");
                }}
              >
                {" "}
                <i className="fa fa-repeat" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="tab-content">
        {isLoading ? (
          <LoaderBar />
        ) : data.items.length == 0 ? (
          <div style={{ backgroundColor: "white", padding: "10px" }}>
            No data found !
          </div>
        ) : (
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
        )}
        <br />
      </div>
    </>
  );
}
export default PAFinalProdEntry;
