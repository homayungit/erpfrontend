import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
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
import { element } from "prop-types";
import "./CustomStyle.css";
import LoaderBar from "src/reusable/LoaderBar";
import { CommonBaseURL } from "src/axios/CommonURL";
// require("./styles2.css");

function LaywiseCuttingEdit() {
  const nodeRef = useRef(null);
  const history = useHistory();
  const { Id } = useParams();

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "15px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    textAlign: "Center",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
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

  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [patternNumber, setPatternNumber] = useState("");
  const [total, setTotal] = useState(0);

  const [masterId, setMasterId] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [layMarker, setLayMarker] = useState([]);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [poOption, setpoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  // const [data, setData] = useState([]);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [inspectionData, setInspectionData] = useState([]);

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(null);
  // const [cutdate, setdate] = useState(null);
  const [cutDate, setCutDate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(null);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);
  const [markerNo, setMarkerNo] = useState(null);
  const [markerDate, setMarkerDate] = useState(null);
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [rowNumber, setRowNumber] = useState(0);
  const [markerName, setMarkerName] = useState(null);
  const [operationValue, setOperationValue] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [cuttingNo, setcuttingNo] = useState(null);
  const [fabricItemOption, fabricItemValue] = useState(null);
  const [selectedfabricItem, setSelectefabricItem] = useState({
    label: "",
    value: "",
  });
  const [fabricColorOption, fabricColorValue] = useState(null);
  const [selectedfabricColor, setSelectefabricColor] = useState([]);
  const [selectedfabricColorList, setSelectedfabricColorList] = useState(null);
  const [selectedfabricColorNameList, setSelectedfabricColorNameList] =
    useState(null);

  const [numberOfParts, setNumberOfParts] = useState(null);
  //const [tableNo, setCutBy] = useState(null);

  const [shadeColorOption, setShadeColorOption] = useState(null);
  const [selectedShadeColor, setSelectedShadeColor] = useState({
    label: "",
    value: "",
  });

  const [rollQROption, setRollQROption] = useState(null);
  const [selectedRollQR, setSelectedRollQR] = useState({
    label: "",
    value: "",
  });
  const [rollDetails, setRollDetails] = useState([]);

  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [isFinal, setIsFinal] = useState(0);

  //Details Fileds
  const [rollNo, setRollNo] = useState(null);
  const [shadeNo, setShadeNo] = useState(null);
  const [consignment, setConsignment] = useState(null);

  const [shinkage, setShinkage] = useState(null);
  const [rollQty, setRollQty] = useState(null);
  const [layer, setLayer] = useState(null);
  const [totalLay, setTotalLay] = useState(0);
  const [totalUsedQty, setTotalUsedQty] = useState(null);
  const [cutPc, setCutPc] = useState(0);
  const [short, setShort] = useState(0);
  const [remarks, setRemarks] = useState(null);
  const [refresh, setRefresh] = React.useState(0);

  const [markerStatusName, setMarkerStatusName] = React.useState();
  const [fabricConstruction, setFabricConstruction] = React.useState();
  const [shadeGroup, setShadeGroup] = React.useState();
  const [plannedQty, setPlannedQty] = React.useState(0);
  const [cuttingStatus, setCuttingStatus] = useState("");
  const forceUpdate = () => setRefresh((prev) => prev + 1);

  const [cuttingTypeOption] = useState([
    {
      label: "Manual Cutting",
      value: "Manual Cutting",
    },
    {
      label: "Automatic Cutting",
      value: "Automatic Cutting",
    },
  ]);
  const [selectedCuttingType, setSelectedCuttingType] = useState({
    label: "",
    value: "",
  });

  const [spreadingOption] = useState([
    {
      label: "Manual Spreading",
      value: "Manual Spreading",
    },
    {
      label: "Automatic Spreading",
      value: "Automatic Spreading",
    },
  ]);
  const [selectedSpreadingType, setSelectedSpreadingType] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    GetMasterByID();
    loadFabricColor();
    loadLayerInspectionDetails();
  }, [Id]);

  const handleCuttingTypeChange = (e) => {
    setCuttingStatus(e.target.value);
  };

  const loadLayerInspectionDetails = () => {
    debugger;
    return instance
      .post(
        `cutinspection/get_layer_spreading_inspection_data/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setInspectionData(result);
        }
      });
  };

  const loadFabricColor = () => {
    //debugger
    return instance
      .post(
        `CutBundleStickerIssue/get_lay_cut_fabric_color/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => setShadeColorOption(res.data.res));
  };

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(
        `Laycutting/get_cut_laywise_cutting_master_by_id/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        console.log(res.data);
        setMasterId(result[0].id);
        setCutNo(result[0].cutno);
        setCutDate(result[0].cutdate);
        settableNo(result[0].tableno);
        setIsFinal(result[0].isMainFabric);
        setStartTime((result[0].startTime = null ? null : result[0].startTime));

        setEndTime((result[0].endTime = null ? null : result[0].endTime));
        setCutBy(result[0].cutBy);
        setWidth(result[0].width);
        setLength(result[0].length);
        setLayQty(result[0].layqty);
        setSelecteCompany({
          label: result[0].companyName,
          value: result[0].companyid,
        });
        setSelecteFloor({
          label: result[0].floorName,
          value: result[0].floorid,
        });
        setSelecteYear({ label: result[0].yearname, value: result[0].year });
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedSeason({
          label: result[0].seasonName,
          value: result[0].seasonid,
        });
        setSelectedStyle({
          label: result[0].styleName,
          value: result[0].styleid,
        });
        setSelectedOperation({
          label: result[0].operation,
          value: result[0].operation,
        });
        setSelectedCuttingType({
          label: result[0].cuttingType,
          value: result[0].cuttingType,
        });
        setSelectedSpreadingType({
          label: result[0].spreadingType,
          value: result[0].spreadingType,
        });

        setCuttingStatus(result[0].CuttingInspectionStatus);

        setPatternNumber(result[0].patternNumber);
        setSelectedPo({ label: result[0].po, value: result[0].po });
        setSelectedColor({ label: result[0].color, value: result[0].color });
        //  setData(result[0].details);
        setDetailData(result[0].details);
        setSizeOption(result[0].ratio);
        setMarkerNo(result[0].ratio[0].markerno);
        setMarkerDate(result[0].ratio[0].markerDate);
        setmMrkerBy(result[0].ratio[0].by);
        setEfficiency(result[0].ratio[0].effeciency);
        setMarkerNote(result[0].ratio[0].note);
        setLayMarker(result[0].Markerratio[0]);
        setMarkerName(
          result[0].Markerratio[0] ? result[0].Markerratio[0].markername : ""
        );
        setNumberOfParts(
          result[0].Markerratio[0] ? result[0].Markerratio[0].numberofparts : ""
        );
        setSelectefabricItem({
          label: result[0].fabricItem,
          value: result[0].fabricItem,
        });
        setSelectefabricColor({
          label: result[0].fabricColor,
          value: result[0].fabricColor,
        });
        setcuttingNo(result[0].cuttingNo);

        setMarkerStatusName(result[0].MarkerStatusName);
        setFabricConstruction(result[0].FabricConstruction);
        setShadeGroup(result[0].ShadeGroup);
        setPlannedQty(result[0].PlannedQty);

        console.log("Lay Marer" + layMarker);
        var tt = 0;
        result[0].ratio.map(function (e) {
          tt += parseInt(e.ratio);
        });
        setTotal(tt);

        var totalLayQty = 0;
        if (result[0].details.length > 0) {
          for (var i = 0; i < result[0].details.length; i++) {
            totalLayQty = totalLayQty + result[0].details[i].LayQty;
            result[0].details[i].TtlLay = totalLayQty;
          }

          setData(result[0].details);
        }

        downloadFiles(Id);
      });
  };

  const downloadFiles = (LayMasterId) => {
    return instance
      .post(
        `cutinspection/DownloadAllFilesFromFtpServer/${encodeURIComponent(
          LayMasterId
        )}`
      )
      .then((res) => {
        console.log("File Downloaded");
      });
  };

  const postAllData = () => {
    debugger;

    const formData = new FormData();

    const validRows = inspectionData.filter(
      (row) =>
        parseInt(row.ok) > 0 ||
        parseInt(row.notok) > 0 ||
        parseInt(row.corrected) > 0
    );

    validRows.forEach((row, index) => {
      // attach metadata
      formData.append(`masterData[${index}].layproductmstid`, Id);
      formData.append(`masterData[${index}].defectid`, row.defectid);
      formData.append(`masterData[${index}].inspectionid`, row.inspectionid);
      formData.append(`masterData[${index}].ok`, row.ok);
      formData.append(`masterData[${index}].notok`, row.notok);
      formData.append(`masterData[${index}].corrected`, row.corrected);
      formData.append(`masterData[${index}].remarks`, row.remarks);
      formData.append(`masterData[${index}].cuttingstatus`, cuttingStatus);
      formData.append(`masterData[${index}].active`, 1);
      formData.append(`masterData[${index}].ssogno`, 0);
      if (row._file) {
        formData.append(`masterData[${index}].file`, row._file);
      }
      formData.append(`masterData[${index}].fileurl`, row.FileUrl || ""); // original file name
      formData.append(`masterData[${index}].userid`, globalValue.userid);
      formData.append(`masterData[${index}].adloginid`, globalValue.adloginid);
    });

    if (parseInt(cuttingStatus) > 0) {
      if ([...formData.entries()].length > 0) {
        instance
          .post("cutinspection/AddUpdateSpreadingInspection", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          })
          .then((res) => {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              backToList();
            }, 1000);
          });
      } else {
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please select all required filed`);
    }
  };

  var columns = [
    {
      title: "SL",
      field: "id",
      filtering: false,
      width: "10px",
      headerStyle: {
        paddingLeft: "10px",
        fontSize: "15px",
      },
      cellStyle: {
        paddingLeft: "10px",
      },
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Defect Name",
      field: "defect",
      width: "400px",
      headerStyle: {
        fontSize: "15px",
      },
      filtering: true,
    },
    {
      title: "OK",
      field: "ok",
      filtering: true,
      cellStyle: { textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        fontSize: "15px",
        paddingLeft: "20px",
      },
      render: (rowData) => (
        <input
          style={{
            ...inputStyle1,
            accentColor: "green",
            cursor: "pointer",
            width: "18px",
            height: "18px",
          }}
          type="checkbox"
          checked={rowData.ok == 1}
          onChange={(e) => {
            const checked = e.target.checked ? 1 : 0;
            rowData.ok = checked;
            rowData.notok = 0;
            rowData.corrected = 0;
            setInspectionData([...inspectionData]); // trigger re-render
          }}
        />
      ),
    },
    {
      title: "Not Ok",
      field: "notok",
      filtering: true,
      cellStyle: { textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        fontSize: "15px",
        paddingLeft: "25px",
      },
      render: (rowData) => (
        <input
          style={{
            ...inputStyle1,
            accentColor: "green",
            cursor: "pointer",
            width: "18px",
            height: "18px",
          }}
          type="checkbox"
          checked={rowData.notok == 1}
          onChange={(e) => {
            const checked = e.target.checked ? 1 : 0;
            rowData.notok = checked;
            rowData.ok = 0;
            rowData.corrected = 0;
            setInspectionData([...inspectionData]);
          }}
        />
      ),
    },
    {
      title: "Not Applicable",
      field: "corrected",
      filtering: true,
      cellStyle: { textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        fontSize: "15px",
        paddingLeft: "25px",
      },
      render: (rowData) => (
        <input
          style={{
            ...inputStyle1,
            accentColor: "green",
            cursor: "pointer",
            width: "18px",
            height: "18px",
          }}
          type="checkbox"
          checked={rowData.corrected == 1}
          onChange={(e) => {
            const checked = e.target.checked ? 1 : 0;
            rowData.corrected = checked;
            rowData.ok = 0;
            rowData.notok = 0;
            setInspectionData([...inspectionData]);
          }}
        />
      ),
    },

    {
      title: "Remarks",
      field: "remarks",
      width: "200px",
      headerStyle: {
        fontSize: "15px",
      },
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            id="myInput100"
            defaultValue={props.remarks}
            key={props.remarks}
            onChange={(e) => {
              props.remarks = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Upload File",
      field: "FileUrl",
      headerStyle: {
        fontSize: "15px",
        paddingLeft: "30px",
      },
      filtering: false,
      width: "250px",
      render: (rowData) => {
        const handleFileChange = (e) => {
          const file = e.target.files[0];
          if (file) {
            rowData.isChanged = 1;
            rowData._file = file;
            rowData.FileUrl = file.name;
            rowData.FilePreviewUrl = URL.createObjectURL(file);
            forceUpdate();
          }
        };

        return (
          <div>
            <input
              type="file"
              style={{ display: "none", marginLeft: "30px" }}
              id={`fileInput-${rowData.tableData.id}`}
              onChange={handleFileChange}
            />

            <label
              htmlFor={`fileInput-${rowData.tableData.id}`}
              style={{
                textAlign: "left",
                background: "#007bff",
                color: "#fff",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
                marginLeft: "30px",
              }}
            >
              Upload
            </label>

            {/* Show preview if user uploaded a new file */}
            {rowData.isChanged === 1 && rowData.FilePreviewUrl && (
              <a
                href={rowData.FilePreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
              >
                View
              </a>
            )}

            {/* Show existing file if no new file is uploaded */}
            {(!rowData.isChanged || rowData.isChanged === 0) &&
              rowData.FileUrl && (
                <a
                  href={`${CommonBaseURL}Cutting_SpreadingDefect/${rowData.FileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    marginLeft: "12px",
                    color: "blue",
                    cursor: "pointer",
                  }}
                >
                  View
                </a>
              )}
          </div>
        );
      },
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="card-body">
            <div className="form-row">
              <div className=" col-md-3">
                <div className="form-horizontal">
                  <div className="row ">
                    <label className="col-md-4 control-label">
                      Cutting Date:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="date"
                        style={inputStyle}
                        name="cutDate"
                        id="cutDate"
                        value={cutDate ? cutDate : ""}
                        onChange={(e) => {
                          setCutDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Cutting No:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="cuttingNo"
                        min="0"
                        step="0.01"
                        value={cuttingNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setcuttingNo(e.target.value);
                        }}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Company: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="cutno"
                      disabled
                      defaultValue={selectedCompany?.label}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Floor: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="cutno"
                      disabled
                      defaultValue={selectedFloor?.label}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Buyer: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="cutno"
                      disabled
                      defaultValue={selectedBuyer?.label}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label"> Season: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="cutno"
                      disabled
                      defaultValue={selectedSeason?.label}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="cutno"
                      disabled
                      defaultValue={selectedStyle?.label}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="cutno"
                      disabled
                      defaultValue={selectedColor?.label}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Cutting Lay QTY:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Marker Width:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={width}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Marker Length:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={layMarker.Length}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Fabric Item:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={selectedfabricItem?.label}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Fabric Construction:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={fabricConstruction}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Plan Qty:</label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        // defaultValue={plannedQty}
                        value={plannedQty}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Marker Type:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={markerStatusName}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Shade Group:
                    </label>
                    <div className="col-md-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={shadeGroup}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      type="button"
                      className="btn btn-info"
                      onClick={backToList}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {sizeOption && (
        <div
          className="card-body"
          style={{
            backgroundColor: "rgb(149 148 142 / 45%)",
            paddingTop: "10px",
          }}
        >
          <div
            className="row col-md-12"
            style={{
              width: "100%",
              height: "100%",
              overflow: "auto",
              paddingTop: "0px",
              paddingBottom: "0px",
            }}
          >
            <div className="col-md-12">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr style={{ textAlign: "center" }}>
                    <td
                      style={{
                        fontSize: "12px",
                        verticalAlign: "middle",
                        textAlign: "center",
                        paddingTop: "0px",
                        paddingBottom: "0px",
                        height: "20px",
                      }}
                    >
                      Size:
                    </td>
                    {sizeOption &&
                      sizeOption.map((element, idx) => (
                        <th
                          key={idx + 1}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "rgb(85 118 218 / 86%)",
                            color: "white",
                          }}
                        >
                          {/* <h5>
                            {" "}
                            <b>{element.size}</b>
                          </h5> */}
                          <b style={{ fontSize: "12px" }}>{element.size}</b>
                        </th>
                      ))}
                    <td
                      style={{
                        fontSize: "15px",
                        verticalAlign: "middle",
                        textAlign: "center",
                      }}
                    >
                      Total
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ textAlign: "center" }}>
                    <td
                      style={{
                        padding: "2px 4px",
                        height: "20px",
                        fontSize: "12px",
                        textAlign: "center",
                        verticalAlign: "middle",
                      }}
                    >
                      SL:
                    </td>

                    {sizeOption &&
                      sizeOption.map((element, idx) => (
                        <>
                          <td
                            key={idx + 9}
                            style={{
                              padding: "2px 4px",
                              height: "20px",
                              fontSize: "12px",
                              textAlign: "center",
                              verticalAlign: "middle",
                            }}
                          >
                            <input
                              readOnly
                              style={inputStyle}
                              name="serial"
                              type="number"
                              defaultValue={element.serial}
                            />
                          </td>
                        </>
                      ))}
                    <span
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                      }}
                    >
                      {" "}
                      {""}
                    </span>
                  </tr>
                  <tr style={{ textAlign: "center" }}>
                    <td
                      style={{
                        padding: "2px 4px",
                        height: "20px",
                        fontSize: "12px",
                        textAlign: "center",
                        verticalAlign: "middle",
                      }}
                    >
                      Ratio:
                    </td>
                    {sizeOption &&
                      sizeOption.map((element, idx) => (
                        <>
                          <td
                            key={idx + 9}
                            style={{
                              padding: "2px 4px",
                              height: "20px",
                              fontSize: "12px",
                              textAlign: "center",
                              verticalAlign: "middle",
                            }}
                          >
                            <input
                              readOnly
                              style={inputStyle}
                              name="ratio"
                              type="number"
                              defaultValue={element.ratio}
                            />
                          </td>
                        </>
                      ))}
                    <td
                      style={{
                        padding: "2px 4px",
                        height: "20px",
                        fontSize: "12px",
                        textAlign: "center",
                        verticalAlign: "middle",
                      }}
                    >
                      {total}
                    </td>
                  </tr>
                  <tr style={{ textAlign: "center" }}>
                    <td
                      style={{
                        padding: "2px 4px",
                        height: "20px",
                        fontSize: "12px",
                        textAlign: "center",
                        verticalAlign: "middle",
                      }}
                    >
                      Total:
                    </td>
                    {sizeOption &&
                      sizeOption.map((element, idx) => (
                        <>
                          <td
                            key={idx + 9}
                            style={{
                              padding: "2px 4px",
                              height: "20px",
                              fontSize: "12px",
                              textAlign: "center",
                              verticalAlign: "middle",
                            }}
                          >
                            <input
                              readOnly
                              style={inputStyle}
                              name="ratio"
                              type="number"
                              defaultValue={element.ratio * layQty}
                            />
                          </td>
                        </>
                      ))}
                    <td
                      style={{
                        padding: "2px 4px",
                        height: "20px",
                        fontSize: "12px",
                        textAlign: "center",
                        verticalAlign: "middle",
                      }}
                    >
                      {total * layQty}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {inspectionData.length > 0 ? (
        <div style={{ paddingTop: "5px" }}>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title=""
                nodeRef={nodeRef}
                columns={columns}
                data={inspectionData}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  toolbar: false,
                  filtering: false,
                  selection: false,

                  paging: false,

                  headerStyle: {
                    height: "20px",
                    padding: "0px",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  cellStyle: {
                    padding: "0px",
                    position: "sticky",
                    color: "#000000",
                    height: 10,
                    fontWeight: "boalder",
                  },
                  rowStyle: {
                    padding: "0px",
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },

                  width: "600px",
                  maxBodyHeight: "600px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>

          <div className="form-row">
            <div className="form-group col-md-8"></div>
            <div className="form-group col-md-3">
              <div
                className="row"
                style={{ marginTop: "15px", marginLeft: "50px" }}
              >
                <div className="col-lg-5 text-right">
                  <label
                    className="control-label required"
                    style={{ fontWeight: "bold" }}
                  >
                    Ready for Cutting:
                  </label>
                </div>
                <div className="col-lg-7">
                  <input
                    type="radio"
                    value="1"
                    checked={cuttingStatus === "1"}
                    onChange={handleCuttingTypeChange}
                    style={{ transform: "scale(1.2)", marginRight: "2px" }}
                  />{" "}
                  <span
                    style={{
                      color: "#ED06ED",
                      fontWeight: "bold",
                      fontSize: "15px",
                    }}
                  >
                    Yes
                  </span>
                  <input
                    style={{
                      marginLeft: "8px",
                      color: "blue",
                      transform: "scale(1.2)",
                    }}
                    type="radio"
                    value="2"
                    checked={cuttingStatus === "2"}
                    onChange={handleCuttingTypeChange}
                  />{" "}
                  <span
                    style={{
                      color: "blue",
                      fontWeight: "bold",
                      fontSize: "15px",
                      marginRight: "4px",
                    }}
                  >
                    No
                  </span>
                </div>
              </div>
            </div>
            <div className="form-group col-md-1">
              <div className="form-row justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    style={{ borderRadius: "4px" }}
                    onClick={(e) => {
                      postAllData();
                    }}
                    // disabled={disableBtn}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <LoaderBar />
      )}
    </>
  );
}
export default LaywiseCuttingEdit;
