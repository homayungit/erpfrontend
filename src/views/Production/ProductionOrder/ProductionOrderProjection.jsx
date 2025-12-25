import React, { useEffect, useState } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import * as XLSX from "xlsx";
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
    minWidth: 1500,
    borderCollapse: "separate",
    borderSpacing: 0,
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

function ProductionOrderProjection() {
  const classes = useStyles();
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({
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
    return instance
      .post("SelectionOrders/GetDropDownHOProjectionBuyer")
      .then((res) => {
        setBuyerOption(res.data.res);
      });
  };

  const loadYear = (buyerId) => {
    debugger;
    return instance
      .post(`SelectionOrders/GetDropDownHOProjectionYearByBuyerId/${buyerId}`)
      .then((res) => {
        debugger;
        setYearOption(res.data.res);
      });
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, "Projection_Data.xlsx");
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

  const loadAllData = async () => {
    setIsLoading(true);
    setDataStore([]);
    setData([]);
    setFilters({});
    var buyerId = selectedBuyer.value;
    var yearId = selectedYear.value;
    await instance
      .post(
        `SelectionOrders/GetAllProjectionList/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(yearId)}`
      )
      .then((res) => {
        var dt = JSON.parse(res.data.res);
        debugger;
        console.log(dt);
        setColumns(Object.keys(dt[0]));
        setData(dt);
        setDataStore(dt);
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
    setData([]);
    setFilters({});
    setDataStore([]);
  };

  useEffect(() => {
    loadBuyerOptions();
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
          <div className="col-md-5 row justify-content-end align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-primary rounded"
              onClick={loadAllData}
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
            <div
              style={{
                marginLeft: "10px",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              | Total QTY :{" "}
              {data.reduce((sum, item) => sum + item["GMT Qty"], 0)} |
            </div>
          </div>
        </div>
      </div>
      {/* GMT Qty */}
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
                        left: index < 4 ? index * 100 : "",
                        zIndex: index < 4 ? 1000 : 500,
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
                        style={{ height: 90 }}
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
                          left: colIndex < 4 ? colIndex * 100 : "",
                          zIndex: colIndex < 4 ? 500 : 2,
                          minWidth: "100px",
                          fontSize: "14px",
                          backgroundColor:
                            rowIndex % 2 === 0 ? "white" : "whitesmoke",
                          padding: 3,
                        }}
                      >
                        {row[column]}
                        {/* {row[column] === 0 ? "" : row[column]} */}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      )}
    </>
  );
}

export default ProductionOrderProjection;
