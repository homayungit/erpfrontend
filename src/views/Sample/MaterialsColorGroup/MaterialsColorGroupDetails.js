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
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import { map } from "jquery";
import { Typography } from "@material-ui/core";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function MaterialsColorGroupDetails() {
  const { Id } = useParams();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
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
  const [styleImage, setStyleImage] = useState([]);
  const [fabricData, setFabricData] = useState([]);
  const [accessoriesData, setAccessoriesData] = useState([]);
  const [fillingData, setFillingData] = useState([]);

  const [requisitionNo, setRequisitionNo] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [baseColorOption, setBaseColorOption] = useState([]);
  const [selectedBaseColor, setSelectedBaseColor] = useState({
    label: "",
    value: 0,
  });
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [showHideAddBtn, setShowHideAddBtn] = useState(0);
  const [getData, setGetData] = useState([]);
  const [tempData, setTempData] = useState([]);
  const [data, setData] = useState([]);

  useEffect(() => {
    GetByID();
    loadGarmentsColor();
  }, []);

  const loadGarmentsColor = () => {
    instance
      .post(`MaterialsRequisition/get_materials_base_color/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        setBaseColorOption(res.data.res);
        setGmtColorOption(res.data.res);
      });
  };

  const GetByID = async () => {
    return instance
      .post(`MaterialsRequisition/get_materials_color_group_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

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

        if (result[0].imageurl) {
          var stImage = [];
          stImage.push({
            imageurl: result[0].imageurl,
            url: result[0].imageurl,
          });
          setStyleImage([...stImage]);
        }

        if (result[0].imageurl != "" || result[0].imageurl != null) {
          let imgform = new FormData();
          imgform.append("id", parseInt(Id));
          // imgform.append("File", elecment.data);
          imgform.append("imageurl", result[0].imageurl);
          imgform.append("userid", globalValue.userid);
          imgform.append("adloginid", globalValue.adloginid);
          instance
            .post(
              `sample/DownloadImageFromFtpServer/${
                encodeURIComponent(Id)}/${
                  encodeURIComponent(result[0].imageurl)}`,
              imgform
            )
            .then((response) => {});
        }

        if (result[0].documentDetails.length > 0) {
          result[0].documentDetails.forEach((elecment) => {
            let form = new FormData();
            form.append("id", elecment.id);
            form.append("requisitionid", parseInt(res.data.res));
            form.append("File", elecment.data);
            form.append("documentUrl", elecment.url);
            form.append("remarks", "");
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            instance
              .post(
                `sample/DownloadImageFromFtpServer/${
                  encodeURIComponent(Id)}/${
                    encodeURIComponent(elecment.url)}`,
                form
              )
              .then((response) => {
                // resetForm();
                console.log(response);
              });
          });
        }

        setFabricData(result[0].fabricDetails);
        setAccessoriesData(result[0].accessoriseDetails);
        setFillingData(result[0].fillingDetails);

        setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
        setGetData(JSON.stringify(result[0].reqDetails));

        result[0].reqDetails.map((e) => {
          if (parseInt(e.MaterialsColorGrpId) > 0) {
            data.push(e);
          }
        });

        setData((data) => [...data]);
      });
  };

  // ********************Accessorise
  var ColumnsTemp = [
    {
      title: "type",
      field: "RequisitionType",
      render: (rowData) => (
        <div
          style={{
            color:
              rowData.RequisitionType == "Fabric"
                ? "#FF69B4"
                : rowData.RequisitionType == "Accessories"
                ? "#2E8B57"
                : "blue",
            fontSize: "12px",
            fontWeight: "Bold",
            backgroundColor: "rgb(232 226 235)",
            padding: "5px 15px 5px 15px",
            borderRadius: "4px",
            textOverflow: "initial",
          }}
        >
          {rowData.RequisitionType}
        </div>
      ),
    },
    {
      title: "GMT Color",
      field: "GarmentsColor",
    },
    {
      title: "Item",
      field: "ItemName",
    },
    {
      title: "Color",
      field: "ColorName",
    },
    {
      title: "Base color",
      //   field: "VariantType",
      headerStyle: {
        minWidth: 250,
        maxWidth: 250,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 200,
        maxWidth: 200,
      },
      render: (props, olddata) => {
        return (
          <div>
            <Controller
              render={() => (
                <Select
                  styles={{
                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                  }}
                  options={baseColorOption}
                  onChange={(e) => {
                    props.BaseColorName = e.label;
                    props.BaseColorId = e.value;
                    setTempData((data) => [...data]);
                  }}
                  value={{
                    label: props.BaseColorName,
                    value: props.BaseColorId,
                  }}
                />
              )}
              name="unitid"
              control={control}
            />
          </div>
        );
      },
    },
    {
      title: "Variant",
      field: "Variant",
      width: 150,
    },
    {
      title: "Buyer Cons",
      field: "BuyerConsumption",
      width: 150,
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "UomName",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },
  ];

  var Columns = [
    {
      title: "type",
      field: "RequisitionType",
      render: (rowData) => (
        <div
          style={{
            color:
              rowData.RequisitionType == "Fabric"
                ? "#FF69B4"
                : rowData.RequisitionType == "Accessories"
                ? "#2E8B57"
                : "blue",
            fontSize: "12px",
            fontWeight: "Bold",
            backgroundColor: "rgb(232 226 235)",
            padding: "5px 15px 5px 15px",
            borderRadius: "4px",
            textOverflow: "initial",
          }}
        >
          {rowData.RequisitionType}
        </div>
      ),
    },
    {
      title: "GMT Color",
      field: "GarmentsColor",
    },
    {
      title: "Item",
      field: "ItemName",
    },
    {
      title: "Color",
      field: "ColorName",
    },
    {
      title: "Base color",
      field: "BaseColorName",
      headerStyle: {
        minWidth: 250,
        maxWidth: 250,
        textAlign: "center",
        backgroundColor: "#039be5",
      },
      cellStyle: {
        minWidth: 200,
        maxWidth: 200,
      },
    },
    {
      title: "Variant",
      field: "Variant",
      width: 150,
    },
    {
      title: "Buyer Cons",
      field: "BuyerConsumption",
      width: 150,
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      width: 150,
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "UomName",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },
  ];

  var fabricColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Fabric Item",
      field: "FabricItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "ItemCode",
      width: 150,
    },
    {
      title: "Fabric Color",
      field: "FabricColor",
      width: 500,
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "Quantity",
      width: 150,
    },
    {
      title: " Qty",
      field: "Qty",
      width: 150,
    },
    {
      title: "UOM",
      field: "ItemUom",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "StockType",
      width: 150,
    },
    {
      title: "Placement",
      field: "Placement",
      width: 150,
    },
    {
      title: "Design Repetition",
      field: "DesignRepetition",
      width: 150,
    },
    {
      title: "Marching Info",
      field: "MarchingInformation",
      width: 150,
    },
    {
      title: "Remarks",
      field: "Remarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "ItemDesc",
      width: 500,
    },
  ];

  var accessoriseColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Acess. Item",
      field: "AccessoriesItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "AccessoriesItemCode",
      width: 150,
    },
    {
      title: "Acess. Color",
      field: "AccessoriesColor",
      width: 500,
    },
    {
      title: "Acess. Size",
      field: "AccessoriesSize",
      width: 500,
    },
    {
      title: "Consumption",
      field: "AccessoriesConsumption",
      width: 150,
    },
    {
      title: "Qty",
      field: "AccessoriesQuantity",
      width: 150,
    },
    {
      title: " Qty",
      field: "AccessoriesQty",
      width: 150,
    },
    {
      title: "UOM",
      field: "AccessoriesItemUom",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "AccessoriesStockType",
      width: 150,
    },
    {
      title: "Remarks",
      field: "AccessoriesRemarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "AccessoriesItemDesc",
      width: 500,
    },
  ];

  var fillingInfoColumns = [
    {
      title: "GMT Color",
      field: "GarmentsColor",
      width: 500,
    },
    {
      title: "Item",
      field: "FillingItem",
      width: 500,
    },
    {
      title: "Item Code",
      field: "FillingItemCode",
      width: 150,
    },
    {
      title: "Stock Type",
      field: "FillingStockType",
      width: 150,
    },
    {
      title: "Placement",
      field: "FillingPlacement",
      width: 150,
    },
    {
      title: "Filling Power",
      field: "FillingPower",
      width: 150,
    },
    {
      title: "Remarks",
      field: "FillingRemarks",
      width: 150,
    },
    {
      title: "Item Desc",
      field: "FillingItemDesc",
      width: 500,
    },
  ];

  var sizeColumns = [
    {
      title: "Model",
      field: "model",
      width: 150,
    },
    {
      title: "Color",
      field: "color",
      width: 150,
    },
    {
      title: "Size",
      field: "size",
      width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      width: 150,
    },
    {
      title: "Remarks",
      field: "remarks",
      width: 150,
    },
  ];

  var printColumns = [
    {
      title: "Print Status",
      field: "printstatus",
    },
    {
      title: "Print Details",
      field: "printDetails",
    },
  ];

  var washColumns = [
    {
      title: "Wash Status",
      field: "washstatus",
    },
    {
      title: "Wash Details",
      field: "washDetails",
    },
  ];

  var embroideryColumns = [
    {
      title: "Embroidery Status",
      field: "embroiderystatus",
    },
    {
      title: "Embroidery Details",
      field: "embroideryDetails",
    },
  ];

  const MyNewTitle = ({ variant, text }) => (
    <Typography
      style={{
        color: parseInt(variant) == 1 ? "red" : "blue",
        fontSize: "12px",
        textDecoration: "underline",
        fontWeight: "bold",
      }}
    >
      {text}
    </Typography>
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  const changesGmtColor = (gmtColorId) => {
    var vData = [...JSON.parse(getData)];
    setTempData([]);
    setShowHideAddBtn(0);
    setSelectedBaseColor({ label: "", value: 0 });
    var vArray = [];

    vData.map((e) => {
      if (e.GarmentsColorId == gmtColorId) {
        vArray.push(e);
      }
    });

    setTempData((tempData) => [...vArray]);
  };

  const impactBaseColor = () => {
    if (selectedBaseColor.value) {
      var vBaseColorId = selectedBaseColor.value;
      var vBaseColorName = selectedBaseColor.label;

      tempData.map((e) => {
        e.BaseColorId = vBaseColorId;
        e.BaseColorName = vBaseColorName;
        setShowHideAddBtn(1);
      });

      setTempData((tempData) => [...tempData]);
    } else {
      toast.error(`Please select base color`);
    }
  };

  const addToList = () => {
    let result = data.filter(
      (word) => word.GarmentsColorId == selectedGmtColor.value
    );

    if (result.length == 0) {
      setData((data) => [...data, ...tempData]);
      setSelectedGmtColor({ label: "", value: 0 });
      setSelectedBaseColor({ label: "", value: 0 });
      setTempData([]);
      setShowHideAddBtn(0);
    } else {
      toast.error("Data already added");
    }
  };

  const resetForm = () => {
    setSelectedGmtColor({ label: "", value: 0 });
    setSelectedBaseColor({ label: "", value: 0 });
    setTempData([]);
    setShowHideAddBtn(0);
    setIsSubmitDisabled(false);
  };

  const postAllData = () => {
    var DetailArray = [];

    data?.forEach((e) => {
      if (parseInt(e.BaseColorId) > 0) {
        DetailArray.push({
          id: e.MaterialsColorGrpId ? e.MaterialsColorGrpId : 0,
          requisitionid: e.RequisitionId,
          materialsreqid: e.Id,
          basecolorid: e.BaseColorId ? e.BaseColorId : 0,
          requisitiontype: e.RequisitionType,
          active: 1,
          ssogno: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    const masterData = {};
    masterData.id = Id;
    masterData.requisitionid = Id;
    masterData.detailsData = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post(
          "MaterialsRequisition/CreateUpdateReqColorGroup",
          JSON.stringify(master)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);

          if (parseInt(vMasterId) > 0) {
            toast.success("Successfully Saved");
            setTimeout(function () {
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

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.requisitionDate}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Sample Type:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.SampleType}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Ass. Company:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.ShortName}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Requisition No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    defaultValue={sampleRequsition.RequisitionNo}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label ">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.buyer}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.brand}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={sampleRequsition.Year}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season:</label>
                  <div className="col-md-8 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={sampleRequsition.season}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="form-horizontal">
                <div
                  className="row form-group"
                  style={{
                    backgroundColor: "#e6ccb3",
                    height: "50px",
                    paddingTop: "5px",
                  }}
                >
                  <label className="col-md-2  control-label">Style :</label>

                  <div className="col-md-4 ">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="requisitionDate"
                      defaultValue={sampleRequsition.Style}
                    />
                  </div>

                  <div className="col-md-1 text-right">
                    <label
                      className="control-label"
                      style={{ fontWeight: "bolder", fontSize: "20px" }}
                    >
                      OR
                    </label>
                  </div>

                  <div className="col-md-1 text-right">
                    <label className="control-label">Article No:</label>
                  </div>
                  <div className="col-md-4">
                    <input
                      readOnly
                      type="text"
                      style={inputStyle}
                      name="Article"
                      defaultValue={sampleRequsition.Article}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">SMV:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="number"
                    style={inputStyle}
                    name="smv"
                    value={sampleRequsition.smv}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">Item Name:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.ItemName}
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Model:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="Model"
                    value={sampleRequsition.Model}
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">Style Type:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={sampleRequsition.StyleStatus}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">Buyer Delivery Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="BuyerTentativeDate"
                    defaultValue={sampleRequsition.BuyerTentativeDate}
                  />
                </div>
              </div>
            </div>

            <div hidden className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">Stage:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="stage"
                    value={sampleRequsition.stage}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">Trim Card H/O Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="trimcarddate"
                    value={sampleRequsition.trimcarddate}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label ">Materials H/O Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="datetime-local"
                    style={inputStyle}
                    name="materialdate"
                    value={sampleRequsition.materialdate}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Remarks:</label>
                </div>
                <div className="col-md-8">
                  <textarea
                    readOnly
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="Remarks"
                    defaultValue={sampleRequsition.Remarks}
                  />
                </div>
              </div>
            </div>
          </div>

          {sampleRequsition.sizeDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="SIZE RATIO"
                    // nodeRef={nodeRef}
                    columns={sizeColumns}
                    data={sampleRequsition.sizeDetails}
                    options={{
                      filtering: false,
                      selection: false,
                      search: true,
                      toolbar: true,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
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
            </>
          )}

          {sampleRequsition.printDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={printColumns}
                    data={sampleRequsition.printDetails}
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
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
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
            </>
          )}

          {sampleRequsition.washDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={washColumns}
                    data={sampleRequsition.washDetails}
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
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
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
            </>
          )}

          {sampleRequsition.embroideryDetails.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={embroideryColumns}
                    data={sampleRequsition.embroideryDetails}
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
                        textAlign: "left",
                        textTransform: "uppercase",

                        paddingTop: "9px",
                        paddingBottom: "9px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 25,
                        textAlign: "left",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 25,
                        padding: 2,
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
            </>
          )}

          {(styleImage.length > 0 || sampleRequsition.pictures.length > 0) && (
            <>
              <br></br>
              <div
                className="form-row pt-1"
                style={{ backgroundColor: "#81D8D0", borderRadius: "4px" }}
              >
                <div
                  className="form-group col-md-3"
                  style={{
                    borderRight: "2px solid white",
                  }}
                >
                  <label
                    htmlFor="styleImg-button"
                    style={{
                      marginLeft: "10px",
                      marginRight: "5PX",
                    }}
                  >
                    <>
                      <span className="fa-stack fa-2x mt-3 mb-2">
                        <i className="fas fa-circle fa-stack-2x" />
                        <i className="fas fa-store fa-stack-1x fa-inverse" />
                      </span>
                      <h5 className="text-center">Ref Style Image</h5>
                    </>
                  </label>
                  {styleImage.length > 0
                    ? styleImage.map((imgurl, index) => (
                        <div>
                          <div
                            style={{
                              marginLeft: "10px",
                              marginRight: "5PX",
                              marginBottom: "10px",
                            }}
                          >
                            <a
                              href={
                                imgurl.imageurl
                                  ? ImageBaseURL + "SampleImages/" + imgurl.url
                                  : imgurl.url
                              }
                              download="Example-PDF-document"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                src={
                                  imgurl.imageurl
                                    ? ImageBaseURL +
                                      "SampleImages/" +
                                      imgurl.url
                                    : imgurl.url
                                }
                                width="120"
                                height="100"
                                style={{
                                  border: "2px solid black",
                                  borderRadius: "4px",
                                }}
                              />
                            </a>
                          </div>
                        </div>
                      ))
                    : ""}

                  <br />
                </div>

                <div className="form-group col-md-9">
                  <label htmlFor="upload-button">
                    <>
                      <span className="fa-stack fa-2x mt-3 mb-2">
                        <i className="fas fa-circle fa-stack-2x" />
                        <i className="fas fa-store fa-stack-1x fa-inverse" />
                      </span>
                      <h5 className="text-center">Other File/Photo</h5>
                    </>
                  </label>
                  <br></br>
                  {sampleRequsition.pictures.length > 0
                    ? sampleRequsition.pictures.map((imgurl, index) => (
                        <>
                          <a
                            href={
                              imgurl.id
                                ? ImageBaseURL + "SampleImages/" + imgurl.url
                                : imgurl.url
                            }
                            download="Example-PDF-document"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <img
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
                              width="120"
                              height="100"
                              style={{
                                border: "2px solid black",
                                borderRadius: "4px",
                                margin: "5px",
                              }}
                            />
                          </a>
                        </>
                      ))
                    : ""}
                  <br />
                </div>
              </div>
            </>
          )}

          {fabricData.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="FABRIC REQUISITION"
                    // nodeRef={nodeRef}
                    columns={fabricColumns}
                    data={fabricData}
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
                      search: true,
                      toolbar: true,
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
                      // minBodyHeight: "400px",
                      maxBodyHeight: "500px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </>
          )}

          {accessoriesData.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="ACCESSORISE REQUISITION"
                    // nodeRef={nodeRef}
                    columns={accessoriseColumns}
                    data={accessoriesData}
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
                      search: true,
                      toolbar: true,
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
                      // minBodyHeight: "400px",
                      maxBodyHeight: "500px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </>
          )}

          {fillingData.length > 0 && (
            <>
              <br></br>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title="FILLING INFORMATION"
                    // nodeRef={nodeRef}
                    columns={fillingInfoColumns}
                    data={fillingData}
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
                      search: true,
                      toolbar: true,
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
                      // minBodyHeight: "400px",
                      maxBodyHeight: "500px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
              <br></br>
            </>
          )}
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">GMT Color:</label>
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
                            }),
                            changesGmtColor(val.value)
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Base Color:</label>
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
                        options={baseColorOption}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            setSelectedBaseColor({
                              label: val.label,
                              value: val.value,
                            })
                            // changesBaseColor()
                          )
                        }
                        value={{
                          label: selectedBaseColor.label,
                          value: selectedBaseColor.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="pull-left" style={{ paddingLeft: "135px" }}>
                <button
                  className="btn btn-info"
                  onClick={impactBaseColor}
                  style={{ borderRadius: "4px" }}
                >
                  {" "}
                  <i
                    className="fa fa-bolt"
                    style={{ color: "yellow" }}
                  ></i>{" "}
                  Impact
                </button>

                {parseInt(showHideAddBtn) > 0 && (
                  <button
                    className="btn text-into"
                    onClick={addToList}
                    style={{
                      borderRadius: "4px",
                      backgroundColor: "#FFA500",
                    }}
                  >
                    {" "}
                    <i className="fa fa-plus-circle"></i> Add to List
                  </button>
                )}
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-danger"
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i> Reset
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
          {tempData.length > 0 && (
            <>
              {" "}
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title={
                      <MyNewTitle variant="1" text="GMT COLOR DATA LIST" />
                    }
                    // nodeRef={nodeRef}
                    columns={ColumnsTemp}
                    data={tempData}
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
                      search: true,
                      toolbar: true,
                      paging: false,
                      title: false,
                      // columnResizable: true,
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
                      minBodyHeight: "200px",
                      maxBodyHeight: "500px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
              <br></br>
            </>
          )}

          {data.length > 0 && (
            <>
              {" "}
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    title={
                      <MyNewTitle variant="2" text="BASE COLOR DATA LIST" />
                    }
                    // nodeRef={nodeRef}
                    columns={Columns}
                    data={data}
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
                      toolbar: true,
                      paging: false,
                      title: false,
                      // columnResizable: true,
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
                      minBodyHeight: "200px",
                      maxBodyHeight: "500px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -0,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
              <div
                className="form-row"
                style={{
                  margin: "5px",
                }}
              >
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ paddingLeft: "40px" }}>
                    <button
                      className="btn btn-success"
                      onClick={(e) => {
                        setIsSubmitDisabled(true);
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
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
export default MaterialsColorGroupDetails;
