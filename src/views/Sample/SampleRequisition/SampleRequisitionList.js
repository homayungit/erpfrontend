import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
// require("./Customstyles.css");
import axios from "axios";

function SampleRequisitionList() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [reqDate, setReqDate] = useState(null);
  const [fromdate, setFromDate] = useState(null);

  const [pendingListData, setPendingListData] = useState();
  const [pendingListDataOld, setPendingListDataOld] = useState();

  const loadReqOptions = (date) => {
    // setSelectedBuyer({ label: "", value: 0 });
    // setSelectedSeason({ label: "", value: 0 });
    // setSeasonOption([]);
    // setSelectedStyle({ label: "", value: 0 });
    // setStyleOption([]);

    setSelectedReq({ label: "", value: 0 });
    var d = date || 0;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      // .post(`Common/buyerwiseseason/${val}`)
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          val
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  const [title, setTitle] = useState("");
  const [titleDate, setTitleDate] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleArticle, setTitleArticle] = useState("");

  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);
  // const countPerPage = 15;

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      isCheck: 0,
      ...globalValue,
    };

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
                    "sample/deleteSampleRequisition",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      loadDataList();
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
  };

  useEffect(() => {
    // loadDataList(0, 0, 0, 0, 0);
    loadDataList();
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
    getPolyDate();
    // handleProcess("SSL");
    // handleProcess("SOL");
    handlePendingList();
  }, [page]);

  const resetForm = () => {
    window.location.reload();
  };
  const handlePendingList = async () => {
    await instance
      .post("sample/get_ho_requisition_pending_list")
      .then((res) => {
        if (JSON.parse(res.data.res).length > 0) {
          setPendingListData(JSON.parse(res.data.res));
          console.log(JSON.parse(res.data.res));
          setPendingListDataOld(JSON.parse(res.data.res));
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const formattedDate = `${d.getDate()}-${(d.getMonth() + 1)
      .toString()
      .padStart(
        2,
        "0"
      )}-${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`;
    return formattedDate;
  };

  const handleProcess = async (company) => {
    debugger;
    if (company) {
      var company = company;
      const getDataBySetcode = { ...globalValue };
      await instance
        .post(
          `sample/ho_requisition_data_process_set_date/${globalValue.userid}/${company}`
        )
        .then(async (res) => {
          if (res.data.res) {
            var SEDateTime = JSON.parse(res.data.res);
            var startDatetime = SEDateTime[0].StartDateTime
              ? SEDateTime[0].StartDateTime
              : "";
            var EndDateTime = SEDateTime[0].EndDateTime
              ? SEDateTime[0].EndDateTime
              : "";
            const formattedFromDate =
              startDatetime == "" ? startDatetime : formatDate(startDatetime);
            const formattedToDate =
              EndDateTime == "" ? EndDateTime : formatDate(EndDateTime);

            const url =
              "http://192.168.2.246:90/api/merchandising/FactoryAPI/GetSampleReqMasterListForFactory?FromDate=" +
              formattedFromDate +
              "&ToDate=" +
              formattedToDate +
              "&CompanyName=" +
              company;
            await axios
              .get(url)
              .then((resp) => {
                if (resp.status === 200) {
                  var RespData = resp.data;
                  var requisitionData = [];
                  var styleDetailsData = [];
                  var sizeData = [];
                  var additionalInfoData = [];
                  var documentsData = [];
                  var buyerCommentsData = [];

                  if (RespData.length > 0) {
                    debugger;
                    RespData.forEach((element) => {
                      let requisition = { ...element };

                      let documents = requisition.documentDetails;

                      if (documents.length > 0) {
                        documents.forEach((elementDoc) => {
                          documentsData.push(elementDoc);
                        });
                      }

                      if (requisition.styleDetails) {
                        requisition.styleDetails.forEach((elementStyle) => {
                          if (elementStyle.sizeDetails.length > 0) {
                            elementStyle.sizeDetails.forEach((elementSize) => {
                              sizeData.push(elementSize);
                            });
                          }
                          if (
                            elementStyle.additionalInformationOption.length > 0
                          ) {
                            elementStyle.additionalInformationOption.forEach(
                              (elementAddition) => {
                                additionalInfoData.push(elementAddition);
                              }
                            );
                          }

                          var stdt = elementStyle;
                          delete stdt.sizeDetails;
                          delete stdt.additionalInformationOption;
                          styleDetailsData.push(stdt);
                        });
                      }

                      delete requisition.styleDetails;
                      delete requisition.documentDetails;

                      requisitionData.push(requisition);
                    });

                    debugger;
                    console.log("Requisition" + requisitionData);
                    console.log("Style" + styleDetailsData);
                    console.log("Size" + sizeData);
                    console.log("Additional" + additionalInfoData);
                    console.log("Documents" + documentsData);

                    var mainData = {};
                    mainData.requisitionData = requisitionData;
                    mainData.styleDetailsData = styleDetailsData;
                    mainData.sizeData = sizeData;
                    mainData.additionalInfoData = additionalInfoData;
                    mainData.documentsData = documentsData;
                    mainData.buyerCommentsData = [];
                    instance
                      .post(
                        `sample/HO_Requisition_Data_Process`,
                        JSON.stringify(mainData)
                      )
                      .then((res) => {
                        if (res.status === 200 && res.data.res === "Success") {
                        } else {
                        }
                      })
                      .catch((error) => {
                        console.log(error);
                      });
                  } else {
                  }
                } else {
                }
              })
              .catch((error) => {
                console.log(error);
              });
          } else {
          }
        });
    } else {
    }
  };

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setFromDate(today);
    // setCurrentDate(today);
  };

  const GetUserDeletepermission = async () => {
    debugger;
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

  const handleEdit = (row) => {
    debugger;
    const win = window.open(
      "/#/sample/sample-requisition-edit/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const handleCopy = (row) => {
    debugger;
    const win = window.open(
      "/#/sample/sample-requisition-copy/" + row.id,
      "_blank"
    );
    win.focus();
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SampleRequisition/SampleRequisition.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + id;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const loadDataList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };
    var param1 = fromdate ? fromdate : "0";
    var param2 = selectedReq.value ? selectedReq.value : "0";
    var param3 = selectedBuyer.value ? selectedBuyer.value : "0";
    var param4 = selectedSeason.value ? selectedSeason.value : "0";
    var param5 = selectedStyle.value ? selectedStyle.value : "0";
    var param6 = reqDate || "0";

    await instance
      .post(
        "sample/SampleRequisition/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "14px",
        paddingLeft: "1px",
        paddinRight: "0px",
      },
    },
    rows: {
      style: {
        minHeight: "38px",
        paddingLeft: "10px",
        paddinRight: "0px",
      },
    },
    headCells: {
      style: {
        paddingLeft: "10px",
        paddinRight: "0px",
        fontSize: "11px",
        fontWeight: "250",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        paddingLeft: "0px",
        paddinRight: "0px",
        fontSize: "12px",
      },
    },
  };

  const customStylesPending = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const onChange = async (e) => {
    e.preventDefault();
    setTitle(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (
          item.RequisitionNo.toString()
            .toLowerCase()
            .includes(e.target.value.toLowerCase())
        ) {
          return item;
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("req").focus();
    }, 0);
  };

  const handleReceive = (row) => {
    debugger;
    const win = window.open(
      "/#/ho-data-connection/smp-requisition/receivebyId/" +
        encodeURIComponent(row.ID) +
        "/" +
        encodeURIComponent(row.ColorName),
      // "/#/ho-data-connection/smp-requisition/receivebyId/" + row.ID,
      "_blank"
    );
    // win.focus();
  };

  const handleDecline = (row) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Decline this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post("sample/get_ho_requisition_deline/" + row.ID)
                  .then((res) => {
                    var dt = JSON.parse(res.data.res);
                    if (dt[0].ID > 0) {
                      debugger;
                      handlePendingList();
                      toast.success("Successfully Declined");
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Decline it!
            </button>
          </div>
        );
      },
    });
  };

  const onChangeStyleName = async (e) => {
    e.preventDefault();
    setTitleStyle(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.StyleName) {
          if (
            item.StyleName.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("rStyleeq").focus();
    }, 0);
  };

  const onChangeDate = async (e) => {
    e.preventDefault();
    setTitleDate(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.RequisitionDate) {
          if (
            item.RequisitionDate.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("reqDate").focus();
    }, 0);
  };

  const onChangeArticle = async (e) => {
    e.preventDefault();
    setTitleArticle(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.Article) {
          if (
            item.Article.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("Article").focus();
    }, 0);
  };
  const columnsPendingList = [
    {
      name: (
        <div>
          Req. Date
          <input
            id="reqDate"
            type="text"
            placeholder="Search..."
            value={titleDate}
            onChange={(e) => onChangeDate(e)}
            style={{ width: "100%", color: "Black" }}
            // autoFocus={true}
          />
        </div>
      ),

      selector: "RequisitionDate",
      title: "Requirement Sheet Date",
      // sortable: true,
      wrap: true,
      // width: "120px"
      width: "8%",
    },

    {
      name: (
        <div>
          Req. No
          <input
            id="req"
            type="text"
            placeholder="Search..."
            value={title}
            onChange={(e) => onChange(e)}
            style={{ width: "80%", color: "Black" }}
            // autoFocus={true}
          />
        </div>
      ),

      selector: "RequisitionNo",
      title: "Requirement Sheet No.",
      // sortable: true,
      wrap: true,
      //  width: "200px"
      width: "12%",
    },
    {
      name: "Company",
      selector: "CompanyName",
      title: "CompanyName",
      sortable: true,
      wrap: true,
      width: "6%",
    },

    {
      name: "BuyerName",
      selector: "BuyerName",
      title: "BuyerName",
      sortable: true,
      wrap: true,
      // width: "150px"
      width: "10%",
    },
    {
      name: "Year",
      selector: "Year",
      title: "Year",
      sortable: true,
      wrap: true,
      width: "6%",
    },
    {
      name: "SeasonName",
      selector: "SeasonName",
      title: "SeasonName",
      sortable: true,
      wrap: true,
      //width: "150px"
      width: "8%",
    },
    {
      // name: "StyleName",
      name: (
        <div>
          Style Name
          <input
            id="rStyleeq"
            type="text"
            placeholder="Search..."
            value={titleStyle}
            onChange={(e) => onChangeStyleName(e)}
            style={{ width: "80%", color: "Black" }}
            //  autoFocus={true}
          />
        </div>
      ),
      selector: "StyleName",
      title: "StyleName",
      //   sortable: true,
      wrap: true,
      // width: "250px"
      width: "15%",
    },
    {
      name: (
        <div>
          Article
          <input
            id="Article"
            type="text"
            placeholder="Search..."
            value={titleArticle}
            onChange={(e) => onChangeArticle(e)}
            style={{ width: "80%", color: "Black" }}
            // autoFocus={true}
          />
        </div>
      ),
      selector: "Article",
      title: "Article",
      // sortable: true,
      wrap: true,
      // width: "150px"
      width: "12%",
    },
    {
      name: "ColorName",
      selector: "ColorName",
      title: "ColorName",
      wrap: true,
      //width: "200px"
      width: "13%",
    },
    {
      name: "Action",
      width: "10%",
      // width: "250px",
      //   grow: 2,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleReceive(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              Receive
            </button>

            <button
              className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleDecline(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              Decline
            </button>
          </li>
        </ul>
      ),
    },
  ];

  const columns = [
    {
      name: "Action",
      width: "130px",
      left: true,
      selector: (row) => (
        <ul className="list-inline mb-0" style={{ marginBottom: 0 }}>
          {/* <li className="list-inline-item" style={{ marginRight: "2px" }}>
            <button
              className="btn btn-primary btn-sm px-2 py-1 rounded"
              onClick={() => handleCopy(row)}
              type="button"
              title="Copy"
            >
              <i style={{ fontSize: "9px", fontWeight: "bold" }}>Copy</i>
            </button>
          </li> */}

          <li className="list-inline-item" style={{ marginRight: "2px" }}>
            <button
              className="btn btn-info btn-sm px-2 py-1 rounded"
              onClick={() => handleViews(row)}
              type="button"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>

          <li className="list-inline-item" style={{ marginRight: "2px" }}>
            <button
              className="btn btn-success btn-sm px-2 py-1 rounded"
              onClick={() => handleEdit(row)}
              type="button"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
          </li>

          {isdeletePermit === true && row.isjobdone == 0 && (
            <li className="list-inline-item">
              <button
                className="btn btn-danger btn-sm px-2 py-1 rounded"
                onClick={() => handleDelete(row)}
                type="button"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            </li>
          )}
        </ul>
      ),
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
    },
    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
    },
    {
      name: "Material Date",
      selector: (row) => row.materialdate,
      sortable: true,
      wrap: true,
      cell: (row) => {
        if (!row.materialdate) return "";
        const d = new Date(row.materialdate);
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        return `${day}-${month}-${year}`;
      },
    },

    {
      name: "Delivery Date",
      selector: "buyerdate",
      title: "Buyer Delivery Date",
      sortable: true,
      wrap: true,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      width: "70px",
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
      wrap: true,
    },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
    },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
    },

    {
      name: "SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      width: "50px",
    },
    {
      name: "Aprv Qty",
      selector: "approveQty",
      sortable: true,
      width: "50px",
    },
    {
      name: "Job ?",
      selector: (rowData) =>
        rowData.isjobdone != 0 ? (
          <div
            style={{
              color: "blue",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Done
          </div>
        ) : (
          <div
            style={{
              color: "Red",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Not Done
          </div>
        ),
    },
  ];

  const AddNew = () => {
    history.push("/sample/sample-requisition");
  };

  return (
    <>
      <ToastLoad />
      <div>
        <DataTable
          title="Pending List"
          columns={columnsPendingList}
          data={pendingListData}
          fixedHeader
          fixedHeaderScrollHeight="150px"
          style={{ marginTop: "-15px" }}
          highlightOnHover
          customStyles={customStylesPending}
          paginationComponentOptions={{
            noRowsPerPage: true,
          }}
        />
        <button
          id="btnAddNew"
          className="btn btn-primary m-0 mt-2 mb-2 rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>

        <div
          className="form-row col-md-12 card-body p-0 pt-2 mb-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-row col-md-11">
            <div className="form-group col-md-2 p-0 m-0">
              <div className="row form-group p-0 m-0">
                <label className="col-md-4  control-label pl-2 pr-2">
                  Req Date :
                </label>
                <div className="col-md-8 pl-0 m-0">
                  <input
                    type="date"
                    style={inputStyle}
                    name="reqDate"
                    id="reqDate"
                    value={reqDate}
                    onChange={(e) => {
                      setReqDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2 p-0 m-0">
              <div className="row form-group p-0 m-0">
                <label className="col-md-4  control-label pl-2 pr-2">
                  Del Date:
                </label>
                <div className="col-md-8 pl-0 m-0">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    value={fromdate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      loadReqOptions(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2 m-0 p-0">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req No:</label>
                </div>
                <div className="col-md-8 pl-0 m-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={reqOption}
                        onChange={(e) => {
                          // handleChangeBuyer(e.value);
                          setSelectedReq({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedBuyer({ label: "", value: 0 });
                          setSelectedSeason({ label: "", value: 0 });
                          setSelectedStyle({ label: "", value: 0 });
                        }}
                        value={{
                          value: selectedReq.value,
                          label: selectedReq.label,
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
            <div className="form-group col-md-2 m-0 p-0">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8">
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
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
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
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2 m-0 p-0">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Season:</label>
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
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(e.value);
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
            <div className="form-group col-md-2 m-0 p-0">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Style :</label>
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
                          options={styleOption}
                          onChange={(e) => {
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
          </div>
          <div className="form-row col-md-1">
            <div className="form-group col-md-12 m-0 p-0">
              <div className="pull-right m-0 p-0 pr-4">
                <button
                  type="button"
                  className="btn btn-info p-2 rounded"
                  onClick={() => {
                    loadDataList();
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger p-2 rounded"
                  onClick={resetForm}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {checkLengthForData > 0 ? (
          <DataTable
            title="Sample Requisition List"
            columns={columns}
            data={data.items}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={data.totalCount}
            paginationPerPage={countPerPage}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
          />
        ) : (
          <h1
            className="control-label text-center bg bg-info"
            style={{
              fontSize: "30px",
              padding: "15px",
              color: "#fff",
              fontWeight: "bold",
            }}
          >
            {/* Please select to your Buyer and Season !! */}
          </h1>
        )}
        <br />
      </div>
    </>
  );
}
export default SampleRequisitionList;
