import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import moment from "moment";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Table, Button, Upload } from "antd";
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import $ from "jquery";
import { ExcelRenderer } from "react-excel-renderer";

function ExcelDateToJSDate(serial) {
  var utc_days = Math.floor(serial - 25569);
  var utc_value = utc_days * 86400;
  var date_info = new Date(utc_value * 1000);

  var fractional_day = serial - Math.floor(serial) + 0.0000001;

  var total_seconds = Math.floor(86400 * fractional_day);

  var seconds = total_seconds % 60;

  total_seconds -= seconds;

  var hours = Math.floor(total_seconds / (60 * 60));
  var minutes = Math.floor(total_seconds / 60) % 60;

  return new Date(
    date_info.getFullYear(),
    date_info.getMonth(),
    date_info.getDate(),
    hours,
    minutes,
    seconds
  );
}

var initialDate = [
  {
    "title": "Id",
    "dataIndex": "detailsid",
    "type": "Number",
    "SerialNo": 1,
    
  },

  {
    "title": "Supplier",
    "dataIndex": "SupplierName",
    "type": "Text",
    "SerialNo": 2,
    
  },
  {
    "title": "Supplier Brand",
    "dataIndex": "BrandName",
    "type": "Text",
    "SerialNo": 3
  },
  {
    "title": "Article",
    "dataIndex": "ArticleName",
    "type": "Text",
    "SerialNo": 4
  },
  {
    "title": "Construction/ Substrate",
    "dataIndex": "Construction",
    "type": "Text",
    "SerialNo": 5
  },
  {
    "title": "Finishing",
    "dataIndex": "Finishing",
    "type": "Text",
    "SerialNo": 6
  },
  {
    "title": "Count/Ply",
    "dataIndex": "Ply",
    "type": "Text",
    "SerialNo": 7
  },
  {
    "title": "Ticket",
    "dataIndex": "TicketNo",
    "type": "Text",
    "SerialNo": 8
  },
  {
    "title": "Style",
    "dataIndex": "StyleName",
    "type": "Text",
    "SerialNo": 9
  },
  {
    "title": "Style Part",
    "dataIndex": "PartName",
    "type": "Text",
    "SerialNo": 10
  },
  {
    "title": "Gmt Color",
    "dataIndex": "ColorName",
    "type": "Text",
    "SerialNo": 11
  },
  {
    "title": "Gmt Qty",
    "dataIndex": "Qty",
    "type": "Text",
    "SerialNo": 12
  },

   {
  "title": "Standard Packing (Meter)",
  "dataIndex": "ConversionValue",
  "type": "Number",
  "SerialNo": 13
},
{
  "title": "Thread Color",
  "dataIndex": "ThreadColor",
  "type": "Text",
  "SerialNo": 14
},

{
"title": "Shad Code",
"dataIndex": "ShadCode",
"type": "Text",
"SerialNo": 15
},
{
  "title": "Tex",
  "dataIndex": "TexName",
  "type": "Text",
  "SerialNo": 16
},
{
  "title": "Consumption",
  "dataIndex": "Consumption",
  "type": "Number",
  "SerialNo": 17
}, 
{
  "title": "Placement",
  "dataIndex": "Placement",
  "type": "Text",
  "SerialNo": 18
},
{
  "title": "Layout/ReCone",
  "dataIndex": "ReCone",
  "type": "Number",
  "SerialNo": 19
},  {
  "title": "Comments",
  "dataIndex": "Comments",
  "type": "Text",
  "SerialNo": 20
}, 
{
  "title": "Required Cone",
  "dataIndex": "RequiredConsumption",
  "type": "Number",
  "SerialNo": 21
},  {
  "title": "Total Cone",
  "dataIndex": "totalCone",
  "type": "Number",
  "SerialNo": 22
}]


