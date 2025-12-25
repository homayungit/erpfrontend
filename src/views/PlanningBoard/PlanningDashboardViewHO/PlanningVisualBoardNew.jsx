import React, { useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import {  useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
require("../PlanningVisualBoard/PlanningVisualBoard.css");


function PlanningVisualBoardNew() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { StartDate, EndDate } = useParams();
  const [isShow, setTIsShow] = useState(false);
  const [isToasterShow, setIsToasterShow] = useState(false);

  const [buyerOption, setBuyerOption] = useState();

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);

  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

 
  
  const [fromdate, setFromDate] = useState(StartDate);
  const [todate, setToDate] = useState(EndDate);

  // const [selectedBuyer, setSelectedBuyer] = useState({
  //   label: "Decathlon",
  //   value: 26,
  // });
  // const [selectedSeason, setSelectedSeason] = useState({
  //   label: "AW-24",
  //   value: 1249,
  // });
  // const [fromdate, setFromDate] = useState("2024-11-01");
  // const [todate, setToDate] = useState("2024-11-30");

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [buyDateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: 0,
  });

  const [tableData, setTableData] = useState(null);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadYear = () => {
    instance.post(`Common/GetYear`).then((res) => setYearOption(res.data.res));
  };

  const loadSeason = (buyer, val) => {
    instance
      .post(
        `Common/Get_Buyer_Season_By_Year/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        var result = res.data.res;
        result.forEach((element) => {
          element.label = element.valueString
            ? element.valueString
            : element.label;
        });
        setSeasonOption(result);
      });
  };

  const handleChangeSeason = (season, buydate) => {
    setSelectedStyle({ label: "", value: 0 });
    instance
      .post(
        `Common/get_order_style_by_buyer_year_season/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedYear.label)}/${encodeURIComponent(
          season
        )}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    loadFromdateTodate();
    loadYear();
  }, []);

  const handelChangeFromDate = (e) => {
    if (todate < e.target.value && todate) {
      toast.warn("To Date Cannot be less then From Date");
      setFromDate("");
    } else {
      setFromDate(e.target.value);
      setTableData(null);
      setIsToasterShow(false);
    }
  };

  const handelChangeToDate = (e) => {
    if (fromdate > e.target.value && fromdate) {
      toast.warn("From Date Cannot be grater then To Date");
      setToDate("");
    } else {
      setToDate(e.target.value);
      setTableData(null);
      setIsToasterShow(false);
    }
  };

  const resetAll = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedYear({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setFromDate("");
    setToDate("");
    loadFromdateTodate();
    setTIsShow(false);
    setIsToasterShow(false);
    setTableData(null);
  };

  const loadData = async () => {
    setTIsShow(false);
    setIsToasterShow(true);
    setTableData(null);
    if (selectedBuyer.value && selectedSeason.value && fromdate && todate) {
      await instance
        .post(
          `PlanningDashboard/get_planning_visual_board/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.value ? selectedStyle.value : "0"
          )}/${encodeURIComponent(
            selectedBuyDate.label ? selectedBuyDate.label : "0"
          )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(todate)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setTIsShow(true);
          

            result.forEach((element) => {
              if (element.details_json) {
                element.details_json = JSON.parse(element.details_json);
                element.details_json =fillDateGaps(element?.details_json)
              

                var Check = 0;
                var cumOrder = element.PrevOrderQty+element.PrevForecastQty;
                var prodOrder = element.PrevProductionQty;

                var Material = 0;
                
                element.details_json.forEach((elem) => {
                  cumOrder = elem.OrderQty + cumOrder + elem.ForecastQty;
                  elem.CumOrderForeQty = cumOrder;

                  prodOrder = elem.CumProductionQty + prodOrder;
                  elem.CumProductionQty = prodOrder;

                  elem.CumTotalMaterialQty = elem.TotalMaterialQty + Material;


                  Check = Check + elem.PlanQty;
                  if (element.AvailableQty >= Check) {
                    elem.Check = 1;
                  }
                });

                  element.details_json.forEach((elem,idx) => {

                    const nextElem = element.details_json[idx + 2];
                    elem.Balance = elem.CumProductionQty - (nextElem ? nextElem.CumOrderForeQty : 0);
                  
                  });
              }
            });
            setTableData(result);
            console.log(result);
          } else {
            setTIsShow(false);
            setIsToasterShow(false);
          }
        })
        .catch((error) => {
          setTIsShow(false);
          setIsToasterShow(false);

          console.log(error);
        });
    } else {
      toast.error("Please Select All Required Fields...!");
    }
  };


  const fillDateGaps=(elements)=> {
    if (!Array.isArray(elements) || elements.length === 0) {
        return [];
    }

    // Sort elements by Shipdate
    elements.sort((a, b) => new Date(a.Shipdate) - new Date(b.Shipdate));

    // Generate dates between two given dates
    const generateDates = (startDate, endDate) => {
        const dates = [];
        let currentDate = new Date(startDate);
        while (currentDate <= endDate) {
            dates.push(new Date(currentDate));
            currentDate.setDate(currentDate.getDate() + 1);
        }
        return dates;
    };

    const filledElements = [];

    // Fill missing dates before the first Shipdate
    if (new Date(fromdate) < new Date(elements[0].Shipdate)) {
        const endDate = new Date(elements[0].Shipdate);
        endDate.setDate(endDate.getDate() - 1);

        generateDates(new Date(fromdate), endDate).forEach(date => {
            filledElements.push({
                Shipdate: date.toISOString().split("T")[0],
                OrderQty: 0,
                PlanQty: 0,
                ProductionQty: 0,
                CumProductionQty: 0,
                ForecastQty: 0,
                TotalMaterialQty: 0
            });
        });
    }

    // Fill gaps between existing elements
    elements.forEach((element, i) => {
        filledElements.push(element);

        if (i < elements.length - 1) {
            const currentShipDate = new Date(element.Shipdate);
            const nextShipDate = new Date(elements[i + 1].Shipdate);

            if (nextShipDate > currentShipDate) {
                generateDates(currentShipDate, nextShipDate)
                    .slice(1, -1)
                    .forEach(date => {
                        filledElements.push({
                            Shipdate: date.toISOString().split("T")[0],
                            OrderQty: 0,
                            PlanQty: 0,
                            ProductionQty: 0,
                            CumProductionQty: 0,
                            ForecastQty: 0,
                            TotalMaterialQty: 0
                        });
                    });
            }
        }
    });

    // Fill missing dates after the last Shipdate
    const lastElementDate = new Date(elements[elements.length - 1].Shipdate);
    if (lastElementDate < new Date(todate)) {
        const startDate = new Date(lastElementDate);
        startDate.setDate(startDate.getDate() + 1);

        generateDates(startDate, new Date(todate)).forEach(date => {
            filledElements.push({
                Shipdate: date.toISOString().split("T")[0],
                OrderQty: 0,
                PlanQty: 0,
                ProductionQty: 0,
                CumProductionQty: 0,
                ForecastQty: 0,
                TotalMaterialQty: 0
            });
        });
    }

    return filledElements;
}


  const groupedData =
    tableData &&
    tableData.reduce((acc, curr) => {
      if (!acc[curr.StyleName]) {
        acc[curr.StyleName] = [];
      }
      acc[curr.StyleName].push(curr);
      return acc;
    }, {});

  const loadFromdateTodate = () => {
    return instance.post(`PlanningDashboard/GetFromDateTodate`).then((res) => {
      var result = JSON.parse(res.data.res);
      // console.log(result);
      setFromDate(result[0].FromDate);
      setToDate(result[0].Todate);
    });
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div
            className="card-body"
            style={{
              backgroundColor: "#b6e2b6",
              paddingTop: "0px",
              paddingBottom: "initial",
              marginTop: "-15px",
            }}
          >
            <div className="form-row pt-2">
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
                              zIndex: 99999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            setSelectedSeason({ label: "", value: 0 });
                            setSeasonOption([]);
                            setSelectedYear({ label: "", value: 0 });
                            setSelectedStyle({ label: "", value: 0 });
                            setStyleOption([]);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setTableData(null);
                            setIsToasterShow(false);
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
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label  required">Year:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedSeason({ label: "", value: 0 });
                            setSeasonOption([]);
                            setSelectedStyle({ label: "", value: 0 });
                            setStyleOption([]);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            loadSeason(selectedBuyer.value, e.label);
                            setTableData(null);
                            setIsToasterShow(false);
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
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
                    <label className="col-md-4  control-label  required">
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
                                zIndex: 99999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedStyle({ label: "", value: 0 });
                              setStyleOption([]);

                              handleChangeSeason(e.value);
                              setTableData(null);
                              setIsToasterShow(false);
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
                                zIndex: 99999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              setTableData(null);
                              setIsToasterShow(false);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label
                      style={{ paddingTop: "10px" }}
                      className="control-label required"
                    >
                      From Date:{""}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdate}
                      onChange={handelChangeFromDate}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label
                      style={{ paddingTop: "10px" }}
                      className="control-label required"
                    >
                      To Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todate}
                      onChange={handelChangeToDate}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-6">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      loadData();
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={() => {
                      resetAll();
                    }}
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
        {isShow && tableData ? (
          <>
            <form autoComplete="off">
              <div
                style={{
                  width: "100%",
                  height: "650px",
                  overflow: "auto",
                  border: "1px solid black",
                  marginTop: "-10px",
                }}
                className="fixTableHead"
              >
                {/* <pre>{JSON.stringify(tableData, null, 2)}</pre> */}
                <table className="table table-bordered table-hover mytable">
                  <thead
                    style={{
                      position: "sticky",
                      top: 0,
                      borderTop: "1px solid #911191",
                      zIndex: 9999,
                    }}
                  >
                    <tr style={{ textAlign: "center" }} key={1}>
                      {tableData && tableData[0] ? (
                        <>
                          <th
                            className=" first-col"
                            key={1}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>Style</b>
                            </h5>
                          </th>
                          <th
                            className=" second-col "
                            key={3}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>Model</b>
                            </h5>
                          </th>
                          <th
                            className=" third-col"
                            key={2}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>Part</b>
                            </h5>
                          </th>

                          <th
                            className=" fourth-col"
                            key={3}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>Order Qty</b>
                            </h5>
                          </th>
                          <th
                            className=" fifth-col"
                            key={4}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>Plan Qty</b>
                            </h5>
                          </th>
                          <th
                            className=" sixth-col"
                            key={5}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>Production Qty</b>
                            </h5>
                          </th>
                          <th
                            className=" seventh-col"
                            key={6}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>Shipment Qty</b>
                            </h5>
                          </th>
                          <th
                            className=" eighth-col"
                            key={7}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}>
                                {" "}
                                Aval. Material Qty
                              </b>
                            </h5>
                          </th>
                          <th
                            className="ninth-col"
                            key={8}
                            rowSpan={3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#0984e3",
                              color: "white",
                              position: "sticky !important",
                              top: "0px !important",
                            }}
                          >
                            <h5 className="lineclass">
                              {" "}
                              <b style={{ color: "white" }}> Selection Qty</b>
                            </h5>
                          </th>
                        </>
                      ) : null}
                      {tableData && tableData[0] ? (
                        <>
                        <th
                          className=" tenth-col "
                          key={4}
                          rowSpan={3}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "#0984e3",
                            color: "white",
                            position: "sticky !important",
                            top: "0px !important",
                          }}
                        >
                          <h5 className="lineclass">
                            {" "}
                            <b
                              style={{ whiteSpace: "nowrap", color: "white" }}
                            ></b>
                          </h5>
                        </th>
                          <th
                          className=" eleventh-col "
                          key={4}
                          rowSpan={3}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "#0984e3",
                            color: "white",
                            position: "sticky !important",
                            top: "0px !important",
                          }}
                        >
                          <h5 className="lineclass">
                            {" "}
                            <b
                              style={{ whiteSpace: "nowrap", color: "white" , writingMode:"vertical-lr"}}
                            >Prev Total</b>
                          </h5>
                        </th>
                        </>
                      ) : null}
                      {tableData &&
                        tableData[0] &&
                        tableData[0].Calender.map((element, idx, arr) => {
                          return (
                            // element.Day == arr[element.Colspan - 3].Day
                            element.Date === element.HasDate && (
                              <th
                                colSpan={element.Colspan}
                                key={idx + 400}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  backgroundColor: "#911191",
                                  color: "white",
                                }}
                              >
                                <h5>
                                  {" "}
                                  <b style={{ color: "white" }}>
                                    {element.DayMonth}
                                  </b>
                                </h5>
                              </th>
                            )
                          );
                        })}
                    </tr>
                    <tr style={{ textAlign: "center" }} key={2}>
                      {tableData &&
                        tableData[0] &&
                        tableData[0].Calender.map((element, idx) => {
                          return (
                            <th
                              key={idx + 1}
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                backgroundColor: "rgb(85 118 218 / 86%)",
                                width: "30px",
                              }}
                            >
                              <h5>
                                {" "}
                                <b>{element.Day}</b>
                              </h5>
                            </th>
                          );
                        })}
                    </tr>
                    <tr style={{ textAlign: "center" }} key={3}>
                      {tableData &&
                        tableData[0] &&
                        tableData[0].Calender.map((element, idx) => {
                          return (
                            <th
                              key={idx + 300}
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                backgroundColor: "rgb(85 118 218 / 86%)",
                                width: "30px",
                              }}
                            >
                              <h5>
                                {" "}
                                <b>{element.DayName}</b>
                              </h5>
                            </th>
                          );
                        })}
                    </tr>
                  </thead>
                  <tbody>
                    {tableData &&
                      Object.keys(groupedData).map((styleName, idx) => {
                        const rows = groupedData[styleName];
                        const rowCount = rows.length; // Number of rows for the same styleName

                        return rows.map((element, rowIdx) => {
                          return (
                            <tr
                              style={{ textAlign: "center" }}
                              key={`${styleName}-${rowIdx}`}
                            >
                              {/* Apply rowspan for the first row of each StyleName group */}
                              {rowIdx === 0 ? (
                                <td
                                  rowSpan={rowCount}
                                  className="first-col"
                                  style={{
                                    zIndex: "1",
                                    background: "white",
                                    color: "black",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {element.StyleName}
                                </td>
                              ) : null}
                              <td
                                className="second-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element.OrderColor}
                              </td>
                              <td
                                className="third-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element.Operation}
                              </td>
                              <td
                                className="fourth-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element.OrderQty}
                              </td>
                              <td
                                className=" fifth-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element.PlanQty}
                              </td>

                              <td
                                className="sixth-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element.ProductionQty}
                              </td>
                              <td
                                className="seventh-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element.ShipOutPcsQty}
                              </td>
                              <td
                                className="eighth-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element.AvailableQty}
                              </td>
                              <td
                                className="ninth-col"
                                style={{
                                  zIndex: "1",
                                  background: "white",
                                  color: "black",
                                  fontWeight: "bold",
                                }}
                              >
                                {element?.SelectionQty
                                  ? element.SelectionQty
                                  : 0}
                              </td>
                              <td
                                className="tenth-col"
                                style={{
                                  padding: 0, // Removes padding inside the parent <td>
                                  zIndex: "1",
                                  background: "white",
                                }}
                              >
                                <table
                                  className="topics"
                                  style={{
                                    border: "1px solid black",
                                    borderCollapse: "collapse",
                                    width: "100%", // Make the internal table fill the parent <td> width
                                    height: "100%", // Make the internal table fill the parent <td> height
                                    textAlign: "center",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Order Qty
                                    </th>
                                  </tr>
                                  {/* ----------------------- */}
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Forecast Qty
                                    </th>
                                  </tr>
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Cmltv Order+Fore.{" "}
                                    </th>
                                  </tr>

                                  {/* ----------------------- */}

                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Plan Qty
                                    </td>
                                  </tr>
                                  {/* --------------------- */}
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Line
                                    </th>
                                  </tr>
                                  {/* --------------------- */}

                                  {/* <tr>
                                <td>Plan Total</td>
                              </tr> */}
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Production Qty
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Cmltv Production{" "}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Material Inhouse{" "}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Cmltv Mat. Inhouse{" "}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      {" "}
                                      Balance
                                    </td>
                                  </tr>
                                </table>
                              </td>
                              <td
                                className="eleventh-col"
                                style={{
                                  padding: 0, // Removes padding inside the parent <td>
                                  zIndex: "1",
                                  background: "white",
                                }}
                              >
                                <table
                                  className="topics"
                                  style={{
                                    border: "1px solid black",
                                    borderCollapse: "collapse",
                                    width: "100%", // Make the internal table fill the parent <td> width
                                    height: "100%", // Make the internal table fill the parent <td> height
                                    textAlign: "center",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                       {element.PrevOrderQty}
                                    </th>
                                  </tr>
                                  {/* ----------------------- */}
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                     {element.PrevForecastQty}
                                    </th>
                                  </tr>
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                   {element.PrevOrderQty+element.PrevForecastQty}
                                    </th>
                                  </tr>

                                  {/* ----------------------- */}

                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                       {element.PrevPlanQty}
                                    </td>
                                  </tr>
                                  {/* --------------------- */}
                                  <tr>
                                    <th
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      
                                    </th>
                                  </tr>
                                  {/* --------------------- */}

                                  {/* <tr>
                                <td>Plan Total</td>
                              </tr> */}
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                        {element.PrevProductionQty}
                                     
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      {element.PrevProductionQty}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                    0
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                     0
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      style={{
                                        color: "black",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      {" "}
                                     0
                                    </td>
                                  </tr>
                                </table>
                              </td>







                              {element &&
                                element.Calender.map((calenderElement, idx) => {
                                  return (
                                    <td
                                      style={{
                                        padding: 0, // Removes padding inside the parent <td>
                                      }}
                                      key={idx}
                                    >
                                      <table
                                        className="topics"
                                        style={{
                                          border: "1px solid black",
                                          borderCollapse: "collapse",
                                          width: "100%", // Fill the parent <td> width
                                          height: "100%", // Fill the parent <td> height
                                          textAlign: "center",
                                        }}
                                      >
                                        {element.details_json &&
                                        element.details_json.some(
                                          (data) =>
                                            calenderElement.Date ===
                                            data.Shipdate
                                        ) ? (
                                          element.details_json.map(
                                            (data, dataIdx) => {
                                              // Check if the calendar date equals the specific day
                                              if (
                                                calenderElement.Date ===
                                                data.Shipdate
                                              ) {
                                                return (
                                                  <React.Fragment key={dataIdx}>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.OrderQty
                                                          ? data?.OrderQty
                                                          : 0}{" "}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.ForecastQty
                                                          ? data?.ForecastQty
                                                          : 0}{" "}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.CumOrderForeQty
                                                          ? data?.CumOrderForeQty
                                                          : 0}{" "}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          backgroundColor:
                                                            data?.PlanQty !== 0
                                                              ? data.Check === 1
                                                                ? "green"
                                                                : "red"
                                                              : null,
                                                          color: "black",
                                                          fontWeight: "bold",
                                                          //color: "white",
                                                        }}
                                                      >
                                                        {data?.PlanQty
                                                          ? data?.PlanQty
                                                          : 0}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.Line
                                                          ? data?.Line
                                                          : 0}{" "}
                                                      </td>
                                                    </tr>
                                                    {/* <tr>
                                                  <td> {PlanTotal}</td>
                                                </tr> */}
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.ProductionQty
                                                          ? data?.ProductionQty
                                                          : 0}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.CumProductionQty
                                                          ? data?.CumProductionQty
                                                          : 0}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.TotalMaterialQty
                                                          ? data?.TotalMaterialQty
                                                          : 0}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.CumTotalMaterialQty
                                                          ? data?.CumTotalMaterialQty
                                                          : 0}
                                                      </td>
                                                    </tr>
                                                    <tr>
                                                      <td
                                                        style={{
                                                          color: "black",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {data?.Balance
                                                          ? data?.Balance
                                                          : 0}
                                                      </td>
                                                    </tr>
                                                  </React.Fragment>
                                                );
                                              }
                                              return null; // Skip rendering if the condition is not met
                                            }
                                          )
                                        ) : (
                                          // Render a placeholder row when no data matches
                                          <>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                               
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                               
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                               
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                               
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                              
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                              
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                                
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                               
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                                
                                              </td>
                                            </tr>
                                            <tr>
                                              <td
                                                style={{
                                                  color: "black",
                                                  fontWeight: "bold",
                                                }}
                                              >
                                               
                                              </td>
                                            </tr>
                                          </>
                                        )}
                                      </table>
                                    </td>
                                  );
                                })}
                              {/* {element &&
                    element.Calender.map((element, idx) => {
                      return (
                        
                        <td>
                          <table style={{ border: '1px solid black', borderCollapse: 'collapse', width: 'auto', textAlign: 'center' }}>
                              <tr>
                                <th>1 </th>
                              </tr>
                              <tr>
                                <td>2</td>
                              </tr>
                              <tr>
                                <td>3</td>
                              </tr>
                              <tr>
                                <td>4</td>
                              </tr>
                            </table>
                            </td>
                             );
                            })}   */}
                            </tr>
                          );
                        });
                      })}

                    {/* <tr>
                  <td rowSpan={4}> sdfsdf</td>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr>

                <tr>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr>
                <tr>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr>
                <tr>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr>
                <tr>
                  <td rowSpan={4}> sdfsdf</td>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr>

                <tr>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr>
                <tr>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr>
                <tr>
                  <td>sfsdf</td>

                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                  <td>sdfsdf</td>
                </tr> */}
                  </tbody>
                </table>
              </div>
            </form>
          </>
        ) : isToasterShow ? (
          <LoaderBar />
        ) : null}
      </div>
    </>
  );
}
export default PlanningVisualBoardNew;
