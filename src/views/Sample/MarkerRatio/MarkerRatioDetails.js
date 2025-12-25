import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import ImageBaseURL from "src/axios/ImageUrl";

import PatternView from "../PatternCheck/components/PatternView";
require("./MarkerStyle.css");
// import PatternView from "./../components/PatternView";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MarkerRatioDetails() {
  const { Id } = useParams();

  // const useStyles = makeStyles((theme) => ({
  //   root: {
  //     backgroundColor: theme.palette.background.paper,
  //     width: "1080",
  //   },
  // }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
    fontSize: "15px",
  };

  const inputStyle2 = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
    fontSize: "13px",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);

  const theme = useTheme();
  const [sampleRequsition, setSampleRequsition] = useState({
    requisitionDate: "",
    SampleType: "",
    ShortName: "",
    RequisitionNo: "",
    buyerId: "",
    buyer: "",
    brand: "",
    Year: "",
    season: "",
    Style: "",
    Article: "",
    smv: "",
    ItemName: "",
    Model: "",
    StyleStatus: "",
    BuyerTentativeDate: "",
    stage: "",
    trimcarddate: "",
    materialdate: "",
    Remarks: "",
    sizeDetails: [],
    printDetails: [],
    washDetails: [],
    embroideryDetails: [],
    pictures: [],
  });

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  // first part
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [uniqueData, setUniqueData] = useState([]);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  //------------------ Pattern View

  //**************************** Fabric Requisition
  const [markerName, setMarkerName] = useState();
  const [baseColorOption, setBaseColorOption] = useState([]);
  const [selectedBaseColor, setSelectedBaseColor] = useState({
    label: "",
    value: 0,
  });
  const [variantOption, setVariantOption] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState({
    label: "",
    value: 0,
  });
  const [item, setItem] = useState({ label: "", value: 0 });
  const [itemDesc, setItemDesc] = useState();
  const [rollOption, setRollOption] = useState([]);
  const [selectedRoll, setSelectedRoll] = useState({
    label: "",
    value: 0,
  });
  const [shrinkage, setShrinkage] = useState();
  const [createDate, setCreateDate] = useState(Date.now());
  const [noOfParts, setNoOfParts] = useState();
  const [markerLength, setMarkerLength] = useState();
  const [efficiency, setEfficiency] = useState();
  const [consumption, setConsumption] = useState();
  const [dataLevel, setDataLevel] = useState(0);

  const [sizeRatio, setSizeRatio] = useState([]);
  const [total, setTotal] = useState(0);

  const [data, setData] = useState([]);

  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //   var username = decoded.fullname;

  //**************************** Image
  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);

  useEffect(() => {
    GetByID();
    loadBaseColor(Id);
    getDateTime();
  }, []);

  const handleDownload = async (fileName) => {
    debugger;
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_API
        }sample/DownloadFileS/${encodeURIComponent(fileName)}`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();

      // Cleanup
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading file ${fileName}:`, error);
    }
  };

  const loadGarmentsColor = (reqid, r3code) => {
    setSelectedGmtColor({ value: 0, label: "" });
    instance
      .post(
        `MaterialsReceive/get_colorcode_by_req/${encodeURIComponent(
          reqid
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        var color = res.data.res;
        setGmtColorOption(color);
      });
  };

  const loadBaseColor = (RequisitionId) => {
    instance
      .post(
        `MaterialsRequisition/get_marker_base_color/${encodeURIComponent(
          RequisitionId
        )}`
      )
      .then((res) => setBaseColorOption(res.data.res));
  };

  const onInputChange = (name, data, e) => {
    sizeRatio.forEach((element) => {
      if (element.size == data.size) {
        element[name] = e.target.value;
      }
      setSizeRatio(sizeRatio);
    });

    var vRatioTotal = 0;

    sizeRatio.forEach((element) => {
      vRatioTotal =
        parseInt(vRatioTotal) + parseInt(element.ratio ? element.ratio : 0);
    });
    setTotal(vRatioTotal);
  };

  const getDateTime = () => {
    var vDate;
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    vDate = now.toISOString().slice(0, 16);
    setCreateDate(vDate);
  };

  const GetByID = async () => {
    //debugger;
    return instance
      .post(
        `MaterialsRequisition/get_marker_info_by_id/${encodeURIComponent(Id)}`
      )
      .then((res) => {
        //debugger;
        var result = JSON.parse(res.data.res);
        loadGarmentsColor(Id);
        setSampleRequsition({
          requisitionDate: result[0].requisitionDate,
          SampleType: result[0].SampleType,
          ShortName: result[0].ShortName,
          RequisitionNo: result[0].RequisitionNo,
          buyerId: result[0].buyerid,
          buyer: result[0].buyer,
          brand: result[0].brand,
          Year: result[0].Year,
          season: result[0].season,
          Style: result[0].Style,
          Article: result[0].Article,
          smv: result[0].smv,
          ItemName: result[0].ItemName,
          Model: result[0].Model,
          StyleStatus: result[0].StyleStatus,
          BuyerTentativeDate: result[0].BuyerTentativeDate,
          stage: result[0].stage,
          trimcarddate: result[0].trimcarddate,
          materialdate: result[0].materialdate,
          Remarks: result[0].Remarks,
          sizeDetails: result[0].sizeDetails,
          printDetails: result[0].printDetails,
          washDetails: result[0].washDetails,
          embroideryDetails: result[0].embroideryDetails,
          pictures: result[0].documentDetails,
        });

        setDataLevel(result[0].IncrementLevelId);

        var vArray = [];

        result[0].markerDetails.map((e) => {
          e.sizeRatioData = JSON.parse(e.ratioData);
          e.pictureFileData = JSON.parse(e.documentData);
          vArray.push(e);
        });

        //Geting Document
        vArray.map((e) => {
          if (e.url) {
            instance
              .post(
                `MaterialsRequisition/DownloadImageFromFtpServer/${encodeURIComponent(
                  parseInt(e.requisitionid)
                )}/${encodeURIComponent(e.url)}`
              )
              .then((response) => { });
          }
        });
      });
  };

  const materiallist = async (colorid) => {
    console.log(colorid);
    setUniqueData([]);
    setData([]);
    if (colorid) {
      instance
        .post(
          `MaterialsRequisition/get_marker_and_size_ratio_byid/${encodeURIComponent(
            Id
          )}/${encodeURIComponent(colorid)}`
        )
        .then((response) => {
          //debugger;
          var rslt = JSON.parse(response.data.res);
          console.log(rslt);
          if (rslt) {
            setData(rslt);
            var detailsData = rslt;

            const unique = detailsData.filter(
              (elem, index) =>
                detailsData.findIndex(
                  (obj) => obj.itemcategoryname == elem.itemcategoryname
                ) == index
            );
            var sortData = unique.sort(
              (a, b) => a.itemcategoryid - b.itemcategoryid
            );
            setUniqueData([...sortData]);

            rslt.map((rst) => {
              if (
                rst.documenturl != "" &&
                rst.documenturl != null &&
                rst.documenturl != undefined
              ) {
                let imgform = new FormData();
                imgform.append("id", parseInt(Id));
                // imgform.append("File", elecment.data);
                imgform.append("imageurl", rst.documenturl);
                imgform.append("userid", globalValue.userid);
                imgform.append("adloginid", globalValue.adloginid);
                instance
                  .post(
                    `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                      Id
                    )}/${encodeURIComponent(rst.documenturl)}`,
                    imgform
                  )
                  .then((response) => {
                    console.log(response);
                  });
              }

              if (rst.pictureFileData.length > 0) {
                rst.pictureFileData.forEach((elecment) => {
                  if (
                    elecment.url != "" &&
                    elecment.url != null &&
                    elecment.url != undefined
                  ) {
                    let form = new FormData();
                    form.append("id", elecment.id);
                    form.append("requisitionid", parseInt(Id));
                    form.append("File", elecment.data);
                    form.append("documentUrl", elecment.url);
                    form.append("remarks", "");
                    form.append("active", 1);
                    form.append("userid", globalValue.userid);
                    form.append("adloginid", globalValue.adloginid);

                    instance
                      .post(
                        `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                          Id
                        )}/${encodeURIComponent(elecment.url)}`,
                        form
                      )
                      .then((response) => {
                        // resetForm();
                        console.log(response);
                      });
                  }
                });
              }
            });
          } else {
            toast.error("No Data Found");
          }
        });
    } else {
      toast.error("Please Select a Color");
    }
  };

  var Columns = [
    {
      title: "file/ photo",
      field: "pictureFileData",
      headerStyle: {
        minWidth: 300,
        maxWidth: 300,
        textAlign: "center",
        backgroundColor: "#808000",
        padding: "5px",
      },
      cellStyle: {
        minWidth: 300,
        maxWidth: 300,
        padding: "5px",
      },

      render: (rowData) => {
        return (
          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-md-4 text-right">
                <label
                  for={rowData.tableData.id == 0 ? 1 : rowData.tableData.id + 1}
                  // style={{ margin: "0px 0px 5px 10px" }}
                  className="d-flex flex-column justify-content-center align-items-center p-3"
                >
                  <i className="fa fa-upload fa-2xl"></i>

                  <h3 className="text-center">Upload File</h3>
                </label>
              </div>
              <div className="col-md-8">
                <input
                  // multiple
                  type="file"
                  id={rowData.tableData.id == 0 ? 1 : rowData.tableData.id + 1}
                  style={{ display: "none" }}
                  onChange={(e) => {
                    //debugger;
                    handleChangeUpload(e, rowData);
                  }}
                />

                {
                  // rowData?.pictureFileData?.length > 0?
                  rowData.pictureFileData.map((imgurl, index) => (
                    <div className="form-row pt-1">
                      <div className="form-group col-md-4">
                        <button
                          style={{ borderRadius: "4px" }}
                          className="btn btn-danger p-1"
                          type="button"
                          onClick={() => deleteFile(rowData, imgurl)}
                        >
                          delete
                        </button>
                      </div>
                      <div className="form-group col-md-4">
                        {/* <a
                          href={
                            imgurl.id
                              ? ImageBaseURL + "SampleImages/" + imgurl.url
                              : imgurl.url
                          }
                      
                          download={imgurl.url.split("3000")[1]}
                          target="_blank"
                          rel="noreferrer"
                        > */}
                        <img
                          onClick={() => handleDownload(imgurl.url)}
                          src={
                            imgurl.id
                              ? ImageBaseURL + "SampleImages/" + imgurl.url
                              : imgurl.url
                          }
                          alt={
                            parseInt(imgurl.id) > 0
                              ? imgurl.url
                              : imgurl.data.name
                          }
                          width="100"
                          height="90"
                          style={{
                            border: "2px solid black",
                            borderRadius: "4px",
                          }}
                        />
                        {/* </a> */}
                      </div>
                    </div>
                  ))
                  // : ""
                }
              </div>
            </div>
          </div>
        );
      },
    },
    // {
    //   title: "level",
    //   field: "dataLevel",
    //   width: 50,
    //   defaultSort: "desc",
    // },
    {
      title: "ratio",
      field: "sizeRatioData",
      headerStyle: {
        minWidth: 400,
        maxWidth: 800,
        maxHeight: 100,
        textAlign: "center",
        backgroundColor: "#8A9A5B",
        padding: "5px",
      },
      cellStyle: {
        minWidth: 400,
        maxWidth: 800,
        maxHeight: 100,
        padding: "5px",
      },

      render: (rowData) => {
        return (
          <div
            className="form-row"
            style={{
              backgroundColor: "#5CB3FF",
              padding: "8px 0px 3px 0px",
              borderRadius: "4px",
              // marginBottom: "3px",
            }}
          >
            <div style={{ width: "100%", height: "100%", overflow: "auto" }}>
              <table className="table table-bordered table-hover">
                <thead>
                  <tr style={{ textAlign: "center" }}>
                    <td
                      style={{
                        fontSize: "13px",
                        verticalAlign: "middle",
                        textAlign: "center",
                      }}
                    >
                      Size:
                    </td>
                    {rowData.sizeRatioData.length > 0 &&
                      rowData.sizeRatioData.map((element, idx) => (
                        <th
                          key={idx + 1}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "#8FBC8F",
                            color: "white",
                          }}
                        >
                          <h5>
                            {" "}
                            <b>{element.size}</b>
                          </h5>
                        </th>
                      ))}
                    <td
                      style={{
                        fontSize: "13px",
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
                        fontSize: "13px",
                        verticalAlign: "middle",
                        textAlign: "center",
                      }}
                    >
                      Ratio:
                    </td>

                    {rowData.sizeRatioData &&
                      rowData.sizeRatioData.map((element, idx) => (
                        <>
                          <td
                            key={idx + 9}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                            }}
                          >
                            <input
                              style={inputStyle2}
                              name="ratio"
                              type="number"
                              defaultValue={
                                element?.ratio ? parseFloat(element?.ratio) : ""
                              }
                              onChange={(e) => {
                                //debugger;

                                rowData.sizeRatioData[idx].userid =
                                  globalValue.userid;
                                rowData.sizeRatioData[idx].adloginid =
                                  globalValue.adloginid;
                                rowData.sizeRatioData[idx].ssogno = 0;

                                var summedRatio = 0;
                                rowData.sizeRatioData[idx].ratio = parseFloat(
                                  e.target.value
                                );
                                setData((data) => [...data]);

                                rowData.sizeRatioData.map((dt) => {
                                  summedRatio =
                                    parseFloat(summedRatio) +
                                    parseFloat(dt.ratio ? dt.ratio : 0);
                                });

                                rowData.sizeRatioData[0].ratiototal =
                                  parseFloat(summedRatio);

                                setData((data) => [...data]);
                              }} // onInputChange("ratio", element, e)
                            />
                          </td>
                        </>
                      ))}
                    <td
                      style={{
                        fontSize: "13px",
                        verticalAlign: "middle",
                        textAlign: "center",
                      }}
                    >
                      {rowData.sizeRatioData[0].ratiototal.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      },
    },

    {
      title: "marker name",
      field: "markername",
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div>
            <input
              style={inputStyle2}
              name="markername"
              // type="number"
              defaultValue={rowData.markername ? rowData.markername : ""}
              onChange={(e) => {
                //debugger;
                rowData.markername = e.target.value;
              }}
            // readOnly
            />
          </div>
        );
      },

      width: 150,
    },
    {
      title: "no of parts",
      field: "noofparts",
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div>
            <input
              style={inputStyle2}
              name="noofparts"
              type="number"
              defaultValue={rowData.noofparts ? rowData.noofparts : ""}
              onChange={(e) => (rowData.noofparts = parseInt(e.target.value))}
            // readOnly
            />
          </div>
        );
      },
      width: 150,
    },
    {
      title: "length",
      field: "markerlength",
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div>
            <input
              style={inputStyle2}
              name="markerlength"
              type="number"
              defaultValue={rowData.markerlength ? rowData.markerlength : ""}
              onChange={(e) =>
                (rowData.markerlength = parseFloat(e.target.value))
              }
            // readOnly
            />
          </div>
        );
      },
      width: 150,
    },
    {
      title: "efficiency",
      field: "efficiency",
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div>
            <input
              style={inputStyle2}
              name="efficiency"
              type="number"
              defaultValue={rowData.efficiency ? rowData.efficiency : ""}
              onChange={(e) =>
                (rowData.efficiency = parseFloat(e.target.value))
              }
            // readOnly
            />
          </div>
        );
      },
      width: 150,
    },

    {
      title: "consumption",
      field: "consumption",
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div>
            <input
              style={inputStyle2}
              name="consumption"
              type="number"
              defaultValue={rowData.consumption ? rowData.consumption : ""}
              onChange={(e) =>
                (rowData.consumption = parseFloat(e.target.value))
              }
            // readOnly
            />
          </div>
        );
      },
      width: 150,
    },

    {
      title: "SF/ST Code",
      field: "stcode",
      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },
    {
      title: "Placement /Part",
      field: "placement",
      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },

    {
      title: "Fab. GridValue /ColorName",
      field: "colorname",

      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },
    {
      title: "Fabric/Model/ PDM",
      field: "pdm_sundrisecode",

      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },
    {
      title: "Component / Description",
      field: "component_description",
      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },

    {
      title: "Cutable Width",
      field: "cuttablewidth",

      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },
    {
      title: "Shrinkage Steam",
      field: "shrinkagesteam",

      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },

    {
      title: "Shrinkage Wash",
      field: "shrinkagewash",

      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },

    {
      title: "create by",
      field: "makercreatebyname",
      width: 150,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
    },
  ];

  const resetForm = (status) => {
    if (status == "SaveReset") {
      setData([]);
      setDataLevel(0);
    }

    setMarkerName("");
    setSelectedBaseColor({
      label: "",
      value: 0,
    });
    setSelectedVariant({
      label: "",
      value: 0,
    });
    setVariantOption([]);
    setItem({
      label: "",
      value: 0,
    });
    setItemDesc("");
    setRollOption([]);
    setSelectedRoll({
      label: "",
      value: 0,
    });
    setShrinkage("");
    setNoOfParts("");
    setMarkerLength("");
    setEfficiency("");
    setConsumption("");

    setTotal(0);
    getDateTime();

    setSizeRatio([]);
    setPictures([]);
    setIsSubmitDisabled(false);
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  /********************Image Upload***********************/

  const handleChangeUpload = (e, rowData) => {
    //debugger;
    if (rowData.pictureFileData.length > 0) {
      toast.error("File/Photo already added");
    } else {
      const tempArr = [];
      [...e.target.files].forEach((file) => {
        tempArr.push({
          data: file,
          url: URL.createObjectURL(file),
        });
      });

      rowData.pictureFileData.push(...tempArr);
      setData((data) => [...data]);
      setPictures([...pictures, ...tempArr]);
      setPicturesShow(true);
    }
  };

  function deleteFile(rowData, data) {
    //debugger;
    if (parseInt(data.id) > 0) {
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
                      `MaterialsRequisition/delete_marker_documentDetails_by_id/${encodeURIComponent(
                        data.id
                      )}/${encodeURIComponent(globalValue.userid)}`
                    )
                    .then((res) => {
                      if (res) {
                        toast.success("SuccessFully Deleted");
                        // const s = pictures.filter((item, index) => index !== e);
                        // setPictures(s);
                        rowData.pictureFileData = [];
                        setPictures([]);
                        setData((data) => [...data]);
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
    } else {
      rowData.pictureFileData = [];
      setPictures([]);
    }
  }

  const postAllData = () => {
    var vPostData = [];
    // //debugger;
    data.map((e) => {
      if (
        //parseInt(e.id) == 0 &&
        e.markername !== ""
      ) {
        e.userid = globalValue.userid;
        e.adloginid = globalValue.adloginid;
        e.dataLevel = e.tableData.id + 1;

        e.sizeRatioData.map((rd) => {
          rd.dataLevel = e.tableData.id + 1;
          rd.adloginid = globalValue.adloginid;
          rd.userid = globalValue.userid;
        });
        vPostData.push(e);
      }
    });
    //debugger;
    if (vPostData.length > 0) {
      instance
        .post(
          "MaterialsRequisition/AddUpdateMarkerInfo",
          JSON.stringify(vPostData)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);

          // Save Image

          vPostData.map((e) => {
            //debugger;
            e.pictureFileData.length > 0 &&
              e.pictureFileData.map((ele) => {
                let form = new FormData();
                form.append("requisitionid", parseInt(e.requisitionid));
                form.append("dataLevel", parseInt(e.dataLevel));
                form.append("File", ele.data);
                form.append("documentUrl", ele.url);
                form.append("active", 1);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);
                instance
                  .post(
                    "MaterialsRequisition/CreateUpdateMarkerImageFtpServer",
                    form
                  )
                  .then((response) => {
                    console.log(response);
                  });
              });
          });

          if (parseInt(vMasterId) > 0) {
            toast.success("Successfully Saved");
            setTimeout(function () {
              resetForm("SaveReset");
              backToList();
            }, 2000);
          } else {
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Details data not found!!!`);
      setIsSubmitDisabled(false);
    }
  };

  const handleRowDelete = (deleteData, resolve) => {
    if (parseInt(deleteData.id) > 0) {
      const masterData = {};
      masterData.id = deleteData.id;
      masterData.requisitionid = Id;
      masterData.status = "RowDelete";

      const master = { ...masterData, ...globalValue };

      instance
        .post("MaterialsRequisition/DeleteMarkerInfo", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            const dataDelete = [...data];
            dataDelete.splice(deleteData.tableData.id, 1);
            setData([...dataDelete]);

            toast.success(`Successfully Deleted`);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      const dataDelete = [...data];
      dataDelete.splice(deleteData.tableData.id, 1);
      setData([...dataDelete]);
      toast.success(`Successfully Deleted`);
    }

    resolve();
  };

  const cellStyle = { fontSize: "12px" };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <PatternView Id={Id} />

          <br></br>

          <hr className="style-four"></hr>

          <br></br>
        </div>
        <div className="form-row pt-2">
          <div className="form-group col-md-3 pt-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">GMT Color:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  control={control}
                  name="id"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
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
                      options={gmtColorOption}
                      onChange={(val) =>
                        onChange(
                          (val.label, val.value, val.quantity),
                          setSelectedGmtColor({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedGmtColor.label,
                        value: selectedGmtColor.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3 pt-2">
            <div className="pull-left">
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-info ml-3"
                onClick={() => {
                  materiallist(selectedGmtColor.value);
                }}
                data-toggle="tooltip"
                data-placement="Find"
                title="Find"
              >
                <i className="fa fa-search"> </i>
              </button>
            </div>
          </div>
        </div>

        {uniqueData.length > 0
          ? uniqueData.map((element, idx, arr) => {
            return (
              <div
                className="form-group col-md-12"
                style={{ borderTop: "5px solid black", paddingTop: "10px" }}
              >
                <h2>{element.itemcategoryname}</h2>
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        columns={Columns}
                        data={data.filter(
                          (c) =>
                            c.itemcategoryname == element.itemcategoryname
                        )}
                        style={{
                          boxShadow: "none",
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                        }}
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

                            fontSize: "11px",
                            textAlign: "left",
                            textTransform: "uppercase",

                            paddingTop: "9px",
                            paddingBottom: "9px",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: 25,
                            fontSize: "12px",
                            textAlign: "left",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 25,
                            padding: 2,
                          },
                          width: "900px",
                          minBodyHeight: "300px",
                          maxBodyHeight: "400px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -0,
                          addRowPosition: "first",
                        }}
                        editable={{
                          onRowDelete: (deleteData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleRowDelete(deleteData, resolve);
                                resolve();
                              }, 700);
                            }),
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              </div>
            );
          })
          : ""}
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="pull-right" style={{ paddingLeft: "40px" }}>
              <button
                className="btn btn-success"
                onClick={(e) => {
                  postAllData();
                }}
                disabled={isSubmitDisabled}
                style={{ borderRadius: "4px" }}
              >
                {" "}
                <i className="fa fa-floppy-o "></i> Submit
              </button>
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-danger"
                onClick={pageReload}
              >
                <i className="fa fa-repeat"> </i> Reset All
              </button>
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-warning"
                onClick={backToList}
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
export default MarkerRatioDetails;
