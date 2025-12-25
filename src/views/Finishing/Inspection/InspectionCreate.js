import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import {
  BulkDataToStringFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import ImageBaseURL from "src/axios/ImageUrl";
import ReportBaseURL from "src/axios/ReportUrl";

function InspectionCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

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
    reset();
    window.close();
  };

  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [masterId, setMasterId] = useState();
  const [inspectionDate, setInspectionDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);
  const [inspectionBy, setInspectionBy] = useState("");
  const [preInspectionStatusOption, setPreInspectionStatusOption] = useState([
    { label: "Pass", value: 1 },
    { label: "Fail", value: 2 },
  ]);
  const [inspectionStatusOption, setInspectionStatusOption] = useState([
    { label: "Pass", value: 1 },
    { label: "Fail", value: 2 },
    { label: "On Request", value: 4 },
  ]);
  const [selectedInspectionStatus, setSelectedInspectionStatus] = useState({
    label: "",
    value: "",
  });
  const [inspOfferTypeOption, setInsOfferTypeOption] = useState([
    { label: "Regular", value: 1 },
    { label: "Reaudit 1", value: 2 },
    { label: "Reaudit 2", value: 3 },
    { label: "Reaudit 3", value: 4 },
  ]);
  const [selectedInspOfferType, setSelectedInspOfferType] = useState({
    label: "",
    value: "",
  });
  const [lineOption, setLineOption] = useState([]);
  const [InspDoneByOption, setInspDoneByOption] = useState([
    { value: "Self", label: "Self" },
    { value: "Buyer", label: "Buyer" },
    { value: "ITS", label: "ITS" },
    { value: "SGS", label: "SGS" },
    { value: "QIMA", label: "QIMA" },
    { value: "BV", label: "BV" },
    { value: "DKT", label: "DKT" },
    { value: "Others", label: "Others" },
  ]);
  const [selectedInspDoneBy, setSelectedInspDoneBy] = useState({
    label: "",
    value: "",
  });
  const [selectedInspStatus, setSelectedInspStatus] = useState();

  //Create Feedback
  const [dataFeddback, setDataFeddback] = useState([]);
  const [dataNewFeddback, setNewDataFeddback] = useState([]);
  const [tableRowIndex, setTableRowIndex] = useState(null);
  const [inspectionDetailId, setInspectionDetailId] = useState(null);
  const [feedback, setFeedback] = useState();
  const [handleShowFeedbackSlNo, sethandleShowFeedbackSlNo] = useState(false);
  const handleCloseFeedbackSlNo = () => setShowFeedbackSlNo(false);
  const [showFeedbackSlNo, setShowFeedbackSlNo] = useState(false);

  const [defectZoneOption, setDefectZoneOption] = useState([]);
  const [selectedByDefectZone, setSelectedByDefectZone] = useState({
    value: "",
    label: "",
  });
  const [defectZoneTypeOption, setDefectZoneTypeOption] = useState([]);
  const [defectQty, setDefectQty] = useState("");
  const [selectedByDefectZoneType, setSelectedByDefectZoneType] = useState({
    value: "",
    label: "",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });
  const [collectionFile, setCollectionFile] = useState([]);
  const [file, setFile] = useState(null);
  const [RecheckQty, setRecheckQty] = useState("");

  useEffect(() => {
    GetMasterByID();
    getDateTime();
    loadDefectZone();
    loadFloor();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const getDateTime = () => {
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setInspectionDate(vDate);
  };

  const GetMasterByID = async () => {
    instance
      .post(
        `Inspection/get_inspection_received_by_id/${encodeURIComponent(Id)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setMasterId(result[0].id);
          setInspectionBy(result[0].InspectionedBy);
          setSelectedInspDoneBy({
            label: result[0].InspectionDoneBy,
            value: result[0].InspectionDoneBy,
          });
          loadLine(result[0].details[0].CompanyId);

          var vArray = result[0].details;

          var list = [];

          vArray.forEach((element) => {
            if (
              element.InspectionDetailId > 0 &&
              [1, 2].includes(element.InspectionStatusId)
            ) {
              // element.tableData = { checked: true };
              element.LineName = JSON.parse(element.LineDetails);
              element.feedback = JSON.parse(element.feedback);
              element.FinishingFloorName = JSON.parse(
                element.FinishingFloorDetails
              );

              setSelectedInspStatus(element.InspectionStatus);

              list.push(element);
            } else {
              element.LineName = JSON.parse(element.LineDetails);
              element.feedback = JSON.parse(element.feedback);
              element.FinishingFloorName = JSON.parse(
                element.FinishingFloorDetails
              );

              setSelectedInspStatus(element.InspectionStatus);
              list.push(element);
            }
          });

          if (list.length > 0) {
            setData(list);
            setDetailData(list);
            setIsSubmitDisabled(false);
            setTotalDisplay(true);
            setRecheckQty(list[0].RecheckQty);
          }
        }
      });
  };

  const loadFloor = () => {
    debugger;

    return instance.post(`Common/get_floor_id`).then((res) => {
      setFloorOption(res.data.res);
    });
  };

  const loadLine = (companyid) => {
    return instance
      .post(`Inspection/get_inspection_line/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setLineOption(res.data.res);
      });
  };

  const loadDefectZone = () => {
    return instance
      .post(`Inspection/get_inspection_defect_zone`)
      .then((res) => {
        setDefectZoneOption(res.data.res);
      });
  };

  const loadDefectZoneType = (DefectZoneId) => {
    return instance
      .post(
        `Inspection/get_insp_defect_zone_type/${encodeURIComponent(
          DefectZoneId
        )}`
      )
      .then((res) => {
        setDefectZoneTypeOption(res.data.res);
      });
  };

  var columns = [
    // {
    //   title: "OFFER DATE",
    //   field: "InspectionOfferDate",
    //   width: "5%",
    // },
    {
      title: "GPQC",
      field: "userName",
    },
    {
      title: "COMPANY",
      field: "ShortName",
    },

    {
      title: "BUYER",
      field: "BuyerName",
    },
    {
      title: "SEASON",
      field: "SeasonName",
    },
    {
      title: "STYLE",
      field: "StyleName",
    },
    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "CTN",
      field: "InspectionCarton",
    },
    {
      title: "PCS",
      field: "InspectionPcsQty",
    },
    {
      title: "OFFER STATUS",
      field: "InspectionOfferStatus",
    },
    {
      title: (
        <span>
          INSPECTION STATUS
          <span style={{ color: "red", fontSize: "18px" }}>*</span>
        </span>
      ),
      field: "InspectionStatus",
      width: "6%",
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={
                  props.InspectionOfferStatus == "Prefinal"
                    ? preInspectionStatusOption
                    : inspectionStatusOption
                }
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedInspectionStatus({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.InspectionStatus = val.label)
                  )
                }
                value={{
                  label: props.InspectionStatus,
                  value: selectedInspectionStatus.value,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: (
        <span>
          INSPECTION TYPE
          <span style={{ color: "red", fontSize: "18px" }}>*</span>
        </span>
      ),
      field: "InspectionOfferType",
      width: "8%",
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={inspOfferTypeOption}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedInspOfferType({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.InspectionOfferType = val.label)
                  )
                }
                value={{
                  label: props.InspectionOfferType,
                  value: selectedInspOfferType.value,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: (
        <span>
          LINE<span style={{ color: "red", fontSize: "18px" }}>*</span>
        </span>
      ),
      field: "LineId",
      width: "10%",
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="size"
            render={() => (
              <Select
                isMulti
                isClearable
                className="basic-multi-select"
                classNamePrefix="select"
                options={lineOption}
                // value={selectedItemGMT}
                components={animatedComponents}
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                onChange={(e) => {
                  if (e) {
                    var LineValue = BulkDataToStringFn(e, "value");
                    // var LineLabel = BulkDataToStringFn(e, "label");
                    props.LineName = e;
                    props.LineId = LineValue;
                    setData((data) => [...data]);
                  } else {
                    props.LineName = "";
                    props.LineId = 0;
                    setData((data) => [...data]);
                  }
                }}
                value={
                  props.LineName
                  // props.sizeId
                }
              />
            )}
            ref={register}
          />
        );
      },
    },
    {
      title: (
        <span>
          FINISHING FLOOR
          <span style={{ color: "red", fontSize: "18px" }}>*</span>
        </span>
      ),
      field: "FinishingFloorId",
      width: "12%",
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="size"
            render={() => (
              <Select
                isMulti
                isClearable
                className="basic-multi-select"
                classNamePrefix="select"
                options={floorOption}
                // value={selectedItemGMT}
                components={animatedComponents}
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                onChange={(e) => {
                  if (e) {
                    var LineValue = BulkDataToStringFn(e, "value");
                    // var LineLabel = BulkDataToStringFn(e, "label");
                    props.FinishingFloorName = e;
                    props.FinishingFloorId = LineValue;
                    setData((data) => [...data]);
                  } else {
                    props.FinishingFloorName = "";
                    props.FinishingFloorId = 0;
                    setData((data) => [...data]);
                  }
                }}
                value={
                  props.FinishingFloorName
                  // props.sizeId
                }
              />
            )}
            ref={register}
          />
        );
      },
    },
    // {
    //   title: "FINISHING FLOOR",
    //   field: "FinishingFloorName",
    //   width: "8%",
    //   render: (props, olddata) => {
    //     return (
    //       <Controller
    //         control={control}
    //         name="styleId"
    //         render={({ onChange, value, label, name, ref }) => (
    //           <Select
    //             classNamePrefix="select"
    //             cacheOptions
    //             defaultOptions
    //             styles={{
    //               menu: (provided) => ({
    //                 ...provided,
    //                 zIndex: 9999,
    //                 backgroundColor: "white",
    //                 color: "black",
    //               }),
    //             }}
    //             getOptionLabel={(e) => e.label}
    //             getOptionValue={(e) => e.value}
    //             options={floorOption}
    //             onChange={(val) =>
    //               onChange(
    //                 (val.value, val.label),
    //                 setSelectedFloor({
    //                   label: val.label,
    //                   value: val.value,
    //                 }),
    //                 (props.FinishingFloorId = val.value),
    //                 (props.FinishingFloorName = val.label)
    //               )
    //             }
    //             value={{
    //               label: props.FinishingFloorName,
    //               value: props.FinishingFloorId,
    //             }}
    //           />
    //         )}
    //         rules={{ required: "Please Select" }}
    //       />
    //     );
    //   },
    // },
    {
      width: "110px",
      screenLeft: true,
      render: (rowData) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-success btn-sm"
              onClick={() => {
                console.log(rowData);
                setDataFeddback(rowData.feedback);
                feedbackRowGen(rowData);
                sethandleShowFeedbackSlNo(true);
              }}
              type="button"
            >
              <span style={{ fontSize: "10px" }}> Add Feedback</span>
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const feedbackRowGen = (e) => {
    var tableRowData = {};

    setFeedback(null);
    resetForm();
    setTableRowIndex(e.tableData.id);
    setInspectionDetailId(e.InspectionDetailId);
    setNewDataFeddback([]);

    if (e.feedback.length == 0) {
      setDataFeddback([]);
      setNewDataFeddback([]);
    } else {
      setDataFeddback([...data[e.tableData.id].feedback]);
    }
  };

  const handleRowAdd = () => {
    var tableRowData = {},
      vExistRecCheck = 0,
      fileExtension;

    if (
      selectedByDefectZone.value &&
      selectedByDefectZoneType.value &&
      defectQty
    ) {
      setNewDataFeddback([]);
      tableRowData.id = 0;
      tableRowData.InspectionDetailsId = inspectionDetailId;
      tableRowData.feedback = feedback;
      tableRowData.defectzoneid = selectedByDefectZone.value;
      tableRowData.defectzone = selectedByDefectZone.label;
      tableRowData.defectzonetypeid = selectedByDefectZoneType.value;
      tableRowData.defectzonetype = selectedByDefectZoneType.label;
      tableRowData.defectQty = defectQty;
      tableRowData.defectImage =
        collectionFile.length > 0 ? collectionFile : "";
      tableRowData.fileurl =
        collectionFile.length > 0 ? collectionFile[0].fileurl : "";

      tableRowData.CollectionFile = file;
      tableRowData.fileid = Id + "-" + (dataFeddback.length + 1);

      // get file extention
      if (file) {
        fileExtension = file.name.split(".").pop();
        tableRowData.fileextention = `.${fileExtension}`;
      } else {
        tableRowData.fileextention = "";
      }

      dataNewFeddback.push(tableRowData);

      setDataFeddback([...dataFeddback, ...dataNewFeddback]);

      setSelectedByDefectZone({ value: "", label: "" });
      setDefectZoneTypeOption([]);
      setSelectedByDefectZoneType({ value: "", label: "" });
      setFeedback(null);
      setCollectionFile([]);
      resetForm();
      setFile(null);
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const saveFeedback = () => {
    if (dataFeddback.length > 0) {
      const dataUpdate = [...dataFeddback];
      data[tableRowIndex].feedback = dataUpdate;

      setDataFeddback([]);

      sethandleShowFeedbackSlNo(false);
      setTableRowIndex(null);
      setInspectionDetailId(null);
    } else {
      toast.error(`Data not found!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    if (deletedData.id > 0) {
      const details = { ...deletedData, ...globalValue };

      instance
        .post("Inspection/DeleteInspectionFeddback", details)
        .then((res) => {
          var vId = res.data.res;
          if (parseInt(vId) > 0) {
            const dataDelete = [...dataFeddback];
            const index = deletedData.tableData.id;

            dataDelete.splice(index, 1);
            data[tableRowIndex].feedback.splice(index, 1);

            setDataFeddback([...dataDelete]);

            toast.success("Deleted");
            resolve();
          } else {
            toast.error("Data not deleted!!!");
            resolve();
          }
        });
    } else {
      const dataDelete = [...dataFeddback];
      const index = deletedData.tableData.id;

      dataDelete.splice(index, 1);
      data[tableRowIndex].feedback.splice(index, 1);

      setDataFeddback([...dataDelete]);

      toast.success("Deleted");
      resolve();
    }
  };

  const resetForm = () => {
    $("#feedback").val("");
    setSelectedByDefectZone({ value: "", label: "" });
    setDefectZoneTypeOption([]);
    setSelectedByDefectZoneType({ value: "", label: "" });
    setDefectQty("");

    setCollectionFile([]);
    setFile(null);
  };

  var columns2 = [
    {
      title: "SL",
      field: "sl",
      width: "50px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Defect Zone",
      field: "defectzone",
      width: "150px",
    },
    {
      title: "Defect Zone Type",
      field: "defectzonetype",
      width: "150px",
    },
    {
      title: "Defect Qty",
      field: "defectQty",
      width: "50px",
    },
    {
      title: "defect image",
      field: "fileurl",
      width: "200px",
      paddingLeft: "5px",
      render: (row) => (
        <div className="form-group col-md-9 ">
          {row.fileurl ? (
            <a
              // href={
              //   row.id
              //     ? ImageBaseURL + "CollectionImage/" + row.fileurl
              //     : row.fileurl
              // }
              href={row.fileurl}
              download="Example-PDF-document"
              target="_blank"
              rel="noreferrer"
            >
              <img
                style={{ height: "50px", width: "50px", borderRadius: "4px" }}
                // src={
                //   row.id
                //     ? ImageBaseURL + "CollectionImage/" + row.fileurl
                //     : row.fileurl
                // }
                src={row.fileurl}
                // alt={row.fileurl}
              />
            </a>
          ) : (
            <div></div>
          )}
        </div>
      ),
    },
    {
      title: "fileid",
      field: "fileid",
    },
  ];

  const handleSelectChange = (row) => {
    var total = 0;
    row.forEach((e) => {
      total =
        parseInt(total) + parseInt(e.InspectionCarton ? e.InspectionCarton : 0);
    });

    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  const postAllData = () => {
    debugger;
    var vInspectionStatus, vPackidwithpono, vPoNo, vPackingListMstId, vBuyerId;

    if (data.length > 0) {
      data.forEach((data) => {
        if (
          data.InspectionStatus &&
          inspectionBy &&
          data.LineId &&
          inspectionDate &&
          data.InspectionOfferType
        ) {
          if (data.InspectionStatus == "Pass") {
            vInspectionStatus = 1;
            vPackidwithpono =
              data.PackingListMstId.toString() + "-" + data.PoNo;
            vPoNo = data.PoNo;
            vPackingListMstId = data.PackingListMstId;
            vBuyerId = data.BuyerId;
          } else if (data.InspectionStatus == "Fail") {
            vInspectionStatus = 2;
          } else if (data.InspectionStatus == "On Request") {
            vInspectionStatus = 4;
          } else {
            vInspectionStatus = 0;
          }
          debugger;
          instance
            .post(
              "Inspection/InspectionOfferApproval",
              JSON.stringify({
                id: data.InspectionId,
                inspectionsdtlid: data.InspectionDetailId,
                inspectionstatus: vInspectionStatus,
                inspectiondate: inspectionDate,
                inspectionby: inspectionBy,
                inspectiondoneby: selectedInspDoneBy.label,
                inspectionoffertype: data.InspectionOfferType,
                lineid: data.LineId,
                comments:
                  data.InspectionOfferStatus + " " + data.InspectionStatus,
                finishingfloorid: data.FinishingFloorId,
                recheckqty: RecheckQty ? RecheckQty : 0,
                inspectionofferstatus: data.InspectionOfferStatus,
                packinglistmstid: vPackingListMstId || 0,
                buyerid: vBuyerId || 0,
                pono: vPoNo || "0",
                userid: globalValue.userid,
                adloginid: globalValue.adloginid,
              })
            )
            .then((res) => {
              var vInspectionDetailId = res.data.res;
              debugger;
              if (parseInt(vInspectionDetailId) > 0) {
                if (data.feedback.length > 0) {
                  data.feedback.forEach((feedbackData) => {
                    if (parseInt(feedbackData.id) == 0) {
                      debugger;
                      instance
                        .post(
                          "Inspection/AddUpdateInspectionFeddback",
                          JSON.stringify({
                            id: feedbackData.id,
                            inspectiondetailsid:
                              feedbackData.InspectionDetailsId,
                            feedback: feedbackData.feedback,
                            defectzoneid: feedbackData.defectzoneid,
                            defectzonetypeid: feedbackData.defectzonetypeid,
                            defectQty:
                              feedbackData.defectQty > 0
                                ? feedbackData.defectQty
                                : null,
                            active: 0,
                            ssogno: 0,
                            comments: "",
                            fileid: feedbackData.fileid,
                            fileextention: feedbackData.fileextention,
                            userid: globalValue.userid,
                            adloginid: globalValue.adloginid,
                          })
                        )
                        .then((res) => {});
                    }
                  });

                  //Defect file upload

                  data.feedback.map((elecment) => {
                    if (elecment.fileid) {
                      let form = new FormData();

                      form.append("fileid", elecment.fileid);
                      form.append("CollectionFile", elecment.CollectionFile);
                      // form.append("CollectionFile", file);
                      form.append("fileurl", elecment.fileurl);
                      form.append("active", 1);
                      form.append("userid", globalValue.userid);
                      form.append("adloginid", globalValue.adloginid);

                      instance
                        .post(
                          "Inspection/CreateUpdateDefectImageFtpServer",
                          form
                        )
                        .then((response) => {});
                    }
                  });

                  // Defect file upload end
                }

                toast.success(`Approved`);
                setTimeout(function () {
                  backToList();
                }, 3000);
              } else {
                setTimeout(function () {
                  toast.error(`Data not saved!!!`);
                }, 1000);
                setIsSubmitDisabled(false);
              }
            });

          // toast.success(`Approved`);
          // setTimeout(function () {
          //   backToList();
          // }, 1200);
        } else {
          setTimeout(function () {
            toast.error(`Please select all required field`);
          }, 1500);
          setIsSubmitDisabled(false);
        }
      });
    } else {
      setTimeout(function () {
        toast.error(`Details data not found!!!`);
      }, 1000);
      setIsSubmitDisabled(false);
    }
  };

  const handleChangeCollectionFileUpload = (e) => {
    if (e) {
      setCollectionFile([]);
      const tempArr = [];

      [...e.target.files].forEach((file) => {
        tempArr.push({
          data: file,
          fileurl: URL.createObjectURL(file),
          filename: file.name,
        });
      });

      setCollectionFile([...tempArr]);
    }
  };

  const handleViews = (BuyerId, PoNo) => {
    if (BuyerId && PoNo) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Finishing/BuyerWisePackingList/BuyerWisePackingList.aspx?";
      src = src + "tkcnfrce=" + Token + "&BuyerId=" + BuyerId + "&PoNo=" + PoNo;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  const sendPkListNotificationToKafka = (packingId, buyerId, PoNo) => {
    debugger;
    instance
      .post(
        `Challan/get_export_pk_list_notification/${encodeURIComponent(
          packingId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(PoNo)}`
      )
      .then((rlt) => {
        toast.success(`Sended to kafka`);
        console.log("Test");
      });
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
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Inspection Date:
                    </label>
                  </div>
                  <div className="col-lg-6">
                    <input
                      type="datetime-local"
                      style={inputStyle}
                      name="date"
                      id="date"
                      value={inspectionDate}
                      onChange={(e) => {
                        setInspectionDate(e.target.value);
                      }}
                    />
                    <p
                      style={{
                        fontSize: "11px",
                        marginBottom: "0px",
                        color: "#1684e9",
                      }}
                    >
                      (MM/DD/YYYY HH:MI AM)
                    </p>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label pull-right required">
                      Inspection By:
                    </label>
                  </div>
                  <div className="col-lg-8 ">
                    <input
                      // autocomplete="off"
                      type="text"
                      id="Remarks"
                      style={inputStyle}
                      name="Remarks"
                      ref={register({ required: true })}
                      value={inspectionBy}
                      onChange={(e) => {
                        setInspectionBy(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Insp Done By:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          options={InspDoneByOption}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedInspDoneBy({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedInspDoneBy.label,
                            value: selectedInspDoneBy.value,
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
                    <label className="control-label pull-right">
                      Recheck Qty:
                    </label>
                  </div>
                  <div className="col-lg-8 ">
                    <input
                      // autocomplete="off"
                      type="text"
                      id="RecheckQty"
                      style={inputStyle}
                      name="RecheckQty"
                      ref={register({ required: true })}
                      value={RecheckQty}
                      onChange={(e) => {
                        setRecheckQty(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title=""
            // onSelectionChange={handleSelectChange}
            columns={columns}
            data={data}
            icons={tableIcons}
            style={{
              // whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              selection: false,
              showTitle: false,
              toolbar: false,
              search: false,
              paging: false,
              headerStyle: {
                position: "static",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                // <--- ADD THIS AND IT WILL WORK
                height: 10,
                width: 10,
                fontSize: "12px",
                overflow: "hidden",
                textAlign: "center",
                position: "sticky",
              },
              cellStyle: {
                backgroundColor: "white",
                color: "black",
                height: "15px",
                padding: "1px",
                textAlign: "center",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "10px",
                padding: "1px",
              },
              width: "600px",
              maxBodyHeight: "500px",
              minBodyHeight: "500px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid>
      <div>
        <div className="form-row justify-content-end">
          <div className="form-group col-md-4 justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              {["Pass", "Fail"].includes(selectedInspStatus) ? (
                ["99", "141", "7918"].includes(globalValue.userid) ? (
                  <button
                    className="btn btn-primary"
                    style={{ borderRadius: "4px" }}
                    onClick={() => {
                      setIsSubmitDisabled(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisabled}
                  >
                    <i className="fa fa-floppy-o"></i> Submit
                  </button>
                ) : (
                  <div></div>
                )
              ) : (
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "4px" }}
                  onClick={() => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                >
                  <i className="fa fa-floppy-o"></i> Submit
                </button>
              )}

              <button
                style={{ borderRadius: "4px" }}
                type="button"
                className="btn btn-info"
                onClick={backToList}
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Create Feedback*/}
      <React.Fragment>
        <Modal
          show={handleShowFeedbackSlNo}
          onHide={handleCloseFeedbackSlNo}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              setDataFeddback([]);
              sethandleShowFeedbackSlNo(false);
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                INSPECTION FEEDBACK
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-2 control-label required">
                      Defect Zone:
                    </label>
                    <div className="col-lg-4">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={defectZoneOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedByDefectZoneType({
                                label: "",
                                value: "",
                              });
                              loadDefectZoneType(e.value);
                              setSelectedByDefectZone({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedByDefectZone.value,
                              label: selectedByDefectZone.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                    <div className="col-md-3 d-md-flex justify-content-md-end">
                      <button
                        id="btnAddNew"
                        className="btn bg-primary text-white"
                        style={{
                          padding: "7px",
                          //,marginRight: "45px",
                          borderRadius: "4px",
                        }}
                        type="button"
                        onClick={handleRowAdd}
                      >
                        <i className="fa fa-plus-circle"></i>Add List
                      </button>
                      <Button
                        variant="danger"
                        onClick={resetForm}
                        style={{ borderRadius: "4px" }}
                      >
                        Reset
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-2 control-label required">
                      Defect Zone Type:
                    </label>
                    <div className="col-lg-4">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={defectZoneTypeOption}
                            onChange={(e) => {
                              onChange(e.label);

                              // loadFloor(e.value);
                              setSelectedByDefectZoneType({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedByDefectZoneType.value,
                              label: selectedByDefectZoneType.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-2 text-right">
                    <label className="control-label pull-right required">
                      Defect Qty:
                    </label>
                  </div>
                  <div className="col-lg-4 ">
                    <input
                      // autocomplete="off"
                      type="number"
                      id="DefectQty"
                      style={inputStyle}
                      name="DefectQty"
                      ref={register({ required: true })}
                      value={defectQty}
                      onChange={(e) => {
                        setDefectQty(e.target.value);
                      }}
                    />
                  </div>
                  <div className="col-lg-1">
                    <label
                      htmlFor="upload-button-buyercomments"
                      style={{
                        border: "1px solid black",
                        height: "20px",
                        width: "95px",
                        textAlign: "center",
                        backgroundColor: "whitesmoke",
                      }}
                    >
                      Choose File
                    </label>
                    <input
                      type="file"
                      accept="image/png, image/gif, image/jpeg"
                      id="upload-button-buyercomments"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        handleChangeCollectionFileUpload(e);
                        handleFileChange(e);
                      }}
                    />
                  </div>
                  <div className="col-lg-3" style={{ marginLeft: "4px" }}>
                    {collectionFile.length > 0 ? (
                      <img
                        style={{
                          height: "80px",
                          width: "90px",
                          borderRadius: "5px",
                        }}
                        src={collectionFile[0].fileurl}
                        // src={
                        //   collectionFile[0].id > 0
                        //     ? ImageBaseURL +
                        //       "CollectionImage/" +
                        //       collectionFile[0].fileurl
                        //     : collectionFile[0].fileurl
                        // }
                        alt={collectionFile[0].fileurl}
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </div>
            </div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns2}
                  title="Packing Details"
                  icons={tableIcons}
                  data={dataFeddback}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    paging: false,
                    search: false,
                    toolbar: false,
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
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                  editable={
                    selectedInspStatus !== "Fail"
                      ? {
                          onRowDelete: (deleteData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleRowDelete(deleteData, resolve);
                                resolve();
                              }, 700);
                            }),
                        }
                      : {}
                  }

                  // editable={{
                  //   onRowDelete: (deleteData) =>
                  //     new Promise((resolve, reject) => {
                  //       setTimeout(() => {
                  //         handleRowDelete(deleteData, resolve);
                  //         resolve();
                  //       }, 700);
                  //     }),
                  // }}
                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="primary"
              onClick={saveFeedback}
              style={{ borderRadius: "4px" }}
            >
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => {
                setDataFeddback([]);
                sethandleShowFeedbackSlNo(false);
              }}
              style={{ borderRadius: "4px" }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default InspectionCreate;
