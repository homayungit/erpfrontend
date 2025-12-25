import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import { Button, Modal } from "react-bootstrap";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import AsyncSelect from "react-select/async";
import $ from "jquery";
import makeAnimated from "react-select/animated";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import ToastLoad from "src/reusable/ToastLoad";
import {
  BulkDataToStringFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
// import BuyerDropDown from "src/reusable/DropDown/BuyerDropDown";
// import StyleDropDown from "src/reusable/DropDown/StyleDropDown";
// import $ from "jquery";

require("../PaperLayout/paperlayout.css");

function CreatePaperLayout() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  // const [selectedBuyer, setSelectedBuyer] = useState();
  const [buyerOption, setBuyerOption] = useState();

  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  // const [selectedBuyerID, setSelectedBuyerID] = useState();
  const [isShow, setIsShow] = useState(false);
  // const [selectedStyle, setSelectedStyle] = useState();
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  // const [selectedStyleID, setSelectedStyleID] = useState();
  // const [machine, setMachine] = useState();
  // const [data, setData] = useState([]);

  const [styleValue, setStyleValue] = useState(null);
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [itemValue, setItemValue] = useState(null);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [sizeValue, setSizeValue] = useState(null);
  const [selectedRating, setSelectedRating] = useState({
    label: "",
    value: "",
  });
  const [selectedTotalWS, setSelectedTotalWS] = useState({
    label: "",
    value: "",
  });
  const [operator, setOperator] = useState(null);
  const [helper, setHelper] = useState(null);
  const [operatorInit, setOperatorInit] = useState(null);
  const [helperInit, setHelperInit] = useState(null);
  const [ratingInit, setRatingInit] = useState();
  const [totalWSValue, setTotalWSValue] = useState(null);
  const [masterBulletinId, setMasterBulletinId] = useState(0);
  const [buttonName, setButtonName] = useState("Save");
  const [totalWSN, setTotalWSN] = useState(0);
  const [rating, setRating] = useState();
  const [wsnData, setWSNData] = useState([]);
  const [paperMasterId, setPaperMasterId] = useState();
  const [wsnDropDownData, setwsnDropDownData] = useState([]);
  const [feedingDropDownData, setFeedingDropDownData] = useState([]);
  const [isExistProcessListData, setIsExistProcessListData] = useState([]);
  const [sizetrack, setSizeTrack] = useState();
  // var wsnArray = [];
  //modal
  const [show, setShow] = useState(false);
  const [ModalData, setModalData] = useState([]);
  const [FeedingData, setFeedingData] = useState([]);

  const handleClose = () => setShow(false);
  const [dataidx, setDataidx] = useState(null);
  const [Feedingidx, setFeedingidx] = useState(null);
  const [lineI, setlineI] = useState(null);
  const [processApproved, setProcessApproved] = useState(false);
  //const [disableValue, setDisableValue] = useState(true);

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [machineData, setmachineData] = useState(null);
  const [MachineListData, setMachineListData] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
  });

  const [FurnitureListData, setFurnitureListData] = useState([]);
  const [furnitureNameList, setFurnitureNameList] = useState(null);

  const [processCriteriaData, setProcessCriteriaData] = useState([
    { value: 1, label: "Critical" },
    { value: 2, label: "Semi Critical" },
    { value: 3, label: "Normal" },
  ]);
  const [selectedProcessCriteria, setSelectedProcessCriteria] = useState(null);

  const [furnitureList, setFurnitureList] = useState("0");
  const [furnitureListabel, setFurnitureListLabel] = useState("0");

  const [versionOption, setVersionOption] = useState(null);
  const [selectedVersion, setSelectedVersion] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [showFeeding, setShowFeeding] = useState(false);
  const handleCloseFeeding = () => setShowFeeding(false);
  const [excelData, setExcelData] = useState([]);

  const handleShow = (e) => {
    setModalData([]);
    wsnData[e].processlist.forEach((element) => {
      if (element.active == 1) {
        element.tableData = { checked: true };
      }

      if (isExistProcessListData.indexOf(element.process_index) !== -1) {
        element.assigned = "Y";
      } else {
        element.assigned = "N";
      }
    });

    setModalData(wsnData[e]);
    // setMachineListData(wsnData[e].processlist[0].machineList)
    // setSelectedMachine({label:wsnData[e].processlist[0].machineList[1].label, value:wsnData[e].processlist[0].machineList[1].value, })

    setDataidx(null);
    setDataidx(e);

    setShow(true);
  };

  const handleShowFeeding = (e, idx, isapproved) => {
    if (isapproved === 0) {
      var feeding = e.split(",");
      setFeedingData([]);
      var Moddata = [];
      Moddata = feedingDropDownData;
      Moddata.forEach((element) => {
        element.tableData = { checked: false };
      });
      Moddata.forEach((element) => {
        feeding.forEach((f) => {
          if (element.label.toString() === f.trim()) {
            element.tableData = { checked: true };
          }
        });
      });
      setFeedingidx(null);
      setFeedingidx(idx);
      setFeedingData(Moddata);
      setShowFeeding(true);
    } else {
      toast.error(
        "Already Approved this data. For change contact with responsible person."
      );
    }
  };

  const handleHelperChange = (e) => {
    setHelper(e.target.value);
    setButtonName("Save");
  };

  const handleOperatorChange = (e) => {
    setOperator(e.target.value);
    setButtonName("Save");
    console.log(e.target.value);
  };

  const handleSaveFeeding = () => {
    var newFeedArray = [];
    feedingDropDownData.forEach((element) => {
      if (element.tableData.checked === true) {
        newFeedArray.push(element.label);
      }
    });
    //
    //console.log(newFeedArray, "feedingData");
    if (newFeedArray.length > 0) {
      wsnData[Feedingidx].feeding = newFeedArray.join(", ");
      setShowFeeding(false);
    } else {
      alert("Please select minimun one feeding.");
    }
    // //console.log(feedingDropDownData);
    //console.log(wsnData);
  };
  function getUniqueListBy(arr, key) {
    return [...new Map(arr.map((item) => [item[key], item])).values()];
  }
  function getUnique(array) {
    var uniqueArray = [];

    // Loop through array values
    for (var value of array) {
      if (uniqueArray.indexOf(value) === -1) {
        uniqueArray.push(value);
      }
    }
    return uniqueArray;
  }
  const handleSaveLineData = () => {
    var partnameArray = [];
    ModalData.active = 1;
    // ModalData.processlist.forEach((element) => {
    //   if (element.tableData.checked == true) {
    //     element.active = 1;
    //     partnameArray.push(element);
    //   }
    // });
    wsnData[dataidx].processlist.forEach((element) => {
      if (element.tableData.checked === true) {
        element.active = 1;
        partnameArray.push(element);
        if (isExistProcessListData.length > 0) {
          isExistProcessListData.forEach((ele) => {
            if (ele.toString() !== element.process_index.toString()) {
              // isExistProcessListData.push(element.process_index);
              //console.log(isExistProcessListData, "fuck");
              if (
                isExistProcessListData.indexOf(element.process_index) === -1
              ) {
                isExistProcessListData.push(element.process_index);
              }
            }
          });
        } else {
          isExistProcessListData.push(element.process_index);

          setIsExistProcessListData(isExistProcessListData);
        }

        // var uniqueNames = getUnique(isExistProcessListData);
        setIsExistProcessListData(isExistProcessListData);
      } else {
        element.active = 0;
      }
    });
    const arr1 = getUniqueListBy(partnameArray, "partname");
    //
    var totalSMV = parseFloat(
      partnameArray
        .reduce((a, v) => (a = a + parseFloat(v.takenSMV)), 0)
        .toFixed(2)
    );
    console.log(
      partnameArray.reduce((a, v) => (a = a + parseFloat(v.takenSMV)), 0)
    );
    wsnData[dataidx].totalsmv = totalSMV;
    //if (arr1.length > 0) {
    var arra = arr1.map((item) => item.partname);
    partnameArray.partname = arra.join(", ");
    wsnData[dataidx].partname = partnameArray.partname;
    wsnData[dataidx].active = partnameArray.active;

    var datas = wsnData[dataidx];
    const fadata = { ...datas, ...globalValue };

    let respons = "";

    instance
      .post("PaperLayout/UpdatePaperLayoutWSN", JSON.stringify(fadata))
      .then((res) => {
        respons = parseInt(res.data.res);
        console.log(partnameArray);
        partnameArray.forEach((element) => {
          // if (element.active === 1) {
          var data = element;
          data.masterpaperlayoutwsnid = wsnData[dataidx].id;
          const fdata = { ...data, ...globalValue };

          instance
            .post(
              "PaperLayout/CreateUpdatePaperLayoutWSNProcess",
              JSON.stringify(fdata)
            )
            .then((response) => {
              // console.log(response.data.res);
              var resl = response.data.res;

              element.id = parseInt(resl);
              setWSNData(wsnData);
              // console.log(wsnData, "") WSN-${wsnData[dataidx].workstationpostionno}
            })
            .catch((error) => console.log(error));
          // }
          // console.log(isExistProcessListData);
        });
      })
      .catch((error) => console.log(error));
    setShow(false);
    toast.success(`Successfully Save.`);

    // console.log("wsn", wsnData);
    // } else {
    //   alert("Please select minimun one part.");
    // }
    // console.log(arr1);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const inputStyle2 = {
    width: "25%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const inputStyle3 = {
    width: "180px",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.30rem",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const resetForm = (e) => {
    e.preventDefault();
    //setDisableValue(true);
    //setDisableValue(true);
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setIsShow(false);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setRating("");
    setOperator("");
    setHelper("");

    reset({ buyer: null, addnodeafter: "" });
    //resetForm();
  };

  useEffect(() => {
    loadBuyerOptions();
    loadMachine();
    loadFurniture();
  }, []);

  const loadVersion = (Size, ProcessBulletinId) => {
    var BuyerId = selectedBuyer.value;
    var StyleId = selectedStyle.value;
    var ItemId = selectedItem.value;
    var OperationId = selectedOperation.value;

    instance
      .post(
        `Common/get_master_layout_version/${encodeURIComponent(
          BuyerId
        )}/${encodeURIComponent(StyleId)}/${encodeURIComponent(
          ItemId
        )}/${encodeURIComponent(OperationId)}/${encodeURIComponent(
          Size
        )}/${encodeURIComponent(ProcessBulletinId)}`
      )
      .then((res) => {
        setVersionOption(res.data.res);
      });
  };

  const loadMachine = () => {
    return instance.post("Common/GetDropDownMachine").then((res) => {
      var ParseData = res.data.res;
      setmachineData(ParseData);
      setMachineListData(ParseData);
      console.log("Machine List" + machineData);
    });
  };

  const loadFurniture = () => {
    return instance.post("Common/GetDropDownFurniture").then((res) => {
      var ParseData = res.data.res;
      // ParseData
      ParseData.forEach((element) => {
        element.value = element.label;
      });

      setFurnitureListData(ParseData);
    });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    return instance
      .post(`Common/get_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    // //console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);

    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);
    setRating();
    setIsShow(false);

    var id = selectedBuyer.value;
    var seasonId = value;
    instance
      .post(
        `PaperLayout/GetIeDropDownStyle/${encodeURIComponent(
          id
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setStyleValue(res.data.res));
  };

  const handleChangeStyle = (value) => {
    // //console.log(value);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);
    setRating();
    setIsShow(false);

    var id = value;
    instance
      .post(
        `PaperLayout/GetDropDownItem/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(id)}`
      )
      .then((res) => setItemValue(res.data.res));
  };

  const handleChangeItem = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);

    var buyerid = selectedBuyer.value;
    var styleid = selectedStyle.value;
    var itemid = value;
    return instance
      .post(
        `Common/get_approved_operation_by_buyerid_styleid_itemid/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(styleid)}/${encodeURIComponent(itemid)}`
      )
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });
  };

  const handleChangeOperation = (value) => {
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);
    setRating();
    setIsShow(false);

    var buyer = selectedBuyer.value;
    var style = selectedStyle.value;
    var item = selectedItem.value;
    var operation = value;
    instance
      .post(
        `Common/get_approved_size_by_buyerid_styleid_itemid_operation/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(style)}/${encodeURIComponent(
          item
        )}/${encodeURIComponent(operation)}`
      )
      .then((res) => setSizeValue(res.data.res));
  };

  function stringtoArray(string) {
    var array = string.split(",");
    var finalArray = [];
    array.forEach((element) => {
      finalArray.push({ value: element, label: element });
    });
    return finalArray;
  }

  const handleChangAmendment = (value) => {
    // //console.log(value);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);
    setRating();
    setIsShow(false);
    var size = value;
    // var buyer = selectedBuyer.value;
    // var style = selectedStyle.value;
    // var item = selectedItem.value;
    // instance
    //   .post(
    //     `Common/GetDropDownAmendmentByBuyerIdStyleIdItemIdCopy/${buyer}/${style}/${item}/${size}`
    //   )
    //   .then((res) => setTotalWSValue(res.data.res));
    instance
      .post(`PaperLayout/GetDropDownTotalWS/${encodeURIComponent(size)}`)
      .then((res) => {
        //console.log("totalWS", res.data.res);
        setTotalWSValue(res.data.res);
      });
    instance.post(`PaperLayout/GetDropDownRating/${size}`).then((res) => {
      // setRating(res.data.res);
    });
  };

  const handleChangeTotalWSN = (e) => {
    setTotalWSN(e.target.value);
  };

  const addNodeAfter = () => {
    var datas = getValues();
    if (
      datas.addnodeafter === "" ||
      datas.addnodeafter === undefined ||
      datas.addnodeafter === "undefined"
    ) {
      toast.error("Value Not Found..!!!");
    } else {
      if (
        selectedBuyer.label &&
        selectedStyle.label &&
        selectedItem.label &&
        //rating &&
        selectedSize.label &&
        selectedTotalWS.label
      ) {
        var last = Number(selectedTotalWS.value) + 1;
        setSelectedTotalWS({ value: last, label: last.toString() });
        const data = {};
        data.addnodeafter = datas.addnodeafter;
        data.previewousmasterpaperlayoutid = paperMasterId;
        data.moperator = parseInt(operator);
        data.helper = helper;
        data.processBulletinId = masterBulletinId;
        data.rating = rating;
        data.totalWorkstation = selectedTotalWS.value;
        data.totalWorkstation = last;
        const fdata = { ...data, ...globalValue };
        //console.log(fdata);
        var result;
        instance
          .post("PaperLayout/CreateUpdateMaster", JSON.stringify(fdata))
          .then((res) => {
            result = res.data.res;
            if (result === "Already Exist") {
              GetWSNData(paperMasterId, masterBulletinId);
            } else {
              GetWSNData(result, masterBulletinId);
              toast.success("Successfully Saved.");
            }
            setButtonName("Find");
          })
          .catch((error) => {
            //console.log(error);
          });
      } else {
        toast.error("Please Select All Required Fields..!!!");
      }
      // var Array = [];
      // var format = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
      // var nodeData = data.addnodeafter;
      // if (format.test(nodeData) === false) {
      //
      //   if (isNaN(Number(nodeData))) {
      //     toast.error("String charecter Found...!!!");
      //   } else {
      //     Array.push(Number(nodeData));
      //     // toast.success("Success...!!!-1");
      //   }
      // } else {
      //   var splitdata = nodeData.split(",");
      //   if (nodeData === splitdata[0]) {
      //     toast.error("Must Use comma...!!!");
      //   } else {
      //     splitdata.forEach((element) => {
      //       var newdata = Number(element);
      //       if (isNaN(newdata)) {
      //         //
      //       } else {
      //         Array.push(newdata);
      //       }
      //     });
      //     if (splitdata.length !== Array.length) {
      //       toast.error("String charecter Found...!!!");
      //       return;
      //     }
      //   }
      // }
      // if (Array.length > 0) {
      //   toast.success("Success");
      //   var last = Number(selectedTotalWS.value) + Number(Array.length);
      //   setSelectedTotalWS({ value: last, label: last.toString() });
      //   setButtonName("Find");
      // }
    }
  };
  const deleteNodeAfter = () => {
    var datas = getValues();
    if (
      datas.addnodeafter === "" ||
      datas.addnodeafter === undefined ||
      datas.addnodeafter === "undefined"
    ) {
      toast.error("Value Not Found..!!!");
    } else {
      if (
        selectedBuyer.label &&
        selectedStyle.label &&
        selectedItem.label &&
        //rating &&
        selectedSize.label &&
        selectedTotalWS.label
      ) {
        var last = Number(selectedTotalWS.value) - 1;
        const data = {};
        data.addnodeafter = datas.addnodeafter;
        data.id = paperMasterId;
        data.totalWorkstation = selectedTotalWS.value;
        const fdata = { ...data, ...globalValue };

        if (
          parseInt(selectedTotalWS.value) - 1 ===
          parseInt(data.addnodeafter)
        ) {
          var result;
          setSelectedTotalWS({ value: last, label: last.toString() });
          instance
            .post(
              "PaperLayout/CreateUpdateMasterDeleteNode",
              JSON.stringify(fdata)
            )
            .then((res) => {
              result = res.data.res;
              if (result === "Already Exist") {
                GetWSNData(paperMasterId, masterBulletinId);
                toast.success("Successfully Deleted.");
              } else {
                GetWSNData(result, masterBulletinId);
                toast.success("Successfully Deleted.");
              }
              setButtonName("Find");
            })
            .catch((error) => {
              //console.log(error);
            });
        } else {
          toast.error("You Can Only Delete The Last Workstation Node ..!!!");
        }
      } else {
        toast.error("Please Select All Required Fields..!!!");
      }
    }
  };
  const column = [
    { title: "Id", field: "id", hidden: true },
    {
      title: "Select",
      field: "active",
      hidden: true,
    },
    {
      title: "Already Assigned",
      field: "assigned",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Process Index",
      field: "process_index",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Part Name",
      field: "partname",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Operation",
      field: "operation",
      cellStyle: {
        width: 250,
        minWidth: 250,
      },
      headerStyle: {
        width: 250,
        minWidth: 250,
      },
    },
    {
      title: "Process Mc",
      field: "machinename",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 10,
      },
    },

    {
      title: "Machine Name",
      field: "mcName",
      width: "100px",
      render: (props) => {
        return (
          <Controller
            render={({ onChange, value }) => (
              <Select
                options={MachineListData}
                onChange={(e) => {
                  onChange(e.label);

                  setSelectedMachine({
                    label: e.label,
                    value: e.value,
                  });
                  props.mcName = e.label;
                  props.mcId = e.value;
                }}
                value={{
                  // value: props.mcId ==0?props.machineId :props.mcId,
                  // label: props.mcName ==''?props.machinename :props.mcName,
                  value: props.mcId,
                  label: props.mcName,
                }}
                // defaultValue={{

                //   value: 'Hello',
                //   label: 'Hello',
                // }}
              />
            )}
            name="machineid"
            control={control}
          />
        );
      },
    },

    {
      title: "F-SMV",
      field: "smv",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    // {
    //   title: "Assign SMV",
    //   field: "takenSMV",
    //   cellStyle: {
    //     width: 100,
    //     minWidth: 100,
    //   },
    //   headerStyle: {
    //     width: 100,
    //     minWidth: 100,
    //   },
    // },
    {
      title: "Assign SMV",
      field: "takenSMV",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },

      render: (props) => {
        return (
          <input
            type="text"
            name="takenSMV"
            defaultValue={props.takenSMV}
            onChange={(e) => {
              props.takenSMV = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "Furniture Name",
      field: "furnitureName",
      cellStyle: {
        width: 300,
        minWidth: 300,
      },
      headerStyle: {
        width: 300,
        minWidth: 300,
      },
      render: (props) => {
        return (
          <Controller
            control={control}
            name="furnitureName"
            id="furnitureName"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                isMulti
                isClearable
                className="basic-multi-select"
                classNamePrefix="select"
                options={FurnitureListData ? FurnitureListData : []}
                components={animatedComponents}
                styles={{
                  clearIndicator: ClearIndicatorStyles,
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 99999,
                  }),
                }}
                onChange={(e) => {
                  if (e) {
                    setFurnitureNameList(e);
                    var check = e;
                    var sizVal = BulkDataToStringFn(e, "value");
                    var sizValLbl = BulkDataToStringFn(e, "label");
                    setFurnitureList(sizVal);
                    setFurnitureListLabel(sizValLbl);
                    // props.size = check;
                    props.furnitureName = sizValLbl;
                  } else {
                    setFurnitureNameList([]);
                    setFurnitureList("0");
                    setFurnitureListLabel("0");
                    // props.size = "";
                    props.furnitureName = "";
                  }
                }}
                defaultValue={
                  props.furnitureName ? stringtoArray(props.furnitureName) : ""
                }
                // props.furnitureName
                // props.sizeId
              />
            )}
          />
          // <Controller
          //   render={({ onChange, value }) => (
          //     <Select
          //       options={FurnitureListData}
          //       onChange={(e) => {
          //         onChange(e.label);
          //
          //         setSelectedFurniture({
          //           label: e.label,
          //           value: e.value,
          //         });
          //         props.furnitureName = e.label;
          //         props.frntrId = e.value;
          //       }}
          //       value={{
          //         // value: props.mcId ==0?props.machineId :props.mcId,
          //         // label: props.mcName ==''?props.machinename :props.mcName,
          //         value: props.frntrId,
          //         label: props.furnitureName,
          //       }}
          //       // defaultValue={{

          //       //   value: 'Hello',
          //       //   label: 'Hello',
          //       // }}
          //     />
          //   )}
          //   name="furnitureId"
          //   control={control}
          // />
          //   <Controller
          //   control={control}
          //   name="furnitureId"
          //   render={({ onChange, value, label, name, ref }) => (
          //     <Select
          //       isMulti
          //       isClearable
          //       styles={{
          //         menu: (provided) => ({
          //           ...provided,
          //           zIndex: 99999,
          //         }),
          //         clearIndicator: ClearIndicatorStyles,
          //       }}
          //       className="basic-multi-select"
          //       classNamePrefix="select"
          //       options={FurnitureListData ? FurnitureListData : []}
          //              value={{
          //           // value: props.mcId ==0?props.machineId :props.mcId,
          //           // label: props.mcName ==''?props.machinename :props.mcName,
          //           value: props.frntrId,
          //           label: props.furnitureName,
          //         }}
          //       components={animatedComponents}
          //       // styles={{ clearIndicator: ClearIndicatorStyles }}
          //       onChange={(e) => {
          //         if (e) {
          //           var labelArray = e.map(function (item) {
          //             return item["label"];
          //           });
          //           var labelString = labelArray.toString();
          //           setFurnitureNameList(labelString);
          //         } else {
          //           setFurnitureNameList(null);
          //           setFurnitureIdList(null);
          //         }
          //       }}
          //     />
          //   )}
          // />
        );
      },
    },
    {
      title: "Technical Attachment",
      field: "technicalAttachment",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },

      render: (props) => {
        return (
          <input
            type="text"
            name="technicalAttachment"
            defaultValue={props.technicalAttachment}
            onChange={(e) => {
              props.technicalAttachment = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Measurement",
      field: "measurement",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
      render: (props) => {
        return (
          // <Controller
          // render={({ onChange, value }) => (
          <input
            type="text"
            name="measurement"
            defaultValue={props.measurement}
            onChange={(e) => {
              props.measurement = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Process Critera",
      field: "criticalProcess",
      width: "100px",
      render: (props) => {
        return (
          <Controller
            render={({ onChange, value }) => (
              <Select
                options={processCriteriaData}
                onChange={(e) => {
                  onChange(e.label);

                  setSelectedProcessCriteria({
                    label: e.label,
                    value: e.value,
                  });
                  props.criticalProcess = e.label;
                  props.criticalProcessId = e.value;
                }}
                defaultValue={{
                  // value: props.mcId ==0?props.machineId :props.mcId,
                  // label: props.mcName ==''?props.machinename :props.mcName,
                  value: props.criticalProcessId
                    ? props.criticalProcessId
                    : processCriteriaData[2].value,
                  label: props.criticalProcess
                    ? props.criticalProcess
                    : processCriteriaData[2].label,
                }}
                // defaultValue={{

                //   value: 'Hello',
                //   label: 'Hello',
                // }}
              />
            )}
            name="crpid"
            control={control}
          />
        );
      },
    },
    // {
    //   title: "Critical Process",
    //   field: "criticalProcess",
    //   width: "100px",

    //   // render: (props) => {
    //   //   return (

    //   //      <input
    //   //      type="text"
    //   //      name="criticalProcess"
    //   //      defaultValue = {props.criticalProcess}
    //   //       onChange={(e)=>{
    //   //         props.criticalProcess= e.target.value
    //   //       }}
    //   //      />

    //   //      )
    //   //   }
    // },
    {
      title: "Presser Foot",
      field: "footPresser",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },

    {
      title: "Needle Number",
      field: "needleNumber",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
    {
      title: "Remarks",
      field: "remarks",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
  ];
  const columnfeeding = [
    { title: "value", field: "value", hidden: true },
    {
      title: "Active",
      field: "label",
      hidden: true,
    },
    {
      title: "Feeding",
      field: "label",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
    },
  ];
  const handleRating = (e) => {
    setRating(e.target.value);
    setButtonName("Save");
    console.log(e.target.value);
  };

  const FindMasterPaperLayout = (masterid, wsnvalue) => {
    //
    //setMasterBulletinId(masterid);
    //get process Bulletin Details
    // instance.post(`ProcessBulletIn/GetDetsilsByID/${masterid}`).then((res) => { //console.log("pb deatils", res.data.res); setProcessBulletinDetailsData(res.data.res) });
    //find paper layout
    var result;
    instance
      .post(
        `PaperLayout/GetMasterByID/${encodeURIComponent(
          masterid
        )}/${encodeURIComponent(wsnvalue)}`
      )
      .then((res) => {
        result = res.data.res;

        if (result) {
          setButtonName("Find");

          setTotalWSN(res.data.res.totalWorkstation);
          setPaperMasterId(res.data.res.id);
          setRating(res.data.res.rating);
          setRatingInit(res.data.res.rating);
          setOperator(res.data.res.moperator);
          setOperatorInit(res.data.res.moperator);
          setHelper(res.data.res.helper);
          console.log(res.data.res.helper);
          setHelperInit(res.data.res.helper);
        } else {
          setButtonName("Save");
        }
      });
  };

  const GetWSNData = (paperMasterId, masterBulletinId) => {
    instance
      .post(
        `PaperLayout/GetWSNByMasterId/${encodeURIComponent(
          paperMasterId
        )}/${encodeURIComponent(masterBulletinId)}`
      )
      .then((res) => {
        var existArray = [];
        var result = JSON.parse(res.data.res);
        //console.log(result, "WSNData");
        setWSNData(result);

        result.forEach((el) => {
          el.processlist.forEach((element) => {
            if (element.active === 1) {
              existArray.push(element);
            }
          });
        });
        //  console.log(existArray);
        const uniqueArray = getUniqueListBy(existArray, "process_index").map(
          (item) => item.process_index
        );
        setIsExistProcessListData(uniqueArray);
        //console.log(" uniqueArray", uniqueArray);
        setIsShow(true);
        // //console.log("WSn data", result);
        var list = [];
        var feedinglist = [];
        for (var i = 1; i <= selectedTotalWS.value; i++) {
          list.push({ label: "WSN-" + i, value: i });
          if (i === 1) {
            feedinglist.push({ label: "Super Market", value: i - 1 });
          } else {
            feedinglist.push({ label: "WSN-" + (i - 1), value: i - 1 });
          }
        }

        if (result[0].isapproved === 1) {
          setProcessApproved(true);
        } else {
          setProcessApproved(false);
        }

        setwsnDropDownData(list);
        setFeedingDropDownData(feedinglist);
      });
  };

  const AddMaster = (e) => {
    if (
      selectedBuyer.label &&
      selectedStyle.label &&
      selectedItem.label &&
      selectedOperation.label &&
      selectedSize.label &&
      selectedTotalWS.label &&
      rating &&
      operator &&
      helper &&
      selectedVersion.label &&
      selectedSeason.value
    ) {
      const data = {};
      data.processBulletinId = masterBulletinId;
      data.rating = rating;
      data.moperator = parseInt(operator);
      data.helper = helper;
      data.totalWorkstation = selectedTotalWS.value;
      data.version = selectedVersion.label;

      const fdata = { ...data, ...globalValue };
      //console.log(fdata);
      var result;

      instance
        .post("PaperLayout/CreateUpdateMaster", JSON.stringify(fdata))
        .then((res) => {
          result = res.data.res;
          if (result === "Already Exist") {
            GetWSNData(paperMasterId, masterBulletinId);
            if (
              rating != ratingInit ||
              operator != operatorInit ||
              helper != helperInit
            ) {
              toast.success("Successfully Saved.");
            }
          } else {
            GetWSNData(result, masterBulletinId);
            toast.success("Successfully Saved.");
          }
          setButtonName("Find");
        })
        .catch((error) => {
          //console.log(error);
        });
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const downloadExcel = async () => {
    var buyerId = selectedBuyer.value || 0;
    var seasonId = selectedSeason.value || 0;
    var styleId = selectedStyle.value || 0;
    var itemId = selectedItem.value || 0;
    var operationId = selectedOperation.value || 0;
    var size = selectedSize.label || 0;
    var version = selectedVersion.label || 0;

    if (
      buyerId &&
      seasonId &&
      styleId &&
      itemId &&
      operationId &&
      size &&
      version
    ) {
      await instance
        .post(
          `ProcessBulletIn/get_process_bulletin_for_paper_layout/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
            styleId
          )}/${encodeURIComponent(itemId)}/${encodeURIComponent(
            operationId
          )}/${encodeURIComponent(size)}/${encodeURIComponent(version)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res) || [];
          if (result.length > 0) {
            dnldExcel(result);
          } else toast.error("No Data Found !");
        });
    } else {
      toast.error("Select All Required Fields !");
    }
  };

  const dnldExcel = (objList) => {
    const worksheet = XLSX.utils.json_to_sheet(objList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });
    saveAs(blob, "PaperLayout.xlsx");
  };

  const uploadExcel = () => {
    document.getElementById("excelFileInput").click();
  };

  const handleReadExcel = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const buffer = e.target?.result;
        if (!buffer) return;
        const workbook = XLSX.read(buffer, { type: "binary" });
        const firstSheet = workbook.SheetNames?.[0];
        if (!firstSheet) return;
        const worksheet = workbook.Sheets[firstSheet];
        if (!worksheet) return;
        const rows = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          defval: "",
          raw: false,
        });
        if (!rows.length) return;
        const headers = rows[0]
          .map((h) => cleanCell(h))
          .filter((h) => h.length > 0);
        const dataRows = rows.slice(1);
        const finalData = dataRows
          .filter((row) => row.some((cell) => cell !== ""))
          .map((row) => {
            const obj = {};
            headers.forEach((h, i) => {
              obj[h] = cleanCell(row[i]);
            });
            return obj;
          });
        setExcelData(finalData);
        console.log("SAFE CLEANED DATA:", finalData);
      } catch (error) {
        console.error("Excel parsing failed:", error);
      }
    };

    reader.readAsBinaryString(file);
  };
  const cleanCell = (value) => {
    if (value == null) return "";
    return String(value)
      .replace(/[\r\n]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  const SavePaperLayoutXl = () => {
    if (excelData.length > 0) {
      const master = { detailedData: excelData, ...globalValue };

      instance
        .post("PaperLayout/CreateUpdatePaperLayoutByXl", JSON.stringify(master))
        .then((res) => {
          var result = res.data.res;
        });
    } else {
      toast.error("Enter Exel First..!!!");
    }
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              {selectedBuyer.label &&
              selectedStyle.label &&
              selectedItem.label &&
              selectedSize.label &&
              selectedRating &&
              selectedTotalWS.label ? (
                <button
                  className="btn btn-link"
                  data-toggle="collapse"
                  data-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                  style={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    fontFamily: "Roboto",
                    color: "rgb(60, 141, 188)",
                  }}
                >
                  {selectedBuyer.label +
                    " >> " +
                    selectedStyle.label +
                    " >> " +
                    selectedItem.label +
                    " >> " +
                    selectedSize.label +
                    " (" +
                    selectedTotalWS.value +
                    ")"}
                </button>
              ) : null}
            </h5>
          </div>

          <div
            id="collapseOne"
            className="collapse show"
            aria-labelledby="headingOne"
            data-parent="#accordion"
          >
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-6">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              // handleChangeBuyer(e.value);
                              loadSeasonOptions(e.value);
                              setOperator("");
                              setHelper("");
                              setRating("");
                              // reset({season=""});
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              //how to access label here?
                              value: value,
                              label: value,
                            }}
                            defaultValue={{
                              //how to access label here?
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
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
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">Season:</label>
                    </div>
                    <div className="col-lg-6">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              handleChangeBuyer(e.value);
                              setOperator("");
                              setHelper("");
                              setRating("");
                              // reset({season=""});
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              //how to access label here?
                              value: value,
                              label: value,
                            }}
                            defaultValue={{
                              //how to access label here?
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                        name="season"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">Style:</label>
                    </div>
                    <div className="col-lg-6">
                      <Controller
                        control={control}
                        name="styleId"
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
                            options={styleValue ? styleValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeStyle(val.value),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setOperator(""),
                                setHelper(""),
                                setRating("")
                              )
                            }
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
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
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">
                        GMT.Type:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <Controller
                        control={control}
                        name="itemId"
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
                            options={itemValue ? itemValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeItem(val.value),
                                setSelectedItem({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setOperator(""),
                                setHelper(""),
                                setRating("")
                              )
                            }
                            value={{
                              label: selectedItem.label,
                              value: selectedItem.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">
                        Operation:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <Controller
                        control={control}
                        name="itemId"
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
                                handleChangeOperation(val.value),
                                setSelectedOperation({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedOperation.label,
                              value: selectedOperation.value,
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
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">Size:</label>
                    </div>
                    <div className="col-lg-6">
                      <Controller
                        control={control}
                        name="size"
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
                            options={sizeValue ? sizeValue : []}
                            onChange={(value) => {
                              ////
                              onChange(
                                (value.value, value.label, value.masterid),
                                handleChangAmendment(value.masterid),
                                setSelectedSize({
                                  label: value.label,
                                  value: value.value,
                                }),
                                loadVersion(value.value, value.masterid),
                                // FindMasterPaperLayout(value.masterid)
                                setMasterBulletinId(value.masterid)
                              );
                              setOperator("");
                              setHelper("");
                              setRating("");
                            }}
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

                <div className="col-md-3">
                  <div className="row form-group">
                    <label className="col-md-6 control-label required">
                      Version:
                    </label>
                    <div className="col-md-6">
                      <Controller
                        control={control}
                        name="sizeddl"
                        render={({ onChange, value, label, name, ref }) => (
                          <Autocomplete
                            id={"combo-box-demo"}
                            freeSolo
                            autoComplete
                            includeInputInList
                            value={{
                              value: selectedVersion.value
                                ? selectedVersion.value
                                : "",
                              label: selectedVersion.label
                                ? selectedVersion.label
                                : "",
                            }}
                            options={versionOption ? versionOption : []}
                            getOptionLabel={(option) =>
                              option
                                ? option.label === undefined
                                  ? ""
                                  : option.label
                                : ""
                            }
                            onChange={(e, val) => {
                              if (val) {
                                setSelectedVersion({
                                  label: val.label,
                                  value: val.value,
                                });
                              }
                            }}
                            onInputChange={(e, value) => {
                              setSelectedVersion({
                                label: value,
                                value: value,
                              });
                            }}
                            style={{
                              background: "white",
                              color: "black",
                              borderRadius: "4px",
                            }}
                            renderInput={(params) => (
                              <TextField
                                type="number"
                                {...params}
                                inputProps={{
                                  ...params.inputProps,
                                  style: { fontSize: 14 },
                                }}
                                variant="standard"
                              />
                            )}
                            // disabled={LineMasterID === 0 ? false : true}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />

                      {/* <span style={{ color: "hotpink" }}>
                  <ErrorMessage errors={errors} name="sizeddl" />
                </span> */}
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">
                        Total Workstations:{" "}
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <Autocomplete
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        defaultValue={{
                          value: selectedTotalWS.value
                            ? selectedTotalWS.value
                            : "",
                          label: selectedTotalWS.label
                            ? selectedTotalWS.label
                            : "",
                        }}
                        value={{
                          value: selectedTotalWS.value
                            ? selectedTotalWS.value
                            : "",
                          label: selectedTotalWS.label
                            ? selectedTotalWS.label
                            : "",
                        }}
                        options={totalWSValue ? totalWSValue : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            setWSNData([]);
                            setOperator("");
                            setHelper("");
                            setRating("");
                            setIsShow(false);
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;
                            setSelectedTotalWS({ value: dddd, label: dddd });
                            FindMasterPaperLayout(masterBulletinId, dddd);
                            setSelectedRating([]);
                          }
                          // console.clear();
                        }}
                        onInputChange={(e, value) => {
                          // var Sdata = { ...props.rowData };
                          // var oper = value;
                          // props.rowData.operation = oper;
                          //setDisableValue(false);
                          //  console.log(value);
                          if (value !== "") {
                            FindMasterPaperLayout(masterBulletinId, value);
                            setSelectedTotalWS({ value: value, label: value });
                          }
                        }}
                        style={{ width: 194 }}
                        renderInput={(params) => (
                          <TextField {...params} variant="standard" />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">
                        Operator Rating :{" % "}
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="number"
                        style={inputStyle3}
                        placeholder="Rating %"
                        name="rating"
                        onChange={(e) => {
                          handleRating(e);
                        }}
                        value={rating}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">
                        Operator :
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="number"
                        style={inputStyle3}
                        name="helper"
                        placeholder="Operator"
                        onChange={(e) => {
                          handleOperatorChange(e);
                        }}
                        value={operator}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label className="control-label required">Helper :</label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="number"
                        style={inputStyle3}
                        placeholder="Helper"
                        name="helper"
                        onChange={(e) => {
                          handleHelperChange(e);
                        }}
                        value={helper}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div
                  className="form-group col-md-4"
                  style={{ background: "#5d779257" }}
                >
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Add/Delete Node After:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="number"
                        style={inputStyle2}
                        placeholder="Enter Node"
                        name="addnodeafter"
                        ref={register}
                        // disabled={disableValue}
                      />
                      <button
                        type="button"
                        style={{ fontSize: "12px", height: "30px" }}
                        className="btn btn-info btn-md"
                        onClick={addNodeAfter}
                        data-toggle="tooltip"
                        data-placement="Add Node After"
                        title="Add Node After"
                        // disabled={disableValue}
                      >
                        <i className="fa fa-plus-square"> </i> Add
                      </button>
                      <button
                        type="button"
                        style={{ fontSize: "12px", height: "30px" }}
                        className="btn btn-danger btn-md"
                        onClick={deleteNodeAfter}
                        data-toggle="tooltip"
                        data-placement="Delete Node After"
                        title="Delete Node After"
                        // disabled={disableValue}
                      >
                        <i className="fa fa-minus-square"> </i> Delete
                      </button>
                    </div>
                  </div>
                </div>
                <div className="row col-md-8 d-flex justify-content-end">
                  {selectedBuyer.label &&
                  selectedStyle.label &&
                  selectedItem.label &&
                  selectedOperation.label &&
                  selectedSize.label &&
                  selectedTotalWS.label ? (
                    <div className="row mr-1">
                      {buttonName === "Save" && (
                        <div className="mr-3">
                          <button
                            type="submit"
                            className="btn btn-secondary"
                            onClick={downloadExcel}
                            data-placement="top"
                            title="Download Xl"
                          >
                            <i className="fa fa-download" />
                          </button>
                          <input
                            type="file"
                            id="excelFileInput"
                            accept=".xlsx, .xls"
                            style={{ display: "none" }}
                            onChange={handleReadExcel}
                          />

                          <button
                            type="submit"
                            className="btn btn-success"
                            onClick={uploadExcel}
                            data-placement="top"
                            title="Upload Xl"
                          >
                            <i className="fa fa-upload" />
                          </button>
                        </div>
                      )}
                      <button
                        type="submit"
                        className="btn btn-primary"
                        onClick={() => {
                          AddMaster();
                          SavePaperLayoutXl();
                        }}
                        data-placement="top"
                        title={buttonName}
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        {" "}
                        {buttonName === "Save" ? (
                          <i className="fa fa-floppy-o"></i>
                        ) : (
                          <i className="fa fa-search"></i>
                        )}
                        {buttonName}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="btn btn-primary"
                      onClick={AddMaster}
                      data-placement="top"
                      title={buttonName}
                    >
                      {" "}
                      {buttonName === "Save" ? (
                        <i className="fa fa-floppy-o"></i>
                      ) : (
                        <i className="fa fa-search"></i>
                      )}
                      {buttonName}
                    </button>
                  )}
                  <button
                    type="reset"
                    className="btn btn-danger"
                    onClick={resetForm}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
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
        </div>
      </div>

      {isShow ? (
        <div className="row ml-0 mr-1">
          <div className="col-lg-12">
            <div className="row" style={{ backgroundColor: "#9CC3D5FF" }}>
              <div className="col-lg-12">
                <h1
                  className="text-center pt-3 pb-3 pr-5 text-uppercase"
                  style={{ color: "#9CC3D5FF", backgroundColor: "#0063B2FF" }}
                >
                  Start
                </h1>
              </div>
              {wsnData.map((a, idx) => {
                return a.slno % 2 !== 0 ? (
                  <React.Fragment key={a.slno}>
                    <div className="form-group col-5 ml-4" key={a.slno}>
                      <div
                        className="row pt-3"
                        style={{ border: "2px solid #c71635" }}
                      >
                        <div className="col-3" style={{ right: "11px" }}>
                          {a.slno === "1" || a.slno === 1 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              Feeding From
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#F2EDD7FF",
                              color: "#755139FF",
                              fontSize: "12px",
                            }}
                          >
                            <div className="card-body">
                              <br />
                              <label
                                className="control-label"
                                style={{ cursor: "pointer" }}
                              ></label>
                              {a.feeding === "WSN-0" ? (
                                <u
                                  style={{
                                    cursor: "pointer",
                                    fontSize: "10px",
                                    fontFamily: "cursive",
                                    fontWeight: "bold",
                                    color: "#1890ff",
                                  }}
                                  onClick={() =>
                                    handleShowFeeding(
                                      a.feeding,
                                      idx,
                                      a.isapproved
                                    )
                                  }
                                >
                                  Super Market
                                </u>
                              ) : (
                                <u
                                  onClick={() =>
                                    handleShowFeeding(
                                      a.feeding,
                                      idx,
                                      a.isapproved
                                    )
                                  }
                                  style={{
                                    cursor: "pointer",
                                    fontSize: "10px",
                                    fontFamily: "cursive",
                                    fontWeight: "bold",
                                    color: "#1890ff",
                                  }}
                                >
                                  {" "}
                                  {a.feeding}
                                </u>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="col-3" style={{ right: "37px" }}>
                          {a.slno === "1" || a.slno === 1 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              WSN
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#F2EDD7FF",
                              color: "#755139FF",
                              fontSize: "12px",
                            }}
                          >
                            <div className="card-body">
                              {/* <h5 >WSN - {a.slno}</h5> */}
                              <Controller
                                control={control}
                                name="wsndropdown"
                                render={({
                                  onChange,
                                  value,
                                  label,
                                  name,
                                  ref,
                                }) => (
                                  <Select
                                    cacheOptions
                                    defaultOptions
                                    styles={{
                                      fontSize: "12px",
                                      // Fixes the overlapping problem of the component
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    getOptionLabel={(e) => e.label}
                                    getOptionValue={(e) => e.value}
                                    options={
                                      wsnDropDownData ? wsnDropDownData : []
                                    }
                                    onChange={(value) => {
                                      //
                                      onChange(
                                        (value.value, value.label),
                                        (wsnData[idx].workstationpostionno =
                                          value.value),
                                        //setWSNData([]),
                                        setWSNData(wsnData)
                                        //console.log("thapor", wsnData)
                                      );
                                    }}
                                    value={{
                                      label: a.workstationpostionno
                                        ? "WSN-" + a.workstationpostionno
                                        : "WSN-" + a.slno,
                                      value: a.workstationpostionno
                                        ? a.workstationpostionno
                                        : a.slno,
                                    }}
                                    isDisabled={processApproved}
                                  />
                                )}
                                rules={{ required: "Please Select" }}
                              />
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-2"
                          onClick={() => handleShow(idx)}
                          style={{ right: "63px" }}
                        >
                          {a.slno === "1" || a.slno === 1 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              Process
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#755139FF",
                              height: "66px",
                              width: "154px",
                            }}
                          >
                            <div className="card-body">
                              <h5 className="text-light context-menu">
                                {a.partname === null || a.partname === "" ? (
                                  <u style={{ cursor: "pointer" }}>
                                    Not Selected
                                  </u>
                                ) : (
                                  <u style={{ cursor: "pointer" }}>
                                    {a.partname}
                                  </u>
                                )}
                              </h5>
                              <h5 className="text-light context-menu">
                                {a.totalsmv ? (
                                  <p
                                    style={{
                                      cursor: "pointer",
                                      color: "white",
                                    }}
                                  >
                                    Total SMV :{a.totalsmv}
                                  </p>
                                ) : (
                                  <p style={{ cursor: "pointer" }}></p>
                                )}
                              </h5>
                            </div>
                          </div>
                        </div>
                        <div className="col-4">
                          {a.slno === "1" || a.slno === 1 ? (
                            <label
                              className="control-label"
                              style={{
                                fontSize: "13px",
                                fontFamily: "cursive",
                                fontWeight: "bold",
                                color: "#rgb(71 60 239 / 81%)",
                              }}
                            >
                              Merge WSN
                            </label>
                          ) : null}
                          <div
                            className="card"
                            style={{
                              backgroundColor: "#F2EDD7FF",
                              color: "#755139FF",
                              fontSize: "12px",
                            }}
                          >
                            <div className="card-body">
                              <Controller
                                control={control}
                                name="wsndropdown"
                                render={({
                                  onChange,
                                  value,
                                  label,
                                  name,
                                  ref,
                                }) => (
                                  <Select
                                    isClearable
                                    cacheOptions
                                    defaultOptions
                                    styles={{
                                      fontSize: "12px",
                                      // Fixes the overlapping problem of the component
                                      menu: (provided) => ({
                                        ...provided,
                                        zIndex: 9999,
                                      }),
                                    }}
                                    getOptionLabel={(e) => e.label}
                                    getOptionValue={(e) => e.value}
                                    options={
                                      wsnDropDownData ? wsnDropDownData : []
                                    }
                                    // onChange={(value) => {
                                    //   //
                                    //   onChange(
                                    //     (value.value, value.label),
                                    //     (wsnData[idx].mergewsn = value.value),
                                    //     //setWSNData([]),
                                    //     setWSNData(wsnData)
                                    //     //console.log("thapor", wsnData)
                                    //   );
                                    // }}.
                                    onChange={(value) => {
                                      if (value) {
                                        onChange(
                                          (value.value, value.label),
                                          (wsnData[idx].mergewsn = value.value),
                                          //setWSNData([]),
                                          setWSNData(wsnData)
                                          //console.log("thapor", wsnData)
                                        );
                                      } else {
                                        onChange(
                                          (wsnData[idx].mergewsn = null)
                                        );
                                      }
                                    }}
                                    value={{
                                      label: a.mergewsn
                                        ? "WSN-" + a.mergewsn
                                        : "",
                                      value: a.mergewsn ? a.mergewsn : "",
                                    }}
                                    defaultValue={{
                                      label: "",
                                      value: "",
                                    }}
                                    isDisabled={processApproved}
                                  />
                                )}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-1 ml-3"
                      style={{
                        color: "#0063B2FF",
                        backgroundColor: "#0063B2FF",
                      }}
                    ></div>
                  </React.Fragment>
                ) : (
                  <div className="form-group col-5 ml-4" key={a.slno}>
                    <div
                      className="row pt-3"
                      style={{ border: "2px solid #c71635" }}
                    >
                      <div className="col-3" style={{ right: "11px" }}>
                        {a.slno === "2" || a.slno === 2 ? (
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              fontFamily: "cursive",
                              fontWeight: "bold",
                              color: "#rgb(71 60 239 / 81%)",
                            }}
                          >
                            Feeding From
                          </label>
                        ) : null}
                        <div
                          className="card"
                          style={{
                            backgroundColor: "#F2EDD7FF",
                            color: "#755139FF",
                            fontSize: "12px",
                          }}
                        >
                          <div className="card-body">
                            <br />
                            <label
                              className="control-label"
                              style={{ cursor: "pointer" }}
                            ></label>
                            {a.feeding === "WSN-0" ? (
                              <u
                                style={{
                                  cursor: "pointer",
                                  fontSize: "10px",
                                  fontFamily: "cursive",
                                  fontWeight: "bold",
                                  color: "#1890ff",
                                }}
                                onClick={() =>
                                  handleShowFeeding(
                                    a.feeding,
                                    idx,
                                    a.isapproved
                                  )
                                }
                              >
                                Super Market
                              </u>
                            ) : (
                              <u
                                onClick={() =>
                                  handleShowFeeding(
                                    a.feeding,
                                    idx,
                                    a.isapproved
                                  )
                                }
                                style={{
                                  cursor: "pointer",
                                  fontSize: "10px",
                                  fontFamily: "cursive",
                                  fontWeight: "bold",
                                  color: "#1890ff",
                                }}
                              >
                                {" "}
                                {a.feeding}
                              </u>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="col-3" style={{ right: "37px" }}>
                        {a.slno === "2" || a.slno === 2 ? (
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              fontFamily: "cursive",
                              fontWeight: "bold",
                              color: "#rgb(71 60 239 / 81%)",
                            }}
                          >
                            WSN
                          </label>
                        ) : null}
                        <div
                          className="card"
                          style={{
                            backgroundColor: "#F2EDD7FF",
                            color: "#755139FF",
                            fontSize: "12px",
                          }}
                        >
                          <div className="card-body">
                            {/* <h5 >WSN - {a.slno}</h5> */}
                            <Controller
                              control={control}
                              name="wsndropdown"
                              render={({
                                onChange,
                                value,
                                label,
                                name,
                                ref,
                              }) => (
                                <Select
                                  cacheOptions
                                  defaultOptions
                                  styles={{
                                    fontSize: "12px",
                                    // Fixes the overlapping problem of the component
                                    menu: (provided) => ({
                                      ...provided,
                                      zIndex: 9999,
                                    }),
                                  }}
                                  getOptionLabel={(e) => e.label}
                                  getOptionValue={(e) => e.value}
                                  options={
                                    wsnDropDownData ? wsnDropDownData : []
                                  }
                                  onChange={(value) => {
                                    //
                                    onChange(
                                      (value.value, value.label),
                                      (wsnData[idx].workstationpostionno =
                                        value.value),
                                      //setWSNData([]),
                                      setWSNData(wsnData)
                                      //console.log("thapor", wsnData)
                                    );
                                  }}
                                  value={{
                                    label: a.workstationpostionno
                                      ? "WSN-" + a.workstationpostionno
                                      : "WSN-" + a.slno,
                                    value: a.workstationpostionno
                                      ? a.workstationpostionno
                                      : a.slno,
                                  }}
                                  isDisabled={processApproved}
                                />
                              )}
                              rules={{ required: "Please Select" }}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-2"
                        onClick={() => handleShow(idx)}
                        style={{ right: "63px" }}
                      >
                        {a.slno === "2" || a.slno === 2 ? (
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              fontFamily: "cursive",
                              fontWeight: "bold",
                              color: "#rgb(71 60 239 / 81%)",
                            }}
                          >
                            Process
                          </label>
                        ) : null}
                        <div
                          className="card"
                          style={{
                            backgroundColor: "#755139FF",
                            height: "66px",
                            width: "154px",
                          }}
                        >
                          <div className="card-body">
                            <h5 className="text-light context-menu">
                              {a.partname === null || a.partname === "" ? (
                                <u style={{ cursor: "pointer" }}>
                                  Not Selected
                                </u>
                              ) : (
                                <u style={{ cursor: "pointer" }}>
                                  {a.partname}
                                </u>
                              )}
                            </h5>
                            <h5 className="text-light context-menu">
                              {a.totalsmv ? (
                                <p
                                  style={{ cursor: "pointer", color: "white" }}
                                >
                                  Total SMV :{a.totalsmv}
                                </p>
                              ) : (
                                <p style={{ cursor: "pointer" }}></p>
                              )}
                            </h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-4">
                        {a.slno === "2" || a.slno === 2 ? (
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              fontFamily: "cursive",
                              fontWeight: "bold",
                              color: "#rgb(71 60 239 / 81%)",
                            }}
                          >
                            Merge WSN
                          </label>
                        ) : null}
                        <div
                          className="card"
                          style={{
                            backgroundColor: "#F2EDD7FF",
                            color: "#755139FF",
                            fontSize: "12px",
                          }}
                        >
                          <div className="card-body">
                            <Controller
                              control={control}
                              name="wsndropdown"
                              render={({
                                onChange,
                                value,
                                label,
                                name,
                                ref,
                              }) => (
                                <Select
                                  isClearable
                                  cacheOptions
                                  defaultOptions
                                  styles={{
                                    fontSize: "12px",
                                    // Fixes the overlapping problem of the component
                                    menu: (provided) => ({
                                      ...provided,
                                      zIndex: 9999,
                                    }),
                                  }}
                                  getOptionLabel={(e) => e.label}
                                  getOptionValue={(e) => e.value}
                                  options={
                                    wsnDropDownData ? wsnDropDownData : []
                                  }
                                  onChange={(value) => {
                                    if (value) {
                                      onChange(
                                        (value.value, value.label),
                                        (wsnData[idx].mergewsn = value.value),
                                        //setWSNData([]),
                                        setWSNData(wsnData)
                                        //console.log("thapor", wsnData)
                                      );
                                    } else {
                                      onChange((wsnData[idx].mergewsn = null));
                                    }
                                  }}
                                  value={{
                                    label: a.mergewsn
                                      ? "WSN-" + a.mergewsn
                                      : "",
                                    value: a.mergewsn ? a.mergewsn : "",
                                  }}
                                  defaultValue={{
                                    label: "",
                                    value: "",
                                  }}
                                  isDisabled={processApproved}
                                />
                              )}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="col-lg-12">
                <h1
                  className="text-center p-3 pr-5 text-uppercase"
                  style={{ color: "#9CC3D5FF", backgroundColor: "#0063B2FF" }}
                >
                  End
                </h1>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div></div>
      )}
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Work Station No : WSN-
            {ModalData.workstationpostionno}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <MaterialTable
              title="Process List"
              columns={column}
              data={ModalData.processlist}
              icons={tableIcons}
              style={{
                whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
              }}
              // options={{
              //   showTitle: false,
              //   toolbar: false,
              //   search: false,
              //   paging: false,
              //   selection: true,
              //   maxBodyHeight: "400px",
              //   //maxBodyWidth: "400px",
              //   headerStyle: {
              //     position: "sticky",
              //     top: "0",
              //     backgroundColor: "#3c8dbc",
              //     color: "#fff",
              //     // <--- ADD THIS AND IT WILL WORK
              //     height: 10,
              //     fontSize: "18px",
              //     overflow: "hidden",
              //   },
              //   cellStyle: {
              //     backgroundColor: "#05AABE",
              //     color: "#fff",
              //     height: "15px",
              //     padding: "1px",
              //     textAlign: "center",
              //   },
              //   rowStyle: {
              //     fontSize: "15px",
              //     border: "none",
              //     height: "10px",
              //     padding: "1px",
              //   },
              //   width: "600px",
              //   actionsColumnIndex: -1,
              //   addRowPosition: "first",
              //   overflowY: "inherit",
              // }}
              options={{
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#066791",
                  color: "#fff",
                  //fontSize: "10px", shahir
                  fontSize: "12px",
                },
                maxBodyHeight: "600px",
                width: "700px",
                actionsColumnIndex: -1,
                addRowPosition: "first",
                overflowY: "inherit",
                selection: true,
              }}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          {processApproved === true ? (
            <p style={{ color: "red" }}>
              Already Approved this data. For change contact with responsible
              person.
            </p>
          ) : null}
          {processApproved === false ? (
            <Button variant="primary" onClick={handleSaveLineData}>
              Save
            </Button>
          ) : null}

          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        show={showFeeding}
        onHide={handleCloseFeeding}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Feeding From
            {/* Feeding Comes ForWorkstation: WSN-
            {ModalData.workstationpostionno} */}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <MaterialTable
              title="Feeding List"
              columns={columnfeeding}
              data={FeedingData}
              icons={tableIcons}
              options={{
                paging: false,
                headerStyle: {
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#066791",
                  color: "#fff",
                  //fontSize: "10px", shahir
                  fontSize: "12px",
                },
                maxBodyHeight: "300px",

                selection: true,
              }}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleSaveFeeding}>
            Add Feeding
          </Button>
          <Button variant="danger" onClick={handleCloseFeeding}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default CreatePaperLayout;

//  <Autocomplete
//   id={"combo-box-demo"}
//   freeSolo
//   autoComplete
//   includeInputInList
//   // defaultValue={{
//   //   value: 0,
//   //   label: props.rowData.operation ? props.rowData.operation : "",
//   // }}
//   value={{
//     value: 0,
//     label: props.rowData.operation ? props.rowData.operation : "",
//   }}
//   options={operData}
//   getOptionLabel={(option) =>
//     option ? (option.label === undefined ? "" : option.label) : ""
//   }
//   onChange={(e, value) => {
//     if (e) {
//       e.preventDefault();
//       props.onChange(
//         e.target.value === 0 ? e.target.innerText : e.target.value
//       );
//       var Sdata = { ...props.rowData };
//       var operation =

//         e.target.value === 0 ? e.target.innerText : e.target.value;
//       Sdata.operation = operation === undefined ? null : operation;
//       props.onRowDataChange(Sdata);
//     }
//     // console.clear();
//   }}
//   onInputChange={(e, value) => {
//     var Sdata = { ...props.rowData };
//     var oper = value;
//     props.rowData.operation = oper;
//     console.log(value);
//   }}

//   style={{ width: 230 }}
//   renderInput={(params) => (
//     <TextField {...params} variant="standard" size="small" />
//   )}
// />
