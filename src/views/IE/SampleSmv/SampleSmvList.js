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
import { makeStyles, useTheme } from "@material-ui/core/styles";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import LoaderBar from "src/reusable/LoaderBar";
// require("./Customstyles.css");
import axios from "axios";




function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleSmvList() {
  const animatedComponents = makeAnimated();
  const theme = useTheme();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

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
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [value, setValue] = useState(0);
  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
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
    var d = date == undefined || date == "" ? 0 : date;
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
      .post(`sample/get_all_seasonbybuyer_season/${encodeURIComponent(val)}/${encodeURIComponent("0")}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  const [title, setTitle] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleArticle, setTitleArticle] = useState("");

  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(15);
  // const countPerPage = 15;


  useEffect(() => {
    loadBuyerOptions();
    GetUserDeletepermission();
    loadReqOptions();
    getPolyDate();
    // handleProcess("SSL");
    // handleProcess("SOL");
    handlePendingList();
  }, []);


  const resetForm = () => {
    setFromDate("");
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setData([]);
    loadDataList(1, true, value);
  };
  const handlePendingList = async () => {
    await instance
      .post("sample/get_ho_requisition_pending_list")
      .then((res) => {
        if(JSON.parse(res.data.res).length > 0){
        setPendingListData(JSON.parse(res.data.res));
        console.log(JSON.parse(res.data.res));
        setPendingListDataOld(JSON.parse(res.data.res));
        }

      })
      .catch((err) => {
        console.log(err);
      });
  }

  const formatDate = (date) => {
    const d = new Date(date);
    const formattedDate = `${d.getDate()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`;
    return formattedDate;
  };

  const handleProcess = async (company) => {
    debugger
    if (company) {
      var company = company;
      const getDataBySetcode = { ...globalValue };
      //SetIsLoading(true);
      await instance
        .post(`sample/ho_requisition_data_process_set_date/${globalValue.userid}/${company}`)
        .then(async (res) => {
          if (res.data.res) {

            var SEDateTime = JSON.parse(res.data.res);
            var startDatetime = SEDateTime[0].StartDateTime ? SEDateTime[0].StartDateTime : '';
            var EndDateTime = SEDateTime[0].EndDateTime ? SEDateTime[0].EndDateTime : '';
            const formattedFromDate = startDatetime == "" ? startDatetime : formatDate(startDatetime);
            const formattedToDate = EndDateTime == "" ? EndDateTime : formatDate(EndDateTime);

            const url = "http://192.168.2.246:90/api/merchandising/FactoryAPI/GetSampleReqMasterListForFactory?FromDate=" + formattedFromDate + "&ToDate=" + formattedToDate + "&CompanyName=" + company;
            await axios.get(url).then((resp) => {
              if (resp.status === 200) {
                var RespData = resp.data;
                var requisitionData = [];
                var styleDetailsData = [];
                var sizeData = [];
                var additionalInfoData = [];
                var documentsData = [];
                var buyerCommentsData = [];


                if (RespData.length > 0) {

                  debugger
                  RespData.forEach(element => {

                    let requisition = { ...element };

                    let documents = requisition.documentDetails;

                    if (documents.length > 0) {

                      documents.forEach(elementDoc => {
                        documentsData.push(elementDoc);
                      });

                    }



                    if (requisition.styleDetails) {

                      requisition.styleDetails.forEach(elementStyle => {


                        if (elementStyle.sizeDetails.length > 0) {
                          elementStyle.sizeDetails.forEach(elementSize => {
                            sizeData.push(elementSize);
                          });
                        }
                        if (elementStyle.additionalInformationOption.length > 0) {
                          elementStyle.additionalInformationOption.forEach(elementAddition => {
                            additionalInfoData.push(elementAddition);
                          });
                        }

                        var stdt = elementStyle
                        delete stdt.sizeDetails;
                        delete stdt.additionalInformationOption;
                        styleDetailsData.push(stdt);

                      });
                    }


                    delete requisition.styleDetails;
                    delete requisition.documentDetails;

                    requisitionData.push(requisition);
                    // documentsData.push(documents);

                  });

                  debugger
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
                    .post(`sample/HO_Requisition_Data_Process`, JSON.stringify(mainData))
                    .then((res) => {
                      if (res.status === 200 && res.data.res === "Success") {
                        // toast.success("Successfully Processed Data ");
                        // SetIsLoading(false);
                      } else {
                        //  SetIsLoading(false);
                        //   toast.error("Error to send data Snowtex ERP");
                      }
                    })
                    .catch((error) => {
                      console.log(error);
                    });



                } else {
                  //  SetIsLoading(false);
                  //  toast.error("No New Data Found ...!!!");
                }




              } else {
                //  SetIsLoading(false);
                //  toast.error("Error to Get Data from SCO ...!!!");
              }
            })
              .catch((error) => {
                console.log(error);
                // SetIsLoading(false);
              });


          } else {
            //  toast.error("Error to Process data...!!!");
          }
        });
    } else {
      //  toast.error("Please Select a Company")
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
      "/#/sample/sample-smv-edit/" + row.id,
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



  useEffect(() => {
    loadDataList(page, false, value);
  }, [page]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(1);
    setData([]);
    loadDataList(1, false, newValue);
  };

  const loadDataList = async (pageNo, isReset, tabNo) => {
    var data = {
      skip: (pageNo - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = fromdate && !isReset ? fromdate : '0';
    var param2 = selectedReq.value && !isReset ? selectedReq.value : '0';
    var param3 = selectedBuyer.value && !isReset ? selectedBuyer.value : '0';
    var param4 = selectedSeason.value && !isReset ? selectedSeason.value : '0';
    var param5 = selectedStyle.value && !isReset ? selectedStyle.value : '0';
    var param6 = tabNo;

    await instance
      .post(
        "PaperLayout/SampleReqForSmvGrid/?param1=" +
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
        console.log(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const customStyles = {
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

  const customStylesPending = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        Height: "20px",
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


  const columns = [
    {
      name: "SL",
      width: "50px",
      padding: "0px",
      cell: (row, index) => index + 1
    },

    {
      name: "Action",
      width: "110px",
      grow: 5,
      center: true,
      selector: (row) => (
        <div >
          <button
            className="btn-md btn-info rounded mr-2"
            onClick={() => handleViews(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Report"
          >
            <i className="fa fa-eye"></i>
          </button>

          <button
           // disabled={row.isjobdone == 0 ? false : true}
            className="btn-md btn-success rounded"
            onClick={() => goToEdit(row)}
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Edit"
          >
            <i className="fa fa-edit"></i>{" "}
          </button>
        </div>
      ),
      grow: 3,
    },
    {
      name: "Job",
      center: true,
      width: "100px",
      selector: (rowData) =>
        <div
          style={{
            fontWeight: "Bold",
            color: rowData.isjobdone == 0 ? "red" : "green",
          }}
        >
          {rowData.isjobdone == 0 ? "Not Done" : "Done"}
        </div>,

      grow: 5,
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      title: "Requirement Sheet No.",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Req. Date",
      selector: "reqdate",
      title: "Req. Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Buyer Delivery Date",
      selector: "buyerdate",
      title: "Buyer Delivery Date",
      sortable: true,
      wrap: true,
      grow: 7,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 5 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 3 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 5 },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 5,
    },


    {
      name: "Assumes SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 5,
    },

  ];

  const goToEdit = (row) => {
    history.push("/sample/sample-smv-edit/" + row.id);
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "1px", height: "55px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="fromdate"
                    id="fromdate"
                    defaultValue={fromdate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      loadReqOptions(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Req No:</label>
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

            <div className="form-group col-md-2">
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
            <div className="form-group col-md-2">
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
            <div className="form-group col-md-2">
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

            <div className="form-group col-md-2">
              <div className="pull-right">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    setData([]);
                    loadDataList(1, false, value);
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-danger ml-3"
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
        <br />
        <div className="form-row">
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
                  backgroundColor: "#33a05e",
                  fontWeight: "bolder",
                  fontSize: "13px",
                  color: "white",
                }}
                label="Not Done"
                {...a11yProps(0)}
              />
              <Tab
                style={{
                  backgroundColor: "#FFA500",
                  fontWeight: "bolder",
                  fontSize: "13px",
                }}
                label="Done"
                {...a11yProps(1)}
              />
            </Tabs>
          </AppBar>

          <TabPanel
            value={value}
            index={0}
            dir={theme.direction}
            overflowy="hidden"
            style={{ width: "100%" }}
          >
            {data.length == 0 ? <LoaderBar /> :
              data.items.length == 0 ? <div style={{ backgroundColor: "white", padding: "10px" }}>No data found !</div>
                : (
                  <DataTable
                    //   title="Sample Requisition List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    // touchScrollEnabled={true}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                )}
          </TabPanel>

          <TabPanel
            value={value}
            index={1}
            dir={theme.direction}
            style={{ width: "100%" }}
          >
            {
              data.length == 0 ? <LoaderBar /> :
                data.items.length == 0 ? <div style={{ backgroundColor: "white", padding: "10px" }}>No data found !</div>
                  : (
                    <DataTable
                      //   title="Sample Requisition List"
                      columns={columns}
                      data={data.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={data.totalCount}
                      paginationPerPage={countPerPage}
                      // touchScrollEnabled={true}
                      paginationComponentOptions={{
                        noRowsPerPage: true,
                      }}
                      onChangePage={(page) => setPage(page)}
                      customStyles={customStyles}
                      noHeader={true}
                    />
                  )}
          </TabPanel>

        </div>

      </div>
    </>
  );
}
export default SampleSmvList;

