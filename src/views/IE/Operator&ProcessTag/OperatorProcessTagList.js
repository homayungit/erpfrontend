import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { Paper } from "@material-ui/core";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { Button, Modal } from "react-bootstrap";
import tableIcons from "src/views/table_mui/TableMui";
import { parse } from "@babel/core";
import { data } from "jquery";

// require("./styles.css");

function OperatorProcessTagList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/ie/line-paper-layout/create-line-paper-layout");
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [count, setCount] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [tableDataFurniture, setTableDataFurniture] = useState([]);
  const [showFurniture, setShowFurniture] = useState(false);

  const [mli, setMli] = useState(null);
  const [show, setShow] = useState(false);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [value, setValue] = React.useState(0);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [styleValue, setStyleValue] = useState(null);
  const [filterApprovedList, setFilterApprovedList] = useState(false);
  const [buttonShow, setButtonShow] = useState(false);

  const [buttonShowFurniture, setButtonShowFurniture] = useState(false);

  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [companyOption, setCompanyOption] = useState();

  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [floorOption, setFloorOption] = useState([]);

  const [selectedLine, setSelectedLine] = useState({ label: "", value: "" });
  const [lineOption, setLineOption] = useState();

  const Reset = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedCompany({ label: "", value: "" });
    setSelectedFloor({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setStyleValue(null);
    // getList();
    reset({ buyerId: "" });
    reset({ companyId: "" });
    reset({ floorId: "" });
    reset({ lineId: "" });

    if (filterApprovedList == true) {
      getApproveList();
    } else {
      getList();
    }
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const theme = useTheme();
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const resetTable = () => {
    setTableData([]);
    loadTableData(mli);
  };

  const resetTableFurniture = () => {
    setTableDataFurniture([]);
    loadTableDataFurniture(mli);
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const Search = (e) => {
    debugger;
    var param1 =
      selectedBuyer.label === undefined ||
      selectedBuyer.label === "" ||
      selectedBuyer.label === null
        ? 0
        : selectedBuyer.label;
    var param2 =
      selectedStyle.label === undefined ||
      selectedStyle.label === "" ||
      selectedStyle.label === null
        ? 0
        : selectedStyle.label;

    var param3 =
      selectedCompany.label === undefined ||
      selectedCompany.label === "" ||
      selectedCompany.label === null
        ? 0
        : selectedCompany.label;

    var param4 =
      selectedFloor.label === undefined ||
      selectedFloor.label === "" ||
      selectedFloor.label === null
        ? 0
        : selectedFloor.label;

    var param5 =
      selectedLine.label === undefined ||
      selectedLine.label === "" ||
      selectedLine.label === null
        ? 0
        : selectedLine.label;
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    if (filterApprovedList == true) {
      instance
        .post(
          "MasterLineInfo/GridApprove_LineMaster/?param1=" +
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
          setApproveLineLayoutList(res.data.res);
          //  console.log(res.data.res);
        })
        .catch((err) => {
          setApproveLineLayoutList({});
        });
    } else {
      instance
        .post(
          "MasterLineInfo/LineMasterGetGrid/?param1=" +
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
          setLineLayoutList(res.data.res);
          //  console.log(res.data.res);
        })
        .catch((err) => {
          setLineLayoutList({});
        });
    }
  };

  useEffect(() => {
    loadBuyerOptions();
    loadCompanyOptions();
    // loadFloorOptions();
    loadLineOptions("0", "0");
  }, []);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyOption(res.data.res));
  };

  // const loadFloorOptions = () => {
  //   return instance
  //     .post("Common/GetDropDownFloorName")
  //     .then((res) => setFloorOption(res.data.res));
  // };

  const loadFloor = (companyId) => {
    setFloorOption([]);
    setSelectedFloor({ value: "", label: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyId)}`)
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };

  const loadLineOptions = (companyId, floorId) => {
    return instance
      .post(
        `Common/getLineByFloorCompany/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorId)}`
      )
      .then((res) => setLineOption(res.data.res));
  };

  const handleMcFlowChart = (row) => {
    // console.log(row)
    const id = row.id;
    // const id = row.masterpaperlayoutid;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/MasterPaperLayout/MCFlowChart.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    var id = value;
    instance
      .post(`PaperLayout/GetDropDownStyle/${encodeURIComponent(id)}`)
      .then((res) => setStyleValue(res.data.res));
  };
  // // ---------------------------------------
  const loadTableData = (id) => {
    return instance
      .post("MasterLineInfo/MachineInfo/GetAll/?mli=" + id)
      .then((res) => {
        debugger;
        setTableData(res.data.res);
      });
  };

  const loadTableDataFurniture = (id) => {
    return instance
      .post("MasterLineInfo/MachineInfo/GetAllFurniture/?mli=" + id)
      .then((res) => {
        debugger;
        setTableDataFurniture(res.data.res);
      });
  };
  // const submitTableData = () => {
  //   var post = 0
  //   tableData.forEach((element, idx, arr) => {
  //     debugger;
  //     (async (element) => {
  //       if (element.totalMachine !== null && element.totalMachine !== undefined && element.inLineMachine !== null && element.inLineMachine !== undefined) {
  //         // console.log(fdata);
  //         await instance
  //           .post("MasterLineInfo/MachineInfo/CreateUpdate", JSON.stringify({ ...element, ...globalValue }))
  //           .then((res) => {
  //           })
  //           .catch((error) => console.log(error));
  //       }
  //     })(element);

  //   });

  // };

  const submitTableData = async (e) => {
    var counter = 0;
    var sizelist = [];
    debugger;
    tableData.forEach((element, idx, arr) => {
      (async (element) => {
        sizelist = element;
        if (element.inLineMachine !== "") {
          await instance
            .post(
              "MasterLineInfo/MachineInfo/CreateUpdate",
              JSON.stringify({ ...element, ...globalValue })
            )
            .then((res) => {
              counter = counter + 1;
            })
            .catch((error) => toast.error(error));
        }
        if (arr.length - 1 === idx && counter > 0) {
          setShow(false);
          //toast.success("Successfully saved... !!!")
          setLineLayoutList([]);
          getList();
        }
      })(element);
    });
  };

  const submitTableDataFurniture = async (e) => {
    var counter = 0;
    var sizelist = [];
    debugger;
    tableDataFurniture.forEach((element, idx, arr) => {
      (async (element) => {
        sizelist = element;
        if (element.inLineFurniture !== "") {
          await instance
            .post(
              "MasterLineInfo/MachineInfo/CreateUpdateFurniture",
              JSON.stringify({ ...element, ...globalValue })
            )
            .then((res) => {
              counter = counter + 1;
            })
            .catch((error) => toast.error(error));
        }
        if (arr.length - 1 === idx && counter > 0) {
          setShowFurniture(false);
          //toast.success("Successfully saved... !!!")
          setLineLayoutList([]);
          getList();
        }
      })(element);
    });
  };
  const modalTableColum = [
    { title: "id", field: "id", hidden: true },
    { title: "lineinfoid", field: "lineInfoId", hidden: true },
    { title: "Machine Name", field: "machineName" },
    { title: "Number Of Machine", field: "numberOfMachine" },
    {
      title: "In Line Machine",
      field: "inLineMachine",
      render: (props) => {
        return (
          <input
            type="text"
            defaultValue={props.inLineMachine ? props.inLineMachine : ""}
            onInput={(e) => {
              props.inLineMachine = e.target.value;
              props.totalMachine = e.target.value - props.numberOfMachine;
              setTableData(
                [
                  ...tableData,
                  {
                    totalMachine:
                      parseInt(props.numberOfMachine) -
                      parseInt(props.inLineMachine),
                  },
                ].filter((element, index) => index < tableData.length - 0)
              );
            }}
            placeholder=""
            style={inputStyle}
          />
        );
      },
    },

    {
      title: "(+/-) Total Machine",
      field: "totalMachine",
      render: (props) => {
        return (
          <input
            type="text"
            disabled
            name="totalMachine"
            value={props.totalMachine}
            placeholder=""
            style={inputStyle}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      render: (props) => {
        return (
          <input
            type="text"
            defaultValue={props.remarks}
            onChange={(e) => {
              props.remarks = e.target.value;
            }}
            placeholder=""
            style={inputStyle}
          />
        );
      },
    },
  ];

  const modalTableColumFurniture = [
    { title: "id", field: "id", hidden: true },
    { title: "lineinfoid", field: "lineInfoId", hidden: true },
    { title: "Furniture Name", field: "furnitureName" },
    { title: "Number Of Furniture", field: "numberOfFurniture" },
    {
      title: "In Line Furniture",
      field: "inLineFurniture",
      render: (props) => {
        return (
          <input
            type="text"
            defaultValue={props.inLineFurniture ? props.inLineFurniture : ""}
            onInput={(e) => {
              props.inLineFurniture = e.target.value;
              props.totalFurniture = e.target.value - props.numberOfFurniture;
              setTableDataFurniture(
                [
                  ...tableDataFurniture,
                  {
                    totalFurniture:
                      parseInt(props.numberOfFurniture) -
                      parseInt(props.inLineFurniture),
                  },
                ].filter(
                  (element, index) => index < tableDataFurniture.length - 0
                )
              );
            }}
            placeholder=""
            style={inputStyle}
          />
        );
      },
    },

    {
      title: "(+/-) Total Furniture",
      field: "totalFurniture",
      render: (props) => {
        return (
          <input
            type="text"
            disabled
            name="totalFurniture"
            value={props.totalFurniture}
            placeholder=""
            style={inputStyle}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      render: (props) => {
        return (
          <input
            type="text"
            defaultValue={props.remarks}
            onChange={(e) => {
              props.remarks = e.target.value;
            }}
            placeholder=""
            style={inputStyle}
          />
        );
      },
    },
  ];

  const [lineLayoutList, setLineLayoutList] = useState({});
  const [approveLineLayoutList, setApproveLineLayoutList] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const handleClose = () => setShow(false);
  const handleCloseFurniture = () => setShowFurniture(false);

  useEffect(() => {
    getList();
  }, [page]);

  const getList = async () => {
    setFilterApprovedList(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    debugger;
    // console.log(data)
    // var param1 =
    //   selectedBuyer.label === undefined ||
    //   selectedBuyer.label === "" ||
    //   selectedBuyer.label === null
    //     ? 0
    //     : selectedBuyer.label;
    // var param2 =
    //   selectedStyle.label === undefined ||
    //   selectedStyle.label === "" ||
    //   selectedStyle.label === null
    //     ? 0
    //     : selectedStyle.label;
    // var param3 =
    //   selectedCompany.label === undefined ||
    //   selectedCompany.label === "" ||
    //   selectedCompany.label === null
    //     ? 0
    //     : selectedCompany.label;

    // var param4 =
    //   selectedFloor.label === undefined ||
    //   selectedFloor.label === "" ||
    //   selectedFloor.label === null
    //     ? 0
    //     : selectedFloor.label;

    // var param5 =
    //   selectedLine.label === undefined ||
    //   selectedLine.label === "" ||
    //   selectedLine.label === null
    //     ? 0
    //     : selectedLine.label;
    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    await instance
      .post(
        "MasterLineInfo/LineMasterGetGrid/?param1=" +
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
        debugger;
        setLineLayoutList(res.data.res);
        //  console.log(res.data.res);
      })
      .catch((err) => {
        setLineLayoutList({});
      });
  };

  const getGridList = async (byr, styl, company, floor, line) => {
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 =
      byr == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : byr;
    var param2 =
      styl == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styl;
    var param3 =
      company == undefined
        ? selectedCompany.value == "" || undefined
          ? 0
          : selectedCompany.value
        : company;
    var param4 =
      floor == undefined
        ? selectedFloor.value == "" || undefined
          ? 0
          : selectedFloor.value
        : floor;

    var param6 =
      line == undefined
        ? selectedLine.value == "" || undefined
          ? 0
          : selectedLine.value
        : floor;

    // e.preventDefault();

    if (filterApprovedList == true) {
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      instance
        .post(
          "Laycutting/Marker_ratio_requisition_list_approval/?param1=" +
            param1 +
            "&param2=" +
            param2 +
            "&param3=" +
            param3 +
            "&param4=" +
            param4 +
            "&param5=" +
            1 +
            "&param6=" +
            param6,
          data
        )
        .then((res) => {
          setApproveLineLayoutList(res.data.res);
        })
        .catch((err) => {
          setApproveLineLayoutList({});
        });
    } else {
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      instance
        .post(
          "Laycutting/Marker_ratio_requisition_list_approval/?param1=" +
            param1 +
            "&param2=" +
            param2 +
            "&param3=" +
            param3 +
            "&param4=" +
            param4 +
            "&param5=" +
            0 +
            "&param6=" +
            param6,
          data
        )
        .then((res) => {
          setLineLayoutList(res.data.res);
        })
        .catch((err) => {
          setLineLayoutList({});
        });
    }
  };

  const tableShowHandlerFurniture = (mli, isapproved) => {
    setMli(parseInt(mli));
    setTableDataFurniture([]);
    loadTableDataFurniture(mli);
    setShowFurniture(true);
    var button = isapproved === 0 ? false : true;
    setButtonShowFurniture(button);
  };
  const tableShowHandler = (mli, isapproved) => {
    setMli(parseInt(mli));
    setTableData([]);
    loadTableData(mli);
    setShow(true);
    var button = isapproved === 0 ? false : true;
    setButtonShow(button);
  };

  const getApproveList = async () => {
    setFilterApprovedList(true);

    var data1 = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    // var param1 =
    //   selectedBuyer.label === undefined ||
    //   selectedBuyer.label === "" ||
    //   selectedBuyer.label === null
    //     ? 0
    //     : selectedBuyer.label;
    // var param2 =
    //   selectedStyle.label === undefined ||
    //   selectedStyle.label === "" ||
    //   selectedStyle.label === null
    //     ? 0
    //     : selectedStyle.label;
    // var param3 =
    //   selectedCompany.label === undefined ||
    //   selectedCompany.label === "" ||
    //   selectedCompany.label === null
    //     ? 0
    //     : selectedCompany.label;

    // var param4 =
    //   selectedFloor.label === undefined ||
    //   selectedFloor.label === "" ||
    //   selectedFloor.label === null
    //     ? 0
    //     : selectedFloor.label;

    // var param5 =
    //   selectedLine.label === undefined ||
    //   selectedLine.label === "" ||
    //   selectedLine.label === null
    //     ? 0
    //     : selectedLine.label;

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    // console.log(data)
    //var parm = "GET_GRID_Approved";
    await instance
      .post(
        "MasterLineInfo/GridApprove_LineMaster/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
        data1
      )
      .then((res) => {
        debugger;
        setApproveLineLayoutList(res.data.res);
        console.log(res.data.res);
      })
      .catch((err) => {
        setApproveLineLayoutList({});
      });
  };
  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
  };

  //asadsds
  // ---------------------------------------

  const columns = [
    {
      name: "Buyer Name",
      selector: "buyername",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "season Name",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Style Name",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Gmt.Type",
      selector: "itemname",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
      grow: 1,
    },

    {
      name: "Total Work Station",
      selector: "totalworkstation",
      sortable: true,
      // center: true,
      wrap: true,
      grow: 1,
    },
    ,
    {
      name: "Company",
      selector: "shortname",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Floor",
      selector: "floorname",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Line",
      selector: "linename",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    // {
    //   name: "F-SMV",
    //   selector: "smv",
    //   sortable: true,
    //   wrap: true,
    // },
    {
      name: "Approved",
      selector: (row) =>
        row.isapproved === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Approved"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Approved Yet"
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
    {
      name: "Ready For Production",
      selector: "readyforproduction",
      sortable: true,
      // center: true,
      grow: 1,
    },
    // {
    //   name: "Start Date",
    //   selector: "stylestartdate",
    //   sortable: true,
    //   // center: true,
    //   grow: 1,
    // },

    {
      name: "Action",
      // width: "240px",
      // left:true,
      center: true,
      selector: (row) => (
        <div className="pull-center">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                style={
                  row.fr > 0
                    ? { backgroundColor: "#0048ffc2", color: "white" }
                    : { backgroundColor: "#ff004ca6", color: "white" }
                }
                className="btn  rounded-0"
                onClick={() =>
                  tableShowHandlerFurniture(row.id, row.isapproved)
                }
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="MC"
              >
                FURNITURE
              </button>
              <button
                style={
                  row.mc > 0
                    ? { backgroundColor: "#0048ffc2", color: "white" }
                    : { backgroundColor: "#ff004ca6", color: "white" }
                }
                className="btn  rounded-0"
                onClick={() => tableShowHandler(row.id, row.isapproved)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="MC"
              >
                MC
              </button>

              {/* <button
             style={{width:'50px',  height: '35px'}}
             
              className="btn btn-success btn-sm rounded-0"
               onClick={() => handleMcFlowChart(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Mc Flow Chart"
            >
           
               <i className="fa fa-file"></i>
            </button>

              <button
                style={{ width: '50px' }}
                className="btn btn-info  rounded-0"

                onClick={() => handleView(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View"
              >
                <i className="fa fa-eye"></i>
              </button> */}

              <button
                style={{ width: "50px", height: "35px" }}
                className="btn btn-success btn-sm rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
                disabled={row.isapproved === 1 ? true : false}
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
      grow: 7,
    },
  ];
  const columns2 = [
    {
      name: "Buyer Name",
      selector: "buyername",
      sortable: true,
      wrap: true,
    },
    {
      name: "season Name",
      selector: "seasonname",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Style Name",
      selector: "stylename",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Gmt.Type",
      selector: "itemname",
      sortable: true,
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
    },

    {
      name: "Total Work Station",
      selector: "totalworkstation",
      sortable: true,
      center: true,
      wrap: true,
    },
    ,
    {
      name: "Company",
      selector: "shortname",
      sortable: true,
      wrap: true,
    },
    {
      name: "Floor",
      selector: "floorname",
      sortable: true,
      wrap: true,
    },
    {
      name: "Line",
      selector: "linename",
      sortable: true,
      wrap: true,
    },
    {
      name: "F-SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Approved",
      selector: (row) =>
        row.isapproved === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Approved"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Approved Yet"
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
    {
      name: "Ready For Production",
      selector: "readyforproduction",
      sortable: true,
      center: true,
    },
    {
      name: "Start Date",
      selector: "stylestartdate",
      sortable: true,
      center: true,
    },

    {
      name: "Action",
      width: "40",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {/* <button
              className="btn btn-info rounded-0"
              onClick={() => handleView(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              Report
            </button> */}

            <button
              style={{ width: "50px", height: "35px" }}
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleMcFlowChart(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Mc Flow Chart"
            >
              <i className="fa fa-file"></i>
            </button>

            <button
              style={{ width: "50px" }}
              className="btn btn-info  rounded-0"
              onClick={() => handleView(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];
  //--------------------------------------

  const handleDelete = (row) => {
    row.ischeck = 0;
    var finaldata = { ...row, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post("ProcessBulletIn/CreateUpdateMaster", finaldata)
                  .then((res) => getList())
                  .catch((error) => console.log(error))
                  .finally(toast.success("SuccessFully Deleted"));
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/ie/linepaper/edit-line-paperlayout/" + id,
      state: { detail: row },
    });
  };

  const handleView = (row) => {
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/LinePaperLayout/LinePaperLayout.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "1";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <Fragment>
      <ToastLoad />
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <h1 style={{ fontWeight: "bold", textAlign: "center" }}>
              Machine Summary
            </h1>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Paper style={{ padding: "2em", minHeight: "600px" }}>
              {tableData && (
                <MaterialTable
                  columns={modalTableColum}
                  data={tableData}
                  icons={tableIcons}
                  title="Field List"
                  options={{
                    search: false,
                    paging: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      fontSize: "12px",
                    },
                    maxBodyHeight: "500px",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                    selection: false,
                  }}
                />
              )}
            </Paper>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <ul className="list-inline m-0 pull-right">
            <li className="list-inline-item">
              <button
                type="submit"
                className="btn btn-primary"
                id="submit"
                data-toggle="tooltip"
                data-placement="top"
                title="Save"
                onClick={submitTableData}
                disabled={buttonShow}
              >
                <i className="fa fa-floppy-o"></i> Submit
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="reset"
                onClick={resetTable}
                className="btn btn-danger"
                data-toggle="tooltip"
                data-placement="Reset"
                title="Reset"
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="reset"
                onClick={() => {
                  setShow(false);
                }}
                className="btn btn-warning"
                data-toggle="tooltip"
                data-placement="Cancel"
                title="Cancel"
              >
                Close
              </button>
            </li>
          </ul>
        </Modal.Footer>
      </Modal>

      {/* ----------------------- */}

      <Modal
        show={showFurniture}
        onHide={handleCloseFurniture}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <h1 style={{ fontWeight: "bold", textAlign: "center" }}>
              Furniture Summary
            </h1>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Paper style={{ padding: "2em", minHeight: "600px" }}>
              {tableDataFurniture && (
                <MaterialTable
                  columns={modalTableColumFurniture}
                  data={tableDataFurniture}
                  icons={tableIcons}
                  title="Field List"
                  options={{
                    search: false,
                    paging: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      fontSize: "12px",
                    },
                    maxBodyHeight: "500px",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                    selection: false,
                  }}
                />
              )}
            </Paper>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <ul className="list-inline m-0 pull-right">
            <li className="list-inline-item">
              <button
                type="submit"
                className="btn btn-primary"
                id="submit"
                data-toggle="tooltip"
                data-placement="top"
                title="Save"
                onClick={submitTableDataFurniture}
                disabled={buttonShowFurniture}
              >
                <i className="fa fa-floppy-o"></i> Submit
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="reset"
                onClick={resetTableFurniture}
                className="btn btn-danger"
                data-toggle="tooltip"
                data-placement="Reset"
                title="Reset"
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="reset"
                onClick={() => {
                  setShowFurniture(false);
                }}
                className="btn btn-warning"
                data-toggle="tooltip"
                data-placement="Cancel"
                title="Cancel"
              >
                Close
              </button>
            </li>
          </ul>
        </Modal.Footer>
      </Modal>
      {/* ---------------------------------- */}
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-2">
            <button
              id="btnAddNew"
              className="btn btn-primary"
              type="button"
              onClick={AddNew}
            >
              <i className="fa fa-plus-circle"></i> Add New or Edit
            </button>
          </div>
          <div className="col-md-10 ">
            <div className="col-md-12">
              <div className="row ml-0">
                <div className="col-md-2 ml-0">
                  <div className="row form-group">
                    <label className="col-md-5  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={companyOption ? companyOption : ""}
                            onChange={(e) => {
                              onChange(e.label);
                              // handleChangeBuyer(e.value);

                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              loadFloor(e.label);
                            }}
                            value={{
                              value: value,
                              label: value,
                            }}
                            defaultValue={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                          />
                        )}
                        name="companyId"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-2">
                  <div className="row form-group">
                    <label className="col-md-5  control-label">Floor :</label>
                    <div className="col-md-7 ">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={floorOption}
                            onChange={(e) => {
                              onChange(e.label);
                              // handleChangeBuyer(e.value);

                              setSelectedFloor({
                                label: e.label,
                                value: e.value,
                              });

                              loadLineOptions(selectedCompany.value, e.value);
                            }}
                            value={{
                              value: value,
                              label: value,
                            }}
                            defaultValue={{
                              value: selectedFloor.value,
                              label: selectedFloor.label,
                            }}
                          />
                        )}
                        name="floorId"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-2">
                  <div className="row form-group">
                    <label className="col-md-5  control-label">Line :</label>
                    <div className="col-md-7 ">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            getOptionLabel={(e) => e.linename}
                            getOptionValue={(e) => e.id}
                            options={lineOption}
                            onChange={(val) => {
                              //debugger
                              onChange(
                                (val.id, val.linename),
                                setSelectedLine({
                                  // label: val.label,
                                  // value: val.value,
                                  label: val.linename,
                                  value: val.id,
                                })
                              );
                            }}
                            value={{
                              linename: selectedLine.label,
                              id: selectedLine.value,
                            }}
                          />
                        )}
                        name="lineId"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-2">
                  <div className="row form-group">
                    <label className="col-md-5  control-label">Buyer :</label>
                    <div className="col-md-7 ">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              handleChangeBuyer(e.value);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: value,
                              label: value,
                            }}
                            defaultValue={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          />
                        )}
                        name="buyerId"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-2">
                  <div className="row form-group">
                    <label className="col-md-5 control-label">Style:</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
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
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-2">
                  {" "}
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={Search}
                    data-toggle="tooltip"
                    data-placement="Search"
                    title="Search"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={Reset}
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
        <br />
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            // variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab label="All List" {...a11yProps(0)} onClick={getList} />
            <Tab
              label="Approved List"
              {...a11yProps(1)}
              onClick={getApproveList}
            />
          </Tabs>
        </AppBar>
        <TabPanel
          overflowY="hidden"
          value={value}
          index={0}
          dir={theme.direction}
        >
          <h5 className="mt-2 mb-2">All List</h5>
          {/* <h2 className="mt-2 mb-2">Pending List</h2> */}
          <Grid overflowY="hidden" container spacing={1}>
            <Grid item xs={12}>
              {lineLayoutList.items ? (
                <DataTable
                  style={{ overflow: "hidden" }}
                  title="Process Bulletin List"
                  // scrollY={true}
                  fixedHeader
                  fixedHeaderScrollHeight="600px"
                  columns={columns}
                  data={lineLayoutList.items}
                  highlightOnHover
                  pagination
                  paginationServer
                  paginationTotalRows={lineLayoutList.totalCount}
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
              )}
              <br />
            </Grid>
          </Grid>
        </TabPanel>
        <TabPanel value={value} index={1} dir={theme.direction}>
          <h5 className="mt-2">Approved List</h5>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              {approveLineLayoutList.items ? (
                <DataTable
                  style={{ overflow: "hidden" }}
                  title="Process Bulletin List"
                  // scrollY={true}
                  fixedHeader
                  fixedHeaderScrollHeight="600px"
                  columns={columns2}
                  data={approveLineLayoutList.items}
                  highlightOnHover
                  pagination
                  paginationServer
                  paginationTotalRows={approveLineLayoutList.totalCount}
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
              )}
              <br />
            </Grid>
          </Grid>
        </TabPanel>
      </div>
    </Fragment>
  );
}

export default OperatorProcessTagList;
