import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Select from "react-select";
import moment from "moment-timezone";
import $ from "jquery";
import Grid from "@material-ui/core/Grid";
import MaterialTable, { MTableToolbar } from "material-table";
import { Today } from "@material-ui/icons";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import MyDialog from "../../../IE/StyleManagement/MyDialog";
// require("./Customstyles.css");
import LoaderBar from "src/reusable/LoaderBar";

function HO_Style_Received_By_ID() {
  const { Id } = useParams();
  const [page, setPage] = useState(1);
  const countPerPage = 1000;
  const [clearSelection, setClearSelection] = useState(false);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [additionalInformationDialog, setAdditionalInformationDialog] =
    useState(false);

  const [addSizeDialog, setAddSizeDialog] = useState(false);
  const [addNewAdditionalInfoDialog, setAddNewAdditionalInfoDialog] =
    useState(false);

  const [errorList, setErrorList] = useState([]);
  const [isLoding, setIsLoading] = useState(false);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const year = new Date().getFullYear();

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [slNo, setSlNo] = useState();

  const [sizeOption, setSizeOption] = useState();
  const [selectedSize, setSelectedSize] = useState({ label: "", value: 0 });

  const [additionalInfoOption, setAdditionalInfoOption] = useState();
  const [selectedAdditionalInfo, setSelectedAdditionalInfo] = useState({
    label: "",
    value: 0,
  });

  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [selectedData, setSelectedData] = React.useState();

  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: "",
  });

  const [gmtSubTypeOption, setGmtSubTypeOption] = useState([]);
  const [selectedGmtSubType, setSelectedGmtSubType] = useState({
    label: "",
    value: "",
  });

  const [tempSizeArray, setTempSizeArray] = useState([]);
  const [tempAdditionalInfoArray, setTempAdditionalInfoArray] = useState([]);
  const [masterTableRowId, setMasterTableRowId] = useState(null);
  const [styleDetailsRowId, setStyleDetailsRowId] = useState(null);

  const loadBuyerOptions = () => {
    instance
      .post("head_office/GetHoStyle")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadGmtTypeOptions = () => {
    instance
      .post("head_office/GetGmtType")
      .then((res) => setGmtTypeOption(res.data.res));
  };

  const loadGmtSubTypeOptions = (gmtId) => {
    instance
      .post(`head_office/GetGmtSubType/${encodeURIComponent(gmtId)}`)
      .then((res) => setGmtSubTypeOption(res.data.res));
  };

  const loadYearOptions = () => {
    instance.post(`Common/GetYear`).then((res) => {
      setYearOption(res.data.res);
      var resdata = res.data.res;
      const selectedYearData = resdata.filter((obj) => {
        if (parseInt(obj.label) === year) {
          return obj;
        }
      });
      setSelectedYear({
        label: selectedYearData[0].label,
        value: selectedYearData[0].value,
      });
    });
  };

  const handleChangeSeason = (buyer, year, season) => {
    instance
      .post(
        `head_office/GetHoStyle/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const handleChangeBuyer = (BuyerID, Year) => {
    instance
      .post(
        `head_office/GetHoSeason/${encodeURIComponent(
          BuyerID
        )}/${encodeURIComponent(Year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const resetForm = (e) => {
    // e.preventDefault();
    setData([]);
    setSelectedData([]);
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setYearOption([]);
    setSelectedYear({ label: "", value: "" });

    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });

    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });

    loadBuyerOptions();
    loadYearOptions();
  };

  const GetAllStyleData = (ID) => {
    setIsLoading(true);
    // if (BuyerID && SeasonId && Year) {
    //   StyleId = StyleId ? StyleId : "0";
    instance
      .post(`head_office/get_style_by_Id_list/${encodeURIComponent(ID)}`)
      .then((res) => {
        var newData = JSON.parse(res.data.res);
        setIsLoading(false);
        if (newData) {
          newData.forEach((element) => {
            if (element.Size_Details) {
              element.Size_Details = JSON.parse(element.Size_Details);
            }
            if (element.Style_Details) {
              element.Style_Details = JSON.parse(element.Style_Details);
            }
          });
          // debugger;
          setData(newData);
          setDataForCompare(JSON.parse(JSON.stringify(newData)));
          // console.log(dataForCompare);
        } else {
          setIsLoading(false);
          toast.error("No data Found....!!!");
        }
      });
    // } else {
    //   setIsLoading(false);
    //   toast.error("Please select all the required fields...!");
    // }
  };

  const handleAccept = (row) => {
    if (window.opener && !window.opener.closed) {
      window.opener.location.reload();
    }
    // console.log(row);
    if (!row.hasOwnProperty("isChanged")) {
      row.isChanged = 0;
    }

    var fdata = {
      ...row,
      ...globalValue,
    };
    debugger;
    instance
      .post(
        `head_office/CreateUpdateStyle`,
        JSON.stringify(fdata)
        // `head_office/CreateUpdateStyle/${row.Id}/${fdata.userid}/${fdata.adloginid}`
      )
      .then((res) => {
        if (res.data.res) {
          debugger;
          var response = res.data.res;
          if (response.length === 1 && response[0].sl > 0) {
            const dataDelete = [...data];
            let index = dataDelete.findIndex(
              (x) => parseInt(x.Id) === parseInt(row.Id)
            );
            dataDelete.splice(index, 1);
            setData(dataDelete);
            toast.success(response[0].errorlist);
            if (window.opener && !window.opener.closed) {
              window.opener.location.reload();
            }
            window.close();
          } else {
            setErrorList([]);
            setErrorList(response);
            setAdditionalInformationDialog(true);
          }
        }
        // if (parseInt(res.data.res)===row.Id) {

        // }
      })
      .catch((error) => console.log(error))
      .finally();
  };

  const loadSizeOptions = () => {
    instance
      .post("Common/GetDropDownSize")
      .then((res) => setSizeOption(res.data.res));
  };

  const loadAdditionalInfoOptions = () => {
    instance
      .post("head_office/GetDropDownAdditionalInfo")
      .then((res) => setAdditionalInfoOption(res.data.res));
  };
  function isValueExists(array, value) {
    return array.some((obj) => Object.values(obj).includes(value));
  }
  const AddNewSizeList = () => {
    // console.log("Row: ", (row.Size_Details = []));
    data[masterTableRowId].Size_Details = tempSizeArray;
    setTempSizeArray([]);
    data[masterTableRowId].isChanged = 1;
  };

  const AddNewAdditionalInfoList = () => {
    // console.log("Row: ", (row.Size_Details = []));
    data[masterTableRowId].Style_Details[
      styleDetailsRowId
    ].Additional_Info_Details = tempAdditionalInfoArray;
    data[masterTableRowId].isChanged = 1;
    setTempAdditionalInfoArray([]);
  };

  const handleDecline = (row) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to decline this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    "head_office/HoStyleDecline/" + encodeURIComponent(row.Id)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) === row.Id) {
                      const dataDelete = [...data];
                      let index = dataDelete.findIndex(
                        (x) => parseInt(x.Id) === parseInt(res.data.res)
                      );
                      dataDelete.splice(index, 1);
                      setData(dataDelete);
                      toast.error("Successfully Declined");
                      if (window.opener && !window.opener.closed) {
                        window.opener.location.reload();
                      }
                      window.close();
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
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

  useEffect(() => {
    loadBuyerOptions();
    loadYearOptions();
    loadGmtTypeOptions();
    loadGmtSubTypeOptions("0");
    GetAllStyleData(Id);
  }, [page]);

  const [data, setData] = useState([]);
  const [dataForCompare, setDataForCompare] = useState([]);

  var Additional_Info_Details = [
    {
      title: "Additional Info Name",
      field: "AdditionalInfoName",
    },

    {
      title: "Remarks",
      field: "Remarks",
    },
    {
      title: "Status",
      field: "Status",
    },
  ];
  var newAdditionalIfoColumns = [
    {
      title: "Additional Info Name",
      field: "AdditionalInfoName",
    },

    {
      title: "Remarks",
      field: "Remarks",
    },
    {
      title: "Status",
      field: "Status",
    },
  ];

  var Style_DetailsColumns = [
    {
      title: "Style Type Name",
      field: "StyleTypeName",
    },

    {
      title: "Gmt Type Name",
      field: "GmtTypeName",
      width: "20%",
    },
    {
      title: "Select Gmt Type Name",
      field: "NewGmtType",
      cellStyle: { minWidth: "150px", maxWidth: "150px" },

      render: (props, olddata) => {
        debugger;
        return (
          <Controller
            defaultValue={{
              label: props.selectedGmtType || "",
              value: props.selectedGmtType || "",
            }}
            control={control}
            name="selectedgmttype"
            render={({ onChange, value, label, name }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                // defaultOptions

                menuPortalTarget={document.body}
                styles={{
                  menuPortal: (base) => ({
                    ...base,
                    position: "absolute",
                    zIndex: 9999, // Ensure the dropdown appears above other elements
                  }),
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    position: "absolute",
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                options={gmtTypeOption ? gmtTypeOption : []}
                onChange={
                  (val) => {
                    onChange(
                      (val.value, val.label),
                      setSelectedGmtType({
                        label: val.label,
                        value: val.value,
                      }),
                      loadGmtSubTypeOptions(val.value),
                      (props.NewGmtType = val.label),
                      (props.NewGmtTypeId = parseInt(val.value)),
                      // Find the index of the object with name 'Doe'
                      //  const index = data.findIndex(obj => obj.Id === props.StyleId)
                      (data[
                        data.findIndex((obj) => obj.Id === props.StyleId)
                      ].isChanged = 1),
                      //data.find((obj)=>obj.Id=props.StyleId)
                      setData((data) => [...data])
                      // setTempData((tempData) => [...tempData])
                    );
                  }
                  // let index= data.findIndex((obj) => obj.Id === props.StyleId),

                  // If the object is found, update its properties
                  // if ((data.findIndex(obj => obj.Id === props.StyleId)) !== -1) {
                  //     data[data.findIndex(obj => obj.Id === props.StyleId)].isChanged = 1 // Update the name property
                  // }
                }
                value={{
                  label: props.NewGmtType,
                  value: props.NewGmtTypeId,
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "Gmt SubType Name",
      field: "GmtSubTypeName",
    },
    {
      title: "Select Gmt SubType Name",
      field: "NewGmtSubType",
      cellStyle: { minWidth: "150px", maxWidth: "150px" },

      render: (props, olddata) => {
        return (
          <Controller
            defaultValue={{
              label: props.selectedgmtsubtype,
              value: props.selectedgmtsubtype,
            }}
            control={control}
            name="selectedgmtsubtype"
            render={({ onChange, value, label, name }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                // defaultOptions

                menuPortalTarget={document.body}
                styles={{
                  menuPortal: (base) => ({
                    ...base,
                    position: "absolute",
                    zIndex: 9999, // Ensure the dropdown appears above other elements
                  }),
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    position: "absolute",
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                // styles={{
                //   menu: (provided) => ({
                //     ...provided,
                //     zIndex: 9999,
                //     backgroundColor: "white",
                //     color: "black",
                //   }),
                // }}
                options={gmtSubTypeOption ? gmtSubTypeOption : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedGmtSubType({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.NewGmtSubType = val.label),
                    (props.NewGmtSubTypeId = parseInt(val.value)),
                    (data[
                      data.findIndex((obj) => obj.Id === props.StyleId)
                    ].isChanged = 1),
                    setData((data) => [...data])
                    // setTempData((tempData) => [...tempData])
                  )
                }
                value={{
                  label: props.NewGmtSubType,
                  value: props.NewGmtSubTypeId,
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "Factory Forecast SMV",
      field: "FactoryForecastSMV",
    },

    {
      title: "Your Factory Forecast SMV",
      field: "NewFactoryForcastSmv",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.NewFactoryForcastSmv ? props.NewFactoryForcastSmv : ""}
            onChange={(e) => {
              debugger;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              if (value > 0) {
                props.NewFactoryForcastSmv = parseFloat(value);
                data[
                  data.findIndex((obj) => obj.Id === props.StyleId)
                ].isChanged = 1;
              }
              setData((data) => [...data]);
            }}
          />
        );
      },
    },

    {
      title: "Status",
      field: "Status",
    },

    {
      title: "Style Additional Info",
      field: "Additional_Info_Details",
      width: "500px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={Additional_Info_Details}
                data={rowData.Additional_Info_Details}
                style={{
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
      title: "Add Additional Info",
      field: "newAdditionalInfo",
      cellStyle: {
        minWidth: "40px",
        maxWidth: "180px",
      },
      render: (props, olddata) => {
        return (
          <button
            data-toggle="tooltip"
            data-placement="top"
            title="Add Additional Info"
            className="btn btn-primary text-nowrap"
            onClick={() => {
              loadAdditionalInfoOptions();
              setAddNewAdditionalInfoDialog(true);
              let index = data.findIndex((obj) => obj.Id === props.StyleId);
              setMasterTableRowId(index);
              setStyleDetailsRowId(props.tableData.id);
            }}
            type="button"
          >
            {" "}
            {/* Add Additional Info */}
            <i className="fa fa-plus-circle"></i>
          </button>
        );
      },
    },
  ];

  var newSizeListColumns = [
    {
      title: "Size Name",
      field: "SizeName",
    },
    {
      title: "Status",
      field: "Status",
    },
    {
      title: "Sl No",
      field: "slno",
    },
  ];

  var size_DetailsColumns = [
    {
      title: "Size Name",
      field: "SizeName",
    },
    {
      title: "Status",
      field: "Status",
    },
    {
      title: "Sl No",
      field: "slno",
    },
  ];
  const columns = [
    {
      title: "SL#",
      field: "serialNumber",
      render: (rowData) => data.indexOf(rowData) + 1,
    },
    {
      title: "Action",
      field: "Action",
      width: "500px",
      render: (props, olddata) => {
        return (
          <ul style={{ display: "flex", listStyle: "none" }}>
            <li style={{ display: "inline-block" }}>
              <button
                style={{
                  borderRadius: "4px",
                  color: "yellow",
                  fontSize: "11px",
                }}
                className="btn btn-success btn-sm"
                onClick={() => handleAccept(props)}
                type="button"
              >
                {" "}
                Accept
              </button>
            </li>
            {/* <li style={{ display: "inline-block" }}>
              <button
                style={{
                  borderRadius: "4px",
                  color: "yellow",
                  fontSize: "11px",
                }}
                className="btn btn-info btn-sm"
                // onClick={() => handleAccept(row)}
                type="button"
              >
                Edit
              </button>
            </li> */}
            <li style={{ display: "inline-block" }}>
              <button
                style={{
                  borderRadius: "4px",
                  color: "yellow",
                  fontSize: "11px",
                }}
                className="btn btn-danger btn-sm"
                onClick={() => handleDecline(props)}
                type="button"
              >
                Decline
              </button>
            </li>
          </ul>
        );
      },
    },
    // {
    //   title: "Id",
    //   field: "Id",
    // },
    {
      title: "Buyer Name",
      field: "BuyerName",
    },
    {
      title: "Brand Name",
      field: "BrandName",
    },
    {
      title: "Year",
      field: "Year",
    },
    {
      title: "Season",
      field: "SeasonName",
    },
    {
      title: "Style Name",
      field: "StyleName",
    },
    {
      title: "Style Description",
      field: "StyleDescription",
    },
    {
      title: "Article Name",
      field: "ArticleName",
    },
    {
      title: "Article Description",
      field: "ArticleDescription",
    },
    {
      title: "Size Details",
      field: "Size_Details",
      width: "500px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={size_DetailsColumns}
                data={rowData.Size_Details}
                style={{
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
      title: "Add Size",
      field: "newSizeDetails",
      cellStyle: {
        minWidth: "40px",
        maxWidth: "100px",
      },
      render: (props, olddata) => {
        return (
          <button
            data-toggle="tooltip"
            data-placement="top"
            title="Add Size"
            className="btn btn-primary text-nowrap"
            onClick={() => {
              debugger;
              loadSizeOptions();
              setAddSizeDialog(true);
              setMasterTableRowId(props.tableData.id);
            }}
            type="button"
          >
            {" "}
            {/* Add Size */}
            <i className="fa fa-plus-circle"></i>
          </button>

          // <button
          //   className="btn btn-primary text-nowrap"
          //   onClick={() => handleAddSize(props)}
          //   type="button"
          // >
          //   {" "}
          //   Add Size
          // </button>
        );
      },
    },
    {
      title: "Style Details",
      field: "Style_Details",
      width: "500px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={Style_DetailsColumns}
                data={rowData.Style_Details}
                style={{
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "visible",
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
      title: "Status",
      field: "DataMode",
    },

    // { title: "Remarks", field: "remarks" },
  ];

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "30px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  return (
    <>
      <div>
        {/* <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div> */}
        <ToastLoad />
        {/* <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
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
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              setData([]);
                              setClearSelection(!clearSelection);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeBuyer(e.value, selectedYear.label);
                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

                              loadGmtTypeOptions();
                              loadGmtSubTypeOptions("0");

                              setIsLoading(false);
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          />
                        )}
                        name="buyer"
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
                      <label className="col-md-4  control-label required">
                        Year:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="year"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={yearOption}
                              onChange={(e) => {
                                setData([]);
                                setClearSelection(!clearSelection);
                                setSelectedYear({
                                  label: e.label,
                                  value: e.value,
                                });

                                setSeasonOption([]);
                                setSelectedSeason({ label: "", value: "" });

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });

                                handleChangeBuyer(selectedBuyer.value, e.label);
                                loadGmtTypeOptions();
                                loadGmtSubTypeOptions("0");
                                setIsLoading(false);
                              }}
                              value={{
                                value: selectedYear.value,
                                label: selectedYear.label,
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
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="season"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setData([]);
                                setClearSelection(!clearSelection);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });

                                handleChangeSeason(
                                  selectedBuyer.value,
                                  selectedYear.label,
                                  e.value
                                );

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                loadGmtTypeOptions();
                                loadGmtSubTypeOptions("0");
                                setIsLoading(false);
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
                      <label className="col-md-4  control-label ">
                        Style/Article :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="style"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                setData([]);
                                setSelectedData([]);
                                // handleClearRows();
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                setClearSelection(!clearSelection);
                                loadGmtTypeOptions();
                                loadGmtSubTypeOptions("0");
                                setIsLoading(false);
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

                <div className="form-group col-md-12">
                  <div className=" pull-right">
                    <button
                      id="btnAddNew"
                      className="btn btn-primary"
                      type="button"
                      onClick={() => {
                        GetAllStyleData(
                          selectedBuyer.value,
                          selectedYear.label,
                          selectedSeason.value,
                          selectedStyle.value
                        );
                      }}
                    >
                      <i className="fa fa-search"></i> Find
                    </button>
                    <button
                      id="btnreset"
                      className="btn btn-danger"
                      type="button"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat"></i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        <br />

        {data.length > 0 ? (
          <>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  icons={tableIcons}
                  // title="Size List"
                  // nodeRef={nodeRef}
                  columns={columns}
                  data={data}
                  options={{
                    filtering: false,
                    selection: false,
                    search: false,
                    toolbar: false,
                    paging: false,

                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,

                      fontSize: "12px",
                      textAlign: "center",
                    },
                    cellStyle: {
                      position: "sticky",
                      color: "#000000",
                      height: 15,
                      textAlign: "center",
                      // paddingLeft:"5px",
                      fontWeight: "boalder",
                    },
                    rowStyle: {
                      height: 15,
                      padding: 2,
                    },

                    width: "600px",
                    maxBodyHeight: "480px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
          </>
        ) : (
          <>{isLoding ? <LoaderBar /> : null}</>
        )}

        <MyDialog
          title="Warning List"
          isOpen={additionalInformationDialog}
          onClick={(e) => {
            setAdditionalInformationDialog(false);
          }}
        >
          <div className="row" style={{ minWidth: "300px" }}>
            <div className="col-md-12">
              <ol>
                {errorList.map((list, i) => {
                  return (
                    <li style={{ fontSize: "12px", fontFamily: "arial" }}>
                      {" "}
                      {list.errorlist}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1em" }}>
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

        <MyDialog
          title="Add Size"
          isOpen={addSizeDialog}
          onClick={(e) => {
            setAddSizeDialog(false);
          }}
        >
          <div
            className="row d-flex p-4"
            style={{ minWidth: "700px", minHeight: "60px" }}
          >
            <div className="col-md-12 d-flex">
              <div className="form-group col-md-5 mt-2">
                <div className="row">
                  <div className="col-md-3 text-right">
                    <label className="control-label required">Size:</label>
                  </div>
                  <div className="col-md-9">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={sizeOption}
                          onChange={(e) => {
                            setClearSelection(!clearSelection);
                            setSelectedSize({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSize.value,
                            label: selectedSize.label,
                          }}
                        />
                      )}
                      name="size"
                      control={control}
                      ref={register({ required: true })}
                      // isDisabled={data.length>0}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3 mt-2">
                <div className="row">
                  <div className="col-md-6 text-right">
                    <label className="control-label required">Sl No:</label>
                  </div>
                  <div className="col-md-6">
                    <input
                      autocomplete="off"
                      type="number"
                      style={inputStyle}
                      name="description"
                      id="description"
                      // defaultValue={shipDate}
                      value={slNo}
                      onChange={(e) => {
                        setSlNo(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group  col-md-3 mt-2 pull-right">
                <Button
                  className="btn btn-primary"
                  onClick={(e) => {
                    debugger;
                    let exists = isValueExists(
                      tempSizeArray,
                      selectedSize.label
                    );
                    if (exists) {
                      // if (tempSizeArray.includes(selectedSize.label)) {
                      toast.error("Already exists...");
                    } else {
                      setTempSizeArray([
                        ...tempSizeArray,
                        {
                          id: 0,
                          SizeName: selectedSize.label,
                          Status: "Newly Added",
                          SizeId: selectedSize.value,
                          StyleId: 0,
                          slno: slNo,
                        },
                      ]);
                      setSelectedSize({ label: "", value: "" });
                      setSlNo("");
                    }
                  }}
                >
                  Add To List
                </Button>
              </div>
            </div>
          </div>

          <div className="row p-4">
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={newSizeListColumns}
                  data={tempSizeArray}
                  style={{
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
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
          </div>
          <div className="row p-4">
            <div className="form-group col-md-10">
              <div className="pull-right">
                <Button
                  className="btn btn-danger"
                  onClick={(e) => {
                    setAddSizeDialog(false);
                    setTempSizeArray([]);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="pull-right">
                <Button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setAddSizeDialog(false);
                    AddNewSizeList();
                  }}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </MyDialog>

        <MyDialog
          title="Add Additional Info"
          isOpen={addNewAdditionalInfoDialog}
          onClose={false}
          onClick={(e) => {
            setAddNewAdditionalInfoDialog(false);
          }}
        >
          <div
            className="row d-flex p-4"
            style={{ minWidth: "600px", minHeight: "60px" }}
          >
            <div className="col-md-12 d-flex">
              <div className="form-group col-md-8 mt-2">
                <div className="row">
                  <div className="col-md-3 text-right">
                    <label className="control-label required">
                      Additional Info:
                    </label>
                  </div>
                  <div className="col-md-9">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={additionalInfoOption}
                          onChange={(e) => {
                            setClearSelection(!clearSelection);
                            setSelectedAdditionalInfo({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedAdditionalInfo.value,
                            label: selectedAdditionalInfo.label,
                          }}
                        />
                      )}
                      name="additionalinfo"
                      control={control}
                      ref={register({ required: true })}
                      // isDisabled={data.length>0}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group  col-md-4 mt-2 pull-right">
                <Button
                  className="btn btn-primary"
                  onClick={(e) => {
                    debugger;
                    let exists = isValueExists(
                      tempAdditionalInfoArray,
                      selectedAdditionalInfo.label
                    );
                    if (exists) {
                      toast.error("Already exists...");
                    } else {
                      setTempAdditionalInfoArray([
                        ...tempAdditionalInfoArray,
                        {
                          Id: 0,
                          AdditionalInfoName: selectedAdditionalInfo.label,
                          Status: "Newly Added",
                          AdditionalInfoId: selectedAdditionalInfo.value,
                          Remarks: "",
                          StyleDetailsId:
                            data[masterTableRowId].Style_Details[
                              styleDetailsRowId
                            ].Id,
                        },
                      ]);
                      setSelectedAdditionalInfo({ label: "", value: "" });
                    }
                  }}
                >
                  Add To List
                </Button>
              </div>
            </div>
          </div>

          <div className="row p-4">
            <Grid container spacing={1} className="m-2">
              <Grid item xs={12}>
                <MaterialTable
                  columns={newAdditionalIfoColumns}
                  data={tempAdditionalInfoArray}
                  style={{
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
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
          </div>
          <div className="row p-4">
            <div className="form-group col-md-10">
              <div className="pull-right">
                <Button
                  className="btn btn-danger"
                  onClick={(e) => {
                    setAddNewAdditionalInfoDialog(false);
                    setTempAdditionalInfoArray([]);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="pull-right">
                <Button
                  className="btn btn-primary"
                  onClick={(e) => {
                    setAddNewAdditionalInfoDialog(false);
                    AddNewAdditionalInfoList();
                  }}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </MyDialog>
      </div>
    </>
  );
}
export default HO_Style_Received_By_ID;
