import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import Select from "react-select";
import { useHistory } from "react-router";

function GatePassReturnCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const globalValue = useContext(GlobalValue);
  const [data, setData] = useState([]);
  const [stickerCode, setStickerCode] = useState("");
  const [hoGatePassNo, setHoGatePassNo] = useState("");
  const [totalQty, setTotalQty] = useState("");
  const [gatePassOption, setGatePassOption] = useState([]);
  const [selectedGatePass, setSelectedGatePass] = useState({
    label: "",
    value: "",
  });
  const [hoGatePassOption, setHoGatePassOption] = useState([]);
  const [selectedHoGatePass, setSelectedHoGatePass] = useState({
    label: "",
    value: "",
  });
  const [isSubmit, setIsSubmit] = useState(false);
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: "",
  });
  const [detaislData, setDetailData] = useState([]);

  useEffect(() => {
    loadGatePass();
    loadHoGatePass();
    LoadUom();
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const LoadUom = () => {
    instance.post("Common/GetDropDownItemUOM").then((res) => {
      setItemUOMData(res.data.res);
    });
  };

  const ResetAll = () => {
    setData([]);
    setSelectedGatePass({
      label: "",
      value: "",
    });
    setStickerCode("");
    setTotalQty(0);
    setIsSubmit(false);
    setSelectedHoGatePass({
      label: "",
      value: "",
    });
    setDetailData([]);
  };

  const loadGatePass = (value) => {
    var vValue = value || "0";
    instance
      .post(
        `stock_balance_declaration/Get_Leftover_GatePass_List_top/${encodeURIComponent(
          vValue
        )}`
      )
      .then((res) => {
        setGatePassOption(res.data.res);
      });
  };

  const loadHoGatePass = (value) => {
    var vValue = value || "0";
    instance
      .post(
        `stock_balance_declaration/Get_Ho_GatePass_List/${encodeURIComponent(
          vValue
        )}`
      )
      .then((res) => {
        setHoGatePassOption(res.data.res);
      });
  };

  const GetDetailsData = async (gatePassNo, CompanyType) => {
    debugger;
    instance
      .post(
        `stock_balance_declaration/get_stock_return_dtl_data/${encodeURIComponent(
          gatePassNo
        )}/${encodeURIComponent(CompanyType)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setDetailData([...result]);
        } else {
          toast.error(`Data not found`);
        }
      });
  };

  const postAllData = () => {
    var vArray = [];
    data?.forEach((e) => {
      vArray.push({
        id: 0,
        gatepassno: e.GatePassNo,
        totalqty: e.TotalQty,
        userid: globalValue.userid,
        hogatepassno: e.HoGatePassNo,
        uomid: e.UomId || 0,
        companytype: e.CompanyType,
        adloginid: globalValue.adloginid,
      });
    });

    if (vArray?.length > 0) {
      instance
        .post(
          "stock_balance_declaration/CreateUpdateCentralGatePassReturn",
          JSON.stringify(vArray)
        )
        .then((res) => {
          var result = res.data.res;
          if (result === "Saved" || result === "Updated") {
            toast.success(`Successfully Saved`);
            ResetAll();
          } else {
            toast.error(`Data not saved`);
            setIsSubmit(false);
          }
        });
    } else {
      toast.error(`Data not found`);
      setIsSubmit(false);
    }
  };

  var columns = [
    {
      title: "Gate Pass No",
      field: "GatePassNo",
    },
    {
      title: "HO Gate Pass No",
      field: "HoGatePassNo",
    },
    {
      title: "Total Qty",
      field: "TotalQty",
    },
    {
      title: "UOM",
      field: "UomName",
    },
    {
      title: "Company",
      field: "CompanyType",
    },
  ];

  var columns2 = [
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "Item",
      field: "Item",
    },
    {
      title: "Qty",
      field: "ShipmentQty",
    },
    {
      title: "Uom",
      field: "UomName",
    },
    {
      title: "Item Type",
      field: "ItemType",
    },
  ];

  const AddNewData = () => {
    debugger;
    var vArray = [],
      vStatus = 0,
      vGatePassNo,
      CompanyType;

    vGatePassNo = selectedGatePass.label || stickerCode;

    if ((vGatePassNo || selectedHoGatePass.label) && totalQty) {
      data.map((e) => {
        if (
          e.GatePassNo === vGatePassNo &&
          vGatePassNo !== null &&
          vGatePassNo !== ""
        ) {
          vStatus = 1;
        }

        if (
          e.HoGatePassNo == selectedHoGatePass.label &&
          selectedHoGatePass.label !== null &&
          selectedHoGatePass.label !== ""
        ) {
          vStatus = 1;
        }
      });

      if (vGatePassNo && vGatePassNo !== null && vGatePassNo !== "") {
        CompanyType = "Factory";
      }

      if (
        selectedHoGatePass.label &&
        selectedHoGatePass.label !== null &&
        selectedHoGatePass.label !== ""
      ) {
        CompanyType = "HO";
      }

      if (parseInt(vStatus) == 0) {
        vArray.push({
          id: 0,
          GatePassNo: vGatePassNo,
          TotalQty: totalQty,
          HoGatePassNo: selectedHoGatePass.label,
          UomId: selectedItemUOM.value,
          UomName: selectedItemUOM.label,
          CompanyType: CompanyType,
        });

        setData([...data, ...vArray]);

        setSelectedGatePass({
          label: "",
          value: "",
        });
        setStickerCode("");
        setHoGatePassNo("");
        setTotalQty(0);
        setSelectedItemUOM({
          label: "",
          value: "",
        });
        setSelectedHoGatePass({
          label: "",
          value: "",
        });
        setDetailData([]);
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Please select all required filed`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="form-row pt-1">
        <div
          className="form-group col-md-4"
          style={{
            backgroundColor: "#ABE7B2",
            paddingTop: "15px",
            paddingBottom: "15px",
          }}
        >
          <div className="form-row">
            <div className="form-group col-md-10">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label
                    className="control-label required"
                    style={{ color: "blue", fontWeight: "bold" }}
                  >
                    Gate Pass:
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
                        options={gatePassOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedGatePass({
                            label: e.label,
                            value: e.value,
                          });

                          GetDetailsData(e.label, "Factory");

                          setStickerCode("");
                          setSelectedHoGatePass({
                            label: "",
                            value: "",
                          });
                          setTotalQty(0);
                          setSelectedItemUOM({
                            label: "",
                            value: "",
                          });
                          setDetailData([]);
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadGatePass(e);
                          }
                        }}
                        value={{
                          value: selectedGatePass.value,
                          label: selectedGatePass.label,
                        }}
                        isDisabled={stickerCode ? true : false}
                      />
                    )}
                    name="gatepass"
                    control={control}
                  />
                </div>
              </div>
            </div>
          </div>
          <p
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              paddingLeft: "100px",
            }}
          >
            Or
          </p>
          <div className="form-row">
            <div className="form-group col-md-10">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label
                    className="control-label mt-2 required"
                    style={{ color: "blue", fontWeight: "bold" }}
                  >
                    Gate Pass Scan:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly={selectedGatePass.label ? true : false}
                    autoComplete="off"
                    type="text"
                    style={inputStyle}
                    name="sticker"
                    value={stickerCode}
                    onChange={(e) => {
                      setStickerCode(e.target.value);

                      setSelectedGatePass({
                        label: "",
                        value: "",
                      });
                      setSelectedHoGatePass({
                        label: "",
                        value: "",
                      });
                      setTotalQty(0);
                      setSelectedItemUOM({
                        label: "",
                        value: "",
                      });
                      setDetailData([]);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-10">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label
                    className="control-label required"
                    style={{ color: "#301CA0", fontWeight: "bold" }}
                  >
                    HO Gate Pass No:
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
                        options={hoGatePassOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedHoGatePass({
                            label: e.label,
                            value: e.value,
                          });

                          GetDetailsData(e.label, "HO");

                          setSelectedGatePass({
                            label: "",
                            value: "",
                          });
                          setStickerCode("");
                          setTotalQty(0);
                          setSelectedItemUOM({
                            label: "",
                            value: "",
                          });
                          setDetailData([]);
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            loadHoGatePass(e);
                          }
                        }}
                        value={{
                          value: selectedHoGatePass.value,
                          label: selectedHoGatePass.label,
                        }}
                        isDisabled={stickerCode ? true : false}
                      />
                    )}
                    name="gatepass"
                    control={control}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-10">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label mt-2 required">
                    Total Qty:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    autoComplete="off"
                    type="number"
                    style={inputStyle}
                    name="sticker"
                    value={totalQty || ""}
                    onChange={(e) => {
                      setTotalQty(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-10">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label mt-2">UOM:</label>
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
          </div>
          {/* <div className="form-row">
            <div className="form-group col-md-10">
              <div className="pull-right">
                <button
                  type="button"
                  onClick={() => {
                    ResetAll();
                  }}
                  className="btn btn-danger ml-3"
                  style={{
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i>Reset{" "}
                </button>
              </div>
            </div>
          </div> */}
        </div>
        <div
          className="form-group col-md-6"
          style={{
            backgroundColor: "#ABE7B2",
            paddingTop: "15px",
            paddingBottom: "15px",
          }}
        >
          <div>
            {detaislData?.length > 0 && (
              <>
                <MaterialTable
                  columns={columns2}
                  title=""
                  icons={tableIcons}
                  data={detaislData}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    paging: false,
                    search: true,
                    toolbar: false,
                    headerStyle: {
                      position: "sticky",
                      backgroundColor: "rgb(15 167 167)",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      color: "#fff",
                    },
                    rowStyle: {
                      transition: "all 300000ms ease 0s",
                      backgroundColor: "white",
                      color: "black",
                      opacity: "6.2 !important",
                    },
                    maxBodyHeight: 500,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div className="pull-right">
                      <button
                        id="btnAddNew"
                        className="btn btn-primary"
                        type="button"
                        onClick={AddNewData}
                        style={{
                          borderRadius: "4px",
                        }}
                      >
                        <i className="fa fa-plus-circle"></i> Add to list
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            <br></br>
            <MaterialTable
              columns={columns}
              title=""
              icons={tableIcons}
              data={data}
              style={{
                overflowY: "auto",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
              options={{
                exportButton: false,
                exportAllData: true,
                paging: false,
                search: true,
                toolbar: false,
                headerStyle: {
                  position: "sticky",
                  backgroundColor: "#3c8dbc",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  color: "#fff",
                },
                rowStyle: {
                  transition: "all 300000ms ease 0s",
                  backgroundColor: "white",
                  color: "black",
                  opacity: "6.2 !important",
                },
                maxBodyHeight: 500,
                actionsColumnIndex: -1,
                addRowPosition: "last",
              }}
            />
            <div style={{ height: "10px" }} />
            <div className="pull-right">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  setIsSubmit(true);
                  postAllData();
                }}
                style={{ borderRadius: "4px" }}
                disabled={isSubmit}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
              </button>
              <button
                type="button"
                onClick={() => {
                  ResetAll();
                }}
                className="btn btn-danger ml-3"
                style={{
                  borderRadius: "4px",
                }}
              >
                {" "}
                <i className="fa fa-repeat"> </i>Reset{" "}
              </button>
              <button
                type="button"
                className="btn btn-info"
                onClick={backToList}
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </div>
            <div style={{ height: "5px" }} />
          </div>
        </div>
      </div>
    </>
  );
}
export default GatePassReturnCreate;
