import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import Select from "react-select";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import instance from "src/axios/axiosHeader";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { AlignCenter } from "react-bootstrap-icons";
import { toast } from "react-toastify";
import ImageBaseURL from "src/axios/ImageUrl";
import DataTable from "react-data-table-component";
import { red } from "@material-ui/core/colors";
// import "../styles.css";
// import styles from "../styles.css";
// require("../styles.css");

function StyleComments() {
  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "12px",
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "35px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "bold",
        textTransform: "uppercase",
        backgroundColor: "#D9E9CF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [sampleOption, setSampleOption] = useState([]);
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: 0,
  });
  const [selectedRoot, setSelectedRoot] = useState({ label: "", value: 0 });

  const [commentsTypeOption, setCommentsTypeOption] = useState([]);
  const [selectedCommentsType, setSelectedCommentsType] = useState({
    label: "",
    value: 0,
  });
  const [remarks, setRemarks] = useState("");
  const [pictures, setPictures] = useState("");
  const [detailsData, setDetailsData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [styleCommentData, setStyleCommentData] = useState();
  const [data, setData] = useState();
  const countPerPage = 10;
  const [page, setPage] = useState(1);

  const [buyerOption2, setBuyerOption2] = useState();
  const [selectedBuyer2, setSelectedBuyer2] = useState({ label: "", value: 0 });
  const [seasonOption2, setSeasonOption2] = useState([]);
  const [selectedSeason2, setSelectedSeason2] = useState({
    label: "",
    value: 0,
  });
  const [styleOption2, setStyleOption2] = useState([]);
  const [selectedStyle2, setSelectedStyle2] = useState({ label: "", value: 0 });

  const columns = [
    {
      title: "Stage",
      field: "stage",
      width: 150,
      defaultGroupOrder: 0,
      cellStyle: (rowData) => ({
        backgroundColor: "#f1efd5ff",
        color: "#2d3436",
        fontWeight: "bold",
        // fontSize: "14px",
      }),
    },
    {
      title: "Comment Type",
      field: "commentType",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 150,
    },
    {
      title: "Files",
      width: 150,
      render: (row) =>
        row.pictures.length > 0
          ? row.pictures.map((img, index) => (
              <div className="row">
                <div className="col-md-2">{index + 1}</div>
                <div className="col-md-10">
                  <img
                    onClick={() => handleDownload(img.documentname)}
                    src={img.url}
                    alt={img.documentname}
                    style={{
                      cursor: "pointer",
                      border: "1px solid black",
                      maxWidth: "100%",
                      maxHeight: "50px",
                      objectFit: "contain",
                      margin: "0px 3px 3px 0px",
                    }}
                  />
                </div>
              </div>
            ))
          : "",
    },
    {
      title: "Comment By",
      field: "userName",
      width: 150,
    },
    {
      title: "Department",
      field: "department",
      width: 150,
    },
    {
      title: "Section",
      field: "section",
      width: 150,
    },
    {
      title: "Designation",
      field: "designation",
      width: 150,
    },
    {
      title: "Comment On",
      field: "commentOn",
      width: 150,
    },
  ];

  const styleCommentsColumns = [
    {
      name: "Buyer",
      selector: "buyerName",
      width: "250px",
      center: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      grow: 1,
      center: true,
    },
    {
      name: "Style",
      selector: "styleName",
      grow: 1,
      center: true,
    },
    {
      name: "Edit",
      selector: (row) => (
        <i
          className="fa fa-edit"
          style={{ cursor: "pointer", color: "#96A78D" }}
          onClick={() => {
            loadDataList(row.buyerId, row.seasonId, row.styleId);
          }}
        />
      ),
      center: true,
    },
  ];
  const handleDownload = async (fileName) => {
    try {
      const response = await fetch(
        `${
          process.env.REACT_APP_BACKEND_API
        }sample/DownloadFileS/${encodeURIComponent(fileName)}`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading file ${fileName}:`, error);
    }
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    instance
      .post(`Common/buyerwiseseason/${buyerId}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyleOptions = (seasonId) => {
    instance
      .post(`Common/getStyleBuyerSeason/${selectedBuyer.value}/${seasonId}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const loadSampleType = () => {
    instance.post("sample/get_sampletype").then((res) => {
      setSampleOption(res.data.res.filter((v) => v.label2 == 1));
    });
  };
  const loadCommentTypes = () => {
    instance
      .post(`sample/get_commentTypes/${globalValue.userid}`)
      .then((res) => {
        setCommentsTypeOption(res.data.res);
      });
  };

  const loadSeasonOptions2 = (buyerId) => {
    instance
      .post(`Common/buyerwiseseason/${buyerId}`)
      .then((res) => setSeasonOption2(res.data.res));
  };

  const loadStyleOptions2 = (seasonId) => {
    instance
      .post(`Common/getStyleBuyerSeason/${selectedBuyer2.value}/${seasonId}`)
      .then((res) => setStyleOption2(res.data.res));
  };

  const loadDataList = async (buyerId, seasonId, styleId) => {
    setStyleCommentData();
    if (!(buyerId && seasonId && styleId)) {
      toast.error("Select Required Fields !");
      return;
    }
    await instance
      .post(`sample/get_style_comments/${buyerId}/${seasonId}/${styleId}`)
      .then((res) => {
        var val = JSON.parse(res.data.res)?.[0];
        if (val) {
          var details = [];
          val.detailsList.map((v) => {
            details.push({
              id: v.id,
              styleCommentsMasterId: v.styleCommentsMasterId,
              stage: v.stage,
              stageId: v.stageId,
              commentType: v.commentType,
              commentTypeId: v.commentTypeId,
              remarks: v.remarks,
              userName: v.userName,
              department: v.department,
              section: v.section,
              designation: v.designation,
              active: v.active,
              commentOn: v.commentOn,
              pictures: v.fileList.map((file) => ({
                data: "",
                url: ImageBaseURL + "SampleImages/" + file.fileName,
                documentname: file.fileName,
              })),
            });
          });
          setSelectedBuyer({ label: val.buyerName, value: val.buyerId });
          setSelectedSeason({ label: val.seasonName, value: val.seasonId });
          setSelectedStyle({ label: val.styleName, value: val.styleId });
          setDetailsData(details);
          setStyleCommentData(val);
        }
      });
    loadSampleType();
    loadCommentTypes();
  };

  useEffect(() => {
    getGrid(page, false);
  }, [page]);

  const getGrid = async (newPage, isReset) => {
    var data = {
      skip: (newPage - 1) * countPerPage + 1,
      take: countPerPage,
    };
    var param1 = !isReset && selectedBuyer2.value ? selectedBuyer2.value : 0;
    var param2 = !isReset && selectedSeason2.value ? selectedSeason2.value : 0;
    var param3 = !isReset && selectedStyle2.value ? selectedStyle2.value : 0;

    await instance
      .post(
        "sample/Get_Style_Comment_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        setData(res.data.res);
        // if (res.data.res.items.length < 1) toast.error("No Data Found !");
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleChangeUpload = (e) => {
    const tempArr = [];
    [...e.target.files].forEach((file) => {
      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
        documentname: file.name,
      });
    });

    setPictures([...pictures, ...tempArr]);
  };

  const deleteFile = (e) => {
    setPictures(pictures.filter((item, index) => index !== e));
  };

  const addToList = () => {
    if (
      !(
        selectedSampleType.label &&
        selectedCommentsType.label &&
        remarks &&
        pictures.length > 0
      )
    ) {
      toast.error("Enter Required Fields !");
      return;
    }
    setDetailsData([
      ...detailsData,
      {
        stage: selectedSampleType.label,
        stageId: parseInt(selectedSampleType.value),
        commentType: selectedCommentsType.label,
        commentTypeId: parseInt(selectedCommentsType.value),
        remarks: remarks,
        userName: selectedCommentsType.label2,
        department: selectedCommentsType.label3,
        section: selectedCommentsType.label4,
        designation: selectedCommentsType.label5,
        pictures: pictures || [],
      },
    ]);
    setRemarks("");
    setPictures([]);
  };

  const SubmitAll = async () => {
    setIsSubmitDisabled(true);
    const formData = new FormData();
    var fileList = [],
      detailsList = [];
    detailsData.map((val) => {
      if (!val.id) {
        detailsList.push({
          ...val,
          id: 0,
          sl: parseInt(val.tableData.id),
          pictures: "",
          active: 1,
        });
        val?.pictures?.map((val2, index) => {
          var fileName =
            val.tableData.id.toString() +
            index.toString() +
            Date.now().toString() +
            "." +
            val2?.documentname.split(".").pop().toLowerCase();
          formData.append(fileName, val2?.data);
          fileList.push({
            id: 0,
            sl: parseInt(val.tableData.id),
            fileName: fileName,
            active: 1,
          });
        });
      }
    });
    const master = {
      id: styleCommentData?.id || 0,
      buyerName: selectedBuyer.label,
      buyerId: parseInt(selectedBuyer.value),
      seasonName: selectedSeason.label,
      seasonId: parseInt(selectedSeason.value),
      styleName: selectedStyle.label,
      styleId: parseInt(selectedStyle.value),
      detailsData: detailsList,
      fileList: fileList,
      active: 1,
      ...globalValue,
    };
    formData.append("metadata", JSON.stringify(master));

    if (detailsList.length > 0) {
      await instance
        .post("sample/Smp_Style_Comments_Insert_Update", formData)
        .then((res) => {
          var v = res.data.res;
          if (parseInt(v) > 0) {
            resetAll();
            toast.success("Successfully Saved !");
            getGrid(1, true);
          } else {
            toast.error("Not Saved !");
          }
        });
    } else {
      toast.error("No new Data Added !");
    }
    setIsSubmitDisabled(false);
  };
  const resetAll = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setSampleOption([]);
    setCommentsTypeOption([]);
    setDetailsData([]);
    resetDetails();
  };

  const resetDetails = () => {
    setSelectedSampleType({ label: "", value: 0 });
    setSelectedCommentsType({ label: "", value: 0 });
    setRemarks("");
    // setDetailsData([]);
    setPictures([]);
  };
  const resetAll2 = () => {
    setSelectedBuyer2({ label: "", value: 0 });
    setSeasonOption2([]);
    setSelectedSeason2({ label: "", value: 0 });
    setStyleOption2([]);
    setSelectedStyle2({ label: "", value: 0 });
    getGrid(1, true);
  };

  return (
    <>
      <ToastLoad />
      <div className="card mb-2" style={{ marginTop: "-15px" }}>
        <div
          className="form-row card-body p-0 m-0 pt-2"
          style={{ backgroundColor: "#FFE797" }}
        >
          <div className="form-group col-md-2 p-0 m-0">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Buyer:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        control: (provided) => ({
                          ...provided,
                          minHeight: "35px",
                          height: "35px",
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                        setSelectedSeason({ label: "", value: 0 });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: 0 });
                        setSampleOption([]);
                        setCommentsTypeOption([]);
                        setDetailsData([]);
                        resetDetails();
                        loadSeasonOptions(e.value);
                      }}
                      value={{
                        value: selectedBuyer.value,
                        label: selectedBuyer.label,
                      }}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2 p-0 m-0">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Season:
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          control: (provided) => ({
                            ...provided,
                            minHeight: "35px",
                            height: "35px",
                          }),
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={seasonOption}
                        onChange={(e) => {
                          setSelectedSeason({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedStyle({ label: "", value: 0 });
                          setSampleOption([]);
                          setCommentsTypeOption([]);
                          setDetailsData([]);
                          resetDetails();
                          loadStyleOptions(e.value);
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
          <div className="form-group col-md-2 p-0 m-0">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Style :
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          control: (provided) => ({
                            ...provided,
                            minHeight: "35px",
                            height: "35px",
                          }),
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={styleOption}
                        onChange={(e) => {
                          setSelectedStyle({
                            label: e.label,
                            value: e.value,
                          });
                          setSampleOption([]);
                          setCommentsTypeOption([]);
                          setDetailsData([]);
                          resetDetails();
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
          <div className="form-group col-md-2 d-flex flex-column align-items-start  p-0 m-0 pl-5">
            <div className="row p-0 m-0 ">
              <button
                type="button"
                className="btn btn-info rounded p-2"
                onClick={() => {
                  setSampleOption([]);
                  setCommentsTypeOption([]);
                  setDetailsData([]);
                  resetDetails();
                  loadDataList(
                    selectedBuyer.value,
                    selectedSeason.value,
                    selectedStyle.value
                  );
                }}
                data-toggle="tooltip"
                data-placement="Find"
                title="Find"
              >
                <i className="fa fa-search"> </i>
              </button>
              <button
                type="button"
                className="btn btn-danger rounded p-2"
                onClick={() => resetAll()}
                data-toggle="tooltip"
                data-placement="Reset"
                title="Reset"
              >
                <i className="fa fa-repeat"> </i>
              </button>
            </div>
          </div>
        </div>
        {sampleOption.length > 0 && (
          <div
            className="form-row card-body p-0 m-0 pt-2"
            style={{ backgroundColor: "#FAFDD6" }}
          >
            <div className="form-group col-md-2  p-0 m-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Stage:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          control: (provided) => ({
                            ...provided,
                            minHeight: "35px",
                            height: "35px",
                          }),
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={sampleOption}
                        onChange={(e) => {
                          setSelectedSampleType({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedRoot({ value: e.label2, label: e.label3 });
                        }}
                        value={{
                          value: selectedSampleType.value,
                          label: selectedSampleType.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2  p-0 m-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">
                    Comments Type:
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          control: (provided) => ({
                            ...provided,
                            minHeight: "35px",
                            height: "35px",
                          }),
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={commentsTypeOption}
                        onChange={(e) => {
                          setSelectedCommentsType({
                            label: e.label,
                            value: e.value,
                            label2: e.label2,
                            label3: e.label3,
                            label4: e.label4,
                            label5: e.label5,
                          });
                        }}
                        value={{
                          value: selectedCommentsType.value,
                          label: selectedCommentsType.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-4 p-0 m-0 pr-2">
              <div className="row">
                <div className="col-md-2 text-right">
                  <label className="control-label required">Remarks:</label>
                </div>
                <div className="col-md-10">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2 bg-warning p-0 m-0">
              <div className="row p-0">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Add File:</label>
                </div>
                <div className="col-md-8 ">
                  <label
                    htmlFor="upload-button-1"
                    className="btn btn-sm btn-primary rounded"
                  >
                    <i className="fa fa-upload"></i> Upload File
                  </label>

                  <input
                    type="file"
                    accept="application/pdf, image/*"
                    id="upload-button-1"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      handleChangeUpload(e);
                    }}
                  />
                </div>
              </div>

              {pictures.length > 0
                ? pictures.map((imgurl, index) => (
                    <div className="form-row pt-1 pl-3 p-0 m-0">
                      <div className="form-group col-md-12 p-0 m-0">
                        <div className="row">
                          <div className="form-group col-md-2">
                            <button
                              style={{
                                padding: ".25rem .4rem",
                                fontSize: ".875rem",
                                lineHeight: "1.6",
                                borderRadius: ".2rem",
                              }}
                              className="btn btn-danger m-0 rounded-0"
                              onClick={() => deleteFile(index)}
                              type="button"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Delete"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </div>
                          <div
                            className="form-group col-md-9 text-center p-0 m-0"
                            style={{
                              border: "2px solid black",
                              height: "35px",
                              padding: "0px",
                              overflow: "hidden",
                            }}
                          >
                            {imgurl.url.endsWith(".pdf") ? (
                              <small style={{ wordBreak: "break-word" }}>
                                {imgurl.documentname}
                              </small>
                            ) : (
                              <img
                                src={imgurl.url}
                                alt={imgurl.documentname}
                                style={{
                                  maxWidth: "100%",
                                  maxHeight: "100px",
                                  objectFit: "contain",
                                }}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                : ""}
            </div>

            <div className="col-md-2 d-flex justify-content-between align-items-center w-100">
              <div>
                <button
                  type="button"
                  className="btn btn-info rounded p-2 me-2"
                  onClick={() => addToList()}
                  title="Find"
                >
                  <i className="fa fa-plus"></i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger rounded p-2"
                  onClick={() => resetDetails()}
                  title="Reset"
                >
                  <i className="fa fa-repeat"></i>
                </button>
              </div>
              <div>
                <button
                  type="button"
                  className="btn btn-success rounded p-2"
                  disabled={isSubmitDisabled || detailsData.length < 1}
                  onClick={() => SubmitAll()}
                >
                  Submit
                </button>
              </div>
            </div>

            <div className="form-group col-md-12 p-0 m-0">
              <MaterialTable
                columns={columns}
                data={detailsData.sort((a, b) => b.id - a.id)}
                style={{
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                icons={tableIcons}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  showTitle: false,

                  defaultExpanded: true,
                  headerStyle: {
                    textAlign: "center",
                    padding: "5px",
                    position: "sticky",
                    backgroundColor: "#E9E294",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  cellStyle: (cellValue, rowData) => {
                    return {
                      padding: "0px 0px 0px 10px",
                      backgroundColor:
                        parseInt(rowData?.id) > 0 ? "" : "#ffefddff",
                    };
                  },
                  maxBodyHeight: "250px",
                }}
                // components={{
                //   GroupRow: (props) => {
                //     const groupData = props.data; // data of this group
                //     console.log(props);
                //     return <div>{groupData?.stage}</div>;
                //   },
                // }}
              />
            </div>
          </div>
        )}
      </div>

      <div
        className="form-row card-body p-0 m-0 pt-2"
        style={{ backgroundColor: "#B6CEB4" }}
      >
        <div className="form-group col-md-2 p-0 m-0 pl-3">
          <h4 style={{ color: "#71797E" }}> Style Comment List</h4>
        </div>
        <div className="form-group col-md-2 p-0 m-0 ">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Buyer:</label>
            </div>
            <div className="col-md-8">
              <Controller
                render={() => (
                  <Select
                    styles={{
                      control: (provided) => ({
                        ...provided,
                        minHeight: "35px",
                        height: "35px",
                      }),
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={buyerOption}
                    onChange={(e) => {
                      setSelectedBuyer2({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedSeason2({ label: "", value: 0 });
                      setStyleOption2([]);
                      setSelectedStyle2({ label: "", value: 0 });
                      loadSeasonOptions2(e.value);
                    }}
                    value={{
                      value: selectedBuyer2.value,
                      label: selectedBuyer2.label,
                    }}
                  />
                )}
                name="buyerid"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-md-2 p-0 m-0 ">
          <div className="form-horizontal p-0 m-0 ">
            <div className="row form-group">
              <label className="col-md-4  control-label">Season:</label>
              <div className="col-md-8">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        control: (provided) => ({
                          ...provided,
                          minHeight: "35px",
                          height: "35px",
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={seasonOption2}
                      onChange={(e) => {
                        setSelectedSeason2({
                          label: e.label,
                          value: e.value,
                        });
                        setSelectedStyle2({ label: "", value: 0 });
                        loadStyleOptions2(e.value);
                      }}
                      value={{
                        value: selectedSeason2.value,
                        label: selectedSeason2.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="form-group col-md-2 p-0 m-0 ">
          <div className="form-horizontal p-0 m-0 ">
            <div className="row form-group">
              <label className="col-md-4  control-label">Style :</label>
              <div className="col-md-8">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        control: (provided) => ({
                          ...provided,
                          minHeight: "35px",
                          height: "35px",
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={styleOption2}
                      onChange={(e) => {
                        setSelectedStyle2({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedStyle2.value,
                        label: selectedStyle2.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="form-group col-md-2 d-flex flex-column align-items-start  p-0 m-0 pl-5">
          <div className="row p-0 m-0 ">
            <button
              type="button"
              className="btn btn-info rounded p-2"
              onClick={() => {
                getGrid(1, false);
              }}
              data-toggle="tooltip"
              data-placement="Find"
              title="Find"
            >
              <i className="fa fa-search"> </i>
            </button>
            <button
              type="button"
              className="btn btn-danger rounded p-2"
              onClick={() => resetAll2()}
              data-toggle="tooltip"
              data-placement="Reset"
              title="Reset"
            >
              <i className="fa fa-repeat"> </i>
            </button>
          </div>
        </div>
      </div>
      <DataTable
        title={"Style Comment List"}
        noHeader={true}
        columns={styleCommentsColumns}
        data={data?.items}
        highlightOnHover
        pagination
        paginationServer
        paginationTotalRows={data?.totalCount}
        paginationPerPage={countPerPage}
        paginationComponentOptions={{
          noRowsPerPage: true,
        }}
        onChangePage={(page) => setPage(page)}
        customStyles={customStyles}
      />
    </>
  );
}
export default StyleComments;
