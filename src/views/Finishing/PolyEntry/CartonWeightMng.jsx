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

function CartonWeightMng() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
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
  const [sendDate, setSendDate] = useState(null);
  const [ScanCode, setScanCode] = useState("");
  const [MasterId, setMasterId] = useState();
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [machineFloorOption, setMachineFloorOption] = useState([]);
  const [selectedMachineFloor, setSelectedMachineFloor] = useState({
    label: "",
    value: "",
  });
  const [machineOption, setMachineOption] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
    code: "",
    description: "",
  });
  const [AllScanCode, setAllScanCode] = useState();
  const [weight, setWeight] = useState(0);
  const goForScanFieldAutofocus = React.useRef(null);

  useEffect(() => {
    loadMachineFloor();
  }, []);

  useEffect(() => {
    if (parseInt(ScanCode) > 0) {
      setTimeout(function () {
        $("#find").trigger("click");
        setScanCode("");
      }, 500);
    }
  }, [ScanCode]);

  const loadMachineFloor = () => {
    instance.post(`PolyEntry/get_machine_floor`).then((res) => {
      setMachineFloorOption(res.data.res);
    });
  };

  const loadMachine = (floorName) => {
    instance
      .post(
        `PolyEntry/get_machine_credentials/${encodeURIComponent(floorName)}`
      )
      .then((res) => {
        setMachineOption(res.data.res);

        setSelectedMachine({
          label: res.data.res[0].label,
          value: res.data.res[0].value,
          code: res.data.res[0].code,
          description: res.data.res[0].description,
        });
      });
  };

  var columns = [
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
      title: "Prev Ctn Weight",
      field: "PreviousCtnWeight",
      headerStyle: {
        backgroundColor: "#FC8F54",
      },
      render: (rowData) => (
        <div>{rowData.PreviousCtnWeight ? rowData.PreviousCtnWeight : ""}</div>
      ),
    },
    {
      title: "CARTON WEIGHT",
      field: "CartonWeight",
      headerStyle: {
        backgroundColor: "#FC8F54",
      },
    },
    {
      title: "BUYER",
      field: "Buyer",
    },
    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },
    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "ColorId",
    },
    {
      title: "SIZE",
      field: "SizeId",
    },
    {
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
          {rowData.Status}
        </div>
      ),
    },
  ];

  const getCartonlistForSending = () => {
    var companyId = 0;
    var floor = 0;
    var buyerId = 0;
    var vScanCode = ScanCode;
    if (vScanCode) {
      //Start weight data getting
      if (
        selectedMachineFloor.label &&
        selectedMachine.value &&
        selectedMachine.code &&
        selectedMachine.description
      ) {
        instance
          .post(
            `TcpServer/StartServer/${encodeURIComponent(
              selectedMachine.description
            )}/${parseInt(selectedMachine.code)}`
          )
          .then((res) => {
            if (res.data === "Machine not connected") {
              toast.dark("Machine not connected");
            } else if (res.data === "System Error....") {
              toast.dark("System Error....");
            } else {
              if (parseFloat(res.data).toFixed(3) >= "0.500") {
                // setWeight(parseFloat(res.data).toFixed(3));
                var vWeight = parseFloat(res.data).toFixed(3);

                //Start Sticker data getting
                instance
                  .post(
                    `PolyEntry/get_carton_weight_data/${encodeURIComponent(
                      companyId
                    )}/${encodeURIComponent(floor)}/${encodeURIComponent(
                      buyerId
                    )}/${encodeURIComponent(vScanCode)}`
                  )
                  .then((res) => {
                    var vResult = JSON.parse(res.data.res);
                    if (vResult) {
                      if (parseInt(vResult[0].SendScanStatus) == 0) {
                        var vStatus = 0;
                        //data added check
                        data.map((e) => {
                          if (e.ScanCode === vResult[0].ScanCode) {
                            vStatus = 1;
                          }
                        });

                        if (parseInt(vStatus) === 1) {
                          toast.error(`Data Already Added`);
                        } else {
                          vResult[0].customSl = ScanCodeTable.length + 1;
                          vResult[0].CartonWeight =
                            parseFloat(vWeight).toFixed(3);
                          data.push(vResult[0]);
                          setData((data) => [...data]);
                          //state refresh
                          ScanCodeTable.push(vResult.ScanCode);
                          ScanCodeTable1.push(vResult.ScanCode);
                        }
                      } else {
                        toast.dark(`Data Already Sended`);
                      }
                    } else {
                      toast.error(`Data not found!!!`);
                    }
                  });
                setScanCode("");
                //End Sticker data getting
              } else {
                toast.dark(`Weight not added`);
              }
            }
          });
      } else {
        toast.error(`Please select weight machine`);
      }
      //   setScanCode("");

      //End weight data getting
    }
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    if (data.length > 0) {
      data.forEach((data) => {
        DetailArray.push({
          scancode: data.ScanCode,
          packingmstid: data.PackingMstId,
          packingdtlid: data.PackingDtlId,
          status: data.Status,
          previousctnweight: parseFloat(data.PreviousCtnWeight).toFixed(3),
          cartonweight: parseFloat(data.CartonWeight).toFixed(3),
          rowstatus:
            parseFloat(data.PreviousCtnWeight).toFixed(3) > "0.000"
              ? "UPD"
              : "INT",
        });
      });
    }

    if (DetailArray.length > 0) {
      const masterData = {};
      masterData.weightmachineid = selectedMachine.value;
      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.detailData = DetailArray;

      const master = { ...masterData, ...globalValue };

      instance
        .post("PolyEntry/AddUpdateCtnWeight", JSON.stringify(master))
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
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);

    resolve();
  };

  const resetForm = (e) => {
    setData([]);
    setScanCodeTable([]);
    setScanCode("");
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Floor:
                    </label>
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
                          options={machineFloorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setWeight(0);
                            setMachineOption([]);
                            setSelectedMachine({
                              label: "",
                              value: "",
                              code: "",
                              description: "",
                            });
                            setSelectedMachineFloor({
                              label: e.label,
                              value: e.value,
                            });
                            loadMachine(e.label);
                            setData([]);
                          }}
                          value={{
                            value: selectedMachineFloor.value,
                            label: selectedMachineFloor.label,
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
                    <label className="control-label required">
                      Weight Machine:
                    </label>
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
                          options={machineOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setWeight(0);
                            setSelectedMachine({
                              label: e.label,
                              value: e.value,
                              code: e.code,
                              description: e.description,
                            });
                            setData([]);
                          }}
                          value={{
                            value: selectedMachine.value,
                            label: selectedMachine.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              {selectedMachine.label ? (
                <>
                  <div
                    className="form-group col-md-3 "
                    style={{
                      backgroundColor: "#44B7E1",
                      color: "blue",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col-lg-4 text-right ">
                        <label className="control-label required">
                          Go For Scan:
                        </label>
                      </div>
                      <div className="col-lg-8 mt-2">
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
                  <div className="form-group col-md-1">
                    <p
                      style={{
                        backgroundColor: "yellow",
                        marginTop: "8px",
                        fontSize: "18px",
                        borderRadius: "4px",
                        textAlign: "center",
                      }}
                    >
                      Total Scan: {` ${data.length}`}
                    </p>
                  </div>
                </>
              ) : (
                <div className="form-group col-md-4"></div>
              )}

              <div className="form-group col-md-2">
                <div className="row justify-content-end">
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
                  <div className="pull-right" style={{ marginRight: "1em" }}>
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
                    textTransform: "uppercase",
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
                  actionsColumnIndex: 0,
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
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default CartonWeightMng;
