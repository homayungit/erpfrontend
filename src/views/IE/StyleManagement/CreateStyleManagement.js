import React, {
  createRef,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useHistory } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import ToastLoad from "src/reusable/ToastLoad";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import { Fragment } from "react";
import AsyncSelect from "react-select/async";
import { ErrorMessage } from "@hookform/error-message";
import DataTable from "react-data-table-component";
import MaterialTable from "material-table";
import Select from "react-select";
// import Autocomplete from "src/reusable/Autocomplete";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { makeStyles, TextField } from "@material-ui/core";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import {
  Add,
  AddBoxRounded,
  Edit,
  TextRotateUpSharp,
} from "@material-ui/icons";
import styled from "styled-components";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import { cibElasticSearch } from "@coreui/icons";
import { toast } from "react-toastify";
import Alert from "@material-ui/lab/Alert";
import MyDialog from "./MyDialog";
import { Paper } from "@material-ui/core";
import { Add as AddIcon, Delete } from "@material-ui/icons";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import "./StyleManagementList";
import { forEach, parseInt } from "lodash";

function CreateStyleManagement() {
  const useStyles = makeStyles(() => ({
    paper: { minWidth: "800px" },
  }));

  useEffect(() => {
    loadBuyerOptions();
    loadYear();
  }, []);

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    fontSize: "10px",
  };
  const globalValue = useContext(GlobalValue);
  //--------Modal
  const [modalShow, setModalShow] = useState(false);
  //-------
  //let sum;
  const [buyerOption, setBuyerOption] = useState();
  const [operationOptions, setOperationOptions] = useState([]);
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: "" });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const history = useHistory();

  const operationsList = () => {
    return instance.post("Common/get_allOperation").then((res) => {
      var result = JSON.parse(res.data.res);
      setOperationOptions(result);
      setAdditionalInformationDialog(true);
    });
  };

  var additionalInformationColumns = [
    {
      title: "Additional Information",
      field: "additionalname",
      width: 250,
    },

    {
      title: "Remarks",
      field: "comments",
      width: 250,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.comments}
            onChange={(e) => {
              props.comments = e.target.value;
            }}
          />
        );
      },
    },
  ];

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (BuyerId) => {
    return instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(BuyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadYear = () => {
    debugger;
    let d = new Date();
    const year = String(d.getFullYear());

    return instance.post("Common/GetYear").then((res) => {
      var vYear = res.data.res;
      setYearOption(res.data.res);

      vYear.map((e) => {
        if (parseInt(e.label) == parseInt(year)) {
          debugger;
          setSelectedYear({ label: e.label, value: e.value });
          loadSeason(selectedBuyer.value, e.label);
        }
      });
    });
  };

  const loadSeason = (buyerId, year) => {
    debugger;

    instance
      .post(
        `Common/Get_Buyer_Season_By_Year/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  // const loadSeason = (buyerId, year) => {
  //   debugger;

  //   instance
  //     .post(`Common/Get_Season_By_Year/${year}`)
  //     .then((res) => {
  //       setSeasonOption(res.data.res);
  //     });
  // };

  const loadItemOptions = () => {
    // return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
    return instance.post("Common/get_styleType").then((res) => res.data.res);
  };

  const loadGmtTypeOptions = () => {
    // return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
    return instance.post("Common/get_gmtType").then((res) => res.data.res);
  };

  const loadGmtTypeSubOptions = (gmttypeid) => {
    // return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
    return instance
      .post(`Common/get_gmtSubType/${encodeURIComponent(gmttypeid)}`)
      .then((res) => {
        setGmtSubTypeOptions(res.data.res);
      });
  };

  const [masterId, setmasterId] = useState(0);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [selectedContructualBuyer, setSelectedContructualBuyer] = useState({
    label: "",
    value: "",
  });

  const FlagOption = [
    { label: "Style", value: "1" },
    { label: "Article", value: "2" },
  ];
  const [selectedFlag, setSelectedFlag] = useState({
    label: "Style",
    value: "1",
  });

  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: "",
  });
  const [selectedGmtSubType, setSelectedGmtSubType] = useState({
    label: "",
    value: "",
  });
  const [gmtSubtypeOptions, setGmtSubTypeOptions] = useState([]);

  const [itemArray, setitemArray] = useState([
    { id: "", ratio: "", smv: "", remarks: "" },
  ]);
  const [factoryForcastSmv, setFactoryForcastSmv] = useState(null);
  const [remarks, setRemarks] = useState("");

  const [sizegroupGrid, setsizegroupGrid] = useState([]);
  const [itemname, setitemname] = useState();
  const [buttonText, setButtonText] = useState("Save");
  const [selectedRow, setSelectedRow] = useState(null);
  const [modalSizeShow, setModalSizeShow] = useState(false);
  const [sizegroupID, setsizegroupID] = useState();
  const [sizeGrid, setsizeGrid] = useState([]);
  const [operationGrid, setOperationGrid] = useState([]);
  const [operationArray, setOperationArray] = useState(null);
  const [updatedtableid, setupdatedtableid] = useState();
  const [sizedata, setsizedata] = useState([]);
  const [tableIdSelect, settableIdSelect] = useState();
  const [rowSelectValue, setrowSelectValue] = useState();
  const [totalSMV, settotalSMV] = useState(0);
  const [updateSMV, setupdateSMV] = useState();
  const [updatedSize, setupdatedSize] = useState([]);
  const [updateSizeGroupList, setUpdateSizeGroupList] = useState();
  const [itemsEditMode, setitemsEditMode] = useState([]);
  const [operationList, setoperationList] = useState([]);
  const [required, setrequired] = useState(false);
  const [detailShow, setdetailShow] = useState(false);
  // const [detailShow, setdetailShow] = useState(true);
  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [sizeGroupSaveBtn, setSizeGroupSaveBtn] = useState(true);
  const [isSelectSizeGroup, setisSelectSizeGroup] = useState(true);
  var sizeTableID = null;
  var total;
  const [data, setData] = useState([]);
  const [isShowSizeGroup, setIsShowSizeGroup] = useState(false);
  const [updatedPrinttableid, setupdatedPrinttableid] = useState();

  const [operationListPrint, setoperationListPrint] = useState([]);
  const [isDialogEditOpenPrint, setIsDialogEditOpenPrint] = useState(false);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogEditOpen, setIsDialogEditOpen] = useState(false);
  const [styleid, setStyleID] = useState(0);

  const [additionalInformationDialog, setAdditionalInformationDialog] =
    useState(false);

  const handleDialogClose = (event) => {
    setIsDialogOpen(false);
    setIsDialogEditOpen(false);
  };

  const handleSizeDialogClose = (event) => {
    setModalSizeShow(false);
  };
  const handleDialogClosePrint = (event) => {
    setIsDialogEditOpenPrint(false);
  };

  const handleSizeGroupClose = (event) => {
    setIsShowSizeGroup(false);
  };
  const GetUpdatedSizeGroupByID = (id) => {
    instance
      .post(`StyleItem/GetUpdatedSizeGroupByID/${encodeURIComponent(id)}`)
      .then((res) => setUpdateSizeGroupList(JSON.parse(res.data.res)))
      .catch((error) => console.log(error));
  };

  const GetUpdateItemOperationID = (styleid, itemid) => {
    debugger;
    setitemsEditMode(null);
    setoperationList(null);

    var operaion_list = [];
    instance
      .post(
        `StyleItem/GetUpdateItemOperationID/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(itemid)}`
      )
      .then((res) => {
        var menu = JSON.parse(res.data.res);
        setitemsEditMode(menu[0]);
        operaion_list = menu[0].operationlist;
        if (operaion_list) {
          operaion_list.forEach((element) => {
            if (element.active == 1) {
              element.tableData = { checked: true };
            }
            if (element.operationName == "Printing") {
              var a = element.PrintSummary;
              try {
                JSON.parse(a);
                a = JSON.parse(a);
              } catch (e) {
                a = a;
              }
              setoperationListPrint(a);
            }
          });
          setoperationList(operaion_list);
        }
      })
      .catch((error) => console.log(error));
  };
  //console.log(itemsEditMode, "ItemEdit");
  const columnPrintSummary = [
    { title: "Id", field: "Id", hidden: true },

    {
      title: "Part Name",
      field: "PartName",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.PartName ? props.rowData.PartName : props.PartName
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "No Of Print",
      field: "NoOfPrint",
      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={
              props.rowData.NoOfPrint
                ? props.rowData.NoOfPrint
                : props.NoOfPrint
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Print Description",
      field: "Remarks",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.Remarks ? props.rowData.Remarks : props.Remarks
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];
  const handleInputChange = (e) => {
    setitemArray({ ...itemArray, [e.target.name]: e.target.value });
  };
  const handleUpdateInputChange = (e) => {
    setitemsEditMode({ ...itemsEditMode, [e.target.name]: e.target.value });
  };

  const [iserrorPrint, setIserrorPrint] = useState(false);
  const [errorMessagesPrint, setErrorMessagesPrint] = useState([]);

  const handleRowUpdate = (newData, oldData, resolve) => {
    let errorList = [];

    if (newData.PartName === "") {
      errorList.push("Please Enter Part name");
    }
    if (newData.NoOfPrint === "") {
      errorList.push("Please Enter No of Print");
    }

    if (newData.Remarks === "") {
      errorList.push("Please Enter description");
    }

    if (errorList.length < 1) {
      newData.id = oldData.id;
      newData.ischeck = 1;
      var Udata = { ...newData, ...globalValue };
      const dataUpdate = [...operationListPrint];
      const index = oldData.tableData.id;
      dataUpdate[index] = Udata;
      setoperationListPrint([...dataUpdate]);

      console.clear();
      resolve();
      setIserrorPrint(false);
      setErrorMessagesPrint([]);
      //console.log(Udata);
      // instance
      //   .post("StyleItem/CreateUpdatePrintInfo", Udata)
      //   .then((res) => {

      //     const dataUpdate = [...operationListPrint];
      //     const index = oldData.tableData.id;
      //     dataUpdate[index] = Udata;
      //     setoperationListPrint([...dataUpdate]);

      //     console.clear();
      //     resolve();
      //     setIserrorPrint(false);
      //     setErrorMessagesPrint([]);
      //   })
      //   .catch((error) => {
      //     setErrorMessagesPrint(["Update failed! Server error"]);
      //     setIserrorPrint(true);
      //     resolve();
      //   });
    } else {
      setErrorMessagesPrint(errorList);
      setIserrorPrint(true);
      resolve();
    }
  };

  const handleRowAdd = (newData, resolve) => {
    //validation
    // setTotalProcessSMV(totalProcessSMV + ProcessSMV)
    let errorList = [];
    if (newData.PartName === "") {
      errorList.push("Please Enter Part name");
    }
    if (newData.NoOfPrint === "") {
      errorList.push("Please Enter No of Print");
    }

    if (newData.Remarks === "") {
      errorList.push("Please Enter description");
    }

    if (errorList.length < 1) {
      newData.id = 0;
      newData.ischeck = 1;
      var Ddata = { ...newData, ...globalValue };
      let dataToAdd = [...operationListPrint];
      dataToAdd.push(newData);
      setoperationListPrint(dataToAdd);
      console.clear();
      resolve();
      setErrorMessagesPrint([]);
      setIserrorPrint(false);

      // instance
      //   .post("StyleItem/CreateUpdatePrintInfo", Ddata)
      //   .then((res) => {

      //     let dataToAdd = [...operationListPrint];
      //     newData.id = res.data.res;
      //     dataToAdd.push(newData);
      //     setoperationListPrint(dataToAdd);
      //     console.clear();
      //     resolve();
      //     setErrorMessagesPrint([]);
      //     setIserrorPrint(false);
      //   })
      //   .catch((error) => {
      //     setErrorMessagesPrint(["Cannot add data. Server error!"]);
      //     setIserrorPrint(true);
      //     resolve();
      //   });
    } else {
      setErrorMessagesPrint(errorList);
      setIserrorPrint(true);
      resolve();
    }
  };

  const handleRowDelete = (oldData, resolve) => {
    oldData.ischeck = 0;
    var DDdata = { ...oldData, ...globalValue };
    instance
      .post("StyleItem/DeletePrint", DDdata)
      .then((res) => {
        const dataDelete = [...operationListPrint];
        const index = oldData.tableData.id;
        dataDelete.splice(index, 1);

        //debugger

        ///console.log("array", dataDelete)
        setoperationListPrint(dataDelete);
        console.clear();
        resolve();
      })
      .catch((error) => {
        setErrorMessagesPrint(["Delete failed! Server error"]);
        setIserrorPrint(true);
        resolve();
      });
  };

  const deleteStyleDetails = (deletedData, resolve, status) => {
    const dataDelete = [...dataGrid];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setDataGrid([...dataDelete]);
    resolve();
  };

  const SubmitPrintInfo = () => {
    // console.log(dataGrid)
    // console.log(operationListPrint)
    // console.log(updatedPrinttableid)
    // console.log(updatedtableid)
    debugger;
    if (updatedtableid || updatedtableid === 0) {
      dataGrid[updatedtableid].operationlist[updatedPrinttableid].PrintSummary =
        operationListPrint;
      //  itemsEditMode[updatedtableid].operationlist[updatedPrinttableid].PrintSummary=operationListPrint
      console.log(dataGrid);
      setIsDialogEditOpenPrint(false);
    } else {
      operationArray[updatedPrinttableid].PrintSummary = operationListPrint;
      setIsDialogEditOpenPrint(false);
    }
  };

  const SizegroupSubmit = (event) => {
    //setUpdateSizeGroupList(null)

    var Ischecked = false;

    sizegroupGrid.forEach((element) => {
      if (element.active == 1) {
        Ischecked = true;
      }
    });

    if (Ischecked == false) {
      toast.error("Select at least one checkbox.");
      return;
    } else {
      var sizegrouplist = sizegroupGrid;
      setUpdateSizeGroupList(sizegrouplist);
    }
    setIsShowSizeGroup(false);
    setisSelectSizeGroup(false);
  };

  const handleUpdateRow = (event) => {
    // setData(
    //     // Here you can add the new row to whatever index you want
    //     [{ id: dialogId, word: dialogWord }, ...data]
    // );
  };

  const actions = [
    {
      icon: () => <Button className="btn btn-success">Add</Button>,
      tooltip: "Add GMT.Type",
      isFreeAction: true,
      onClick: async (event, rowData) => {
        setIserror(false);
        setErrorMessages([]);
        setitemArray(null);
        setOperationGrid(null);
        setSelectedItem({ label: "", value: "" });
        GetOperationByID();
        setoperationListPrint([]);
        setIsDialogOpen(true);
      },
    },
    {
      icon: () => <Edit />,
      tooltip: "Edit GMT.Type",
      onClick: (event, rowData) => {
        setupdatedtableid(rowData.tableData.id);
        var styleid = rowData.styleid;
        var itemid = rowData.itemid;
        //console.log(rowData);
        setIserror(false);
        setErrorMessages([]);
        setitemArray(null);
        setOperationGrid(null);
        setSelectedItem({ label: "", value: "" });
        GetUpdateItemOperationID(styleid, itemid);
        if (itemsEditMode) {
          setIsDialogEditOpen(true);
        }
      },
    },
    {
      icon: () => <Delete />,
      tooltip: "Delete GMT.Type",
      onClick: (event, rowData) => {
        var finaldata = { ...rowData, ...globalValue };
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
                      .post("StyleItem/ItemDelete", JSON.stringify(finaldata))
                      .then((res) => {
                        // console.log(finaldata);
                        const dataDelete = [...dataGrid];
                        const index = finaldata.tableData.id;
                        dataDelete.splice(index, 1);
                        setDataGrid(dataDelete);
                        onClose();
                      })
                      .catch((error) => console.log(error))
                      .finally(toast.success("SuccessFully Deleted"));
                  }}
                >
                  Yes, Delete it!
                </button>
              </div>
            );
          },
        });
      },
    },
  ];
  const handleStyleChange = async (e) => {
    e.preventDefault();
    console.log(e.target.value);
    const result = await instance.post(
      `Style/checkexistornot/${encodeURIComponent(e.target.value)}`
    );
    if (result.data.res === "Already Exists...!!!") {
      debugger;

      toast.error(result.data.res);
    } else {
      toast.success(result.data.res);
    }
  };

  const GetSizeGroupByID = async () => {
    debugger;

    console.log(styleid);
    console.log(masterId);
    // var styleid = styleid;
    var styleid = masterId;
    const result = await instance.post(
      `StyleItem/GetSizeGroupByID/${encodeURIComponent(styleid)}`
    );
    setsizegroupGrid(result.data.res);

    //  instance
    //  .post(`StyleItem/GetUpdatedSizeGroupByID/${styleid}`)
    //  .then((res) => setUpdateSizeGroupList(JSON.parse(res.data.res)))
    //  .catch((error) => console.log(error));

    await GetSizeByID(styleid);
    setModalSizeShow(true);
  };

  const GetSizeByID = async (id) => {
    settableIdSelect(1);
    if (sizeGrid.length == 0) {
      setsizeGrid(null);
      // var id = styleid;
      var sizegroupid = 1;
      const result = await instance.post(
        // `StyleItem/GetSizeByID/${id}/${sizegroupid}`
        `StyleItem/GetSizeIDByBuyer/${encodeURIComponent(
          id
        )}/${encodeURIComponent(sizegroupid)}/${
          selectedBuyer.value
            ? encodeURIComponent(selectedBuyer.value)
            : encodeURIComponent("0")
        }`
      );
      setsizeGrid(result.data.res);
    } else if (sizeGrid.length > 0 && parseInt(id) > 0) {
      setsizeGrid(null);
      // var id = styleid;
      var sizegroupid = 1;
      const result = await instance.post(
        // `StyleItem/GetSizeByID/${id}/${sizegroupid}`
        `StyleItem/GetSizeIDByBuyer/${encodeURIComponent(
          id
        )}/${encodeURIComponent(sizegroupid)}/${
          selectedBuyer.value
            ? encodeURIComponent(selectedBuyer.value)
            : encodeURIComponent("0")
        }`
      );
      setsizeGrid(result.data.res);
    } else {
      setsizeGrid(sizeGrid);
    }

    //  setModalSizeShow(true);
  };

  const GetOperationByID = async () => {
    setOperationArray(null);

    var id = 0;
    const result = await instance.post(
      `StyleItem/GetOperationByID/${encodeURIComponent(id)}`
    );
    var operation = result.data.res;
    if (operation) {
      operation.forEach((element) => {
        if (element.active == 1) {
          element.tableData = { checked: true };
        }
      });
      setOperationArray(operation);
    }
  };

  function Size(props) {
    // GetSizeByID()
    const columnsize = [
      { title: "Id", field: "id", hidden: true },
      { title: "sizeid", field: "sizeid", hidden: true },
      {
        title: "Select",
        field: "iscommon",
        hidden: true,
      },
      { title: "Size Name", field: "sizename" },
      { title: "Set Name", field: "setname" },
      {
        title: "Sl No",
        field: "slno",
        render: (props, olddata) => {
          return (
            <input
              type="number"
              style={inputStyle}
              defaultValue={props.slno ? props.slno : ""}
              onChange={(e) => {
                props.slno = parseInt(e.target.value);
                // setsizeGrid((sizeGrid) => [...sizeGrid]);
              }}
            />
          );
        },
      },
    ];

    const submit = () => {
      var isSizeList = false;

      sizeGrid.forEach((element) => {
        // if (
        //   element.tableData.checked == false ||
        //   element.tableData.checked == undefined
        // ) {
        //   element.iscommon = 0;
        //   element.active = 0;
        //   element.tableData.checked = false;
        // } else {
        //   element.iscommon = 1;
        //   element.active = 1;
        //   element.tableData.checked = true;
        // }

        if (
          element.tableData.checked == true &&
          parseInt(element.id) >= 0 &&
          parseInt(element.slno) > 0
        ) {
          element.iscommon = 1;
          element.active = 1;
          element.tableData.checked = true;
        } else if (
          element.tableData.checked == false &&
          parseInt(element.id) > 0
        ) {
          element.iscommon = 0;
          element.active = 2;
          element.tableData.checked = false;
        } else {
          element.iscommon = 0;
          element.active = 0;
          element.tableData.checked = false;
        }
      });

      setsizegroupID(1);

      // sizegroupGrid[0].sizelist = sizeGrid.filter(
      //   (s) => s.tableData.checked == true
      // );

      sizegroupGrid[0].sizelist = sizeGrid
        .filter((s) => [1, 2].includes(s.active))
        .sort((a, b) => a.slno - b.slno);

      sizegroupGrid.forEach((element) => {
        if (element.sizelist != null) {
          isSizeList = true;
        }
      });

      // setupdatedSize(sizeGrid.filter((s) => s.tableData.checked == true));
      setupdatedSize(sizeGrid.filter((s) => [1, 2].includes(s.active)));

      setsizegroupGrid(sizegroupGrid);

      if (isSizeList === true) {
        setSizeGroupSaveBtn(false);
      } else {
        setSizeGroupSaveBtn(true);
      }

      // setsizeGrid(sizegroupGrid[0].sizelist)
      setsizeGrid(sizeGrid);
      var sizegrouplist = sizegroupGrid;
      setUpdateSizeGroupList(sizegrouplist);
      setIsShowSizeGroup(false);
      setisSelectSizeGroup(false);

      props.onHide();
    };

    const handleCheckboxClick = (evt, rowData) => {};

    var arraysize = [];
    if (sizeGrid) {
      sizeGrid.forEach((element) => {
        if (element.iscommon == 1) {
          element.tableData = { checked: true };
        }
      });
      arraysize = sizeGrid;
    } else {
      //
      sizegroupGrid.forEach((element) => {
        if (
          element.sizelist != null &&
          element.tableData.id == 1 //props.sizegroupid
        ) {
          arraysize = element.sizelist;
        }
      });
      //arraysize= updatedSize
    }

    //Array Sorting
    arraysize.sort((a) => {
      if (parseInt(a.iscommon) == 0) {
        return 1; // a comes before b
      } else {
        return -1; // b comes before a
      }
    });

    return (
      <Fragment>
        <MyDialog
          title="Size"
          isOpen={modalSizeShow}
          onClose={handleDialogClose}
        >
          <Paper style={{ padding: "2em" }}>
            <div className="row">
              <div className="col-lg-12 ">
                {arraysize ? (
                  <MaterialTable
                    title="Size Details"
                    columns={columnsize}
                    data={arraysize}
                    icons={tableIcons}
                    options={{
                      paging: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#066791",
                        color: "#fff",
                        fontSize: "10px",
                      },
                      maxBodyHeight: "300px",

                      selection: true,
                    }}
                  />
                ) : (
                  <LoaderBar />
                )}
              </div>
            </div>
            <div style={{ marginTop: "3em" }}>
              <Button className="btn btn-primary" onClick={submit}>
                Add Size
              </Button>
              <Button
                className="btn btn-danger"
                onClick={handleSizeDialogClose}
              >
                Cancel
              </Button>
            </div>
          </Paper>
        </MyDialog>
      </Fragment>
    );
  }

  const [dataGrid, setDataGrid] = useState([]);

  const addAdditionalInformationToList = (newData, resolve) => {
    debugger;

    var cartonSlNo = [];
    var selectedAdditionalInformation = [];
    var tableRowData2 = {};

    if (
      selectedItem.value &&
      selectedGmtType.value &&
      selectedGmtSubType.value &&
      1
    ) {
      const found = dataGrid.some(
        (el) =>
          el.styletypeid == selectedItem.value &&
          el.gmttypeid == selectedGmtType.value &&
          el.gmtsubtypeid == selectedGmtSubType.value
      );

      if (!found) {
        tableRowData2.id = 0;
        tableRowData2.styletype = selectedItem.label;
        tableRowData2.styletypeid = selectedItem.value;
        tableRowData2.gmttype = selectedGmtType.label;
        tableRowData2.gmttypeid = selectedGmtType.value;
        tableRowData2.gmtsubtype = selectedGmtSubType.label;
        tableRowData2.gmtsubtypeid = selectedGmtSubType.value;
        tableRowData2.factoryforcastsmv = factoryForcastSmv;
        tableRowData2.remarks = remarks;
        tableRowData2.active = 1;

        operationOptions.forEach((e) => {
          if (e.tableData.checked == true) {
            selectedAdditionalInformation.push({
              id: 0,
              additionalInformation: e.additionalname,
              additionalinfoid: e.operationid,
              remarks: e.comments,
              active: 1,
            });
          }
        });

        tableRowData2.additionalinformation = selectedAdditionalInformation;
        setDataGrid([...dataGrid, tableRowData2]);
        setAdditionalInformationDialog(false);
        setSelectedItem({ label: "", value: 0 });
        setSelectedGmtType({ label: "", value: 0 });
        setSelectedGmtSubType({ label: "", value: 0 });
        setGmtSubTypeOptions([]);
        setFactoryForcastSmv(null);
        setFactoryForcastSmv("");
        setRemarks("");
      } else {
        toast.error(`This Record Already Added`);
      }
    } else {
      toast.error(`Please select all the required fields`);
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    { title: "styleid", field: "styleid", hidden: true },
    { title: "Style Type", field: "styletype" },
    { title: "GMT.Type", field: "gmttype" },
    { title: "GMT. Sub Type", field: "gmtsubtype" },
    // { title: "Ratio", field: "ratio" },
    { title: "Factory Forecast SMV", field: "factoryforcastsmv" },
    { title: "Remarks", field: "remarks" },
    {
      title: "Additional Information",
      field: "operationlist",
      width: "500px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={additionalInfoColumn}
                data={rowData.additionalinformation}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    // backgroundColor: "black",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },
  ];

  var additionalInfoColumn = [
    { title: "id", field: "id", hidden: true },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },
    {
      title: "Additional Information",
      field: "additionalInformation",
    },
    {
      title: "Remarks",
      field: "remarks",
    },
  ];

  var fdata = [];
  var sizegrouparray = [];

  var columnsizegroup = [
    { title: "Id", field: "id", hidden: true },
    { title: "sizegroupid", field: "sizegroupid", hidden: true },
    { title: "sizelist", field: "sizelist", hidden: true },
    {
      title: "IsActive",
      field: "active",
      width: "10%",
      render: (props) => {
        return (
          <input
            type="checkbox"
            className="isactive"
            defaultChecked={props.active === 1 ? true : false}
            onChange={(e) => {
              //
              //console.log(e);

              var a = e.target.checked == true ? 1 : 0;
              props.active = a;
              //console.log(sizegrouparray);
              if (e.target.checked == true) {
                fdata = sizegrouparray;
              } else {
                var array = [];
                sizegrouparray.forEach((element) => {
                  array.push({ ...element, active: 0 });
                });
                fdata = array;
              }
            }}
          />
        );
      },
    },
    { title: "Size Group Name", field: "sizegroupname" },

    {
      title: "Size",
      field: "internal_action",
      render: (rowData) => (
        <AddBoxRounded
          onClick={() => {
            //
            sizeTableID = rowData.tableData.id;
            GetSizeByID(rowData);
          }}
        />
      ),
    },
  ];
  var columnupdatedsizegroup = [
    // { title: "Id", field: "id", hidden: true },
    // { title: "sizegroupid", field: "sizegroupid", hidden: true },

    // {
    //   title: "IsActive",
    //   field: "active",
    //   width: "10%",
    //   render: (props) => {
    //     return (
    //       <input
    //         type="checkbox"
    //         className="isactive"
    //         checked={props.active === 1 ? true : false}
    //         onChange={(e) => {

    //           var a = e.target.checked == true ? 1 : 0;
    //           props.active = a;

    //           if (e.target.checked == true) {
    //             fdata = sizegrouparray;
    //           } else {
    //             var array = [];
    //             sizegrouparray.forEach((element) => {
    //               array.push({ ...element, active: 0 });
    //             });
    //             fdata = array;
    //           }
    //         }}
    //       />
    //     );
    //   },
    // },

    // { title: "Size Group Name", field: "sizegroupname" },
    {
      title: "Selected Size",
      field: "sizelist",
      render: (props) => {
        var sizeList = props.sizelist;
        return (
          sizeList &&
          sizeList
            .filter((c) => c.tableData.checked == true)
            .map((value, index) => {
              return (
                <label
                  key={index}
                  style={{
                    backgroundColor: "green",
                    color: "#fff",
                    padding: "1px",
                    fontWeight: "bold",
                    marginLeft: "4px",
                  }}
                >
                  {value.sizename}
                </label>
              );
            })
        );
      },
    },
  ];
  const columnoperation = [
    { title: "operationid", field: "operationid", hidden: true },
    { title: "Operation Name", field: "operationName" },
    {
      title: "Remarks",
      field: "remarks",
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.remarks ? props.remarks : ""}
            onChange={(e) => (props.remarks = e.target.value)}
          />
        );
      },
    },
    {
      title: "Action",
      field: " ",
      render: (props) => {
        //debugger
        if (props.operationName === "Printing") {
          return (
            <Button
              variant="primary"
              disabled={props.tableData.checked === false}
              onClick={(e) => {
                setIsDialogEditOpenPrint(true);
                setupdatedPrinttableid(props.tableData.id);
                //debugger

                // setoperationListPrint([]);
              }}
            >
              <i className="fa fa-paint-brush" aria-hidden="true">
                {" "}
              </i>
            </Button>
            // <input onClick={handleShow}
            //   type="text"
            //   style={inputStyle}
            //   defaultValue={props.remarks ? props.remarks : ""}
            //   onChange={(e) => (props.remarks = e.target.value)}
            // />
          );
        }
        if (props.operationName === "Embroidary") {
          return (
            <Button variant="warning">
              <i className="fa fa-podcast" aria-hidden="true">
                {" "}
              </i>
            </Button>
          );
        }
      },
    },
    { title: "active", field: "active", hidden: true },
  ];
  const columnoperationEdit = [
    { title: "id", field: "operationid", hidden: true },

    { title: "Operation Name", field: "operationName" },
    {
      title: "Remarks",
      field: "remarks",
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.remarks ? props.remarks : ""}
            onChange={(e) => (props.remarks = e.target.value)}
          />
        );
      },
    },
    {
      title: "Action",
      field: " ",
      render: (props) => {
        //debugger
        if (props.operationName === "Printing") {
          return (
            <Button
              variant="primary"
              disabled={props.tableData.checked === false}
              onClick={(e) => {
                setIsDialogEditOpenPrint(true);
                setupdatedPrinttableid(props.tableData.id);
                debugger;
                dataGrid[updatedtableid].operationlist[
                  props.tableData.id
                ].PrintSummary = operationListPrint;
                var printSummary;
                try {
                  JSON.parse(
                    dataGrid[updatedtableid].operationlist[props.tableData.id]
                      .PrintSummary
                  );
                  printSummary = JSON.parse(
                    dataGrid[updatedtableid].operationlist[props.tableData.id]
                      .PrintSummary
                  );
                } catch (e) {
                  printSummary =
                    dataGrid[updatedtableid].operationlist[props.tableData.id]
                      .PrintSummary;
                }

                setoperationListPrint(printSummary);
                console.log(printSummary, "");
                console.log(operationListPrint, "");
              }}
            >
              <i className="fa fa-paint-brush" aria-hidden="true">
                {" "}
              </i>
            </Button>
            // <input onClick={handleShow}
            //   type="text"
            //   style={inputStyle}
            //   defaultValue={props.remarks ? props.remarks : ""}
            //   onChange={(e) => (props.remarks = e.target.value)}
            // />
          );
        }
        if (props.operationName === "Embroidary") {
          return (
            <Button variant="warning">
              <i className="fa fa-podcast" aria-hidden="true">
                {" "}
              </i>
            </Button>
          );
        }
      },
    },

    { title: "active", field: "active", hidden: true },
  ];

  const SubmitItem = async () => {
    debugger;
    var isSelect = false;
    operationArray.forEach((element) => {
      if (element.tableData.checked == true) {
        element.active = 1;
        isSelect = true;
      } else {
        element.active = 0;
        element.tableData.checked = false;
      }
    });
    let errorList = [];
    if (itemArray != null) {
      if (
        itemArray.itemid === "" ||
        itemArray.itemid === "undefined" ||
        itemArray.itemid === undefined
      ) {
        errorList.push("Please Select GMT.Type");
      }

      if (
        itemArray.smv === "" ||
        itemArray.smv === "undefined" ||
        itemArray.smv === undefined
      ) {
        errorList.push("Please enter Factory Forecast SMV");
      }
      if (isSelect == false) {
        errorList.push("Please Select Operation");
      }
    } else {
      errorList.push("Please Select GMT.Type");

      errorList.push("Please enter Factory Forecast SMV");
      errorList.push("Please Select Operation");
      setErrorMessages(errorList);
      setIserror(true);
      return;
    }
    if (errorList.length < 1 && isSelect == true && itemArray != null) {
      var data = [];
      data = {
        ...itemArray,
        styleid: masterId,
        operationlist: operationArray,
        ...globalValue,
      };
      //console.log(data);
      await instance
        .post("StyleItem/CreateUpdateDetails", JSON.stringify(data))

        .then((res) => {
          let dataToAdd = [...dataGrid];

          data.id = res.data.res;
          data.itemname = itemname;
          dataToAdd.push(data);
          setDataGrid(dataToAdd);
          // setIsDialogOpen(false);

          toast.success("Items Saved Successfully");
          setSelectedItem({
            label: "",
            value: "",
          });

          setitemArray([]);
          GetOperationByID();
        })
        .catch((error) => toast.error(error));
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      return;
    }

    //console.log(arrayoperation);
  };
  const SubmitItemUpdate = async () => {
    debugger;

    var isSelect = false;
    operationList.forEach((element) => {
      if (element.tableData.checked == true) {
        element.active = 1;
        isSelect = true;
      } else {
        element.active = 0;
        element.tableData.checked = false;
      }
    });
    let errorList = [];
    if (itemsEditMode != null) {
      if (
        itemsEditMode.itemid === "" ||
        itemsEditMode.itemid === "undefined" ||
        itemsEditMode.itemid === undefined
      ) {
        errorList.push("Please Select GMT.Type");
      }
      // if (
      //   itemsEditMode.ratio === "" ||
      //   itemsEditMode.ratio === "undefined" ||
      //   itemsEditMode.ratio === undefined
      // ) {
      //   errorList.push("Please Enter Ratio");
      // }

      if (
        itemsEditMode.smv === "" ||
        itemsEditMode.smv === "undefined" ||
        itemsEditMode.smv === undefined
      ) {
        errorList.push("Please enter Factory Forecast SMV");
      }
      if (isSelect == false) {
        errorList.push("Please Select Operation");
      }
    } else {
      errorList.push("Please Select GMT.Type");
      // errorList.push("Please Enter Ratio");
      errorList.push("Please enter Factory Forecast SMV");
      errorList.push("Please Select Operation");
      setErrorMessages(errorList);
      setIserror(true);
      return;
    }
    if (errorList.length < 1 && isSelect == true && itemsEditMode != null) {
      var data = [];
      debugger;
      data = { ...itemsEditMode, ...globalValue };
      data.operationlist.forEach((element) => {
        if (element.operationName === "Printing") {
          // element.PrintSummary
          try {
            JSON.parse(element.PrintSummary);
            element.PrintSummary = JSON.parse(operationListPrint);
          } catch (e) {
            element.PrintSummary = operationListPrint;
          }
        }
      });
      //console.log(data);
      await instance
        .post("StyleItem/CreateUpdateDetails", data)

        .then((res) => {
          debugger;
          let dataToAdd = [...dataGrid];
          var newData = [];
          newData.id = data.id;
          newData.itemname = data.itemname;
          // newData.ratio = data.ratio;
          newData.smv = data.smv;
          newData.itemid = data.itemid;
          newData.styleid = data.styleid;
          newData.remarks = data.remarks;

          dataToAdd[updatedtableid] = newData;
          newData.operationlist = itemsEditMode.operationlist;
          setDataGrid([...dataToAdd]);
          setIsDialogEditOpen(false);
          toast.success("Items Update Successfully");
        })
        .catch((error) => toast.error(error));
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      return;
    }

    //console.log(arrayoperation);
  };

  function resetForm(e) {
    e.preventDefault();
    reset();
    setIsSubmitDisabled(false);
    setSelectedContructualBuyer({
      label: "",
      value: "",
    });
    setSelectedBuyer({
      label: "",
      value: "",
    });

    setYearOption([]);
    setSeasonOption([]);
    setSelectedYear({
      label: "",
      value: "",
    });
    setSelectedSeason({
      label: "",
      value: "",
    });
    setSelectedBrand({
      label: "",
      value: "",
    });
    loadYear();

    setisSelectSizeGroup(true);
    if (sizeGrid) {
      sizeGrid.forEach((element) => {
        element.iscommon = 0;
        element.active = 0;
        element.tableData.checked = false;
      });
    }
    if (sizegroupGrid) {
      sizegroupGrid.forEach((element) => {
        element.active = 0;
      });
    }

    setsizeGrid([]);
    setmasterId(0);
    setDataGrid([]);
    setdetailShow(false);
    setButtonText("Save");
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  // const { register, control, handleSubmit, errors, reset } = useForm({
  //   mode: "onTouched",
  // });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    debugger;

    if (sizegroupGrid.length == 0) {
      toast.error("Select Size First");
      return;
    } else {
      if (data.article != "" || data.stylename) {
        data.id = masterId;
        data.contructualBuyerId = selectedContructualBuyer.value
          ? selectedContructualBuyer.value
          : 0;
        data.buyerId = selectedBuyer.value;
        data.styleorarticleflag = selectedFlag.value ? selectedFlag.value : 0;
        data.brandid = selectedBrand.value ? selectedBrand.value : 0;
        data.year = selectedYear.label ? selectedYear.label : "";
        data.seasonid = selectedSeason.value ? selectedSeason.value : 0;

        var fdata = {
          ...data,
          sizegrouplist: sizegroupGrid,
          ...globalValue,
        };

        console.log(fdata);

        await instance
          .post("StyleItem/CreateUpdateMaster", JSON.stringify(fdata))

          .then((res) => {
            var response = res.data.res;
            setStyleID(parseInt(response));
            if (response != "Duplicate found") {
              setmasterId(res.data.res);

              //GetUpdatedSizeGroupByID(res.data.res);
              setButtonText("Update");
              setdetailShow(true);
              toast.success("Saved");
            } else {
              toast.error(response);
            }
          })
          .catch((error) => toast.error(error));
      } else {
        toast.error("Style or Article is missing");
      }
    }
  };

  const postSaveFn = () => {
    debugger;
    if (dataGrid.length > 0) {
      var masterData = {};

      dataGrid.forEach((element) => {
        masterData.id = element.id;
        masterData.styleid = parseInt(styleid);
        masterData.styletypeid = parseInt(element.styletypeid);
        masterData.gmttypeid = parseInt(element.gmttypeid);
        masterData.gmtsubtypeid = parseInt(element.gmtsubtypeid);
        masterData.factoryforecastsmv = parseFloat(element.factoryforcastsmv);
        masterData.remarks = element.remarks;
        masterData.active = 1;
        masterData.detailsData = element.additionalinformation;
        const master = { ...masterData, ...globalValue };

        debugger;
        instance
          .post(
            "stylemanagement/COM_Style_Details_Insert",
            JSON.stringify(master)
          )
          .then((res) => {
            setDataGrid([]);
            setIsSubmitDisabled(false);
            // var delayInMilliseconds = 1000; //1 second

            // if(res.data.res != 'Duplicate found'){
            //   toast.success("Successfully Saved");
            //   setTimeout(function () {
            //     backToList();
            //   }, delayInMilliseconds);

            // }else{
            //   toast.error("Jobs already exists with this requisition");
            // }
          })
          .catch((error) => console.log(error));
      });
      toast.success("Successfully Saved");

      var delayInMilliseconds = 1000;
      setTimeout(function () {
        backToList();
      }, delayInMilliseconds);
    } else {
      toast.error("Data not Found");
    }
  };

  return (
    <Fragment>
      <ToastLoad />

      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-6">
            <div className="row form-group">
              <label className="col-md-5  control-label">Style/Article :</label>
              <div className="col-md-7 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={FlagOption}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedFlag({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedFlag.label,
                        value: selectedFlag.value,
                      }}
                    />
                  )}
                  name="styleorarticleflag"
                  control={control}
                  // rules={{ required: "Please Select" }}
                />

                {/* <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="styleorarticleflag" />
                </span> */}
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-5  control-label">
                Contractual Buyer :
              </label>
              <div className="col-md-7 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={buyerOption}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedContructualBuyer({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedContructualBuyer.label,
                        value: selectedContructualBuyer.value,
                      }}
                    />
                  )}
                  name="conbuyerId"
                  control={control}
                  rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="conbuyerId" />
                </span>
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-5  control-label required">
                Buyer :
              </label>
              <div className="col-md-7 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={buyerOption}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedBuyer({
                            label: val.label,
                            value: val.value,
                          }),
                          setSelectedSeason({
                            label: "",
                            value: "",
                          }),
                          setSeasonOption([]),
                          loadBrand(val.value),

                          loadSeason(val.value, selectedYear.label)
                        )
                      }
                      value={{
                        label: selectedBuyer.label,
                        value: selectedBuyer.value,
                      }}
                    />
                  )}
                  name="buyerId"
                  control={control}
                  rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="buyerId" />
                </span>
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-5  control-label">Brand :</label>
              <div className="col-md-7 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={brandOption}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedBrand({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedBrand.label,
                        value: selectedBrand.value,
                      }}
                    />
                  )}
                  name="brandCode"
                  control={control}
                  rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="brandCode" />
                </span>
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-5  control-label">Year :</label>
              <div className="col-md-7 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={yearOption}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedYear({
                            label: val.label,
                            value: val.value,
                          }),
                          setSelectedSeason({
                            label: "",
                            value: "",
                          }),
                          loadSeason(selectedBuyer.value, val.label)
                        )
                      }
                      value={{
                        label: selectedYear.label,
                        value: selectedYear.value,
                      }}
                    />
                  )}
                  name="yearCode"
                  id="yearCode"
                  control={control}
                  // ref={register}
                  // rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="yearCode" />
                </span>
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-5  control-label">Season :</label>
              <div className="col-md-7 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={seasonOption}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedSeason({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedSeason.label,
                        value: selectedSeason.value,
                      }}
                    />
                  )}
                  name="seasonCode"
                  control={control}
                  rules={{ required: "Please Select" }}
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="seasonCode" />
                </span>
              </div>
            </div>

            <div
              className="row form-group"
              hidden={selectedFlag.value == 1 ? false : true}
            >
              <label className="col-md-5  control-label">Style No:</label>
              <div className="col-md-7 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="stylename"
                  placeholder="Enter  No"
                  onBlur={handleStyleChange}
                  ref={register({
                    required: selectedFlag.value == 1 ? true : false,
                  })}
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="stylename"
                    message="This is required"
                  />
                </span>
              </div>
            </div>

            <div
              className="row form-group"
              hidden={selectedFlag.value == 1 ? false : true}
            >
              <label className="col-md-5  control-label">
                Style Description:
              </label>
              <div className="col-md-7 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="styledescription"
                  placeholder="Enter  No"
                  onBlur={handleStyleChange}
                  ref={register({ required: false })}
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="styledescription"
                    message="This is required"
                  />
                </span>
              </div>
            </div>

            <div
              className="row form-group"
              hidden={selectedFlag.value == 2 ? false : true}
            >
              <label className="col-md-5  control-label">Article No:</label>
              <div className="col-md-7 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="articlename"
                  placeholder="Enter  No"
                  onBlur={handleStyleChange}
                  ref={register({
                    required: selectedFlag.value == 2 ? true : false,
                  })}
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="articlename"
                    message="This is required"
                  />
                </span>
              </div>
            </div>

            <div
              className="row form-group"
              hidden={selectedFlag.value == 2 ? false : true}
            >
              <label className="col-md-5  control-label">
                <label className="col-md-5  control-label">
                  Article Description:
                </label>
              </label>
              <div className="col-md-7 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="articledescription"
                  placeholder="Enter Name"
                  onBlur={handleStyleChange}
                  ref={register({ required: false })}
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage
                    errors={errors}
                    name="articledescription"
                    message="This is required"
                  />
                </span>
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-5  control-label">Remarks:</label>
              <div className="col-md-7 ">
                <input
                  type="text"
                  style={inputStyle}
                  name="remarks"
                  placeholder="Enter Remarks"
                  ref={register}
                />
              </div>
            </div>
            <div className="row form-group">
              <div className="col-md-2"></div>
              <div className="col-md-10 ">
                <button
                  type="button"
                  className=" btn btn-warning pull-right"
                  // onClick={GetSizeGroupByID}
                  onClick={GetSizeGroupByID}
                  style={{ fontSize: "10px", fontWeight: "bold" }}
                >
                  <i
                    className="fa fa-check"
                    style={{ marginRight: "5px" }}
                    hidden={isSelectSizeGroup}
                  ></i>
                  Select Size
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            {isSelectSizeGroup === false && updateSizeGroupList && (
              // &&
              // masterId > 0
              <MaterialTable
                columns={columnupdatedsizegroup}
                data={updateSizeGroupList.filter((c) => c.sizelist != null)}
                icons={tableIcons}
                title="Size List"
                options={{
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "10px",
                  },
                  width: "600px",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            )}
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 "></div>
          <div className="col-md-6 ">
            <div className="row form-group">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    id="submit"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
                  >
                    <i className="fa fa-floppy-o"></i> {buttonText}
                  </button>
                </li>

                <li className="list-inline-item">
                  <button
                    type="reset"
                    onClick={resetForm}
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
                    type="button"
                    onClick={backToList}
                    className="btn btn-info"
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

        <MyDialog
          // title="Select Size Group"
          // isOpen={isShowSizeGroup}
          isOpen={modalSizeShow}
          onClose={handleDialogClose}
        >
          <Size
            show={modalSizeShow}
            onHide={() => setModalSizeShow(false)}
            //sizegroupid={tableIdSelect}
            sizegroupid={tableIdSelect}
          />
          {/* <Paper style={{ padding: "2em" }}>
            <div className="row">
              <div className="col-lg-12 ">
                {sizegroupGrid ? (
                  <MaterialTable
                    columns={columnsizegroup}
                    data={sizegroupGrid}
                    icons={tableIcons}
                    title="Size Group List"
                    options={{
                      paging: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#066791",
                        color: "#fff",
                        fontSize: "10px",
                      },
                      width: "600px",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                ) : (
                  <LoaderBar />
                )}
              </div>
            </div>
            <div style={{ marginTop: "3em" }}>
              <Button onClick={SizegroupSubmit} disabled={sizeGroupSaveBtn}>
                Save
              </Button>
              <Button className="btn btn-danger" onClick={handleSizeGroupClose}>
                Cancel
              </Button>
            </div>
          </Paper> */}
        </MyDialog>
      </form>
      <hr />
      {detailShow == true && (
        <div className="row form-group">
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
          >
            <div className="form-row pt-1 ">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Style Type:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadItemOptions}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedItem({
                                label: val.label,
                                value: val.value,
                              }),
                              setitemArray({ itemid: val.value }),
                              setitemname(val.label)
                            )
                          }
                          value={{
                            label: selectedItem.label,
                            value: selectedItem.value,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">GMT. Type:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadGmtTypeOptions}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              loadGmtTypeSubOptions(val.value),
                              setSelectedGmtType({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedGmtType.label,
                            value: selectedGmtType.value,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      GMT. Sub Type:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={gmtSubtypeOptions}
                          onChange={(e) => {
                            setSelectedGmtSubType({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedGmtSubType.value,
                            label: selectedGmtSubType.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">
                      Factory Forecast SMV:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="number"
                      defaultValue={factoryForcastSmv}
                      value={factoryForcastSmv}
                      style={inputStyle}
                      name="factoryForcastSmv"
                      id="factoryForcastSmv"
                      onChange={(e) => {
                        setFactoryForcastSmv(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Remarks:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      defaultValue={remarks}
                      value={remarks}
                      name="remarks"
                      id="remarks"
                      onChange={(e) => {
                        setRemarks(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <button
                  className="btn btn-primary"
                  onClick={operationsList}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-plus-circle"></i> Additional Information
                </button>

                <button
                  hidden={dataGrid.length > 0 ? false : true}
                  className="btn btn-success"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postSaveFn();
                  }}
                  disabled={isSubmitDisabled}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              </div>
            </div>
          </div>

          <div className="col-lg-12 ">
            <MaterialTable
              data={dataGrid}
              columns={columns}
              // actions={actions}
              title="Style Details"
              icons={tableIcons}
              options={{
                filtering: false,
                selection: false,
                search: false,
                toolbar: false,
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#066791",
                  color: "#fff",
                  fontSize: "10px",
                },

                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
              editable={{
                onRowDelete: (deleteData) =>
                  new Promise((resolve, reject) => {
                    setTimeout(() => {
                      deleteStyleDetails(deleteData, resolve);
                      resolve();
                    }, 700);
                  }),
              }}
            />

            <MyDialog
              title="Edit GMT.Type"
              isOpen={isDialogEditOpen}
              onClose={handleDialogClose}
              classes={{ paper: useStyles.paper }}
            >
              {itemsEditMode && (
                <Paper style={{ padding: "2em" }}>
                  <div className="row">
                    <div className="col-md-12">
                      {iserror && (
                        <Alert severity="error">
                          {errorMessages.map((msg, i) => {
                            return <div key={i}>{msg}</div>;
                          })}
                        </Alert>
                      )}
                    </div>
                  </div>
                  <br />
                  <div className="row">
                    <div className="col-md-4">
                      GMT.Type:
                      <Controller
                        disabled={true}
                        control={control}
                        name="itemId"
                        render={({ onChange, value, label, name, ref }) => (
                          <AsyncSelect
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            loadOptions={loadItemOptions}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedItem({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setitemArray({ itemid: val.value }),
                                setitemname(val.label)
                              )
                            }
                            value={{
                              label: itemsEditMode.itemname,
                              value: itemsEditMode.itemid,
                            }}
                          />
                        )}
                      />
                    </div>

                    <div className="col-md-4">
                      {/* <div className="row">
                        <label className="col-md-3  control-label"> */}
                      Factory Forecast SMV:
                      {/* </label>
                        <div className="col-md-8 "> */}
                      <input
                        type="number"
                        style={inputStyle}
                        name="smv"
                        defaultValue={itemsEditMode.smv}
                        onInput={handleUpdateInputChange}
                      />
                      {/* </div>
                      </div> */}
                    </div>
                    <div className="col-md-4">
                      {/* <div className="row">
                        <label className="col-md-3  control-label"> */}
                      Remarks:
                      {/* </label>
                        <div className="col-md-8 "> */}
                      <input
                        type="text"
                        style={inputStyle}
                        name="remarks"
                        defaultValue={itemsEditMode.remarks}
                        onInput={handleUpdateInputChange}
                      />
                      {/* </div>
                      </div> */}
                    </div>
                  </div>

                  <hr />
                  <div className="row">
                    <div className="col-md-12">
                      {operationList ? (
                        <MaterialTable
                          title="Garments Including with Following Operations"
                          columns={columnoperationEdit}
                          data={operationList}
                          icons={tableIcons}
                          options={{
                            paging: false,
                            headerStyle: {
                              position: "sticky",
                              top: "0",
                              backgroundColor: "#066791",
                              color: "#fff",
                              fontSize: "10px",
                            },
                            maxBodyHeight: "300px",

                            selection: true,
                          }}
                        />
                      ) : (
                        <LoaderBar />
                      )}
                    </div>
                  </div>

                  <div style={{ marginTop: "3em" }}>
                    <Button
                      className="btn btn-primary"
                      onClick={SubmitItemUpdate}
                    >
                      Submit
                    </Button>
                    <Button
                      className="btn btn-danger"
                      onClick={handleDialogClose}
                    >
                      Cancel
                    </Button>
                  </div>
                </Paper>
              )}
            </MyDialog>

            <MyDialog
              title="Print Info"
              isOpen={isDialogEditOpenPrint}
              onClose={handleDialogClosePrint}
              classes={{ paper: useStyles.paper }}
            >
              <Paper style={{ padding: "2em" }}>
                <div className="row">
                  <div className="col-md-12">
                    {iserrorPrint && (
                      <Alert severity="error">
                        {errorMessagesPrint.map((msg, i) => {
                          return <div key={i}>{msg}</div>;
                        })}
                      </Alert>
                    )}
                  </div>
                </div>
                <br />
                {operationListPrint ? (
                  <MaterialTable
                    title="Print Info"
                    columns={columnPrintSummary}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    data={operationListPrint}
                    icons={tableIcons}
                    options={{
                      paging: false,
                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                      },
                      maxBodyHeight: "500px",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                      overflowY: "inherit",
                    }}
                    editable={{
                      onRowUpdate: (newData, oldData) =>
                        new Promise((resolve) => {
                          handleRowUpdate(newData, oldData, resolve);
                          console.clear();
                        }),
                      onRowAdd: masterId
                        ? (newData) =>
                            new Promise((resolve) => {
                              handleRowAdd(newData, resolve);
                              console.clear();
                            })
                        : null,
                      onRowDelete: (oldData) =>
                        new Promise((resolve) => {
                          handleRowDelete(oldData, resolve);
                          console.clear();
                        }),
                    }}
                  />
                ) : (
                  <LoaderBar />
                )}

                <div style={{ marginTop: "3em" }}>
                  <Button className="btn btn-primary" onClick={SubmitPrintInfo}>
                    Submit
                  </Button>
                  {/* <Button
                    className="btn btn-danger"
                    onClick={handleDialogClosePrint}
                  >
                    Cancel
                  </Button> */}
                </div>
              </Paper>
            </MyDialog>

            <MyDialog
              title="Additional Information"
              isOpen={additionalInformationDialog}
              onClick={(e) => {
                setAdditionalInformationDialog(false);
              }}
            >
              <div className="row">
                <div className="col-md-12">
                  {operationOptions != null ? (
                    <MaterialTable
                      columns={additionalInformationColumns}
                      data={operationOptions}
                      icons={tableIcons}
                      options={{
                        filtering: false,
                        selection: true,
                        search: false,
                        toolbar: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#066791",
                          color: "#fff",
                          fontSize: "10px",
                        },
                        minBodyWidth: "500px",
                        width: "700px",
                        maxBodyHeight: "500px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  ) : (
                    <LoaderBar />
                  )}
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1em" }}>
                  <Button
                    className="btn btn-primary"
                    onClick={addAdditionalInformationToList}
                  >
                    Add To List
                  </Button>
                  <Button
                    className="btn btn-danger"
                    onClick={(e) => {
                      setAdditionalInformationDialog(false);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </MyDialog>
          </div>
        </div>
      )}
    </Fragment>
  );
}

export default CreateStyleManagement;
