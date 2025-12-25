import React, { useState, useEffect, useContext } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
import { Button, Modal } from "react-bootstrap";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";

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
  Checkbox,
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

const inputStyle = {
  width: "100%",
  height: "30px",
  border: "1px solid #ced4da",
  borderRadius: "0.25rem",
};

function RPWMethodWSNCreate() {
  const { Id, WsnMasterId } = useParams();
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
      name: "P No",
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
      name: "Process SMV",
      selector: "processSmv",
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
    {
      name: "WSN",
      selector: "wsns",
    },
    {
      name: "Action",
      selector: "action",
    },
  ];

  const selectedListColumn = [
    {
      title: "WorkStation",
      field: "workStation",
    },
    {
      title: "Machine",
      field: "machine",
    },
    {
      title: "SMV",
      field: "smv",
    },
    {
      title: "Furniture",
      field: "furniture",
    },
    {
      title: "Technical Attachment",
      field: "technicalAtt",
    },
    {
      title: "Measurement",
      field: "measurement",
    },
    {
      title: "Process Criteria",
      field: "processCriteria",
    },
    // {
    //   title: "Action",
    //   render: (row) => <i
    //     className="fa fa-trash  text-danger opacity-80"
    //     title="Delete"
    //     style={{ cursor: 'pointer' }}
    //     onClick={() => {
    //       var slist = [];
    //       var allslist = [];
    //       var rpwdata = [];
    //       var allrpwData = [];
    //       if (row.id === 0) {
    //         slist = selectedList.filter((val) => val.rpwMethodDetailsId != row.rpwMethodDetailsId || val.workStation != row.workStation);
    //         allslist = allSelectedList.filter((val) => val.rpwMethodDetailsId != row.rpwMethodDetailsId || val.workStation != row.workStation);
    //       } else {
    //         slist = selectedList.map((val) => { return { ...val, ['active']: val.id === row.id ? 2 : val.active } });
    //         allslist = allSelectedList.map((val) => { return { ...val, ['active']: val.id === row.id ? 2 : val.active } });
    //       }
    //       rpwdata = data.map((rowData) => {
    //         return { ...rowData, ['wsns']: allslist.filter(val => val.rpwMethodDetailsId === rowData.rpwMethodDetailsId && val.active === 1).map(val => val.workStation).sort().join(', ') }
    //       });
    //       allrpwData = rpwDataList.map((allRowData) => {
    //         return { ...allRowData, ['wsns']: allslist.filter(val => val.rpwMethodDetailsId === allRowData.rpwMethodDetailsId && val.active === 1).map(val => val.workStation).sort().join(', ') }
    //       });

    //       allslist.some((item) => item.active === 1 && parseInt(item.workStation.split('-')[1]) > parseInt(maxWSN)) ? setValidWSN(false) : setValidWSN(true);
    //       setSelectedList(slist);
    //       setAllSelectedList(allslist);
    //       setData(rpwdata);
    //       setRpwDataList(allrpwData);
    //     }}
    //   />,
    // }
  ];
  const [columns, setColumns] = useState([]);
  const [data, setData] = useState([]);
  const classes = useStyles();
  const [filters, setFilters] = useState({});
  const [rpwMasterDetails, setRpwMasterDetails] = useState("");
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [isShow, setIsShow] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [styleValue, setStyleValue] = useState(null);
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [itemValue, setItemValue] = useState(null);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [sizeValue, setSizeValue] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [versionOption, setVersionOption] = useState(null);
  const [selectedVersion, setSelectedVersion] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [rpwDataList, setRpwDataList] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [isRPWDisable, setIsRPWDisable] = useState(true);
  const [dublicateSlList, setDublicateSlList] = useState([]);
  const [predecessorSlList, setPredecessorSlList] = useState([]);

  const [isModalShow, setIsModalShow] = useState(false);
  const [rowData, setRowData] = useState([]);

  const [machineOptions, setMachineOptions] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
  });
  const [furnitureOption, setFurnitureOption] = useState([]);
  const [selectedFurniture, setSelectedFurniture] = useState({
    label: "",
    value: "",
  });
  const [processCriteriaOption, setProcessCriteriaOption] = useState([
    { value: 1, label: "Critical" },
    { value: 2, label: "Semi Critical" },
    { value: 3, label: "Normal" },
  ]);
  const [selectedProcessCriteria, setSelectedProcessCriteria] = useState({
    label: "",
    value: "",
  });
  const [workStation, setWorkStation] = useState(null);
  const [smv, setSmv] = useState("");
  const [technicalAttachment, setTechnicalAttachment] = useState(null);
  const [measurement, setMeasurement] = useState(null);
  const [allSelectedList, setAllSelectedList] = useState([]);
  const [selectedList, setSelectedList] = useState([]);
  const [maxWSN, setMaxWSN] = useState(null);
  const [workingHour, setWorkingHour] = useState(null);
  const [minProduction, setMinProduction] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [batchSize, setBatchSize] = useState(null);

  const [validWSN, setValidWSN] = useState(
    parseInt(WsnMasterId) === 0 ? false : true
  );
  const [sortedColumns, setSortedColumns] = useState("");
  const [info, setInfo] = useState(null);

  const { register, control, reset } = useForm({
    mode: "onTouched",
  });

  const [isAllSelected, setIsAllSelected] = useState(0);
  const [wsnKey, setWsnKey] = useState("");

  // const handleSelectAllClick = (event) => {
  //   if (event.target.checked) {
  //     const newSelecteds = data.map((row) => row.SL); // Adjust based on your row ID key
  //     setSelectedRows(newSelecteds);
  //   } else {
  //     setSelectedRows([]);
  //   }
  // };

  // const handleClick = (event, sl) => {
  //   const selectedIndex = selectedRows.indexOf(sl);
  //   let newSelected = [];

  //   if (selectedIndex === -1) {
  //     newSelected = newSelected.concat(selectedRows, sl);
  //   } else if (selectedIndex === 0) {
  //     newSelected = newSelected.concat(selectedRows.slice(1));
  //   } else if (selectedIndex === selectedRows.length - 1) {
  //     newSelected = newSelected.concat(selectedRows.slice(0, -1));
  //   } else if (selectedIndex > 0) {
  //     newSelected = newSelected.concat(
  //       selectedRows.slice(0, selectedIndex),
  //       selectedRows.slice(selectedIndex + 1),
  //     );
  //   }

  //   setSelectedRows(newSelected);
  // };

  useEffect(() => {
    resetMaster();
  }, []);

  const resetForm = (e) => {
    setWorkStation(null);
    setSmv("");
    setTechnicalAttachment(null);
    setMeasurement(null);
    setSelectedMachine({ label: "", value: "" });
    setSelectedFurniture({ label: "", value: "" });
    setSelectedProcessCriteria({ label: "", value: "" });
    setSelectedList([]);
    setRowData([]);
  };

  const resetMaster = (e) => {
    setIsLoading(true);
    setMaxWSN("");
    setValidWSN(false);
    setWorkingHour("");
    setMinProduction("");
    setEfficiency("");
    setInfo("");
    setFilters({});
    setRpwDataList([]);
    setIsRPWDisable(true);
    setData([]);
    setIsAllSelected(0);
    handleFind();
  };
  const handleFind = async () => {
    await instance
      .post(
        `PaperLayout/get_rpw_method_master_details_info_pending/${encodeURIComponent(
          parseInt(Id)
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setRpwMasterDetails(result[0]);
          setSelectedBuyer({
            label: result[0].buyerName,
            value: result[0].buyerId,
          });
          setSelectedSeason({
            label: result[0].seasonName,
            value: result[0].seasonId,
          });
          setSelectedStyle({
            label: result[0].styleName,
            value: result[0].styleId,
          });
          setSelectedItem({
            label: result[0].itemName,
            value: result[0].itemId,
          });
          setSelectedOperation({
            label: result[0].operationName,
            value: result[0].operationId,
          });
          setSelectedSize({
            label: result[0].sizeName,
            value: result[0].sizeName,
          });
          setSelectedVersion({
            label: result[0].version,
            value: result[0].version,
          });
          setMaxWSN(result[0].maxWsn);
          if (parseInt(WsnMasterId) !== 0) {
            setWorkingHour(result[0].workingHour ? result[0].workingHour : "");
            setMinProduction(
              result[0].minProduction ? result[0].minProduction : ""
            );
            setEfficiency(result[0].efficiency ? result[0].efficiency : "");

            if (result[0]?.bpt) {
              setInfo({
                bpt: result[0].bpt,
                lpt: result[0].lpt,
                hpt: result[0].hpt,
                totalSmv: result[0].totalSmv,
                MaxWSN: result[0].maxWsn,
              });
            }
          }
          setColumns(allcolumns);
          loadEditedData(result[0].details);
        } else {
          toast.error("No Data Found !");
        }
      });

    setIsLoading(false);
  };

  const loadEditedData = async (detailsList) => {
    setAllSelectedList([]);
    var wsnList = [];
    if (parseInt(WsnMasterId) !== 0) {
      await instance
        .post(
          `PaperLayout/Get_RPW_Method_WSN_List/${encodeURIComponent(
            parseInt(Id)
          )}/${encodeURIComponent(parseInt(WsnMasterId))}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            wsnList = result;
            setAllSelectedList(result);
          }
        });
    }

    var wsnsAdded = detailsList;
    // .map((row) => {
    //   return {
    //     ...row,
    //     ["wsns"]: wsnList
    //       .filter((val) => val.rpwMethodDetailsId === row.rpwMethodDetailsId)
    //       .map((val) => val.workStation)
    //       .sort()
    //       .join(", "),
    //   };
    // });
    setRpwDataList(wsnsAdded.sort((a, b) => b.rpwValue - a.rpwValue));
    setData(wsnsAdded.sort((a, b) => b.rpwValue - a.rpwValue));
  };

  const loadMachine = () => {
    return instance.post("Common/GetDropDownMachine").then((res) => {
      var machinedata = res.data.res;
      if (machinedata.length > 0) setMachineOptions(machinedata);
    });
  };
  const loadFurniture = () => {
    return instance.post("Common/GetDropDownFurniture").then((res) => {
      var ParseData = res.data.res;
      if (ParseData.length > 0) {
        ParseData.forEach((element) => {
          element.value = element.label;
        });
        setFurnitureOption(ParseData);
      }
    });
  };

  const handleFilterChange = (column, value) => {
    setIsRPWDisable(true);
    setFilters({ ...filters, [column]: value });
    var presentFilters = { ...filters, [column]: value };
    const filteredData = rpwDataList.filter((row) =>
      Object.keys(presentFilters).every((key) =>
        String(row[key])
          .toLowerCase()
          .includes(presentFilters[key]?.toLowerCase() || "")
      )
    );
    setData(
      filteredData
        .sort((a, b) => b.rpwValue - a.rpwValue)
        .sort((a, b) => {
          if (a.wsnss === 0 && b.wsnss !== 0) return 1;
          if (a.wsnss !== 0 && b.wsnss === 0) return -1;
          if (a.wsnss === 0 && b.wsnss === 0) return 0;
          return a.wsnss - b.wsnss;
        })
    );
  };

  const sortByColumn = (column) => {
    setSortedColumns({
      [column]:
        !sortedColumns[column] || sortedColumns[column] === "dsc"
          ? "asc"
          : "dsc",
    });
    if (!sortedColumns[column] || sortedColumns[column] === "dsc") {
      setRpwDataList(rpwDataList.sort((a, b) => a[column] - b[column]));
      setData(data.sort((a, b) => a[column] - b[column]));
    } else {
      setRpwDataList(rpwDataList.sort((a, b) => b[column] - a[column]));
      setData(data.sort((a, b) => b[column] - a[column]));
    }
  };

  const calculateWorkstations = (
    data,
    workingHour,
    minProduction,
    efficiency
  ) => {
    const bpt = ((workingHour * 60) / minProduction) * (efficiency / 100);
    const totalSmv = data.reduce((sum, item) => sum + item.smv, 0);
    const suggestedWorkstations = totalSmv / bpt;
    const workstationRange = {
      min: Math.floor(suggestedWorkstations * 0.9),
      max: Math.ceil(suggestedWorkstations * 1.1),
    };

    console.log("Suggested Workstations:", suggestedWorkstations);
    console.log("Workstation Range:", workstationRange);
    return {
      bpt: bpt,
      lpt: bpt * 0.9,
      hpt: bpt * 1.1,
      workstationRange,
      totalSmv: totalSmv,
    };
  };

  // const [wSNArr, setWSNArr] = useState([[]]); // React state for workstations
  // const [mainData, setMainData] = useState([]); // React state for workstations

  //let leftOverProcess = [];
  let mainData = []; // Temporary array to hold data
  let wSNArr = [[]]; // Temporary array to hold data

  const myFunctionNew = (data, bpt, lpt, hpt, workstationRange) => {
    mainData = data.sort((a, b) => b.rpwValue - a.rpwValue);

    mainData.forEach((element, index) => {
      const stitchClass = element.stitchClass;
      let elementSMV = element.smv;
      var nextTen = [];
      if (mainData.length === 1) {
        nextTen = [];
      } else if (mainData.length <= batchSize) {
        nextTen = mainData;
      } else {
        if (stitchClass === "1000") {
          nextTen = mainData
            .slice(index + 1, index + 6)
            .sort((a, b) => b.rpwValue - a.rpwValue);
        } else if (
          stitchClass === "5000" ||
          stitchClass === "6000" ||
          stitchClass === "2000" ||
          stitchClass === "4000" ||
          stitchClass === "3045" ||
          stitchClass === "3000"
        ) {
          nextTen = mainData
            .slice(index + 1, index + 21)
            .sort((a, b) => b.rpwValue - a.rpwValue);
        } else {
          //nextTen = mainData.slice(index + 1, index + 11).sort((a, b) => b.rpwValue - a.rpwValue);

          let currentIndex = index + (batchSize + 1);

          let totalSmv = 0;
          let nextTenCheck = [];

          while (totalSmv <= hpt) {
            // Get next batch and filter out unwanted stitchClasses
            const nextBatch = mainData
              .slice(index + 1, currentIndex)
              .sort((a, b) => b.rpwValue - a.rpwValue)
              .filter(
                (item) =>
                  !["5000", "6000", "2000", "4000", "3045", "3000"].includes(
                    item.stitchClass
                  )
              );

            nextTenCheck = nextTenCheck.concat(nextBatch);

            totalSmv = nextTenCheck.reduce((sum, item) => sum + item.smv, 0);

            // If totalSmv exceeded, break before adding more
            if (totalSmv >= hpt) {
              nextTen = mainData
                .slice(index + 1, currentIndex)
                .sort((a, b) => b.rpwValue - a.rpwValue);
              break;
            }

            currentIndex += 5;
          }
        }
      }

      // nextTen = [...nextTen, ...leftOverProcess].sort(
      //   (a, b) => b.rpwValue - a.rpwValue
      // );
      nextTen = [...nextTen].sort((a, b) => b.rpwValue - a.rpwValue);
      if (element.sl === 7) {
      }
      if (elementSMV > hpt * 1.02) {
        while (elementSMV > 0) {
          if (elementSMV >= hpt) {
            // Create a chunk of hpt
            let newElement = { ...element, smv: Number(hpt.toFixed(2)) };
            if (wSNArr[0].length === 0) {
              wSNArr[0].push(newElement);
            } else {
              wSNArr.push([]);
              wSNArr[wSNArr.length - 1].push(newElement);
            }

            elementSMV -= Number(hpt.toFixed(2));
            if (elementSMV < 0.05) {
              wSNArr[wSNArr.length - 1][0].smv = Number(
                elementSMV + wSNArr[wSNArr.length - 1][0].smv
              ).toFixed(2);
              elementSMV = 0;
              mainData.splice(index, 1);
            }
          } else {
            let newElement = { ...element, smv: Number(elementSMV.toFixed(2)) };
            mainData.splice(index, 1);
            // if (elementSMV >= lpt) {
            //   wSNArr.push([]);
            //   wSNArr[wSNArr.length - 1].push(newElement);
            // } else {
            //   leftOverProcess.push(newElement);
            // }
            wSNArr.push([]);
            wSNArr[wSNArr.length - 1].push(newElement);
            const matchingStitchClass = nextTen.filter(
              (item) => item.stitchClass === stitchClass
            );
            if (matchingStitchClass.length > 0) {
              // eslint-disable-next-line no-loop-func
              matchingStitchClass.forEach((element) => {
                const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[wSNArr.length - 1].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              });
              if (stitchClass === "5000") {
                const HP = nextTen.filter(
                  (item) => item.stitchClass === "5000"
                );
                if (HP) {
                  // eslint-disable-next-line no-loop-func
                  HP.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "6000") {
                const Teg = nextTen.filter(
                  (item) => item.stitchClass === "6000"
                );
                if (Teg) {
                  // eslint-disable-next-line no-loop-func
                  Teg.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "4000") {
                const SS = nextTen.filter(
                  (item) => item.stitchClass === "4000"
                );
                if (SS) {
                  // eslint-disable-next-line no-loop-func
                  SS.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "2000") {
                const IRON = nextTen.filter(
                  (item) => item.stitchClass === "2000"
                );
                if (IRON) {
                  // eslint-disable-next-line no-loop-func
                  IRON.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "602") {
                const KANSAI = nextTen.filter(
                  (item) => item.stitchClass === "602"
                );
                if (KANSAI) {
                  KANSAI.forEach((element) => {});
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                }
              } else if (stitchClass === "602F") {
                const KANSAIF = nextTen.filter(
                  (item) => item.stitchClass === "602F"
                );
                if (KANSAIF) {
                  // eslint-disable-next-line no-loop-func
                  KANSAIF.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass.startsWith("401*")) {
                const FOA = nextTen.filter((item) =>
                  item.stitchClass.startsWith("401*")
                );
                if (FOA) {
                  FOA.forEach((element) => {});
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                }
              } else if (stitchClass === "304EMB") {
                const EMBHOLE = nextTen.filter(
                  (item) => item.stitchClass === "1000"
                );
                if (EMBHOLE) {
                  // eslint-disable-next-line no-loop-func
                  EMBHOLE.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "301APW") {
                const APW = nextTen.filter(
                  (item) => item.stitchClass === "301APW"
                );
                if (APW) {
                  // eslint-disable-next-line no-loop-func
                  APW.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "304ECJM") {
                const ECJM = nextTen.filter(
                  (item) => item.stitchClass === "304ECJM"
                );
                if (ECJM) {
                  // eslint-disable-next-line no-loop-func
                  ECJM.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "3000") {
                const BRTKCY = nextTen.filter(
                  (item) =>
                    item.stitchClass === "3045" ||
                    item.stitchClass === "301CY" ||
                    item.stitchClass === "1000"
                );
                if (BRTKCY) {
                  // eslint-disable-next-line no-loop-func
                  BRTKCY.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000")
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else {
                // eslint-disable-next-line no-loop-func
                nextTen.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (element.stitchClass === "5000") {
                    if (
                      uniqueStitchClasses.has("5000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "6000") {
                    if (
                      uniqueStitchClasses.has("6000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "4000") {
                    if (
                      uniqueStitchClasses.has("4000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "2000") {
                    if (
                      uniqueStitchClasses.has("2000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "602") {
                    if (
                      uniqueStitchClasses.has("602") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "602F") {
                    if (
                      uniqueStitchClasses.has("602F") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass.startsWith("401*")) {
                    if (
                      [...uniqueStitchClasses].some((stitchClass) =>
                        stitchClass.startsWith("401*")
                      ) &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "304EMB") {
                    if (
                      (uniqueStitchClasses.has("1000") ||
                        uniqueStitchClasses.has("304EMB")) &&
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "301APW") {
                    if (
                      uniqueStitchClasses.has("301APW") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "304ECJM") {
                    if (
                      uniqueStitchClasses.has("304ECJM") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "3000") {
                    if (
                      (uniqueStitchClasses.has("3045") ||
                        uniqueStitchClasses.has("301CY") ||
                        uniqueStitchClasses.has("1000") ||
                        uniqueStitchClasses.has("3000")) &&
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else {
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  }
                });
              }
            } else {
              if (stitchClass === "5000") {
                const HP = nextTen.filter(
                  (item) => item.stitchClass === "5000"
                );
                if (HP) {
                  // eslint-disable-next-line no-loop-func
                  HP.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "6000") {
                const Teg = nextTen.filter(
                  (item) => item.stitchClass === "6000"
                );
                if (Teg) {
                  // eslint-disable-next-line no-loop-func
                  Teg.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "4000") {
                const SS = nextTen.filter(
                  (item) => item.stitchClass === "4000"
                );
                if (SS) {
                  // eslint-disable-next-line no-loop-func
                  SS.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "2000") {
                const IRON = nextTen.filter(
                  (item) => item.stitchClass === "2000"
                );
                if (IRON) {
                  // eslint-disable-next-line no-loop-func
                  IRON.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "602") {
                const KANSAI = nextTen.filter(
                  (item) => item.stitchClass === "602"
                );
                if (KANSAI) {
                  KANSAI.forEach((element) => {});
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                }
              } else if (stitchClass === "602F") {
                const KANSAIF = nextTen.filter(
                  (item) => item.stitchClass === "602F"
                );
                if (KANSAIF) {
                  // eslint-disable-next-line no-loop-func
                  KANSAIF.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass.startsWith("401*")) {
                const FOA = nextTen.filter((item) =>
                  item.stitchClass.startsWith("401*")
                );
                if (FOA) {
                  FOA.forEach((element) => {});
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                }
              } else if (stitchClass === "304EMB") {
                const EMBHOLE = nextTen.filter(
                  (item) => item.stitchClass === "1000"
                );
                if (EMBHOLE) {
                  // eslint-disable-next-line no-loop-func
                  EMBHOLE.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "301APW") {
                const APW = nextTen.filter(
                  (item) => item.stitchClass === "301APW"
                );
                if (APW) {
                  // eslint-disable-next-line no-loop-func
                  APW.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "304ECJM") {
                const ECJM = nextTen.filter(
                  (item) => item.stitchClass === "304ECJM"
                );
                if (ECJM) {
                  // eslint-disable-next-line no-loop-func
                  ECJM.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else if (stitchClass === "3000") {
                const BRTKCY = nextTen.filter(
                  (item) =>
                    item.stitchClass === "3045" ||
                    item.stitchClass === "301CY" ||
                    item.stitchClass === "1000"
                );
                if (BRTKCY) {
                  // eslint-disable-next-line no-loop-func
                  BRTKCY.forEach((element) => {
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000")
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                      const matchIndexTen = nextTen.findIndex(
                        (item) => item === element
                      );
                      if (matchIndexTen !== -1) {
                        nextTen.splice(matchIndexTen, 1);
                      }
                    }
                  });
                }
              } else {
                // eslint-disable-next-line no-loop-func
                nextTen.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (element.stitchClass === "5000") {
                    if (
                      uniqueStitchClasses.has("5000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "6000") {
                    if (
                      uniqueStitchClasses.has("6000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "4000") {
                    if (
                      uniqueStitchClasses.has("4000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "2000") {
                    if (
                      uniqueStitchClasses.has("2000") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "602") {
                    if (
                      uniqueStitchClasses.has("602") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "602F") {
                    if (
                      uniqueStitchClasses.has("602F") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass.startsWith("401*")) {
                    if (
                      [...uniqueStitchClasses].some((stitchClass) =>
                        stitchClass.startsWith("401*")
                      ) &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "304EMB") {
                    if (
                      (uniqueStitchClasses.has("1000") ||
                        uniqueStitchClasses.has("304EMB")) &&
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "301APW") {
                    if (
                      uniqueStitchClasses.has("301APW") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "304ECJM") {
                    if (
                      uniqueStitchClasses.has("304ECJM") &&
                      totalSmv + element.smv <= hpt &&
                      uniqueStitchClasses.size < 2
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else if (element.stitchClass === "3000") {
                    if (
                      (uniqueStitchClasses.has("3045") ||
                        uniqueStitchClasses.has("301CY") ||
                        uniqueStitchClasses.has("1000") ||
                        uniqueStitchClasses.has("3000")) &&
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  } else {
                    const uniqueStitchClasses = new Set(
                      wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                    );
                    const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                      (sum, item) => sum + item.smv,
                      0
                    );
                    if (
                      totalSmv + element.smv <= hpt &&
                      (uniqueStitchClasses.size < 2 ||
                        element.stitchClass === "1000" ||
                        uniqueStitchClasses.has(element.stitchClass))
                    ) {
                      wSNArr[wSNArr.length - 1].push(element);
                      const matchIndex = mainData.findIndex(
                        (item) => item === element
                      );
                      if (matchIndex !== -1) {
                        mainData.splice(matchIndex, 1);
                      }
                    }
                  }
                });
              }
            }

            elementSMV = 0;
          }
        }

        // const matchIndex = mainData.findIndex((item) => item === element);
        // if (matchIndex !== -1) {
        //   mainData.splice(matchIndex, 1);
        // }
        // const matchIndexTen = nextTen.findIndex((item) => item === element);
        // if (matchIndexTen !== -1) {
        //   nextTen.splice(matchIndexTen, 1);
        // }
      } else {
        if (wSNArr[0].length === 0) {
          wSNArr[0].push(element);
          mainData.splice(index, 1);
          const matchingStitchClass = nextTen.filter(
            (item) => item.stitchClass === stitchClass
          );
          if (matchingStitchClass.length > 0) {
            matchingStitchClass.forEach((element) => {
              const totalSmv = wSNArr[0].reduce(
                (sum, item) => sum + item.smv,
                0
              );
              const uniqueStitchClasses = new Set(
                wSNArr[0].map((item) => item.stitchClass)
              );
              if (
                totalSmv + element.smv <= hpt &&
                uniqueStitchClasses.size < 2
              ) {
                wSNArr[0].push(element);
                const matchIndex = mainData.findIndex(
                  (item) => item === element
                );
                if (matchIndex !== -1) {
                  mainData.splice(matchIndex, 1);
                }
                const matchIndexTen = nextTen.findIndex(
                  (item) => item === element
                );
                if (matchIndexTen !== -1) {
                  nextTen.splice(matchIndexTen, 1);
                }
              }
            });
            if (stitchClass === "5000") {
              const HP = nextTen.filter((item) => item.stitchClass === "5000");
              if (HP) {
                HP.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "6000") {
              const Teg = nextTen.filter((item) => item.stitchClass === "6000");
              if (Teg) {
                Teg.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "4000") {
              const SS = nextTen.filter((item) => item.stitchClass === "4000");
              if (SS) {
                SS.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "2000") {
              const IRON = nextTen.filter(
                (item) => item.stitchClass === "2000"
              );
              if (IRON) {
                IRON.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "602") {
              const KANSAI = nextTen.filter(
                (item) => item.stitchClass === "602"
              );
              if (KANSAI) {
                KANSAI.forEach((element) => {});
                const totalSmv = wSNArr[0].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[0].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[0].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "602F") {
              const KANSAIF = nextTen.filter(
                (item) => item.stitchClass === "602F"
              );
              if (KANSAIF) {
                KANSAIF.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass.startsWith("401*")) {
              const FOA = nextTen.filter((item) =>
                item.stitchClass.startsWith("401*")
              );
              if (FOA) {
                FOA.forEach((element) => {});
                const totalSmv = wSNArr[0].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[0].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[0].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "304EMB") {
              const EMBHOLE = nextTen.filter(
                (item) => item.stitchClass === "1000"
              );
              if (EMBHOLE) {
                EMBHOLE.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "301APW") {
              const APW = nextTen.filter(
                (item) => item.stitchClass === "301APW"
              );
              if (APW) {
                APW.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "304ECJM") {
              const ECJM = nextTen.filter(
                (item) => item.stitchClass === "304ECJM"
              );
              if (ECJM) {
                ECJM.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "3000") {
              const BRTKCY = nextTen.filter(
                (item) =>
                  item.stitchClass === "3045" ||
                  item.stitchClass === "301CY" ||
                  item.stitchClass === "1000"
              );
              if (BRTKCY) {
                BRTKCY.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000")
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else {
              nextTen.forEach((element) => {
                const totalSmv = wSNArr[0].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[0].map((item) => item.stitchClass)
                );
                if (element.stitchClass === "5000") {
                  if (
                    uniqueStitchClasses.has("5000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "6000") {
                  if (
                    uniqueStitchClasses.has("6000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "4000") {
                  if (
                    uniqueStitchClasses.has("4000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "2000") {
                  if (
                    uniqueStitchClasses.has("2000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602") {
                  if (
                    uniqueStitchClasses.has("602") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602F") {
                  if (
                    uniqueStitchClasses.has("602F") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass.startsWith("401*")) {
                  if (
                    [...uniqueStitchClasses].some((stitchClass) =>
                      stitchClass.startsWith("401*")
                    ) &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304EMB") {
                  if (
                    (uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("304EMB")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "301APW") {
                  if (
                    uniqueStitchClasses.has("301APW") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304ECJM") {
                  if (
                    uniqueStitchClasses.has("304ECJM") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "3000") {
                  if (
                    (uniqueStitchClasses.has("3045") ||
                      uniqueStitchClasses.has("301CY") ||
                      uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("3000")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                }
              });
            }
          } else {
            if (stitchClass === "5000") {
              const HP = nextTen.filter((item) => item.stitchClass === "5000");
              if (HP) {
                HP.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "6000") {
              const Teg = nextTen.filter((item) => item.stitchClass === "6000");
              if (Teg) {
                Teg.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "4000") {
              const SS = nextTen.filter((item) => item.stitchClass === "4000");
              if (SS) {
                SS.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "2000") {
              const IRON = nextTen.filter(
                (item) => item.stitchClass === "2000"
              );
              if (IRON) {
                IRON.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "602") {
              const KANSAI = nextTen.filter(
                (item) => item.stitchClass === "602"
              );
              if (KANSAI) {
                KANSAI.forEach((element) => {});
                const totalSmv = wSNArr[0].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[0].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[0].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "602F") {
              const KANSAIF = nextTen.filter(
                (item) => item.stitchClass === "602F"
              );
              if (KANSAIF) {
                KANSAIF.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass.startsWith("401*")) {
              const FOA = nextTen.filter((item) =>
                item.stitchClass.startsWith("401*")
              );
              if (FOA) {
                FOA.forEach((element) => {});
                const totalSmv = wSNArr[0].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[0].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[0].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "304EMB") {
              const EMBHOLE = nextTen.filter(
                (item) => item.stitchClass === "1000"
              );
              if (EMBHOLE) {
                EMBHOLE.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "301APW") {
              const APW = nextTen.filter(
                (item) => item.stitchClass === "301APW"
              );
              if (APW) {
                APW.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }

                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "304ECJM") {
              const ECJM = nextTen.filter(
                (item) => item.stitchClass === "304ECJM"
              );
              if (ECJM) {
                ECJM.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "3000") {
              const BRTKCY = nextTen.filter(
                (item) =>
                  item.stitchClass === "3045" ||
                  item.stitchClass === "301CY" ||
                  item.stitchClass === "1000"
              );
              if (BRTKCY) {
                BRTKCY.forEach((element) => {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000")
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else {
              nextTen.forEach((element) => {
                const totalSmv = wSNArr[0].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[0].map((item) => item.stitchClass)
                );
                if (element.stitchClass === "5000") {
                  if (
                    uniqueStitchClasses.has("5000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "6000") {
                  if (
                    uniqueStitchClasses.has("6000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "4000") {
                  if (
                    uniqueStitchClasses.has("4000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "2000") {
                  if (
                    uniqueStitchClasses.has("2000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602") {
                  if (
                    uniqueStitchClasses.has("602") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602F") {
                  if (
                    uniqueStitchClasses.has("602F") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass.startsWith("401*")) {
                  if (
                    [...uniqueStitchClasses].some((stitchClass) =>
                      stitchClass.startsWith("401*")
                    ) &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304EMB") {
                  if (
                    (uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("304EMB")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "301APW") {
                  if (
                    uniqueStitchClasses.has("301APW") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304ECJM") {
                  if (
                    uniqueStitchClasses.has("304ECJM") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "3000") {
                  if (
                    (uniqueStitchClasses.has("3045") ||
                      uniqueStitchClasses.has("301CY") ||
                      uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("3000")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else {
                  const totalSmv = wSNArr[0].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[0].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[0].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                }
              });
            }
          }
        } else {
          wSNArr.push([]);

          if (wSNArr.length === 32) {
          }
          //
          wSNArr[wSNArr.length - 1].push(element);
          mainData.splice(index, 1);
          const matchingStitchClass = nextTen.filter(
            (item) => item.stitchClass === stitchClass
          );
          if (matchingStitchClass.length > 0) {
            matchingStitchClass.forEach((element) => {
              const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                (sum, item) => sum + item.smv,
                0
              );
              const uniqueStitchClasses = new Set(
                wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
              );
              if (
                totalSmv + element.smv <= hpt &&
                uniqueStitchClasses.size < 2
              ) {
                wSNArr[wSNArr.length - 1].push(element);
                const matchIndex = mainData.findIndex(
                  (item) => item === element
                );
                if (matchIndex !== -1) {
                  mainData.splice(matchIndex, 1);
                }
                const matchIndexTen = nextTen.findIndex(
                  (item) => item === element
                );
                if (matchIndexTen !== -1) {
                  nextTen.splice(matchIndexTen, 1);
                }
              }
            });
            if (stitchClass === "5000") {
              const HP = nextTen.filter((item) => item.stitchClass === "5000");
              if (HP) {
                HP.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "6000") {
              const Teg = nextTen.filter((item) => item.stitchClass === "6000");
              if (Teg) {
                Teg.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "4000") {
              const SS = nextTen.filter((item) => item.stitchClass === "4000");
              if (SS) {
                SS.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "2000") {
              const IRON = nextTen.filter(
                (item) => item.stitchClass === "2000"
              );
              if (IRON) {
                IRON.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "602") {
              const KANSAI = nextTen.filter(
                (item) => item.stitchClass === "602"
              );
              if (KANSAI) {
                KANSAI.forEach((element) => {});
                const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[wSNArr.length - 1].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "602F") {
              const KANSAIF = nextTen.filter(
                (item) => item.stitchClass === "602F"
              );
              if (KANSAIF) {
                KANSAIF.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass.startsWith("401*")) {
              const FOA = nextTen.filter((item) =>
                item.stitchClass.startsWith("401*")
              );
              if (FOA) {
                FOA.forEach((element) => {});
                const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[wSNArr.length - 1].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "304EMB") {
              const EMBHOLE = nextTen.filter(
                (item) => item.stitchClass === "1000"
              );
              if (EMBHOLE) {
                EMBHOLE.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "301APW") {
              const APW = nextTen.filter(
                (item) => item.stitchClass === "301APW"
              );
              if (APW) {
                APW.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "304ECJM") {
              const ECJM = nextTen.filter(
                (item) => item.stitchClass === "304ECJM"
              );
              if (ECJM) {
                ECJM.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "3000") {
              const BRTKCY = nextTen.filter(
                (item) =>
                  item.stitchClass === "3045" ||
                  item.stitchClass === "301CY" ||
                  item.stitchClass === "1000"
              );
              if (BRTKCY) {
                BRTKCY.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000")
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else {
              nextTen.forEach((element) => {
                const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                );
                if (element.stitchClass === "5000") {
                  if (
                    uniqueStitchClasses.has("5000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "6000") {
                  if (
                    uniqueStitchClasses.has("6000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "4000") {
                  if (
                    uniqueStitchClasses.has("4000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "2000") {
                  if (
                    uniqueStitchClasses.has("2000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602") {
                  if (
                    uniqueStitchClasses.has("602") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602F") {
                  if (
                    uniqueStitchClasses.has("602F") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass.startsWith("401*")) {
                  if (
                    [...uniqueStitchClasses].some((stitchClass) =>
                      stitchClass.startsWith("401*")
                    ) &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304EMB") {
                  if (
                    (uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("304EMB")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "301APW") {
                  if (
                    uniqueStitchClasses.has("301APW") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304ECJM") {
                  if (
                    uniqueStitchClasses.has("304ECJM") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "3000") {
                  if (
                    (uniqueStitchClasses.has("3045") ||
                      uniqueStitchClasses.has("301CY") ||
                      uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("3000")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else {
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                }
              });
            }
          } else {
            if (stitchClass === "5000") {
              const HP = nextTen.filter((item) => item.stitchClass === "5000");
              if (HP) {
                HP.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "6000") {
              const Teg = nextTen.filter((item) => item.stitchClass === "6000");
              if (Teg) {
                Teg.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "4000") {
              const SS = nextTen.filter((item) => item.stitchClass === "4000");
              if (SS) {
                SS.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "2000") {
              const IRON = nextTen.filter(
                (item) => item.stitchClass === "2000"
              );
              if (IRON) {
                IRON.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "602") {
              const KANSAI = nextTen.filter(
                (item) => item.stitchClass === "602"
              );
              if (KANSAI) {
                KANSAI.forEach((element) => {});
                const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[wSNArr.length - 1].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "602F") {
              const KANSAIF = nextTen.filter(
                (item) => item.stitchClass === "602F"
              );
              if (KANSAIF) {
                KANSAIF.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass.startsWith("401*")) {
              const FOA = nextTen.filter((item) =>
                item.stitchClass.startsWith("401*")
              );
              if (FOA) {
                FOA.forEach((element) => {});
                const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                );
                if (
                  totalSmv + element.smv <= hpt &&
                  uniqueStitchClasses.size < 2
                ) {
                  wSNArr[wSNArr.length - 1].push(element);
                  const matchIndex = mainData.findIndex(
                    (item) => item === element
                  );
                  if (matchIndex !== -1) {
                    mainData.splice(matchIndex, 1);
                  }
                  const matchIndexTen = nextTen.findIndex(
                    (item) => item === element
                  );
                  if (matchIndexTen !== -1) {
                    nextTen.splice(matchIndexTen, 1);
                  }
                }
              }
            } else if (stitchClass === "304EMB") {
              const EMBHOLE = nextTen.filter(
                (item) => item.stitchClass === "1000"
              );
              if (EMBHOLE) {
                EMBHOLE.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "301APW") {
              const APW = nextTen.filter(
                (item) => item.stitchClass === "301APW"
              );
              if (APW) {
                APW.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "304ECJM") {
              const ECJM = nextTen.filter(
                (item) => item.stitchClass === "304ECJM"
              );
              if (ECJM) {
                ECJM.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else if (stitchClass === "3000") {
              const BRTKCY = nextTen.filter(
                (item) =>
                  item.stitchClass === "3045" ||
                  item.stitchClass === "301CY" ||
                  item.stitchClass === "1000"
              );
              if (BRTKCY) {
                BRTKCY.forEach((element) => {
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000")
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                    const matchIndexTen = nextTen.findIndex(
                      (item) => item === element
                    );
                    if (matchIndexTen !== -1) {
                      nextTen.splice(matchIndexTen, 1);
                    }
                  }
                });
              }
            } else {
              nextTen.forEach((element) => {
                const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                  (sum, item) => sum + item.smv,
                  0
                );
                const uniqueStitchClasses = new Set(
                  wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                );
                if (element.stitchClass === "5000") {
                  if (
                    uniqueStitchClasses.has("5000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "6000") {
                  if (
                    uniqueStitchClasses.has("6000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "4000") {
                  if (
                    uniqueStitchClasses.has("4000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "2000") {
                  if (
                    uniqueStitchClasses.has("2000") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602") {
                  if (
                    uniqueStitchClasses.has("602") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "602F") {
                  if (
                    uniqueStitchClasses.has("602F") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass.startsWith("401*")) {
                  if (
                    [...uniqueStitchClasses].some((stitchClass) =>
                      stitchClass.startsWith("401*")
                    ) &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304EMB") {
                  if (
                    (uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("304EMB")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "301APW") {
                  if (
                    uniqueStitchClasses.has("301APW") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "304ECJM") {
                  if (
                    uniqueStitchClasses.has("304ECJM") &&
                    totalSmv + element.smv <= hpt &&
                    uniqueStitchClasses.size < 2
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else if (element.stitchClass === "3000") {
                  if (
                    (uniqueStitchClasses.has("3045") ||
                      uniqueStitchClasses.has("301CY") ||
                      uniqueStitchClasses.has("1000") ||
                      uniqueStitchClasses.has("3000")) &&
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                } else {
                  const uniqueStitchClasses = new Set(
                    wSNArr[wSNArr.length - 1].map((item) => item.stitchClass)
                  );
                  const totalSmv = wSNArr[wSNArr.length - 1].reduce(
                    (sum, item) => sum + item.smv,
                    0
                  );
                  if (
                    totalSmv + element.smv <= hpt &&
                    (uniqueStitchClasses.size < 2 ||
                      element.stitchClass === "1000" ||
                      uniqueStitchClasses.has(element.stitchClass))
                  ) {
                    wSNArr[wSNArr.length - 1].push(element);
                    const matchIndex = mainData.findIndex(
                      (item) => item === element
                    );
                    if (matchIndex !== -1) {
                      mainData.splice(matchIndex, 1);
                    }
                  }
                }
              });
            }
          }

          // console.log("else")
        }
      }

      // if (mainData.length === 0 && leftOverProcess.length > 0) {
      //   mainData = leftOverProcess;
      //   leftOverProcess = []; // Clear after assigning
      // }
      if (mainData.length > 0) {
        //  debugger
        myFunctionNew(mainData, bpt, lpt, hpt, workstationRange); // Restart the loop from the beginning
        return; // Prevent further iteration in the current call
      }
    });

    let arr = [];
    let arr2 = [];
    wSNArr.forEach((workstation, i) => {
      const totalSmv = workstation.reduce((sum, item) => sum + item.smv, 0);
      const uniqueStitchClasses = new Set(
        wSNArr[i].map((item) => item.stitchClass)
      );
      const machineName = new Set(wSNArr[i].map((item) => item.machineName));

      // Push data for each element into arr2 with workstation ID
      workstation.forEach((elem) => {
        const mergedObject = { ...elem, wsnID: i };
        arr2.push(mergedObject);
      });

      arr.push({
        ind: i,
        SMV: totalSmv,
        uniqueStitchClasses: uniqueStitchClasses,
        machineName: machineName,
      });
    });

    console.log(
      arr2.sort((a, b) => a.sl - b.sl),
      "arr2"
    );
    console.log(arr, "arr");

    //console.log(wSNArr, "WSNArr");
    return wSNArr;
  };

  const calculateAndAssignWorkstations = (data) => {
    let nextData = rpwDataList
      .map((item) => ({ ...item, wsns: "", wsnss: 0 }))
      .filter((item) => item.isSelected === 1)
      .sort((a, b) => b.rpwValue - a.rpwValue);

    const { bpt, lpt, hpt, workstationRange, totalSmv } = calculateWorkstations(
      data,
      workingHour,
      minProduction,
      efficiency
    );
    // let allWorkstations = processChunks(data, bpt, lpt, hpt, workstationRange);
    // let allWorkstations = myFunction(data, bpt, lpt, hpt, workstationRange);
    // let myFunctions = myFunction(data, bpt, lpt, hpt, workstationRange);
    let allWorkstations = myFunctionNew(data, bpt, lpt, hpt, workstationRange);

    //console.log("myFunctionNew",allWorkstations);
    //console.log("All Workstations:", allWorkstations);
    // let updatedDataWithWorkstations = [...nextData];
    let updatedDataWithWorkstations = [];
    allWorkstations.forEach((workstation, index) => {
      workstation.forEach((element) => {
        const newElement = {
          ...element,
          wsnss: index + 1,
          wsns: "WSN-" + (index + 1),
        };
        updatedDataWithWorkstations.push(newElement);
      });
    });

    // allWorkstations.forEach((workstation, index) => {
    //   workstation.forEach((element) => {
    //     const dataItem = updatedDataWithWorkstations.find(
    //       (data) => data.sl === element.sl
    //     );
    //     if (dataItem) {
    //       dataItem.wsnss = index + 1;
    //       dataItem.wsns = "WSN-" + (index + 1);
    //     }
    //   });
    // });

    setMaxWSN(allWorkstations.length);
    setValidWSN(true);
    setInfo({ bpt, lpt, hpt, totalSmv, MaxWSN: allWorkstations.length });
    debugger;
    let filteredData = rpwDataList
      .map((item) => ({ ...item, wsns: "", wsnss: 0 }))
      .filter((item) => item.isSelected !== 1)
      .sort((a, b) => b.rpwValue - a.rpwValue);
    let mainData = [...updatedDataWithWorkstations, ...filteredData]
      .map((item, i) => ({ ...item, key: i }))
      .sort((a, b) => {
        if (a.wsnss === 0 && b.wsnss !== 0) return 1;
        if (a.wsnss !== 0 && b.wsnss === 0) return -1;
        if (a.wsnss === 0 && b.wsnss === 0) return 0;
        return a.wsnss - b.wsnss;
      });
    setRpwDataList(mainData);
    setData(mainData);

    var wsnInfoList = [];
    mainData
      .filter((item) => item.isSelected === 1)
      .map((val) => {
        wsnInfoList.push({
          id: 0,
          key: val.key,
          rpwMethodMasterId: parseInt(Id),
          rpwMethodDetailsId: val.rpwMethodDetailsId,
          workStation: val.wsns,
          machine: val.machineName,
          machineId: parseInt(val.machineId),
          smv: val.smv,
          furnitureId: null,
          furniture: null,
          technicalAtt: null,
          measurement: null,
          processCriteria: null,
          processCriteriaId: null,
          active: 1,
        });
      });

    var lst1 = selectedList
      .map((val) => {
        return { ...val, ["active"]: 2 };
      })
      .filter((val) => val.id !== 0);
    var lst2 = allSelectedList
      .map((val) => {
        return { ...val, ["active"]: 2 };
      })
      .filter((val) => val.id !== 0);
    setSelectedList([...lst1, ...wsnInfoList]);
    setAllSelectedList([...lst2, ...wsnInfoList]);

    return { allWorkstations, updatedDataWithWorkstations };
  };

  const handleGenerateWSN = () => {
    if (workingHour && minProduction && efficiency && batchSize) {
      setFilters({});
      let filteredData = rpwDataList
        .map((item) => ({ ...item, wsns: "", wsnss: 0 }))
        .filter((item) => item.isSelected === 1)
        .sort((a, b) => b.rpwValue - a.rpwValue);
      if (filteredData.length === 0) {
        toast.error("Select Data First !");
        return;
      }
      const { allWorkstations, updatedDataWithWorkstations } =
        calculateAndAssignWorkstations(
          filteredData,
          workingHour,
          minProduction,
          efficiency
        );
      console.log("All Workstations:", allWorkstations);
      console.log(
        "Updated Data with Workstations:",
        updatedDataWithWorkstations
      );
    } else {
      toast.error(
        "Please Enter Working Hour , Min Production , Efficiency & Batch Size !"
      );
    }
  };

  const inputFields = (sl, column, value) => {
    return (
      <input
        readOnly={true}
        autoComplete="off"
        type={column === "sequence" ? "number" : "text"}
        style={{
          width: "100%",
          height: "27px",
          border: `1px solid ${
            (dublicateSlList.includes(sl) && column === "sequence") ||
            (predecessorSlList.includes(sl) && column === "predecessor")
              ? "red"
              : "#ced4da"
          }`,
          borderRadius: "0.25rem",
        }}
        key={sl + "-" + column + "-input"}
        name="Process"
        ref={register}
        value={value}
        onChange={(e) => {
          const updatedRpwDataList = rpwDataList.map((item) => {
            if (item.sl === sl)
              return {
                ...item,
                [column]:
                  column === "sequence"
                    ? parseInt(e.target.value)
                      ? parseInt(e.target.value)
                      : ""
                    : e.target.value,
              };
            return item;
          });
          const updatedData = data.map((item) => {
            if (item.sl === sl)
              return {
                ...item,
                [column]:
                  column === "sequence"
                    ? parseInt(e.target.value)
                      ? parseInt(e.target.value)
                      : ""
                    : e.target.value,
              };
            return item;
          });

          if (column === "sequence") setIsRPWDisable(true);
          setRpwDataList(updatedRpwDataList);
          setData(updatedData.sort((a, b) => b.rpwValue - a.rpwValue));
        }}
      />
    );
  };

  const handleOpenModal = (row) => {
    setIsModalShow(true);
    setRowData(row);
    setSelectedMachine({
      value: row["machineId"],
      label: row["machineName"],
    });
    setSmv(parseFloat(row["smv"]));
    loadMachine();
    loadFurniture();
    setSelectedList(allSelectedList.filter((val) => val.key == row.key));
  };
  const handleCloseModal = () => {
    setIsModalShow(false);
    resetForm();
  };

  const actions = (row) => {
    return (
      <div className="row ml-1 mr-1 d-flex justify-content-center align-items-center">
        <button
          disabled={row.key == undefined}
          style={{
            borderRadius: "4px",
            fontSize: "10px",
          }}
          className={`btn btn-${
            row["isEdited"] === 0 ? "success" : "warning"
          } btn-sm p-2`}
          onClick={() => {
            handleOpenModal(row);
          }}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title={row["isEdited"] === 0 ? "Edit" : "Edited"}
        >
          <i className="fa fa-edit"></i>
        </button>
      </div>
    );
  };

  const modalContent = () => {
    return (
      <div className="card-body">
        <div
          className="row"
          style={{
            backgroundColor: "#b6e2b6",
            paddingTop: "5px",
            marginLeft: "0px",
            marginRight: "0px",
          }}
        >
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">WorkStation:</label>
              </div>
              <div className="col-lg-8">
                <input
                  autocomplete="off"
                  type="number"
                  style={inputStyle}
                  name="workStation"
                  id="workStation"
                  value={workStation}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setWorkStation(parseInt(e.target.value));
                  }}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Machine:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={machineOptions}
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedMachine({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedMachine.value,
                        label: selectedMachine.label,
                      }}
                    />
                  )}
                  name="machineid"
                  control={control}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Smv:</label>
              </div>
              <div className="col-lg-8">
                <input
                  autocomplete="off"
                  type="number"
                  style={inputStyle}
                  name="workStation"
                  id="workStation"
                  value={smv}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setSmv(parseFloat(e.target.value));
                  }}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label ">Furniture:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={furnitureOption}
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedFurniture({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedFurniture.value,
                        label: selectedFurniture.label,
                      }}
                    />
                  )}
                  name="machineid"
                  control={control}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label ">Technical Att:</label>
              </div>
              <div className="col-lg-8">
                <input
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="workStation"
                  id="workStation"
                  value={technicalAttachment}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setTechnicalAttachment(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label ">Measurement:</label>
              </div>
              <div className="col-lg-8">
                <input
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="workStation"
                  id="workStation"
                  value={measurement}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setMeasurement(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label ">Process Criteria:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={processCriteriaOption}
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedProcessCriteria({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedProcessCriteria.value,
                        label: selectedProcessCriteria.label,
                      }}
                    />
                  )}
                  name="machineid"
                  control={control}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3 d-flex justify-content-end align-items-center">
            <button
              className="btn btn-info btn-sm rounded"
              // disabled={
              //   selectedList.filter((val) => val.active === 1).length > 0
              // }
              // onClick={() => {
              //   var smvSum = smv;
              //   selectedList.map((val) => {
              //     if (val.active === 1) smvSum = smvSum + val.smv;
              //   });

              //   if (!validWSN) {
              //     toast.error("Enter Valid Max WorkStation First !");
              //     return;
              //   } else if (maxWSN < workStation) {
              //     toast.error("This WorkStation Can't Bigger Then " + maxWSN);
              //     return;
              //   } else if (
              //     !(parseInt(workStation) >= 0 && selectedMachine.label && smv)
              //   ) {
              //     toast.error("Fill Required Field !");
              //     return;
              //   } else if (
              //     selectedList.some(
              //       (item) =>
              //         item.active === 1 &&
              //         item.workStation === `WSN-${workStation}`
              //     )
              //   ) {
              //     toast.error("This WorkStation is Already exist !");
              //     return;
              //   } else if (rowData["smv"] < smvSum) {
              //     toast.error(
              //       "Total taken SMV cant't Bigger Then Previous SMV !"
              //     );
              //     return;
              //   } else {
              //     var wsnInfo = {
              //       id: rowData.wsnDetailsId,
              //       rpwMethodMasterId: parseInt(Id),
              //       rpwMethodDetailsId: rowData.rpwMethodDetailsId,
              //       workStation: "WSN-" + workStation,
              //       machine: selectedMachine.label,
              //       machineId: parseInt(selectedMachine.value),
              //       smv: smv,
              //       furnitureId: selectedFurniture.value
              //         ? selectedFurniture.value
              //         : null,
              //       furniture: selectedFurniture.label
              //         ? selectedFurniture.label
              //         : null,
              //       technicalAtt: technicalAttachment
              //         ? technicalAttachment
              //         : null,
              //       measurement: measurement ? measurement : null,
              //       processCriteria: selectedProcessCriteria.label
              //         ? selectedProcessCriteria.label
              //         : null,
              //       processCriteriaId: selectedProcessCriteria.value
              //         ? selectedProcessCriteria.value
              //         : null,
              //       active: 1,
              //     };
              //     setSelectedList([...selectedList, wsnInfo]);
              //     setAllSelectedList([...allSelectedList, wsnInfo]);

              //     var rpwDataListwsn = rpwDataList.map((row) => {
              //
              //       return {
              //         ...row,
              //         ["wsns"]: [...allSelectedList, wsnInfo]
              //           .filter(
              //             (val) =>
              //               val.rpwMethodDetailsId === row.rpwMethodDetailsId &&
              //               val.id === row.wsnDetailsId &&
              //               val.active === 1
              //           )
              //           .map((val) => val.workStation)
              //           .sort()
              //           .join(", "),
              //       };
              //     });
              //     var dataListwsn = data.map((row) => {
              //       return {
              //         ...row,
              //         ["wsns"]: [...allSelectedList, wsnInfo]
              //           .filter(
              //             (val) =>
              //               val.rpwMethodDetailsId === row.rpwMethodDetailsId &&
              //               val.id === row.wsnDetailsId &&
              //               val.active === 1
              //           )
              //           .map((val) => val.workStation)
              //           .sort()
              //           .join(", "),
              //       };
              //     });
              //     setRpwDataList(rpwDataListwsn);
              //     setData(dataListwsn.sort((a, b) => b.rpwValue - a.rpwValue));
              //   }
              // }}

              onClick={() => {
                if (!validWSN) {
                  toast.error("Enter Valid Max WorkStation First !");
                  return;
                } else if (maxWSN < workStation) {
                  toast.error("This WorkStation Can't Bigger Then " + maxWSN);
                  return;
                } else if (
                  !(parseInt(workStation) >= 0 && selectedMachine.label && smv)
                ) {
                  toast.error("Fill Required Field !");
                  return;
                } else if (rowData["smv"] < smv) {
                  toast.error(
                    "Taken SMV cant't Bigger Then " + rowData["smv"] + " !"
                  );
                  return;
                } else {
                  //wsnKey
                  var wsnInfo = {
                    id: rowData.wsnDetailsId,
                    key: rowData.key,
                    rpwMethodMasterId: parseInt(Id),
                    rpwMethodDetailsId: rowData.rpwMethodDetailsId,
                    workStation: "WSN-" + workStation,
                    machine: selectedMachine.label,
                    machineId: parseInt(selectedMachine.value),
                    smv: smv,
                    furnitureId: selectedFurniture.value
                      ? selectedFurniture.value
                      : null,
                    furniture: selectedFurniture.label
                      ? selectedFurniture.label
                      : null,
                    technicalAtt: technicalAttachment
                      ? technicalAttachment
                      : null,
                    measurement: measurement ? measurement : null,
                    processCriteria: selectedProcessCriteria.label
                      ? selectedProcessCriteria.label
                      : null,
                    processCriteriaId: selectedProcessCriteria.value
                      ? selectedProcessCriteria.value
                      : null,
                    active: 1,
                  };
                  setSelectedList([wsnInfo]);
                  const lst = allSelectedList.some(
                    (val) => val.key === rowData.key
                  )
                    ? allSelectedList.map((val) =>
                        val.key === rowData.key ? wsnInfo : val
                      )
                    : [...allSelectedList, wsnInfo];
                  setAllSelectedList(lst);

                  var rpwDataListwsn = rpwDataList.map((row) => {
                    return {
                      ...row,
                      ["wsns"]: lst.find((val) => val.key === row.key)
                        ?.workStation,
                    };
                  });
                  var dataListwsn = data.map((row) => {
                    return {
                      ...row,
                      ["wsns"]: lst.find((val) => val.key === row.key)
                        ?.workStation,
                    };
                  });
                  setRpwDataList(rpwDataListwsn);
                  setData(dataListwsn.sort((a, b) => b.rpwValue - a.rpwValue));
                }
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Add to List"
            >
              <i className="fa fa-edit"></i>
            </button>
          </div>
        </div>
        <MaterialTable
          title=""
          columns={selectedListColumn}
          data={selectedList.filter((val) => val.active === 1)}
          icons={tableIcons}
          style={{
            whiteSpace: "pre",
            overflowY: "auto",
            textOverflow: "ellipsis",
          }}
          options={{
            exportAllData: true,
            paging: false,
            headerStyle: {
              position: "sticky",
              top: "0",
              backgroundColor: "#3c8dbc",
              color: "white",
              fontSize: "12px",
              textTransform: "uppercase",
              textAlign: "center",
            },
            cellStyle: {
              backgroundColor: "white",
              color: "black",
              // height: "13px",
              padding: "2px",
              textAlign: "center",
            },
            maxBodyHeight: 500,
            actionsColumnIndex: -1,
            addRowPosition: "last",
            overflowY: "scroll",
          }}
          // editable={{
          //   onRowDelete: (row) =>
          //     new Promise((resolve, reject) => {
          //       setTimeout(() => {
          //         deleteRow(row);
          //         resolve();
          //       }, 300);
          //     }),
          // }}
        />
      </div>
    );
  };

  const deleteRow = (row) => {
    if (
      parseInt(WsnMasterId) != 0 &&
      allSelectedList.filter((item) => item.active === 1).length === 1
    ) {
      toast.error("There Has to be atleast 1 WSN !!!");
      return;
    }
    var slist = [];
    var allslist = [];
    var rpwdata = [];
    var allrpwData = [];
    if (row.id === 0) {
      slist = selectedList.filter(
        (val) =>
          val.rpwMethodDetailsId !== row.rpwMethodDetailsId ||
          val.workStation !== row.workStation
      );
      allslist = allSelectedList.filter(
        (val) =>
          val.rpwMethodDetailsId !== row.rpwMethodDetailsId ||
          val.workStation !== row.workStation
      );
    } else {
      slist = selectedList.map((val) => {
        return { ...val, ["active"]: val.id === row.id ? 2 : val.active };
      });
      allslist = allSelectedList.map((val) => {
        return { ...val, ["active"]: val.id === row.id ? 2 : val.active };
      });
    }
    rpwdata = data.map((rowData) => {
      return {
        ...rowData,
        ["wsns"]: allslist
          .filter(
            (val) =>
              val.rpwMethodDetailsId === rowData.rpwMethodDetailsId &&
              val.id === rowData.wsnDetailsId &&
              val.active === 1
          )
          .map((val) => val.workStation)
          .sort()
          .join(", "),
      };
    });
    allrpwData = rpwDataList.map((allRowData) => {
      return {
        ...allRowData,
        ["wsns"]: allslist
          .filter(
            (val) =>
              val.rpwMethodDetailsId === allRowData.rpwMethodDetailsId &&
              val.id === allRowData.wsnDetailsId &&
              val.active === 1
          )
          .map((val) => val.workStation)
          .sort()
          .join(", "),
      };
    });

    allslist.some(
      (item) =>
        item.active === 1 &&
        parseInt(item.workStation.split("-")[1]) > parseInt(maxWSN)
    ) || !maxWSN
      ? setValidWSN(false)
      : setValidWSN(true);
    setSelectedList(slist);
    setAllSelectedList(allslist);
    setData(rpwdata.sort((a, b) => b.rpwValue - a.rpwValue));
    setRpwDataList(allrpwData);
  };

  const onSubmit = async () => {
    setIsSubmitDisable(true);
    var detailsData = allSelectedList
      //.filter((val) => val.id === 0 || val.active === 2)
      .map((val) => (val = { ...val, ...globalValue }));
    if (!validWSN) {
      toast.error("Max WSN is Invalid !!!");
      setIsSubmitDisable(false);
      return;
    } else if (
      rpwMasterDetails.allMaxWsn.some(
        (val) =>
          parseInt(val.Id) !== parseInt(WsnMasterId) &&
          parseInt(val.MaxWsn) === parseInt(maxWSN)
      )
    ) {
      toast.error("This WSN is Already exist !!!");
      setIsSubmitDisable(false);
      return;
    } else if (detailsData.length < 1) {
      toast.error("Add Value First !!!");
      setIsSubmitDisable(false);
      return;
    } else {
      var masterData = {
        id: parseInt(WsnMasterId),
        wsnMasterId: parseInt(WsnMasterId),
        paperLayoutMasterId: rpwMasterDetails.paperLayoutMasterId,
        rpwMethodMasterId: rpwMasterDetails.id,
        processBulletinMasterId: rpwDataList[0].processBulletInId,
        maxWsn: maxWSN,
        workingHour: workingHour,
        minProduction: minProduction,
        efficiency: efficiency,
        totalSmv: info.totalSmv.toFixed(2),
        bpt: info.bpt.toFixed(2),
        lpt: info.lpt.toFixed(2),
        hpt: info.hpt.toFixed(2),
        isCheck: 1,
        detailsData: detailsData,
        ...globalValue,
      };
      await instance
        .post(
          "PaperLayout/RpwMethodWSNInsertUpdate",
          JSON.stringify(masterData)
        )
        .then((response) => {
          var resl = parseInt(response.data.res);
          if (resl > 0) {
            toast.success(`Successfully Submited !!!`);
            if (parseInt(WsnMasterId) === 0) setMaxWSN(null);
            resetMaster();
          } else {
            toast.error("Failed to Submit !!!");
          }
        })
        .catch((error) => {
          toast.error("Failed to Submit !!!");
        });
    }
    setIsSubmitDisable(false);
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
            style={{
              backgroundColor: "#b6e2b6",
              paddingTop: "5px",
              paddingBottom: "0px",
            }}
          >
            <div className="row p-0">
              <div className="col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          isDisabled={true}
                          options={buyerOption}
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          onChange={(e) => {}}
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
              <div className="col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Season:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          isDisabled={true}
                          options={seasonOption}
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          onChange={(e) => {}}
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
              <div className="col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled={true}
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
                          options={styleValue ? styleValue : []}
                          onChange={(val) => {}}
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
              <div className="col-md-2">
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
                          isDisabled={true}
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
                          options={itemValue ? itemValue : []}
                          onChange={(val) => {}}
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
              <div className="col-md-2">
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
                          isDisabled={true}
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
                          options={operationValue ? operationValue : []}
                          onChange={(val) => {}}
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
              <div className="col-md-2">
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
                          isDisabled={true}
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
                          options={sizeValue ? sizeValue : []}
                          onChange={(value) => {}}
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
              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Version:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="sizeddl"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled={true}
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
                          options={sizeValue ? sizeValue : []}
                          onChange={(value) => {}}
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Max Wsn:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      //readOnly={info ? true : false}
                      rows="4"
                      type="number"
                      style={{
                        width: "100%",
                        height: "30px",
                        border: `2px solid ${validWSN ? "#ced4da" : "red"}`,
                        borderRadius: "0.25rem",
                      }}
                      name="maxWSN"
                      value={maxWSN}
                      onChange={(e) => {
                        var val = e.target.value;
                        setMaxWSN(parseInt(val > 0 ? val : ""));
                        allSelectedList.some(
                          (item) =>
                            item.active === 1 &&
                            parseInt(item.workStation.split("-")[1]) >
                              parseInt(val)
                        ) || val === ""
                          ? setValidWSN(false)
                          : setValidWSN(true);
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                  {/* <div className="col-md-2 text-left">
                     {rpwMasterDetails && rpwMasterDetails.maxWsn != maxWSN && WsnMasterId != 0 ?
                    <button
                      disabled={isSaveDisable}
                      onClick={saveMaster}
                      className="btn-sm btn-success rounded mt-1"
                      id="save"
                      style={{ width: "35px" }}
                      title="Save"
                    > <i className="fa fa-save" /></button> : ""} 
                  </div> */}
                </div>
              </div>
              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Working Hour:
                  </label>
                  <div className="col-md-8">
                    <input
                      rows="4"
                      type="number"
                      style={{
                        width: "100%",
                        height: "30px",
                        borderRadius: "0.25rem",
                      }}
                      name="workingHour"
                      value={workingHour}
                      onChange={(e) => {
                        var val = e.target.value;
                        setWorkingHour(parseInt(val > 0 ? val : ""));
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Daily Min Prod:
                  </label>
                  <div className="col-md-8">
                    <input
                      rows="4"
                      type="number"
                      style={{
                        width: "100%",
                        height: "30px",
                        borderRadius: "0.25rem",
                      }}
                      name="Production"
                      value={minProduction}
                      onChange={(e) => {
                        var val = e.target.value;
                        setMinProduction(parseInt(val > 0 ? val : ""));
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-2">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Efficiency:
                  </label>
                  <div className="col-md-4">
                    <input
                      rows="4"
                      type="number"
                      style={{
                        width: "100%",
                        height: "30px",
                        borderRadius: "0.25rem",
                      }}
                      name="Efficiency"
                      value={efficiency}
                      onChange={(e) => {
                        var val = e.target.value;
                        setEfficiency(parseInt(val > 0 ? val : ""));
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                  <div className="col-md-4">
                    <input
                      rows="4"
                      type="number"
                      style={{
                        width: "100%",
                        height: "30px",
                        borderRadius: "0.25rem",
                      }}
                      name="batchSize"
                      placeholder="Batch Size"
                      value={batchSize}
                      onChange={(e) => {
                        var val = e.target.value;
                        setBatchSize(parseInt(val > 0 ? val : ""));
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-2 mb-0 pb-0">
                <ul className="list-inline mb-0 pb-0 pull-right">
                  {WsnMasterId == 0 && (
                    <li className="list-inline-item mb-0 pb-0">
                      <button
                        onClick={handleGenerateWSN}
                        className="btn btn-primary rounded p-2"
                        id="submit"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Generate WSN"
                      >
                        Generate WSN
                      </button>
                    </li>
                  )}
                  <li className="list-inline-item">
                    <button
                      type="reset"
                      onClick={resetMaster}
                      className="btn btn-danger rounded p-2"
                      data-toggle="tooltip"
                      data-placement="Reset"
                      title="Reset"
                    >
                      <i className="fa fa-repeat"> </i>
                    </button>
                  </li>
                  <li className="list-inline-item">
                    <button
                      type="button"
                      onClick={backToList}
                      className="btn btn-info rounded p-2"
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-arrow-left"> </i>
                    </button>
                  </li>
                </ul>
              </div>
              <div className="form-group col-md-12 mb-2 d-flex justify-content-end">
                {info ? (
                  <div className="bg-warning col-md-4 row pl-0 pr-0">
                    <div
                      className="col-md-4"
                      style={{
                        color: "black",
                        fontWeight: "bold",
                        fontSize: 12,
                      }}
                    >
                      {"Max WSN : " + info?.MaxWSN}
                      <br />
                      {"Total Smv : " + info?.totalSmv?.toFixed(2)}
                    </div>
                    <div
                      className="col-md-4"
                      style={{
                        color: "black",
                        fontWeight: "bold",
                        fontSize: 12,
                      }}
                    >
                      {"BPT : " + info?.bpt?.toFixed(2)}
                      <br />
                      {"LPT : " + info?.lpt?.toFixed(2)}
                    </div>
                    <div
                      className="col-md-4"
                      style={{
                        color: "black",
                        fontWeight: "bold",
                        fontSize: 12,
                      }}
                    >
                      {"HPT : " + info?.hpt?.toFixed(2)}
                    </div>
                  </div>
                ) : (
                  ""
                )}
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
                      <TableCell
                        padding="checkbox"
                        style={{
                          position: "sticky",
                          left: 0,
                          zIndex: 1000,
                          backgroundColor: "#5499c7",
                        }}
                      >
                        <Checkbox
                          checked={isAllSelected === 1}
                          onChange={() => {
                            setIsAllSelected(isAllSelected === 1 ? 0 : 1);
                            setData(
                              data.map((item) => ({
                                ...item,
                                isSelected: isAllSelected === 1 ? 0 : 1,
                              }))
                            );
                            setRpwDataList(
                              rpwDataList.map((item) => ({
                                ...item,
                                isSelected: isAllSelected === 1 ? 0 : 1,
                              }))
                            );
                          }}
                        />
                      </TableCell>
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
                              {column.selector === "sequence" ||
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
                            {column.selector === "action" ? (
                              ""
                            ) : (
                              <TextField
                                variant="outlined"
                                size="small"
                                placeholder="Filter"
                                key={column.selector + "-search"}
                                onChange={(e) =>
                                  handleFilterChange(
                                    column.selector,
                                    e.target.value.trim()
                                  )
                                }
                                style={{
                                  marginTop: 3,
                                  width: "90%",
                                  backgroundColor: "white",
                                  borderRadius: "5px",
                                }}
                              />
                            )}
                          </div>
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.map((row, rowIndex) => {
                      return (
                        <TableRow
                          key={row.SL}
                          className={classes.alternatingRow}
                        >
                          <TableCell
                            padding="checkbox"
                            style={{
                              position: "sticky",
                              left: 0,
                              backgroundColor:
                                rowIndex % 2 === 0 ? "white" : "whitesmoke",
                              zIndex: 500,
                            }}
                          >
                            <Checkbox
                              checked={row.isSelected === 1}
                              onChange={(event) => {
                                setData(
                                  data.map((item) =>
                                    item.sl === row.sl
                                      ? {
                                          ...item,
                                          isSelected:
                                            item.isSelected === 1 ? 0 : 1,
                                        }
                                      : item
                                  )
                                );
                                setRpwDataList(
                                  rpwDataList.map((item) =>
                                    item.sl === row.sl
                                      ? {
                                          ...item,
                                          isSelected:
                                            item.isSelected === 1 ? 0 : 1,
                                        }
                                      : item
                                  )
                                );
                              }}
                            />
                          </TableCell>
                          {columns.map((column, colIndex) => (
                            <TableCell
                              key={column.selector}
                              align="center"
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
                              column.selector === "rpwValue"
                                ? inputFields(
                                    row["sl"],
                                    column.selector,
                                    row[column.selector]
                                  )
                                : column.selector === "action"
                                ? actions(row)
                                : row[column.selector]}
                            </TableCell>
                          ))}
                        </TableRow>
                      );
                    })}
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
                  </button>
                  <div style={{ width: "5px" }} />
                  <button
                    disabled={isRPWDisable}
                    onClick={() => calculateRPW(data.sort((a, b) => b.sequence - a.sequence))}
                    className="btn btn-primary rounded"
                    id="RPW"
                    title="RPW"
                  > RPW
                  </button>
                  <div style={{ width: "5px" }} /> */}
                <button
                  disabled={!(allSelectedList.length > 0) || isSubmitDisable}
                  onClick={onSubmit}
                  className="btn btn-success  rounded p-2"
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

      <Modal
        size="xl"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp;{" "}
            <b>
              {"Machine : " +
                rowData["machineName"] +
                ",  SMV : " +
                rowData["smv"] +
                ",  Operation : " +
                rowData["operation"]}
            </b>
          </Modal.Title>
        </Modal.Header>

        <Modal.Body closeButton>{modalContent()}</Modal.Body>

        <Modal.Footer>
          {/* <Button
            disabled={!(selectedList.length > 0)}
            Button
            variant="success"
            onClick={onSubmit}
            style={{ borderRadius: "4px" }}
          >
            Save
          </Button> */}
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseModal()}
            style={{ borderRadius: "4px" }}
          >
            Closel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default RPWMethodWSNCreate;