function HoThreadConsumptionCreate() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();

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
  const [recone, setRecone] = useState();
  const [values, setValues] = useState(initValue);
  const [tableid, setTableId] = useState(null);
  const [rowId, setRowId] = useState(0);
  const [pictures, setPictures] = useState([]);
  const [show, setShow] = useState(false);
  const [tempData, setTempData] = useState([]);
  const [data, setData] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [buyerOption, setBuyerOption] = useState([]);
  const [ExceletableData, setExceletableData] = useState();
  const [rows, setrows] = useState([]);
  const [column, setcolumn] = useState(initialDate);
  const [xlxsHeaderData, setXlxsHeaderData] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStyleList, setSelectedStyleList] = useState(null);

  const [bulkStyle, setBulkStyle] = useState("0");

  const [refStyleOption, setRefStyleOption] = useState([]);
  const [selectedRefStyle, setSelectedRefStyle] = useState({
    label: "",
    value: "",
  });

  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: "",
  });
  const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
  const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({
    label: "",
    value: 0,
  });
  const [qty, setQty] = useState(null);
  const [actualQty, setActualQty] = useState(0);
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: "",
  });
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
  const [selectedSampleStage, setSelectedSampleStage] = useState({
    label: "",
    value: "",
  });

  const [bookingOption, setBookingOption] = useState([
    { label: "Selection", value: "1" },
    { label: "Forecast", value: "2" },
    { label: "Confirm", value: "3" },
  ]);
  const [selectedBooking, setSelectedBooking] = useState({
    label: "",
    value: "",
  });

  const [isChecked, setIsChecked] = useState(0);
  const [finishing, setFinishing] = useState("");

  const [selectedConStage, setSelectedConStage] = useState({
    label: "",
    value: "",
  });

  const [placement, setPlacement] = useState();

  //Details Information
  const [supplierOption, setSupplierOption] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [shadeCode, setShadCode] = useState();
  const [constructionOption, setConstructionOption] = useState();
  const [selectedConstruction, setSelectedConstruction] = useState({
    label: "",
    value: "",
  });
  const [finishingOption, setFinishingOption] = useState();
  const [selectedFinishing, setSelectedFinishing] = useState({
    label: "",
    value: "",
  });
  const [texOption, setTexOption] = useState();
  const [selectedTex, setSelectedTex] = useState({
    label: "",
    value: "",
  });
  const [plyOption, setPlyOption] = useState();
  const [selectedPly, setSelectedPly] = useState({
    label: "",
    value: "",
  });
  const [ticketOption, setTicketOption] = useState();
  const [selectedTicket, setSelectedTicket] = useState({
    label: "",
    value: "",
  });
  const [shadeCodeOption, setShadeCodeOption] = useState();
  const [selectedShadeCode, setSelectedShadeCode] = useState({
    label: "",
    value: "",
  });
  const [threadColorOption, setThreadColorOption] = useState();
  const [selectedThreadColor, setSelectedThreadColor] = useState({
    label: "",
    value: "",
  });
  const [standardPacking, setStandardPacking] = useState();
  const [comments, setComments] = useState();
  const [consumption, setConsumption] = useState();
  const [requiredConsumption, setRequiredConsumption] = useState();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const components = {
    body: {},
  };

  const columns = column.map((col) => {
    if (!col.editable) {
      return col;
    }

    return {
      ...col,
      onCell: (record) => ({
        record,
        // editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave: this.handleSave,
      }),
    };
  });

  useEffect(() => {
    loadBuyer("0");
    loadSampleType();
    // loadColor();
    loadSupplier();

    setExceletableData([]);
    resetForm();
    var tableData = initialDate;
    if (tableData === null) {
      setExceletableData(tableData);
      return;
    } else {
      var xlxsData = [];
      tableData.forEach((element) => {
        var x = element.title;
        var a = {};
        a[x] = "";
        xlxsData.push(a);
      });
      setXlxsHeaderData(xlxsData);
      setExceletableData(tableData);
      setcolumn(tableData);
    }
  }, []);

  const GetDtlData = async () => {
    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedYear.value &&
      selectedStyleList
    ) {
      instance
        .post(
          `HoThread/get_ho_thread_consumption_byStyle/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
            selectedStyleList
          )}/${encodeURIComponent(selectedYear.value)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result !== null) {
            setData(result);
          }
        });
    } else {
      toast.error(`Please select all required filed`);
    }
  };

  const handleEdit = (row) => {
    debugger;
    setTableId(row.tableData.id);
    setRowId(row.Id);
    loadSupplierBrand(row.SupplierId);
    getConstruction(row.BrandId);
    getFinishing(row.SupplierId, row.BrandId);
    getTex(row.SupplierId, row.BrandId);
    getPly(row.SupplierId, row.BrandId);
    getTicket(row.SupplierId, row.BrandId);
    getThreadColor(row.SupplierId, row.BrandId);
    getShadeCode(row.SupplierId);
    getShadeCodePacking(
      row.SupplierId,
      row.BrandId,
      row.Tex ? row.Tex : "0",
      row.Ply ? row.Ply : "0",
      row.Ticket ? row.Ticket : "0"
    );
    setSelectedSupplier({ label: row.SupplierName, value: row.SupplierId });
    setSelectedBrand({ label: row.Brand, value: row.BrandId });
    setSelectedConstruction({ label: row.Construction, value: row.Id });
    setSelectedFinishing({ label: row.Finishing, value: row.Id });
    setSelectedTex({ label: row.Tex, value: row.Id });
    setSelectedPly({ label: row.Ply, value: row.Id });
    setSelectedTicket({ label: row.Ticket, value: row.Id });
    setSelectedThreadColor({ label: row.ThreadColor, value: row.Id });
    setShadCode(row.ShadCode);
    setStandardPacking(row.StandardPacking);
    setConsumption(row.Consumption);
    setRequiredConsumption(row.RequiredConsumption);
    setComments(row.Comments);
    setPlacement(row.Placement);
    setRecone(row.ReCone);
    setSelectedShadeCode({ label: row.ShadCode, value: row.ShadCode });
    setFinishing(row.Finishing);
  };

  const deleteDetailsData = (deletedData) => {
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
                if (deletedData.Id > 0) {
                  instance
                    .post(
                      `MaterialsReceive/delete_thread_details/${encodeURIComponent(
                        deletedData.Id
                      )}/${encodeURIComponent(userid)}/${encodeURIComponent(
                        adloginid
                      )}`
                    )
                    .then((res) => {
                      toast.error("Successfully Deleted");
                      const index = deletedData.tableData.id;
                      data.splice(index, 1);
                      setData([...data]);
                    });
                } else {
                  const index = deletedData.tableData.id;
                  data.splice(index, 1);
                  setData([...data]);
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

  const backToList = () => {
    history.goBack();
    reset();
  };

  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => setShow(false);

  const loadBuyer = (reqno) => {
    instance
      .post(`HoThread/get_ho_thread_buyer/${reqno ? reqno : "0"}`)
      .then((res) => {
        setBuyerOption(res.data.res);
      });
  };
  const loadYear = (reqno, buyer) => {
    instance
      .post(`HoThread/get_ho_thread_year/${reqno ? reqno : "0"}/${buyer}`)
      .then((res) => {
        setYearOption(res.data.res);
      });
  };

  const loadimageAndFiles = (styleid, style) => {
    debugger;
    instance
      .post(`MaterialsReceive/get_style_image/${encodeURIComponent(styleid)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setValues({
            id: result[0].Id,
            styleId: styleid,
            styleName: style,

            frontImageSrc: ImageBaseURL + result[0].FrontImageSrc,

            backImageSrc: ImageBaseURL + result[0].BackImageSrc,
          });
        }
      });
  };

  const loadTechPack = (styleid) => {
    debugger;
    instance
      .post(
        `MaterialsReceive/get_style_techpack/${encodeURIComponent(styleid)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setPictures(result);

          let form = new FormData();
          form.append("id", result[0].id);
          form.append("requisitionid", result[0].requisitionid);
          // form.append("File", elecment.data);
          form.append("documentUrl", result[0].url);
          form.append("remarks", "");
          form.append("active", 1);
          form.append("userid", globalValue.userid);
          form.append("adloginid", globalValue.adloginid);

          instance
            .post(
              `sample/DownloadImageFromFtpServer/${encodeURIComponent(
                result[0].requisitionid
              )}/${encodeURIComponent(result[0].url)}`,
              form
            )
            .then((response) => {
              // resetForm();
              console.log(response);
            });
        }
      });
  };

  const handleChangeBuyer = (buyer, year) => {
    instance
      .post(
        `HoThread/get_ho_thread_season/${encodeURIComponent(
          "0"
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(year)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, year, seasonId) => {
    return instance
      .post(
        `HoThread/get_ho_thread_style/${encodeURIComponent(
          "0"
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          year
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadColor = (style) => {
    setSelectedGmtColor({ label: "", value: "" });
    setSelectedR3ColorCode({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });
    setActualQty(0);

    var constage = selectedConStage.label ? selectedConStage.label : "0";
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var smpstage = selectedSampleStage.value ? selectedSampleStage.value : "0";
    debugger;
    if (constage == "Sampling" || constage == "Booking") {
      if (constage && buyer && season && style)
        instance
          .post(
            `MaterialsReceive/get_color/${encodeURIComponent(
              constage
            )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
              season
            )}/${encodeURIComponent(style)}/${encodeURIComponent(smpstage)}`
          )
          .then((res) => {
            setGmtColorOption(res.data.res);
          });
    } else {
      return instance.post(`Common/GetDropDownColor`).then((res) => {
        setGmtColorOption(res.data.res);
      });
    }
  };

  const loadModel = (style) => {
    setSelectedGmtColor({ label: "", value: "" });
    setSelectedR3ColorCode({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });
    setActualQty(0);

    var constage = selectedConStage.label ? selectedConStage.label : "0";
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var smpstage = selectedSampleStage.value ? selectedSampleStage.value : "0";
    debugger;
    if (constage == "Sampling" || constage == "Booking") {
      if (constage && buyer && season && style)
        instance
          .post(
            `MaterialsReceive/get_model/${encodeURIComponent(
              constage
            )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
              season
            )}/${encodeURIComponent(style)}/${encodeURIComponent(smpstage)}`
          )
          .then((res) => {
            var result = res.data.res;
            if (result) {
              setR3ColorCodeOption(result);
              // setModel(result[0].label);
            }
          });
    }
  };

  const loadSize = (styleId) => {
    debugger;
    return instance
      .post(
        `MaterialsReceive/get_thread_consumption_size/${encodeURIComponent(
          styleId
        )}`
      )
      .then((res) => {
        var sizelist = res.data.res;
        if (sizelist) {
          sizelist.unshift({ value: 0, label: "All Size" });
          setSizeOption(sizelist);
        }
      });
  };

  const loadRefStyle = (stylearr, style) => {
    const filteredArray = stylearr.filter((item) => item.label !== style);
    setRefStyleOption(filteredArray);
  };

  const loadItem = (styleId) => {
    debugger;
    return instance
      .post(
        `MaterialsReceive/get_thread_consumption_gmtitem/${encodeURIComponent(
          styleId
        )}`
      )
      .then((res) => {
        setGmtTypeOption(res.data.res);
      });
  };

  const loadSampleType = () => {
    instance.post("sample/get_sampletype").then((res) => {
      setSampleTypeOption(res.data.res);
      // setSelectedSampleType({ label: "", value: 0 });
    });
  };

  const loadSupplier = () => {
    instance.post(`MaterialsReceive/get_thread_supplier`).then((res) => {
      setSupplierOption(res.data.res);
    });
  };

  const loadSupplierBrand = (value) => {
    instance
      .post(
        `MaterialsReceive/get_thread_supplier_brand/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const getConstruction = (value) => {
    debugger;
    instance

      .post(
        `MaterialsReceive/get_thread_color_construction/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        var result = res.data.res;
        setConstructionOption(result);
        setSelectedConstruction({
          label: result[0].label,
          value: result[0].value,
        });
      });
  };

  const getFinishing = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_finishing/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setFinishingOption(res.data.res);
      });
  };

  const getTex = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_tex/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setTexOption(res.data.res);
      });
  };

  const getPly = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_ply/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setPlyOption(res.data.res);
      });
  };

  const getTicket = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_ticket/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setTicketOption(res.data.res);
      });
  };

  const getThreadColor = (suplierId, brandId) => {
    instance
      .post(
        `MaterialsReceive/get_thread_color/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setThreadColorOption(res.data.res);
      });
  };

  const getShadeCode = (suplierId) => {
    instance
      .post(`MaterialsReceive/get_shade_code/${encodeURIComponent(suplierId)}`)
      .then((res) => {
        setShadeCodeOption(res.data.res);
      });
  };

  const getShadeCodePacking = (suplierId, brandId, tex, ply, ticket) => {
    debugger;
    instance
      .post(
        `MaterialsReceive/get_thread_shade_code_packing/${encodeURIComponent(
          suplierId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          tex
        )}/${encodeURIComponent(ply)}/${encodeURIComponent(ticket)}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result.length > 0) {
          // setShadCode(res.data.res[0].code);
          setStandardPacking(result[0].label);
        }
      });
  };

  const loadQty = (size) => {
    var constage = selectedConStage.label ? selectedConStage.label : "0";
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var color = selectedGmtColor.value ? selectedGmtColor.value : "0";
    var model = selectedR3ColorCode.label ? selectedR3ColorCode.label : "0";
    var smpstage = selectedSampleStage.value ? selectedSampleStage.value : "0";
    debugger;
    if (constage && buyer && season && style && (color || model) && size) {
      instance
        .post(
          `MaterialsReceive/get_actualqty_for_style/${encodeURIComponent(
            constage
          )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
            season
          )}/${encodeURIComponent(style)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(model)}/${encodeURIComponent(
            size
          )}/${encodeURIComponent(smpstage)}`
        )
        .then((res) => {
          var result = res.data.res;
          if (result) {
            setActualQty(result[0].value);
          }
        });
    } else {
      toast.error("Error");
    }
  };

  const exportToExcel = () => {
    // Filter the data to include only the fields from the 'columns' array
    const filteredData = data.map((item) => {
      let filteredItem = {};
      gridcolumns.forEach((col) => {
        if (item.hasOwnProperty(col.field)) {
          filteredItem[col.title] = item[col.field];
          //filteredItem[col.title] = item[col.title];
        }
      });
      return filteredItem;
    });

    // Create the worksheet from the filtered data
    const ws = XLSX.utils.json_to_sheet(filteredData);

    // Get the column headers
    const header = gridcolumns.map((col) => col.title);

    // Set the header row in the worksheet
    ws["!cols"] = header.map(() => ({ width: 20 })); // Adjust column width as needed

    // Apply background color for read-only columns
    gridcolumns.forEach((col, idx) => {
      if (col.editable === "never") {
        // Loop through rows and apply background color for read-only columns
        for (let row = 1; row < filteredData.length + 1; row++) {
          // Start at 1 to avoid the header
          const cellAddress = XLSX.utils.encode_cell({ r: row, c: idx });
          const cell = ws[cellAddress];

          if (cell) {
            // Apply a background color to indicate the cell is read-only
            if (!cell.s) cell.s = {}; // Ensure the 's' property exists before modifying it

            // Use fill to set the background color
            cell.s.fill = {
              fgColor: { rgb: "D3D3D3" }, // Light gray background color (hex format)
            };
          }
        }
      }
    });

    // Create a workbook and append the worksheet
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    // Write the workbook to a binary array
    const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });

    // Trigger the file download using saveAs
    saveAs(new Blob([excelFile]), "data.xlsx");
  };

  var gridcolumns = [
    {
      title: "Id",
      field: "detailsid",
       hidden: true
    },

    {
      title: "Supplier",
      field: "SupplierName",
      editable: 'never'
    },
    {
      title: "Supplier Brand",
      field: "BrandName",
      editable: 'never'
    },
    {
      title: "Article",
      field: "ArticleName",
       editable: 'always'
    },
    {
      title: "Construction/ Substrate",
      field: "Construction",
      editable: 'always'
    },
    {
      title: "Finishing",
      field: "Finishing",
      editable: 'always'
    },
    {
      title: "Count/Ply",
      field: "Ply",
      editable: 'always'
    },
     
    {
      title: "Ticket",
      field: "TicketNo",
     editable: 'never'
    },
    {
      title: "Style",
      field: "StyleName",
      editable: 'always'
    },
    {
      title: "Style Part",
      field: "PartName",
      editable: 'always'
    },
    {
      title: "Gmt Color",
      field: "ColorName",
      editable: 'always'
    },
    {
      title: "Gmt Qty",
      field: "Qty",
      editable: 'always'
    },
  
    {
      title: "Standard Packing (Meter)",
      field: "ConversionValue",
      editable: 'never'
    },
    {
      title: "Thread Color",
      field: "ThreadColor",
      editable: 'always',
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.ThreadColor}
          
            onChange={(e) => {
              props.ThreadColor = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Shad Code",
      field: "ShadCode",
       editable: 'always',
       render: (props, olddata) => {
         return (
           <input
             type="text"
             style={inputStyle}
             value={props.ShadCode}
           
             onChange={(e) => {
               props.ShadCode = e.target.value;
               setData((data) => [...data]);
             }}
           />
         );
       },
    },
    {
      title: "Tex",
      field: "TexName",
      editable: 'never'
    },
    {
      title: "Consumption",
      field: "Consumption",
      editable: 'always',
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.Consumption}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.Consumption = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Placement",
      field: "Placement",
       editable: 'always',
       render: (props, olddata) => {
         return (
           <input
             type="text"
             style={inputStyle}
             value={props.Placement}
           
             onChange={(e) => {
               props.Placement = e.target.value;
               setData((data) => [...data]);
             }}
           />
         );
       },
    },
    {
      title: "Layout/ReCone",
      field: "ReCone",
       editable: 'always',
       render: (props, olddata) => {
         return (
           <input
             type="number"
             style={inputStyle}
             value={props.ReCone}
             min="0"
             step="1"
             max="100"
             onChange={(e) => {
               props.ReCone = e.target.value;
               setData((data) => [...data]);
             }}
           />
         );
       },
    },
    
    {
      title: "Comments",
      field: "Comments",
       editable: 'always',
       render: (props, olddata) => {
         return (
           <input
             type="text"
             style={inputStyle}
             value={props.Comments}
           
             onChange={(e) => {
               props.Comments = e.target.value;
               setData((data) => [...data]);
             }}
           />
         );
       },
    },
    {
      title: "Required Cone",
      field: "RequiredConsumption",
       editable: 'always',
      

      render: (props, olddata) => {
        return (
          <div style={{textAlign:"center"}}>
            
         
          {  
          parseFloat((parseFloat(props.Qty) * parseFloat(props.Consumption)) / parseFloat(props.ConversionValue)).toFixed(2)?parseFloat((parseFloat(props.Qty) * parseFloat(props.Consumption)) / parseFloat(props.ConversionValue)).toFixed(2):0}
          </div>
        
        );
      },
    },
   
    {
      title: "Total Cone",
      field: "totalCone",
       editable: 'always',
       render: (props, olddata) => {
        return (
          <div style={{textAlign:"center"}}>
            { parseFloat(((parseFloat(props.Qty) * parseFloat(props.Consumption)) /parseFloat(props.ConversionValue)) + parseFloat(props.ReCone)).toFixed(2)?parseFloat(((parseFloat(props.Qty) * parseFloat(props.Consumption)) /parseFloat(props.ConversionValue)) + parseFloat(props.ReCone)).toFixed(2):0}
          </div>
          // <label
          
         
          //   value={ parseInt(((parseFloat(props.Qty) * parseFloat(props.Consumption)) /parseFloat(props.ConversionValue)) + parseFloat(props.ReCone))}
              
          // />
        )
      }
    }
    
  ];

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  const fileHandler = (fileList) => {
    debugger
        let fileObj = fileList;
        $(".ant-upload-list-item-card-actions-btn").trigger("click");
        if (!fileObj) {
          this.setState({
            errorMessage: "No file uploaded!",
          });
          return false;
        }
        //console.log("fileObj.type:", fileObj.type);
        if (
          !(
            fileObj.type === "application/vnd.ms-excel" ||
            fileObj.type ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          )
        ) {
          this.setState({
            errorMessage: "Unknown file format. Only Excel files are uploaded!",
          });
          return false;
        }
    
        //just pass the fileObj as parameter
        ExcelRenderer(fileObj, (err, resp) => {
          if (err) {
            console.log(err);
          } else {
            let newRows = [];
            let textVar = "[";
    
            var headerInfo = resp.rows[0];
    
            resp.rows.slice(1).map((row, index) => {
              if (row && row.length > 0) {
    
                var rowValue = [];
                headerInfo.map((e, eidnx) => {
                  let rowCell = row[eidnx];
    
                  rowCell = rowCell == undefined ? "" : rowCell;
                  rowValue.push({ Name: e, Value: rowCell });
                });
    
    
                var check = [];
                rowValue.forEach((element) => {
                  if (element.Value !== "") {
                    check.push(element);
                  }
                });
                if (check.length > 0) {
                  textVar += (index > 0 ? "," : "") + '{"key":' + index;
    
                  column.map((e, eidnx) => {
                    if (e.type == "Date") {
    
                      let stringToDate =
                        '"' +
                        (rowValue.filter((f) => f.Name == e.title)[0].Value == ""
                          ? ""
                          : moment(
                            ExcelDateToJSDate(
                              rowValue.filter((f) => f.Name == e.title)[0].Value
                            )
                          ).format("DD-MM-yyyy")) +
                        '"';
    
                      textVar += ',"' + e.dataIndex + '":' + stringToDate; //+ ',';
                    } else if (e.type == "Text") {
                      //debugger;
                      textVar +=
                        ',"' +
                        e.dataIndex +
                        '":' +
                        '"' +
                        rowValue.filter((f) => f.Name == e.title)[0].Value +
                        '"';
                    } else {
                      //debugger;
                      textVar +=
                        ',"' +
                        e.dataIndex +
                        '":' +
                        '"' +
                        rowValue.filter((f) => f.Name == e.title)[0].Value +
                        '"';
                    }
                  });
    
                  textVar += "}";
                }
    
              }
            });
            textVar += "]";
    
            console.log(textVar);
            newRows = JSON.parse(textVar);
    
    
            if (newRows.length === 0) {
              toast.error("No data found");
              return false;
            } else {
    
              setrows(newRows);
              setData(newRows);
              // seterrorMessage([]);
       
          
              // setTotalRollQty(totalRollQty);
    
             
              
            }
          }
        });
        return false;
      };
  const resetForm = () => {
    setSelectedBuyer({
      label: "",
      value: "",
    });
    setYearOption([]);
    setSelectedYear({
      label: "",
      value: "",
    });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle([]);
    setSelectedStyleList("");
    setData([]);
  };

  const addToList = () => {
    debugger;
    if (
      selectedSupplier.value &&
      selectedBrand.value &&
      selectedConstruction.label &&
      (selectedTex.label || selectedPly.label) &&
      // selectedThreadColor.label &&
      placement &&
      parseFloat(standardPacking ? standardPacking : "0").toFixed(3) > "0" &&
      parseFloat(consumption ? consumption : "0").toFixed(3) > "0" &&
      parseFloat(requiredConsumption ? requiredConsumption : "0").toFixed(3) >
        "0"
    ) {
      var isExist = 0,
        vTempData = [
          {
            Id: rowId,
            SupplierId: selectedSupplier.value,
            SupplierName: selectedSupplier.label,
            BrandId: selectedBrand.value,
            Brand: selectedBrand.label,
            Construction: selectedConstruction.label,
            Finishing: finishing ? finishing : "",
            Tex: selectedTex.label,
            Ply: selectedPly.label,
            Ticket: selectedTicket.label,
            ThreadColor: selectedThreadColor.label
              ? selectedThreadColor.label
              : "",
            ShadCode: selectedShadeCode.label ? selectedShadeCode.label : "",
            StandardPacking: parseFloat(standardPacking).toFixed(3),
            Consumption: parseFloat(consumption).toFixed(3),
            RequiredConsumption: parseFloat(requiredConsumption).toFixed(3),
            Comments: comments,
            Placement: placement,
            ReCone: recone ? recone : 0,
            totalCone:
              parseInt(requiredConsumption) + parseInt(recone ? recone : 0),
          },
        ];

      const index = data.findIndex((item) => item.tableData.id == tableid);
      if (index !== -1) {
        const updatedData = [...data];
        updatedData[index] = { ...updatedData[index], ...vTempData[0] };
        setData(updatedData);
      } else {
        setData([...data, ...vTempData]);
      }

      // setData([...data, ...vTempData]);

      setSelectedSupplier({ label: "", value: "" });
      setBrandOption([]);
      setSelectedBrand({ label: "", value: "" });
      setConstructionOption([]);
      setSelectedConstruction({ label: "", value: "" });
      setFinishingOption([]);
      setSelectedFinishing({ label: "", value: "" });
      setTexOption([]);
      setSelectedTex({ label: "", value: "" });
      setPlyOption([]);
      setSelectedPly({ label: "", value: "" });
      setTicketOption([]);
      setSelectedTicket({ label: "", value: "" });
      setThreadColorOption([]);
      setSelectedThreadColor({ label: "", value: "" });
      setShadCode("");
      setStandardPacking("");
      setConsumption("");
      setRequiredConsumption("");
      setComments("");
      setTableId(null);
      setRowId(0);
      setPlacement("");
      setRecone("");
      setShadeCodeOption([]);
      setSelectedShadeCode({ label: "", value: "" });
      setFinishing("");
    } else {
      toast.error("Please select all required fields");
    }
  };

  const postAllData = async () => {
    debugger;

    var DetailArray = [];
    var masterData = {};

    data.forEach((data) => {
      if(parseInt(data.Consumption)>0){
      DetailArray.push({
        Id: parseInt(data.detailsid),
        Ply: data.Ply,
        ThreadColor: data.ThreadColor,
        ShadCode: data.ShadCode,
        Consumption: data.Consumption,
        RequiredConsumption: data.RequiredConsumption
          ? data.RequiredConsumption
          : 0,
        Placement: data.Placement ? data.Placement : "",
        ReCone: data.ReCone ? data.ReCone : 0,
        Comments: data.Comments,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    }
    });

    if (DetailArray.length > 0) {
      // masterData.id = Id;
      // masterData.buyerid = parseInt(selectedBuyer.value);
      // masterData.seasonid = parseInt(selectedSeason.value);
      // masterData.styleid = parseInt(selectedStyle.value);
      // masterData.gmtcolorid = parseInt(selectedGmtColor.value);
      // masterData.color = selectedGmtColor.label?selectedGmtColor.label:'';
      // masterData.model = selectedR3ColorCode.label?selectedR3ColorCode.label:'';
      // masterData.sizeid = parseInt(selectedSize.value);
      // masterData.gmttypeid = parseInt(selectedGmtType.value);
      // masterData.sampleprovide = isChecked ? 1 : 0;
      // masterData.consumptionstage = selectedConStage.label;
      // masterData.refstyleid = parseInt(selectedRefStyle.value?selectedRefStyle.value:0);
      // masterData.sampletypeid = parseInt(selectedSampleType.value?selectedSampleType.value:0);
      // masterData.samplestageid = parseInt(selectedSampleStage.value?selectedSampleStage.value:0);
      // masterData.bookingstage = selectedBooking.label?selectedBooking.label:'';
      // masterData.actualqty =  actualQty?actualQty:0;
      // masterData.qty =  qty?qty:0;
      // masterData.userid = globalValue.userid;
      // masterData.adloginid = globalValue.adloginid;

      masterData.detailsData = DetailArray;

      const master = { ...masterData, ...globalValue };

      await instance
        .post(
          "HoThread/HO_ThreadConsumption_Data_update",
          JSON.stringify(master)
        )
        .then((res) => {
          if (res.data.res == "Success") {
            toast.success("Success");
            setTimeout(function () {
              backToList();
            }, 1200);
          } else {
            toast.error(`Data not saved!!!`);
            setIsSubmitDisable(false);
          }
        });
    } else {
      toast.error(`Details data not found!!!`);
      setIsSubmitDisable(false);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;
    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

  return (
    <div>
      <ToastLoad />

      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedYear({
                            label: "",
                            value: "",
                          });
                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });
                          setStyleOption([]);
                          // setSelectedStyle({ label: "", value: "" });
                          setSelectedStyle([]);
                          setSelectedStyleList("");
                          setSelectedGmtColor({ label: "", value: "" });
                          setSelectedR3ColorCode({ label: "", value: "" });
                          setSelectedSize({ label: "", value: "" });
                          setActualQty(0);
                          setData([]);
                          loadYear("0", e.value);
                        }}
                        value={{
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
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Year:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={yearOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedYear({
                            label: e.label,
                            value: e.value,
                          });

                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });
                          setStyleOption([]);
                          // setSelectedStyle({ label: "", value: "" });
                          setSelectedStyle([]);
                          setSelectedGmtColor({ label: "", value: "" });
                          setSelectedR3ColorCode({ label: "", value: "" });
                          setSelectedSize({ label: "", value: "" });
                          setActualQty(0);
                          handleChangeBuyer(selectedBuyer.value, e.value);
                          setData([]);
                        }}
                        value={{
                          value: selectedYear.value,
                          label: selectedYear.label,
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });

                            setStyleOption([]);
                            // setSelectedStyle({ label: "", value: "" });
                            setSelectedStyle([]);
                            setSelectedGmtColor({ label: "", value: "" });
                            setSelectedR3ColorCode({ label: "", value: "" });
                            setSelectedSize({ label: "", value: "" });
                            setActualQty(0);
                            loadStyle(
                              selectedBuyer.value,
                              selectedYear.value,
                              e.value
                            );
                            setData([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="size"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isMulti
                          isClearable
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                            clearIndicator: ClearIndicatorStyles,
                          }}
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={styleOption}
                          value={selectedStyle}
                          components={animatedComponents}
                          onChange={(e) => {
                            if (e) {
                              setSelectedStyle(e);
                              var po = e.map(function (item) {
                                return item["value"];
                              });
                              var poGrp = po.toString();
                              setSelectedStyleList(poGrp);
                              setData([]);
                            } else {
                              setData([]);
                              setSelectedStyle(null);
                              setSelectedStyleList(null);
                            }
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-12 d-flex justify-content-end">
              <div className="d-flex align-items-center gap-2">
               {data.length>0&&(
                <Upload
                style={{
                  borderRadius: "5px",
                }}
                name="file"
                beforeUpload={fileHandler}
                onRemove={() => setrows([])}
                multiple={false}
              >
                <button className="btn btn-primary" style={{ borderRadius: "5px", height: "40px" }}>
                  <i className="fa fa-upload"></i>
                </button>
              </Upload>
                            )}
              
                <button
                  style={{
                    borderRadius: "5px",
                  }}
                  type="button"
                  className="btn btn-info"
                  onClick={GetDtlData}
                >
                   <i className="fa fa-search"> </i>
                </button>
            
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{
                    borderRadius: "4px",
                  }}
                >
                  <i className="fa fa-repeat"> </i>
                </button>
            
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={backToList}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-arrow-left"> </i>
                </button>
              </div>
            </div>

            {/* <div className="form-group col-md-12">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                   <Upload
                      style={{
                        borderRadius: "5px",
                      }}
                      name="file"
                      beforeUpload={fileHandler}
                      onRemove={() => setrows([])}
                      multiple={false}
                    >
                      <button className="btn btn-primary" style={{ borderRadius: "5px", height: "40px" }}>
                        <i className="fa fa-upload"></i>
                      </button>
                    </Upload>
                <button
                  id="Search"
                  className="btn btn-info"
                  style={{ borderRadius: "4px" }}
                  onClick={GetDtlData}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button
                  className="btn btn-danger"
                  style={{ borderRadius: "4px" }}
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div> */}


          </div>
        </div>
      </div>
      {data.length>0&&(
 <div className="card">
 <div
   className="card-body"
   style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
 >
   <MaterialTable
     columns={gridcolumns}
     title="THREAD CONSUMPTION DETAILS"
     icons={tableIcons}
     data={data}
     style={{
       boxShadow: "none",
       whiteSpace: "pre",
       overflowY: "auto",
       textOverflow: "ellipsis",
       overflow: "hidden",
     }}
     options={{
       selection: false,
       filtering: false,
       paging: false,
       headerStyle: {
         position: "sticky",
         top: "0",
         backgroundColor: "#3c8dbc",
         fontSize: "11px",
         textTransform: "uppercase",
       },
       rowStyle: {
         transition: "all 300ms ease 0s",
         backgroundColor: "white",
         color: "black",
       },
       maxBodyHeight: 500,
       actionsColumnIndex: -1,
       addRowPosition: "last",
       exportButton: false,
     }}
     actions={[
       {
         icon: () => <i className="fa fa-download"></i>,
         tooltip: "Export to Excel",
         isFreeAction: true,
         onClick: exportToExcel,
       },
     ]}
   />
   <div className="form-row">
     <div className="form-group col-md-12">
       <div className="form-row justify-content-end">
         <div className="pull-right">
           <button
             style={{ borderRadius: "4px" }}
             className="btn btn-primary"
             onClick={() => {
               setIsSubmitDisable(true);
               postAllData();
             }}
             // disabled={isSubmitDisable}
           >
             <i className="fa fa-floppy-o "></i> Submit
           </button>
         </div>
       </div>
     </div>
   </div>

   
 </div>
</div>
      )}
     
    </div>
  );
}
export default HoThreadConsumptionCreate;
