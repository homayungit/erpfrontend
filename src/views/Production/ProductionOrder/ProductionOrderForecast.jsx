import React, { useEffect, useState } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import * as XLSX from "xlsx";
import ToastLoad from "src/reusable/ToastLoad";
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
import { toast } from "react-toastify";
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

function ProductionOrderForecast() {
  const classes = useStyles();
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });

   const [selectedYearTo, setSelectedYearTo] = useState({
    label: "",
    value: "",
  });
  const [data, setData] = useState([]);
  const [dataStore, setDataStore] = useState([]);
  const [filters, setFilters] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [columns, setColumns] = useState([]);

  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { control } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const loadBuyerOptions = () => {
    return instance.post("SelectionOrders/GetDropDownHOBuyer").then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadYear = (buyerId) => {
    debugger;
    return instance
      .post(`SelectionOrders/GetDropDownHOYearForForecastByBuyerId/${buyerId}`)
      .then((res) => {
        debugger;
        setYearOption(res.data.res);
      });
  };

  // const exportToExcel = () => {
  //   // Create a worksheet from the table data
  //   const ws = XLSX.utils.json_to_sheet(data);

  //   // Create a workbook and add the worksheet to it
  //   const wb = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

  //   // Write the Excel file and trigger a download
  //   XLSX.writeFile(wb, "forecast_data.xlsx");
  // };

const exportToExcel = () => {
  const table = document.getElementById("dataTable");
  
  // Replace all input elements with their values (like you did)
  table.querySelectorAll("input").forEach((input) => {
    input.parentElement.textContent = input.value;
  });

  const htmls = table.outerHTML;

  // Create a Blob object with MIME type for Excel
  const blob = new Blob([htmls], {
    type: "application/vnd.ms-excel"
  });

  // Create a download link
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "forecast_data.xls"; // file name
  document.body.appendChild(a);
  a.click();

  // Cleanup
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 0);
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

  const loadAllForecastData = async () => {
    debugger;
    setIsLoading(true);
    setDataStore([]);
    setData([]);
    setFilters({});
    var buyerId = selectedBuyer.value;
    var yearId = selectedYear.value;
    var yearIdTo = selectedYearTo.value;
    if (!buyerId || !yearId || !yearIdTo) {
      toast.error("Please select Buyer and Year Range");
      setIsLoading(false);
      return;
    }

    debugger;
    await instance
      .post(
        `SelectionOrders/GetAllForecastOrderList/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(yearId)}/${encodeURIComponent(yearIdTo)}`
      )
      .then((res) => {
        debugger;
        var dt = JSON.parse(res.data.res);
        console.log(dt);
  
        setData(dt);
        setDataStore(dt);
           const columnsWithTotal = [...Object.keys(dt[0]), "Total"];

        setColumns(columnsWithTotal);
        console.log(Object.keys(dt[0]));
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });

    setIsLoading(false);
  };

  const resetData = () => {
    setSelectedBuyer({ label: "", value: "" });
    setYearOption([]);
    setSelectedYear({ label: "", value: "" });
    setSelectedYearTo({ label: "", value: "" });

    setData([]);
    setFilters({});
    setDataStore([]);
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  return (
    <>
    <ToastLoad />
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
                        loadYear(val.value);
                        setSelectedYear({
                          label: "",
                          value: "",
                        });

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
              <label className="col-sm-4  control-label required">From Year:</label>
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
              <label className="col-sm-4  control-label required">To Year:</label>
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
                        setSelectedYearTo({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedYearTo.label,
                        value: selectedYearTo.value,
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
          <div className="col-md-4 text-right">
            <button
              type="button"
              className="btn btn-sm btn-primary rounded"
              onClick={loadAllForecastData}
            >
              <i className="fa fa-search fa-sm"> </i> Find
            </button>
            <button
              type="button"
              className="btn btn-sm btn-danger rounded"
              onClick={resetData}
            >
              <i className="fa fa-repeat fa-sm"> </i> Reset
            </button>
            <button
              disabled={!(data && data.length > 0)}
              type="button"
              className="btn btn-sm btn-success rounded"
              onClick={exportToExcel}
            >
              <i className="fa fa-file-excel-o" aria-hidden="true" /> Download
              as Excel
            </button>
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
        <div>
          {/* <TableContainer component={Paper} className={classes.tableContainer}>
            <Table stickyHeader className={classes.table}>
              <TableHead>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell
                      key={column}
                      align="center"
                      style={{
                        position: "sticky",
                        left: index < 10 ? index * 100 : "",
                        zIndex: index < 10 ? 1000 : 500,
                        minWidth: "100px",
                        fontSize: "12px",
                        backgroundColor: "#5499c7",
                        paddingTop: "1px",
                        paddingBottom: "2px",
                        color: "white",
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
                            fontSize: "14px",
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
                <TableRow>
                  {(() => {
                    const renderedYears = new Set();
                    return columns.map((column, index) => {
                      const year = column.split(".")[1];
                      if (column.startsWith("1.") && !renderedYears.has(year)) {
                        renderedYears.add(year);
                        return (
                          <TableCell
                            key={`year-under-${column}`}
                            align="center"
                            style={{
                              backgroundColor: "#2980b9",
                              color: "white",
                              fontWeight: "bold",
                              fontSize: "16px",
                            }}
                          >
                            {year}
                          </TableCell>
                        );
                      } else {
                        return <TableCell key={`empty-${column}`} />;
                      }
                    });
                  })()}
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
                          left: colIndex < 10 ? colIndex * 100 : "",
                          zIndex: colIndex < 10 ? 500 : 2,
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
                      if (colIndex > 9) {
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
                              left: colIndex < 10 ? colIndex * 100 : "",
                              fontSize: "14px",
                              zIndex: colIndex < 10 ? 1000 : 500,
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
                              left: colIndex < 10 ? colIndex * 100 : "",
                              fontSize: "14px",
                              zIndex: colIndex < 10 ? 1000 : 500,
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
          </TableContainer> */}
<TableContainer component={Paper} className={classes.tableContainer}>
  <Table stickyHeader className={classes.table} id="dataTable"> 
    <TableHead>
      {/* Column Headers */}
      <TableRow>
        {columns.map((column, index) => (
          <TableCell
            key={column}
            align="center"
            style={{
              position: "sticky",
              left: index < 10 ? index * 100 : "",
              zIndex: index < 10 ? 1000 : 500,
              minWidth: "100px",
              fontSize: "12px",
              backgroundColor: "#5499c7",
              paddingTop: "1px",
              paddingBottom: "2px",
              color: "white",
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
                  fontSize: "14px",
                  display: "webkit-box",
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  WebkitLineClamp: 2,
                  textOverflow: "ellipsis",
                }}
              >
                {column}
              </div>

              {column !== "Total" ? (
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
              ) : (
                <div style={{ height: "36px" }} /> // Empty placeholder for Total column
              )}
            </div>
          </TableCell>
        ))}
      </TableRow>

      {/* Year Row */}
      <TableRow>
        {(() => {
          const renderedYears = new Set();
          return columns.map((column) => {
            const year = column.split(".")[1];
            if (column.startsWith("1.") && !renderedYears.has(year)) {
              renderedYears.add(year);
              return (
                <TableCell
                  key={`year-under-${column}`}
                  align="center"
                  style={{
                    backgroundColor: "#2980b9",
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "16px",
                  }}
                >
                  {year}
                </TableCell>
              );
            } else {
              return <TableCell key={`empty-${column}`} />;
            }
          });
        })()}
      </TableRow>
    </TableHead>

    {/* Table Body */}
    <TableBody>
      {data.map((row, rowIndex) => {
        // Get weekly columns keys matching the pattern like "50.2025", "51.2025", etc.
        const weeklyKeys = Object.keys(row).filter((key) =>
          /^\d{1,2}\.2025$/.test(key)
        );

        return (
          <TableRow key={row.SL} className={classes.alternatingRow}>
            {columns.map((column, colIndex) => {
              if (column === "Total") {
                // Calculate total for this row
                const rowTotal = weeklyKeys.reduce(
                  (sum, key) => sum + (parseFloat(row[key]) || 0),
                  0
                );

                return (
                  <TableCell
                    key={column}
                    align="center"
                    style={{
                      position: colIndex < 10 ? "sticky" : undefined,
                      left: colIndex < 10 ? colIndex * 100 : undefined,
                      zIndex: colIndex < 10 ? 500 : 2,
                      minWidth: "100px",
                      fontSize: "14px",
                      fontWeight: "bold",
                      backgroundColor:
                        rowIndex % 2 === 0 ? "#fef5e7" : "#fcf3cf",
                      padding: 3,
                    }}
                  >
                    {rowTotal}
                  </TableCell>
                );
              } else {
                return (
                  <TableCell
                    key={column}
                    align="center"
                    style={{
                      position: colIndex < 10 ? "sticky" : undefined,
                      left: colIndex < 10 ? colIndex * 100 : undefined,
                      zIndex: colIndex < 10 ? 500 : 2,
                      minWidth: "100px",
                      fontSize: "14px",
                      backgroundColor:
                        rowIndex % 2 === 0 ? "white" : "whitesmoke",
                      padding: 3,
                    }}
                  >
                    {row[column]}
                  </TableCell>
                );
              }
            })}
          </TableRow>
        );
      })}
    </TableBody>

    {/* Table Footer */}
    {data.length > 0 && (
      <TableFooter>
        <TableRow>
          {columns.map((column, colIndex) => {
            if (column === "Total") {
              // Calculate grand total of all row totals
              const weeklyKeys = Object.keys(data[0]).filter((key) =>
                /^\d{1,2}\.2025$/.test(key)
              );
              const grandTotal = data.reduce((total, row) => {
                return (
                  total +
                  weeklyKeys.reduce(
                    (sum, key) => sum + (parseFloat(row[key]) || 0),
                    0
                  )
                );
              }, 0);

              return (
                <TableCell
                  key={`footer-${column}`}
                  align="center"
                  style={{
                    minWidth: "100px",
                    fontWeight: "bold",
                    fontSize: "14px",
                    backgroundColor: "#d1f2eb",
                    padding: 8,
                  }}
                >
                  {grandTotal.toFixed(2)}
                </TableCell>
              );
            } else if (colIndex > 9) {
              // Sum for weekly columns
              const sum = data.reduce(
                (acc, row) => acc + (parseFloat(row[column]) || 0),
                0
              );
              return (
                <TableCell
                  key={`footer-${column}`}
                  align="center"
                  style={{
                    position: colIndex < 10 ? "sticky" : undefined,
                    left: colIndex < 10 ? colIndex * 100 : undefined,
                    fontSize: "14px",
                    zIndex: colIndex < 10 ? 1000 : 500,
                    fontWeight: "bold",
                    backgroundColor: "#d1f2eb",
                    padding: 8,
                  }}
                >
                  {sum.toFixed(2)}
                </TableCell>
              );
            } else {
              // Empty cells for non-weekly columns
              return (
                <TableCell
                  key={`footer-${column}`}
                  align="center"
                  style={{
                    position: colIndex < 10 ? "sticky" : undefined,
                    left: colIndex < 10 ? colIndex * 100 : undefined,
                    fontSize: "14px",
                    zIndex: colIndex < 10 ? 1000 : 500,
                    fontWeight: "bold",
                    backgroundColor: "#d1f2eb",
                    padding: 8,
                  }}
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

export default ProductionOrderForecast;
