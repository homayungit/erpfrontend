import React, { useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
import BoardDetails from "../PlanningVisualBoard/BoardDetails";
import BoardSummery from "../PlanningVisualBoard/BoardSummery";
import BoardTotal from "../PlanningVisualBoard/BoardTotal";

//require("../PlanningVisualBoard/PlanningVisualBoard.css");

function PlanningVisualBoard() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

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

  const [fromdate, setFromDate] = useState("");
  const [todate, setToDate] = useState("");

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
  const [selected, setSelected] = useState("Summary");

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
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      fromdate &&
      todate &&
      selected &&
      (selected === "Total" || selectedStyle?.value)
    ) {
      setTIsShow(false);
      setIsToasterShow(true);
      setTableData(null);
      await instance
        .post(
          `PlanningDashboard/get_planning_visual_board/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyle.value ? selectedStyle.value : "0"
          )}/${encodeURIComponent(
            selectedBuyDate.label ? selectedBuyDate.label : "0"
          )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(
            todate
          )}/${encodeURIComponent(selected)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            result.forEach((element) => {
              if (element.details_json) {
                element.details_json = JSON.parse(element.details_json);
                element.details_json = fillDateGaps(element?.details_json);

                var Check = 0;
                var cumOrder = element.PrevOrderQty + element.PrevForecastQty;
                var prodOrder = element.PrevProductionQty;

                var Material = 0;

                const totalLineCount = (element.details_json || []).reduce(
                  (sum, item) => {
                    const count = item.LineCount ? parseInt(item.LineCount) : 0;
                    return sum + (Number.isNaN(count) ? 0 : count);
                  },
                  0
                );
                element.LineCount = totalLineCount;
                debugger;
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

                element.details_json.forEach((elem, idx) => {
                  const nextElem = element.details_json[idx + 2];
                  elem.Balance =
                    elem.CumProductionQty -
                    (nextElem ? nextElem.CumOrderForeQty : 0);
                });
              }
            });
            setTIsShow(true);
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

  const fillDateGaps = (elements) => {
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

      generateDates(new Date(fromdate), endDate).forEach((date) => {
        filledElements.push({
          Shipdate: date.toISOString().split("T")[0],
          OrderQty: 0,
          PlanQty: 0,
          ProductionQty: 0,
          CumProductionQty: 0,
          ForecastQty: 0,
          TotalMaterialQty: 0,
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
            .forEach((date) => {
              filledElements.push({
                Shipdate: date.toISOString().split("T")[0],
                OrderQty: 0,
                PlanQty: 0,
                ProductionQty: 0,
                CumProductionQty: 0,
                ForecastQty: 0,
                TotalMaterialQty: 0,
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

      generateDates(startDate, new Date(todate)).forEach((date) => {
        filledElements.push({
          Shipdate: date.toISOString().split("T")[0],
          OrderQty: 0,
          PlanQty: 0,
          ProductionQty: 0,
          CumProductionQty: 0,
          ForecastQty: 0,
          TotalMaterialQty: 0,
        });
      });
    }

    return filledElements;
  };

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
                    <label
                      className={`col-md-4 control-label ${
                        selected !== "Total" ? "required" : ""
                      }`}
                    >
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4" />
                  <div className="col-lg-8">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "20px",
                      }}
                    >
                      <label style={{ fontSize: "14px" }}>
                        <label style={{ fontSize: "14px" }}>
                          <input
                            className="m-3"
                            type="radio"
                            name="option"
                            value="Summary"
                            style={{ transform: "scale(1.3)" }}
                            checked={selected === "Summary"}
                            onChange={(event) => {
                              setSelected(event.target.value);
                              setTableData([]);
                            }}
                          />
                          Summary
                        </label>
                        <input
                          className="m-3"
                          type="radio"
                          name="option"
                          value="Details"
                          style={{ transform: "scale(1.3)" }}
                          checked={selected === "Details"}
                          onChange={(event) => {
                            setSelected(event.target.value);
                            setTableData([]);
                          }}
                        />
                        Details
                        <input
                          className="m-3"
                          type="radio"
                          name="option"
                          value="Total"
                          style={{ transform: "scale(1.3)" }}
                          checked={selected === "Total"}
                          onChange={(event) => {
                            setSelected(event.target.value);
                            setTableData([]);
                          }}
                        />
                        Total
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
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
          selected === "Details" ? (
            <BoardDetails tableData={tableData} groupedData={groupedData} />
          ) : selected === "Summary" ? (
            <BoardSummery tableData={tableData} groupedData={groupedData} />
          ) : selected === "Total" ? (
            <BoardTotal tableData={tableData} groupedData={groupedData} />
          ) : null
        ) : isToasterShow ? (
          <LoaderBar />
        ) : null}
      </div>
    </>
  );
}
export default PlanningVisualBoard;
