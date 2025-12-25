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
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { set } from "lodash";
import { Button, Modal } from "react-bootstrap";
import { element } from "prop-types";

function SampleDisverseEdit() {
  const linkRef = useRef();
  const { Id } = useParams();
  const globalValue = useContext(GlobalValue);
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
    history.goBack();
    reset();
  };

  const history = useHistory();

  //const [isDisabled, setIsDisabled] = useState(false);
  const [requisitionDate, setRequisitionDate] = useState(null);
  const [requisitionNo, setRequisitionNo] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [purposeSt, setPurposeOption] = useState([]);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: 0 });
  const [availableQty, setAvailableQty] = useState(0);
  const [takenQty, setTakenQty] = useState(0);
  const [disburseqty, setDisburseQty] = useState(0);
  const [changeTakenQty, setChangeTakenQty] = useState(0);
  const [initialData, setInitialData] = useState({});
  const [detailId, setDetailId] = useState(0);
  const [masterId, setMyId] = useState(0);
  const [Status, setStatus] = useState(0);
  const handleCloseFeedbackSlNo = () => setShowFeedbackSlNo(false);
  const [showFeedbackSlNo, setShowFeedbackSlNo] = useState(false);
  const [additionalUpdateBtn, setAdditionalUpdateBtn] = useState(false);
  const [additionalInformationUpdate, setAdditionalInformationUpdate] =
    useState([]);
  const [handleShowFeedbackSlNo, sethandleShowFeedbackSlNo] = useState(false);
  const [data, setData] = useState([]);
  const [scanQrCode, setScanQrCode] = useState("");
  const [qrCodeData, setQrCodeData] = useState([]);
  const [qrCodeTempData, setQrCodeTempData] = useState([]);
  const [tableRowIndex, setTableRowIndex] = useState({
    id: "",
    QRCode: "",
    colorid: "",
    sizeid: "",
    DeliveryQty: "",
    tableid: "",
  });
  const [rfIdCode, setRfIdCode] = useState("");
  const [qrCodeList, setQRCodeList] = useState([]);
  const [len, setLen] = useState(0);
  const [saveDisburseQty, setSaveDisburseQty] = useState(0);
  const [disburseStatus, setDisburseStatus] = useState(0);
  const [detailStatus, setDetailStatus] = useState(0);
  const [returnStatus, setReturnStatus] = useState(0);

  const inputRef = useRef(null);
  const GetByID = async () => {
    try {
      const res = await instance.post(
        `InternalMovements/get_smp_internal_movement_by_masterId/${encodeURIComponent(
          Id
        )}`
      );
      debugger;
      if (typeof res.data.res[0].menujson === "string") {
        var result = JSON.parse(res.data.res[0].menujson);
        debugger;
        setData(result[0].Details);
      } else {
        var result = res.data.res;
      }
      debugger;
      setRequisitionDate(result[0].requisitiondate);
      setRequisitionNo(result[0].requisitionno);
      setCompanyOption(result[0].ShortName);
      var intMovementDetailId = result[0].Details[0].Id;
      setDetailId(intMovementDetailId); // Ensure this is correctly updating the state
      setMyId(result[0].MasterID);

      setSelectedCompany({
        label: result[0].ShortName,
        value: result[0].companyid,
      });
      setBuyerOption(result[0].BuyerName);
      setSelectedBuyer({
        label: result[0].BuyerName,
        value: result[0].buyerid,
      });
      setPurposeOption(result[0].Purpose);
      setAvailableQty(result[0].Details[0].AvailableQty);
      //setData(result[0].Details);

      setDetailId(result[0].Details[0].Id);
      setSelectedSeason({
        label: result[0].Details[0].SeasonName,
        value: result[0].Details[0].seasonid,
      });
      setSelectedStyle({
        label: result[0].Details[0].StyleName,
        value: result[0].Details[0].StyleID,
      });
      setSelectedColor({
        label: result[0].Details[0].ColorName,
        value: result[0].Details[0].colorid,
      });
      setSelectedSize({
        label: result[0].Details[0].SizeName,
        value: result[0].Details[0].sizeid,
      });
      setAvailableQty(result[0].Details[0].availableqty);
      setTakenQty(result[0].Details[0].takenqty);
      setDisburseQty(result[0].Details[0].DisburseQty);
      setStatus(result[0].masterStatus);
      setDetailStatus(result[0].Details[0].DetailStatus);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadSeason = () => {
    instance.post("InternalMovements/get_season_list/").then((res) => {
      setSeasonOption(res.data.res);
    });
  };
  var columns2 = [
    {
      title: "SL",
      field: "sl",
      width: "70px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Qr Code",
      field: "qrCode",
      width: "150px",
      render: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            name="qrCode"
            defaultValue={props.qrCode}
            onChange={(e) => {
              props.qrCode = e.target.value;
            }}
            readOnly
            //value={cartonNoGen}
          />
        );
      },
    },
  ];

  const loadBuyerOptions = () => {
    instance
      .post("InternalMovements/get_buyer_list")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleRowAdd = async () => {
    const res = await instance.post(
      `InternalMovements/GetDisburseQty/${encodeURIComponent(
        selectedSeason.value
      )}/${encodeURIComponent(selectedStyle.value)}/${encodeURIComponent(
        selectedColor.value
      )}/${encodeURIComponent(selectedSize.value)}`
    );
    debugger;
    if (typeof res.data.res[0].menujson === "string") {
      debugger;
      var result = JSON.parse(res.data.res[0].menujson);
    } else {
      var result = res.data.res;
    }
    debugger;
    setDisburseStatus(result[0].DisburseStatus);
    if (result[0].DisburseStatus === 0) {
      if (scanQrCode.trim()) {
        const rowDetails = {
          qrCode: scanQrCode,
          RequisitionDetailsId: detailId,
          SeasonID: selectedSeason.value,
          StyleID: selectedStyle.value,
          ColorID: selectedColor.value,
          SizeID: selectedSize.value,
        };
        const newQrCodeData = [...qrCodeData, rowDetails];

        if (newQrCodeData.length > takenQty) {
          toast.error("Disburse Qty cannot be greater than Taken qty");
          return;
        }
        if (result[0].DisburseQty >= takenQty) {
          toast.error("This qty already disburse");
        } else {
          debugger;

          const newQrCodeList = [...qrCodeList, scanQrCode];
          setQRCodeList(newQrCodeList);
          setScanQrCode("");
          setQrCodeData(newQrCodeData);
          let ln = newQrCodeData.length;
          setDisburseQty(ln);
          setLen(ln);
        }
      } else {
        toast.error("Please enter a QR code!");
      }
    } else {
      var QRCode = {
        scannedcode: scanQrCode,
      };

      instance
        .post(
          "InternalMovements/get_data_by_scanned_code",
          JSON.stringify(QRCode)
        )
        .then((res) => {
          debugger;
          if (res.data.res[0].menujson) {
            debugger;
            var result1 = JSON.parse(res.data.res[0].menujson);
            debugger;
            const rowDetails = {
              qrCode: scanQrCode,
              RequisitionDetailsId: detailId,
              SeasonID: selectedSeason.value,
              StyleID: selectedStyle.value,
              ColorID: selectedColor.value,
              SizeID: selectedSize.value,
            };
            const newQrCodeData = [...qrCodeData, rowDetails];
            if (result1[0].QRCode === newQrCodeData[0].qrCode) {
              const newQrCodeList1 = [...qrCodeList, scanQrCode];
              setQRCodeList(newQrCodeList1);
              setScanQrCode("");
              setQrCodeData(newQrCodeData);
            } else {
              toast.error(`QrCode not found`);
            }

            // let ln = newQrCodeData.length;
            // setDisburseQty(ln);
            //setLen(ln);
            // let a = JSON.parse(res.data.res[0].menujson);
            // setScannedData(JSON.parse(res.data.res[0].menujson)[0]);
            // console.log(scannedData);
            // console.log(a[0]);
          } else {
            toast.error(`QrCode not found`);
          }
        });
      //-------------------
      //console.log("QR-Code: ", scannedCode);
      //setScannedCode("");
      // toast.error("This garments already disburse");
    }
  };

  const saveQrCodeInside = () => {
    debugger;

    const qrcodeData = qrCodeData;

    if(disburseStatus === 1){
      instance
      .post(
        "InternalMovements/garments_return_by_qrcode",
        JSON.stringify(qrcodeData)
      )
      .then((res) => {
        //setDisburseQty(len);
        sethandleShowFeedbackSlNo(false);
        history.push("/ppc/sample-disverse/list");
        //toast.success("Successfully Updated!");
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        toast.error("Error submitting data.");
      });
    }
    else{
    instance
      .post(
        "InternalMovements/insert_internal_movement_sticker_qrcode",
        JSON.stringify(qrcodeData)
      )
      .then((res) => {
        setDisburseQty(len);
        sethandleShowFeedbackSlNo(false);

        //toast.success("Successfully Updated!");
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        toast.error("Error submitting data.");
      });
    }
  };


  const loadStyleOptions = (buyerId) => {
    debugger;
    instance
      .post(`InternalMovements/get_style_list/${encodeURIComponent(buyerId)}`)
      .then((res) => {
        debugger;
        setStyleOption(res.data.res);
      });
  };

  const loadColorOptions = (styleId) => {
    instance
      .post(
        `InternalMovements/get_style_wise_color_list/${encodeURIComponent(
          styleId
        )}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadSizeOptions = async (colorId, styleId) => {
    try {
      const res = await instance.post(
        `InternalMovements/get_color_wise_size_list/${encodeURIComponent(
          colorId
        )}/${encodeURIComponent(styleId)}`
      );
      setSizeOption(res.data.res);
    } catch (error) {
      console.error("Error loading sizes:", error);
    }
  };
  useEffect(() => {
    GetByID();
  }, []);

  const deleteStyleDetails = (deletedData, resolve, status) => {};

  const addStyleTypeDetailsToList = () => {
    debugger;
    setAdditionalInformationUpdate([]);
  };

  const requestQtyisReveived = (e) => {
    e.preventDefault();
    debugger;
    // Validate and prepare bulk data
    var dt = data;
    const payload = data
      // .filter(
      //   (element) =>
      //     element.DisburseQty > 0 && element.DisburseQty <= element.takenqty
      // )
      .map((element) => ({
        RequisitionMasterId: masterId,
        companyid: selectedCompany.value,
        buyerid: selectedBuyer.value,
        RequisitionDetailsId: element.Id,
        seasonid: element.seasonid,
        StyleID: element.StyleID,
        ColorID: element.colorid,
        SizeID: element.sizeid,
        RequestQty: element.takenqty,
        DisburseQty: disburseqty,
        Active: 1,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      }));

    // Send bulk data to the backend
    if (payload.length === 0) {
      toast.error("No data to submit.");
      return;
    }

    // if (payload[0].RequestQty === payload[0].DisburseQty) {
    //   toast.error("This record already disbursed fully.");
    //   return;
    // }

    instance
      .post(
        "InternalMovements/insert_internal_movement_requisition_disbursement",
        JSON.stringify(payload)
      )
      .then((res) => {
        debugger;
        toast.success("Successfully Updated!");
        setTimeout(() => history.push("/ppc/sample-disverse/list"), 2000);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        toast.error("Error submitting data.");
      });
  };

  const returnReveived = (e) => {
    e.preventDefault();
    debugger;
    // Validate and prepare bulk data
    const payload = data
      .filter(
        (element) =>
          element.DisburseQty > 0 && element.DisburseQty <= element.takenqty
      )
      .map((element) => ({
        RequisitionMasterId: masterId,
        companyid: selectedCompany.value,
        buyerid: selectedBuyer.value,
        RequisitionDetailsId: element.Id,
        seasonid: element.seasonid,
        StyleID: element.StyleID,
        ColorID: element.colorid,
        SizeID: element.sizeid,
        RequestQty: element.takenqty,
        DisburseQty: disburseqty,
        Active: 1,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      }));

    debugger;
    // Send bulk data to the backend
    if (payload.length === 0) {
      toast.error("No data to submit.");
      return;
    }
    // if (payload[0].RequestQty === element.DisburseQty) {
    //   toast.error("This record already disbursed fully.");
    //   return;
    // }

    instance
      .post(`InternalMovements/update_pending_satatus`, JSON.stringify(payload))
      .then((res) => {
        toast.success("Successfully Updated!");
        setTimeout(() => history.push("/ppc/sample-disverse/list"), 2000);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        toast.error("Error submitting data.");
      });
  };

  const handleReject = () => {
    alert("Reject");
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1 mt-3">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label required">
                    Requisition Date:
                  </label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    value={requisitionDate}
                    readOnly
                    ref={register}
                    //disabled={isDisabled}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Requisition No:</label>
                </div>

                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    value={requisitionNo}
                    ref={register({ required: true })}
                    //disabled={isDisabled}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label required">Company</label>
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
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                          loadBuyerOptions(); // Call this function only if necessary
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                      />
                    )}
                    name="company"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0 mt-3">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        //disabled={isDisabled}
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          loadStyleOptions(e.value);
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
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">
                    Season:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={({ onChange, value }) => (
                        <Select
                          //disabled={isDisabled}
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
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

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">
                    Style:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="styleid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadColorOptions(e.value);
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

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">
                    Color:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="colorid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadSizeOptions(e.value, selectedStyle.value);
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
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required mt-3">
                    Size:
                  </label>
                  <div className="col-md-8">
                    <Controller
                      control={control}
                      name="sizeId"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={sizeOption}
                          onChange={(e) => {
                            setSelectedSize({
                              label: e.label,
                              value: e.value,
                            });
                            // Assuming the response contains availableQty
                            const selectedSizeOption = sizeOption.find(
                              (option) => option.value === e.value
                            );
                            // if (selectedSizeOption) {
                            //   setAvailableQty(selectedSizeOption.itemId);
                            // }
                          }}
                          value={{
                            value: selectedSize.value,
                            label: selectedSize.label,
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
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Taken Qty</label>
                </div>
                <div className="col-md-8">
                  <input
                    autoComplete="off"
                    type="number"
                    style={inputStyle}
                    name="takenQty"
                    value={takenQty}
                    onChange={(e) => setChangeTakenQty(e.target.value)}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right mt-3">
                  <label className="control-label">Purpose:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="purpose"
                    value={purposeSt}
                    onChange={(e) => setPurposeOption(e.target.value)}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-12">
              <div className="d-flex justify-content-end">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    marginRight: "10px",
                  }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back To List
                </button>
                <button
                  type="button"
                  onClick={handleReject}
                  className="btn btn-danger"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    marginRight: "10px",
                  }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="form-group col-md-12">
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
              icons={tableIcons}
              columns={[
                {
                  title: "Select",
                  field: "select",
                  render: (rowData) => (
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        rowData.isSelected = e.target.checked;
                      }}
                    />
                  ),
                },
                { title: "Season", field: "SeasonName" },
                { title: "Style", field: "StyleName" },
                { title: "Color", field: "ColorName" },
                { title: "Size", field: "SizeName" },
                // { title: "Available Qty", field: "availableqty" },
                {
                  title: "Request Qty",
                  field: "takenqty",
                  render: (rowData) => (
                    <span
                      className="badge"
                      style={{
                        backgroundColor: "#d35400",
                        color: "#fff",
                        fontSize: "16px",
                      }}
                    >
                      {rowData.takenqty}
                    </span>
                  ),
                },
                {
                  title: "Disburse Qty",
                  field: "disburseqty",
                  width: 250,
                  render: (props, olddata) => {
                    debugger;
                    return (
                      <input
                        type="number"
                        placeholder="Put Disburse Qty here"
                        //value={props.DisburseQty}
                        style={{
                          ...inputStyle,
                          backgroundColor:
                            disburseqty > props.takenqty ? "red" : "#00c851",
                          padding: "0px 5px",
                        }}
                        //defaultValue={props.DisburseQty}
                        value={disburseqty}
                        readOnly={true}
                        onChange={(e) => {
                          props.DisburseQty = e.target.value;
                          setSaveDisburseQty = e.target.value;
                          if (parseInt(disburseqty) > props.takenqty) {
                            e.target.style.backgroundColor = "red";
                            e.target.style.color = "white";
                            e.target.style.fontSize = "16px";
                            //alert('Disburse Qty cannot be greater than Request Qty');
                          } else {
                            e.target.style.backgroundColor = "#00c851";
                            e.target.style.color = "white";
                            e.target.style.fontSize = "16px";
                          }
                          debugger;
                          setData((data) => [...data]);
                        }}
                      />
                    );
                  },
                },
                {
                  title: "QR Code",
                  width: "110px",
                  screenLeft: true,
                  render: (rowData) => (
                    <ul className="list-inline m-0">
                      <li className="list-inline-item">
                        {rowData.DisburseQty ? (
                          <button
                            style={{ borderRadius: "4px" }}
                            className="btn btn-success btn-sm"
                            onClick={() => {
                              debugger;
                              // setScanQrCode("");
                              // setTableRowIndex({
                              //   id: rowData.id,
                              //   colorid: rowData.colorid,
                              //   sizeid: rowData.sizeid,
                              //   DeliveryQty: rowData.PreviousDeliveryQty,
                              //   tableid: rowData.tableData.id,
                              // });

                              // if (rowData.qrCodeData !== "[]") {
                              //   setQrCodeData([...rowData.qrCodeData]);
                              // }

                              // setQrCodeData([...rowData.qrCodeData]);
                              sethandleShowFeedbackSlNo(true);
                            }}
                            type="button"
                          >
                            <i
                              className="fa fa-repeat"
                              style={{ color: "yellow", fontSize: "15px" }}
                            >
                              {" "}
                            </i>
                          </button>
                        ) : (
                          <button
                            style={{ borderRadius: "4px" }}
                            className="btn btn-success btn-sm"
                            onClick={() => {
                              debugger;
                              // setScanQrCode("");
                              // setTableRowIndex({
                              //   id: rowData.id,
                              //   colorid: rowData.colorid,
                              //   sizeid: rowData.sizeid,
                              //   DeliveryQty: rowData.PreviousDeliveryQty,
                              //   tableid: rowData.tableData.id,
                              // });

                              // if (rowData.qrCodeData !== "[]") {
                              //   setQrCodeData([...rowData.qrCodeData]);
                              // }

                              // setQrCodeData([...rowData.qrCodeData]);
                              sethandleShowFeedbackSlNo(true);
                            }}
                            type="button"
                          >
                            <i
                              className="fa fa-plus"
                              style={{ color: "yellow", fontSize: "15px" }}
                            >
                              {" "}
                            </i>
                          </button>
                        )}
                      </li>
                    </ul>
                  ),
                  grow: 3,
                },
              ]}
              data={data}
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
                  fontWeight: "bold",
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
            />
          </Grid>
        </Grid>
      </div>
      <div className="form-group col-md-12">
        <div className="d-flex justify-content-end">
          <button
            type="button"
            onClick={requestQtyisReveived}
            className={
              detailStatus === 2 ? "btn btn-secondary" : "btn btn-info"
            }
            style={{
              height: "30px",
              paddingTop: "5px",
              marginRight: "10px",
            }}
            data-toggle="tooltip"
            data-placement="Back"
            title="Click to save"
          >
            {/* <i className="fa fa-save"> </i>{" "} */}

            {detailStatus === 2 ? "" : "Submit"}
          </button>
        </div>
      </div>
      
      <React.Fragment>
        <Modal
          show={handleShowFeedbackSlNo}
          onHide={handleCloseFeedbackSlNo}
          backdrop="static"
          keyboard={false}
          size="lg"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => {
              sethandleShowFeedbackSlNo(false);
              // setScanQrCode("");
              // setQrCodeData([]);
              // setTableRowIndex({
              //   id: "",
              //   model: "",
              //   colorid: "",
              //   sizeid: "",
              //   DeliveryQty: "",
              //   tableid: "",
              // });
              // setRfIdCode("");
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                {disburseqty
                  ? "RETURN INTERNAL MOVEMENT QR CODE"
                  : "ADD INTERNAL MOVEMENT QR CODE"}
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label
                      className="col-md-3 control-label required"
                      style={{ color: "blue", fontSize: "13px" }}
                    >
                      QR Code:
                    </label>
                    <div className="col-md-5">
                      <input
                        ref={inputRef}
                        readOnly={
                          parseInt(tableRowIndex.QRCode) == qrCodeData.length
                            ? true
                            : false
                        }
                        autoComplete="off"
                        type="text"
                        style={inputStyle}
                        name="scanQrCodeId"
                        id="scanQrCodeId"
                        value={scanQrCode ? scanQrCode : ""}
                        //ref={register({ required: true })}
                        onChange={(e) => {
                          debugger;
                          setScanQrCode(e.target.value);
                          e.target.value = scanQrCode;
                        }}
                      />
                    </div>
                    <div className="col-md-3 d-md-flex justify-content-md-end">
                      <button
                        id="btnAddNew"
                        className="btn bg-primary text-white"
                        style={{
                          padding: "7px",
                          borderRadius: "4px",
                        }}
                        // isDisabled={
                        //   parseInt(tableRowIndex.DeliveryQty) ==
                        //   qrCodeData.length
                        //     ? true
                        //     : false
                        // }
                        type="button"
                        onClick={handleRowAdd}
                      >
                        <i className="fa fa-plus-circle"></i>Add List
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns2}
                  title="Packing Details"
                  icons={tableIcons}
                  data={qrCodeData}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    paging: false,
                    search: false,
                    toolbar: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                    },
                    rowStyle: {
                      transition: "all 300000ms ease 0s",
                      backgroundColor: "white",
                      color: "black",
                      opacity: "6.2 !important",
                    },
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="primary"
              onClick={saveQrCodeInside}
              style={{ borderRadius: "4px" }}
            >
              {detailStatus === 2 ? "Return Received" : "Save"}
            </Button>

            <Button
              variant="danger"
              onClick={(e) => {
                setScanQrCode("");
                setQrCodeData([]);
                setDisburseQty(len);
                sethandleShowFeedbackSlNo(false);
                setTableRowIndex({
                  id: "",
                  QRCode: "",
                  colorid: "",
                  sizeid: "",
                  DeliveryQty: "",
                  tableid: "",
                });
                setRfIdCode("");
              }}
              style={{ borderRadius: "4px" }}
            >
              Close
            </Button>

            {/* <Button variant="danger" onClick={resetForm}>
                Reset
              </Button> */}
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}

export default SampleDisverseEdit;
