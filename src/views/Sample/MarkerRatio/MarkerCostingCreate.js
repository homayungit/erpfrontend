import React, { useEffect, useState, useContext, Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import Select from "react-select";
import { useHistory, useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { confirmAlert } from "react-confirm-alert";
import PatternView from "./CostingComponents/CostingPatternView.jsx";
import ImageBaseURL from "src/axios/ImageUrl";


function MarkerCostingCreate() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [loading, setLoading] = useState(true);
  const { Id, RequisitionNo } = useParams();

  const [sizeData, setSizeData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  const [sizeGroupList, setSizeGroupList] = useState([]);
  const [selectedSizeGroup, setselectedSizeGroup] = useState({
    label: "",
    value: 0,
  });
  const [upData, setUpData] = useState({});
  const [pictures, setPictures] = useState([]);
  const [ratioData, setRatioData] = useState([]);
  const [passFail, setPassFail] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [gmtColorOption, setGmtColorOption] = useState([]);

  const [uomDropdownList, setUomDropdownList] = useState([
    {
      label: "YDS",
      value: 1,
    },
    {
      label: "MTR",
      value: 2,
    },
  ]);

  const { register, control, reset } = useForm({
    mode: "onTouched",
  });
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });

  const backToList = () => {
    history.goBack();
    reset();
  };
  const pageReload = () => {
    window.location.reload(false);
  };

  const handleDownload = async (fileName) => {
    debugger;
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_API
        }MerchantConsumption/DownloadFileS/${encodeURIComponent(fileName)}`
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

  const FindMarkerMakeRatio = async (colorid, sizegroup) => {
    setSizeData([]);
    setPictures([]);
    setRatioData([]);
    if (Id && colorid && sizegroup) {
      instance
        .post(
          `MerchantConsumption/get_costing_group_ratio/${Id}/${colorid}/${sizegroup}`
        )
        .then((response) => {
          var rslt = JSON.parse(response.data.res);
          setRatioData(rslt);
        });

      instance
        .post(
          `MerchantConsumption/get_costing_cons_marker_make_ratio/${Id}/${colorid}/${sizegroup}`
        )
        .then((response) => {
          var rslt = JSON.parse(response.data.res);

          const unique = rslt
            .filter(
              (elem, index) =>
                rslt.findIndex((obj) => obj.itemname == elem.itemname) == index
            )
            .sort((a, b) => a.itemid - b.itemid);
          setUniqueData([...unique]);

          setSizeData(rslt);
          setIsSubmitDisabled(false);
          if (rslt.length > 0) {
            rslt.forEach((elecment) => {
              if (elecment.url) {
                instance
                  .post(
                    `MerchantConsumption/DownloadCostingConsumptionDocumentsFromFtpServer/${encodeURIComponent(
                      Id
                    )}/${encodeURIComponent(elecment.url)}`
                  )
                  .then((response) => {
                    // resetForm();
                    //console.log(response);
                  });
              }
            });
          } else {
            toast.error("No Data Found");
          }
        });
    } else {
      toast.error("Please Select a Color and Size Group");
    }
  };

  useEffect(() => {
    loadGarmentsColor(Id);
    loadSizeGroup(Id);
    GetAllCheckList();
  }, []);

  const loadGarmentsColor = (reqid) => {
    setSelectedGmtColor({ value: 0, label: "" });
    instance
      .post(`MerchantConsumption/Get_gmt_color_by_req/${reqid}`)
      .then((res) => {
        var color = res.data.res;
        setGmtColorOption(color);
      });
  };

  const loadSizeGroup = (reqid) => {
    instance
      .post(`MerchantConsumption/Get_size_group_by_req/${reqid}`)
      .then((res) => {
        //debugger;
        let result = res.data.res;
        setSizeGroupList(result);
      });
  };

  const GetAllCheckList = async () => {
    try {
      setLoading(true);
      return instance
        .post(
          `MerchantConsumption/get_all_checklist/${encodeURIComponent(
            parseInt(Id)
          )}/${encodeURIComponent(1)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          result.forEach((master) => {
            master.userid = globalValue.userid;
            master.adloginid = globalValue.adloginid;
            master.groupsoptions.forEach((details) => {
              details.options = JSON.parse(details.options);
            });
          });
          setPassFail(result[0]?.passfail);

          setLoading(false);
        });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const customDropdownStyles = {
    control: (provided) => ({
      ...provided,
      paddingTop: "0px",
      minHeight: "38px",
      maxHeight: "38px",
      fontSize: "10px",
      padding: "0px",
      lineHeight: "12px",
    }),
    indicatorsContainer: (provided) => ({
      ...provided,
      height: "15px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      height: "18px",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      height: "5px",
    }),
    menu: (provided) => ({
      ...provided,
      fontSize: "12px",
      overflowY: "auto",
      zIndex: 9999,
    }),
  };

  const postAllData = () => {
    setIsSubmitDisabled(true);
    var data = [];
    var isFilled = true;
    sizeData.forEach((elecment) => {
      if (elecment.consumptionpcs) {
        data.push({
          gmtClrId: selectedGmtColor.value.toString(),
          merchantrequisitiondetailsid:
            elecment.merchantrequisitiondetailsid.toString(),
          materialcollectiondetailsid:
            elecment.materialcollectiondetailsid.toString(),
          reqId: Id.toString(),
          szGrpId: selectedSizeGroup.value.toString(),
          stcode: elecment.stcode.toString(),
          markername: elecment.markername.toString(),
          markerlength: elecment.markerlength.toString(),
          markeruom: elecment.markeruom.toString(),
          markeruomid: elecment.markeruomid.toString(),
          efficiency: elecment.efficiency.toString(),
          noofparts: elecment.noofparts.toString(),
          consumptionpcs: elecment.consumptionpcs.toString(),
          consumptiondzn: elecment.consumptiondzn.toString(),
        });
      } else {
        isFilled = false;
      }
    });

    if (isFilled) {
      var upData = {
        userId: globalValue.userid,
        adloginid: globalValue.adloginid,
        MarkerCostingList: data,
      };
      instance
        .post(
          "MerchantConsumption/AddUpdateMarkerCosting",
          JSON.stringify(upData)
        )
        .then((res) => {
          if (pictures.length != 0) {
            pictures.map((ele) => {
              let form = new FormData();
              form.append("id", "0");
              form.append("requisitionid", Id.toString());
              form.append("sizeGroupId", selectedSizeGroup.value.toString());
              form.append(
                "materialcollectiondetailsid",
                ele.materialcollectiondetailsid.toString()
              );
              form.append(
                "merchantrequisitiondetailsid",
                ele.merchantrequisitiondetailsid.toString()
              );
              form.append("colorId", selectedGmtColor.value.toString());
              form.append("File", ele.data);
              form.append("documentUrl", ele.url.toString());
              form.append("documentname", ele.documentname.toString());
              form.append("active", "1");
              form.append("userid", globalValue.userid.toString());
              form.append("adloginid", globalValue.adloginid.toString());

              instance
                .post(
                  "MerchantConsumption/CreateUpdateMarkerCostingConsumptionImageFtpServer",
                  form
                )
                .then((response) => { });
            });
            var delayInMilliseconds = 1000; //1 second
            setTimeout(function () {
              FindMarkerMakeRatio(
                selectedGmtColor.value,
                selectedSizeGroup.value
              );
              toast.success("Successfully Saved");
              setIsSubmitDisabled(false);
            }, delayInMilliseconds);
          }
          if (pictures.length === 0) {
            FindMarkerMakeRatio(
              selectedGmtColor.value,
              selectedSizeGroup.value
            );
            toast.success("Successfully Saved");
            setIsSubmitDisabled(false);
          }
        });
    } else {
      setIsSubmitDisabled(false);
      toast.error("Please Fill all the Consumption/pcs !");
    }
  };

  const handleChangeUpload = (e, rowData) => {
    if (rowData.url) {
      toast.error("File/Photo already added");
    } else {
      const tempArr = [];
      [...e.target.files].forEach((file) => {
        tempArr.push({
          rowid: rowData.tableData.id,
          stcode: rowData.stcode,
          pdm_sundrisecode: rowData.pdm_sundrisecode,
          color_pantoncode: rowData.color_pantoncode,
          materialcollectiondetailsid: rowData.materialcollectiondetailsid,
          merchantrequisitiondetailsid: rowData.merchantrequisitiondetailsid,
          colorname: rowData.colorname,
          itemcategoryid: rowData.itemcategoryid,
          ItemCategoryName: rowData.ItemCategoryName,
          placement: rowData.placement,
          data: file,
          url: URL.createObjectURL(file),
          documentname: file.name,
        });
      });

      rowData.url = tempArr[0].url;
      rowData.docName = tempArr[0].documentname;
      setPictures([...pictures, ...tempArr]);
    }
  };

  function deleteFile(rowData, docId, rowId) {
    //debugger;
    if (docId) {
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
                      `MerchantConsumption/delete_document_by_id/${encodeURIComponent(
                        docId
                      )}/${encodeURIComponent(globalValue.userid)}`
                    )
                    .then((res) => {
                      if (res) {
                        toast.success("SuccessFully Deleted");
                        rowData.url = "";
                        rowData.docName = "";
                        var v = pictures.filter((item) => item.rowid !== rowId);
                        setPictures(v);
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
      rowData.url = "";
      rowData.docName = "";
      var v = pictures.filter((item) => item.rowid !== rowId);
      setPictures(v);
    }
  }


  const inputStyle2 = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
    fontSize: "13px",
  };
  const inputStyle = {
    width: "100%",
    height: "22px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "10px",
    fontWeight: "bold",
  };

  var Columns = [
    {
      title: "SF/ST Code",
      width: "200px",
      centre: true,
      field: "stcode",
      paddingLeft: "5px",
      cellStyle: {
        whiteSpace: 'nowrap'
      },
    },
    {
      title: "Category",
      width: "200px",
      centre: true,
      field: "ItemCategoryName",
      paddingLeft: "5px",
    },
    {
      title: "Description",
      width: "200px",
      paddingLeft: "5px",
      centre: true,
      field: "component_description",
      cellStyle: {
        minWidth: 300,
        maxWidth: 300,
        padding: "5px",
      },
    },
    {
      title: "PDM Code",
      width: "200px",
      centre: true,
      field: "pdm_sundrisecode",
      paddingLeft: "5px",
    },
    {
      title: "Color Code",
      width: "200px",
      centre: true,
      field: "color_pantoncode",
      paddingLeft: "5px",
    },
    {
      title: "Colorname",
      width: "200px",
      centre: true,
      field: "colorname",
      paddingLeft: "5px",
    },

    {
      title: "Placement",
      width: "200px",
      centre: true,
      field: "placement",
      paddingLeft: "5px",
    },

    {
      title: "file/ photo",
      field: "url",
      width: "250px",
      centre: true,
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
        whiteSpace: "normal",
        textAlign: "center",
        padding: "5px",
      },

      render: (rowData) => {
        return (
          <div className="row">
            <div className="col-md-4 text-right">
              <label
                for={rowData.tableData.id == 0 ? 1 : rowData.tableData.id + 1}
                className="d-flex flex-column justify-content-center align-items-center p-3"
              >
                <i className="fa fa-upload fa-2xl"></i>

                <h3 className="text-center">Upload File</h3>
              </label>
              <input
                // multiple
                type="file"
                id={rowData.tableData.id == 0 ? 1 : rowData.tableData.id + 1}
                style={{ display: "none" }}
                onChange={(e) => {
                  handleChangeUpload(e, rowData);
                }}
              />

              <div className="form-group col-md-4">
                {rowData.url && (
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-danger p-1"
                    type="button"
                    onClick={() =>
                      deleteFile(rowData, rowData.docId, rowData.tableData.id)
                    }
                  >
                    delete
                  </button>
                )}
                {rowData.url && (
                  <img
                    onClick={() => handleDownload(rowData.url)}
                    src={
                      rowData.docId
                        ? ImageBaseURL + "SampleImages/" + rowData.url
                        : rowData.url
                    }
                    alt={rowData.docId ? rowData.url : rowData.docName}
                    width="100"
                    height="90"
                    style={{
                      border: "2px solid black",
                      borderRadius: "4px",
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        );
      },
    },

    {
      title: "marker name",
      field: "markername",
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              readOnly={rowData.itemid !== 1 && rowData.iszipper !== 'zipper' ? false : ((rowData.itemid === 1 || rowData.iszipper === 'zipper') && rowData.ispatterncheck === 1) === true ? false : true}
              style={inputStyle2}
              name="markername"
              // type="number"
              defaultValue={rowData.markername ? rowData.markername : ""}
              onChange={(e) => {
                debugger;
                rowData.markername = e.target.value;
                sizeData[rowData.tableData.id].markername = rowData.markername;
              }}
            // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "Marker length",
      field: "markerlength",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="markerlength"
              type="number"
              defaultValue={rowData.markerlength ? rowData.markerlength : ""}
              onChange={(e) => {
                rowData.markerlength = parseFloat(e.target.value);
                sizeData[rowData.tableData.id].markerlength =
                  rowData.markerlength;
              }}
            // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "Marker UOM",
      field: "markeruom",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <Controller
              control={control}
              name="markeruom"
              render={() => (
                <Select
                  styles={customDropdownStyles}
                  options={uomDropdownList}
                  onChange={(e) => {
                    rowData.markeruom = e.label;
                    rowData.markeruomid = e.value;
                    sizeData[rowData.tableData.id].markeruom =
                      rowData.markeruom;
                    sizeData[rowData.tableData.id].markeruomid =
                      rowData.markeruomid;
                  }}
                  defaultValue={{
                    value: rowData.markeruomid,
                    label: rowData.markeruom,
                  }}
                />
              )}
              ref={register}
            />
          </div>
        );
      },
    },

    {
      title: "marker efficiency %",
      field: "efficiency",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="efficiency"
              type="number"
              defaultValue={rowData.efficiency ? rowData.efficiency : ""}
              onChange={(e) => {
                rowData.efficiency = parseFloat(e.target.value);
                sizeData[rowData.tableData.id].efficiency = rowData.efficiency;
              }}
            // readOnly
            />
          </div>
        );
      },
    },

    {
      title: "no. of parts",
      field: "noofparts",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="noofparts"
              type="number"
              defaultValue={rowData.noofparts ? rowData.noofparts : ""}
              onChange={(e) => {
                rowData.noofparts = parseInt(e.target.value);
                sizeData[rowData.tableData.id].noofparts = rowData.noofparts;
              }}
            // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "consumption / pcs",
      field: "consumptionpcs",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="consumptionpsc"
              type="number"
              defaultValue={
                rowData.consumptionpcs ? rowData.consumptionpcs : ""
              }
              onChange={(e) => {
                rowData.consumptionpcs = parseFloat(e.target.value);
                sizeData[rowData.tableData.id].consumptionpcs =
                  rowData.consumptionpcs;
              }}
            // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "consumption / dzn",
      field: "consumptiondzn",
      width: 250,
      headerStyle: {
        padding: "5px",
      },
      cellStyle: {
        padding: "5px",
      },
      render: (rowData) => {
        return (
          <div style={{ width: "125px" }}>
            <input
              style={inputStyle2}
              name="consumptiondzn"
              type="number"
              defaultValue={
                rowData.consumptiondzn ? rowData.consumptiondzn : ""
              }
              onChange={(e) => {
                rowData.consumptiondzn = parseFloat(e.target.value);
                sizeData[rowData.tableData.id].consumptiondzn =
                  rowData.consumptiondzn;
              }}
            // readOnly
            />
          </div>
        );
      },
    },
    {
      title: "Fabric Constr.",
      field: "fabricconstruction",
      paddingLeft: "5px",
      width: "200px",
    },
    {
      title: "Composition",
      field: "composition",
      paddingLeft: "5px",
      width: "200px",
    },
    {
      title: "Fabric Width",
      field: "fabricwidth",
      paddingLeft: "5px",
      width: "200px",
    },
    {
      title: "Cutable Width",
      field: "cutablewidth",
      paddingLeft: "5px",
      width: "200px",
    },
    {
      title: "Shrinkage Steam",
      field: "shrinkagesteam",
      paddingLeft: "5px",
      width: "200px",
    },
    {
      title: "Shrinkage Wash",
      field: "shrinkagewashwarp",
      paddingLeft: "5px",
      width: "200px",
    },
  ];

  return (
    <Fragment>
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

        <div
          className="form-row col-md-12  pt-4"
          style={{ marginLeft: "20px" }}
        >
          <div className="row col-md-3">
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
                        (val.label, val.value),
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

          <div className="row col-md-3">
            <div className="col-md-4 text-right">
              <label className="control-label required">Size Group:</label>
            </div>
            <div className="col-md-8">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={sizeGroupList}
                    onChange={(e) => {
                      setIsSubmitDisabled(true);
                      setselectedSizeGroup({
                        label: e.label,
                        value: e.value,
                      });
                    }}
                    defaultValue={{
                      value: selectedSizeGroup.value,
                      label: selectedSizeGroup.label,
                    }}
                  />
                )}
                name="buyerid"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="pull-left">
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-info ml-3"
                onClick={() => {
                  FindMarkerMakeRatio(
                    selectedGmtColor.value,
                    selectedSizeGroup.value
                  );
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
        {ratioData.length > 0 && (
          <div className="card  col-md-12">
            <table className="table table-bordered border">
              <thead className="thead  table-primary">
                <tr>
                  <th scope="col" className="text-center align-items-center">
                    Is Base
                  </th>
                  {ratioData?.map((sizeDetails, i) => {
                    return (
                      <th
                        scope="col"
                        className="text-center align-items-center"
                      >
                        <div className="d-flex justify-content-around">
                          <span className="d-flex justify-content-around align-items-center">
                            <input
                              disabled
                              className="ml-2"
                              type="checkbox"
                              id={`isBaseSize${i}`}
                              name="isBaseSize"
                              value="isBaseSize"
                              checked={
                                sizeDetails.isBaseSize === 0 ? false : true
                              }
                            />
                          </span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <thead className="thead-light">
                <tr>
                  <th scope="col" className="text-center align-items-center">
                    Size Group
                  </th>
                  {ratioData?.map((sizeDetails, i) => {
                    return (
                      <th
                        scope="col"
                        className="text-center align-items-center"
                      >
                        <div
                          className="d-flex justify-content-around"
                          style={{ fontWeight: "bold" }}
                        >
                          <div className="col-md-12 pb-0">
                            <Controller
                              render={({ onChange, value }) => (
                                <Select
                                  // styles={customDropdownStyles}
                                  //options={sizeGroupList}

                                  defaultValue={{
                                    value: sizeDetails.sizeGroupId,
                                    label: sizeDetails.sizeGroup,
                                  }}
                                  isDisabled="true"
                                />
                              )}
                              name="buyerid"
                              control={control}
                              ref={register({ required: true })}
                            />
                          </div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <thead className="thead-light">
                <tr>
                  <th scope="col" className="text-center align-items-center">
                    Size
                  </th>
                  {ratioData?.map((sizeDetails, i) => {
                    return (
                      <th
                        scope="col"
                        className="text-center align-items-center"
                      >
                        <div
                          className="d-flex justify-content-around"
                          style={{ fontWeight: "bold" }}
                        >
                          <span style={{ fontWeight: "bold" }}>
                            {sizeDetails.SizeName}{" "}
                          </span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="p-1 m-1">
                <tr className="p-1 m-1">
                  <th
                    scope="row"
                    className="p-1 m-1 text-center align-items-center"
                  >
                    Ratio
                  </th>
                  {ratioData?.map((sizeDetails, i) => {
                    return (
                      <td scope="col" className="p-1 m-1 text-center">
                        <input
                          disabled={true}
                          className="text-center"
                          autoComplete="off"
                          type="number"
                          style={inputStyle}
                          name="ratio"
                          id={`ratio${i}`}
                          defaultValue={sizeDetails.ratio || ""}
                        />
                      </td>
                    );
                  })}
                </tr>
                <tr className="table-info">
                  <th
                    scope="row"
                    className="p-1 m-1 text-center  align-items-center"
                  >
                    Qty
                  </th>
                  {ratioData?.map((sizeDetails, i) => {
                    return (
                      <td scope="col" className="p-1 m-1 text-center">
                        <input
                          disabled
                          className="text-center"
                          autoComplete="off"
                          type="number"
                          style={inputStyle}
                          name="orderQty"
                          id={`orderQty${i}`}
                          value={sizeDetails.Qty}
                        />
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
        {uniqueData.length > 0
          ? uniqueData.map((element, idx, arr) => {
            return (
              <div
                className="form-group col-md-12"
              // style={{ borderTop: "5px solid black", paddingTop: "10px" }}
              >
                <h2>{element.itemname}</h2>
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        columns={Columns}
                        // data={sizeData}
                        data={sizeData.filter(
                          (c) => c.itemname == element.itemname
                        )}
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
                            textTransform: "uppercase",
                            fontSize: "12px",
                            textAlign: "center",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: 15,
                            textAlign: "center",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: 15,
                            padding: 2,
                          },

                          maxBodyHeight: "600px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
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
    </Fragment>
  );
}

export default MarkerCostingCreate;
