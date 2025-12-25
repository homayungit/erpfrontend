import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import $ from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import { makeStyles, useTheme } from "@material-ui/core/styles";

function SendFinishedGoodsScanCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "35px",
    border: "1.5px solid #F45AA6",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
    fontSize: "18px",
  };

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

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);

  const [data, setData] = useState([]);
  const [ScanCodeTable, setScanCodeTable] = useState([]);
  const [ScanCodeTable1, setScanCodeTable1] = useState([]);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [sendDate, setSendDate] = useState(null);
  const [totalBalance, setTotalBalance] = useState(0);
  const [ScanCode, setScanCode] = useState("");
  const [ChallanNo, setChallanNo] = useState();
  const [MasterId, setMasterId] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const [AllScanCode, setAllScanCode] = useState();
  const [section, setSection] = useState([]);
  const [selectedSection, setSelectedSection] = useState({
    label: "",
    value: "",
  });

  const goForScanFieldAutofocus = React.useRef(null);

  useEffect(() => {
    // const reloadCount = localStorage.getItem("SendFinishedGoodsScanCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem(
    //     "SendFinishedGoodsScanCreate",
    //     String(reloadCount + 1)
    //   );
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("SendFinishedGoodsScanCreate");
    // }
    loadCompany();
    getDate();
    loadSection()
  }, []);

  useEffect(() => {
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 500);
    }
  }, [ScanCode]);

    const loadSection = () => {
      debugger
      return instance
        .post(`style_additional/get_additional_operation_by_user/${globalValue.userid}`)
        .then((res) => {
          var result = res.data.res;
          if(result){
            setSelectedSection({label:result[0].label,value:result[0].value});
            setSection(result);
          
          }
          
        });
    };

  const loadCompany = () => {
    instance
      .post(
        `SendFinishGoods/get_finishing_company/${encodeURIComponent(userId)}`
      )
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_floor/${encodeURIComponent(companyid)}`
      )
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadBuyer = (floor) => {
    var company = selectedCompany.value;
    return instance
      .post(
        `SendFinishGoods/get_finishing_buyer/${encodeURIComponent(
          company
        )}/${encodeURIComponent(floor)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };


  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setSendDate(today);
    goForScanFieldAutofocus.current.focus();
  };

  const getCartonlistForSending = () => {

    var vScanCode = ScanCode;
    var sectionid = selectedSection.value;
    if (vScanCode && sectionid) {
      instance
        .post(
          `style_additional/receive_cut_parts/${encodeURIComponent(vScanCode)}/${encodeURIComponent(sectionid)}`
        )
        .then((res) => {
          ////debugger;
          var vResult = JSON.parse(res.data.res);
          if (vResult) {
            // if (parseInt(vResult[0].SendScanStatus) == 0) {
              var vStatus = 0;
              //data added check
              data.map((e) => {
                ////debugger;
                if (e.ScanCode === vResult[0].ScanCode) {
                  vStatus = 1;
                }
              });

              if (parseInt(vStatus) === 1) {
                toast.error(`Data Already Added`);
              } else {
                vResult[0].customSl = data.length + 1;
                data.push(vResult[0]);
                setData((data) => [...data]);
                //state refresh
                ScanCodeTable.push(vResult.ScanCode);
                ScanCodeTable1.push(vResult.ScanCode);
              }
            // } else {
            //   toast.dark(`Data Already Sended`);
            // }
          } else {
            toast.error(`Data not found!!!`);
          }
        });
      setScanCode("");
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "customSl",
      defaultSort: "desc",
      render: (rowData) => (
        <div
          style={{
            color: "Blue",
            backgroundColor: "#FFF8DC",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.customSl}
        </div>
      ),
    },

    {
      title: "SCAN CODE",
      field: "ScanCode",
    },
    {
      title: "COMPANY",
      field: "company",
    },
    {
      title: "FLOOR",
      field: "floorName",
    },
    {
      title: "Buyer",
      field: "buyer",
    },
    {
      title: "Season",
      field: "season",
    },
    {
      title: "STYLE",
      field: "style",
    },
    {
      title: "PO",
      field: "PO",
      width: 280,
      center : true,
      render: (rowData) => <ExpandableText text={rowData.PO} />,
    },
    {
      title: "Gmt COLOR",
      field: "Color",
    },
    {
      title: "Fabric COLOR",
      field: "FabricColor",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "Part Name",
      field: "PartName",
    },
    {
      title: "Quantity",
      field: "Total",
      render: (rowData) => (
        <div
          style={{
            color: rowData.Total > 0 ? "Blue" : "Red",
            fontSize: "16px",
            backgroundColor: "rgb(0 255 2)",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.Total}
        </div>
      ),
    },
  ];

    const useStyles = makeStyles((theme) => ({
      root: {
        backgroundColor: theme.palette.background.paper,
        width: "1080",
      },
      expandButton: {
        minWidth: "auto",
        padding: "2px",
        marginLeft: "5px",
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "14px",
        textDecoration: 'none',
        '&:hover': {
          textDecoration: 'none',
        },
      },
      descriptionCell: {
        whiteSpace: "normal",
        wordWrap: "break-word",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", // Align text left & button to the right
        
      },
    }));

    const ExpandableText = ({ text }) => {
      const [expanded, setExpanded] = useState(false);
      const classes = useStyles();
      // Only add "..." when text is truncated.
      const previewText = text.length > 30 ? text.substring(0, 30) : text;
    
      return (
        <div className={classes.descriptionCell}>
          <span>
            {expanded ? text : previewText}
            {text.length > 30 && !expanded && "…"}
            {text.length > 30 && (
              <Button
                variant="link"
                className={classes.expandButton}
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "➖" : "➕"}
              </Button>
            )}
          </span>
        </div>
      );
    };

  const postAllData = () => {
    ////debugger;
    var DetailArray = [];

    if (data.length > 0) {
      data.forEach((data) => {
        DetailArray.push({
          id: 0,
          masterid: 0,
          layprodmasterid: data.LayProdMasterId,
          qrcode: data.ScanCode,
          quantity: data.Total,
          companyid :data.CompanyId,
          floorid:data.FloorId,
          buyerid: data.BuyerId,
          seasonid: data.SeasonId,
          styleid: data.StyleId,
          operation: data.operation,
          color: data.Color,
          size: data.Size,
          status: 0,
          active: 1,
          // userid: globalValue.userid,
          // adloginid: globalValue.adloginid,
        });
      });
    }

    if (selectedSection.value) {
      if (DetailArray.length > 0) {
        const masterData = {};
        masterData.id = 0;
        masterData.sectionid = selectedSection.value;
        masterData.senddate = sendDate;
        masterData.totalbundle = DetailArray.length;
        masterData.active = 1;
        masterData.iscomplete = 0;
        masterData.detailData = DetailArray;

        const master = { ...masterData, ...globalValue };

        instance
          .post(
            "style_additional/receiveCuttingStock",
            JSON.stringify(master)
          )
          .then((res) => {
            var masterId = res.data.res;

            if (parseInt(masterId) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm();
              }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        toast.error(`Details data not found!!!`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    setSelectedCompany({ label: "", value: "" });
    setSelectedFloor({ label: "", value: "" });
   // setSelectedSection({ label: "", value: "" });
    setFloorOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setBuyerOption([]);
    setTotalBalance(0);
    getDate();
    setData([]);
    setScanCodeTable([]);
    setScanCode("");
    getDate();
    setChallanNo("");
    setMasterId(0);
    setAllScanCode();
    setIsSubmitDisabled(false);
  };

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Send Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={sendDate}
                        value={sendDate}
                        onChange={(e) => {
                          setSendDate(e.target.value);
                          setSelectedCompany({ label: "", value: "" });
                          setSelectedFloor({ label: "", value: "" });
                          setFloorOption([]);
                          setTotalBalance(0);
                          setData([]);
                          setScanCode("");
                          setSelectedBuyer({ label: "", value: "" });
                          setBuyerOption([]);
                          setChallanNo("");
                          setScanCodeTable([]);
                          setAllScanCode();
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div> */}
              <div
                className="form-group col-md-3 p-4 mr-2"
                style={{
                  backgroundColor: "#44B7E1",
                  color: "blue",
                  borderRadius: "5px",
                }}
              >
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Go For Scan:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      ref={goForScanFieldAutofocus}
                      type="text"
                      id="ScanCode"
                      style={inputStyle}
                      name="ScanCode"
                      // maxLength={20}
                      value={ScanCode}
                      onChange={(e) => {
                        setScanCode(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div
                className="form-group col-md-3 ml-3"
                style={{ borderRadius: "5px" }}
              >
              
                
                <div
                className="row  p-4 "
                style={{ backgroundColor: "#F7F7F7" }}
              >
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Section:</label>
                    </div>
                    <div className="col-lg-7">
                    <Controller
                        control={control}
                        name="buyerId"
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
                            getOptionValue={(e) => e.value}
                            options={section ? section : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSection({
                                  label: val.label,
                                  value: val.value,
                                }),
                              )
                            }
                            value={{
                              label: selectedSection.label,
                              value: selectedSection.value,
                            }}
                            isDisabled ={section.length==1?true:false} 
                          />
                        )}
                      />
                    </div>
                  </div>
              
                  
               
              </div>
           
              {data.length > 0 && (
              <div
                className="form-group col-md-3 ml-3"
                style={{ borderRadius: "5px" }}
              >
              
                  <div
                    className="row  p-4 mr-3 "
                    style={{ backgroundColor: "#F7F7F7" }}
                  >
                    <div className="col-lg-5 text-right">
                      <label className="control-label">
                        Total Bundle:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle1}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        // value={totalBalance}
                        value={data.length}
                        ref={register({ required: true })}
                        onChange={(e) => { }}
                      />
                    </div>
                  </div>
                  
              
              </div>
 )}


              <div className="form-group col-md-2" >
                <div className="row justify-content-end">
                  <div className="pull-left"  style={{ marginRight: "1em", marginTop:"1em" }}>
                    <button
                      id="find"
                      className="btn btn-primary"
                      onClick={getCartonlistForSending}
                      style={{
                        marginLeft: "1em",
                        display: "none",
                      }}
                    >
                      {" "}
                      <i className="fa fa-search"></i>Find
                    </button>

                    <button
                      className="btn btn-danger"
                      style={{ borderRadius: "5px" }}
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{ borderRadius: "5px" }}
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
            <div class="form-row">
              <div className="form-group col-md-3">
                {selectedBuyer.value && (
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Challan No:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        readOnly
                        defaultValue={ChallanNo}
                        value={ChallanNo}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: false,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                    paddingTop: "1px",
                    paddingBottom: "1px",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "13px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "600px",
                  minBodyHeight: "600px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
          <div className="form-group col-md-12">

         

            <div className="form-row justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "5px" }}
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Receive To {selectedSection.label}
                </button>
              </div>
            </div>


          </div>
        </div>
      )}
    </>
  );
}
export default SendFinishedGoodsScanCreate;
