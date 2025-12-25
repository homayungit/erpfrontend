import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
//import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function BundleStickerIssueAppView() {
  debugger;
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const animatedComponents = makeAnimated();

  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const { Id } = useParams();

  const [masterId, setMasterId] = useState(null);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [detailsData, setdetailsData] = useState(false);

  const globalValue = useContext(GlobalValue);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  /* set single value 
    const [cutno, setCutNo] = useState(null);
     const [cutdate, setdate] = useState(null);*/

  useEffect(() => {
    //loadBuyerOptions();
    loadPart();
    GetMasterByID();
  }, [Id]);

  const GetMasterByID = async () => {
    instance
      .post(
        `CutBundleStickerIssue/get_cut_bundle_sticker_issue_master_by_id/${Id}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setMasterId(result[0].id);
        /*setCutNo(result[0].cutno);
            setdate(result[0].cutdate);*/
        setSelectedBuyer({
          label: result[0].buyername,
          value: result[0].buyerid,
        });
        setSelectedSeason({
          label: result[0].seasonname,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].stylename,
          value: result[0].styleid,
        });
        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });
        setSelectedOp({ label: result[0].pono, value: result[0].pono });
        setSelectedColor({
          label: result[0].colorname,
          value: result[0].colorname,
        });
        setSelectedSize({
          label: result[0].sizename,
          value: result[0].sizename,
        });

        setData(result[0].details);
        setDetailData(result[0].details);
      });
  };

  const loadBuyerOptions = () => {
    return instance
      .post(
        `Planning_unit/get_buyer_by_incharge/${encodeURIComponent(
          globalValue.userid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  /*Dataload detail droupdown list*/
  const [partData, setPartData] = useState([]);
  //const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const loadPart = () => {
    return instance
      .post(`CutBundleStickerIssue/get_cut_bundle_part`)
      .then((res) => {
        var ParseData = res.data.res;
        setPartData(ParseData);
      });
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var buyer = selectedBuyer.value;
    var season = season;

    return instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
  };

  const handleChangeOperation = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;

    return instance
      .post(
        `ppc_linewise_output/get_order_po/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setPOOption(res.data.res);
      });
  };

  const [poOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);

  const [selectedOp, setSelectedOp] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const handleChangePo = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var operation = selectedOperation.label;
    var po = val;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `CutBundleStickerIssue/get_cut_bundle_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(po)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const [sizeOption, setSizeOption] = useState(null);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const handleChangeColor = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var operation = selectedOperation.label;

    var styleid = selectedOp.map(function (item) {
      return item["label"];
    });
    var po = styleid.toString();

    var color = val;

    setSelectedSize({ label: "", value: "" });
    setSizeOption(null);
    return instance
      .post(
        `CutBundleStickerIssue/get_cut_bundle_size/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(
          po
        )}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };

  /*Detail Table*/
  var columns = [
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
      title: "Part Name",
      field: "partid",
      cellStyle: {
        width: 250,
        minWidth: 250,
      },
      headerStyle: {
        width: 250,
        minWidth: 250,
      },
      editComponent: (props) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            //debugger
            defaultValue={{
              value: 0,
              label: props.rowData.partid ? props.rowData.partid : "",
            }}
            value={{
              value: 0,
              label: props.rowData.partid ? props.rowData.partid : "",
            }}
            options={partData ? partData : null}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e, value) => {
              if (e) {
                e.preventDefault();
                props.onChange(
                  e.target.value === 0 ? e.target.innerText : e.target.value
                );
                var Sdata = { ...props.rowData };
                var partid =
                  e.target.value === 0 ? e.target.innerText : e.target.value;
                Sdata.partid = partid === undefined ? null : partid;
                props.onRowDataChange(Sdata);
              }
              console.clear();
            }}
            onInputChange={(e, value) => {
              var Sdata = { ...props.rowData };
              var oper = value;
              props.rowData.partid = oper;
              // console.log(value);
            }}
            style={{ width: 330 }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" />
            )}
          />
        );
      },
    },
    {
      title: "Quantity",
      field: "totalquantity",

      editComponent: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={
              props.rowData.totalquantity
                ? props.rowData.totalquantity
                : props.totalquantity
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.remarks ? props.rowData.remarks : props.remarks
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];

  /*Total Row Add*/
  const [rowNumber, setRowNumber] = useState();

  const generateRow = () => {
    const arr = data.length > 0 ? [...data] : [];

    const len = arr.length;
    for (var i = 0; i < rowNumber; i++) {
      arr.push({ SL: 0, partid: "", totalquantity: "", remarks: "" });
    }
    setData((data) => [...arr]);
  };

  /*Only one row add*/
  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  const handleRowAdd = (newData, resolve) => {
    let errorList = [];
    if (
      newData.partid === "" ||
      newData.partid === "undefined" ||
      newData.partid === undefined
    ) {
      errorList.push("Please Enter Part Name");
    }

    if (
      newData.totalquantity === "" ||
      newData.totalquantity === "undefined" ||
      newData.totalquantity === undefined
    ) {
      errorList.push("Please Enter Quantity");
    }

    if (errorList.length < 1) {
      setData([...data, newData]);
      resolve();
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };

  /*One row save*/
  const handleRowUpdate = (newData, oldData, resolve) => {
    let errorList = [];
    if (
      newData.partid === "" ||
      newData.partid === "undefined" ||
      newData.partid === undefined
    ) {
      errorList.push("Please Enter Part Name");
    }

    if (
      newData.totalquantity === "" ||
      newData.totalquantity === "undefined" ||
      newData.totalquantity === undefined
    ) {
      errorList.push("Please Enter Quantity");
    }

    if (errorList.length < 1) {
      const dataUpdate = [...data];
      const index = oldData.tableData.id;
      dataUpdate[index] = newData;
      setData([...dataUpdate]);
      setDetailData([...data, newData]);
      resolve();
    } else {
      toast.error(...errorList);
      // setErrorMessages(errorList);
      // setIserror(true);
      // resolve();
    }
  };

  debugger;
  const handleRowDelete = (deletedData, resolve) => {
    // checkDetailsData();

    const masterData = {};
    masterData.id = masterId;

    const master = { ...masterData, ...globalValue };
    const details = { ...deletedData, ...globalValue };

    instance
      .post(
        "CutBundleStickerIssue/DeleteDetails",
        JSON.stringify({
          id: deletedData.id,
          mid: masterId,
          partid: deletedData.partid,
          totalquantity: deletedData.totalquantity,
          remarks: deletedData.remarks,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
          // active: 1,
          // isapproved: 0,
        })
      )
      .then((res) => {
        debugger;
        const dataDelete = [...data];
        const index = deletedData.tableData.id;
        dataDelete.splice(index, 1);
        toast.success("Successfully Deleted");
        setData(dataDelete);

        resolve();
      });
  };

  /*Master and Details data save*/
  const postAllData = () => {
    checkDetailsData();

    const masterData = {};
    masterData.id = masterId;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.operation = selectedOperation.label;
    masterData.pono = selectedOp.label;
    masterData.colorname = selectedColor.label;
    masterData.sizename = selectedSize.label;

    /*masterData.length =  length;    
    masterData.active = 1;
    masterData.isapproved = 0;*/

    console.log("Master Data" + masterData);

    console.log("Details" + data);

    const master = { ...masterData, ...globalValue };
    const details = { ...data, ...globalValue };

    // if(checkMasterData()){

    instance
      .post("CutBundleStickerIssue/CreateUpdateMaster", JSON.stringify(master))
      .then((res) => {
        setMasterId(parseInt(res.data.res));
        var Master = parseInt(res.data.res);
        if (Master > 0) {
          if (data.length > 0) {
            data.forEach((data) => {
              if (data.partid && data.totalquantity) {
                instance
                  .post(
                    "CutBundleStickerIssue/CreateUpdateDetails",
                    JSON.stringify({
                      id: data.id,
                      mid: masterId,
                      partid: data.partid,
                      totalquantity: data.totalquantity,
                      remarks: data.remarks,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                      // active: 1,
                      // isapproved: 0,
                    })
                  )
                  .then((res) => {
                    //toast.success(`Successfully Saved Details!!!`)
                  });
              }
            });
          } else {
            toast.error(`Details data not found`);
          }
        }

        if (res.data.res === "Duplicate found") {
          toast.error("Duplicate Found");
        } else {
          resetForm();
          toast.success(`Successfully Saved!!!`);
        }
      });
    // }else{
    //     toast.error("Master data not saved" );
    // }
  };

  const checkMasterData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.label &&
      selectedOp.length > 0 &&
      selectedColor.label &&
      selectedSize.label
    ) {
      return true;
    } else {
      return false;
    }
  };

  const checkDetailsData = () => {
    if (data.length > 0) {
      data.forEach((data) => {
        if (data.partid && data.totalquantity && data.remarks) {
          setdetailsData(true);
        } else {
          setdetailsData(false);
        }
      });
    } else {
      setdetailsData(false);
    }
  };

  const resetForm = (e) => {
    loadBuyerOptions();

    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });

    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });

    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });

    setPOOption([]);
    setSelectedPO({ label: "", value: "" });

    setColorOption(null);
    setSelectedColor({ label: "", value: "" });

    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    setSelectedOp(null);
    setSelectedPoList(null);
    setSelectedPoList({ label: "", value: "" });
    setSelectedPoNameList(null);
    setSelectedPoNameList({ label: "", value: "" });

    setMasterId(null);

    setData([]);
    setDetailData([]);

    setRowNumber("");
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
            <div className="form-row pt-2">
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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setSeason(null);
                            setSelectedSeason({ label: "", value: "" });

                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });

                            setOperationValue(null);
                            setSelectedOperation({ label: "", value: "" });

                            setPOOption([]);
                            setSelectedPO({ label: "", value: "" });

                            setColorOption(null);
                            setSelectedColor({ label: "", value: "" });

                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });

                            setSelectedOp(null);
                            setSelectedPoList(null);
                            setSelectedPoList({ label: "", value: "" });
                            setSelectedPoNameList(null);
                            setSelectedPoNameList({ label: "", value: "" });

                            setMasterId(null);

                            setData([]);

                            setRowNumber("");
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          isDisabled
                        />
                      )}
                      name="buyerid"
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
                        name="seasonid"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);

                              setStyleOption(null);
                              setSelectedStyle({ label: "", value: "" });

                              setOperationValue(null);
                              setSelectedOperation({ label: "", value: "" });

                              setPOOption([]);
                              setSelectedPO({ label: "", value: "" });

                              setColorOption(null);
                              setSelectedColor({ label: "", value: "" });

                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });

                              setSelectedOp(null);
                              setSelectedPoList(null);
                              setSelectedPoList({ label: "", value: "" });
                              setSelectedPoNameList(null);
                              setSelectedPoNameList({ label: "", value: "" });

                              setMasterId(null);

                              setData([]);

                              setRowNumber("");
                            }}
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="styleid"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeStyle(e.value);

                              setOperationValue(null);
                              setSelectedOperation({ label: "", value: "" });

                              setPOOption([]);
                              setSelectedPO({ label: "", value: "" });

                              setColorOption(null);
                              setSelectedColor({ label: "", value: "" });

                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });

                              setSelectedOp(null);
                              setSelectedPoList(null);
                              setSelectedPoList({ label: "", value: "" });
                              setSelectedPoNameList(null);
                              setSelectedPoNameList({ label: "", value: "" });

                              setMasterId(null);

                              setData([]);

                              setRowNumber("");
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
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
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="operation"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              setPOOption([]),
                              setSelectedPO({ label: "", value: "" }),

                              setColorOption(null),
                              setSelectedColor({ label: "", value: "" }),

                              setSizeOption([]),
                              setSelectedSize({ label: "", value: "" }),

                              setSelectedOp(null),
                              setSelectedPoList(null),
                              setSelectedPoList({ label: "", value: "" }),
                              setSelectedPoNameList(null),
                              setSelectedPoNameList({ label: "", value: "" }),

                              setMasterId(null),

                              setData([]),

                              setRowNumber("")
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                          isDisabled
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      PO:
                    </label>
                    <div className="col-md-7">
                      <Controller
                        control={control}
                        name="pono"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={poOption ? poOption : []}
                            value={selectedOp}
                            components={animatedComponents}
                            style={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            //styles={{ clearIndicator: ClearIndicatorStyles }}
                            onChange={(e) => {
                              if (e) {
                                setSelectedPoNameList(null);
                                setSelectedOp(e);
                                var styleid = e.map(function (item) {
                                  return item["label"];
                                });
                                var styleGrp = styleid.toString();
                                setSelectedPoList(styleGrp);

                                handleChangePo(styleGrp);

                                setColorOption(null);
                                setSelectedColor({ label: "", value: "" });

                                setSizeOption([]);
                                setSelectedSize({ label: "", value: "" });

                                setRowNumber("");
                              } else {
                                setSelectedOp([]);

                                setColorOption(null);
                                setSelectedColor({ label: "", value: "" });

                                setSizeOption([]);
                                setSelectedSize({ label: "", value: "" });

                                setRowNumber("");
                              }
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
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="colorname"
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              }),

                              handleChangeColor(val.label),

                              setData([]),

                              setRowNumber("")
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.value : "",
                          }}
                          isDisabled
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Size:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="sizename"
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
                          getOptionValue={(e) => e.label}
                          options={sizeOption ? sizeOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedSize({
                                label: val.label,
                                value: val.label,
                              }),

                              setRowNumber(""),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedSize ? selectedSize.label : "",
                            value: selectedSize ? selectedSize.value : "",
                          }}
                          isDisabled
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label">
                                            Row Number:
                                        </label>
                                        <div className="col-md-4">
                                            <input
                                                type="number"
                                                style={inputStyle}
                                                name="rowNumber"
                                                //min="0"
                                                //style="text-align: right"
                                                placeholder="0"                                                
                                                step="0.01"
                                                value={rowNumber}
                                                ref={register({ required: true })}
                                                onChange={(e) => {
                                                    setRowNumber(e.target.value)
                                                }}
                                            /><span></span>
                                        </div>
                                     
                                        <button
                                            type="button"
                                            style={{ fontSize: "12px", height: "30px" }}
                                            className="btn btn-info btn-md"
                                            onClick={generateRow}
                                            data-toggle="tooltip"
                                            data-placement="Add Node After"
                                            title="Add Node After"
                                        // disabled={disableValue}
                                        >
                                            <i className="fa fa-plus-square"> </i> Add
                                        </button>
                                    </div>
                                </div>
                            </div>                              */}
            </div>
          </div>
        </div>
      </div>

      <div>
        <Grid container spacing={1}>
          <Grid item xs={8.82}>
            <MaterialTable
              columns={columns}
              title="Cutting Bundle Sticker Requisition Create Details"
              icons={tableIcons}
              data={data}
              style={{
                whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
              // localization={{
              //     toolbar: {
              //         exportCSVName: "Export Excel",
              //         exportPDFName: "Export PDF",
              //     },
              // }}
              options={{
                // exportButton: true,
                // exportAllData: true,
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  fontSize: "13px",
                },
                maxBodyHeight: 400,
                actionsColumnIndex: -1,
                addRowPosition: "last",
                overflowY: "scroll",
              }}

              // editable={{
              //     onRowAdd: newData =>
              //         new Promise((resolve, reject) => {
              //             setTimeout(() => {
              //                 handleRowAdd(newData, resolve)
              //             }, 10)
              //         }),
              //     onRowUpdate: (newData, oldData) =>
              //         new Promise((resolve, reject) => {
              //             setTimeout(() => {
              //                 handleRowUpdate(newData, oldData, resolve);
              //                  resolve();
              //             }, 10)
              //         }),
              //     onRowDelete: (deleteData) =>
              //     new Promise((resolve, reject) => {
              //         setTimeout(() => {
              //             handleRowDelete(deleteData, resolve);
              //              resolve();
              //         }, 10)
              //     }),
              // }}
            />
          </Grid>
        </Grid>

        <div className="form-row">
          <div className="form-group col-md-9">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              {/* <button
                                        className="btn btn-primary"
                                        onClick={postAllData}
                                        //disabled={masterId}
                                    > <i className="fa fa-floppy-o "></i>
                                        Submit
                                    </button>
                                    <button                                      
                                        className="btn btn-danger"
                                        onClick={resetForm}
                                    >
                                       <i className="fa fa-repeat"> </i> Reset
                                    </button> */}
              <button
                type="button"
                className="btn btn-info"
                onClick={backToList}
                data-toggle="tooltip"
                data-placement="Back"
                title="Close"
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default BundleStickerIssueAppView;
