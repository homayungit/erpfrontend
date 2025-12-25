import React, { useContext, useEffect, useRef, useState } from "react";
import { useHistory, useParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import { Fragment } from "react";
import AsyncSelect from "react-select/async";
import { ErrorMessage } from "@hookform/error-message";
import MaterialTable from "material-table";
import Select from "react-select";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { makeStyles, TextField } from "@material-ui/core";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import { Edit } from "@material-ui/icons";
import LoaderBar from "src/reusable/LoaderBar";
import { toast } from "react-toastify";
import Alert from "@material-ui/lab/Alert";
import MyDialog from "./MyDialog";
import { Paper } from "@material-ui/core";
import { Add as AddIcon, Delete } from "@material-ui/icons";
import { confirmAlert } from "react-confirm-alert";
import "./StyleManagementList";
import Grid from "@material-ui/core/Grid";
import ImageBaseURL from "src/axios/ImageUrl";

function EditStyleManagement() {
  const fileInputRef = useRef(null);
  const history = useHistory();
  const useStyles = makeStyles(() => ({
    paper: { minWidth: "800px" },
  }));
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  useEffect(() => {
    loadBuyerOptions();
    GetByID();
    GetDetsilsByID();
    loadPrintType();
    operationsList();
    loadPrintingTypes();
  }, [Id]);
  var initialValue = {
    id: "",
    stylename: "",
    contructualBuyerId: "",
    buyerId: "",
    buyerName: "",
    styleId: "",
    remarks: "",
  };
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
  const FlagOption = [
    { label: "Style", value: "1" },
    { label: "Article", value: "2" },
  ];
  const [selectedFlag, setSelectedFlag] = useState({ label: "", value: "" });
  const [selectedContructualBuyer, setSelectedContructualBuyer] = useState({
    label: "",
    value: "",
  });
  const [isPrintTypesOpen, setIsPrintTypesOpen] = useState(false);
  const [selectedPrintTypeRow, setSelectedPrintTypeRow] = useState();
  const [noOfPrinting, setNoOfPrinting] = useState("");
  const [placementOptions, setPlacementOptions] = useState([]);
  const [selectedPlacement, setSelectedPlacement] = useState({
    label: "",
    value: "",
  });
  const [dimentionOptions, setDimentionOptions] = useState([]);
  const [selectedDimention, setSelectedDimention] = useState({
    label: "",
    value: "",
  });
  const [printingTypeFile, setPrintingTypeFile] = useState();
  const [printTypesList, setPrintTypesList] = useState([]);
  const [allPrintTypeList, setAllPrintTypeList] = useState([]);

  const loadPrintingTypes = async () => {
    await instance.post(`stylemanagement/get_printing_Types`).then((res) => {
      var data = JSON.parse(res.data.res)?.[0];
      if (data) {
        setPlacementOptions(data.PlacementList);
        setDimentionOptions(data.DimensionList);
      }
    });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const GetDetsilsByID = async () => {
    await instance
      .post(
        `stylemanagement/get_styleDetails_byStyleid/${encodeURIComponent(Id)}`
      )
      .then((res) => {
        var val = JSON.parse(res.data.res);
        if (val) {
          setDataGrid(val);
          // setAllPrintTypeList(
          //   val?.flatMap((val) =>
          //     val.additionalinformation?.flatMap((val1) =>
          //       val1?.printingTypes.map((val2) => ({
          //         ...val2,
          //       }))
          //     )
          //   )
          // );
        }
      });
  };
  const GetByID = async () => {
    var id = Id;
    const result = await instance.post(
      `StyleItem/GetByID/${encodeURIComponent(id)}`
    );
    setmasterId(id);
    var data = JSON.parse(result.data.res);
    if (data[0].styleorarticleflag == 1) {
      setSelectedFlag({ label: "Style", value: "1" });
    } else {
      setSelectedFlag({ label: "Article", value: "2" });
    }
    seteditdata(data[0]);
    var buyer_id = data[0].buyerid;
    var buyer_name = data[0].buyername;
    setsizegroupGrid(data[0].sizegrouplist);
    setSelectedBuyer({ value: buyer_id, label: buyer_name });
    setSelectedContructualBuyer({
      value: data[0].contructualBuyerId,
      label: data[0].contructualbuyername,
    });
    loadBrand(buyer_id);
    setSelectedBrand({ value: data[0].BrandId, label: data[0].BrandName });
    setSelectedYear({ value: data[0].YearId, label: data[0].Year });
    setSelectedSeason({ value: data[0].SeasonId, label: data[0].SeasonName });
  };

  const loadBrand = (BuyerId) => {
    return instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(BuyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadSeason = (year) => {
    instance
      .post(`Common/Get_Season_By_Year/${encodeURIComponent(year)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const [editdata, seteditdata] = useState(initialValue);
  const [rowEditdata, setRowEditdata] = useState(0);
  const [masterId, setmasterId] = useState(0);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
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
  const [factoryForcastSmv, setFactoryForcastSmv] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [printTypeOption, setPrintTypeOption] = useState([]);

  const [itemArray, setitemArray] = useState([
    { id: "", ratio: "", smv: "", remarks: "" },
  ]);

  const [sizegroupGrid, setsizegroupGrid] = useState([]);
  const [itemname, setitemname] = useState();
  const [printTypeName, setprintTypeName] = useState();
  const [buttonText, setButtonText] = useState("Save");
  const [modalSizeShow, setModalSizeShow] = useState(false);
  const [sizegroupID, setsizegroupID] = useState();
  const [sizeGrid, setsizeGrid] = useState([]);
  const [operationGrid, setOperationGrid] = useState([]);
  const [operationArray, setOperationArray] = useState(null);
  const [updatedtableid, setupdatedtableid] = useState();
  const [sizedata, setsizedata] = useState([]);
  const [tableIdSelect, settableIdSelect] = useState();
  const [updatedSize, setupdatedSize] = useState([]);
  const [updateSizeGroupList, setUpdateSizeGroupList] = useState();
  const [itemsEditMode, setitemsEditMode] = useState([]);
  const [operationList, setoperationList] = useState([]);

  const [updatedPrinttableid, setupdatedPrinttableid] = useState();

  const [operationListPrint, setoperationListPrint] = useState([]);
  const [detailShow, setdetailShow] = useState(true);
  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [sizeGroupSaveBtn, setSizeGroupSaveBtn] = useState(false);
  const [isSelectSizeGroup, setisSelectSizeGroup] = useState(true);
  const [dataGrid, setDataGrid] = useState([]);
  const [isShowSizeGroup, setIsShowSizeGroup] = useState(false);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogEditOpen, setIsDialogEditOpen] = useState(false);
  const [isDialogEditOpenPrint, setIsDialogEditOpenPrint] = useState(false);
  const [additionalInformationDialog, setAdditionalInformationDialog] =
    useState(false);

  const [iserrorPrint, setIserrorPrint] = useState(false);
  const [errorMessagesPrint, setErrorMessagesPrint] = useState([]);

  const handleRowUpdate = (newData, oldData, resolve) => {
    let errorList = [];

    if (newData.PartName === "") {
      errorList.push("Please Enter Part name");
    }
    if (newData.printtype === "") {
      errorList.push("Please Enter Print Type");
    }
    if (newData.PrintName === "") {
      errorList.push("Please Enter Print Name");
    }
    if (newData.tablesmv === "") {
      errorList.push("Please Enter SMV");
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
    } else {
      setErrorMessagesPrint(errorList);
      setIserrorPrint(true);
      resolve();
    }
  };
  //
  const handleRowAdd = (newData, resolve) => {
    let errorList = [];
    if (newData.PartName === "") {
      errorList.push("Please Enter Part name");
    }
    if (newData.printtype === "") {
      errorList.push("Please Enter Print Type");
    }
    if (newData.tablesmv === "") {
      errorList.push("Please Enter SMV");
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
      let dataToAdd = [...operationListPrint];
      dataToAdd.push(newData);
      setoperationListPrint(dataToAdd);
      console.clear();
      resolve();
      setErrorMessagesPrint([]);
      setIserrorPrint(false);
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
  const editStyleDetails = (row) => {
    setRowEditdata(row.id);
    loadGmtTypeSubOptions(row.gmttypeid);
    console.log(row);
    setSelectedItem({
      label: row.styletype,
      value: row.styletypeid,
    });
    setSelectedGmtType({
      label: row.gmttype,
      value: row.gmttypeid,
    });
    setSelectedGmtSubType({
      label: row.gmtsubtype,
      value: row.gmtsubtypeid,
    });
    setFactoryForcastSmv(row.factoryforcastsmv);
    setRemarks(row.remarks);
    operationOptions.forEach((e) => {
      const objIndex = row.additionalinformation.findIndex(
        (obj) => obj.additionalinfoid == e.operationid
      );

      if (objIndex < 0) {
        e.tableData.checked = false;
      } else {
        e.tableData.checked = true;
        e.comments = row.additionalinformation[objIndex].remarks;
        e.id = row.additionalinformation[objIndex].id;
      }
    });
    setAllPrintTypeList(
      row.additionalinformation?.flatMap((val1) =>
        val1?.printingTypes.map((val2) => ({
          ...val2,
        }))
      )
    );
  };

  const deleteStyleDetails = (deletedData, resolve, status) => {
    var userid = globalValue.userid;
    var adloginid = globalValue.adloginid;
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
                  .post(
                    `stylemanagement/delete_styleDetails_by_id/${encodeURIComponent(
                      deletedData.id
                    )}/${encodeURIComponent(userid)}/${encodeURIComponent(
                      adloginid
                    )}`
                  )
                  .then((res) => {
                    const dataDelete = [...dataGrid];
                    const index = deletedData.tableData.id;
                    dataDelete.splice(index, 1);
                    setDataGrid([...dataDelete]);
                  })
                  .catch((error) => console.log(error))
                  .finally(toast.success("Successfully Deleted"));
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

  const addAdditionalInformationToList = (newData, resolve) => {
    var selectedAdditionalInformation = [];
    var unSelectedAdditionalInformation = [];
    var tableRowData2 = {};

    if (
      selectedItem.value &&
      selectedGmtType.value &&
      selectedGmtSubType.value &&
      factoryForcastSmv
    ) {
      const objIndex = dataGrid.findIndex((el) => el.id == rowEditdata);
      if (objIndex < 0) {
        const found = dataGrid.findIndex(
          (el) =>
            el.styletypeid == selectedItem.value &&
            el.gmttypeid == selectedGmtType.value &&
            el.gmtsubtypeid == selectedGmtSubType.value
        );

        if (found < 0) {
          tableRowData2.id = 0;
          tableRowData2.styletype = selectedItem.label;
          tableRowData2.styletypeid = selectedItem.value;
          tableRowData2.gmttype = selectedGmtType.label;
          tableRowData2.gmttypeid = selectedGmtType.value;
          tableRowData2.gmtsubtype = selectedGmtSubType.label;
          tableRowData2.gmtsubtypeid = selectedGmtSubType.value;
          tableRowData2.factoryforcastsmv = factoryForcastSmv;
          tableRowData2.remarks = remarks;

          operationOptions.forEach((e) => {
            if (e.tableData.checked == true) {
              selectedAdditionalInformation.push({
                id: 0,
                additionalname: e.additionalname,
                additionalinfoid: e.operationid,
                remarks: e.comments,
                active: 1,
                printingTypes: allPrintTypeList.filter(
                  (val) => val.operationid === e.operationid
                ),
              });
            }
          });

          tableRowData2.additionalinformation = selectedAdditionalInformation;
          tableRowData2.additionalinformationToSubmit =
            selectedAdditionalInformation;
          setDataGrid([...dataGrid, tableRowData2]);
          setAdditionalInformationDialog(false);
          setSelectedItem({ label: "", value: 0 });
          setSelectedGmtType({ label: "", value: 0 });
          setSelectedGmtSubType({ label: "", value: 0 });
          setGmtSubTypeOptions([]);
          setFactoryForcastSmv(null);
          setFactoryForcastSmv("");
          setRemarks("");
          setRowEditdata(0);
          setAllPrintTypeList([]);
          setPrintTypesList([]);
        } else {
          toast.error("This Style Type alredy added");
        }
      } else {
        const found2 = dataGrid.findIndex(
          (el) =>
            el.styletypeid == selectedItem.value &&
            el.gmttypeid == selectedGmtType.value &&
            el.gmtsubtypeid == selectedGmtSubType.value &&
            el.id != rowEditdata
        );

        if (found2 < 0) {
          dataGrid[objIndex].styletype = selectedItem.label;
          dataGrid[objIndex].styletypeid = selectedItem.value;
          dataGrid[objIndex].gmttype = selectedGmtType.label;
          dataGrid[objIndex].gmttypeid = selectedGmtType.value;
          dataGrid[objIndex].gmtsubtype = selectedGmtSubType.label;
          dataGrid[objIndex].gmtsubtypeid = selectedGmtSubType.value;
          dataGrid[objIndex].factoryforcastsmv = factoryForcastSmv;
          dataGrid[objIndex].remarks = remarks;

          operationOptions.forEach((e) => {
            if (e.tableData.checked == true || e.id > 0) {
              if (e.tableData.checked == true) {
                selectedAdditionalInformation.push({
                  id: e.id ? e.id : 0,
                  additionalname: e.additionalname,
                  additionalinfoid: e.operationid,
                  remarks: e.comments,
                  active: 1,
                  printingTypes: allPrintTypeList.filter(
                    (val) => val.operationid === e.operationid
                  ),
                });
              } else {
                unSelectedAdditionalInformation.push({
                  id: e.id,
                  additionalname: e.additionalname,
                  additionalinfoid: e.operationid,
                  remarks: e.comments,
                  active: 2,
                });
              }
            }
          });

          dataGrid[objIndex].additionalinformation =
            selectedAdditionalInformation;
          dataGrid[objIndex].additionalinformationToSubmit = [
            ...selectedAdditionalInformation,
            ...unSelectedAdditionalInformation,
          ];
          setDataGrid([...dataGrid]);
          setAdditionalInformationDialog(false);
          setSelectedItem({ label: "", value: 0 });
          setSelectedGmtType({ label: "", value: 0 });
          setSelectedGmtSubType({ label: "", value: 0 });
          setGmtSubTypeOptions([]);
          setFactoryForcastSmv(null);
          setFactoryForcastSmv("");
          setRemarks("");
          setRowEditdata(0);
          setAllPrintTypeList([]);
          setPrintTypesList([]);
        } else {
          toast.error("Style Type Already Added");
        }
      }

      operationsList();
    } else {
      toast.error(`Please select all the required fields`);
    }
  };

  const postSaveFn = async () => {
    if (dataGrid.length > 0) {
      var masterData = {};
      dataGrid?.forEach((element) => {
        const formData = new FormData();
        element?.additionalinformationToSubmit?.map((val1) =>
          val1?.printingTypes?.map((val2) =>
            formData.append(val2.fileName, val2?.fileData)
          )
        );
        masterData.id = element.id;
        masterData.styleid = Id;
        masterData.styletypeid = parseInt(element.styletypeid);
        masterData.gmttypeid = parseInt(element.gmttypeid);
        masterData.gmtsubtypeid = parseInt(element.gmtsubtypeid);
        masterData.factoryforecastsmv = parseFloat(element.factoryforcastsmv);
        masterData.remarks = element.remarks;
        masterData.active = 1;
        masterData.printingTypes =
          element?.additionalinformationToSubmit
            ?.filter((val1) => val1?.printingTypes?.length > 0)
            .flatMap((val1) =>
              val1?.printingTypes?.map((val2) => ({
                ...val2,
                placement: encodeURIComponent(val2.placement),
                dimension: encodeURIComponent(val2.dimension),
                fileData: "",
              }))
            ) || [];
        masterData.detailsData =
          element?.additionalinformationToSubmit?.map((val1) => ({
            ...val1,
            printingTypes: "",
          })) || [];
        const master = { ...masterData, ...globalValue };
        formData.append("metadata", JSON.stringify(master));
        instance.post("stylemanagement/COM_Style_Details_Insert", formData);
      });
      toast.success("Successfully Saved");
      setTimeout(function () {
        ResetSelection();
        setIsSubmitDisabled(false);
        backToList();
      }, 500);
    } else {
      toast.error("Data not Found");
    }
  };

  const operationsList = () => {
    return instance.post("Common/get_allOperation").then((res) => {
      var result = JSON.parse(res.data.res);

      setOperationOptions([]);

      setOperationOptions(result);
    });
  };

  const SubmitPrintInfo = () => {
    if (updatedtableid || updatedtableid === 0) {
      dataGrid[updatedtableid].operationlist[updatedPrinttableid].PrintSummary =
        operationListPrint;
      console.log(dataGrid);
      setIsDialogEditOpenPrint(false);
    } else {
      operationArray[updatedPrinttableid].PrintSummary = operationListPrint;
      setIsDialogEditOpenPrint(false);
    }
  };

  var additionalInformationColumns = [
    {
      title: "Action",
      width: "80px",
      render: (row) => {
        return (
          <div className="row form-group">
            {["Printing", "Embroidery", "Heat Seal"].includes(
              row.additionalname
            ) && (
              <button
                className="btn btn-success btn-sm rounded"
                onClick={() => {
                  if (
                    !(
                      selectedItem.value &&
                      selectedGmtType.value &&
                      selectedGmtSubType.value &&
                      factoryForcastSmv
                    )
                  ) {
                    toast.error("Select Required Fields First");
                    return;
                  }
                  var v = allPrintTypeList?.filter(
                    (val) =>
                      parseInt(val.styleid) === parseInt(Id) &&
                      parseInt(val.styletypeid) ===
                        parseInt(selectedItem.value) &&
                      parseInt(val.gmttypeid) ===
                        parseInt(selectedGmtType.value) &&
                      parseInt(val.gmtsubtypeid) ===
                        parseInt(selectedGmtSubType.value) &&
                      parseInt(val.operationid) === parseInt(row.operationid)
                  );
                  setPrintTypesList(v);
                  setNoOfPrinting(v[0]?.noOfPrinting);
                  setIsPrintTypesOpen(true);
                  setSelectedPrintTypeRow(row);
                }}
                type="button"
              >
                <i className="fa fa-edit"></i>
              </button>
            )}
          </div>
        );
      },
    },
    {
      title: "Additional Information",
      field: "additionalname",
      width: "280px",
    },
    {
      title: "Remarks",
      field: "comments",
      width: "350px",
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.comments}
            onChange={(e) => {
              setOperationOptions(
                operationOptions.map((val) =>
                  val.operationid == props.operationid
                    ? { ...val, comments: e.target.value }
                    : val
                )
              );
            }}
          />
        );
      },
    },
  ];

  var printingTypeColumns = [
    {
      title: "SL",
      field: "sl",
      width: "60px",
      render: (rowData) => rowData.tableData.id + 1 || 1,
    },
    {
      title: "Placement",
      field: "placement",
    },
    {
      title: "Dimension",
      field: "dimension",
    },
    {
      title: "File",
      field: "file",
      render: (row) => {
        return (
          (row?.fileName || row?.fileData?.name) && (
            <a
              href={ImageBaseURL + "SampleImages/" + row.fileName}
              download={row.fileName}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={ImageBaseURL + "SampleImages/" + row.fileName}
                alt={row?.fileName || row?.fileData?.name || "preview"}
                width="50"
                height="25"
                style={{ border: "2px solid black" }}
              />
            </a>
          )
        );
      },
    },
  ];

  var additionalInfoColumn = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Addi. Info.",
      field: "additionalname",
      width: "200px",
    },
    {
      title: "Remarks",
      field: "remarks",
      width: "250px",
    },
    {
      title: "Types",
      render: (row) => {
        return (
          <div className="row form-group">
            {["Printing", "Embroidery", "Heat Seal"].includes(
              row.additionalname
            ) && (
              <MaterialTable
                columns={printingTypeColumns}
                data={row.printingTypes}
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
                    fontSize: "12px",
                    textAlign: "center",
                    padding: "0px",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                  },
                  cellStyle: { padding: "0px", textAlign: "center" },
                  maxBodyHeight: "150px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            )}
          </div>
        );
      },
    },
  ];

  var columns = [
    { title: "id", field: "id", hidden: true },
    { title: "styleid", field: "styleid", hidden: true },
    { title: "Style Type", field: "styletype" },
    { title: "GMT.Type", field: "gmttype" },
    { title: "GMT. Sub Type", field: "gmtsubtype" },
    {
      title: "Factory Forecast SMV",
      field: "factoryforcastsmv",
      width: "150px",
    },
    { title: "Remarks", field: "remarks", width: "250px" },
    {
      title: "Additional Information",
      field: "operationlist",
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
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "12px",
                    textAlign: "center",
                    padding: "0px",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                  },
                  cellStyle: { padding: "0px", textAlign: "center" },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                    textAlign: "center",
                  },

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

    {
      title: "Action",
      width: "100px",
      centre: true,
      render: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm rounded-0"
                onClick={() => editStyleDetails(row)}
                type="button"
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
            <li className="list-inline-item">
              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => deleteStyleDetails(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const loadItemOptions = () => {
    return instance.post("Common/get_styleType").then((res) => res.data.res);
  };

  const loadGmtTypeOptions = () => {
    return instance.post("Common/get_gmtType").then((res) => res.data.res);
  };

  const loadGmtTypeSubOptions = (gmttypeid) => {
    return instance
      .post(`Common/get_gmtSubType/${encodeURIComponent(gmttypeid)}`)
      .then((res) => {
        setGmtSubTypeOptions(res.data.res);
      });
  };

  const loadPrintType = () => {
    return instance.post("Common/GetDropDownPrintType").then((res) => {
      setPrintTypeOption(res.data.res);
    });
  };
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

  const handleInputChange = (e) => {
    setitemArray({ ...itemArray, [e.target.name]: e.target.value });
  };
  const handleUpdateInputChange = (e) => {
    setitemsEditMode({ ...itemsEditMode, [e.target.name]: e.target.value });
  };

  const GetUpdatedSizeGroupByID = (id) => {
    instance
      .post(`StyleItem/GetUpdatedSizeGroupByID/${encodeURIComponent(id)}`)
      .then((res) => setUpdateSizeGroupList(JSON.parse(res.data.res)))
      .catch((error) => console.log(error));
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
        } else {
          element.tableData = { checked: false };
        }
      });
      setOperationArray(operation);
    }
  };

  const GetSizeGroupByID = async () => {
    var styleid = editdata.id;
    const result = await instance.post(
      `StyleItem/GetSizeGroupByID/${encodeURIComponent(styleid)}`
    );

    await GetSizeByID(editdata);
    setModalSizeShow(true);
  };

  const GetSizeByID = async (rowData) => {
    settableIdSelect(1);
    if (sizeGrid.length == 0) {
      setsizeGrid(null);
      var id = rowData.id;
      var sizegroupid = 1;
      const result = await instance.post(
        `StyleItem/GetSizeIDByBuyer/${encodeURIComponent(
          id
        )}/${encodeURIComponent(sizegroupid)}/${encodeURIComponent(
          rowData.buyerid
        )}`
      );
      setsizeGrid(result.data.res);
    } else if (sizeGrid.length > 0 && parseInt(id) > 0) {
      setsizeGrid(null);
      var id = rowData.id;
      var sizegroupid = 1;
      const result = await instance.post(
        `StyleItem/GetSizeIDByBuyer/${encodeURIComponent(
          id
        )}/${encodeURIComponent(sizegroupid)}/${encodeURIComponent(
          rowData.buyerid
        )}`
      );
      setsizeGrid(result.data.res);
    } else {
      setsizeGrid(sizeGrid);
    }
  };

  function Size(props) {
    const columnsize = [
      { title: "Id", field: "id", hidden: true },
      { title: "sizeid", field: "sizeid", hidden: true },
      {
        title: "Select",
        field: "iscommon",
        hidden: true,
      },
      {
        title: "Select",
        field: "active",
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
              }}
            />
          );
        },
      },
    ];

    const submit = () => {
      var isSizeList = false;
      sizeGrid.forEach((element) => {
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
          element.slno = 0;
        } else {
          element.iscommon = 0;
          element.active = 0;
          element.tableData.checked = false;
          element.slno = 0;
        }
      });
      setsizegroupID(1);
      sizegroupGrid[0].sizelist = sizeGrid
        .filter((s) => [1, 2].includes(s.active))
        .sort((a, b) => a.slno - b.slno);

      sizegroupGrid.forEach((element) => {
        if (element.sizelist != null) {
          isSizeList = true;
        }
      });
      setupdatedSize(sizeGrid.filter((s) => [1, 2].includes(s.active)));

      setsizegroupGrid(sizegroupGrid);

      if (isSizeList === true) {
        setSizeGroupSaveBtn(false);
      } else {
        setSizeGroupSaveBtn(true);
      }

      setsizeGrid(sizeGrid);
      var sizegrouplist = sizegroupGrid;
      setUpdateSizeGroupList(sizegrouplist);
      setIsShowSizeGroup(false);
      setisSelectSizeGroup(false);

      props.onHide();
    };

    var arraysize = [];
    if (sizeGrid) {
      sizeGrid.forEach((element) => {
        if (element.iscommon == 1) {
          element.tableData = { checked: true };
        }
      });
      arraysize = sizeGrid;
    } else {
      sizegroupGrid.forEach((element) => {
        if (element.sizelist != null && element.tableData.id == 1) {
          arraysize = element.sizelist;
        }
      });
    }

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
                {sizeGrid ? (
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
                        //fontSize: "10px", shahir
                        fontSize: "12px",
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

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const backToList = () => {
    history.goBack();
    reset();
  };

  const onSubmit = async (data) => {
    if (sizegroupGrid == null) {
      toast.error("Select Size First");
      return;
    } else {
      data.id = masterId;
      data.buyerId = selectedBuyer.value;
      data.contructualBuyerId = selectedContructualBuyer.value;
      data.styleorarticleflag = selectedFlag.value ? selectedFlag.value : 0;
      data.brandid = selectedBrand.value ? selectedBrand.value : 0;
      data.year = selectedYear.label ? selectedYear.label : "";
      data.seasonid = selectedSeason.value ? selectedSeason.value : 0;
      data.stylename =
        data.stylename == undefined || data.stylename == ""
          ? editdata.stylename
          : data.stylename;
      data.styledescription =
        data.styledescription == undefined || data.styledescription == ""
          ? editdata.styledescription
          : data.styledescription;
      data.articlename =
        data.articlename == undefined || data.articlename == ""
          ? editdata.articlename
          : data.articlename;
      data.articledescription =
        data.articledescription == undefined || data.articledescription == ""
          ? editdata.articledescription
          : data.articledescription;
      var arr = [];
      sizegroupGrid[0].sizelist.forEach((element) => {
        if (element.active === 1 && element.iscommon === 1) {
          arr.push(element);
        }
      });
      sizegroupGrid[0].sizelist = arr;
      var fdata = {
        ...data,
        sizegrouplist: sizegroupGrid,
        ...globalValue,
      };
      await instance
        .post("StyleItem/CreateUpdateMaster", JSON.stringify(fdata))
        .then((res) => {
          setmasterId(res.data.res);
          GetUpdatedSizeGroupByID(res.data.res);
          setButtonText("Update");
          setdetailShow(true);
          toast.success("Saved");
        })
        .catch((error) => toast.error(error));
    }
  };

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
        if (props.operationName === "Printing") {
          return (
            <Button
              variant="primary"
              disabled={props.tableData.checked === false}
              onClick={(e) => {
                setIsDialogEditOpenPrint(true);
                setupdatedPrinttableid(props.tableData.id);
              }}
            >
              <i className="fa fa-paint-brush" aria-hidden="true">
                {" "}
              </i>
            </Button>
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
        if (props.operationName === "Printing") {
          return (
            <Button
              variant="primary"
              disabled={props.tableData.checked === false}
              onClick={(e) => {
                setIsDialogEditOpenPrint(true);
                setupdatedPrinttableid(props.tableData.id);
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
              }}
            >
              <i className="fa fa-paint-brush" aria-hidden="true">
                {" "}
              </i>
            </Button>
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
      title: "Print Type",
      field: "PrintName",
      editComponent: (props, olddata) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            defaultValue={{
              value: props.rowData.printtype ? props.rowData.printtype : 0,
              label: props.rowData.PrintName ? props.rowData.PrintName : "",
            }}
            value={{
              value: props.rowData.printtype ? props.rowData.printtype : 0,
              label: props.rowData.PrintName ? props.rowData.PrintName : "",
            }}
            options={printTypeOption ? printTypeOption : null}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();
                props.onChange(
                  e.target.value === 0 ? e.target.innerText : e.target.value
                );
                var Sdata = { ...props.rowData };
                var printtype = value !== null ? value.value : 0;
                var PrintName =
                  e.target.value === 0 ? e.target.innerText : e.target.value;
                Sdata.PrintName = PrintName === undefined ? null : PrintName;
                Sdata.printtype = printtype === undefined ? null : printtype;
                props.onRowDataChange(Sdata);
              }
              console.clear();
            }}
            onInputChange={(e, value) => {
              var Sdata = { ...props.rowData };
              var PrintName = value;
              props.rowData.PrintName = PrintName;
            }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },

    {
      title: "SMV",
      field: "tablesmv",
      editComponent: (props) => {
        return (
          <input
            min="0"
            step="any"
            style={inputStyle}
            defaultValue={
              props.rowData.tablesmv ? props.rowData.tablesmv : props.tablesmv
            }
            onChange={(e) =>
              props.onChange(parseFloat(e.target.value).toFixed(2))
            }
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
            onChange={(e) => props.onChange(parseInt(e.target.value))}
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

  const SubmitItem = async () => {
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
      console.log(data);
      await instance
        .post("StyleItem/CreateUpdateDetails", JSON.stringify(data))
        .then((res) => {
          let dataToAdd = [...dataGrid];
          data.id = res.data.res;
          data.itemname = itemname;
          dataToAdd.push(data);
          setDataGrid(dataToAdd);
          setIserror(false);
          setErrorMessages([]);
          setitemArray(null);
          setOperationGrid(null);
          setSelectedItem({ label: "", value: "" });
          GetOperationByID();
          setIsDialogOpen(false);
          toast.success("Items Saved Successfully");
          GetDetsilsByID();
        })
        .catch((error) => toast.error(error));
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      return;
    }
  };
  const SubmitItemUpdate = async () => {
    var isSelect = false;
    operationList.forEach((element) => {
      if (element.tableData.checked == true) {
        element.active = 1;
        isSelect = true;
      } else {
        element.active = 0;
      }
      if (element.operationName === "Printing") {
        if (element.PrintSummary === "[]") {
          element.PrintSummary = [];
        }
      }
    });
    let errorList = [];
    itemsEditMode.itemid = selectedItem.value
      ? selectedItem.value
      : itemsEditMode.itemid;
    itemsEditMode.itemname = selectedItem.label
      ? selectedItem.label
      : itemsEditMode.itemname;
    if (itemsEditMode != null) {
      if (
        itemsEditMode.itemid === "" ||
        itemsEditMode.itemid === "undefined" ||
        itemsEditMode.itemid === undefined
      ) {
        errorList.push("Please Select GMT.Type");
      }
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
      errorList.push("Please Enter Ratio");
      errorList.push("Please enter Factory Forecast SMV");
      errorList.push("Please Select Operation");
      setErrorMessages(errorList);
      setIserror(true);
      return;
    }
    if (errorList.length < 1 && isSelect == true && itemsEditMode != null) {
      var data = [];
      data = { ...itemsEditMode, ...globalValue };
      await instance
        .post("StyleItem/CreateUpdateDetails", data)
        .then((res) => {
          let dataToAdd = [...dataGrid];
          var newData = [];
          newData.id = data.id;
          newData.itemname = data.itemname;
          newData.smv = data.smv;
          newData.itemid = data.itemid;
          newData.styleid = data.styleid;
          newData.remarks = data.remarks;
          newData.operationlist = data.operationlist;
          dataToAdd[updatedtableid] = newData;
          setDataGrid([...dataToAdd]);
          setIsDialogEditOpen(false);
          toast.success("Items Update Successfully");
          GetDetsilsByID();
        })
        .catch((error) => toast.error(error));
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      return;
    }
  };
  var columnupdatedsizegroup = [
    {
      title: "Selected Size",
      field: "sizelist",
      render: (props) => {
        if (props.sizelist) {
          return props.sizelist
            .filter((c) => c.active === 1)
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
            });
        }
      },
    },
  ];

  const handleTypeDelete = (deletedRow, resolve) => {
    setAllPrintTypeList(
      allPrintTypeList.filter(
        (val) =>
          !(
            val.operationid == deletedRow.operationid && val.sl == deletedRow.sl
          )
      )
    );
    setPrintTypesList(
      printTypesList.filter(
        (val) =>
          !(
            val.operationid == deletedRow.operationid && val.sl == deletedRow.sl
          )
      )
    );
    if (deletedRow.id > 0) {
      instance
        .post(
          `stylemanagement/delete_printing_type/${encodeURIComponent(
            deletedRow.id
          )}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(
            globalValue.adloginid
          )}`
        )
        .then((res) => {
          GetDetsilsByID();
        });
    }
    resolve();
  };

  const ResetSelection = () => {
    setSelectedItem({ label: "", value: "" });
    setSelectedGmtType({ label: "", value: "" });
    setSelectedGmtSubType({ label: "", value: "" });
    setGmtSubTypeOptions([]);
    setitemArray(null);
    setAllPrintTypeList([]);
    setPrintTypesList([]);
    loadBuyerOptions();
    setDataGrid([]);
    GetByID();
    GetDetsilsByID();
    loadPrintType();
    operationsList();
    loadPrintingTypes();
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
                      isDisabled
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
                      defaultValue={{
                        label: selectedContructualBuyer.label,
                        value: selectedContructualBuyer.value,
                      }}
                      value={{
                        label: selectedContructualBuyer.label,
                        value: selectedContructualBuyer.value,
                      }}
                    />
                  )}
                  name="contructualBuyerId"
                  control={control}
                  // rules={{ required: "Please Select" }}
                />

                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="contructualBuyerId" />
                </span>
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-5  control-label">Buyer :</label>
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
                          })
                        )
                      }
                      defaultValue={{
                        label: selectedBuyer.label,
                        value: selectedBuyer.value,
                      }}
                      value={{
                        label: selectedBuyer.label,
                        value: selectedBuyer.value,
                      }}
                      isDisabled
                    />
                  )}
                  name="buyerId"
                  control={control}
                  // rules={{ required: "Please Select" }}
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
                      isDisabled
                    />
                  )}
                  name="brandCode"
                  control={control}
                  // rules={{ required: "Please Select" }}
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
                          loadSeason(val.label)
                        )
                      }
                      value={{
                        label: selectedYear.label,
                        value: selectedYear.value,
                      }}
                      isDisabled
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
                      isDisabled
                    />
                  )}
                  name="seasonCode"
                  control={control}
                  // rules={{ required: "Please Select" }}
                />
                <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="seasonCode" />
                </span>
              </div>
            </div>

            <div className="row form-group">
              <label className="col-md-5  control-label">Style No</label>
              <div className="col-md-7 ">
                <input
                  disabled={editdata.stylename ? true : false}
                  type="text"
                  style={inputStyle}
                  name="stylename"
                  placeholder="Enter Style No"
                  defaultValue={editdata.stylename}
                  // onBlur={handleStyleChange}
                  ref={register({ required: false })}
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

            <div className="row form-group">
              <label className="col-md-5  control-label">
                Style Description
              </label>
              <div className="col-md-7 ">
                <input
                  disabled={editdata.styledescription ? true : false}
                  type="text"
                  style={inputStyle}
                  name="styledescription"
                  placeholder="Enter Style Description"
                  defaultValue={editdata.styledescription}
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
              hidden={selectedFlag.value == 1 ? true : false}
            >
              <label className="col-md-5  control-label">Article No</label>
              <div className="col-md-7 ">
                <input
                  disabled={editdata.articlename ? true : false}
                  type="text"
                  style={inputStyle}
                  name="articlename"
                  placeholder="Enter Article No"
                  defaultValue={editdata.articlename}
                  ref={register({ required: false })}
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
              hidden={selectedFlag.value == 1 ? true : false}
            >
              <label className="col-md-5  control-label">
                Article Description
              </label>
              <div className="col-md-7 ">
                <input
                  disabled={editdata.articledescription ? true : false}
                  type="text"
                  style={inputStyle}
                  name="articledescription"
                  placeholder="Enter Artical Name"
                  defaultValue={editdata.articledescription}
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
                  readOnly
                  type="text"
                  style={inputStyle}
                  name="remarks"
                  defaultValue={editdata.remarks ? editdata.remarks : ""}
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
            {sizegroupGrid && (
              <MaterialTable
                columns={columnupdatedsizegroup}
                data={sizegroupGrid.filter((c) => c.active == 1)}
                icons={tableIcons}
                title="Size List"
                options={{
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    // fontSize: "10px",
                    fontSize: "12px",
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
          <div className="col-md-4"></div>
          <div className="col-md-5">
            <div className="row form-group">
              <ul className="list-inline m-3 pull-right">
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
          <div className="col-md-3"></div>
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
            sizegroupid={tableIdSelect}
          />
        </MyDialog>
      </form>
      <hr />

      {detailShow == true && (
        <div className="row form-group">
          <div className="col-lg-12 ">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
            >
              <div className="row pt-1">
                <div className="col-md-6">
                  <div className="row">
                    <div className="form-group col-md-6">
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
                                    setSelectedGmtSubType({
                                      label: "",
                                      value: 0,
                                    }),
                                    setGmtSubTypeOptions([]),
                                    setSelectedGmtType({ label: "", value: 0 }),
                                    setSelectedItem({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setitemArray({ itemid: val.value }),
                                    setitemname(val.label),
                                    setAllPrintTypeList([]),
                                    setPrintTypesList([])
                                  )
                                }
                                value={{
                                  label: selectedItem.label,
                                  value: selectedItem.value,
                                }}
                                isDisabled={rowEditdata == 0 ? false : true}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label required">
                            GMT. Type:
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
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                getOptionLabel={(e) => e.label}
                                getOptionValue={(e) => e.value}
                                loadOptions={loadGmtTypeOptions}
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    loadGmtTypeSubOptions(val.value),
                                    setSelectedGmtSubType({
                                      label: "",
                                      value: 0,
                                    }),
                                    setSelectedGmtType({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setAllPrintTypeList([]),
                                    setPrintTypesList([])
                                  )
                                }
                                value={{
                                  label: selectedGmtType.label,
                                  value: selectedGmtType.value,
                                }}
                                // isDisabled={rowEditdata==0?false:true}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="form-group col-md-6">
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
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={gmtSubtypeOptions}
                                onChange={(e) => {
                                  setSelectedGmtSubType({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setAllPrintTypeList([]);
                                  setPrintTypesList([]);
                                }}
                                value={{
                                  value: selectedGmtSubType.value,
                                  label: selectedGmtSubType.label,
                                }}
                                // isDisabled={rowEditdata==0?false:true}
                              />
                            )}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label required">
                            Factory Forecast SMV:
                          </label>
                        </div>
                        <div className="col-md-8">
                          <input
                            type="number"
                            defaultValue={
                              factoryForcastSmv ? factoryForcastSmv : ""
                            }
                            value={factoryForcastSmv ? factoryForcastSmv : ""}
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
                  </div>
                  <div className="row">
                    <div className="form-group col-md-6">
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
                    <div className="form-group col-md-6">
                      {/* <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          setAdditionalInformationDialog(true);
                        }}
                        style={{ borderRadius: "4px" }}
                      >
                        {" "}
                        <i className="fa fa-plus-circle"></i> Additional
                        Information
                      </button> */}
                      <Button
                        className="btn btn-primary rounded"
                        onClick={() => {
                          addAdditionalInformationToList();
                        }}
                      >
                        <i className="fa fa-plus-circle"></i>
                        Add To List
                      </Button>
                      <button
                        className="btn btn-danger rounded"
                        onClick={() => ResetSelection()}
                      >
                        <i className="fa fa-repeat"></i> Reset
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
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
                        fontSize: "12px",
                        textAlign: "center",
                        padding: "0px",
                      },
                      cellStyle: { padding: "0px", textAlign: "center" },
                      minBodyWidth: "300px",
                      width: "500px",
                      maxBodyHeight: "250px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </div>
              </div>
            </div>

            <MaterialTable
              data={dataGrid}
              columns={columns}
              title="Style Details"
              icons={tableIcons}
              options={{
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#066791",
                  color: "#fff",
                  fontSize: "12px",
                  textAlign: "center",
                  paddingLeft: "0px",
                  paddingRight: "0px",
                  paddingTop: "5px",
                  paddingBottom: "5px",
                },
                cellStyle: { padding: "0px", textAlign: "center" },
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
            <div className="row">
              <div className="form-group col-md-12 text-right">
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
                  <i className="fa fa-floppy-o "></i> Submit
                </button>
              </div>
            </div>

            <MyDialog
              title="Add GMT.Type"
              isOpen={isDialogOpen}
              onClose={handleDialogClose}
            >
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
                  {/* <div className="col-md-4">Item:</div> */}
                  <div className="col-md-4">
                    GMT.Type:
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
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
                  <div className="col-md-4">
                    Factory Forecast SMV:
                    <br />
                    <TextField
                      type="number"
                      name="smv"
                      id="smv"
                      onInput={handleInputChange}
                    />
                  </div>
                  <div className="col-md-4">
                    Remarks:
                    <TextField
                      type="text"
                      name="remarks"
                      id="remarks"
                      onInput={handleInputChange}
                    />
                  </div>
                </div>

                <hr />
                <div className="row">
                  <div className="col-md-12">
                    {operationArray != null ? (
                      <MaterialTable
                        title="1Garments Including with Following Operations"
                        columns={columnoperation}
                        data={operationArray}
                        icons={tableIcons}
                        options={{
                          paging: false,
                          headerStyle: {
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#066791",
                            color: "#fff",
                            fontSize: "12px",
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
                  <Button className="btn btn-primary" onClick={SubmitItem}>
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
            </MyDialog>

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
                            onChange={(val) => {
                              //
                              onChange(
                                (val.value, val.label),
                                setSelectedItem({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setitemArray({ itemid: val.value }),
                                setitemname(val.label)
                              );
                            }}
                            defaultValue={{
                              label: selectedItem.label,
                              value: selectedItem.value,
                            }}
                            value={{
                              label: selectedItem.label
                                ? selectedItem.label
                                : itemsEditMode.itemname,
                              value: selectedItem.value
                                ? selectedItem.value
                                : itemsEditMode.itemid,
                            }}
                          />
                        )}
                      />
                    </div>
                    <div className="col-md-4">
                      Factory Forecast SMV:
                      <input
                        type="number"
                        style={inputStyle}
                        name="smv"
                        defaultValue={itemsEditMode.smv}
                        onInput={handleUpdateInputChange}
                      />
                    </div>
                    <div className="col-md-4">
                      Remarks:
                      <input
                        type="text"
                        style={inputStyle}
                        name="remarks"
                        defaultValue={itemsEditMode.remarks}
                        onInput={handleUpdateInputChange}
                      />
                    </div>
                  </div>

                  <hr />
                  <div className="row">
                    <div className="col-md-12">
                      {operationList ? (
                        <MaterialTable
                          title="2Garments Including with Following Operations"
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
                              // fontSize: "10px",
                              fontSize: "12px",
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
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columnPrintSummary}
                      title="Print Info"
                      icons={tableIcons}
                      data={operationListPrint}
                      // style={{
                      //   boxShadow: "none",
                      //   whiteSpace: "pre",
                      //   overflowY: "auto",
                      //   textOverflow: "ellipsis",
                      //   overflow: "hidden",
                      // }}
                      localization={{
                        toolbar: {
                          exportCSVName: "Export Excel",
                          exportPDFName: "Export PDF",
                        },
                      }}
                      options={{
                        // selection: true,
                        filtering: false,
                        exportButton: true,
                        exportAllData: true,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          fontSize: "11px",
                          textTransform: "uppercase",
                        },
                        rowStyle: {
                          transition: "all 300000ms ease 0s",
                          backgroundColor: "white",
                          color: "black",
                          opacity: "6.2 !important",
                        },

                        maxBodyHeight: "600px",
                        minBodyHeight: "400px",
                        actionsColumnIndex: -1,
                        addRowPosition: "last",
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
                  </Grid>
                </Grid>

                {/* ) : (
                  <LoaderBar />
                )} */}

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
              title="Additional Information test"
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
                      setSelectedItem({ label: "", value: 0 });
                      setSelectedGmtType({ label: "", value: 0 });
                      setSelectedGmtSubType({ label: "", value: 0 });
                      setGmtSubTypeOptions([]);
                      setFactoryForcastSmv(null);
                      setFactoryForcastSmv("");
                      setRemarks("");
                      setRowEditdata(0);
                      operationsList();
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </MyDialog>

            <MyDialog
              title={`${selectedPrintTypeRow?.additionalname} Types`}
              isOpen={isPrintTypesOpen}
              onClick={() => {
                setIsPrintTypesOpen(false);
                setSelectedPrintTypeRow("");
              }}
            >
              <div className="col-md-12 mt-2">
                <div className="row form-group">
                  <div className="row form-group col-md-6 bg-warning pt-1 pb-1">
                    <label className="col-md-5 control-label required">
                      {`No. Of  ${selectedPrintTypeRow?.additionalname} :`}
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        value={noOfPrinting}
                        onChange={(e) => {
                          setNoOfPrinting(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                  <div className="row form-group col-md-6">
                    <label className="col-md-5 control-label required">
                      Placement :
                    </label>
                    <div className="col-md-7">
                      <Autocomplete
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        defaultValue={{
                          value: selectedPlacement?.value || "",
                          label: selectedPlacement?.label || "",
                        }}
                        value={{
                          value: selectedPlacement?.value || "",
                          label: selectedPlacement?.label || "",
                        }}
                        options={placementOptions ? placementOptions : []}
                        getOptionLabel={(option) =>
                          option ? option.label : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            setSelectedPlacement({
                              value: value?.value || "",
                              label: value?.label || "",
                            });
                          }
                          console.clear();
                        }}
                        onInputChange={(e, value) => {
                          setSelectedPlacement({
                            value: 0,
                            label: value || "",
                          });
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            variant="standard"
                            size="small"
                          />
                        )}
                      />
                    </div>
                  </div>
                  <div className="row form-group col-md-6">
                    <label className="col-md-5 control-label">
                      Dimension :
                    </label>
                    <div className="col-md-7">
                      <Autocomplete
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        defaultValue={{
                          value: selectedDimention?.value || "",
                          label: selectedDimention?.label || "",
                        }}
                        value={{
                          value: selectedDimention?.value || "",
                          label: selectedDimention?.label || "",
                        }}
                        options={dimentionOptions ? dimentionOptions : []}
                        getOptionLabel={(option) =>
                          option ? option.label : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            setSelectedDimention({
                              value: value?.value || "",
                              label: value?.label || "",
                            });
                          }
                          console.clear();
                        }}
                        onInputChange={(e, value) => {
                          setSelectedDimention({
                            value: 0,
                            label: value || "",
                          });
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            variant="standard"
                            size="small"
                          />
                        )}
                      />
                    </div>
                  </div>
                  <div className="row form-group col-md-6">
                    <label className="col-md-5 control-label">File :</label>
                    <div className="form-group col-md-7 row">
                      <input
                        type="file"
                        id="flash-meeting-doc"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files.length > 0) {
                            setPrintingTypeFile({
                              data: e.target.files[0],
                              url: URL.createObjectURL(e.target.files[0]),
                            });
                          } else {
                            setPrintingTypeFile("");
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className="row form-group col-md-12 d-flex justify-content-end">
                    <button
                      className="btn btn-info btn-sm rounded"
                      onClick={() => {
                        if (
                          !(
                            parseInt(noOfPrinting || 0) &&
                            selectedPlacement.label
                          )
                        ) {
                          toast.error("Enter Required Fields First !");
                          return;
                        } else if (printTypesList.length < noOfPrinting) {
                          var fileName = printingTypeFile
                            ? Date.now().toString() +
                              "." +
                              printingTypeFile?.data?.name
                                .split(".")
                                .pop()
                                .toLowerCase()
                            : "";
                          setPrintTypesList([
                            ...printTypesList,
                            {
                              id: 0,
                              styleid: Id,
                              styletypeid: parseInt(selectedItem.value),
                              gmttypeid: parseInt(selectedGmtType.value),
                              gmtsubtypeid: parseInt(selectedGmtSubType.value),
                              sl: (printTypesList?.slice(-1)[0]?.sl || 0) + 1,
                              operationid: selectedPrintTypeRow.operationid,
                              operationName:
                                selectedPrintTypeRow.additionalname,
                              noOfPrinting: parseInt(noOfPrinting),
                              placementId: selectedPlacement?.value || 0,
                              placement: selectedPlacement?.label,
                              dimensionId: selectedDimention?.value || 0,
                              dimension: selectedDimention?.label,
                              fileName: fileName,
                              fileData: printingTypeFile?.data,
                              fileUrl: printingTypeFile?.url,
                            },
                          ]);
                          setSelectedPlacement("");
                          setSelectedDimention("");
                          fileInputRef.current.value = "";
                          setPrintingTypeFile("");
                        } else {
                          toast.error("List Is Exceeded !");
                        }
                      }}
                      type="button"
                    >
                      <i className="fa fa-plus"></i>
                    </button>
                  </div>
                </div>

                <MaterialTable
                  columns={printingTypeColumns}
                  data={printTypesList}
                  icons={tableIcons}
                  options={{
                    filtering: false,
                    selection: false,
                    search: false,
                    toolbar: false,
                    paging: false,
                    headerStyle: {
                      position: "sticky",
                      backgroundColor: "#066791",
                      color: "#fff",
                      fontSize: "12px",
                      padding: "3px",
                      textAlign: "center",
                    },
                    cellStyle: { padding: "0px", textAlign: "center" },
                    minBodyWidth: "500px",
                    width: "700px",
                    maxBodyHeight: "500px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                  editable={{
                    onRowDelete: (deleteRow) =>
                      new Promise((resolve, reject) => {
                        setTimeout(() => {
                          handleTypeDelete(deleteRow, resolve);
                          resolve();
                        }, 10);
                      }),
                  }}
                />
              </div>

              <div className="form-group col-md-12 mt-3">
                <div className="pull-right" style={{ marginRight: "1em" }}>
                  <Button
                    className="btn-md btn-primary rounded"
                    onClick={() => {
                      setAllPrintTypeList([
                        ...allPrintTypeList.filter(
                          (val) =>
                            val.operationid !== selectedPrintTypeRow.operationid
                        ),
                        ...printTypesList,
                      ]);
                      setIsPrintTypesOpen(false);
                      setSelectedPrintTypeRow("");
                      setNoOfPrinting("");
                      setSelectedPlacement("");
                      setSelectedDimention("");
                      fileInputRef.current.value = "";
                      setPrintingTypeFile("");
                      setPrintTypesList([]);
                    }}
                  >
                    Add To List
                  </Button>
                  <Button
                    className="btn-md btn-danger rounded"
                    onClick={(e) => {
                      setIsPrintTypesOpen(false);
                      setSelectedPrintTypeRow("");
                      setNoOfPrinting("");
                      setSelectedPlacement("");
                      setSelectedDimention("");
                      fileInputRef.current.value = "";
                      setPrintingTypeFile("");
                      setPrintTypesList([]);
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

export default EditStyleManagement;
