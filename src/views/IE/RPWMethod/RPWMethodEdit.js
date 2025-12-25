import React, { useState, useEffect, useContext, useRef } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory, useParams } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
import Autocomplete from "@material-ui/lab/Autocomplete";
import LoaderBar from "src/reusable/LoaderBar";
import $ from "jquery";
import {
  Table,
  TableBody,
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

function RPWMethodEdit() {
  $("input[type=number]").on("mousewheel", function (e) {
    $(e.target).blur();
  });

  const { MergeId, MasterId } = useParams();
  const history = useHistory();
  const globalValue = useContext(GlobalValue);

  var allcolumns = [
    {
      name: "SL",
      selector: "sl",
    },
    {
      name: "Part",
      selector: "partName",
    },
    {
      name: "process Index",
      selector: "processIndex",
    },
    {
      name: "Operation Name",
      selector: "operation",
    },
    {
      name: "Machine",
      selector: "machineName",
    },
    {
      name: "StitchClass",
      selector: "stitchClass",
    },
    {
      name: "SeamClass",
      selector: "seamClass",
    },
    {
      name: "ISOnumber",
      selector: "iSOnumber",
    },
    {
      name: "SMV",
      selector: "smv",
    },
    // {
    //   name: "Sequence",
    //   selector: "sequence",
    // },
    {
      name: "Predecessor",
      selector: "predecessor",
    },
    // {
    //   name: 'WorkStation',
    //   selector: 'workStation'
    // },
    {
      name: "RPW Value",
      selector: "rpwValue",
    },
  ];
  const [columns, setColumns] = useState([]);
  const [data, setData] = useState([]);
  const classes = useStyles();
  const [filters, setFilters] = useState({});
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [selectedVersion, setSelectedVersion] = useState({
    label: "",
    value: "",
  });
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [rpwDataList, setRpwDataList] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(true);
  const [masterIds, setMasterIds] = useState({});
  const [isRPWDisable, setIsRPWDisable] = useState(true);
  const [dublicateSlList, setDublicateSlList] = useState([]);
  const [predecessorSlList, setPredecessorSlList] = useState([]);
  const [sequenceSlList, setSequenceSlList] = useState([]);
  const [sortedColumns, setSortedColumns] = useState("");

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    getData();
  }, []);

  const resetForm = (e) => {
    getData();
  };

  const getData = async () => {
    setIsLoading(true);
    setFilters({});
    setRpwDataList([]);
    setIsRPWDisable(true);
    setIsSubmitDisable(true);
    setDublicateSlList([]);
    setPredecessorSlList([]);
    setSequenceSlList([]);
    setData([]);

    instance
      .post(
        `PaperLayout/Get_RPW_Method_list/${encodeURIComponent(
          MergeId
        )}/${encodeURIComponent(MasterId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res)?.[0];
        if (result) {
          setMasterIds({
            rpwMasterId: result.id,
            mergeId: result.mergeId,
            bulletinMasterId: result.bulletinMasterId,
          });
          setSelectedBuyer({ label: result.buyerName, value: result.buyerId });
          setSelectedSeason({
            label: result.seasonName,
            value: result.seasonId,
          });
          setSelectedStyle({ label: result.styleName, value: result.styleId });
          setSelectedOperation({
            label: result.operationName,
            value: result.operationId,
          });
          setSelectedItem({ label: result.itemName, value: result.itemId });
          setSelectedSize({ label: result.size, value: result.size });
          setSelectedVersion({ label: result.version, value: result.version });
          var l = result.details.sort((a, b) =>
            isNaN(parseFloat(b.rpwValue))
              ? -1
              : isNaN(parseFloat(a.rpwValue))
              ? 1
              : parseFloat(b.rpwValue) - parseFloat(a.rpwValue)
          );
          setRpwDataList(l);
          setData(l);
          setColumns(allcolumns);
        } else {
          toast.error("No Data Found !");
        }
      });
    setIsLoading(false);
  };

  const handleFilterChange = (column, value) => {
    setIsRPWDisable(true);
    setIsSubmitDisable(true);
    setFilters({ ...filters, [column]: value });
    var presentFilters = { ...filters, [column]: value };
    const filteredData = rpwDataList.filter((row) =>
      Object.keys(presentFilters).every((key) =>
        String(row[key])
          .toLowerCase()
          .includes(presentFilters[key]?.toLowerCase() || "")
      )
    );
    setData(filteredData);
  };
  const sortByColumn = (column) => {
    setSortedColumns({
      [column]:
        !sortedColumns[column] || sortedColumns[column] === "dsc"
          ? "asc"
          : "dsc",
    });
    if (!sortedColumns[column] || sortedColumns[column] === "dsc") {
      // setRpwDataList(rpwDataList.sort((a, b) => a[column] - b[column]));
      // setData(data.sort((a, b) => a[column] - b[column]));
      setRpwDataList(
        rpwDataList.sort((a, b) => {
          const va = a[column],
            vb = b[column];
          return va === "" || va == null
            ? 1
            : vb === "" || vb == null
            ? -1
            : va - vb;
        })
      );
      setData(
        data.sort((a, b) => {
          const va = a[column],
            vb = b[column];
          return va === "" || va == null
            ? 1
            : vb === "" || vb == null
            ? -1
            : va - vb;
        })
      );
    } else {
      // setRpwDataList(rpwDataList.sort((a, b) => b[column] - a[column]));
      // setData(data.sort((a, b) => b[column] - a[column]));
      setRpwDataList(
        rpwDataList.sort((a, b) => {
          const va = a[column],
            vb = b[column];
          return va === "" || va == null
            ? 1
            : vb === "" || vb == null
            ? -1
            : vb - va;
        })
      );
      setData(
        data.sort((a, b) => {
          const va = a[column],
            vb = b[column];
          return va === "" || va == null
            ? 1
            : vb === "" || vb == null
            ? -1
            : vb - va;
        })
      );
    }
  };
  const inputFields = (sl, column, value, rowIndex) => {
    return (
      <input
        id={`input-${rowIndex}-${column}`}
        readOnly={column === "rpwValue"}
        autoComplete="off"
        type={column === "sequence" ? "number" : "text"}
        style={{
          width: "100%",
          height: "27px",
          border: `1px solid ${
            (dublicateSlList.includes(sl) && column === "sequence") ||
            (predecessorSlList.includes(sl) && column === "predecessor") ||
            (sequenceSlList.includes(sl) && column === "sequence")
              ? "red"
              : "#ced4da"
          }`,
          borderRadius: "0.25rem",
        }}
        key={sl + "-" + column + "-input"}
        name="Process"
        ref={register}
        value={value}
        onKeyDown={(e) => handleKeyDown(e, rowIndex, column)}
        onChange={(e) => {
          const updatedValue =
            column === "sequence"
              ? parseInt(e.target.value) || ""
              : e.target.value;

          const updatedRpwDataList = rpwDataList.map((item) =>
            item.sl === sl ? { ...item, [column]: updatedValue } : item
          );

          const updatedData = data.map((item) =>
            item.sl === sl ? { ...item, [column]: updatedValue } : item
          );

          if (column === "sequence") setIsRPWDisable(true);
          if (column === "predecessor") setIsSubmitDisable(true);

          setRpwDataList(updatedRpwDataList);
          setData(updatedData);
        }}
      />
    );
  };
  const handleKeyDown = (e, rowIndex, column) => {
    if (e.key === "Enter") {
      e.preventDefault();

      if (column === "sequence") {
        const nextInput = document.getElementById(
          `input-${rowIndex}-predecessor`
        );
        if (nextInput) nextInput.focus();
      } else if (column === "predecessor") {
        const nextRowInput = document.getElementById(
          `input-${rowIndex + 1}-sequence`
        );
        if (nextRowInput) nextRowInput.focus();
      }
    }
  };

  const validateSortList = () => {
    var dubList = [];
    rpwDataList.map((item, index) => {
      if (
        item.sequence !== "" &&
        rpwDataList.some(
          (el, i) =>
            el.sequence !== "" &&
            el.sequence === item.sequence &&
            el.sl !== item.sl
        )
      ) {
        dubList.push(item.sl);
      }
    });
    setDublicateSlList(dubList);
    //var emptyField = rpwDataList.some((item) => item.sequence == "");

    if (dubList.length > 0) {
      return "Dublicate Sequence Found !";
    }
    // else if (emptyField) {
    //   return "Fields Can't be Empty !!!";
    // }
    else {
      return "";
    }
  };

  const handleSort = () => {
    var validate = validateSortList();
    if (validate !== "") {
      toast.error(validate);
    } else {
      // const sortedData = [...rpwDataList].sort((a, b) => {
      //   const valueA = a["sequence"] ?? "";
      //   const valueB = b["sequence"] ?? "";

      //   if (valueA === "" && valueB === "") return 0;
      //   if (valueA === "") return 1;
      //   if (valueB === "") return -1;
      //   return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
      // });

      //const d = rpwDataList.filter(item => item.sequence != "");
      const sortedData = rpwDataList
        .filter((item) => item.sl !== "")
        .sort((a, b) => a.sl - b.sl);
      setData(
        sortedData.map((item) => ({
          ...item,
          rpwValue: item.rpwValue ? parseFloat(item.rpwValue).toFixed(2) : "",
        }))
      );
      setIsRPWDisable(false);
      setIsSubmitDisable(true);
    }
  };

  const validatePredecessorList = (tasksList) => {
    var biggerList = [];

    const unreferencedList = [];
    const allPredecessors = new Set();
    tasksList.forEach((item) => {
      item.predecessor.split(",").forEach((p) => {
        const pred = parseInt(p.trim());
        if (!isNaN(pred)) {
          allPredecessors.add(pred);
        }
      });
    });

    // Find all sequences and their corresponding `sl`
    let maxSequence = -Infinity;
    let maxSequenceSl = null;

    tasksList.forEach((item) => {
      const seq = parseInt(item.sl);
      if (!allPredecessors.has(seq)) {
        unreferencedList.push(parseInt(item.sl));
      }
      if (seq > maxSequence) {
        maxSequence = seq;
        maxSequenceSl = parseInt(item.sl);
      }
    });

    const filteredUnreferencedList = unreferencedList.filter(
      (sl) => sl !== maxSequenceSl
    );
    tasksList.map((item) => {
      if (
        item.predecessor
          .split(",")
          .some((s) => parseInt(s.trim()) >= parseInt(item.sl))
      ) {
        biggerList.push(item.sl);
      }
    });
    if (biggerList.length > 0) {
      setPredecessorSlList([...new Set([...biggerList])]);
      return "Predecessors Can't be Equal or Bigger then Sequence !";
    } else if (filteredUnreferencedList.length > 0) {
      setSequenceSlList([...new Set([...filteredUnreferencedList])]);
      return "Sequence not found in predecessor !";
    } else if (tasksList.some((item) => item.predecessor === "")) {
      return "Fields Can't be Empty !!!";
    } else {
      return "";
    }
  };

  function calculateRPW(tasks) {
    // Convert SMV to numbers and clear previous RPW
    const taskMap = {};
    tasks.forEach((task) => {
      task.smv = parseFloat(task.smv);
      task.rpwValue = null;
      taskMap[task.sl] = task;
    });

    // Reverse logic: Find tasks that no other task depends on (i.e., LAST processes)
    const allPredecessors = new Set();
    tasks.forEach((task) => {
      if (task.predecessor) {
        task.predecessor
          .split(",")
          .map((p) => p.trim())
          .filter((p) => p !== "0" && p !== "")
          .forEach((p) => allPredecessors.add(p));
      }
    });

    const lastProcesses = tasks.filter(
      (task) => !allPredecessors.has(String(task.sl))
    );

    // Core recursive function — goes forward to successors
    function computeRPW(sl, visiting = new Set()) {
      const task = taskMap[sl];
      if (!task) return 0;

      if (visiting.has(sl)) {
        console.error(`Circular reference at SL ${sl}`);
        return 0;
      }

      if (task.rpwValue !== null) return task.rpwValue;

      visiting.add(sl);

      // Find successors (tasks where current SL is in predecessor list)
      const successors = tasks.filter((t) =>
        t.predecessor
          ?.split(",")
          .map((s) => s.trim())
          .includes(String(sl))
      );

      let maxSuccessorRPW = 0;

      for (const successor of successors) {
        const successorRPW = computeRPW(successor.sl, new Set(visiting));
        maxSuccessorRPW = Math.max(maxSuccessorRPW, successorRPW);
      }

      task.rpwValue = task.smv + maxSuccessorRPW;
      return task.rpwValue;
    }

    // Start computing from every task to ensure full graph is covered
    for (const task of tasks) {
      computeRPW(task.sl);
    }

    // Update display-friendly values and sort
    const updated = tasks
      .map((t) => ({
        ...t,
        rpwValue: t.rpwValue !== null ? parseFloat(t.rpwValue.toFixed(2)) : "",
      }))
      .sort((a, b) => b.rpwValue - a.rpwValue);

    setData(updated);
    setIsSubmitDisable(false);
  }

  const onSubmit = async () => {
    setIsSubmitDisable(true);
    var details = [];
    data.map((item) => {
      details.push({
        id: item.rpwMethodDetailsId,
        processBulletinDetailsId: item.bulletinDetailsId || 0,
        sl: item.sl || null,
        partCode: item.partCode || 0,
        processIndex: item.processIndex || 0,
        operationId: item.operationId || "",
        operationName: item.operation || "",
        machineId: item.machineId || 0,
        smv: item.smv || 0,
        predecessor: item.predecessor || null,
        workStation: item.workStation || "",
        rpwValue: item.rpwValue || null,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });
    var master = {
      id: masterIds.rpwMasterId,
      mergeId: masterIds.mergeId,
      processBulletinMasterId: masterIds.bulletinMasterId,
      buyerId: selectedBuyer.value,
      seasonId: selectedSeason.value,
      styleId: selectedStyle.value,
      itemId: selectedItem.value,
      operationId: selectedOperation.value,
      sizeName: selectedSize.label,
      version: selectedVersion.label,
      comments: "",
      active: 1,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
      detailsData: details,
    };

    await instance
      .post("PaperLayout/RpwMethodInsertUpdate", JSON.stringify(master))
      .then((response) => {
        var resl = parseInt(response.data.res);
        if (resl > 0) {
          toast.success(`Successfully Submited !!!`);
          backToList();
        } else {
          toast.error("Failed to Submit !!!");
          setIsSubmitDisable(false);
        }
      })
      .catch((error) => {
        toast.error("Failed to Submit !!!");
        setIsSubmitDisable(false);
      });
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="row ">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          isDisabled
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Season:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          isDisabled
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                      name="season"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      isDisabled
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">GMT.Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          value={{
                            label: selectedItem.label,
                            value: selectedItem.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Size:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="size"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          value={{
                            label: selectedSize.label,
                            value: selectedSize.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Version:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="size"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          value={{
                            label: selectedVersion.label,
                            value: selectedVersion.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="col-lg-3 pt-2">
                <ul className="list-inline m-0 pull-right">
                  {/* <li className="list-inline-item">
                    <button
                      onClick={handleFind}
                      className="btn btn-primary rounded"
                      id="submit"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Save"
                    >
                      <i className="fa fa-search"></i> Find
                    </button>
                  </li> */}
                  <li className="list-inline-item">
                    <button
                      type="reset"
                      onClick={resetForm}
                      className="btn btn-danger rounded"
                      data-toggle="tooltip"
                      data-placement="Reset"
                      title="Reset"
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </li>
                  <li className="list-inline-item">
                    <button
                      type="button"
                      onClick={backToList}
                      className="btn btn-info rounded"
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {isLoading ? (
            <LoaderBar />
          ) : rpwDataList.length === 0 ? (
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
            <>
              {/* <br /> */}
              <TableContainer
                component={Paper}
                className={classes.tableContainer}
              >
                <Table stickyHeader className={classes.table}>
                  <TableHead style={{ color: "#4863A0" }}>
                    <TableRow>
                      {columns.map((column, index) => (
                        <TableCell
                          key={column.selector}
                          align="center"
                          style={{
                            position: "sticky",
                            maxWidth:
                              index === 0
                                ? "50px"
                                : index === 3
                                ? "200px"
                                : "100px",
                            left:
                              index === 0
                                ? 0
                                : index === 1
                                ? 50
                                : index === 2
                                ? 150
                                : index === 3
                                ? 250
                                : index === 4
                                ? 450
                                : index === 5
                                ? 550
                                : "",
                            fontSize: "12px",
                            zIndex: index < 6 ? 1000 : 500,
                            backgroundColor: "#5499c7",
                            paddingTop: "3px",
                            paddingBottom: "3px",
                          }}
                        >
                          <div className="d-flex flex-column align-items-center justify-content-end h-100">
                            <div style={{ color: "white" }}>
                              {column.name.toUpperCase()}
                              {column.selector === "predecessor" ||
                              column.selector === "rpwValue" ? (
                                <i
                                  className="fa fa-sort ml-3"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => sortByColumn(column.selector)}
                                />
                              ) : (
                                ""
                              )}
                            </div>
                            <TextField
                              variant="outlined"
                              size="small"
                              placeholder="Filter"
                              key={column.selector + "-search"}
                              onChange={(e) =>
                                handleFilterChange(
                                  column.selector,
                                  e.target.value
                                )
                              }
                              style={{
                                marginTop: 3,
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
                            key={column.selector}
                            align={
                              column.selector === "operation"
                                ? "left"
                                : "center"
                            }
                            style={{
                              position: "sticky",
                              maxWidth:
                                colIndex === 0
                                  ? "50px"
                                  : colIndex === 3
                                  ? "200px"
                                  : "100px",
                              left:
                                colIndex === 0
                                  ? 0
                                  : colIndex === 1
                                  ? 50
                                  : colIndex === 2
                                  ? 150
                                  : colIndex === 3
                                  ? 250
                                  : colIndex === 4
                                  ? 450
                                  : colIndex === 5
                                  ? 550
                                  : "",
                              fontSize: "12px",
                              zIndex: colIndex < 6 ? 500 : 2,
                              backgroundColor:
                                rowIndex % 2 === 0 ? "white" : "whitesmoke",
                              paddingTop: "3px",
                              paddingBottom: "3px",
                            }}
                          >
                            {column.selector === "sequence" ||
                            column.selector === "predecessor" ||
                            column.selector === "workStation" ||
                            column.selector === "rpwValue" ? (
                              inputFields(
                                row["sl"],
                                column.selector,
                                row[column.selector],
                                rowIndex
                              )
                            ) : (
                              <div style={{ whiteSpace: "pre-line" }}>
                                {row[column.selector]}
                              </div>
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <div className="col-md-12  d-flex justify-content-end mt-2 mb-2">
                {/* <button
                  onClick={handleSort}
                  className="btn btn-info  rounded"
                  id="SortSequence"
                  title="Sort Sequence"
                >
                  <i className="fa fa-sort"></i> Sort Sequence
                </button> */}
                <div style={{ width: "5px" }} />
                <button
                  // disabled={isRPWDisable}
                  onClick={() => calculateRPW(data.sort((a, b) => b.sl - a.sl))}
                  className="btn btn-primary rounded"
                  id="RPW"
                  title="RPW"
                >
                  {" "}
                  RPW
                </button>
                <div style={{ width: "5px" }} />
                {/* <button
                    disabled={isSubmitDisable}
                    onClick={() => {
                      //data.sort((a, b) => b.rpwValue - a.rpwValue).map(val => console.log(val.rpwValue));
                      var d = data.sort((a, b) => b.rpwValue - a.rpwValue);
                      console.log(d.map(val => console.log(val.rpwValue)))
                      setData([]);
                      setData(d);
                    }} 
                    className="btn btn-warning rounded"
                    id="SortRPW"
                    title="Sort RPW"
                  > <i className="fa fa-sort"></i> Sort RPW
                  </button>
                  <div style={{ width: "5px" }} /> */}
                <button
                  //disabled={isSubmitDisable}
                  onClick={onSubmit}
                  className="btn btn-success  rounded"
                  title="Submit"
                >
                  {" "}
                  Submit
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default RPWMethodEdit;
