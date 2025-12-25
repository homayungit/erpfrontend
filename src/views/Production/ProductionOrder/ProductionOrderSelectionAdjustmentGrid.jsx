import React, { useEffect, useState } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import LoaderBar from "src/reusable/LoaderBar";
import * as Yup from "yup";
import * as XLSX from 'xlsx';
import {
  Table,
  TableBody,
  TableFooter,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  makeStyles,
} from "@material-ui/core";


const useStyles = makeStyles(() => ({
  tableContainer: {
    maxHeight: "70vh", // Enables vertical scrolling
    overflow: "auto",
  },
  table: {
    minWidth: 1500, // Ensures table width is sufficient for horizontal scrolling
    borderCollapse: "separate",
    borderSpacing: 0, // H
  },
  stickyHeader: {
    position: "sticky",
    top: 0,
    backgroundColor: "#f5f5f5",
    zIndex: 4,
    paddingTop: "0px",
    paddingBottom: "0px",
  },
  stickyColumn: {
    position: "sticky",
    left: 0,
    zIndex: 10,
    backgroundColor: "#fff",
  },
  stickyColumn2: {
    position: "sticky",
    left: 100, // Adjust based on the width of the first column
    zIndex: 10,
    backgroundColor: "#fff",
  },
  stickyColumn3: {
    position: "sticky",
    left: 200, // Adjust based on the cumulative width of the first two columns
    zIndex: 10,
    backgroundColor: "#fff",
  },
  stickyColumn4: {
    position: "sticky",
    left: 300, // Adjust based on the cumulative width of the first two columns
    zIndex: 10,
    backgroundColor: "#fff",
  },
  stickyColumn5: {
    position: "sticky",
    left: 400, // Adjust based on the cumulative width of the first two columns
    zIndex: 10,
    backgroundColor: "#fff",
  },
  stickyColumn6: {
    position: "sticky",
    left: 500, // Adjust based on the cumulative width of the first two columns
    zIndex: 10,
    backgroundColor: "#fff",
  },
  stickyColumnCol: {
    position: "sticky",
    left: 0,
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnCol2: {
    position: "sticky",
    left: 100, // Adjust based on the width of the first column
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnCol3: {
    position: "sticky",
    left: 200, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnCol4: {
    position: "sticky",
    left: 300, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnCol5: {
    position: "sticky",
    left: 400, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnCol6: {
    position: "sticky",
    left: 500, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },

  stickyColumnfoot: {
    position: "sticky",
    left: 0,
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnfoot2: {
    position: "sticky",
    left: 100, // Adjust based on the width of the first column
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnfoot3: {
    position: "sticky",
    left: 200, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnfoot4: {
    position: "sticky",
    left: 300, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnfoot5: {
    position: "sticky",
    left: 400, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },
  stickyColumnfoot6: {
    position: "sticky",
    left: 500, // Adjust based on the cumulative width of the first two columns
    zIndex: 2,
    backgroundColor: "#fff",
  },

  alternatingRow: {
    "&:nth-of-type(odd)": {
      backgroundColor: "#f9f9f9",
    },
    "&:nth-of-type(even)": {
      backgroundColor: "#ffffff",
    },
  },
}));

const schema = Yup.object().shape({
  id: Yup.string(),
});

// const initialData = [
//   {
//     SL: 1,
//     Brand: "",
//     SPL: "",
//     Iman: "",
//     Model: "",
//     "Item Description": "",
//     TotalGlobalSelection: 0,
//     "Total Received": 0,
//     "Total Booking Instruction": 0,
//     "Total Production": 0,
//     "Total Stock": 0,
//     "Total Forecast": 0,
//     "Total Europe Selection": 0,
//     "Item Description1": "0",
//     "Total Global Selection1": 0,
//     "Total Received1": 0,
//     "Total Booking Instruction1": 0,
//     "Total Production1": 0,
//     "Total Stock1": 0,
//     "Total Forecast1": 0,
//     "Total Europe Selection1": 0,

//     "Item Description12": "0",
//     "Total Global Selection12": 0,
//     "Total Received12": 0,
//     "Total Booking Instruction12": 0,
//     "Total Production12": 0,
//     "Total Stock12": 0,
//     "Total Forecast12": 0,
//     "Total Europe Selection12": 0,
//   },
// ];

function ProductionOrderSelectionAdjustmentGrid() {
  const {  control } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const classes = useStyles();
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({});
  const [dataStore, setDataStore] = useState([]);
  const [columns, setColumns] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const [selectedSelection, setSelectedSelection] = useState({
    label: "",
    value: "",
  });
  const [selectedBoking, setSelectedBoking] = useState({
    label: "",
    value: "",
  });
  const [selectedRecieve, setSelectedRecieve] = useState({
    label: "",
    value: "",
  });

  const [totalSelection, settotalSelection] = useState([]);
  const [totalBoking, setTotalBoking] = useState([]);
  const [totalRecieve, setTotalRecieve] = useState([]);
  // const [styleOption, setStyleOption] = useState([]);
  // const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const loadBuyerOptions = () => {
    return instance.post("SelectionOrders/GetDropDownHOBuyer").then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadBrand = (buyerId) => {
    return instance
      .post(`SelectionOrders/GetDropDownHOBrandByBuyerId/${buyerId}`)
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const loadYear = (buyerId) => {
    return instance
      .post(`SelectionOrders/GetDropDownHOYearByBuyerId/${buyerId}`)
      .then((res) => {
        setYearOption(res.data.res);
      });
  };

  const loadSeason = (buyerId, yearId) => {
    return instance
      .post(
        `SelectionOrders/GetDropDownHOSeasonByBuyerIdandYearId/${buyerId}/${yearId}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const handleFilterChange = (column, value) => {
    setFilters({ ...filters, [column]: value });
    var presentFilters = { ...filters, [column]: value };
    const filteredData = dataStore.filter((row) =>
      Object.keys(presentFilters).every((key) =>
        String(row[key])
          .toLowerCase()
          .includes(presentFilters[key]?.toLowerCase() || "")
      )
    );
    setData(filteredData);
  };
 
  const loadAllSelectionData = async () => {
    setIsLoading(true);
    setDataStore([]);
    setData([]);
    setFilters({});
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value ? selectedBrand.value : "0";
    var yearId = selectedYear.value;
    var seasonId = selectedSeason.value;
    debugger;
    await instance
      .post(
        `SelectionOrders/GetAllSelectionOrderList/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        debugger;
        var dt = JSON.parse(res.data.res);
        setColumns(Object.keys(dt[0]));
        setData(dt);
        setDataStore(dt);
        //console.log(Object.keys(dt[0]));
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });

    await instance
      .post(
        `SelectionOrders/PP_GetZoneWise_Selection_Booking_And_Receive_Data/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        var dt = JSON.parse(res.data.res);
        var ttlselectionsum = 0,
          ttlbookingsum = 0,
          ttlrecievesum = 0;
        console.log(dt);
        dt[0].totalSelection.forEach((item) => {
          ttlselectionsum = ttlselectionsum + item.Selection;
        });
        dt[0].totalBooking.forEach((item) => {
          ttlbookingsum = ttlbookingsum + item.Booking;
        });
        dt[0].totalRecieve.forEach((item) => {
          ttlrecievesum = ttlrecievesum + item.Received;
        });
        var gselection = "Global Selection (" + ttlselectionsum + ")";
        var gbooking = "Global Booking (" + ttlbookingsum + ")";
        var grecieve = "Global Recieve (" + ttlrecievesum + ")";

        setSelectedSelection({ label: gselection, value: gselection });
        setSelectedBoking({ label: gbooking, value: gbooking });
        setSelectedRecieve({ label: grecieve, value: grecieve });
        var sList = [],
          bList = [],
          rList = [];
        dt[0].totalSelection.forEach((item) => {
          sList.push({
            label: item.ZoneName + " Selection (" + item.Selection + ")",
            value: item.ZoneName + " Selection (" + item.Selection + ")",
          });
        });
        dt[0].totalBooking.forEach((item) => {
          bList.push({
            label: item.ZoneName + " Booking (" + item.Booking + ")",
            value: item.ZoneName + " Booking (" + item.Booking + ")",
          });
        });
        dt[0].totalRecieve.forEach((item) => {
          rList.push({
            label: item.ZoneName + " Recieve (" + item.Received + ")",
            value: item.ZoneName + " Recieve (" + item.Received + ")",
          });
        });
        settotalSelection(sList);
        setTotalBoking(bList);
        setTotalRecieve(rList);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
    setIsLoading(false);
  };

  const resetData = () => {
    setSelectedBuyer({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setYearOption([]);
    setSelectedYear({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setSelectedSelection({ label: "", value: "" });
    setSelectedBoking({ label: "", value: "" });
    setSelectedRecieve({ label: "", value: "" });
    settotalSelection([]);
    setTotalBoking([]);
    setTotalRecieve([]);
    setColumns([]);
    setDataStore([]);
    setData([]);
    setFilters({});
  };
  const exportToExcel = () => {
    // Create a worksheet from the table data
    const ws = XLSX.utils.json_to_sheet(data);
    
    // Create a workbook and add the worksheet to it
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    // Write the Excel file and trigger a download
    XLSX.writeFile(wb, 'selection_data.xlsx');
  };
  useEffect(() => {
    loadBuyerOptions();
    //loadAllSelectionData();
  }, []);

  return (
    <>
      <div className="card-body" style={{ paddingTop: "5px" }}>
        <div className="form-row d-flex">
          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Buyer :
              </label>
              <div className="col-sm-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={buyerOption}
                      onChange={(val) => {
                        loadBrand(val.value);
                        loadYear(val.value);
                        setSelectedYear({
                          label: "",
                          value: "",
                        });
                        //loadSeason(val.value, "0");
                        setSelectedBrand({
                          label: "",
                          value: "",
                        });
                        //setSelectedSeason({ label: "", value: "" });
                        //setStyleOption([]);
                        //setSelectedStyle({ label: "", value: "" });
                        setData([]);

                        setSelectedBuyer({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedBuyer.label,
                        value: selectedBuyer.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-sm-4  control-label">Brand:</label>
              <div className="col-sm-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={brandOption}
                      onChange={(val) => {
                        // loadSeason(selectedBuyer.value, val.value);
                        // setSelectedSeason({ label: "", value: "" });
                        //setStyleOption([]);
                        //setSelectedStyle({ label: "", value: "" });

                        setSelectedBrand({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedBrand.label,
                        value: selectedBrand.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">Year:</label>
              <div className="col-sm-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={yearOption}
                      onChange={(val) => {
                        loadSeason(selectedBuyer.value, val.value);
                        setSelectedSeason({ label: "", value: "" });
                        setSelectedYear({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedYear.label,
                        value: selectedYear.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Season:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={seasonOption}
                      onChange={(val) => {
                        //loadIman(val.value);
                        //setSelectedStyle({ label: "", value: "" });
                        setData([]);

                        setSelectedSeason({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedSeason.label,
                        value: selectedSeason.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>
          {/* <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Style/ Iman:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={styleOption}
                      onChange={(val) => {
                        setSelectedStyle({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedStyle.label,
                        value: selectedStyle.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div> */}
          <div className="col-md-4 text-right">
            <button
              type="button"
              className="btn btn-sm btn-primary"
              style={{ borderRadius: "4px" }}
              onClick={loadAllSelectionData}
            >
              <i className="fa fa-search fa-sm"> </i> Find
            </button>
            <button
              type="button"
              className="btn btn-sm btn-danger"
              style={{ borderRadius: "4px" }}
              onClick={resetData}
            >
              <i className="fa fa-repeat fa-sm"> </i> Reset
            </button>
            {data && data.length > 0 && (
            <button
             type="button"
             className="btn btn-sm btn-success"
             style={{ borderRadius: "4px" }}
        onClick={exportToExcel}
      
      >
      <i className="fa fa-file-excel-o" aria-hidden="true"></i> Download as Excel
      </button>
        )}
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoaderBar />
      ) : dataStore.length === 0 ? (
        <div
          style={{
            padding: "10px",
            backgroundColor: "white",
            borderRadius: "5px",
            fontWeight: "bold",
            fontSize: "14px",
            color: "gray",
          }}
        >
          NO Data Found !
        </div>
      ) : (
        <div style={{ padding: 20 }}>
          <div className="form-row d-flex mb-2">
            <div className="col-md-2">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    styles={{
                      control: (provided, state) => ({
                        ...provided,
                        boxShadow: "none",
                        backgroundColor: "#f8c471",
                        fontWeight: "bold",
                        color: "white",
                        fontSize: "14px",
                        width: "100%",
                      }),
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={totalSelection}
                    value={{
                      label: selectedSelection.label,
                      value: selectedSelection.value,
                    }}
                  />
                )}
                name="buyer"
                control={control}
                defaultValue={null}
              />
            </div>
            <div className="col-md-2">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    styles={{
                      control: (provided, state) => ({
                        ...provided,
                        boxShadow: "none",
                        backgroundColor: "#ffa38f",
                        //color: "#000000",
                        fontWeight: "bold",
                        color: "white",
                        fontSize: "14px",
                        width: "100%",
                      }),
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={totalBoking}
                    value={{
                      label: selectedBoking.label,
                      value: selectedBoking.value,
                    }}
                  />
                )}
                name="buyer"
                control={control}
                defaultValue={null}
              />
            </div>
            <div className="col-md-2">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    styles={{
                      control: (provided, state) => ({
                        ...provided,
                        boxShadow: "none",
                        backgroundColor: "#9FE2BF",
                        fontWeight: "bold",
                        fontSize: "14px",
                        width: "100%",
                      }),
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={totalRecieve}
                    value={{
                      label: selectedRecieve.label,
                      value: selectedRecieve.value,
                    }}
                  />
                )}
                name="buyer"
                control={control}
                defaultValue={null}
              />
            </div>
          </div>
          <TableContainer component={Paper} className={classes.tableContainer}>
            <Table stickyHeader className={classes.table}>
              <TableHead>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell
                      key={column}
                      align="center"
                      style={{
                        position: "sticky",
                        left: index < 6 ? index * 100 : "",
                        zIndex: index < 6 ? 1000 : 500,
                        minWidth: "100px",
                        fontSize: "12px",
                        backgroundColor: "#5499c7",
                        paddingTop: "1px",
                        paddingBottom: "2px",
                      }}
                    >
                      <div
                        className="d-flex flex-column align-items-center justify-content-end"
                        style={{ height: 75 }}
                      >
                        <div
                          style={{
                            width: "100%",
                            color: "white",
                            fontSize: "12px",
                            display: "webkit-box",
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            WebkitLineClamp: 2,
                            textOverflow: "ellipsis",
                          }}
                        >
                          {column}
                        </div>
                        <TextField
                          variant="outlined"
                          size="small"
                          placeholder="Filter"
                          onChange={(e) =>
                            handleFilterChange(column, e.target.value)
                          }
                          style={{
                            marginTop: 3,
                            marginBottom: 5,
                            width: "90%",
                            backgroundColor: "white",
                            borderRadius: "5px",
                          }}
                        />
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((row, rowIndex) => (
                  <TableRow key={row.SL} className={classes.alternatingRow}>
                    {columns.map((column, colIndex) => (
                      <TableCell
                        key={column}
                        align="center"
                        style={{
                          position: "sticky",
                          left: colIndex < 6 ? colIndex * 100 : "",
                          zIndex: colIndex < 6 ? 500 : 2,
                          minWidth: "100px",
                          fontSize: "14px",
                          backgroundColor:
                            rowIndex % 2 === 0 ? "white" : "whitesmoke",
                          padding: 3,
                        }}
                      >
                        {row[column]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
              {data.length > 0 && (
                <TableFooter>
                  <TableRow>
                    {columns.map((column, colIndex) => {
                      if (colIndex > 5) {
                        const sum = data.reduce(
                          (acc, row) => acc + (parseFloat(row[column]) || 0),
                          0
                        );
                        return (
                          <TableCell
                            key={`footer-${column}`}
                            align="center"
                            style={{
                              position: "sticky",
                              minWidth: "100px",
                              left: colIndex < 6 ? colIndex * 100 : "",
                              fontSize: "14px",
                              zIndex: colIndex < 6 ? 1000 : 500,
                              fontWeight: "bold",
                              backgroundColor: "#d1f2eb",
                              padding: 8,
                            }}
                          >
                            {sum.toFixed(2)}
                          </TableCell>
                        );
                      } else {
                        return (
                          <TableCell
                            style={{
                              position: "sticky",
                              minWidth: "100px",
                              left: colIndex < 6 ? colIndex * 100 : "",
                              fontSize: "14px",
                              zIndex: colIndex < 6 ? 1000 : 500,
                              fontWeight: "bold",
                              backgroundColor: "#d1f2eb",
                              padding: 8,
                            }}
                            key={`footer-${column}`}
                          />
                        );
                      }
                    })}
                  </TableRow>
                </TableFooter>
              )}
            </Table>
          </TableContainer>
        </div>
      )}
    </>
  );
}

export default ProductionOrderSelectionAdjustmentGrid;
