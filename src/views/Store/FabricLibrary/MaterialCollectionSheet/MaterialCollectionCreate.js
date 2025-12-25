import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import { forEach } from "lodash";
import ImageBaseURL from "src/axios/ImageUrl";
require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleRequisitionCreate() {
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const classes = useStyles();
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [currentDate, setCurrentDate] = useState(null);
  const [requisitionDate, setRequisitionDate] = useState();
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });

  const [updateButtonShow, setUpdateButtonShow] = useState(false);
  const [sizeDetailsData, setSizeDetailsData] = useState([]);
  const [gridDetailData, setGridDetailData] = useState([]);
  const [gridDetailDataToShow, setGridDetailDataToShow] = useState([]);
  var mapData = [];
  const [uniqueData, setUniqueData] = useState([]);
  const [fabricData, setFabricData] = useState([]);
  const [accessoriesData, setAccessoriesData] = useState([]);
  const [legalItemData, setLegalItemData] = useState([]);
  const [packingItemData, setPackingItemData] = useState([]);
  const [additionalData, setAdditionalData] = useState([]);

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });
  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });
  const [disableall, setDisableAll] = useState(false);
  const [r3_model_color_code, setr3_model_color_code] = useState("");
  const [stcode, setStcode] = useState("");
  const [fabgridvalue_colorname, setFabgridvalue_colorname] = useState("");
  const [dsmcode, setDsmcode] = useState("");
  const [fabric_model_pdm_sundrisecode, setFabric_model_pdm_sundrisecode] =
    useState("");

  const [component_description, setComponent_description] = useState("");
  const [consumption, setConsumption] = useState("");
  const [createddate, setCreateddate] = useState(null);
  const [updateddate, setUpdateddate] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [addToListDiv, setAddToListDiv] = useState(true);
  const [collectionFile, setCollectionFile] = useState([]);

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [qty, setQty] = useState(null);

  const [itemTypeData, setItemTypeData] = useState([]);
  const [selectedItemType, setSelectedItemType] = useState({
    label: "",
    value: 0,
  });

  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
  const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({
    label: "",
    value: 0,
  });

  const [collectionTypeOption, setCollectionTypeOption] = useState([
    { label: "Techpack", value: 1 },
    { label: "Manual", value: 2 },
  ]);
  const [selectedCollectionType, setSelectedCollectionType] = useState({
    label: "",
    value: 0,
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [placementOption, setPlacementOption] = useState([]);
  const [selectedPlacement, setSelectedPlacement] = useState({
    label: "",
    value: 0,
  });

  const [pdmOption, setPdmOption] = useState([]);
  const [selectedPdm, setSelectedPdm] = useState({ label: "", value: 0 });

  const [gridValueOption, setGridValueOption] = useState([]);
  const [selectedGridValue, setSelectedGridValue] = useState({
    label: "",
    value: 0,
  });

  const [fabitem_color_pantoncodeOption, setFabitem_color_pantoncodeOption] =
    useState([]);
  const [fabitem_color_pantoncode, setFabitem_color_pantoncode] = useState({
    label: "",
    value: 0,
  });
  const [data, setData] = useState([]);

  const [sizeData, setSizeData] = useState([]);
  const [colorid, setColorId] = useState(0);
  const [collectionMasterId, setCollectionMasterId] = useState(0);
  const [collectionDetailId, setCollectionDetailId] = useState(0);
  const [collectionDetailIndex, setCollectionDetailIndex] = useState(0);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);
  const [maxId, setMaxId] = useState(0);
  const [othersBuyerModal, setOthersBuyerModal] = useState(false);
  const [itemcategory, setItemcategory] = useState("");
  const [itemcategoryid, setItemcategoryId] = useState(0);

  const [image, setImage] = useState([]);

  const [itemSizeList, setItemSizeList] = useState([]);
  const [selectedItemSize, setSelectedItemSize] = useState({
    label: "",
    value: "",
    meter: 1,
  });
  const [sizePartShow, setSizePartShow] = useState(0);

  useEffect(() => {
    loadpdm("0", "0", "0", "0");
    // loadColorCode('0', '0');

    loadBuyerOptions();
    loadSampleType();
    loadYear();
    loadGmtColor("0");
    initialLoadOptions();
    getPolyDate();
    loadItemGroupOptions();
    loadItemType();
    loadItemSize();
  }, []);

  const loadItemSize = () => {
    debugger;
    return instance.post(`Grn/get_item_Size`).then((res) => {
      var result = res.data.res;

      result.unshift({ value: 0, label: "--Size--" });

      setItemSizeList(result);
    });
  };

  const loadItemType = () => {
    return instance.post(`materialcollection/get_itemtype`).then((res) => {
      var result = res.data.res;

      setItemTypeData(res.data.res);
    });
  };

  const loadGridValueOption = (search) => {
    setSelectedGridValue({ label: "", value: 0 });
    instance
      .post(`materialcollection/get_gridvalue/${encodeURIComponent(search)}`)
      .then((res) => setGridValueOption(res.data.res));
  };

  const loadDetailsData = async (buyer, season, style, r3code, color) => {
    debugger;
    // if (buyer && season && style && r2code && color) {
    if (buyer && r3code && season && style) {
      // var colorid = color;

      var colorid = 0;
      if (selectedColor.value > 0) {
        setColorId(selectedColor.value);
        colorid = selectedColor.value;
      } else {
        var masterData = {};
        masterData.id = 0;
        masterData.colorname = (color ? color : "").trim();
        masterData.remarks = "";
        masterData.active = 1;

        const master = { ...masterData, ...globalValue };

        debugger;
        await instance
          .post("materialcollection/CreateUpdateColor", JSON.stringify(master))
          .then((res) => {
            var res = parseInt(res.data.res);
            setColorId(res);
            colorid = res;
            //  colorid = parseInt(res.data.res);
          });
      }

      if (colorid) {
        setFabricData([]);
        setAccessoriesData([]);
        setLegalItemData([]);
        setPackingItemData([]);
        setAdditionalData([]);
        debugger;

        setAddToListDiv(false);

        instance
          .post(
            `materialcollection/get_existingdata_by_style/${encodeURIComponent(
              buyer
            )}/${encodeURIComponent(season)}/${encodeURIComponent(
              style
            )}/${encodeURIComponent(r3code)}/${encodeURIComponent(colorid)}`
          )
          .then((res) => {
            var result = JSON.parse(res.data.res);

            if (result) {
              setSelectedBuyer({
                label: result[0].buyer,
                value: result[0].buyerid,
              });
              setSelectedBrand({
                label: result[0].brand,
                value: result[0].brandid,
              });
              setSelectedSeason({
                label: result[0].season,
                value: result[0].seasonid,
              });
              setSelectedStyle({
                label: result[0].style,
                value: result[0].styleid,
              });
              setSelectedColor({
                label: result[0].color,
                value: result[0].gmtcolorid,
              });
              setSelectedCollectionType({
                label: result[0].collectiontype,
                value: result[0].gmtcolorid,
              });
              setColorId(result[0].gmtcolorid);
              setr3_model_color_code(result[0].r3_model_color_code);
              loadSize(result[0].styleid);
              const unique = result.filter(
                (elem, index) =>
                  result.findIndex((obj) => obj.itemname == elem.itemname) ==
                  index
              );
              setUniqueData([...unique]);
              setGridDetailData(result);
              setCollectionMasterId(
                result[0].collectionid ? result[0].collectionid : 0
              );

              result.forEach((el) => {
                let form = new FormData();
                form.append("collectionid", parseInt(el.collectionid));
                form.append("artworkurl", el.artworkurl ? el.artworkurl : "");

                if (el.fileurl != "" && el.fileurl != undefined) {
                  instance
                    .post(
                      `materialcollection/DownloadCollectionImagesFromFtpServer/${encodeURIComponent(
                        el.collectionid
                      )}/${encodeURIComponent(el.fileurl)}`,
                      form
                    )
                    .then((response) => {
                      console.log(response);
                    });
                }
              });
            } else {
              loadSize([]);

              setUniqueData([]);
              setGridDetailData([]);
              setCollectionMasterId(0);
            }
          });
      }
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const loadItemGroupOptions = () => {
    setSelectedItemGroup({ label: "", value: 0 });
    instance
      .post("materialcollection/get_ItemName")
      .then((res) => setItemGroupData(res.data.res));
  };

  const loadItemCategory = (itemgroupid) => {
    setSelectedItemCategory({ label: "", value: 0 });
    setSelectedItemType({ label: "", value: 0 });
    instance
      .post(
        `materialcollection/loadItemCategory/${encodeURIComponent(itemgroupid)}`
      )
      .then((res) => {
        setItemCategoryData(res.data.res);
        if (itemgroupid == 1) {
          loadPlacement();
          setSelectedItemCategory({
            label: res.data.res[0].label,
            value: res.data.res[0].value,
          });
          setSelectedItemType({
            label: itemTypeData[0].label,
            value: itemTypeData[0].value,
          });
        }
      });
  };

  const itemsizelistmodify = (itemgroupid) => {
    debugger;
    if (itemgroupid != 1) {
      setSizePartShow(1);
      sizeData.forEach((e) => {
        e.defaultCheck = 1;
      });
    } else {
      setSizePartShow(0);
      sizeData.forEach((e) => {
        e.defaultCheck = 0;
      });
    }
  };

  const initialLoadOptions = () => {
    debugger;
    instance.post("Common/GetDropDownItemUOM").then((res) => {
      var result = res.data.res;
      // var measurement = result.filter(element => {
      //   return element.label == 'INCH' || element.label == 'CM';
      // });
      // console.log(measurement);
      setItemUOMData(result);
    });
  };

  const reloadList = () => {
    setUniqueData([]);
    setGridDetailData([]);
    setCollectionMasterId(0);
    setCollectionDetailId(0);
    setCollectionDetailIndex(0);
    setAddToListDiv(true);
  };

  const getPolyDate = () => {
    debugger;
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());
    let hourmin = d.toLocaleTimeString();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    const reqDate = `${day}-${month}-${year}-${hourmin}`;
    const datetime = `${year}-${month}-${day}`;
    // setRequisitionDate(today);
    setRequisitionDate(reqDate);
    setCurrentDate(today);
    // setCreateddate(today);
    // setUpdateddate(today);
  };

  const loadGmtColor = (search) => {
    debugger;
    instance
      .post(`materialcollection/get_gmtcolor/${encodeURIComponent(search)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadR3ColorCode = (buyer, season, style, search) => {
    debugger;
    instance
      .post(
        `materialcollection/get_gmtr3_colorcode/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => setR3ColorCodeOption(res.data.res));
  };

  const loadPlacement = () => {
    return instance.post(`materialcollection/get_PlacementName`).then((res) => {
      var result = res.data.res;

      setPlacementOption(res.data.res);
    });
  };

  const loadpdm = (item, itemcategory, placement, search) => {
    return instance
      .post(
        `materialcollection/get_pdm_sundrise_code/${encodeURIComponent(
          item
        )}/${encodeURIComponent(itemcategory)}/${encodeURIComponent(
          placement
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => {
        var result = res.data.res;

        setPdmOption(res.data.res);
      });
  };

  const loadColorCode = (pdm, search) => {
    return instance
      .post(
        `materialcollection/get_pdm_color_code/${encodeURIComponent(
          pdm
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => {
        var result = res.data.res;

        setFabitem_color_pantoncodeOption(res.data.res);
      });
  };

  const loadpdmdetails = (item, itemcategory, placement, pdm, colorCode) => {
    debugger;
    return instance
      .post(
        `materialcollection/get_materialDetails_by_pdm/${encodeURIComponent(
          item
        )}/${encodeURIComponent(itemcategory)}/${encodeURIComponent(
          placement
        )}/${encodeURIComponent(pdm)}/${encodeURIComponent(colorCode)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          loadPlacement();
          loadGridValueOption("0");
          //setFabitem_color_pantoncode(result[0].FabItem_Color_PantonCode);
          setComponent_description(result[0].Component_Description);
          setSelectedGridValue({
            label: result[0].FabGridValue_ColorName,
            value: result[0].Id,
          });
          setSelectedItemGroup({
            label: result[0].ItemName,
            value: result[0].ItemId,
          });
          setSelectedItemCategory({
            label: result[0].ItemCategoryName,
            value: result[0].ItemCategoryId,
          });
          setSelectedPlacement({
            label: result[0].Placement_PartName,
            value: result[0].Placement_PartId,
          });
          setConsumption(result[0].Consumption);
          setSelectedItemUOM({
            label: result[0].MeasurementUnitShortName,
            value: result[0].UomID,
          });
          setDsmcode(result[0].DsmCode);
          setDisableAll(true);
        }
      });
  };

  const updateDetailsToList = async () => {
    debugger;
    var placementId = 0;

    if (selectedPlacement.value == 0) {
      var masterData = {};
      masterData.id = selectedPlacement.value ? selectedPlacement.value : 0;
      masterData.placement_partname = selectedPlacement.label
        ? selectedPlacement.label
        : "";
      masterData.remarks = "";
      masterData.active = 1;
      const master = { ...masterData, ...globalValue };
      await instance
        .post(
          "materialcollection/CreateUpdatePlacement",
          JSON.stringify(master)
        )
        .then((res) => {
          var res = parseInt(res.data.res);
          placementId = res;
        })
        .catch((error) => console.log(error));
    } else {
      placementId = selectedPlacement.value;
    }

    if (placementId > 0) {
      if (
        selectedItemGroup.value &&
        selectedItemCategory.value &&
        selectedItemType.value &&
        fabitem_color_pantoncode.label &&
        selectedPdm.label &&
        fabitem_color_pantoncode.label &&
        selectedGridValue.label
      ) {
        var sizeDetails = [];
        var itemSizeDetails = [];
        var sizeDetailsId = [];
        sizeData.forEach((e) => {
          if (e.defaultCheck == 1) {
            itemSizeDetails.push(e);
            sizeDetails.push(e.size);
            sizeDetailsId.push(e.Id);
          }
        });

        let sizelist = sizeDetails.map((x) => x).join(", ");
        let sizelistid = sizeDetailsId.map((x) => x).join(", ");

        console.log(sizelist);

        setSizeData([]);
        debugger;
        var tableRowData2 = {};

        const found = uniqueData.some(
          (el) => el.itemname == selectedItemGroup.label
        );
        if (!found) {
          uniqueData.push({
            itemname: selectedItemGroup.label,
          });
          setUniqueData([...uniqueData]);
        }
        tableRowData2.newData = 1;
        tableRowData2.id = collectionDetailId ? collectionDetailId : 0;
        tableRowData2.stcode = stcode;
        tableRowData2.maxid = collectionDetailIndex;
        tableRowData2.itemid = selectedItemGroup.value;
        tableRowData2.itemname = selectedItemGroup.label;
        tableRowData2.itemcategoryname = selectedItemCategory.label;
        tableRowData2.itemcategoryid = selectedItemCategory.value;
        tableRowData2.itemtype = selectedItemType.label;
        tableRowData2.itemtypeid = selectedItemType.value;
        tableRowData2.placement_partid = placementId;
        tableRowData2.placement_partname = selectedPlacement.label;
        tableRowData2.fabitem_color_pantoncode = fabitem_color_pantoncode.label
          ? fabitem_color_pantoncode.label
          : "";
        tableRowData2.fabgridvalue_colorname = selectedGridValue.label
          ? selectedGridValue.label
          : "";
        tableRowData2.dsmcode = dsmcode ? dsmcode : "";
        tableRowData2.fabric_model_pdm_sundrisecode = selectedPdm.label
          ? selectedPdm.label
          : "";
        tableRowData2.component_description = component_description
          ? component_description
          : "";
        tableRowData2.consumption = consumption ? consumption : 0;
        tableRowData2.uomid = selectedItemUOM.value;
        tableRowData2.uom = selectedItemUOM.label;
        tableRowData2.createddate = createddate ? createddate : null;
        tableRowData2.updateddate = updateddate ? updateddate : null;
        tableRowData2.sizelist = sizelist ? sizelist : "";
        tableRowData2.sizeidlist = sizelistid ? sizelistid : "";
        tableRowData2.itemsizelist = itemSizeDetails ? itemSizeDetails : [];
        tableRowData2.fileurl =
          collectionFile.length > 0 ? collectionFile[0].fileurl : "";
        tableRowData2.CollectionFile =
          collectionFile.length > 0 ? collectionFile[0].data : "";
        tableRowData2.CollectionFileName =
          collectionFile.length > 0 ? collectionFile[0].filename : "";
        tableRowData2.remarks = remarks ? remarks : "";
        tableRowData2.active = 1;

        const objIndex = gridDetailData.findIndex(
          (el) => el.maxid == collectionDetailIndex
        );
        console.log(objIndex);
        gridDetailData[objIndex] = tableRowData2;
        setGridDetailData(() => [...gridDetailData]);

        setGridDetailDataToShow(() => [
          ...fabricData,
          ...accessoriesData,
          ...legalItemData,
          ...packingItemData,
          ...additionalData,
        ]);

        setSizeDetailsData([]);
        loadSize(selectedStyle.value);
        setSelectedItemGroup({ label: "", value: 0 });
        setSelectedPlacement({ label: "", value: 0 });
        setSelectedGridValue({ label: "", value: 0 });
        setSelectedItemUOM({ label: "", value: 0 });
        setSelectedPdm({ label: "", value: 0 });
        setSelectedItemCategory({ label: "", value: 0 });
        setStcode("");
        setFabgridvalue_colorname("");
        setDsmcode("");
        setFabric_model_pdm_sundrisecode("");
        setFabitem_color_pantoncode({ label: "", value: 0 });
        setSelectedItemType({ label: "", value: 0 });
        setComponent_description("");
        setConsumption("");
        setCreateddate("");
        setCreateddate(null);
        setUpdateddate("");
        setUpdateddate(null);
        setRemarks("");
        setCollectionDetailId(0);
        setUpdateButtonShow(false);
        setCollectionFile([]);
        setDisableAll(false);
        setSizePartShow(0);
      } else {
        toast.error(`Please select all the required fields`);
      }
    }
  };

  const handleChangeCollectionFileUpload = (e) => {
    debugger;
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

  const addDetailsToList = async () => {
    debugger;
    var placementId = 0;

    if (selectedPlacement.value == 0) {
      var masterData = {};
      masterData.id = selectedPlacement.value ? selectedPlacement.value : 0;
      masterData.placement_partname = selectedPlacement.label
        ? selectedPlacement.label
        : "";
      masterData.remarks = "";
      masterData.active = 1;
      const master = { ...masterData, ...globalValue };
      await instance
        .post(
          "materialcollection/CreateUpdatePlacement",
          JSON.stringify(master)
        )
        .then((res) => {
          var res = parseInt(res.data.res);
          placementId = res;
        })
        .catch((error) => console.log(error));
    } else {
      placementId = selectedPlacement.value;
    }

    if (placementId > 0) {
      if (
        selectedItemGroup.value &&
        selectedItemCategory.value &&
        fabitem_color_pantoncode.label &&
        selectedPdm.label &&
        fabitem_color_pantoncode.label &&
        selectedGridValue.label
      ) {
        // var sizeDetails = [];
        // var sizeDetailsId = [];
        // sizeData.forEach((e) => {
        //   debugger;
        //   if (e.defaultCheck == 1) {
        //     sizeDetails.push(e.size);
        //     sizeDetailsId.push(e.Id);
        //   }
        // });

        var sizeDetails = [];
        var itemSizeDetails = [];
        var sizeDetailsId = [];

        sizeData.forEach((e) => {
          if (e.defaultCheck == 1) {
            itemSizeDetails.push(e);
            sizeDetails.push(e.size);
            sizeDetailsId.push(e.Id);
          }
        });

        let sizelist = sizeDetails.map((x) => x).join(", ");
        let sizelistid = sizeDetailsId.map((x) => x).join(", ");

        console.log(sizelist);

        setSizeData([]);
        debugger;
        var tableRowData2 = {};

        const found = uniqueData.some(
          (el) => el.itemname == selectedItemGroup.label
        );
        if (!found) {
          uniqueData.push({
            itemname: selectedItemGroup.label,
            itemid: selectedItemGroup.value,
          });
        }

        var sortData = uniqueData.sort((a, b) => a.itemid - b.itemid);
        setUniqueData([...sortData]);

        setMaxId(() => parseInt(collectionDetailId) + parseInt(maxId) + 1);
        tableRowData2.newData = 1;
        tableRowData2.id = collectionDetailId ? collectionDetailId : 0;
        tableRowData2.maxid = maxId;
        tableRowData2.stcode = stcode;
        tableRowData2.itemid = selectedItemGroup.value;
        tableRowData2.itemname = selectedItemGroup.label;
        tableRowData2.itemcategoryname = selectedItemCategory.label;
        tableRowData2.itemcategoryid = selectedItemCategory.value;
        tableRowData2.itemtype = selectedItemType.label;
        tableRowData2.itemtypeid = selectedItemType.value;
        tableRowData2.placement_partid = placementId;
        tableRowData2.placement_partname = selectedPlacement.label;
        tableRowData2.fabitem_color_pantoncode = fabitem_color_pantoncode.label
          ? fabitem_color_pantoncode.label
          : "";
        tableRowData2.fabgridvalue_colorname = selectedGridValue.label
          ? selectedGridValue.label
          : "";
        tableRowData2.dsmcode = dsmcode ? dsmcode : "";
        tableRowData2.fabric_model_pdm_sundrisecode = selectedPdm.label
          ? selectedPdm.label
          : "";
        tableRowData2.component_description = component_description
          ? component_description
          : "";
        tableRowData2.consumption = consumption ? consumption : null;
        tableRowData2.uomid = selectedItemUOM.value
          ? selectedItemUOM.value
          : null;
        tableRowData2.uom = selectedItemUOM.label ? selectedItemUOM.label : "";
        tableRowData2.createddate = createddate;
        tableRowData2.updateddate = updateddate;
        tableRowData2.sizelist = sizelist ? sizelist : "";
        tableRowData2.sizeidlist = sizelistid ? sizelistid : "";
        tableRowData2.itemsizelist = itemSizeDetails ? itemSizeDetails : [];
        tableRowData2.fileurl =
          collectionFile.length > 0 ? collectionFile[0].fileurl : "";
        tableRowData2.CollectionFile =
          collectionFile.length > 0 ? collectionFile[0].data : "";
        tableRowData2.CollectionFileName =
          collectionFile.length > 0 ? collectionFile[0].filename : "";

        tableRowData2.remarks = remarks ? remarks : "";
        tableRowData2.active = 1;

        if (collectionDetailId > 0) {
          const objIndex2 = gridDetailData.findIndex(
            (el) => el.id == collectionDetailId
          );
          gridDetailData[objIndex2] = tableRowData2;

          setGridDetailData(() => [...gridDetailData]);
        } else {
          setGridDetailData(() => [...gridDetailData, tableRowData2]);
        }

        setGridDetailDataToShow(() => [
          ...fabricData,
          ...accessoriesData,
          ...legalItemData,
          ...packingItemData,
          ...additionalData,
        ]);

        setSizeDetailsData([]);
        // setSizeData(() => selectedSizeDate);
        loadSize(selectedStyle.value);
        setSelectedItemGroup({ label: "", value: 0 });
        setSelectedPlacement({ label: "", value: 0 });
        setSelectedGridValue({ label: "", value: 0 });
        setSelectedItemUOM({ label: "", value: 0 });
        setSelectedItemType({ label: "", value: 0 });
        setSelectedItemCategory({ label: "", value: 0 });
        setSelectedPdm({ label: "", value: 0 });
        setStcode("");
        setFabgridvalue_colorname("");
        setDsmcode("");
        setFabric_model_pdm_sundrisecode("");
        setFabitem_color_pantoncode({ label: "", value: 0 });
        setComponent_description("");
        setConsumption("");

        setRemarks("");
        setCollectionDetailId(0);
        setCollectionFile([]);
        setDisableAll(false);
        setSizePartShow(0);
      } else {
        toast.error(`Please select all the required fields`);
      }

      // } else {
      //   toast.error(`This carton is not assort carton`);
      // }
    }
  };

  const loadSize = (styleid) => {
    return instance
      .post(
        `materialcollection/get_sizelist_by_styleid/${encodeURIComponent(
          styleid
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setSizeData(result);
          setSelectedSizeDate(result);
        } else {
          toast.error("Style Does not have any Size");
        }
      });
  };

  const loadSampleType = () => {
    instance
      .post("sample/get_sampletype")
      .then((res) => setSampleOption(res.data.res));
    setSelectedSample({ label: "", value: 0 });
  };

  const loadYear = () => {
    debugger;
    // var currentYear = new Date().getFullYear();
    var currentYear = 2024;
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      var details = res.data.res;

      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      setSelectedYear({ label: currentYear, value: yearVal });
    });
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  const loadBrand = (buyerId) => {
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBuyer = (buyer, year) => {
    debugger;
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);

    var buyer = buyer;
    var year = year;
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyer, brand, season, sampletype) => {
    debugger;

    setStyleOption([]);

    // var buyer = selectedBuyer.value;
    // var season = season;

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(sampletype)}`
      )
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
  };

  const clearAll = () => {
    setSelectedItemType({ label: "", value: 0 });
    setSelectedItemGroup({ label: "", value: 0 });
    setSelectedItemCategory({ label: "", value: 0 });
    setItemCategoryData([]);
    setSelectedPlacement({ label: "", value: 0 });
    setSelectedItemUOM({ label: "", value: 0 });
    setConsumption(null);
    setConsumption("");
    setSelectedPdm({ label: "", value: 0 });
    setComponent_description("");
    setFabitem_color_pantoncode({ label: "", value: 0 });
    setSelectedGridValue({ label: "", value: 0 });
    setCreateddate(null);
    setUpdateddate(null);
    setCreateddate("");
    setUpdateddate("");
    setRemarks("");
    setDisableAll(false);
    setUpdateButtonShow(false);
    setCollectionDetailId(0);
    setCollectionFile([]);
  };

  const resetForm = () => {
    getPolyDate();
    reset();
    // { requisitionDate: currentDate }
    setSelectedCollectionType({ label: "", value: 0 });
    setSelectedSample({ label: "", value: 0 });
    setSelectedBrand({ label: "", value: 0 });
    setSelectedColor({ label: "", value: 0 });
    // setColorOption([]);
    setSelectedSizeDate({ label: "", value: 0 });
    setSizeData([]);
    setBrandOption([]);
    setSelectedBuyer({ label: "", value: 0 });
    // setBuyerOption([]);
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle([]);
    setSizeDetailsData([]);
    setSelectedR3ColorCode({ label: "", value: 0 });

    setGridDetailData([]);
    setSizeDetailsData([]);
    setSizeData([]);
    setr3_model_color_code("");
    setSelectedItemGroup({ label: "", value: 0 });
    setSelectedPlacement({ label: "", value: 0 });
    setStcode("");
    setFabgridvalue_colorname("");
    setDsmcode("");
    setFabric_model_pdm_sundrisecode("");
    setFabitem_color_pantoncode({ label: "", value: 0 });
    setComponent_description("");
    setConsumption("");
    // setCreateddate('');
    // setUpdateddate('');
    // setCreateddate(null);
    // setUpdateddate(null);
    setRemarks("");
    setAddToListDiv(true);
    setGridDetailData([]);
    setR3ColorCodeOption([]);

    setIsSubmitDisabled(false);
  };

  const editCollectionItem = (row, resolve, status) => {
    debugger;
    setCollectionDetailIndex(row.maxid);
    if (row.itemid != 1) {
      setSizePartShow(1);
    } else {
      setSizePartShow(0);
    }

    // var size = [];
    // size = row.sizelist.split(",");
    // console.log(size);

    // sizeData.forEach((e) => {
    //   const found = size.some((el) => el.trimStart() == e.size);
    //   if (found) {
    //     e.defaultCheck = 1;
    //   } else {
    //     e.defaultCheck = 0;
    //   }
    //   console.log(found);
    // });

    var size = [];

    sizeData.forEach((e) => {
      const matchingItem = row.itemsizelist.find(
        (el) => el.size.trimStart() === e.size
      );

      if (matchingItem) {
        e.itemsizeid = matchingItem.itemsizeid;
        e.itemsize = matchingItem.itemsize;
        e.defaultCheck = 1;
      } else {
        e.defaultCheck = 0;
      }
    });

    loadPlacement();
    loadGridValueOption("0");
    setCollectionDetailId(row.id);
    setSelectedItemGroup({ label: row.itemname, value: row.itemid });
    setSelectedPlacement({
      label: row.placement_partname,
      value: row.placement_partid,
    });
    setSelectedItemCategory({
      label: row.itemcategoryname,
      value: row.itemcategoryid,
    });
    setStcode(row.stcode);
    setDsmcode(row.dsmcode);
    // setFabric_model_pdm_sundrisecode(row.fabric_model_pdm_sundrisecode);
    setSelectedPdm({ label: row.fabric_model_pdm_sundrisecode, value: row.id });
    //  setFabitem_color_pantoncode(row.fabitem_color_pantoncode);
    setFabitem_color_pantoncode({
      label: row.fabitem_color_pantoncode,
      value: row.id,
    });

    setComponent_description(row.component_description);
    setConsumption(row.consumption);
    setCreateddate(row.createddate);
    setUpdateddate(row.updateddate);
    setRemarks(row.remarks);
    setSelectedItemUOM({ label: row.uom, value: row.uomid });
    setSelectedGridValue({ label: row.fabgridvalue_colorname, value: row.Id });

    const tempArr = [];

    tempArr.push({
      id: row.id,
      // data: row.CollectionFile,
      fileurl: row.fileurl,
      // fileurl: row.CollectionFileName,
      filename: row.CollectionFileName,
    });

    setCollectionFile([...tempArr]);
  };

  const deleteDetailsData = (deletedData, resolve, status) => {
    debugger;
    var userid = globalValue.userid;
    var adloginid = globalValue.adloginid;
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
                if (deletedData.id > 0) {
                  instance
                    .post(
                      `materialcollection/delete_collectiondetails_byid/${encodeURIComponent(
                        deletedData.id
                      )}/${encodeURIComponent(userid)}/${encodeURIComponent(
                        adloginid
                      )}`
                    )
                    .then((res) => {
                      toast.error("Successfully Deleted");

                      const objIndex = gridDetailData.findIndex(
                        (el) => el.id == deletedData.id
                      );
                      console.log(objIndex);
                      gridDetailData.splice(objIndex, 1);
                      setGridDetailData(() => [...gridDetailData]);
                    });
                } else {
                  const objIndex = gridDetailData.findIndex(
                    (el) => el.maxid == deletedData.maxid
                  );
                  console.log(objIndex);
                  gridDetailData.splice(objIndex, 1);
                  setGridDetailData(() => [...gridDetailData]);
                  toast.error("Successfully Deleted");
                }

                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  // const loadItemSize = () => {
  //   return instance.post(`Grn/get_item_Size`).then((res) => {
  //     var result = res.data.res;

  //     result.unshift({ value: 0, label: "--Size--" });

  //     setItemSizeList(result);
  //   });
  // };

  var sizeDetailsColumns = [
    {
      title: "Item Size",
      field: "itemsize",
      width: 250,
    },
    {
      title: "Size Name",
      field: "size",
      width: 100,
    },
  ];

  var sizeColumns = [
    {
      title: "Item Size",
      field: "size",
      width: 250,
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="seaspmid"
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
                options={itemSizeList ? itemSizeList : []}
                onChange={(val) => {
                  onChange(
                    (val.value, val.label),
                    (props.itemsizeid = val.value),
                    (props.itemsize = val.label)
                  );
                  setSizeData(() => [...sizeData]);
                }}
                value={{
                  label: props.itemsize,
                  value: props.itemsizeid,
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },

    {
      title: "Size Name",
      field: "size",
      width: 150,
    },
    {
      title: "Check",
      field: "defaultCheck",
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="checkbox"
            id="defaultCheck"
            style={{ height: "28px", width: "20px" }}
            checked={props.defaultCheck === 1 ? "checked" : ""}
            onChange={(e) => {
              if (props.defaultCheck == 0) {
                props.defaultCheck = 1;
              } else {
                props.defaultCheck = 0;
              }
              setSizeData(() => [...sizeData]);
            }}
          />
        );
      },
    },
  ];

  var addToListColumns = [
    // {
    //   title: "ST Code",
    //   field: "stcode",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    {
      title: "Item Group",
      field: "itemname",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Item Category",
      field: "itemcategoryname",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Item Type",
      field: "itemtype",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Placement/Part",
      field: "placement_partname",
      width: "200px",
      paddingLeft: "5px",
    },

    {
      title: "Item/Color/Panton Code",
      field: "fabitem_color_pantoncode",
      width: "200px",
      paddingLeft: "5px",
    },

    {
      title: "DSM Code",
      field: "dsmcode",
      width: "200px",
      paddingLeft: "5px",
    },

    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "fabric_model_pdm_sundrisecode",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Fab. Grid value/Color Name",
      field: "fabgridvalue_colorname",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Component/ Description",
      field: "component_description",
      width: "200px",
      paddingLeft: "5px",
    },

    {
      title: "Consumption",
      field: "consumption",
      width: "200px",
      paddingLeft: "5px",
    },

    {
      title: "UOM",
      field: "uom",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Size Details",
      field: "uom",
      width: "200px",
      paddingLeft: "5px",
      render: (props, olddata) => {
        return (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  icons={tableIcons}
                  columns={sizeDetailsColumns}
                  data={props.itemsizelist}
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
                      textAlign: "center",
                    },
                    cellStyle: {
                      position: "sticky",
                      color: "#000000",
                      height: 25,
                      textAlign: "center",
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
          </div>
        );
      },
    },
    // {
    //   title: "Size List",
    //   field: "sizelist",
    //   width: "200px",
    //   paddingLeft: "5px",
    // },
    {
      title: "Comments/ Remarks",
      field: "remarks",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "File",
      field: "fileurl",
      width: "200px",
      paddingLeft: "5px",
      render: (row) => (
        <div className="form-group col-md-9 ">
          {row.fileurl ? (
            <a
              href={
                row.id
                  ? ImageBaseURL + "CollectionImage/" + row.fileurl
                  : row.fileurl
              }
              download="Example-PDF-document"
              target="_blank"
              rel="noreferrer"
            >
              <img
                style={{ height: "30px", width: "30px" }}
                src={
                  row.id
                    ? ImageBaseURL + "CollectionImage/" + row.fileurl
                    : row.fileurl
                }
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
      title: "Action",
      width: "350px",
      centre: true,
      render: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
                onClick={() => {
                  editCollectionItem(row);
                  setUpdateButtonShow(true);
                }}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>{" "}
              </button>

              <button
                className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
                onClick={() => deleteDetailsData(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            </li>

            {/* <li className="list-inline-item">

              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => deleteStyleDetails(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>


            </li> */}
          </ul>
        </div>
      ),
    },
  ];

  const postCategory = () => {
    debugger;
    const masterData = {};
    masterData.id = 0;
    masterData.itemgroupid = selectedItemGroup.value;
    masterData.itemcategoryname = itemcategory;
    masterData.remarks = "";
    masterData.active = 1;
    masterData.ssogno = 0;

    const master = { ...masterData, ...globalValue };

    instance
      .post("fabriclibrary/AddUpdateItemCategory", JSON.stringify(master))
      .then((response) => {
        var categoryid = response.data.res;
        if (categoryid) {
          setItemcategoryId(parseInt(categoryid));
          setOthersBuyerModal(false);
          setSelectedItemCategory({
            label: itemcategory,
            value: parseInt(categoryid),
          });
          toast.success("Successfully Saved");
          console.log(response);
        } else {
          toast.error("Data Not Saved");
        }
      });
  };

  const postSaveFn = () => {
    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      colorid > 0 &&
      selectedR3ColorCode.label &&
      gridDetailData.length > 0 &&
      selectedCollectionType.value
    ) {
      var count = 0;
      var masterData = {};
      masterData.id = collectionMasterId ? collectionMasterId : 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.seasonid = selectedSeason.value;
      masterData.brandid = selectedBrand.value;
      masterData.yearid = selectedYear.value;
      masterData.styleid = selectedStyle.value;
      // masterData.r3_model_color_code = r3_model_color_code ? r3_model_color_code : '';
      masterData.r3_model_color_code = (
        selectedR3ColorCode.label ? selectedR3ColorCode.label : ""
      ).trim();
      masterData.gmtcolorid = colorid;
      masterData.collectiontype = selectedCollectionType.label;
      masterData.remarks = remarks ? remarks : "";
      masterData.active = 1;
      //  masterData.detailsData = [...fabricData,...accessoriesData,...legalItemData,...packingItemData,...additionalData];

      const master = { ...masterData, ...globalValue };

      console.log(data);
      debugger;
      instance
        .post(
          "materialcollection/MaterialCollectionEntity",
          JSON.stringify(master)
        )
        .then((res) => {
          var colid = parseInt(res.data.res);
          if (parseInt(colid) > 0) {
            gridDetailData.forEach((elecment) => {
              count = count + 1;
              debugger;
              if (elecment.newData == 1) {
                var idata = elecment.itemsizelist;
                let form = new FormData();
                form.append("id", elecment.id ? elecment.id : 0);
                form.append("collectionid", parseInt(colid));
                form.append("buyerid", parseInt(selectedBuyer.value));
                form.append("seasonid", parseInt(selectedSeason.value));
                form.append("styleid", parseInt(selectedStyle.value));
                form.append("colorid", parseInt(colorid));
                // form.append("collectionid", 6);
                form.append("stcode", elecment.stcode);
                form.append("itemid", elecment.itemid);
                form.append("itemcategoryid", elecment.itemcategoryid);
                form.append("itemtypeid", elecment.itemtypeid);
                form.append("placement_partid", elecment.placement_partid);
                form.append(
                  "fabitem_color_pantoncode",
                  elecment.fabitem_color_pantoncode
                );
                form.append(
                  "fabgridvalue_colorname",
                  elecment.fabgridvalue_colorname
                );
                form.append("dsmcode", elecment.dsmcode);
                form.append(
                  "fabric_model_pdm_sundrisecode",
                  elecment.fabric_model_pdm_sundrisecode
                );
                form.append(
                  "component_description",
                  elecment.component_description
                );
                form.append(
                  "consumption",
                  elecment.consumption ? elecment.consumption : 0
                );
                form.append("uomid", elecment.uomid ? elecment.uomid : 0);
                form.append("createddate", elecment.createddate);
                form.append("updateddate", elecment.updateddate);
                form.append("sizelist", elecment.sizelist);
                form.append("sizeidlist", elecment.sizeidlist);
                form.append(
                  "detailsData",
                  JSON.stringify(
                    elecment.itemsizelist ? elecment.itemsizelist : []
                  )
                );
                form.append("techpacksize", "");
                // elecment.techpacksize
                form.append("CollectionFile", elecment.CollectionFile);
                form.append(
                  "fileurl",
                  elecment.fileurl ? elecment.fileurl : ""
                );
                form.append("remarks", elecment.remarks);
                form.append("active", 1);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);

                instance
                  .post(
                    "materialcollection/CreateUpdateSampleAdditionalInformationFtpServer",
                    form
                  )
                  .then((response) => {});
              }
            });

            if (gridDetailData.length == count) {
              toast.success("Successfully Saved");
              var delayInMilliseconds = 3000;
              setTimeout(function () {
                resetForm();
                backToList();
              }, delayInMilliseconds);
            }
          }

          // var delayInMilliseconds = 1000;
          // toast.success("Successfully Saved");
          // setTimeout(function () {
          //   backToList();
          //   resetForm();
          // }, delayInMilliseconds);
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
      setIsSubmitDisabled(false);
    }
  };

  const handleRowDelete = (deletedData, resolve, status) => {
    if (status == "size") {
      const dataDelete = [...sizeDetailsData];
      const index = deletedData.tableData.id;

      dataDelete.splice(index, 1);

      setSizeDetailsData([...dataDelete]);
      resolve();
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
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          handleChangeBuyer(e.value, selectedYear.label);
                          loadBrand(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                          setGridDetailData([]);
                          setUniqueData([]);
                          setSizeData([]);
                          setR3ColorCodeOption([]);
                          setSelectedR3ColorCode({ label: "", value: 0 });

                          setSelectedColor({ label: "", value: 0 });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={data.length > 0 && true}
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

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          //reloadList();
                          // handleChangeBuyer(e.value);
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled={data.length > 0 && true}
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            //reloadList();
                            handleChangeBuyer(selectedBuyer.value, e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle([]);
                            setGridDetailData([]);
                            setUniqueData([]);
                            setSizeData([]);
                            setR3ColorCodeOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });

                            setSelectedColor({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            //reloadList();
                            // loadOrderType(selectedBuyer.value, e.value)
                            handleChangeSeason(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              e.value,
                              selectedSample.value
                            );
                            // loadSize(e.value);

                            setSelectedStyle([]);
                            setGridDetailData([]);
                            setUniqueData([]);
                            setSizeData([]);
                            setR3ColorCodeOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });

                            setSelectedColor({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
                      ref={register}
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

                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            loadSize(e.value);
                            loadR3ColorCode(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e.value,
                              "0"
                            );
                            setSelectedSizeDate({ label: "", value: 0 });
                            setGridDetailData([]);
                            setUniqueData([]);
                            setSizeData([]);
                            setR3ColorCodeOption([]);
                            setSelectedR3ColorCode({ label: "", value: 0 });

                            setSelectedColor({ label: "", value: 0 });
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    GMT. R3/Model/Color Code:
                  </label>
                </div>
                <div className="col-md-8">
                  <Autocomplete
                    id={"combo-box-demo"}
                    freeSolo
                    autoComplete
                    includeInputInList
                    value={{
                      value: selectedR3ColorCode.value
                        ? selectedR3ColorCode.value
                        : "",
                      label: selectedR3ColorCode.label
                        ? selectedR3ColorCode.label
                        : "",
                    }}
                    options={r3ColorCodeOption ? r3ColorCodeOption : []}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, val) => {
                      if (val) {
                        // reloadList();
                        // loadDetailsData(selectedBuyer.value, selectedSeason.value, selectedStyle.value, val.label, '0');
                        setSelectedR3ColorCode({
                          label:
                            val.value === 0 ? e.target.innerText : val.label,
                          value: val.value ? val.value : 0,
                        });
                      }
                    }}
                    onInputChange={(e, value) => {
                      if (value) {
                        loadR3ColorCode(
                          selectedBuyer.value,
                          selectedSeason.value,
                          selectedStyle.value,
                          value
                        );
                        setGridDetailData([]);
                        setUniqueData([]);
                        setSelectedColor({ label: "", value: 0 });
                        // setSizeData([]);

                        setSelectedR3ColorCode({
                          label: value,
                          value: 0,
                        });
                      } else {
                        loadR3ColorCode(
                          selectedBuyer.value,
                          selectedSeason.value,
                          selectedStyle.value,
                          "0"
                        );
                        setGridDetailData([]);
                        setUniqueData([]);
                        setSelectedR3ColorCode({ label: "", value: 0 });
                        setSelectedColor({ label: "", value: 0 });
                      }
                    }}
                    style={{
                      background: "white",
                      color: "black",
                      borderRadius: "4px",
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        inputProps={{
                          ...params.inputProps,
                          style: { fontSize: 14 },
                        }}
                        variant="standard"
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Gmt Color Name:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <Autocomplete
                    id={"combo-box-demo"}
                    freeSolo
                    autoComplete
                    includeInputInList
                    value={{
                      value: selectedColor.value ? selectedColor.value : "",
                      label: selectedColor.label ? selectedColor.label : "",
                    }}
                    options={colorOption ? colorOption : []}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, val) => {
                      if (val) {
                        setSelectedColor({
                          label:
                            val.value === 0 ? e.target.innerText : val.label,
                          value: val.value ? val.value : 0,
                        });
                      }
                    }}
                    onInputChange={(e, value) => {
                      if (value) {
                        loadGmtColor(value);
                        setSelectedColor({
                          label: value,
                          value: 0,
                        });
                      } else {
                        loadGmtColor("0");
                        setSelectedColor({ label: "", value: 0 });
                      }
                    }}
                    style={{
                      background: "white",
                      color: "black",
                      borderRadius: "4px",
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        inputProps={{
                          ...params.inputProps,
                          style: { fontSize: 14 },
                        }}
                        variant="standard"
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  {gridDetailData.length > 0 ? (
                    <label className="control-label required">
                      Collection Type:
                    </label>
                  ) : (
                    <label className="control-label">Collection Type:</label>
                  )}
                </div>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={collectionTypeOption}
                        onChange={(e) => {
                          // reloadList();
                          setSelectedCollectionType({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedCollectionType.value,
                          label: selectedCollectionType.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-12">
              <div className="pull-right">
                <button
                  className="btn btn-danger pull-right"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>

                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-warning pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    loadDetailsData(
                      selectedBuyer.value,
                      selectedSeason.value,
                      selectedStyle.value ? selectedStyle.value : "0",
                      selectedR3ColorCode.label,
                      selectedColor.label ? selectedColor.label : "0"
                    );
                  }}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-search"> </i> Search{" "}
                </button>
              </div>
            </div>
            {/* </div> */}
          </div>
        </div>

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
                backgroundColor: "#e6f2ff",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              // label="Fabric"

              {...a11yProps(0)}
            />
          </Tabs>
        </AppBar>
        {/* hidden={addToListDiv} */}
        <TabPanel
          hidden={addToListDiv}
          value={value}
          index={0}
          dir={theme.direction}
        >
          <div className="form-row">
            <div
              className="form-group col-md-12"
              style={{ backgroundColor: "rgb(217 213 210)", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                {/* <div className="form-row pt-2"> */}
                <div
                  className={
                    sizePartShow == 0
                      ? "form-group col-md-12"
                      : "form-group col-md-9"
                  }
                >
                  <div className="form-row pt-2">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label required">
                            Items Group:
                          </label>
                        </div>
                        <div className="col-md-8 ">
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={itemGroupData}
                                onChange={(e) => {
                                  setSelectedItemGroup({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  loadItemCategory(e.value);
                                  itemsizelistmodify(e.value);
                                }}
                                value={{
                                  value: selectedItemGroup.value,
                                  label: selectedItemGroup.label,
                                }}
                                isDisabled={disableall == true ? true : false}
                              />
                            )}
                            name="itemgroupid"
                            control={control}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label required">
                            Items Category:
                          </label>
                        </div>
                        <div className="col-md-6 ">
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={itemCategoryData}
                                onChange={(e) => {
                                  setSelectedItemCategory({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  loadPlacement();
                                  loadGridValueOption("0");
                                  if (selectedItemGroup.value != 1) {
                                    setSelectedItemType({
                                      label: "",
                                      value: 0,
                                    });
                                  }
                                }}
                                value={{
                                  value: selectedItemCategory.value,
                                  label: selectedItemCategory.label,
                                }}
                                isDisabled={disableall == true ? true : false}
                              />
                            )}
                            name="itemgroupid"
                            control={control}
                            ref={register({ required: true })}
                          />
                        </div>
                        <div className="col-md-2 text-right">
                          <button
                            // disabled={
                            //   selectedItemGroup.value != 1 ? false : true
                            // }
                            className="btn btn-success m-0 rounded-0 pull-right"
                            onClick={() => setOthersBuyerModal(true)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Edit"
                          >
                            <i className="fa fa-plus-circle"></i>{" "}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label required">
                            Items Type:
                          </label>
                        </div>
                        <div className="col-md-8 ">
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={itemTypeData}
                                onChange={(e) => {
                                  setSelectedItemType({
                                    label: e.label,
                                    value: e.value,
                                  });
                                }}
                                value={{
                                  value: selectedItemType.value,
                                  label: selectedItemType.label,
                                }}
                                isDisabled={disableall == true ? true : false}
                              />
                            )}
                            name="itemgroupid"
                            control={control}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label required">
                            Placement/Part:
                          </label>
                        </div>
                        <div className="col-md-8 ">
                          <Autocomplete
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedPlacement.value
                                ? selectedPlacement.value
                                : "",
                              label: selectedPlacement.label
                                ? selectedPlacement.label
                                : "",
                            }}
                            defaultValue={{
                              value: selectedPlacement.value
                                ? selectedPlacement.value
                                : "",
                              label: selectedPlacement.label
                                ? selectedPlacement.label
                                : "",
                            }}
                            options={placementOption ? placementOption : []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, val) => {
                              if (val) {
                                setSelectedPlacement({
                                  label:
                                    val.value === 0
                                      ? e.target.innerText
                                      : val.label,
                                  value: val.value ? val.value : 0,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (value) {
                                setSelectedPlacement({
                                  label: value,
                                  value: 0,
                                });
                              } else {
                                setSelectedPlacement({ label: "", value: 0 });
                              }
                            }}
                            style={{
                              background: "white",
                              color: "black",
                              borderRadius: "4px",
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    {selectedBuyer.value == 26 && (
                      <div className="form-group col-md-3">
                        <div className="row">
                          <div className="col-md-4 text-right">
                            <label className="control-label required">
                              DSM Code:
                            </label>
                          </div>
                          <div className="col-md-8">
                            <input
                              type="dsmcode"
                              style={inputStyle}
                              name="dsmcode"
                              value={dsmcode}
                              onChange={(e) => {
                                setDsmcode(e.target.value);
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label
                            data-toggle="tooltip"
                            data-placement="top"
                            title="F= Fabric A= Accessories T= Trims"
                            className="control-label required"
                          >
                            (F/A/T)/ Model/ PDM/ Sundrise Code :
                          </label>
                        </div>
                        <div className="col-md-8">
                          <Autocomplete
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedPdm.value ? selectedPdm.value : "",
                              label: selectedPdm.label ? selectedPdm.label : "",
                            }}
                            defaultValue={{
                              value: selectedPdm.value ? selectedPdm.value : "",
                              label: selectedPdm.label ? selectedPdm.label : "",
                            }}
                            options={pdmOption ? pdmOption : []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, val) => {
                              if (val) {
                                // loadpdmdetails(selectedItemGroup.value, selectedItemCategory.value,'0',selectedPdm.label,val.label)
                                setSelectedPdm({
                                  label:
                                    val.value === 0
                                      ? e.target.innerText
                                      : val.label,
                                  value: val.value ? val.value : 0,
                                });
                                setFabitem_color_pantoncode({
                                  label: "",
                                  value: 0,
                                });
                                loadColorCode(
                                  val.value === 0
                                    ? e.target.innerText
                                    : val.label,
                                  "0"
                                );
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (value) {
                                loadpdm("0", "0", "0", value);

                                setSelectedPdm({
                                  label: value,
                                  value: 0,
                                });
                                setFabitem_color_pantoncode({
                                  label: "",
                                  value: 0,
                                });
                                loadColorCode(value, "0");
                              } else {
                                loadpdm("0", "0", "0", "0");
                                setSelectedPdm({ label: "", value: 0 });
                              }
                            }}
                            style={{
                              background: "white",
                              color: "black",
                              borderRadius: "4px",
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                          {/* <input

                            type="text"
                            style={inputStyle}
                            name="fabric_model_pdm_sundrisecode"
                            value={fabric_model_pdm_sundrisecode}
                            onChange={(e) => {
                              setFabric_model_pdm_sundrisecode(e.target.value)
                            }}
                          /> */}
                        </div>
                      </div>
                    </div>

                    {/* form-group col-md-3 */}
                    <div
                      className={
                        selectedBuyer.value == 26
                          ? "form-group col-md-6"
                          : "form-group col-md-9"
                      }
                    >
                      <div className="row">
                        <div
                          className={
                            selectedBuyer.value == 26
                              ? "col-md-2 text-right"
                              : "col-md-1 text-right"
                          }
                        >
                          <label
                            data-toggle="tooltip"
                            data-placement="top"
                            title="F= Fabric A= Accessories T= Trims"
                            className="control-label"
                          >
                            (F/A/T)/ Item Description:
                          </label>
                        </div>
                        <div
                          className={
                            selectedBuyer.value == 26
                              ? "col-md-10"
                              : "col-md-11"
                          }
                          style={{
                            paddingLeft:
                              selectedBuyer.value == 26 ? "20px" : "50px",
                          }}
                        >
                          <textarea
                            readOnly={disableall == true ? true : false}
                            // isDisabled={disableall == true ? true : false}
                            rows="4"
                            type="text"
                            style={inputStyle}
                            name="component_description"
                            value={component_description}
                            onChange={(e) => {
                              setComponent_description(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label
                            data-toggle="tooltip"
                            data-placement="top"
                            title="F= Fabric A= Accessories T= Trims"
                            className="control-label required"
                          >
                            (F/A/T) Item/ Color / Panton Code:
                          </label>
                        </div>
                        <div className="col-md-8">
                          {/* <input

                            type="text"
                            style={inputStyle}
                            name="fabitem_color_pantoncode"
                            value={fabitem_color_pantoncode}
                            onChange={(e) => {
                              setFabitem_color_pantoncode(e.target.value)
                            }}


                          /> */}
                          <Autocomplete
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: fabitem_color_pantoncode.value
                                ? fabitem_color_pantoncode.value
                                : "",
                              label: fabitem_color_pantoncode.label
                                ? fabitem_color_pantoncode.label
                                : "",
                            }}
                            options={
                              fabitem_color_pantoncodeOption
                                ? fabitem_color_pantoncodeOption
                                : []
                            }
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, val) => {
                              if (val) {
                                loadpdmdetails(
                                  selectedItemGroup.value,
                                  selectedItemCategory.value,
                                  "0",
                                  selectedPdm.label,
                                  val.label
                                );
                                setFabitem_color_pantoncode({
                                  label:
                                    val.value === 0
                                      ? e.target.innerText
                                      : val.label,
                                  value: val.value ? val.value : 0,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (value) {
                                loadColorCode(selectedPdm.label, value);
                                setFabitem_color_pantoncode({
                                  label: value,
                                  value: 0,
                                });
                              } else {
                                loadColorCode(selectedPdm.label, "0");
                                setFabitem_color_pantoncode({
                                  label: "",
                                  value: 0,
                                });
                              }
                            }}
                            style={{
                              background: "white",
                              color: "black",
                              borderRadius: "4px",
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label
                            data-toggle="tooltip"
                            data-placement="top"
                            title="F= Fabric A= Accessories T= Trims"
                            className="control-label required"
                          >
                            (F/A/T) Grid value/ Color Name:
                          </label>
                        </div>
                        <div className="col-md-8">
                          {/* <input
                    
                    type="text"
                    style={inputStyle}
                    name="fabgridvalue_colorname"
                    value={fabgridvalue_colorname}
                    onChange={(e)=>{
                      setFabgridvalue_colorname(e.target.value)
                    }}
                
                  /> */}

                          <Autocomplete
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedGridValue.value
                                ? selectedGridValue.value
                                : "",
                              label: selectedGridValue.label
                                ? selectedGridValue.label
                                : "",
                            }}
                            options={gridValueOption ? gridValueOption : []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, val) => {
                              if (val) {
                                setSelectedGridValue({
                                  label:
                                    val.value === 0
                                      ? e.target.innerText
                                      : val.label,
                                  value: val.value ? val.value : 0,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (value) {
                                loadGridValueOption(value);
                                setSelectedGridValue({
                                  label: value,
                                  value: 0,
                                });
                              } else {
                                loadGridValueOption("0");
                                setSelectedGridValue({ label: "", value: 0 });
                              }
                            }}
                            style={{
                              background: "white",
                              color: "black",
                              borderRadius: "4px",
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label">Consumption:</label>
                        </div>
                        <div className="col-md-8">
                          <input
                            type="number"
                            style={inputStyle}
                            name="consumption"
                            value={consumption}
                            onChange={(e) => {
                              setConsumption(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label">UOM:</label>
                        </div>
                        <div className="col-md-8 ">
                          <Controller
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={itemUOMData}
                                onChange={(e) => {
                                  setSelectedItemUOM({
                                    label: e.label,
                                    value: e.value,
                                  });
                                }}
                                value={{
                                  value: selectedItemUOM.value,
                                  label: selectedItemUOM.label,
                                }}
                              />
                            )}
                            name="unitid"
                            control={control}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label">Created Date:</label>
                        </div>
                        <div className="col-md-8">
                          <input
                            type="date"
                            style={inputStyle}
                            name="createddate"
                            value={createddate}
                            onChange={(e) => {
                              setCreateddate(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label">
                            Last Update Date:
                          </label>
                        </div>
                        <div className="col-md-8">
                          <input
                            type="date"
                            style={inputStyle}
                            name="updateddate"
                            value={updateddate}
                            onChange={(e) => {
                              setUpdateddate(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-md-4 text-right">
                          <label className="control-label">
                            Comments/ Remarks:
                          </label>
                        </div>
                        <div className="col-md-8">
                          <input
                            type="text"
                            style={inputStyle}
                            name="remarks"
                            value={remarks}
                            onChange={(e) => {
                              setRemarks(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* <div className="form-group col-md-6">
              <div className="row">
                <div className="col-md-4 text-right">
                <button
                  className="btn btn-primary"
                 
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i> Generate St Code 
               
                </button>
                </div>
                <div className="col-md-6">
                </div>
              </div>
            </div> */}
                  </div>
                </div>
                {sizeData.length > 0 && sizePartShow == 1 ? (
                  <div className="form-group col-md-3">
                    <div>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <MaterialTable
                            icons={tableIcons}
                            title="Size List"
                            // nodeRef={nodeRef}
                            columns={sizeColumns}
                            data={sizeData}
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
                                textAlign: "center",
                              },
                              cellStyle: {
                                // position: "sticky",
                                color: "#000000",
                                height: 25,
                                textAlign: "center",
                                fontWeight: "boalder",
                              },
                              rowStyle: {
                                height: 25,
                                padding: 2,
                              },

                              width: "600px",
                              minBodyHeight: "350px",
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
                ) : (
                  ""
                )}
              </div>

              <div className="form-row pt-2">
                <div className="form-group col-md-6">
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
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
                        }}
                      />
                    </div>

                    {collectionFile.length > 0 ? (
                      // collectionFile.map((imgurl, index) => (

                      <div className="form-row pt-1">
                        <div className="form-group col-md-12">
                          <div className="row">
                            <div className="form-group col-md-3"></div>

                            <div className="form-group col-md-9">
                              <img
                                style={{
                                  height: "50px",
                                  width: "50px",
                                }}
                                // src={collectionFile[0].fileurl}
                                src={
                                  collectionFile[0].id > 0
                                    ? ImageBaseURL +
                                      "CollectionImage/" +
                                      collectionFile[0].fileurl
                                    : collectionFile[0].fileurl
                                }
                                alt={collectionFile[0].fileurl}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // ))
                      ""
                    )}

                    {/* {collectionFile.length > 0
                    
                      ? collectionFile.map((imgurl, index) => (

                        <div className="form-row pt-1">

                          <div className="form-group col-md-12">
                            <div className="row">

                              <div className="form-group col-md-3">

                              </div>

                              <div className="form-group col-md-9"
                              >
                                <img
                                  style={{
                                    height: '50px',
                                    width: '50px'
                                  }}
                                  src={imgurl.fileurl}
                                  alt={imgurl.filename}
                                />
                              </div>





                            </div>
                          </div>



                        </div>


                      ))
                      : ""} */}
                  </div>
                </div>

                <div className="form-group col-md-6">
                  <div className="pull-right">
                    <ul className="list-inline m-0">
                      <li className="list-inline-item">
                        <button
                          className="btn btn-danger pull-right"
                          onClick={clearAll}
                          style={{ height: "30px", paddingTop: "5px" }}
                        >
                          {" "}
                          <i className="fa fa-repeat"> </i> Clear
                        </button>
                        <button
                          hidden={updateButtonShow == true ? true : false}
                          className="btn btn-primary pull-right"
                          onClick={addDetailsToList}
                          style={{ height: "30px", paddingTop: "5px" }}
                        >
                          {" "}
                          <i className="fa fa-plus-circle"></i> Add To List
                        </button>
                        <button
                          hidden={updateButtonShow == true ? false : true}
                          className="btn btn-primary pull-right"
                          onClick={updateDetailsToList}
                          style={{ height: "30px", paddingTop: "5px" }}
                        >
                          {" "}
                          <i className="fa fa-plus-circle"></i> Update List
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              {sizeDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={sizeColumns}
                        // columns={ selectedGmtType.label =='Pant'? sizeColumnsForPant: sizeColumns}
                        data={sizeDetailsData}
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
                            textAlign: "center",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: 25,
                            textAlign: "center",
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
                        editable={{
                          onRowDelete: (deleteData) =>
                            new Promise((resolve, reject) => {
                              setTimeout(() => {
                                handleRowDelete(deleteData, resolve, "size");
                                resolve();
                              }, 700);
                            }),
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              ) : (
                ""
              )}
            </div>

            {uniqueData.length > 0
              ? uniqueData.map((element, idx, arr) => {
                  return (
                    <div
                      className="form-group col-md-12"
                      style={{
                        borderTop: "5px solid black",
                        paddingTop: "10px",
                      }}
                    >
                      <h2>{element.itemname}</h2>
                      <div>
                        <Grid container spacing={1}>
                          <Grid item xs={12}>
                            <MaterialTable
                              icons={tableIcons}
                              columns={addToListColumns}
                              data={gridDetailData.filter(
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
                      </div>
                    </div>
                  );
                })
              : ""}

            <div className="form-group col-md-12">
              <div className="pull-right">
                {gridDetailData && (
                  <button
                    type="button"
                    onClick={postSaveFn}
                    className="btn btn-success pull-right"
                    style={{
                      height: "30px",
                      paddingTop: "5px",
                      width: "115px",
                      borderRadius: "6px",
                      fontWeight: "bolder",
                      fontSize: "12px",
                    }}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    {" "}
                    <i className="fa fa-save"> </i> Submit{" "}
                  </button>
                )}
              </div>
            </div>
          </div>
        </TabPanel>
      </div>
      <React.Fragment>
        <Modal
          show={othersBuyerModal}
          backdrop="static"
          keyboard={false}
          size="m"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setOthersBuyerModal(false)}
            closeButton
          >
            <Modal.Title></Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Category Name:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          type="text"
                          style={inputStyle}
                          name="consumption"
                          value={itemcategory}
                          onChange={(e) => {
                            setItemcategory(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="primary"
              onClick={(e) => {
                postCategory();
              }}
            >
              Submit
            </Button>
            <Button
              variant="danger"
              onClick={(e) => setOthersBuyerModal(false)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default SampleRequisitionCreate;
