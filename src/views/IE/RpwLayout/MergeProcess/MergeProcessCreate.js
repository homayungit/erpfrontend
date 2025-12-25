import React, { useState, useEffect, useContext } from "react";
import MaterialTable from "material-table";
import ImageBaseURL from "src/axios/ImageUrl";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import tableIcons from "src/views/table_mui/TableMui";
import { Modal } from "react-bootstrap";
import { Button } from "antd";

function MergeProcessCreate() {
  const history = useHistory();
  const { Id, BulletinId } = useParams();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const defaultImageSrc = "/img/Blank.jpg";

  const initValue = {
    id: 0,
    styleId: 0,
    styleName: "",
    frontImageName: "",
    frontImageSrc: defaultImageSrc,
    frontImageFile: null,
    backImageName: "",
    backImageSrc: defaultImageSrc,
    backImageFile: null,
  };
  var initialValue = {
    id: "",
    effectiveDate: "",
    buyerId: "",
    buyerName: "",
    styleId: "",
    styleName: "",
    itemId: "",
    itemName: "",
    smv: "",
    isApproved: "",
    active: "",
    workinghour: 0,
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  const [values, setValues] = useState(initValue);

  const globalValue = useContext(GlobalValue);
  const [masterId, setmasterId] = useState();
  const [totalProcessSMV, setTotalProcessSMV] = useState(0);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [selectStyle, setselectStyle] = useState({});
  const [selectItem, setselectItem] = useState({});
  const [updateSMV, setUpdateSMV] = useState(0);

  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });
  const [showModal, setShowModal] = useState(false);

  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [versionOption, setVersionOption] = useState(null);
  const [selectedVersion, setSelectedVersion] = useState({
    label: "",
    value: "",
  });
  const [machineOption, setMachineOption] = useState([]);
  const [selectedIds, setSelectedIds] = useState("");
  const [allDataList, setAllDataList] = useState([]);
  const [dataGrid, setDataGrid] = useState([]);
  const [selectedList, setSelectedList] = useState([]);
  const [selectedProcessList, setSelectedProcessList] = useState([]);
  const [mergedProcessList, setMergedProcessList] = useState([]);
  const [editdata, seteditdata] = useState(initialValue);
  const [buyerValue, setbuyerValue] = useState({});
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [mergeVersion, setMergeVersion] = useState(1);
  const [isRemoveModalShow, setIsRemoveModalShow] = useState(false);

  useEffect(() => {
    GetDataById();
    loadMachine();
  }, []);

  const GetDataById = async () => {
    await instance
      .post(
        `PaperLayout/get_merge_process_pending_list/${encodeURIComponent(
          BulletinId
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res)?.[0];
        if (result) {
          setmasterId(BulletinId);
          seteditdata(result);
          var buyer_id = result.buyerId;
          var buyer_name = result.buyerName;
          var style_id = result.styleId;
          var style_name = result.styleName;
          var season_id = result.seasonId;
          var season_name = result.seasonName;
          var item_id = result.itemId;
          var item_name = result.itemName;
          var size_id = result.styleSizeId;
          var size_name = result.sizeName;
          var operation_name = result.operationName;
          var operation_id = result.operationId;
          setUpdateSMV(result.smv);
          setValues({
            id: result.imageId,
            styleId: style_id,
            styleName: style_name,
            frontImageSrc: ImageBaseURL + result.frontImageSrc,
            backImageSrc: ImageBaseURL + result.backImageSrc,
          });
          setbuyerValue({ value: buyer_id, label: buyer_name });
          setselectStyle({ value: style_id, label: style_name });
          setselectItem({ value: item_id, label: item_name });
          setSelectedSize({ value: size_id, label: size_name });
          setSelectedOperation({ value: operation_id, label: operation_name });
          setSelectedSeason({ value: season_id, label: season_name });
          setSelectedVersion({
            value: result.version,
            label: result.version,
          });
          setMergeVersion(result.mergeVersion);
          setDataGrid(result.detailsList);
          setAllDataList(result.detailsList);
          var array = result.detailsList;
          setTotalProcessSMV(
            parseFloat(
              array.reduce((total, array) => total + Number(array.smv), 0)
            ).toFixed(2)
          );
        }
      });
  };

  const loadMachine = () => {
    instance.post("Common/GetDropDownMachine").then((res) => {
      setMachineOption(res.data.res);
    });
  };

  const joinIfValid = (a, b, separator = " , ") => {
    const values = [a, b].filter(
      (val) => val !== null && val !== undefined && val !== ""
    );
    return values.join(separator);
  };

  const joinUnique = (a, b, separator) => {
    const values = [a, b]
      .filter(Boolean)
      .flatMap((v) => v.split(separator).map((s) => s.trim()))
      .filter((v, i, self) => v && self.indexOf(v) === i);
    return values.join(separator);
  };

  const MergeProcess = () => {
    const partcode = selectedList[0]?.partcode;
    if (selectedList.length === 0) {
      toast.error("Select Data first !");
      return;
    }
    //  else if (selectedList.some((item) => item.partcode !== partcode)) {
    //   toast.error("Different Part Code Can't be selected !");
    //   return;
    // }

    let v1 = {};
    selectedList.forEach((v, index) => {
      v1 = {
        ...v,
        id: joinIfValid(v1.id, v.id),
        stitchClassesDropdown: [
          ...new Map(
            [
              ...(v1.stitchClassesDropdown ?? []),
              { label: v.stitch_class, value: v.stitch_class },
            ]
              .filter((item) => item.value)
              .map((item) => [item.value, item])
          ).values(),
        ],
        machinesDropdown: [
          ...new Map(
            [
              ...(v1.machinesDropdown ?? []),
              {
                label: v.machineName,
                value: v.machineId,
                stitchClass: v.stitch_class,
              },
            ].map((item) => [item.value, item])
          ).values(),
        ],
        class_name: joinIfValid(v1.class_name, v.class_name),
        iso_number: joinIfValid(v1.iso_number, v.iso_number),
        smv: ((parseFloat(v1.smv) || 0) + (parseFloat(v.smv) || 0)).toFixed(2),
        criticalProcess: joinIfValid(v1.criticalProcess, v.criticalProcess),
        footPresser: joinIfValid(v1.footPresser, v.footPresser),
        technicalAttachment: joinIfValid(
          v1.technicalAttachment,
          v.technicalAttachment
        ),
        measurement: joinIfValid(v1.measurement, v.measurement),
        needleNumber: joinIfValid(v1.needleNumber, v.needleNumber),
        remarks: joinIfValid(v1.remarks, v.remarks),
        partcode: joinUnique(
          v1.partcode?.toString(),
          v.partcode?.toString(),
          ", "
        ),
        partname: joinUnique(v1.partname, v.partname, ", "),
        process_index:
          parseFloat(v1.process_index ?? Number.MAX_SAFE_INTEGER) >
          parseFloat(v.process_index)
            ? v.process_index
            : v1.process_index,
        operationId: joinUnique(
          v1.operationId?.toString(),
          v.operationId?.toString(),
          ","
        ),
        operation: joinUnique(
          v1.operation,
          index +
            1 +
            ". " +
            v.operation +
            " (" +
            v.process_index +
            ")(" +
            v.smv +
            ")",
          "\n"
        ),
        machineId:
          parseFloat(v1.process_index ?? Number.MAX_SAFE_INTEGER) >
          parseFloat(v.process_index)
            ? v.machineId
            : v1.machineId,
        machineName:
          parseFloat(v1.process_index ?? Number.MAX_SAFE_INTEGER) >
          parseFloat(v.process_index)
            ? v.machineName
            : v1.machineName,
      };
    });
    setSelectedProcessList([v1]);
    handleOpenModal();
  };
  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Part Number",
      field: "partcode",
    },
    {
      title: "Part Name",
      field: "partname",
    },
    {
      title: "ProcessIndex",
      field: "process_index",
    },
    {
      title: "Stitch Class",
      field: "stitch_class",
    },
    {
      title: "Seam Class",
      field: "class_name",
    },
    {
      title: "ISO Number",
      field: "iso_number",
    },
    {
      title: "Operation",
      field: "operation",
    },

    {
      title: "Machine",
      field: "machineName",
    },

    {
      title: "F-SMV",
      field: "smv",
    },

    {
      title: "Critical Process",
      field: "criticalProcess",
    },

    {
      title: "Pressure Feet",
      field: "footPresser",
    },

    {
      title: "Technical Attachment",
      field: "technicalAttachment",
    },

    {
      title: "Measurement",
      field: "measurement",
    },

    {
      title: "NeedleNumber",
      field: "needleNumber",
    },
    {
      title: "Remarks",
      field: "remarks",
    },
  ];
  var mergedColumns = [
    {
      title: "Action",
      render: (row) => (
        <div className="row ml-1 mr-1">
          <button
            style={{
              borderRadius: "4px",
              fontSize: "10px",
            }}
            className="btn btn-danger btn-sm"
            onClick={() => openRemoveModal(row.id)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Comment"
          >
            <i className="fa fa-trash"></i>
          </button>
        </div>
      ),
    },
    {
      title: "Part Number",
      field: "partcode",
    },
    {
      title: "Part Name",
      field: "partname",
    },
    {
      title: "ProcessIndex",
      field: "process_index",
    },
    {
      title: "Stitch Class",
      field: "stitch_class",
    },
    {
      title: "Seam Class",
      field: "class_name",
    },
    {
      title: "ISO Number",
      field: "iso_number",
    },
    {
      title: "Operation",
      field: "operation",
      render: (rowData) => (
        <div
          style={{
            whiteSpace: "pre-line",
            fontSize: "12px",
          }}
        >
          {rowData.operation}
        </div>
      ),
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },

    {
      title: "Machine",
      field: "machineName",
    },

    {
      title: "F-SMV",
      field: "smv",
    },

    {
      title: "Critical Process",
      field: "criticalProcess",
    },

    {
      title: "Pressure Feet",
      field: "footPresser",
    },

    {
      title: "Technical Attachment",
      field: "technicalAttachment",
    },

    {
      title: "Measurement",
      field: "measurement",
    },

    {
      title: "NeedleNumber",
      field: "needleNumber",
    },
    {
      title: "Remarks",
      field: "remarks",
    },
  ];
  var popUpColumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Part Number",
      field: "partcode",
    },
    {
      title: "Part Name",
      field: "partname",
    },
    {
      title: "ProcessIndex",
      field: "process_index",
    },
    {
      title: "Stitch Class",
      field: "stitch_class",
    },
    {
      title: "Stitch Class Select",
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
      render: (row) => {
        return (
          <Autocomplete
            id={"combo-box-demo"}
            freeSolo
            autoComplete
            includeInputInList
            options={row.stitchClassesDropdown || null}
            getOptionLabel={(option) => (option ? option.label : "")}
            onChange={(e) => {
              e.preventDefault();
              var v = selectedProcessList.map((val) =>
                val.id == row.id
                  ? { ...val, stitch_class: e.target.innerText }
                  : val
              );
              setSelectedProcessList(v);
            }}
            onInputChange={(e, value) => {
              var v = selectedProcessList.map((val) =>
                val.id == row.id ? { ...val, stitch_class: value } : val
              );
              setSelectedProcessList(v);
            }}
            renderInput={(params) => (
              <TextField {...params} variant="standard" size="small" />
            )}
          />
        );
      },
    },
    {
      title: "Seam Class",
      field: "class_name",
    },
    {
      title: "ISO Number",
      field: "iso_number",
    },
    {
      title: "Operation",
      field: "operation",
      render: (rowData) => (
        <div style={{ whiteSpace: "pre-line", fontSize: "12px" }}>
          {rowData.operation}
        </div>
      ),
      cellStyle: {
        width: 150,
        minWidth: 150,
      },
      headerStyle: {
        width: 150,
        minWidth: 150,
      },
    },

    {
      title: "Machine",
      render: (row, index) => (
        <Controller
          id={"machine" + index}
          render={() => (
            <Select
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                menu: (provided) => ({ ...provided, zIndex: 9999 }),
              }}
              menuPortalTarget={document.body}
              options={machineOption}
              onChange={(e) => {
                var v = selectedProcessList.map((val) =>
                  val.id === row.id
                    ? {
                        ...val,
                        machineId: e.value,
                        machineName: e.label,
                        stitch_class: row.machinesDropdown.find(
                          (val) => val.value == e.value
                        )?.stitchClass,
                      }
                    : val
                );
                setSelectedProcessList(v);
              }}
            />
          )}
          name="Pendingbuyerid"
          control={control}
          ref={register({ required: true })}
          // isDisabled={data.length>0}
        />
      ),
      cellStyle: {
        width: 200,
        minWidth: 200,
      },
      headerStyle: {
        width: 200,
        minWidth: 200,
      },
    },

    {
      title: "F-SMV",
      field: "smv",
    },

    {
      title: "Critical Process",
      field: "criticalProcess",
    },

    {
      title: "Pressure Feet",
      field: "footPresser",
    },

    {
      title: "Technical Attachment",
      field: "technicalAttachment",
    },

    {
      title: "Measurement",
      field: "measurement",
    },

    {
      title: "NeedleNumber",
      field: "needleNumber",
    },
    {
      title: "Remarks",
      field: "remarks",
    },
  ];

  const handleOpenModal = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const finalMerge = () => {
    setDataGrid(
      dataGrid.filter((val) => !selectedList.map((v) => v.id).includes(val.id))
    );
    setMergedProcessList(
      [...mergedProcessList, ...selectedProcessList].sort(
        (a, b) => a.process_index - b.process_index
      )
    );
    setSelectedList([]);
    setShowModal(false);
  };

  const openRemoveModal = (ids) => {
    setSelectedIds(ids);
    setIsRemoveModalShow(true);
  };
  const closeRemoveModal = () => {
    setSelectedIds("");
    setIsRemoveModalShow(false);
  };
  const RemoveFromMerge = () => {
    var newMergedList = mergedProcessList.filter(
      (val) => val.id !== selectedIds
    );
    var newValList = allDataList.filter(
      (item) =>
        !new Set(
          newMergedList
            .filter((v) => v.id.split(" , ").length > 1)
            .flatMap((v) => v.id.split(" , ").map(Number))
        ).has(item.id)
    );
    setDataGrid(newValList);
    setMergedProcessList(newMergedList);
    setSelectedIds("");
    setIsRemoveModalShow(false);
  };

  const submitData = async () => {
    setIsSubmitDisable(true);
    // if (mergedProcessList.length > 0) {
    var detailsData = [];
    [...mergedProcessList, ...dataGrid].map((val) =>
      detailsData.push({
        id: 0,
        bulletinDetailsId: val.id?.toString(),
        class_name: val.class_name?.toString(),
        criticalProcess: val.criticalProcess?.toString(),
        footPresser: val.footPresser?.toString(),
        iso_number: val.iso_number?.toString(),
        machineId: val.machineId?.toString(),
        machineName: val.machineName?.toString(),
        measurement: val.measurement?.toString(),
        needleGauge: val.needleGauge?.toString(),
        needleNumber: val.needleNumber?.toString(),
        operationId: val.operationId?.toString(),
        operation: val.operation?.toString(),
        partcode: val.partcode?.toString(),
        partname: val.partname?.toString(),
        process_index: val.process_index?.toString(),
        remarks: val.remarks?.toString(),
        smv: val.smv?.toString(),
        stitch_class: val.stitch_class?.toString(),
        technicalAttachment: val.technicalAttachment?.toString(),
        active: 1,
      })
    );
    var master = {
      id: 0,
      bulletinId: parseInt(BulletinId),
      buyerId: parseInt(buyerValue.value),
      seasonId: parseInt(selectedSeason.value),
      styleId: parseInt(selectStyle.value),
      itemId: parseInt(selectItem.value),
      operationId: parseInt(selectedOperation.value),
      sizeName: selectedSize.label,
      fsmv: parseFloat(updateSMV),
      version: parseInt(mergeVersion),
      comments: "",
      active: 1,
      detailsData: detailsData,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };

    await instance
      .post("PaperLayout/MergeProcessInsertUpdate", JSON.stringify(master))
      .then((response) => {
        var resl = parseInt(response.data.res);
        if (resl > 0) {
          toast.success(`Successfully Submited !!!`);
          setSelectedProcessList([]);
          setMergedProcessList([]);
          backToList();
        } else {
          toast.error("Failed to Submit !!!");
          setIsSubmitDisable(false);
        }
      })
      .catch((error) => {
        toast.error("Failed to Submit !!!");
        setIsSubmitDisable(false);
      });
    // } else {
    //   setIsSubmitDisable(true);
    //   toast.error("Add List First !!!");
    // }
  };

  const backToList = () => {
    history.goBack();
  };

  return (
    <div>
      <ToastLoad />
      <form autoComplete="off">
        <div className="row form-group">
          <div className="col-lg-2 pt-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  F-SMV:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="number"
                    style={inputStyle}
                    value={updateSMV}
                    name="smv"
                    min="0"
                    step="0.01"
                    ref={register({ required: true })}
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-2 pt-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4 control-label">Sample:</label>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="sample"
                    ref={register()}
                    defaultValue={editdata.sample}
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-2 pt-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label">
                  Total Process SMV:
                </label>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="sample"
                    value={totalProcessSMV}
                    ref={register}
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                Buyer :
              </label>
              <div className="col-md-8">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, name, ref }) => (
                    <AsyncSelect
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      value={buyerValue}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      isDisabled
                    />
                  )}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4 control-label required">
                Operation:
              </label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="operationddl"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      value={{
                        label: selectedOperation.label,
                        value: selectedOperation.value,
                      }}
                      isDisabled
                    />
                  )}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4 control-label required">Season:</label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="styleId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      value={{
                        label: selectedSeason.label,
                        value: selectedSeason.value,
                      }}
                      isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                {" "}
                Allocated Man:
              </label>
              <div className="col-md-8 ">
                <input
                  type="number"
                  style={inputStyle}
                  name="allocatedman"
                  min="0"
                  step="0.01"
                  placeholder="Enter  Allocated Man"
                  ref={register({ required: true })}
                  defaultValue={editdata.allocatedMan}
                  disabled={editdata.isApproved === 0 ? false : true}
                  //rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4 control-label required">Style:</label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="styleId"
                  defaultValue={selectStyle}
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      value={{
                        label: selectStyle.label,
                        value: selectStyle.value,
                      }}
                      isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group ">
              <label className="col-md-4 control-label required">
                Working Min:
              </label>
              <div className="col-md-8 ">
                <input
                  type="number"
                  style={inputStyle}
                  name="wMin"
                  min="0"
                  step="0.01"
                  placeholder="Enter W.min."
                  ref={register({ required: true })}
                  defaultValue={editdata.wMin}
                  disabled
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                GMT.Type:
              </label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="itemId"
                  render={({ onChange, value, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      value={selectItem}
                      defaultValue={{
                        value: selectItem.value,
                        label: selectItem.label,
                      }}
                      isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4  control-label">Working Hour:</label>
              <div className="col-md-8 ">
                <input
                  type="number"
                  style={inputStyle}
                  name="perDayWorkingHours"
                  min="0"
                  step="0.01"
                  placeholder="Enter working hour"
                  defaultValue={editdata.perDayWorkingHours}
                  ref={register({ required: true })}
                  disabled
                />
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4 control-label required">Size:</label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="styleId"
                  defaultValue={selectStyle}
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      value={selectedSize}
                      defaultValue={{
                        label: selectedSize.label,
                        value: selectedSize.value,
                      }}
                      isDisabled
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                Version:
              </label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, name, ref }) => (
                    <AsyncSelect
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      value={selectedVersion}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      loadOptions={versionOption}
                      isDisabled
                    />
                  )}
                />
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="row form-group">
              <label className="col-md-4  control-label">Merge Version:</label>
              <div className="col-md-8 ">
                <input
                  type="number"
                  style={inputStyle}
                  defaultValue={editdata.mergeVersion}
                  ref={register({ required: true })}
                  disabled
                />
              </div>
            </div>
          </div>

          <div className="form-group col-md-8 pull-right">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    margin: "auto",
                    marginTop: "-25px",
                  }}
                >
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
                </div>
              </li>
            </ul>
          </div>
        </div>
      </form>
      <MaterialTable
        title="Process list"
        columns={columns}
        icons={tableIcons}
        style={{
          whiteSpace: "pre",
          overflowY: "auto",
          textOverflow: "ellipsis",
        }}
        data={dataGrid}
        onSelectionChange={(rows) => {
          setSelectedList(rows);
        }}
        options={{
          paging: false,
          headerStyle: {
            position: "sticky",
            top: "0",
            backgroundColor: "#3c8dbc",
            fontSize: "12px",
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
          maxBodyHeight: 350,
          actionsColumnIndex: -1,
          addRowPosition: "first",
          overflowY: "scroll",
          selection: true,
        }}
      />
      <button
        type="button"
        onClick={MergeProcess}
        className="btn btn-primary"
        data-toggle="tooltip"
        data-placement="Back"
        title="Close"
      >
        Merge
      </button>
      <MaterialTable
        title="Process list"
        columns={mergedColumns}
        icons={tableIcons}
        data={mergedProcessList}
        options={{
          filtering: false,
          selection: false,
          search: false,
          showTitle: false,
          toolbar: false,
          paging: false,
          headerStyle: {
            position: "sticky",
            top: "0",
            backgroundColor: "#3c8dbc",
            color: "#fff",
            height: 10,
            width: 200,

            fontSize: "11px",
            textAlign: "center",
            textTransform: "uppercase",
            padding: "5px",
          },
          cellStyle: {
            position: "sticky",
            color: "#000000",
            fontSize: "12px",
            height: "15px",
            padding: "1px",
            textAlign: "center",
            //fontWeight: "bolder",
          },
          rowStyle: {
            fontSize: "14px",
            border: "none",
            height: "10px",
            padding: "1px",
          },
          maxBodyHeight: 350,
          actionsColumnIndex: -1,
          addRowPosition: "first",
          overflowY: "scroll",
        }}
      />

      <div className="col-md-12 text-end">
        <button
          type="button"
          className="btn btn-success pull-right"
          style={{ background: "#8071ce" }}
          onClick={submitData}
          //disabled={isSubmitDisable || mergedProcessList.length === 0}
        >
          Submit
        </button>
      </div>

      <Modal
        className="row form-group"
        show={showModal}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="xl"
        centered
      >
        <Modal.Header
          closeButton
          style={{ backgroundColor: "rgb(90 179 97 / 92%)" }}
        >
          <Modal.Title>Set Stich Class and Machine</Modal.Title>
        </Modal.Header>
        <MaterialTable
          title="Process list"
          columns={popUpColumns}
          icons={tableIcons}
          data={selectedProcessList}
          options={{
            filtering: false,
            selection: false,
            search: false,
            showTitle: false,
            toolbar: false,
            paging: false,
            headerStyle: {
              position: "sticky",
              top: "0",
              backgroundColor: "#3c8dbc",
              color: "#fff",
              fontSize: "11px",
              textAlign: "center",
              textTransform: "uppercase",
              padding: "5px",
            },
            cellStyle: {
              position: "sticky",
              color: "#000000",
              fontSize: "12px",
              height: "15px",
              padding: "1px",
              textAlign: "center",
              //fontWeight: "bolder",
            },
            rowStyle: {
              fontSize: "14px",
              border: "none",
              height: "10px",
              padding: "1px",
            },
            maxBodyHeight: 350,
            actionsColumnIndex: -1,
            addRowPosition: "first",
            overflowY: "scroll",
          }}
        />

        <Modal.Footer>
          <Button
            style={{ backgroundColor: "#4285f4", color: "white" }}
            variant="primary"
            onClick={() => finalMerge()}
          >
            Add
          </Button>
          <Button
            style={{ backgroundColor: "#ff3547", color: "white" }}
            variant="danger"
            onClick={handleClose}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        size="sm"
        show={isRemoveModalShow}
        onHide={closeRemoveModal}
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
            onClick={() => RemoveFromMerge()}
            className="rounded btn-success"
          >
            Delete
          </Button>
          <Button
            Button
            variant="danger"
            onClick={() => closeRemoveModal()}
            className="rounded btn-danger"
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default MergeProcessCreate;
