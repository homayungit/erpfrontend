import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import { element } from "prop-types";

function PoTransfer() {
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [poData, setPoData] = useState([]);
  const [poDetailsData, setPoDetailsData] = useState([]);
  const [poTableId, setPoTableId] = useState([]);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [transferSeasonOption, setTransferSeasonOption] = useState([]);
  const [selectedTransferSeason, setSelectedTransferSeason] = useState({
    label: "",
    value: "",
  });
  const [transferPoOption, setTransferPoOption] = useState([]);
  const [selectedTransferPo, setSelectedTransferPo] = useState({
    label: "",
    value: "",
  });
  const [totalBalance, setTotalBalance] = useState(0);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyle1 = {
    width: "80%",
    height: "30px",
    border: "1px solid green",
    borderRadius: "4px",
    color: "black",
    backgroundColor: "white",
    // marginRight: "10px",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadCompany();
    loadBuyerOptions();
  }, []);

  const AddNew = () => {
    history.push("/finishing/po-transfer-order-create");
  };

  const loadCompany = () => {
    instance
      .post(`Common/GetDropDownCompany`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_buyer_poly_rpt")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(
        `PolyPackCommon/get_ppc_season_poly_rpt/${encodeURIComponent(buyer)}`
      )
      .then((res) => {
        setSeason(res.data.res);
      });
  };

  const handleChangeSeason = (value) => {
    var buyer = selectedBuyer.value;
    instance
      .post(
        `PolyPackCommon/get_ppc_style_poly_rpt/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `PoTransfer/get_po_no_for_order/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });

    instance
      .post(
        `PoTransfer/get_transfer_season/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param3)}`
      )
      .then((res) => {
        setTransferSeasonOption(res.data.res);
      });
  };

  const loadTransferPo = (buyerId, seasonId, styleId, po, transferPo) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;
    var param5 = transferPo ? transferPo : 0;

    instance
      .post(
        `PoTransfer/get_transfer_po/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}/${encodeURIComponent(param5)}`
      )
      .then((res) => setTransferPoOption(res.data.res));
  };

  const loadTransferPoDetailsData = (transferPo) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedTransferSeason.value;
    var styleId = selectedStyle.value;

    instance
      .post(
        `PoTransfer/get_transfer_po_detais/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(transferPo)}`
      )
      .then((res) => setPoData(JSON.parse(res.data.res)));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const getPoTransferData = () => {
    console.log(poDetailsData);

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var po = selectedPo.label ? selectedPo.label : "0";
    var TransferPo = selectedTransferPo.label;
    var TransferSeason = selectedTransferSeason.value;
    var TransferCompany = selectedCompany.value;
    var TransferFloor = selectedFloor.label;
    var color;
    var size;

    poDetailsData.map((element) => {
      if (element.tableData.checked == true) {
        color = element.Color;
        size = element.Size;
      }
    });

    if (
      buyerId &&
      seasonId &&
      styleId &&
      TransferSeason &&
      TransferPo &&
      TransferCompany &&
      TransferFloor
    ) {
      if (color && size) {
        setTotalBalance(0);
        setData([]);
        instance
          .post(
            `PoTransfer/get_po_transfer_data/${encodeURIComponent(
              buyerId
            )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
              styleId
            )}/${encodeURIComponent(po)}/${encodeURIComponent(
              TransferPo
            )}/${encodeURIComponent(color)}/${encodeURIComponent(size)}`
          )
          .then((res) => {
            var Result = res.data.res;

            if (Result == null) {
              toast.error(`Data not found!!!`);
            } else {
              setData(JSON.parse(Result));
            }
          });
      } else {
        toast.error(`Details data not found`);
      }
    } else {
      toast.error("Please Selected All the Required Fields");
    }
  };

  var poTransferColumns = [
    {
      title: "BUYER",
      field: "BuyerName",
    },
    {
      title: "SEASON",
      field: "SeasonName",
    },
    {
      title: "STYLE",
      field: "StyleName",
    },
    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    // {
    //   title: "STATUS",
    //   field: "Status",
    // },
  ];

  var columns = [
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "FLOOR",
      field: "FloorName",
    },
    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "TOTAL QTY",
      field: "TotalPolyQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            borderRadius: "4px",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalPolyQty}
        </div>
      ),
    },
    {
      title: "FULL POLY QTY",
      field: "FullPolyQty",
      render: (rowData) => (
        <div
          style={{
            color: "#4e4ed5",
            fontSize: "18px",
            fontWeight: "Bold",
            borderRadius: "4px",
            backgroundColor: "rgb(37 216 231)",
          }}
        >
          {rowData.FullPolyQty}
        </div>
      ),
    },
    {
      title: "ACCESSORIES FULL POLY QTY",
      field: "WithoutAccessoriesPolyQty",
      render: (rowData) => (
        <div
          style={{
            color: "#4e4ed5",
            fontSize: "18px",
            fontWeight: "Bold",
            borderRadius: "4px",
            backgroundColor: "rgb(37 216 231)",
          }}
        >
          {rowData.WithoutAccessoriesPolyQty}
        </div>
      ),
    },
    {
      title: "AVAILABLE QTY",
      field: "AvailableTransferQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            borderRadius: "4px",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.AvailableTransferQty}
        </div>
      ),
    },
    {
      title: "FULL POLY TRANSFER QTY",
      field: "FullPolyTransferQty",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            value={props.FullPolyTransferQty ? props.FullPolyTransferQty : ""}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (parseInt(value) > parseInt(props.FullPolyQty)) {
                e.target.value = 0;
                props.FullPolyTransferQty = 0;
                setData((data) => [...data]);

                toast.error(
                  "PO transfer quantity cannot be more than total full poly quantity"
                );
              } else {
                if (
                  parseInt(value) +
                    parseInt(
                      props.AccessoriesTransferQty
                        ? props.AccessoriesTransferQty
                        : 0
                    ) >
                  parseInt(props.AvailableTransferQty)
                ) {
                  e.target.value = 0;
                  props.FullPolyTransferQty = 0;
                  setData((data) => [...data]);

                  toast.info(
                    "PO transfer quantity cannot be more than available quantity"
                  );
                } else {
                  props.FullPolyTransferQty = parseInt(value);
                  setData((data) => [...data]);

                  //Calculation total transfer quantity
                  var total = 0;
                  data.forEach((e) => {
                    if (e.tableData.checked) {
                      total =
                        parseInt(total) +
                        parseInt(
                          e.FullPolyTransferQty ? e.FullPolyTransferQty : 0
                        ) +
                        parseInt(
                          e.AccessoriesTransferQty
                            ? e.AccessoriesTransferQty
                            : 0
                        );
                    }
                  });
                  setTotalBalance(parseInt(total));
                }
              }
            }}
          />
        );
      },
    },
    {
      title: "ACCESSORIES FULL POLY TRANS QTY",
      field: "AccessoriesTransferQty",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            value={
              props.AccessoriesTransferQty ? props.AccessoriesTransferQty : ""
            }
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (parseInt(value) > parseInt(props.WithoutAccessoriesPolyQty)) {
                e.target.value = 0;
                props.AccessoriesTransferQty = 0;
                setData((data) => [...data]);

                toast.error(
                  "PO transfer quantity cannot be more than total accessories poly quantity"
                );
              } else {
                if (
                  parseInt(value) +
                    parseInt(
                      props.FullPolyTransferQty ? props.FullPolyTransferQty : 0
                    ) >
                  parseInt(props.AvailableTransferQty)
                ) {
                  e.target.value = 0;
                  props.AccessoriesTransferQty = 0;
                  setData((data) => [...data]);

                  toast.info(
                    "PO transfer quantity cannot be more than available quantity"
                  );
                } else {
                  props.AccessoriesTransferQty = parseInt(value);
                  setData((data) => [...data]);

                  //Calculation total transfer quantity
                  var total = 0;
                  data.forEach((e) => {
                    if (e.tableData.checked) {
                      total =
                        parseInt(total) +
                        parseInt(
                          e.FullPolyTransferQty ? e.FullPolyTransferQty : 0
                        ) +
                        parseInt(
                          e.AccessoriesTransferQty
                            ? e.AccessoriesTransferQty
                            : 0
                        );
                    }
                  });
                  setTotalBalance(parseInt(total));
                }
              }
            }}
          />
        );
      },
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const handleSelectChangePo = (row) => {
    if (row.length > 0) {
      var id = row[0].tableData.id;
      row.forEach((e) => {
        if (e.tableData.id == id && e.tableData.checked == true) {
          e.tableData.checked = true;
        } else {
          e.tableData.checked = false;
        }
      });
    }
    setPoDetailsData([...row]);
    setData([]);
  };

  const handleSelectChange = (row) => {
    var total = 0;
    row.forEach((e) => {
      total =
        parseInt(total) +
        parseInt(e.FullPolyTransferQty ? e.FullPolyTransferQty : 0) +
        parseInt(e.AccessoriesTransferQty ? e.AccessoriesTransferQty : 0);
    });
    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  const resetForm = (e) => {
    setSeason([]);
    setStyleOption([]);
    setPoOption([]);
    setTransferPoOption([]);
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
    setSelectedTransferPo({ value: "", label: "" });
    setData([]);
    setDetailData([]);
    setTotalBalance(0);
    setPoData([]);
    setPoDetailsData([]);
    setTransferSeasonOption([]);
    setSelectedTransferSeason({ value: "", label: "" });
    setSelectedCompany({ value: "", label: "" });
    setFloorOption([]);
    setSelectedFloor({ value: "", label: "" });
  };

  const resetForSubmit = (e) => {
    setData([]);
    setTotalBalance(0);
  };

  const postAllData = async () => {
    debugger;
    var DetailArray = [];

    data.forEach((data) => {
      if (
        data.tableData.checked &&
        (parseInt(data.FullPolyTransferQty) > 0 ||
          parseInt(data.AccessoriesTransferQty) > 0)
      ) {
        DetailArray.push({
          id: 0,
          polymasterid: 0,
          polydetailsid: 0,
          companyid: data.CompanyId,
          floorname: data.FloorName,
          buyerid: selectedBuyer.value,
          seasonid: selectedSeason.value,
          styleid: selectedStyle.value,
          stylename: selectedStyle.label,
          po: data.PoNo,
          color: data.Color,
          size: data.Size,
          // new code
          polystatus: data.PolyStatus,
          fullpolydate: data.FullPolyDate ? data.FullPolyDate : null,
          // end new code
          shipdate: data.ShipDate ? data.ShipDate : null,
          buydate: data.BuyDate ? data.BuyDate : null,
          setcode: data.SetCode ? data.SetCode : null,
          destinationplace: data.DestinationPlace
            ? data.DestinationPlace
            : null,
          deliveryplace: data.DeliveryPlace ? data.DeliveryPlace : null,
          protono: data.ProtoNo ? data.ProtoNo : null,
          itemnumber: data.ItemNumber ? data.ItemNumber : null,
          transferqty: data.FullPolyTransferQty,
          accessoriestransferqty: data.AccessoriesTransferQty,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    if (DetailArray.length > 0) {
      var masterData = {};
      masterData.polymasterid = 0;
      masterData.polydetailsid = 0;
      masterData.potransfersbuyerid = poDetailsData[0].BuyerId;
      masterData.potransfersseasonid = poDetailsData[0].SeasonId;
      masterData.potransfersstyleid = poDetailsData[0].Styleid;
      masterData.potransfersstylename = poDetailsData[0].StyleName;
      masterData.potransferspono = poDetailsData[0].PoNo;
      masterData.potransferscolor = poDetailsData[0].Color;
      masterData.potransferssize = poDetailsData[0].Size;
      // new code
      masterData.potransferpolystatus = poDetailsData[0].PolyStatus
        ? poDetailsData[0].PolyStatus
        : null;
      masterData.potransferfullpolydate = poDetailsData[0].FullPolyDate
        ? poDetailsData[0].FullPolyDate
        : null;
      // end new code
      masterData.potransfershipdate = poDetailsData[0].ShipDate
        ? poDetailsData[0].ShipDate
        : null;
      masterData.potransferbuydate = poDetailsData[0].BuyDate
        ? poDetailsData[0].BuyDate
        : null;
      masterData.potransfersetcode = poDetailsData[0].SetCode
        ? poDetailsData[0].SetCode
        : null;
      masterData.potransferdestinationplace = poDetailsData[0].DestinationPlace
        ? poDetailsData[0].DestinationPlace
        : null;
      masterData.potransferdeliveryplace = poDetailsData[0].DeliveryPlace
        ? poDetailsData[0].DeliveryPlace
        : null;
      masterData.potransferprotono = poDetailsData[0].ProtoNo
        ? poDetailsData[0].ProtoNo
        : null;
      masterData.potransferitemnumber = poDetailsData[0].ItemNumber
        ? poDetailsData[0].ItemNumber
        : null;
      masterData.transfercompanyid = selectedCompany.value;
      masterData.transferfloorname = selectedFloor.label;
      masterData.totaltransferqty = totalBalance;
      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.detaildata = DetailArray;

      const master = { ...masterData, ...globalValue };

      await instance
        .post("PoTransfer/Fin_Po_Transfer_Insert", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);
            setTimeout(function () {
              resetForSubmit();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Details data not found`);
      setIsSubmitDisabled(true);
    }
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
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeason([]);
                            setStyleOption([]);
                            setPoOption([]);
                            setTransferPoOption([]);
                            setTransferSeasonOption([]);
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
                            setSelectedPo({ value: "", label: "" });
                            setSelectedTransferPo({ value: "", label: "" });
                            setSelectedTransferSeason({ value: "", label: "" });
                            setData([]);
                            setTotalBalance(0);
                            setIsSubmitDisabled(false);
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
                      Season :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={season}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyleOption([]);
                              setPoOption([]);
                              setTransferPoOption([]);
                              setTransferSeasonOption([]);
                              setSelectedStyle({ value: "", label: "" });
                              setSelectedPo({ value: "", label: "" });
                              setSelectedTransferPo({ value: "", label: "" });
                              setSelectedTransferSeason({
                                value: "",
                                label: "",
                              });
                              setData([]);
                              setTotalBalance(0);
                              setIsSubmitDisabled(false);
                              handleChangeSeason(e.value);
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
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            onChange={(e) => {
                              onChange(e.label);
                              setPoOption([]);
                              setTransferSeasonOption([]);
                              setTransferPoOption([]);
                              setSelectedPo({ value: "", label: "" });
                              setSelectedTransferSeason({
                                value: "",
                                label: "",
                              });
                              setSelectedTransferPo({ value: "", label: "" });
                              setData([]);
                              setTotalBalance(0);
                              setIsSubmitDisabled(false);

                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e.value,
                                0
                              );
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="po"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setData([]),
                              setTotalBalance(0),
                              setSelectedTransferPo([]),
                              setSelectedTransferPo({ value: "", label: "" }),
                              setIsSubmitDisabled(false),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              loadTransferPo(
                                selectedBuyer.value,
                                selectedTransferSeason.value,
                                selectedStyle.value,
                                val.label,
                                0
                              )
                            )
                          }
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Transfer Season:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="po"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                          options={
                            transferSeasonOption ? transferSeasonOption : []
                          }
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setData([]),
                              setTotalBalance(0),
                              setTransferPoOption([]),
                              setSelectedTransferPo({
                                label: "",
                                value: "",
                              }),
                              setIsSubmitDisabled(false),
                              loadTransferPo(
                                selectedBuyer.value,
                                val.value,
                                selectedStyle.value,
                                selectedPo.label,
                                0
                              ),
                              setSelectedTransferSeason({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedTransferSeason.label,
                            value: selectedTransferSeason.value,
                          }}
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
                    <label className="control-label required">
                      Transfer PO No:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="po"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                          options={transferPoOption ? transferPoOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setData([]),
                              setPoData([]),
                              setTotalBalance(0),
                              loadTransferPoDetailsData(val.label),
                              setSelectedTransferPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setIsSubmitDisabled(false)
                            )
                          }
                          value={{
                            label: selectedTransferPo.label,
                            value: selectedTransferPo.value,
                          }}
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
                    <label className="control-label required">
                      Trans. Company:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadFloor(e.label);

                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            setFloorOption([]);
                            setSelectedFloor({ label: "", value: "" });
                            setIsSubmitDisabled(false);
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Transfer Floor:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });
                            setIsSubmitDisabled(false);
                          }}
                          value={{
                            value: selectedFloor.value,
                            label: selectedFloor.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              {data.length > 0 ? (
                <div className="form-group col-md-3 bg-info p-2">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label
                        className="control-label"
                        style={{ color: "white" }}
                      >
                        Total Transfer Quantity:
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        value={totalBalance}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="form-group col-md-3"></div>
              )}
              <div
                className="form-group col-md-9 justify-content-end"
                style={{ paddingRight: "18px" }}
              >
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => getPoTransferData()}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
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
            <div className="form-row mt-3">
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="INCREMENT DETAILS"
                    onSelectionChange={handleSelectChangePo}
                    columns={poTransferColumns}
                    data={poData}
                    icons={tableIcons}
                    style={{
                      // whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: true,
                      showTitle: false,
                      toolbar: false,
                      toolbar: true,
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
                        fontSize: "11px",
                        overflow: "hidden",
                        textAlign: "center",
                        position: "sticky",
                        paddingTop: "3px",
                        paddingBottom: "3px",
                      },

                      cellStyle: {
                        backgroundColor: "white",
                        color: "black",
                        height: "15px",
                        padding: "1px",
                        textAlign: "center",
                      },
                      rowStyle: {
                        fontSize: "12px",
                        border: "none",
                        height: "10px",
                        padding: "1px",
                      },
                      width: "600px",
                      maxBodyHeight: "200px",
                      minBodyHeight: "200px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
              {/* )} */}
            </div>
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="DECREMENT DETAILS"
                onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: true,
                  showTitle: false,
                  toolbar: true,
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
                    fontSize: "11px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                    paddingTop: "3px",
                    paddingBottom: "3px",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "12px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "220px",
                  minBodyHeight: "220px",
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
                  onClick={(e) => {
                    setIsSubmitDisabled(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default PoTransfer;
