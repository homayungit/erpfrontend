import React, { useEffect, useState, useContext, Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory, useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { clone } from "../../../CommonFunction";
import TextBox from "./components/TextBox";
import CheckBox from "./components/CheckBox";
import DateTime from "./components/DateTime";
import Comments from "./components/Comments";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import PatternView from "./components/PatternView";

function PatternCheck() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [loading, setLoading] = useState(true);
  const { Id, RequisitionNo } = useParams();
  const [value, setValue] = React.useState(0);
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const theme = useTheme();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const workFlow = {
    name: `Pattern Check`,
    id: 3,
  };
  const checkList = {
    name: `Pattern Check`,
    id: 1,
  };
  const tableStyle = {
    fontSize: "14px",
  };

  const listClasses = "list-inline-item p-2 text-white rounded";

  //start

  var initialValue = {
    // requisitionDate: "",
    buyerDate: "",
    requisitionNo: "",
    smv: "",
    model: "",
    remarks: "",
    narration: "",
    qty: 0,
    article: "",
  };
  // first part
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [articleNo, setArticleNo] = useState(null);
  const [smv, setSmv] = useState(null);
  const [model, setModel] = useState(null);
  const [buyerDate, setBuyerDate] = useState(null);
  const [remarks, setRemarks] = useState(null);
  const [submitBlock, setSubmitBlock] = useState(false);
  const [stage, setStage] = useState(null);
  const [trimcarddate, setTrimcarddate] = useState(null);
  const [materialdate, setMaterialdate] = useState(null);

  const [initialData, setInitialData] = useState(initialValue);
  const [currentDate, setCurrentDate] = useState(null);
  const [sizeDetailsData, setSizeDetailsData] = useState([]);
  const [printDetailsData, setPrintDetailsData] = useState([]);
  const [washDetailsData, setWashDetailsData] = useState([]);
  const [embroideryDetailsData, setEmbroideryDetailsData] = useState([]);
  const [documentDetailsData, setDocumentDetailsData] = useState([]);

  const [sizeDetailsDataDelete, setSizeDetailsDataDelete] = useState([]);
  const [printDetailsDataDelete, setPrintDetailsDataDelete] = useState([]);
  const [washDetailsDataDelete, setWashDetailsDataDelete] = useState([]);
  const [embroideryDetailsDataDelete, setEmbroideryDetailsDataDelete] =
    useState([]);
  const [documentDetailsDataDelete, setDocumentDetailsDataDelete] = useState(
    []
  );

  const [gmtSubTypeOption, setGmtSubTypeOption] = useState([]);
  const [selectedGmtSubType, setSelectedGmtSubType] = useState({
    label: "",
    value: 0,
  });
  const [additionalInformationOption, setAdditionalInformationOption] =
    useState([]);

  const [additionalInformationUpdate, setAdditionalInformationUpdate] =
    useState([]);

  const [sampleStatusOption, setSampleStatusOption] = useState([
    { label: "With Sample", value: 1 },
    { label: "Without Sample", value: 2 },
  ]);
  const [selectedSampleStatus, setSelectedSampleStatus] = useState({
    label: "",
    value: 0,
  });

  const [qty, setQty] = useState(null);
  const [sizeRemarks, setSizeRemarks] = useState("");

  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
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

  const [itemOption, setItemOption] = useState([]);
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });

  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);
  const [styleImage, setStyleImage] = useState([]);
  const [buyerFile, setBuyerFile] = useState([]);

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [styleTypeOption, setStyleType] = useState([
    { label: "New Style", value: 1 },
    { label: "Repeat Style", value: 2 },
  ]);
  const [selectedStyleType, setSelectedStyleType] = useState({
    label: "",
    value: 0,
  });

  const [itemData, setItemData] = useState([]);
  const [itemSizeList, setItemSizeList] = useState([]);
  const [selectedItemSize, setSelectedItemSize] = useState({
    label: "",
    value: "",
    meter: 1,
  });

  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });
  const [inseam, setInseam] = useState("");
  const [outseam, setOutseam] = useState("");

  const [itemSizeName, setItemSizeName] = useState(null);
  const [calculationParameter, setCalculationParameter] = useState(null);
  const [meter, setMeter] = useState(1);
  const [colorModal, setColorModal] = useState(false);

  const [styleTypeDetailData, setStyleTypeDetailData] = useState([]);

  const [uniqueRequirementsData, setUniqueRequirementsData] = useState([]);
  const [mandatoryRequirementsData, setMandatoryRequirementsData] = useState(
    []
  );
  const [buyerCommentsData, setBuyerCommentsData] = useState([]);
  const [commentsDate, setCommentsDate] = useState(null);
  const [buyerComments, setBuyerComments] = useState(null);
  const [emailLink, setEmailLink] = useState(null);

  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);
  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: 0,
  });

  const [factorySmv, setFactorySmv] = useState();
  const [image, setImage] = useState([]);

  //end
  const [data, setData] = useState([]);
  const [result, setResult] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [passFail, setPassFail] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [page, setPage] = useState(1);
  const countPerPage = 15;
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

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const backToList = () => {
    history.goBack();
    reset();
  };

  // Handle Checkbox
  const handelChangeIsFinalCheckBox = (e) => {
    // debugger;
    if (e.target.id == "flexRadioFail") {
      setPassFail(0);
      document.getElementById("flexRadioPass").checked = false;
    } else if (e.target.id == "flexRadioPass") {
      setPassFail(1);
      document.getElementById("flexRadioFail").checked = false;
    } else {
      setPassFail(null);
    }
  };

  const postAllData = async () => {
    // debugger;
    if (data.length > 0) {
      var masterData = [];

      data.map((checklist) => {
        checklist.groupsoptions.map((groups, grpIdx) => {
          groups.options.map((option, optnIdx) => {
            var newData = {};
            // debugger;
            if (
              (option.optiontype === "TextBox" && option.text) ||
              (option.optiontype === "TextBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              // newData.checklisttypeid =
              //   checklist.checklisttype == "Pattern Check" ? 1 : 0;
              newData.reqid = Id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.datetime = null;
              newData.text = option.text ? option.text : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              // newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "CheckBox" && option.checked) ||
              (option.optiontype === "CheckBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              // newData.checklisttypeid =
              //   checklist.checklisttype == "Pattern Check" ? 1 : 0;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.datetime = null;
              newData.text = null;
              // newData.check = option.checked === true ? 1 : null;
              newData.check = option.checked;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              // newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "DateTime" && option.datetime) ||
              (option.optiontype === "DateTime" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              // newData.checklisttypeid =
              //   checklist.checklisttype == "Pattern Check" ? 1 : 0;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.text = null;
              newData.datetime = option.datetime
                ? option.datetime //.substring(0, 10)
                : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              //  newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }
          });
        });
      });

      debugger;
      if (masterData.length > 0) {
        await instance
          .post("sample/AddUpdatePatternCheck", JSON.stringify(masterData))
          .then((res) => {
            var response = res.data.res;
            if (parseInt(response) > 0) {
              instance
                .post(
                  `sample/pattern_check_and_approve/${Id}/${globalValue.userid}/${"0"}`
                )
                .then((res) => {
                  var result = JSON.parse(res.data.res);
                  if (result[0].InsertCount > 0) {
                    toast.success(`Successfully Saved`);
                    setTimeout(function () {
                      setData([]);
                      GetByID();
                      GetAllCheckList();
                    }, 2200);

                  }
                })

            } else {
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        toast.error("Please enter required data first!");
      }
    } else {
      toast.error("No data found!");
    }
    setIsSubmitDisabled(false);
  };

  useEffect(() => {
    // getCheckList();
    GetUserDeletepermission();
  }, [page]);

  useEffect(() => {
    GetAllCheckList();
    GetByID();
    // getPatternDataByID(Id);
  }, []);

  const handleChangeBuyer = (value) => {
    // setSelectedSeason({ label: "", value: 0 });
    // setSelectedStyle([]);

    // setStyleOption([]);
    // setModelOption([]);
    // setSelectedModel([]);
    // setBulkModel("0");
    var buyer = value;
    instance
      .post(`sample/get_all_seasonlist`)
      .then((res) => setSeasonOption(res.data.res));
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
  const loadSampleReqNo = (company, buyer) => {
    debugger;
    if (company) {
      instance
        .post(
          `sample/get_sampleReqNo/${encodeURIComponent(
            company
          )}/${encodeURIComponent(buyer)}`
        )
        .then((res) => {
          // setBrandOption(res.data.res)
          setInitialData({
            ...initialData,
            requisitionNo: res.data.res[0].label,
          });
        });
    } else {
      toast.error("Please Select a Company");
    }
  };

  const handleChangeSeason = (buyer, season, orderType, brand) => {
    debugger;

    // setStyleOption([]);

    // setModelOption([]);
    // setSelectedModel([]);
    // setBulkModel("0");

    // var buyer = selectedBuyer.value;
    // var season = season;

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(brand)}`
      )
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
  };

  const handleChangeOrderPo = (
    styleValue,
    ordergroupValue,
    poVal,
    operation
  ) => {
    debugger;

    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `RequirementSheet/get_gmt_size_for_requirementsheet/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          styleValue
        )}/${ordergroupValue == ""
          ? encodeURIComponent("0")
          : encodeURIComponent(ordergroupValue)
        }/${poVal == "" ? encodeURIComponent("0") : encodeURIComponent(poVal)
        }/${operation == ""
          ? encodeURIComponent("0")
          : encodeURIComponent(operation)
        }/${encodeURIComponent("0")}/${selectedBrand.value
          ? encodeURIComponent(selectedBrand.value)
          : encodeURIComponent("0")
        }`
      )
      .then((res) => setModelOption(res.data.res));
    // setData([]);
  };

  const getPatternDataByID = async (Id) => {
    // debugger;
    return instance
      .post(
        `sample/get_pattern_by_id/${encodeURIComponent(
          parseInt(Id)
        )}/${encodeURIComponent(2)}`
      )
      .then((res) => {
        // debugger;
        setIsSubmitDisabled(false);
        var result = JSON.parse(res.data.res);

        // setSampleRequsition({
        //   requisitionDate: result[0].requisitionDate,
        //   SampleType: result[0].SampleType,
        //   ShortName: result[0].ShortName,
        //   RequisitionNo: result[0].RequisitionNo,
        //   buyerId: result[0].buyerid,
        //   buyer: result[0].buyer,
        //   brand: result[0].brand,
        //   Year: result[0].Year,
        //   season: result[0].season,
        //   Style: result[0].Style,
        //   Article: result[0].Article,
        //   smv: result[0].smv,
        //   ItemName: result[0].ItemName,
        //   Model: result[0].Model,
        //   StyleStatus: result[0].StyleStatus,
        //   BuyerTentativeDate: result[0].BuyerTentativeDate,
        //   stage: result[0].stage,
        //   trimcarddate: result[0].trimcarddate,
        //   materialdate: result[0].materialdate,
        //   Remarks: result[0].Remarks,
        //   sizeDetails: result[0].sizeDetails,
        //   printDetails: result[0].printDetails,
        //   washDetails: result[0].washDetails,
        //   embroideryDetails: result[0].embroideryDetails,
        //   pictures: result[0].documentDetails,
        // });

        // setPatternData(result);
      });
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(`sample/get_sampleReq_by_masterid/${encodeURIComponent(Id)}`)
      .then((res) => {
        debugger;
        setIsSubmitDisabled(false);
        var result = JSON.parse(res.data.res);
        setResult(result[0]);
        // loadRequisitionDetails()
        // setData(result[0]);
        // loadItem(result[0].StyleId);
        setMandatoryRequirementsData(result[0].mandatoryRequirements);
        // const unique = [...new Set(result[0].mandatoryRequirements.map(item => item.commoninfoid))]
        // const key = 'commoninfoid';
        if (result[0].mandatoryRequirements.length > 0) {
          const unique = [
            ...new Map(
              result[0].mandatoryRequirements.map((item) => [
                item["commoninfoid"],
                item,
              ])
            ).values(),
          ];
          setUniqueRequirementsData(unique);
        }
        setRequisitionDate(result[0].requisitionDate);
        setArticleNo(result[0].Article);
        setSmv(result[0].smv);
        setModel(result[0].Model);
        setBuyerDate(result[0].BuyerTentativeDate);
        setStage(result[0].stage);
        setTrimcarddate(result[0].trimcarddate);
        setMaterialdate(result[0].materialdate);
        setBuyerCommentsData(result[0].buyercomments);

        setRemarks(result[0].Remarks);
        setPictures(result[0].documentDetails);
        if (result[0].imageurl) {
          var stImage = [];
          stImage.push({
            imageurl: result[0].imageurl,
            url: result[0].imageurl,
          });
          setStyleImage([...stImage]);
        }

        setSelectedSample({
          label: result[0].SampleType,
          value: result[0].SampleTypId,
        });
        setSelectedCompany({
          label: result[0].ShortName,
          value: result[0].CompanyId,
        });
        setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        setSelectedBrand({ label: result[0].brand, value: result[0].BrandId });
        setSelectedYear({ label: result[0].Year, value: result[0].Year });
        setSelectedSeason({
          label: result[0].season,
          value: result[0].SeasonId,
        });
        setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
        setSelectedStyleType({ label: result[0].StyleStatus, value: 0 });
        setSelectedSampleStatus({ label: result[0].SampleOption, value: 0 });
        handleChangeBuyer(result[0].buyerid);
        handleChangeSeason(
          result[0].buyerid,
          result[0].SeasonId,
          "0",
          result[0].BrandId
        );
      });
  };

  const GetAllCheckList = async () => {
    try {
      // debugger;
      setLoading(true);
      return instance
        .post(
          `sample/get_all_checklist/${encodeURIComponent(
            parseInt(Id)
          )}/${encodeURIComponent(1)}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);
          result.forEach((master) => {
            // debugger;
            master.userid = globalValue.userid;
            master.adloginid = globalValue.adloginid;
            master.groupsoptions.forEach((details) => {
              details.options = JSON.parse(details.options);
            });
          });
          setData(clone(result));
          setPassFail(result[0]?.passfail);

          // setFilteredData(clone(result));
          // console.log(result);
          //   debugger;
          setLoading(false);
        });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const GetUserDeletepermission = async () => {
    // debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const Search = (e) => {
    debugger;
    e.preventDefault();
    var param = $("#search").val() === undefined ? 0 : $("#search").val();

    let newArray = data.filter((el) => {
      return param === ""
        ? el
        : el.checklistname.toUpperCase().includes(param.toUpperCase());
      //   if (param === "") {
      //     return el;
      //   } else {
      //     return el.checklistname.toUpperCase().includes(param.toUpperCase());
      //   }
    });
    setFilteredData(newArray);
  };

  const AddNew = () => {
    history.push("/smp/setup/check-list-create");
  };

  const handleEdit = (row) => {
    const id = row.checklistid;
    history.push({
      pathname: "/smp/setup/check-list-edi/" + id,
    });
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-12">
            <AppBar position="static" color="default">
              <Tabs
                value={value}
                onChange={handleChange}
                indicatorColor="secondary"
                textColor="primary"
                // variant="fullWidth"
                aria-label="full width tabs example"
              >
                <Tab
                  style={{ fontSize: "16px" }}
                  label="Pattern Checklist"
                  {...a11yProps(0)}
                // onClick={getGridList}
                />
                <Tab
                  style={{ fontSize: "16px" }}
                  label="Pattern View"
                  {...a11yProps(1)}
                // onClick={getApproveList}
                />
              </Tabs>
            </AppBar>

            {loading ? (
              <LoaderBar />
            ) : (
              <TabPanel
                overflowY="hidden"
                value={value}
                index={0}
                dir={theme.direction}
              >
                <div
                  className="form-row"
                  style={{
                    backgroundColor: "#DADBDD",
                    borderRadius: "4px",
                    marginBottom: "5px",
                    paddingTop: "10px",
                  }}
                >
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Requisition Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          type="text"
                          readOnly
                          style={inputStyle}
                          name="requisitionDate"
                          defaultValue={requisitionDate}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3 pb-0">
                    <div className="row p-0">
                      <div className="col-md-4 text-right pb-0">
                        <label className="control-label required">
                          Sample Type:
                        </label>
                      </div>
                      <div className="col-md-8 pb-0">
                        <Controller
                          render={() => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={sampleOption}
                              onChange={(e) => {
                                setSelectedSample({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedSample.value,
                                label: selectedSample.label,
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

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Ass. Company:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <Controller
                          render={({ onChange, value }) => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={companyOption}
                              onChange={(e) => {
                                onChange(e.label);

                                setSelectedCompany({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedCompany.value,
                                label: selectedCompany.label,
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
                      <div className="col-md-4 text-right">
                        <label className="control-label">Requisition No:</label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="requisitionNo"
                          value={result.RequisitionNo}
                          defaultValue={result.RequisitionNo}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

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
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={buyerOption}
                              onChange={(e) => {
                                handleChangeBuyer(e.value);
                                loadBrand(e.value);
                                loadSampleReqNo(selectedCompany.value, e.value);
                                setSelectedBuyer({
                                  label: e.label,
                                  value: e.value,
                                });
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
                          ref={register({ required: true })}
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
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={brandOption}
                              onChange={(e) => {
                                setSelectedBrand({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedBrand.value,
                                label: selectedBrand.label,
                              }}
                              isDisabled
                            />
                          )}
                          name="brandid"
                          control={control}
                          ref={register({ required: true })}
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
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={yearOption}
                                onChange={(e) => {
                                  setSelectedYear({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setSelectedStyle([]);
                                }}
                                value={{
                                  value: selectedYear.value,
                                  label: selectedYear.label,
                                }}
                                isDisabled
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

                                  handleChangeSeason(
                                    selectedBuyer.value,
                                    e.value,
                                    "0",
                                    selectedBrand.value
                                  );
                                  setSelectedStyle([]);
                                }}
                                value={{
                                  value: selectedSeason.value,
                                  label: selectedSeason.label,
                                }}
                                isDisabled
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
                        <label className="col-md-4  control-label">
                          Style/CC :
                        </label>

                        <div className="col-md-8 ">
                          <Controller
                            control={control}
                            name="styleid"
                            render={() => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={styleOption}
                                onChange={(e) => {
                                  handleChangeOrderPo(e.label, "0", "0", "0");
                                  setSelectedStyle({
                                    label: e.label,
                                    value: e.value,
                                  });
                                }}
                                value={{
                                  value: selectedStyle.value,
                                  label: selectedStyle.label,
                                }}
                                isDisabled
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
                          Style Status:
                        </label>
                      </div>
                      <div className="col-md-8 ">
                        <Controller
                          render={() => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleTypeOption}
                              onChange={(e) => {
                                setSelectedStyleType({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedStyleType.value,
                                label: selectedStyleType.label,
                              }}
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
                          Buyer Delivery Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="datetime-local"
                          style={inputStyle}
                          name="BuyerTentativeDate"
                          defaultValue={buyerDate}
                          onChange={(e) => {
                            setBuyerDate(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div hidden className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">Stage:</label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="stage"
                          value={stage}
                          onChange={(e) => {
                            setStage(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Trim Card H/O Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="datetime-local"
                          style={inputStyle}
                          name="trimcarddate"
                          value={trimcarddate}
                          onChange={(e) => {
                            setTrimcarddate(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Materials H/O Date:
                        </label>
                      </div>
                      <div className="col-md-8">
                        <input
                          readOnly
                          type="datetime-local"
                          style={inputStyle}
                          name="materialdate"
                          value={materialdate}
                          onChange={(e) => {
                            setMaterialdate(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Sample Option:
                        </label>
                      </div>
                      <div className="col-md-8 ">
                        <Controller
                          render={() => (
                            <Select
                              isDisabled
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={sampleStatusOption}
                              onChange={(e) => {
                                setSelectedSampleStatus({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedSampleStatus.value,
                                label: selectedSampleStatus.label,
                              }}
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
                        <label className="control-label">Remarks:</label>
                      </div>
                      <div className="col-md-8">
                        <textarea
                          readOnly
                          rows="4"
                          type="text"
                          style={inputStyle}
                          name="Remarks"
                          defaultValue={remarks}
                          onChange={(e) => {
                            setRemarks(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                  {/* <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-md-4 text-right">
                        <label className="control-label">
                          Requisition Date:
                        </label>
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
                        <label className="col-md-4  control-label">
                          Season:
                        </label>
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
                          marginLeft: "1px",
                        }}
                      >
                        <label className="col-md-2  control-label">
                          Style :
                        </label>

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
                        <label className="control-label ">
                          Buyer Delivery Date:
                        </label>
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
                        <label className="control-label ">
                          Trim Card H/O Date:
                        </label>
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
                        <label className="control-label ">
                          Materials H/O Date:
                        </label>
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
                  </div> */}
                </div>

                <h5 className="mt-2 mb-2">Pattern Checklist</h5>
                <div className="col-md-12">
                  <ul className="list-inline m-0 float-right">
                    <li
                      className={`${listClasses} ${data[0]?.passfail === 1
                        ? "bg-success"
                        : data[0]?.passfail === 0
                          ? "bg-danger"
                          : "bg-warning"
                        } bg-danger`}
                    >
                      <label className="font-weight-bold">Status :</label>
                      <label className="font-weight-bold  pl-2">
                        {data[0]?.passfail === 1
                          ? "Pass"
                          : data[0]?.passfail === 0
                            ? "Fail"
                            : "None"}
                      </label>
                    </li>
                    <li className="list-inline-item ">
                      <button
                        type="button"
                        className="btn btn-info"
                        onClick={(e) => {
                          backToList();
                        }}
                        data-toggle="tooltip"
                        data-placement="Back"
                        title="Back"
                        style={{ borderRadius: "4px" }}
                      >
                        <i className="fa fa-arrow-left"> </i>
                      </button>
                    </li>
                  </ul>
                </div>
                <br />
                <>
                  <div className="table-responsive">
                    <table
                      className="table table-striped "
                      style={{
                        display: "block",
                        height: "70vh",
                        width: "100%",
                        overflowY: "auto",
                        overflowX: "auto",
                        borderBottom: "2px solid gray",
                      }}
                    >
                      <thead
                        className="table-primary"
                        style={{
                          position: "sticky",
                          top: 0,
                          color: "black",
                        }}
                      >
                        <tr>
                          <th style={tableStyle} scope="col">
                            SL
                          </th>
                          <th className="w-auto" style={tableStyle} scope="col">
                            Checklist Name
                          </th>
                          <th className="w-auto" style={tableStyle} scope="col">
                            Type
                          </th>
                          <th className="w-50" style={tableStyle} scope="col">
                            Groups/NON Group
                          </th>

                          {/* <th className="w-auto" style={tableStyle} scope="col">
                    Comments
                  </th> */}
                        </tr>
                      </thead>
                      {data.length > 0 ? (
                        <tbody>
                          {data?.map((elem, idx) => {
                            return (
                              <tr>
                                <th style={tableStyle} scope="row">
                                  {idx + 1}
                                </th>
                                <td style={tableStyle}>{elem.checklistname}</td>
                                <td style={{ fontSize: "14px" }}>
                                  {elem.checklisttype}
                                </td>
                                <td>
                                  {elem.groupsoptions.length > 0 &&
                                    elem.groupsoptions.map((elm, idx2) => {
                                      // debugger;
                                      if (
                                        elm.groupserial === 0 ||
                                        elm.groupname === ""
                                      ) {
                                        return (
                                          <div>
                                            <div className="table-responsive">
                                              <table className="table table-striped table-light">
                                                <tbody>
                                                  <tr>
                                                    <td className="d-flex align-items-center">
                                                      {elm.options.length > 0 &&
                                                        elm.options.map(
                                                          (el, idx3) => {
                                                            return (
                                                              <ul className="list-inline m-0 float-right pt-3 d-flex align-items-center">
                                                                <li className="list-inline-item pr-1 pl-2">
                                                                  <label
                                                                    style={
                                                                      tableStyle
                                                                    }
                                                                  >
                                                                    {el.optionname ===
                                                                      "Default"
                                                                      ? ""
                                                                      : el.optionname}
                                                                  </label>
                                                                </li>
                                                                <li className="list-inline-item pl-1">
                                                                  <label
                                                                    style={
                                                                      tableStyle
                                                                    }
                                                                  >
                                                                    {el.optiontype ===
                                                                      "TextBox" ? (
                                                                      <TextBox
                                                                        key={
                                                                          idx
                                                                        }
                                                                        setData={
                                                                          setData
                                                                        }
                                                                        data={
                                                                          data
                                                                        }
                                                                        idx={
                                                                          idx
                                                                        }
                                                                        idx2={
                                                                          idx2
                                                                        }
                                                                        idx3={
                                                                          idx3
                                                                        }
                                                                      />
                                                                    ) : el.optiontype ===
                                                                      "CheckBox" ? (
                                                                      <CheckBox
                                                                        key={
                                                                          idx
                                                                        }
                                                                        setData={
                                                                          setData
                                                                        }
                                                                        data={
                                                                          data
                                                                        }
                                                                        idx={
                                                                          idx
                                                                        }
                                                                        idx2={
                                                                          idx2
                                                                        }
                                                                        idx3={
                                                                          idx3
                                                                        }
                                                                      />
                                                                    ) : (
                                                                      <DateTime
                                                                        key={
                                                                          idx
                                                                        }
                                                                        setData={
                                                                          setData
                                                                        }
                                                                        data={
                                                                          data
                                                                        }
                                                                        idx={
                                                                          idx
                                                                        }
                                                                        idx2={
                                                                          idx2
                                                                        }
                                                                        idx3={
                                                                          idx3
                                                                        }
                                                                      />
                                                                    )}
                                                                  </label>
                                                                </li>
                                                              </ul>
                                                            );
                                                          }
                                                        )}
                                                    </td>
                                                  </tr>
                                                </tbody>
                                              </table>
                                            </div>
                                          </div>
                                        );
                                      } else {
                                        return (
                                          <div className="table-responsive">
                                            <table className="table table-striped table-secondary">
                                              <tbody>
                                                <tr>
                                                  {/* <th scope="row">{idx2 + 1}</th> */}
                                                  <td
                                                    style={tableStyle}
                                                    className="w-25"
                                                  >
                                                    {elm.groupname}
                                                  </td>
                                                  {/* <td>{elm.groupserial}</td> */}
                                                  <td className="w-75">
                                                    <div className="table-responsive">
                                                      <table className="table table-striped table-light">
                                                        <tbody>
                                                          <tr className="d-flex align-items-center">
                                                            {elm.options
                                                              .length > 0 &&
                                                              elm.options.map(
                                                                (el, idx3) => {
                                                                  return (
                                                                    <ul className="list-inline m-0 float-right pt-3  d-flex align-items-center">
                                                                      <li className="list-inline-item  pr-1 pl-2">
                                                                        <label
                                                                          style={
                                                                            tableStyle
                                                                          }
                                                                        >
                                                                          {el.optionname ===
                                                                            "Default"
                                                                            ? ""
                                                                            : el.optionname}
                                                                        </label>
                                                                      </li>
                                                                      <li className="list-inline-item pl-1 pr-2">
                                                                        <label
                                                                          style={
                                                                            tableStyle
                                                                          }
                                                                        >
                                                                          {el.optiontype ===
                                                                            "TextBox" ? (
                                                                            <TextBox
                                                                              key={
                                                                                idx
                                                                              }
                                                                              setData={
                                                                                setData
                                                                              }
                                                                              data={
                                                                                data
                                                                              }
                                                                              idx={
                                                                                idx
                                                                              }
                                                                              idx2={
                                                                                idx2
                                                                              }
                                                                              idx3={
                                                                                idx3
                                                                              }
                                                                            />
                                                                          ) : el.optiontype ===
                                                                            "CheckBox" ? (
                                                                            <CheckBox
                                                                              key={
                                                                                idx
                                                                              }
                                                                              setData={
                                                                                setData
                                                                              }
                                                                              data={
                                                                                data
                                                                              }
                                                                              idx={
                                                                                idx
                                                                              }
                                                                              idx2={
                                                                                idx2
                                                                              }
                                                                              idx3={
                                                                                idx3
                                                                              }
                                                                            />
                                                                          ) : (
                                                                            <DateTime
                                                                              key={
                                                                                idx
                                                                              }
                                                                              setData={
                                                                                setData
                                                                              }
                                                                              data={
                                                                                data
                                                                              }
                                                                              idx={
                                                                                idx
                                                                              }
                                                                              idx2={
                                                                                idx2
                                                                              }
                                                                              idx3={
                                                                                idx3
                                                                              }
                                                                            />
                                                                          )}
                                                                        </label>
                                                                      </li>
                                                                    </ul>
                                                                  );
                                                                }
                                                              )}
                                                          </tr>
                                                        </tbody>
                                                      </table>
                                                    </div>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table>
                                          </div>
                                        );
                                      }
                                    })}
                                </td>

                                {/* <td>
                          <Comments
                            key={idx}
                            setData={setData}
                            data={data}
                            idx={idx}
                          />
                        </td> */}
                              </tr>
                            );
                          })}
                        </tbody>
                      ) : (
                        // <LoaderBar />
                        <h2>No Checklist Found For Pattern Check!</h2>
                      )}
                    </table>
                  </div>

                  <div className="col-md-12  ">
                    <ul className="list-inline m-0 float-right">
                      <li className="list-inline-item mr-5">
                        <div className="d-flex align-items-center">
                          {/* <div className="mr-3">
                    <label className="font-weight-bold">Pass? </label>
                  </div>
                  <div>
                    <label className="font-weight-bold mt-1">
                      <input
                        style={{
                          height: "20px",
                          width: "20px",
                          border: "2px solid red",
                          cursor: "pointer",
                          display: "inline-block",
                        }}
                        type="radio"
                        id="isFinal"
                        name="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        onChange={(e) => {
                          debugger;
                          handelChangeIsFinalCheckBox(e);
                        }}
                      />
                    </label>
                  </div>
                  <div className="mr-3">
                    <label className="font-weight-bold">Fail? </label>
                  </div>
                  <div>
                    <label className="font-weight-bold mt-1">
                      <input
                        style={{
                          height: "20px",
                          width: "20px",
                          border: "2px solid red",
                          cursor: "pointer",
                          display: "inline-block",
                        }}
                        type="radio"
                        id="isFinal"
                        name="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        onChange={(e) => {
                          debugger;
                          handelChangeIsFinalCheckBox(e);
                        }}
                      />
                    </label>
                  </div> */}
                          <div className="form-check pr-3  d-flex align-items-center">
                            <input
                              className="form-check-input pr-3"
                              style={{
                                transform: "scale(1.5)",
                                accentColor: "green",
                              }}
                              type="radio"
                              name="flexRadioPass"
                              id="flexRadioPass"
                              onChange={(e) => {
                                handelChangeIsFinalCheckBox(e);
                              }}
                              checked={passFail === 1 ? true : false}
                            />
                            <label
                              className="form-check-label pl-3"
                              style={{
                                fontSize: "20px",
                              }}
                              for="flexRadioPass"
                            >
                              Pass
                            </label>
                          </div>
                          <div className="form-check d-flex align-items-center">
                            <input
                              className="form-check-input pr-3"
                              style={{
                                transform: "scale(1.5)",
                                accentColor: "red",
                              }}
                              type="radio"
                              name="flexRadioFail"
                              id="flexRadioFail"
                              onChange={(e) => {
                                handelChangeIsFinalCheckBox(e);
                              }}
                              checked={passFail === 0 ? true : false}
                            />
                            <label
                              className="form-check-label  pl-3 "
                              style={{
                                fontSize: "20px",
                              }}
                              for="flexRadioFail"
                            >
                              Fail
                            </label>
                          </div>
                        </div>
                      </li>
                      <li className="list-inline-item ">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={(e) => {
                            setIsSubmitDisabled(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisabled}
                          data-toggle="tooltip"
                          data-placement="Submit"
                          title="Submit"
                        >
                          <i className="fa fa-save pr-2"> </i>
                          Submit
                        </button>
                      </li>
                    </ul>
                  </div>
                </>
                <br />
              </TabPanel>
            )}
            <TabPanel
              overflowY="hidden"
              value={value}
              index={1}
              dir={theme.direction}
            >
              {/* <h5 className="mt-2 mb-2">Pattern View</h5> */}

              <PatternView Id={Id} />
            </TabPanel>
          </div>
        </div>
      </div>
    </Fragment>
  );
}

export default PatternCheck;
