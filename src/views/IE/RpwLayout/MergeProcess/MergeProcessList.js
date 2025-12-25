import React, { useState, useEffect, useContext } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
import Autocomplete from "@material-ui/lab/Autocomplete";
import DataTable from "react-data-table-component";
import { Button, Modal } from "react-bootstrap";
import LoaderBar from "src/reusable/LoaderBar";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import ReportBaseURL from "src/axios/ReportUrl";
import { useTheme } from "@material-ui/core/styles";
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

function MergeProcessList() {
  const theme = useTheme();
  const history = useHistory();
  const globalValue = useContext(GlobalValue);

  const customStyles = {
    title: {
      style: { fontSize: "15px" },
    },
    rows: {
      style: { minHeight: "30px" },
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

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const viewDiagram = (row) => {
    instance
      .post(
        `PaperLayout/Get_RPW_Data_For_ProcessFlow/${encodeURIComponent(row)}`,
        {},
        { responseType: "blob" } // Required to receive binary data
      )
      .then((response) => {
        const blob = new Blob([response.data], { type: "image/png" });
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank"); // Opens image in a new tab
      })
      .catch((error) => {
        console.error("Error loading image:", error);
      });
  };

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  var columns = [
    {
      name: "Action",
      width: "100px",
      center: true,
      selector: (row) => (
        <div className="row ml-1 mr-1">
          <button
            style={{
              borderRadius: "4px",
              fontSize: "10px",
            }}
            className="btn btn-success btn-sm"
            onClick={() => goToCreate(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Edit"
          >
            <i className="fa fa-edit"></i>
          </button>
        </div>
      ),
    },
    {
      name: "Buyer Name",
      selector: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "GMT.Type",
      selector: "itemName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operationName",
      sortable: true,
      wrap: true,
    },
    {
      name: "F-SMV",
      selector: "fsmv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "sizeName",
      sortable: true,
      wrap: true,
    },
  ];

  var columns2 = [
    {
      name: "Action",
      width: "200px",
      center: true,
      selector: (row) => (
        <div className="row ml-1 mr-1">
          <button
            style={{
              borderRadius: "4px",
              fontSize: "10px",
            }}
            className="btn btn-success btn-sm"
            onClick={() => goToEdit(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Edit"
          >
            <i className="fa fa-edit"></i>
          </button>
          {isdeletePermit === true && (
            <button
              style={{
                borderRadius: "4px",
                fontSize: "10px",
              }}
              className="btn btn-danger btn-sm"
              onClick={() => {
                handleOpenModal(row);
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              <i className="fa fa-trash"></i>
            </button>
          )}
        </div>
      ),
      grow: 3,
    },
    {
      name: "Buyer Name",
      selector: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "GMT.Type",
      selector: "itemName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operationName",
      sortable: true,
      wrap: true,
    },

    {
      name: "F-SMV",
      selector: "fsmv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "sizeName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Version",
      selector: "version",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Approved",
    //   selector: (row) =>
    //     row.isApproved === 1 ? (
    //       <button
    //         style={{ background: "#8071ce" }}
    //         className="btn btn-default btn-sm rounded-0"
    //         type="button"
    //         data-toggle="tooltip"
    //         data-placement="top"
    //         title="Approved"
    //       >
    //         <i className="fa fa-check" aria-hidden="true"></i>
    //       </button>
    //     ) : (
    //       <button
    //         className="btn btn-warning btn-sm rounded-0"
    //         type="button"
    //         data-toggle="tooltip"
    //         data-placement="top"
    //         title="Not Approved Yet"
    //       >
    //         <i className="fa fa-times" aria-hidden="true"></i>
    //       </button>
    //     ),
    // },
  ];

  const [value, setValue] = useState(0);
  const [isModalShow, setIsModalShow] = useState(false);
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({});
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
  const [selectedRowData, setSelectedRowData] = useState("");
  const [operator, setOperator] = useState(null);
  const [helper, setHelper] = useState(null);
  const [totalWSValue, setTotalWSValue] = useState(null);
  const [masterBulletinId, setMasterBulletinId] = useState(0);
  const [rating, setRating] = useState();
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
  const [imageUrl, setImageUrl] = useState(null);

  const [rpwDataList, setRpwDataList] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(true);
  const [isRPWDisable, setIsRPWDisable] = useState(true);
  const [page, setPage] = useState(1);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const countPerPage = 15;

  const { control, reset } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    GetUserDeletepermission();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedVersion({ label: "", value: "" });
    setVersionOption(null);

    return instance
      .post(`Common/get_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyleOptions = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedVersion({ label: "", value: "" });
    setVersionOption(null);

    var id = selectedBuyer.value;
    var seasonId = value;
    instance
      .post(
        `PaperLayout/GetIeDropDownStyle/${encodeURIComponent(
          id
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setStyleValue(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedVersion({ label: "", value: "" });
    setVersionOption(null);

    var id = value;
    instance
      .post(
        `PaperLayout/GetDropDownItem/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(id)}`
      )
      .then((res) => setItemValue(res.data.res));
  };

  const handleChangeItem = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedVersion({ label: "", value: "" });
    setVersionOption(null);

    var buyerid = selectedBuyer.value;
    var styleid = selectedStyle.value;
    var itemid = value;
    return instance
      .post(
        `Common/get_approved_operation_by_buyerid_styleid_itemid/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(styleid)}/${encodeURIComponent(itemid)}`
      )
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });
  };

  const handleChangeOperation = (value) => {
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedVersion({ label: "", value: "" });
    setVersionOption(null);

    var buyer = selectedBuyer.value;
    var style = selectedStyle.value;
    var item = selectedItem.value;
    var operation = value;
    instance
      .post(
        `Common/get_approved_size_by_buyerid_styleid_itemid_operation/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(style)}/${encodeURIComponent(
          item
        )}/${encodeURIComponent(operation)}`
      )
      .then((res) => setSizeValue(res.data.res));
  };

  const loadVersion = (Size, ProcessBulletinId) => {
    setSelectedVersion({ label: "", value: "" });

    var BuyerId = selectedBuyer.value;
    var StyleId = selectedStyle.value;
    var ItemId = selectedItem.value;
    var OperationId = selectedOperation.value;

    instance
      .post(
        `Common/get_master_layout_version/${encodeURIComponent(
          BuyerId
        )}/${encodeURIComponent(StyleId)}/${encodeURIComponent(
          ItemId
        )}/${encodeURIComponent(OperationId)}/${encodeURIComponent(
          Size
        )}/${encodeURIComponent(ProcessBulletinId)}`
      )
      .then((res) => {
        setVersionOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption(null);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setRpwDataList([]);
    setData([]);
    reset({ buyer: null, addnodeafter: "" });
    setSelectedVersion({ label: "", value: "" });
    setFilters({});
    setIsRPWDisable(true);
    setIsSubmitDisable(true);
    GetRPWDtaList(true, 1, value);
  };

  useEffect(() => {
    GetRPWDtaList(false, page, value);
  }, [page]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData([]);
    GetRPWDtaList(false, 1, newValue);
  };

  const GetRPWDtaList = (isReset, pageNo, tabNo) => {
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedBuyer.value && !isReset ? selectedBuyer.value : "0";
    var param2 = selectedSeason.value && !isReset ? selectedSeason.value : "0";
    var param3 = selectedStyle.value && !isReset ? selectedStyle.value : "0";
    var param4 = selectedItem.value && !isReset ? selectedItem.value : "0";
    var param5 =
      selectedOperation.value && !isReset ? selectedOperation.value : "0";
    var param6 = selectedSize.label && !isReset ? selectedSize.label : "0";
    var param7 =
      selectedVersion.label && !isReset ? selectedVersion.label : "0";
    var param8 = tabNo;
    var method =
      tabNo === 0
        ? "Get_RPW_Method_Merge_Process_Grid"
        : "Get_RPW_Method_Merge_Process_Done_Grid";
    instance
      .post(
        "PaperLayout/" +
          method +
          "/?param1=" +
          encodeURIComponent(param1) +
          "&param2=" +
          encodeURIComponent(param2) +
          "&param3=" +
          encodeURIComponent(param3) +
          "&param4=" +
          encodeURIComponent(param4) +
          "&param5=" +
          encodeURIComponent(param5) +
          "&param6=" +
          encodeURIComponent(param6) +
          "&param7=" +
          encodeURIComponent(param7) +
          "&param8=" +
          encodeURIComponent(param8),
        data
      )
      .then((res) => {
        var result = res.data.res;
        if (result.items) {
          setData({ ...result, items: [] });

          setData(result);
        } else {
          toast.error("No Data Found !");
        }
      });
  };

  const handleView = (row) => {
    const id = row.paperLayoutMasterId;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/MasterPaperLayout/MasterPaperLayout.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleOpenModal = (row) => {
    setSelectedRowData(row);
    setIsModalShow(true);
  };
  const handleCloseModal = () => {
    setIsModalShow(false);
    setSelectedRowData("");
  };

  const deleteMasterData = () => {
    var masterData = {
      id: parseInt(selectedRowData.id),
      active: 2,
      detailsData: [],
      ...globalValue,
    };

    instance
      .post("PaperLayout/MergeProcessInsertUpdate", JSON.stringify(masterData))
      .then((response) => {
        var resl = parseInt(response.data.res);
        if (resl > 0) {
          toast.success(`Successfully Deleted !!!`);
          resetForm();
        } else {
          toast.error("Failed to Delete !!!");
        }
      })
      .catch((error) => {
        toast.error("Failed to Delete !!!");
      });
    handleCloseModal();
  };

  const goToCreate = (row) => {
    history.push(
      "/ie/mergeProcess/mergeProcess-create/" +
        encodeURIComponent(0) +
        "/" +
        encodeURIComponent(row.bulletinId)
    );
  };

  const goToEdit = (row) => {
    history.push(
      "/ie/mergeProcess/mergeProcess-edit/" +
        encodeURIComponent(row.id) +
        "/" +
        encodeURIComponent(row.bulletinId)
    );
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
                    <label className="control-label ">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={buyerOption}
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          onChange={(e) => {
                            onChange(e.label);
                            loadSeasonOptions(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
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
                    <label className="control-label">Season:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={seasonOption}
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          onChange={(e) => {
                            onChange(e.label);
                            loadStyleOptions(e.value);
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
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
                    <label className="control-label ">Style:</label>
                  </div>
                  <div className="col-lg-8">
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
                              handleChangeStyle(val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              setOperator(""),
                              setHelper(""),
                              setRating("")
                            )
                          }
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
                    <label className="control-label ">GMT.Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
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
                          options={itemValue ? itemValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              handleChangeItem(val.value),
                              setSelectedItem({
                                label: val.label,
                                value: val.value,
                              }),
                              setOperator(""),
                              setHelper(""),
                              setRating("")
                            )
                          }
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
                    <label className="control-label">Operation:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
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
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeOperation(val.value),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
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
                    <label className="control-label">Size:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="size"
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
                          options={sizeValue ? sizeValue : []}
                          onChange={(value) => {
                            onChange(
                              (value.value, value.label, value.masterid),
                              setSelectedSize({
                                label: value.label,
                                value: value.value,
                              }),
                              loadVersion(value.value, value.masterid),
                              setMasterBulletinId(value.masterid)
                            );
                            setOperator("");
                            setHelper("");
                            setRating("");
                          }}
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
              {/* 
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Version:</label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="sizeddl"
                      render={({ onChange, value, label, name, ref }) => (
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedVersion.value
                              ? selectedVersion.value
                              : "",
                            label: selectedVersion.label
                              ? selectedVersion.label
                              : "",
                          }}
                          options={versionOption ? versionOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, val) => {
                            if (val) {
                              setSelectedVersion({
                                label: val.label,
                                value: val.value,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            setSelectedVersion({
                              label: value,
                              value: value,
                            });
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            borderRadius: "4px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              type="number"
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div> */}

              <div className="col-lg-6 pt-2">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      onClick={() => {
                        setData([]);
                        GetRPWDtaList(false, page, value);
                      }}
                      className="btn btn-primary rounded"
                      id="submit"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Save"
                    >
                      <i className="fa fa-search"></i> Find
                    </button>
                  </li>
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
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="form-row">
        <AppBar position="static" color="default">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab
              style={{
                backgroundColor: "#33a05e",
                fontWeight: "bolder",
                fontSize: "13px",
                color: "white",
              }}
              label="Process List"
              {...a11yProps(0)}
            />
            <Tab
              style={{
                backgroundColor: "#FFA500",
                fontWeight: "bolder",
                fontSize: "13px",
              }}
              label="Merged Process"
              {...a11yProps(1)}
            />
          </Tabs>
        </AppBar>

        <TabPanel
          value={value}
          index={0}
          dir={theme.direction}
          overflowy="hidden"
          style={{ width: "100%" }}
        >
          {data.length == 0 ? (
            <LoaderBar />
          ) : (
            <DataTable
              columns={columns}
              data={data.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          )}
        </TabPanel>

        <TabPanel
          value={value}
          index={1}
          dir={theme.direction}
          style={{ width: "100%" }}
        >
          {data.length == 0 ? (
            <LoaderBar />
          ) : (
            <DataTable
              columns={columns2}
              data={data.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          )}
        </TabPanel>
      </div>
      <Modal
        size="sm"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>Are you Sure !</b>
          </Modal.Title>
        </Modal.Header>

        <Modal.Footer>
          <Button
            Button
            onClick={() => {
              deleteMasterData();
            }}
            className="rounded btn-success"
          >
            Delete
          </Button>
          <Button
            Button
            onClick={() => handleCloseModal()}
            className="rounded btn-danger"
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default MergeProcessList;
