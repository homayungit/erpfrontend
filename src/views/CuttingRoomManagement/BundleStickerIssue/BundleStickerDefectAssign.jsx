import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";

function BundleStickerDefectAssign() {
  const [layProductMstId, setlayProductMstId] = useState("");
  const [defectQrCode, setDefectQrCode] = useState("");

  const globalValue = useContext(GlobalValue);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
  const [masterData, setMasterData] = useState([]);
  const [defectData, setDefectData] = useState([]);
  const [stickerCode, setStickerCode] = useState("");
  const [isChecked, setIsChecked] = useState(0);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  useEffect(() => {}, []);

  const history = useHistory();

  // const backToList = () => {
  //   history.goBack();
  //   reset();
  // };

  const backToList = () => {
    window.close();
  };

  const ResetAll = () => {
    setIsSubmitDisabled(false);
    setStickerCode("");
    setMasterData([]);
    setDefectData([]);
    setIsChecked(0);
    setDefectQrCode("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      findData();
    }
  };

  const findData = () => {
    setMasterData([]);
    setDefectData([]);
    setDefectQrCode("");

    var vlayProductMstId = layProductMstId ? layProductMstId : "0";

    debugger;
    if (stickerCode) {
      instance
        .post(
          `Laycutting/get_lay_cutting_defect/${encodeURIComponent(
            vlayProductMstId
          )}/${encodeURIComponent(stickerCode)}`
        )
        .then((res) => {
          debugger;
          var vResult = JSON.parse(res.data.res);

          if (vResult) {
            setMasterData([...vResult]);
            setDefectData([...vResult[0].defectDetailsData]);
            setlayProductMstId(vResult[0].LayProdMasterId);
            setDefectQrCode(vResult[0].StickerNo);
            setIsChecked(vResult[0].DefectInspectionStatus);
          } else {
            toast.error("Sticker not found !!!");
          }
        })
        .catch(() => {
          toast.error("Sticker not found !!!");
        });
    } else {
      toast.error("Fill the Required Fields !!!");
    }
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  var columns = [
    {
      title: "Defect Name",
      field: "DefectName",
      defaultSort: "asc",
      headerStyle: {
        width: "150px",
        textAlign: "center",
        padding: "6px 8px",
        lineHeight: "20px",
        height: "40px", // header fixed height
      },
      cellStyle: {
        width: "150px",
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
        padding: "6px 8px",
        lineHeight: "20px",
        height: "40px", // row fixed height
        boxSizing: "border-box",
      },
    },
    {
      title: "Defect Qty",
      headerStyle: {
        width: "60px",
        textAlign: "center",
        padding: "6px",
        height: "40px",
      },
      cellStyle: {
        width: "60px",
        textAlign: "center",
        padding: "6px",
        height: "40px",
      },
      render: (props) => (
        <input
          type="number"
          style={{
            ...inputStyle,
            height: "28px", // input height fix
          }}
          defaultValue={props.DefectQty ? props.DefectQty : ""}
          onChange={(e) => {
            props.DefectQty = parseInt(e.target.value);
            setDefectData((tempData) => [...tempData]);
          }}
        />
      ),
    },
    {
      title: "Panel SL",
      field: "PanelSl",
      headerStyle: {
        minWidth: "150px",
        maxWidth: "150px",
        width: "150px",
        textAlign: "center",
        padding: "6px",
        height: "40px",
      },
      cellStyle: {
        minWidth: "150px",
        maxWidth: "150px",
        width: "150px",
        textAlign: "center",
        padding: "6px",
        height: "40px",
      },
      render: (props) => (
        <input
          type="text"
          style={{
            ...inputStyle,
            height: "28px",
            width: "100%",
          }}
          // defaultValue={props.PanelSl ? props.PanelSl : ""}
          value={props.PanelSl ? props.PanelSl : ""}
          onChange={(e) => {
            debugger;
            const value = e.target.value;

            let filtered = value.replace(/[^0-9,]/g, "");

            filtered = filtered.replace(/^,/, "");
            filtered = filtered.replace(/,{2,}/g, ",");
            filtered = filtered.replace(/(^|,)(?=,)/g, "");

            props.PanelSl = filtered;
            setDefectData((tempData) => [...tempData]);
          }}

          // onChange={(e) => {
          //   props.PanelSl = e.target.value;
          //   setDefectData((tempData) => [...tempData]);
          // }}
        />
      ),
    },
  ];

  const postAllData = () => {
    debugger;
    //test mahedi
    if (stickerCode && defectQrCode) {
      var DetailArray = [];

      if (defectData.length > 0) {
        defectData.forEach((elem) => {
          if (parseInt(elem.DefectQty) > 0 && elem.PanelSl) {
            DetailArray.push({
              id: elem.Id ? elem.Id : 0,
              defectid: elem.DefectId,
              defectqty: elem.DefectQty,
              panelsl: elem.PanelSl.toString(),
              comments: "",
              active: 1,
              ssogno: 0,
            });
          }
        });
      }

      const masterData = {};
      masterData.id = 0;
      masterData.layprodmasterid = layProductMstId;
      masterData.stickercode = defectQrCode.toString();
      masterData.withoutdefectstatus = isChecked;
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.comments = "";
      masterData.detailData = DetailArray;

      const master = { ...masterData, ...globalValue };

      if (DetailArray.length > 0 || parseInt(isChecked) === 1) {
        instance
          .post("Laycutting/AddUpdateLayCutDefect", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                ResetAll();
              }, 1000);
            } else {
              setIsSubmitDisabled(false);
              toast.error(`Data not saved`);
            }
          });
      } else {
        setIsSubmitDisabled(false);
        toast.error(`Details data not found`);
      }
    } else {
      setIsSubmitDisabled(false);
      toast.error(`Please select all required filed`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div>
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-1">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label mt-2 required">
                        Sticker No:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        value={stickerCode}
                        onChange={(e) => {
                          setStickerCode(e.target.value);
                          setMasterData([]);
                          setDefectData([]);
                          setIsChecked(0);
                          setDefectQrCode("");
                        }}
                        onKeyDown={handleKeyDown}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="pull-left">
                    <button
                      type="button"
                      onClick={() => {
                        findData();
                      }}
                      className="btn btn-info"
                      style={{
                        height: "30px",
                        paddingTop: "5px",
                        borderRadius: "4px",
                      }}
                    >
                      {" "}
                      <i className="fa fa-search"> </i>Find{" "}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        ResetAll();
                      }}
                      className="btn btn-danger ml-3"
                      style={{
                        height: "30px",
                        paddingTop: "5px",
                        borderRadius: "4px",
                      }}
                    >
                      {" "}
                      <i className="fa fa-repeat"> </i>Reset{" "}
                    </button>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">CUT. No:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.CutNo}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Company:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.Company}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Floor:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.Floor}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.Buyer}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Season :
                      </label>
                      <div className="col-md-8">
                        <input
                          autoComplete="off"
                          type="text"
                          style={inputStyle}
                          name="sticker"
                          defaultValue={masterData[0]?.Season}
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Style:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.Style}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Operation:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.Operation}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">PO:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.PO}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Gmt Color:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.GmtColor}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Cut No:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.CuttingNo}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Inspection Qty:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.LayQty}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Fabric Item:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.FabricItem}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Group:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.GroupName}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">BundleNo:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.BundleNo}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Size:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.Size}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Panel Name:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.PartName}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Shade No:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="sticker"
                        defaultValue={masterData[0]?.ShadeNo}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Without Defect:</label>
                    </div>
                    <div
                      className="col-md-8"
                      style={{
                        paddingLeft: "30px",
                      }}
                    >
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="issueDateCheck"
                        style={{
                          width: "25px",
                          height: "25px",
                          accentColor: "green",
                        }}
                        checked={isChecked === 1}
                        onChange={(e) => {
                          debugger;
                          const newValue = e.target.checked ? 1 : 0;
                          setIsChecked(newValue);
                          setIsSubmitDisabled(false);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-6 text-right">
                  <Button
                    variant="primary"
                    onClick={() => {
                      setIsSubmitDisabled(true);
                      postAllData();
                    }}
                    style={{ borderRadius: "4px", fontSize: "12px" }}
                    disabled={isSubmitDisabled}
                  >
                    <i className="fa fa-save"></i>
                    SUBMIT
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {parseInt(isChecked) === 0 && (
          <div className="form-row">
            <div className="form-group col-md-3">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "5px 0",
                }}
              >
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
                <div
                  style={{
                    padding: "2px 10px",
                    fontWeight: "bold",
                    border: "1px solid black",
                    borderRadius: "40px",
                    margin: "0 3px",
                    fontSize: "14px",
                    backgroundColor: "white",
                  }}
                >
                  Fabric Defect
                </div>
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
              </div>
              <MaterialTable
                title="Fabric Defect"
                columns={columns}
                data={defectData.filter(
                  (item) => item.DefectTypeName === "Fabric Defect"
                )}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  toolbar: false,
                  headerStyle: {
                    height: 10,
                    width: "10%",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#798645",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "Uppercase",
                    padding: "2px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "400px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: false,
                }}
              />
            </div>
            <div className="form-group col-md-3">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "5px 0",
                }}
              >
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
                <div
                  style={{
                    padding: "2px 10px",
                    fontWeight: "bold",
                    border: "1px solid black",
                    borderRadius: "40px",
                    margin: "0 3px",
                    fontSize: "14px",
                    backgroundColor: "white",
                  }}
                >
                  Cutting Defect
                </div>
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
              </div>
              <MaterialTable
                title="PACKING DETAILS (NEW)"
                columns={columns}
                data={defectData.filter(
                  (item) => item.DefectTypeName === "Cutting Defect"
                )}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  toolbar: false,
                  headerStyle: {
                    height: 10,
                    width: "10%",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#798645",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "Uppercase",
                    padding: "2px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "400px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: false,
                }}
              />
            </div>
            <div className="form-group col-md-3">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "5px 0",
                }}
              >
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
                <div
                  style={{
                    padding: "2px 10px",
                    fontWeight: "bold",
                    border: "1px solid black",
                    borderRadius: "40px",
                    margin: "0 3px",
                    fontSize: "14px",
                    backgroundColor: "white",
                  }}
                >
                  Quilting Defect
                </div>
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
              </div>
              <MaterialTable
                title="PACKING DETAILS (NEW)"
                columns={columns}
                data={defectData.filter(
                  (item) => item.DefectTypeName === "Quilting Defect"
                )}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  toolbar: false,
                  headerStyle: {
                    height: 10,
                    width: "10%",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#798645",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "Uppercase",
                    padding: "2px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "400px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: false,
                }}
              />
            </div>
            <div className="form-group col-md-3">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "5px 0",
                }}
              >
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
                <div
                  style={{
                    padding: "2px 10px",
                    fontWeight: "bold",
                    border: "1px solid black",
                    borderRadius: "40px",
                    margin: "0 3px",
                    fontSize: "14px",
                    backgroundColor: "white",
                  }}
                >
                  Others Defect
                </div>
                <div
                  style={{ flex: 1, height: "1px", backgroundColor: "black" }}
                ></div>
              </div>
              <MaterialTable
                title="PACKING DETAILS (NEW)"
                columns={columns}
                data={defectData.filter(
                  (item) => item.DefectTypeName === "Others"
                )}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  paging: false,
                  toolbar: false,
                  headerStyle: {
                    height: 10,
                    width: "10%",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#798645",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "Uppercase",
                    padding: "2px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    width: "10%",
                    padding: "1px",
                    textAlign: "center",
                  },
                  width: "900px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "400px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  selection: false,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
export default BundleStickerDefectAssign;
