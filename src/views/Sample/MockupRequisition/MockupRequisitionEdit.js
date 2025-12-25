import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ImageBaseURL from "src/axios/ImageUrl";
import { confirmAlert } from "react-confirm-alert";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
require("../SampleRequisition/styles.css");

function MockupRequisitionEdit() {
  const linkRef = useRef();
  const { Id } = useParams();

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
    }
  );

  const backToList = () => {
    // history.goBack();
    window.close();
    reset();
  };
  const handleDownload = async (fileName) => {
    debugger;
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

      // Cleanup
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading file ${fileName}:`, error);
    }
  };

  const download = (e) => {
    e.preventDefault();
    debugger;
    const src = linkRef.current.href;
    const imageBlob = fetch(src).blob();
    linkRef.current.href = URL.createObjectURL(imageBlob);
    linkRef.current.download = "randomImage";
    linkRef.current.click();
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
  const [requisitionDate, setRequisitionDate] = useState();

  var initialValue = {
    deliverydate: "",
    materialhodate: "",
    requisitionNo: "",
    remarks: "",
  };

  // first part

  const [zoneTypeOption, setZoneTypeOption] = useState([
    { label: "Sample Section", value: 1 },
    { label: "Floor", value: 2 },
  ]);
  const [selectedZoneType, setSelectedZoneType] = useState({
    label: "",
    value: 0,
  });

  const [floorOption, setFloorOption] = useState(null);
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: 0,
  });
  const [isWashable, setIsWashable] = useState(0);
  const [isDeliverable, setIsDeliverable] = useState(0);

  const [initialData, setInitialData] = useState(initialValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [qty, setQty] = useState(null);

  const [mockupTypeOption, setMockupTypeOption] = useState();
  const [selectedMockupType, setSelectedMockupType] = useState({
    label: "",
    value: 0,
  });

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

  const [documentsShow, setDocumentsShow] = useState(false);
  const [documents, setDocuments] = useState([]);

  const [data, setData] = useState([]);
  const [detailsData, setDetailsData] = useState([]);
  const [detailsData2, setDetailsData2] = useState([]);
  const [gatePass, setGatePass] = useState(null);
  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [nameOfToOption, setNameOfToOption] = useState();
  const [selectedNameOfTo, setSelectedNameOfTo] = useState({
    label: "",
    value: "",
  });

  const [addressOption, setAddressOption] = useState();
  const [selectedAddress, setSelectedAddress] = useState({
    label: "",
    value: "",
  });

  const [attentionOption, setAttentionOption] = useState();
  const [selectedAttention, setSelectedAttention] = useState({
    label: "",
    value: "",
  });

  const [refMobileOption, setRefMobileOption] = useState();
  const [selectedRefMobile, setSelectedRefMobile] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    loadCompany();
    loadMockupType();
    loadYear();
    loadGmtColor("0");
    getDate();
    loadUserOptions();
    loadNameOfToOption();
    loadAddressOption();
    loadAttentionOption();
    loadRefMobileOption();

    GetByID();
  }, []);

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    debugger;
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
      });
  };
  const loadNameOfToOption = () => {
    instance
      .post(`MerchantSample/get_name_of_to`)
      .then((res) => setNameOfToOption(res.data.res));
  };
  const loadAddressOption = () => {
    instance
      .post(`MerchantSample/get_address`)
      .then((res) => setAddressOption(res.data.res));
  };
  const loadAttentionOption = () => {
    instance
      .post(`MerchantSample/get_attention`)
      .then((res) => setAttentionOption(res.data.res));
  };
  const loadRefMobileOption = () => {
    instance
      .post(`MerchantSample/get_ref_mobile`)
      .then((res) => setRefMobileOption(res.data.res));
  };

  const GetByID = async () => {
    return instance
      .post(
        `MerchantSample/get_mockup_req_by_masterid/${encodeURIComponent(Id)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setData(result);
          handleChangeBuyer(result[0].buyerid, result[0].year);
          loadSize(result[0].styleid);
          setRequisitionDate(result[0].reqdate);
          setSelectedCompany({
            label: result[0].assigncompany,
            value: result[0].assigncompanyid,
          });
          setSelectedMockupType({
            label: result[0].mockuptype,
            value: result[0].mockuptypeid,
          });
          initialData.requisitionNo = result[0].reqno;
          setSelectedBuyer({
            label: result[0].buyer,
            value: result[0].buyerid,
          });
          setSelectedBrand({
            label: result[0].brand,
            value: result[0].brandid,
          });
          setSelectedYear({
            label: result[0].year,
            value: result[0].year,
          });
          setSelectedSeason({
            label: result[0].season,
            value: result[0].seasonid,
          });

          setSelectedStyle({
            label: result[0].style,
            value: result[0].styleid,
          });

          setSelectedUser({
            label: result[0].RefferenceByName,
            value: result[0].RefferenceBy,
          });

          setSelectedNameOfTo({
            label: result[0].NameOfTo,
            value: result[0].NameOfTo,
          });

          setSelectedAddress({
            label: result[0].Address,
            value: result[0].Address,
          });

          setSelectedAttention({
            label: result[0].Attention,
            value: result[0].Attention,
          });

          setSelectedRefMobile({
            label: result[0].RefMobile,
            value: result[0].RefMobile,
          });
          setSelectedZoneType(
            result[0].zonetype === "Floor"
              ? { label: "Floor", value: 2 }
              : result[0].zonetype === "Sample Section"
              ? { label: "Sample Section", value: 1 }
              : { label: "", value: 0 }
          );
          setSelectedFloor({
            label: result[0].floorname,
            value: result[0].floorid,
          });
          setIsWashable(result[0].iswashable);
          setIsDeliverable(result[0].isdeliverable);

          initialData.deliverydate = result[0].deliverydate;
          initialData.materialhodate = result[0].materialhodate;
          initialData.remarks = result[0].remarks;

          handleChangeSeason(
            result[0].buyerid,
            result[0].brandid,
            result[0].seasonid,
            result[0].mockuptypeid
          );
          setDetailsData(result[0].sizeDetails);
          setDetailsData2(result[0].sizeDetails);
          setDocuments(result[0].documentDetails);
          // if (result[0].documenturl != "" || result[0].documenturl != null) {
          //   debugger;

          //   let imgform = new FormData();
          //   imgform.append("id", parseInt(Id));
          //   imgform.append("documenturl", result[0].documenturl);
          //   imgform.append("userid", globalValue.userid);
          //   imgform.append("adloginid", globalValue.adloginid);
          //   instance
          //     .post(
          //       `MerchantSample/DownloadPdfFromFtpServer/${Id}/${result[0].documenturl}`,
          //       imgform
          //     )
          //     .then((response) => {});
          // }

          debugger;
          if (result[0].documentDetails.length > 0) {
            result[0].documentDetails.forEach((elecment) => {
              let form = new FormData();

              form.append("id", elecment.id);
              form.append("mockupmasterid", parseInt(Id));
              form.append("File", elecment.data);
              form.append("pdfurl", elecment.url);
              form.append("remarks", "");
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);

              instance
                .post(
                  `MerchantSample/DownloadPdfFromFtpServer/${encodeURIComponent(
                    Id
                  )}/${encodeURIComponent(elecment.url)}`,
                  form
                )
                .then((response) => {
                  // resetForm();
                  console.log(response);
                });
            });
          }
        }

        // setRequisitionDate(result[0].reqdate);
        // setRequisitionDate(result[0].reqdate);
        // setData(result[0]);
        // loadItem(result[0].StyleId);

        // setRequisitionDate(result[0].requisitionDate);

        // if (result[0].imageurl) {
        //   var stImage = [];
        //   stImage.push({
        //     imageurl: result[0].imageurl,
        //     url: result[0].imageurl,
        //   });
        //   setStyleImage([...stImage]);
        // }

        // setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        // setSelectedBrand({ label: result[0].brand, value: result[0].BrandId });
        // setSelectedYear({ label: result[0].Year, value: result[0].Year });
        // setSelectedSeason({
        //   label: result[0].season,
        //   value: result[0].SeasonId,
        // });
        // setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
        // handleChangeBuyer(result[0].buyerid);
        // handleChangeSeason(
        //   result[0].buyerid,
        //   result[0].SeasonId,
        //   "0",
        //   result[0].BrandId
        // );

        // if (result[0].imageurl != "" || result[0].imageurl != null) {
        //   debugger;

        //   let imgform = new FormData();
        //   imgform.append("id", parseInt(Id));
        //   imgform.append("imageurl", result[0].imageurl);
        //   imgform.append("userid", globalValue.userid);
        //   imgform.append("adloginid", globalValue.adloginid);
        //   instance
        //     .post(
        //       `sample/DownloadImageFromFtpServer/${Id}/${result[0].imageurl}`,
        //       imgform
        //     )
        //     .then((response) => {});
        // }
      });
  };

  const getDate = () => {
    //debugger;;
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
    setRequisitionDate(reqDate);
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (company) => {
    setFloorOption(null);
    setSelectedFloor({ label: "", value: 0 });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(company)}`)
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };

  const loadGmtColor = (search) => {
    instance
      .post(`sample/get_allColor/${encodeURIComponent(search)}`)
      .then((res) => setColorOption(res.data.res));
  };

  const loadItem = (styleid) => {
    // initialData.smv = null;
    return instance
      .post(`sample/get_styletype_bystyle/${encodeURIComponent(styleid)}`)
      .then((res) => {});
  };

  function checkAvailability(arr, color, size) {
    if (arr.length > 0) {
      return arr.some((obj) => obj.color === color && obj.size === size);
    }
  }

  const addSizeList = () => {
    let tempArr = [];
    let obj = {};
    obj.id = 0;
    obj.color = selectedColor.label;
    obj.size = selectedSizeDate.label;
    obj.qty = qty;
    if (selectedColor.label && selectedSizeDate.label && qty) {
      if (detailsData.length > 0) {
        let availability = checkAvailability(
          detailsData,
          selectedColor.label,
          selectedSizeDate.label
        );
        if (availability === true) {
          toast.error("Data already added.");
        } else {
          tempArr.push(obj);
        }
      } else {
        tempArr.push(obj);
      }
    } else {
      toast.error("Please select all the required fields.");
    }

    setDetailsData((detailsData) => [...detailsData, ...tempArr]);
    setDetailsData2((detailsData2) => [...detailsData2, ...tempArr]);
  };

  const loadSize = async (styleid) => {
    const res = await instance.post(
      `sample/get_sizelist_bystyle/${encodeURIComponent(styleid)}`
    );
    return setSizeData(res.data.res);
  };

  function deleteFile(e, file) {
    debugger;

    if (file.id > 0) {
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
                      `MerchantSample/delete_documentDetails_by_id/${encodeURIComponent(
                        file.id
                      )}/${encodeURIComponent(
                        globalValue.userid
                      )}/${encodeURIComponent(globalValue.adloginid)}`
                    )
                    .then((res) => {
                      if (res) {
                        const result = JSON.parse(res.data.res[0].menujson);
                        if (result[0].active == 2) {
                          debugger;
                          toast.success("SuccessFully Deleted");
                          const s = documents.filter(
                            (item, index) => index !== e
                          );
                          setDocuments(s);
                        }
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
      const s = documents.filter((item, index) => index !== e);
      setDocuments(s);
      console.log(s);
    }
  }

  const handleChangeUpload = (e, documenttype) => {
    //debugger;;
    const tempArr = [];
    setDocuments(tempArr);

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
        documenttypeid: documenttype,
        documentname: file.name,
      });

      //debugger;;
    });

    setDocuments([...documents, ...tempArr]);
    setDocumentsShow(false);
  };

  const InsertGatePassNo = async () => {
    const tableName = "FM_Mockup_Requisition_Master";

    data.id = 0;
    data.tableName = tableName;
    data.active = 1;
    data.ssogno = 0;

    var fdata = { ...data, ...globalValue };

    await instance
      .post(
        "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
        JSON.stringify(fdata)
      )
      .then((res) => {
        if (res.data.res == "Duplicate found") {
          toast.error("Duplicate Found");
        } else {
          setGatePass(res.data.res);
          setInitialData({
            ...initialData,
            gatepass: res.data.res,
          });
        }
      })
      .catch((error) => console.log(error));
  };

  const onInputChange = (e) => {
    //debugger;;
    setInitialData({ ...initialData, [e.target.name]: e.target.value });
  };

  const loadMockupType = () => {
    instance
      .post("MerchantSample/get_mockup_type")
      .then((res) => setMockupTypeOption(res.data.res));
    setSelectedMockupType({ label: "", value: 0 });
    // setData([]);
  };

  const loadYear = () => {
    //debugger;;
    var currentYear = new Date().getFullYear();
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      var details = res.data.res;

      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      setSelectedYear({ label: currentYear, value: yearVal });
    });

    // setData([]);
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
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

  const loadMockupReqNo = (company, buyer) => {
    //debugger;;
    if (company) {
      instance
        .post(
          `MerchantSample/get_mockupReqNo/${encodeURIComponent(
            company
          )}/${encodeURIComponent(buyer)}`
        )
        .then((res) => {
          //debugger;;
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

  const handleChangeBuyer = (buyer, year) => {
    //debugger;;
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

    setData([]);
  };

  const handleChangeSeason = (buyer, brand, season, mockuptype) => {
    //debugger;;

    setStyleOption([]);

    // var buyer = selectedBuyer.value;
    // var season = season;

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(mockuptype)}`
      )
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
    setData([]);
  };

  const resetForm = () => {
    reset();
    // { requisitionDate: currentDate }
    setSelectedMockupType({ label: "", value: 0 });
    setSelectedCompany({ label: "", value: 0 });

    setSelectedBrand({ label: "", value: 0 });
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setSelectedSizeDate({ label: "", value: 0 });
    setSizeData([]);
    setBrandOption([]);
    setSelectedBuyer({ label: "", value: 0 });
    setBuyerOption([]);
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle([]);

    setDocuments([]);
    setInitialData({
      deliverydate: "",
      materialhodate: "",
      requisitionNo: "",
      remarks: "",
      qty: 0,
    });
    setData([]);
    setIsSubmitDisabled(false);
  };

  var columns = [
    {
      title: "GMT COLOR",
      field: "color",
      width: 200,
    },

    {
      title: "GMT SIZE",
      field: "size",
      width: 150,
    },
    {
      title: "Qty",
      field: "qty",
      width: 150,
    },
  ];

  const postSaveFn = async () => {
    setTimeout(() => {
      toast.success("");
    }, 3000);
    try {
      // const gatePass = await InsertGatePassNo();
      //debugger;;
      var masterData = {};

      if (
        requisitionDate &&
        selectedCompany.value &&
        selectedZoneType.value &&
        (selectedZoneType.value !== 2 ? true : selectedFloor.value) &&
        selectedMockupType.value &&
        selectedBuyer.value &&
        selectedSeason.value &&
        selectedStyle.label &&
        initialData.deliverydate &&
        initialData.materialhodate &&
        selectedYear.label &&
        selectedUser.value &&
        selectedNameOfTo.label &&
        selectedRefMobile.label &&
        selectedAddress.label &&
        selectedAttention.label &&
        detailsData.length > 0 &&
        documents.length > 0
      ) {
        // Populate masterData with required values
        masterData.id = Id;
        masterData.gatepass = gatePass;
        masterData.reqdate = requisitionDate;
        masterData.assigncompanyid = parseInt(selectedCompany.value);
        masterData.mockuptypeid = parseInt(selectedMockupType.value);
        masterData.reqno = initialData.requisitionNo;
        masterData.buyerid = parseInt(selectedBuyer.value);
        masterData.brandid = parseInt(selectedBrand.value);
        masterData.year = selectedYear.label;
        masterData.seasonid = parseInt(selectedSeason.value);
        masterData.style = selectedStyle.label;
        masterData.deliverydate = initialData.deliverydate;
        masterData.materialhodate = initialData.materialhodate;
        masterData.remarks = initialData.remarks;
        masterData.zonetype = selectedZoneType.label;
        masterData.floorid = selectedFloor.value;
        masterData.iswashable = isWashable;
        masterData.isdeliverable = isDeliverable;
        masterData.techpack = documents[0];

        masterData.refferenceBy = selectedUser.value;
        masterData.nameofto = selectedNameOfTo.label
          ? selectedNameOfTo.label
          : null;
        masterData.refmobile = selectedRefMobile.label
          ? selectedRefMobile.label
          : null;
        masterData.address = selectedAddress.label
          ? selectedAddress.label
          : null;
        masterData.attention = selectedAttention.label
          ? selectedAttention.label
          : null;

        masterData.detailsData = detailsData2;

        const master = { ...masterData, ...globalValue };

        console.log(data);
        //debugger;;

        // Perform POST request with masterData
        await instance
          .post(
            "MerchantSample/AddUpdateMockupRequisition",
            JSON.stringify(master)
          )
          .then((res) => {
            //debugger;;
            const masterId = res.data.res;

            documents.forEach((document) => {
              // if((elecment.id == undefined?0:elecment.id)==0){
              //debugger;;
              let pdfform = new FormData();
              pdfform.append("id", document.id || 0);
              pdfform.append("mockupMasterId", parseInt(masterId));
              pdfform.append("File", document.data);
              pdfform.append("pdfurl", document.url);
              pdfform.append("documentname", document.documentname);
              pdfform.append("userid", globalValue.userid);
              pdfform.append("adloginid", globalValue.adloginid);

              instance
                .post("MerchantSample/CreateUpdateMockupPdfFtpServer", pdfform)
                .then((response) => {});
              // }
            });

            var delayInMilliseconds = 1000; //1 second
            toast.success("Successfully Saved");
            setTimeout(function () {
              backToList();
              resetForm();
            }, delayInMilliseconds);
          })
          .catch((error) => console.log(error));
      } else {
        toast.error("Please select all the Required fields");
        setIsSubmitDisabled(false);
      }
    } catch (error) {
      console.error("Error inserting gate pass number:", error);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...detailsData];
    const index = deletedData.tableData.id;
    dataDelete[index].active = 2;
    setDetailsData2([...dataDelete]);

    dataDelete.splice(index, 1);
    setDetailsData([...dataDelete]);
    resolve();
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
                  <label className="control-label required">Req. Date:</label>
                </div>
                <div className="col-md-8">
                  <input
                    // type="datetime-local"
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={requisitionDate}
                    onChange={(e) => {
                      setRequisitionDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-6" />

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req. No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    value={initialData.requisitionNo}
                    // defaultValue={initialData.requisitionNo}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Assign Company
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);
                          loadBuyerOptions();
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                          setFloorOption(null);
                          setSelectedFloor({ label: "", value: 0 });
                          if (selectedZoneType.value === 2) loadFloor(e.label);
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

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Zone Type :</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={zoneTypeOption}
                        onChange={(e) => {
                          setSelectedZoneType({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedFloor({ label: "", value: 0 });
                          if (e.value === 2) loadFloor(selectedCompany.label);
                        }}
                        value={{
                          value: selectedZoneType.value,
                          label: selectedZoneType.label,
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

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label
                    className={`control-label ${
                      selectedZoneType.value === 2 ? "required" : ""
                    } `}
                  >
                    Floor :
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        isDisabled={selectedZoneType.value === 1}
                        options={floorOption}
                        onChange={(e) => {
                          setSelectedFloor({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedFloor.value,
                          label: selectedFloor.label,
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

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Mockup Type:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={mockupTypeOption}
                        onChange={(e) => {
                          setSelectedMockupType({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        value={{
                          value: selectedMockupType.value,
                          label: selectedMockupType.label,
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

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Mockup Type:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={mockupTypeOption}
                        onChange={(e) => {
                          setSelectedMockupType({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        value={{
                          value: selectedMockupType.value,
                          label: selectedMockupType.label,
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
                          loadMockupReqNo(selectedCompany.value, e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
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
                            handleChangeBuyer(selectedBuyer.value, e.label);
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
                            // loadOrderType(selectedBuyer.value, e.value)
                            handleChangeSeason(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              e.value,
                              selectedMockupType.value
                            );
                            // loadSize(e.value);

                            setSelectedStyle([]);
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
                <div
                  className="row form-group"
                  // style={{
                  //   backgroundColor: "#e6ccb3",
                  //   height: "50px",
                  //   paddingTop: "5px",
                  // }}
                >
                  <label className="col-md-4  control-label required">
                    Style/CC/Article :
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
                            // handleChangeOrderPo(e.label, "0", "0", "0");
                            // loadSize(e.value);
                            loadItem(e.value);
                            // loadGmtType(e.value)
                            // setSelectedSizeDate({label: '',value: 0});
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            loadSize(e.value);
                            InsertGatePassNo();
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

                  {/* <div className="col-md-1 text-right">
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
                      disabled = {selectedStyle.value?true:false}
                      type="text"
                      style={inputStyle}
                      name="article"
                      value={selectedStyle.label?selectedStyle.label:initialData.article}
                      onChange={onInputChange}
                    
                    />
                  </div> */}
                </div>
              </div>
            </div>
            {/* 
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
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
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
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Supplier Delivery Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="deliverydate"
                    value={initialData.deliverydate}
                    onChange={onInputChange}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            {/* <div hidden className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Stage:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="stage"
                    value={initialData.stage}
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Material H/O Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    name="materialhodate"
                    value={initialData.materialhodate}
                    onChange={onInputChange}
                    ref={register}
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
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    value={initialData.remarks}
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Reference By:{" "}
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        // cacheOptions
                        // defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                            width: 400,
                          }),
                        }}
                        // getOptionLabel={(e) => e.username}
                        // getOptionValue={(e) => e.id}
                        options={userList ? userList : []}
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            loadUserOptions(val);
                            //   setisView(false);
                          }
                        }}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedUser({
                              label: val.username,
                              value: val.id,
                            })
                          )
                        }
                        value={{
                          value: selectedUser.value,
                          label: selectedUser.label,
                        }}
                      />
                    )}
                  />
                  {errors.id && (
                    <span style={{ color: "hotpink" }}>
                      {errors.id.id.message}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Name Of To:</label>
                </div>

                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="sizeddl"
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedNameOfTo.value
                            ? selectedNameOfTo.value
                            : "",
                          label: selectedNameOfTo.label
                            ? selectedNameOfTo.label
                            : "",
                        }}
                        options={nameOfToOption ? nameOfToOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          debugger;
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedNameOfTo({
                              label: dddd,
                              value: dddd,
                            });
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            setSelectedNameOfTo({
                              label: value,
                              value: value,
                            });
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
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
                  <label className="control-label required">Address:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="sizeddl"
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedAddress.value
                            ? selectedAddress.value
                            : "",
                          label: selectedAddress.label
                            ? selectedAddress.label
                            : "",
                        }}
                        options={addressOption ? addressOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          debugger;
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedAddress({
                              label: dddd,
                              value: dddd,
                            });
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            setSelectedAddress({
                              label: value,
                              value: value,
                            });
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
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
                  <label className="control-label required">Attention:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="sizeddl"
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedAttention.value
                            ? selectedAttention.value
                            : "",
                          label: selectedAttention.label
                            ? selectedAttention.label
                            : "",
                        }}
                        options={attentionOption ? attentionOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          debugger;
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedAttention({
                              label: dddd,
                              value: dddd,
                            });
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            setSelectedAttention({
                              label: value,
                              value: value,
                            });
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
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
                  <label className="control-label required">Ref Mobile:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="sizeddl"
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedRefMobile.value
                            ? selectedRefMobile.value
                            : "",
                          label: selectedRefMobile.label
                            ? selectedRefMobile.label
                            : "",
                        }}
                        options={refMobileOption ? refMobileOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          debugger;
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedRefMobile({
                              label: dddd,
                              value: dddd,
                            });
                            // setPo();
                            // setStyle();
                            // setColor();
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            setSelectedRefMobile({
                              label: value,
                              value: value,
                            });
                            // setPo();
                            // setStyle();
                            // setColor();
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Gmt Color:</label>
                </div>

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
                        options={colorOption}
                        onChange={(e) => {
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedColor.value,
                          label: selectedColor.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Gmt Size:</label>
                </div>
                <div className="col-md-8">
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
                        options={sizeData}
                        onChange={(e) => {
                          setSelectedSizeDate({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSizeDate.value,
                          label: selectedSizeDate.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Qty:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autoComplete="off"
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={qty}
                    // defaultValue={qty}
                    onChange={(e) => {
                      setQty(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-9" /> */}
            {/* <div className="form-group col-md-12">
              <div className="row">
                <div className="col-md-1">
                  <label className="control-label "></label>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-2">
                      <input
                        type="checkbox"
                        id="followastechpack"
                        style={{ height: "28px", width: "20px" }}
                        checked={isWashable === 0 ? "" : "checked"}
                        onChange={(e) => {
                          setIsWashable(isWashable === 0 ? 1 : 0);
                        }}
                      />
                    </div>
                    <div className="col-md-10 text-left">
                      <label className="control-label">Washable</label>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-2">
                      <input
                        type="checkbox"
                        id="followastechpack"
                        style={{ height: "28px", width: "20px" }}
                        checked={isDeliverable === 0 ? "" : "checked"}
                        onChange={(e) => {
                          setIsDeliverable(isDeliverable === 0 ? 1 : 0);
                        }}
                      />
                    </div>
                    <div className="col-md-10 text-left">
                      <label className="control-label">Deliverable</label>
                    </div>
                  </div>
                </div>

              </div>
            </div> */}

            <div className="form-group col-md-6">
              <div className="row">
                <div className="col-md-2 text-right">
                  <label className="control-label"></label>
                </div>

                <div className="col-md-8">
                  <div className="row">
                    <div className="col-md-6">
                      {documents.length <= 0 && (
                        <label htmlFor="upload-button-1">
                          <>
                            {/* <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span> */}
                            <h5 className="text-center p-3 bg-success text-white">
                              <i
                                className="fa fa-upload"
                                aria-hidden="true"
                              ></i>{" "}
                              Upload Tech Pack
                            </h5>
                          </>
                        </label>
                      )}
                      <input
                        // multiple

                        type="file"
                        accept="application/pdf"
                        id="upload-button-1"
                        style={{ display: "none" }}
                        onChange={(e) => {
                          setDocuments([]);
                          handleChangeUpload(e, 1);
                        }}
                      />

                      {documents.length > 0
                        ? documents.map(
                            (document, index) =>
                              document.url && (
                                <div className="form-row pt-1">
                                  <div className="form-group col-md-12">
                                    <div className="row d-flex align-items-center">
                                      <div className="form-group col-md-2">
                                        <button
                                          style={{
                                            padding: ".25rem .4rem",
                                            fontSize: ".875rem",
                                            lineHeight: "1.6",
                                            borderRadius: ".2rem",
                                          }}
                                          // style={{ height: "5px", width: "5px" }}
                                          className="btn btn-danger m-0 rounded-0"
                                          onClick={() =>
                                            deleteFile(index, document)
                                          }
                                          type="button"
                                          data-toggle="tooltip"
                                          data-placement="top"
                                          title="Delete"
                                        >
                                          <i className="fa fa-trash"></i>
                                        </button>
                                      </div>

                                      <div
                                        className="form-group col-md-9 d-flex align-items-center"
                                        // style={{ border: "2px solid black" }}
                                      >
                                        {/* <p className="text-dark fs-1">
                                  {document.documentname}
                                </p> */}
                                        <a
                                          href={
                                            document.id
                                              ? ImageBaseURL +
                                                "MockupDocuments/" +
                                                document.url
                                              : document.url
                                          }
                                          download="Example-PDF-document"
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          <img
                                            src={
                                              document.id
                                                ? ImageBaseURL +
                                                  "MockupDocuments/" +
                                                  document.url
                                                : document.url
                                            }
                                            alt={document.documentname}
                                          />
                                        </a>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )
                          )
                        : ""}

                      <br />
                    </div>

                    <div className="col-md-4">
                      <button
                        className={"btn btn-primary pull-left"}
                        onClick={addSizeList}
                        style={{ height: "35px", paddingTop: "5px" }}
                      >
                        {" "}
                        <i className="fa fa-plus-circle"></i> Add To List
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="pull-right">
                <button
                  disabled={isSubmitDisabled}
                  // disabled={load}
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postSaveFn().then(() => setIsSubmitDisabled(false));
                  }}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o"> </i> Submit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button
                  className="btn btn-info"
                  onClick={backToList}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List
                </button>
              </div>
            </div>
            {/* </div> */}
          </div>
        </div>

        <div className="form-group col-md-12 mt-3">
          {detailsData.length > 0 ? (
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    columns={columns}
                    data={detailsData}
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
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
}
export default MockupRequisitionEdit;
