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

function StockProcessList() {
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
  const [stockTypeOption, setStockTypeOption] = useState([
    { label: "Reguler", value: 0 },
    { label: "Delivery Return", value: 1 },
  ]);
  const [selectedStockType, setSelectedStockType] = useState({
    label: "",
    value: 0,
  });
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);

  const loadReqOptions = (date) => {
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
    loadDataList(
      encodeURIComponent(selectedReq.value ? selectedReq.value : "0"),
      encodeURIComponent(selectedBuyer.value ? selectedBuyer.value : "0"),
      encodeURIComponent(selectedSeason.value ? selectedSeason.value : "0"),
      encodeURIComponent(selectedStyle.value ? selectedStyle.value : "0"),
      encodeURIComponent(
        selectedStockType.label ? selectedStockType.label : "0"
      )
    );
    // loadDataList(0, 0, 0, 0, 0);
    loadBuyerOptions();
    loadReqOptions();
  }, [page]);

  //   const process_Stock = (row) => {
  // debugger
  //     if(row.balanceQty>0 && row.needToIssue==0 &&  row.needToProduce ==0){
  //       instance
  //       .post(`processstock/process_stock_byReqId/${encodeURIComponent(row.id.toString())}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(globalValue.adloginid)}`)

  //       .then((res) => {
  //         var result = res.data.res
  //         if( result.label ==  'Processed Successfully'){
  //           toast.success("Stock Process Successfull")
  //         }
  //       });

  //     } else if(row.needToIssue != 0 &&  row.needToProduce != 0){
  //       toast.error(`You have Pending Issue WIP- ${row.needToIssue} & Production WIP- ${row.needToProduce}`)
  //     }else if(row.needToIssue =! 0 &&  row.needToProduce == 0){
  //       toast.error(`You have Pending Issue WIP- ${row.needToIssue}`)
  //     }else{
  //       toast.error(`You have Pending  Production WIP- ${row.needToProduce}`)
  //     }

  //   };

  const process_Stock = (row) => {
    if (row.balanceQty > 0 && row.needToIssue == 0 && row.needToProduce == 0) {
      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <h1>Are you sure?</h1>
              <p>You want to Process this stock?</p>
              <button className="btn btn-danger" onClick={onClose}>
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  //initially : controller = process_stock_byReqId
                  var controller = "";
                  if (row.stocktype.toString() === "Reguler") {
                    controller = "process_stock_byReqId";
                  } else {
                    controller = "process_delivery_return_stock_byReqId";
                  }
                  instance
                    .post(
                      `processstock/${controller}/${encodeURIComponent(
                        row.id.toString()
                      )}/${encodeURIComponent(
                        globalValue.userid
                      )}/${encodeURIComponent(globalValue.adloginid)}`
                    )
                    .then((res) => {
                      var result = res.data.res;

                      if (result[0].label == "Processed Successfully") {
                        toast.success("Stock Process Successfull");
                        loadDataList(0, 0, 0, 0, 0);
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();
                }}
              >
                Yes, Process it!
              </button>
            </div>
          );
        },
      });
    } else if (row.needToIssue != 0 && row.needToProduce != 0) {
      toast.error(
        `You have Pending Issue WIP- ${row.needToIssue} & Production WIP- ${row.needToProduce}`
      );
    } else if ((row.needToIssue = !0 && row.needToProduce == 0)) {
      toast.error(`You have Pending Issue WIP- ${row.needToIssue}`);
    } else {
      toast.error(`You have Pending  Production WIP- ${row.needToProduce}`);
    }
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const countPerPage = 15;

  const loadDataList = async (reqId, byr, sgn, styl, stktp) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = reqId == (undefined || "" || null) ? 0 : reqId;
    var param2 = byr == (undefined || "" || null) ? 0 : byr;
    var param3 = sgn == (undefined || "" || null) ? 0 : sgn;
    var param4 = styl == (undefined || "" || null) ? 0 : styl;
    var param5 = stktp == (undefined || "" || null) ? 0 : stktp;

    await instance
      .post(
        "processstock/Smp_Stock_Procss_list/?param1=" +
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

  const columns = [
    {
      name: "Action",
      width: "150px",
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-info"
              onClick={() => process_Stock(row)}
              type="button"
              disabled={row.qty == row.deliveryqty ? true : false}
            >
              <i
                className="fa fa-history"
                aria-hidden="true"
                style={{
                  fontSize: "20px",
                  color:
                    row.balanceQty > 0 &&
                    row.needToIssue == 0 &&
                    row.needToProduce == 0
                      ? "blue"
                      : "red",
                  paddingRight: "13px",
                }}
              ></i>
              Process
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "Stock Type",
      selector: "stocktype",
      sortable: true,
      wrap: true,
    },
    {
      name: "Req No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Req. Date",
    //   selector: "deliveryreqdate",
    //   title: "Req. Date",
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
    { name: "Style/Article", selector: "style", sortable: true, wrap: true },
    {
      name: "Smp Type",
      selector: "sampletype",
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
      name: "Smp Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
    },
    {
      name: "Prod Qty",
      selector: "productionQty",
      sortable: true,
      wrap: true,
    },
    {
      name: "Prod WIP",
      selector: "needToProduce",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Del req qty",
    //   selector: "deliveryqty",
    //   sortable: true,
    //   wrap: true,
    // },
    {
      name: "Deli. qty",
      selector: "issueQty",
      sortable: true,
      wrap: true,
    },
    {
      name: "Issue WIP",
      selector: "needToIssue",
      sortable: true,
      wrap: true,
    },
    {
      name: "Balance",
      selector: "balanceQty",
      sortable: true,
      wrap: true,
    },
  ];

  const AddNew = () => {
    history.push("/sample/process-stock-opening");
  };

  return (
    <>
      <ToastLoad />
      <div className="col-md-2 p-0" style={{ marginTop: "-18px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Opening Stock Process
        </button>
      </div>

      <div className="card mb-0">
        <div
          className="form-row card-body p-0 pt-2 rounded"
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
                        setSelectedBuyer({ label: "", value: 0 });
                        setSelectedSeason({ label: "", value: 0 });
                        setSeasonOption([]);
                        setSelectedStyle({ label: "", value: 0 });
                        setStyleOption([]);

                        // handleChangeBuyer(e.value);
                        setSelectedReq({
                          label: e.label,
                          value: e.value,
                        });

                        setSelectedBuyer({ label: "", value: 0 });
                        setSelectedSeason({ label: "", value: 0 });
                        setSelectedStyle({ label: "", value: 0 });
                        setSelectedStockType({ label: "", value: 0 });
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

                        setSelectedStockType({ label: "", value: 0 });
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
                          setSelectedStockType({ label: "", value: 0 });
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
                          setSelectedStockType({ label: "", value: 0 });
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
                onClick={(e) => {
                  loadDataList(
                    encodeURIComponent(
                      selectedReq.value ? selectedReq.value : "0"
                    ),
                    encodeURIComponent(
                      selectedBuyer.value ? selectedBuyer.value : "0"
                    ),
                    encodeURIComponent(
                      selectedSeason.value ? selectedSeason.value : "0"
                    ),
                    encodeURIComponent(
                      selectedStyle.value ? selectedStyle.value : "0"
                    ),
                    encodeURIComponent(
                      selectedStockType.label ? selectedStockType.label : "0"
                    )
                  );
                }}
              >
                <i className="fa fa-search"></i> Find
              </button>
              <button
                className="btn btn-danger rounded"
                onClick={() => {
                  setSelectedReq({ label: "", value: 0 });
                  setSelectedBuyer({ label: "", value: 0 });
                  setSelectedSeason({ label: "", value: 0 });
                  setSelectedStyle({ label: "", value: 0 });
                  setSelectedStockType({ label: "", value: 0 });
                  setFromDate("");
                  window.location.reload();
                }}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: "5px" }} />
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
          <LoaderBar />
          // <h1
          //   className="control-label text-center bg bg-info"
          //   style={{
          //     fontSize: "30px",
          //     padding: "15px",
          //     color: "#fff",
          //     fontWeight: "bold",
          //   }}
          // >
          //   Please select to your Buyer and Season !!
          // </h1>
        )}
        <br />
      </div>
    </>
  );
}
export default StockProcessList;
