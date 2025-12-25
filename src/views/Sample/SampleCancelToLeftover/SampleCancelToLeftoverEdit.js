import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
require("../../../views/Store/GrnIssue/issue.css");

function SampleCancelToLeftoverEdit() {
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [leftoverData, setLeftoverData] = useState({});

  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [totalTakenQty, setTotalTakenQty] = useState(0);

  const [selectedNameOfTo, setSelectedNameOfTo] = useState("");
  const [selectedRefMobile, setSelectedRefMobile] = useState(null);

  const [selectedAddress, setSelectedAddress] = useState("");
  const [selectedAttention, setSelectedAttention] = useState("");
  const [renderGiftSample, setRenderGiftSample] = useState(false);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const [date, setDate] = useState(null);
  const [gatePass, setGatePass] = useState(null);
  const [selectedTakenType, setSelectedTakenType] = useState({
    label: "",
    value: "",
  });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  const [leftoverPcs, setLeftoverPcs] = useState(0);
  const [balanceAvailable, setBalanceAvailable] = useState(0);
  const [totalBalanceAvailable, setTotalBalanceAvailable] = useState(0);
  const [totalTakenPcs, setTotalTakenPcs] = useState(0);
  const [takenPcs, setTakenPcs] = useState(0);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [isReturn, setIsReturn] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    loadUserOptions();
    masterById();
  }, []);
  const handelChangeIsReturnCheckBox = (e) => {
    if (e.target.checked == true) {
      setIsReturn(1);
    } else {
      setIsReturn(0);
    }
  };
  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);

    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  const masterById = () => {
    return instance
      .post(
        `stock_balance_declaration/get_leftover_second_goods_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        setSelectedCompany({
          label: result[0].companyname,
          value: result[0].companyid,
        });
        setSelectedBuyer({
          label: result[0].buyername,
          value: result[0].buyerid,
        });
        setGatePass(result[0].GatePassNo);
        setSelectedSeason({
          label: result[0].seasonname,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].stylename,
          value: result[0].styleid,
        });

        setSelectedUser({
          label: result[0].RefferenceByName,
          value: result[0].RefferenceById,
        });

        loadColorOptions(
          result[0].companyid,
          result[0].buyerid,
          result[0].seasonid,
          result[0].styleid
        );
        setSelectedNameOfTo(result[0].nameofto);
        setSelectedRefMobile(result[0].refmobile);
        setSelectedAddress(result[0].address);
        setSelectedAttention(result[0].attention);
        setSelectedTakenType({
          label: result[0].takentype,
          value: result[0].takentype,
        });
        if (result[0].takentype == "Gift" || result[0].takentype == "Sample") {
          setRenderGiftSample(true);
        } else {
          setRenderGiftSample(false);
        }
        setStockAvailableBalance(parseInt(result[0].StockAvailablePcs));
        setSampleGiftPcs(parseInt(result[0].GiftSample));
        setLeftoverPcs(parseInt(result[0].LeftoverPcs));
        setBalanceAvailable(parseInt(result[0].AvailableBalance));
        setDate(result[0].DeclarationDate);
        setTotalBalanceAvailable(result[0].TotalAvailableBalance);
        setTotalTakenPcs(result[0].TotalTakenPcs);
        setData1(result[0].details);
      });
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const inputStyle = {
    width: "100%",
    height: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    ":focus": {
      border: "1px solid rgb(179, 219, 255)",
    },
  };

  const { control, errors, reset } = useForm({
    mode: "onTouched",
  });

  const loadData = () => {
    setData([]);
    const companyid = selectedCompany.value || 0;
    const buyerid = selectedBuyer.value || 0;
    const seasonid = selectedSeason.value || 0;
    const styleid = selectedStyle.value || 0;
    const color = selectedColor.label || 0;
    const size = selectedSize.label || 0;

    if (buyerid && seasonid && styleid && color && size) {
      instance
        .post(
          `sample/cancel_to_leftover_list/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(size)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
          } else {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const loadColorOptions = (companyId, buyerId, seasonId, styleId) => {
    return instance
      .post(
        `sample/cancel_to_leftover_color/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: "0", label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (companyId, buyerId, seasonId, styleId, color) => {
    return instance
      .post(
        `sample/cancel_to_leftover_size/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };

  const postAllData = () => {
    setIsDisabled(true);
    var DetailArray = [];
    data?.forEach((data) => {
      if (parseInt(data?.takenqty) > 0)
        DetailArray.push({
          id: 0,
          color: data.Color,
          size: data.Size,
          takenqty: parseInt(data.takenqty),
          active: 1,
        });
    });
    const masterData = {};
    masterData.id = Id;
    masterData.refferenceBy = parseInt(selectedUser.value) || 0;
    masterData.refmobile = selectedRefMobile || null;
    masterData.companyid = parseInt(selectedCompany.value) || 0;
    masterData.buyerid = parseInt(selectedBuyer.value) || 0;
    masterData.seasonid = parseInt(selectedSeason.value) || 0;
    masterData.styleid = parseInt(selectedStyle.value) || 0;
    masterData.gatepass = gatePass ? gatePass : "";
    masterData.date = date;
    masterData.detaildata = DetailArray;
    const master = { ...masterData, ...globalValue };

    if (
      !(
        masterData.companyid &&
        masterData.buyerid &&
        masterData.seasonid &&
        masterData.styleid &&
        masterData.date &&
        masterData.refferenceBy &&
        masterData.refmobile
      )
    ) {
      toast.error(`Please Enter All Required Fields !`);
      return;
    } else if (DetailArray.length === 0) {
      toast.error(`Details data not found !`);
      return;
    } else {
      instance
        .post("sample/CreateCancelToLeftover", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);
            loadData();
            masterById();
            setIsDisabled(false);
          } else {
            toast.error(`Data not saved`);
          }
        });
    }
  };

  var columns = [
    {
      title: "id",
      field: "id",
      hidden: true,
    },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "Stock Available Pcs",
      field: "StockAvailablePcs",
    },

    {
      title: "Second Goods/Sample",
      field: "GiftSample",
    },
    {
      title: "Leftover Pcs",
      field: "LeftoverPcs",
    },
    {
      title: "Available Balance",
      field: "AvailableBalance",
    },
    {
      title: "Taken Qty",
      field: "takenqty",
      render: (row) => {
        return (
          <input
            type="number"
            style={{ ...inputStyle1, width: "120px" }}
            value={row.takenqty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              if (parseInt(row.AvailableBalance) < parseInt(e.target.value)) {
                toast.error("Can't Take more then Available Qty");
                return;
              }
              setData(
                data.map((val) =>
                  val.sl == row.sl
                    ? { ...val, takenqty: parseInt(e.target.value) }
                    : val
                )
              );
            }}
          />
        );
      },
    },
  ];
  var columns1 = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },

    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Taken Qty",
      field: "takenqty",
    },
  ];

  const handleRowDelete = (deletedData, resolve) => {
    const masterData = {};
    masterData.id = parseInt(Id);
    masterData.refferenceBy = parseInt(selectedUser.value) || 0;
    masterData.refmobile = selectedRefMobile || null;
    masterData.companyid = parseInt(selectedCompany.value) || 0;
    masterData.buyerid = parseInt(selectedBuyer.value) || 0;
    masterData.seasonid = parseInt(selectedSeason.value) || 0;
    masterData.styleid = parseInt(selectedStyle.value) || 0;
    masterData.gatepass = gatePass ? gatePass : "";
    masterData.date = date;
    masterData.detaildata = [
      {
        id: deletedData.Id,
        color: deletedData.Color,
        size: deletedData.Size,
        takenqty: parseInt(deletedData.takenqty),
        active: 2,
      },
    ];
    const master = { ...masterData, ...globalValue };
    instance
      .post("sample/CreateCancelToLeftover", JSON.stringify(master))
      .then((res) => {
        var vMasterId = parseInt(res.data.res);
        if (parseInt(vMasterId) > 0) {
          toast.success(`Successfully Deleted`);
          masterById();
        } else {
          toast.error(`Data not Deleted`);
        }
      });
    resolve();
  };

  const handleSelectChange = (row) => {
    var total = 0;
    row.map((e) => {
      if (e.tableData.checked == true) {
        total += e.takenqty;
      }
      setTotalTakenQty(total);
    });
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Reference By:{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                width: 400,
                              }),
                            }}
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedUser({
                                  label: val.username,
                                  value: val.id,
                                })
                              )
                            }
                            value={{
                              value: selectedUser.value,
                              label: selectedUser.label,
                            }}
                          />
                        )}
                      />
                      {errors.id && (
                        <span style={{ color: "hotpink" }}>
                          {errors.id.id.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Ref Mobile:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle1}
                        name="refMobile"
                        id="refMobile"
                        value={selectedRefMobile}
                        onChange={(e) => {
                          setSelectedRefMobile(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        disabled
                        type="datetime-local"
                        style={inputStyle1}
                        name="date"
                        id="date"
                        defaultValue={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Company:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={companyOption}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                            isDisabled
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
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-7">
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
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                            isDisabled
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={season}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                              isDisabled
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Style:</label>
                    </div>
                    <div className="col-lg-7">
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
                            options={styleOption ? styleOption : []}
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
                            }}
                            isDisabled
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
                      <label className="control-label required">Color:</label>
                    </div>
                    <div className="col-lg-7">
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
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSize({ label: "", value: "" }),
                                loadSizeOptions(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  val.value
                                )
                              )
                            }
                            value={{
                              label: selectedColor.label,
                              value: selectedColor.value,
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
                    <div className="col-lg-7">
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
                            options={sizeOption ? sizeOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSize({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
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

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Gate Pass: </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="gatepass"
                        id="gatepass"
                        defaultValue={gatePass}
                        onChange={(e) => {
                          setGatePass(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-6">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <div className="row">
                      <div className="col-lg-3">
                        <div className="d-flex flex-column bg-warning">
                          <label className="control-label text-center">
                            Total Qty
                          </label>

                          <input
                            readOnly
                            type="text"
                            style={{
                              width: "100%",
                              height: "30px",
                              border: "1px solid #ced4da",
                              borderRadius: "0.25rem",
                              color: "black",
                              textAlign: "center",
                            }}
                            name="total"
                            id="total"
                            value={
                              (data.reduce((a, b) => a + b.takenqty, 0) || 0) +
                              (data1.reduce((a, b) => a + b.takenqty, 0) || 0)
                            }
                          />
                        </div>
                      </div>

                      <div className="col-lg-9">
                        <button
                          className="btn btn-info"
                          onClick={() => {
                            loadData();
                          }}
                        >
                          <i className="fa fa-search"> </i> Search
                        </button>
                        <button className="btn btn-info" onClick={backToList}>
                          <i className="fa fa-arrow-left"> </i> Back To List
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />

        {data.length > 0 && (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="Sample Cancelled List"
                  columns={columns}
                  onSelectionChange={handleSelectChange}
                  data={data}
                  icons={tableIcons}
                  options={{
                    selection: false,
                    exportButton: false,
                    exportAllData: true,
                    toolbar: true,
                    paging: false,
                    search: true,
                    headerStyle: {
                      padding: "10px",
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

                    cellStyle: {
                      padding: "0px 0px 0px 10px",
                    },
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
            <div className="d-flex justify-content-end">
              <button
                className="btn btn-success"
                onClick={(e) => postAllData()}
                disabled={isDisabled}
              >
                <i className="fa fa-floppy-o"></i> Save
              </button>
            </div>
          </div>
        )}

        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns1}
                title="Left Over List"
                icons={tableIcons}
                data={data1}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  paging: false,
                  search: true,
                  headerStyle: {
                    padding: "10px",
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
                  cellStyle: {
                    padding: "0px 0px 0px 10px",
                  },
                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      handleRowDelete(deleteData, resolve);
                    }),
                }}
              />
            </Grid>
          </Grid>
        </div>

        <ToastLoad />
      </div>
    </>
  );
}
export default SampleCancelToLeftoverEdit;
