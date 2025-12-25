import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";

function GateUpKillEntry() {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    a: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [seasonOptions, setSeasonOptions] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [sizeOption, setSizeOption] = useState(null);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });
  const [tempData, setTempData] = useState([]);
  const [PrimarySelectData, setPrimarySelectData] = useState([]);
  const [data, setData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [lineValue, setLineValue] = useState(null);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });
  const [company, setCompanyValue] = useState([]);
  const [selectedKillCompany, setSelectedKillCompany] = useState({
    label: "",
    value: "",
  });
  const [floor, setFloor] = useState([]);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [killDate, setKillDate] = useState(null);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const globalValue = useContext(GlobalValue);

  useEffect(() => {
    loadCompany();
    getDate();
  }, []);

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setKillDate(today);
    // setCurrentDate(today);
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
      setCompanyValue(res.data.res);
    });
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setLineValue(null);

    return instance
      .post(`Common/GetCompanyWiseFloow/${encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloor(res.data.res);
      });
  };

  const loadLine = (floorID) => {
    setSelectedLine({ label: "", value: "" });

    var companyid = selectedCompany.value;
    return instance
      .post(
        `MasterLineInfo/get_line_by_floor_company_cascade/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(floorID)}`
      )
      .then((res) => {
        setLineValue(res.data.res);
      });
  };

  const loadBuyerOptions = (company) => {
    instance
      .post(
        `stock_balance_declaration/get_buyer_by_company/${encodeURIComponent(
          company
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (company, value) => {
    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/get_season_by_company_buyer/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeasonOptions(res.data.res));
  };

  const handleChangeSeason = (company, buyerId, seasonId, styleName) => {
    var param1 = company ? company : 0;
    var param2 = buyerId ? buyerId : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = styleName ? styleName : 0;

    instance
      .post(
        `stock_balance_declaration/get_style_by_company_buyer_season/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPoOptionsOnStyleChange = async (styleid, po) => {
    return instance
      .post(
        `stock_balance_declaration/get_po_by_company_buyer_season_style/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(styleid)}/${encodeURIComponent(po)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadColorOptionOnPoStyleChange = async (style, po, color) => {
    var Style = style ? style : 0;
    var Po = po ? po : 0;
    var Color = color ? color : 0;
    return instance
      .post(
        `stock_balance_declaration/get_color_by_company_buyer_season_style_Po/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(Style)}/${encodeURIComponent(
          Po
        )}/${encodeURIComponent(Color)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const loadSize = async (color) => {
    instance
      .post(
        `stock_balance_declaration/get_ppc_size/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          selectedStyle.value
        )}/${encodeURIComponent(selectedPo.label)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };

  const getGateUpKillData = () => {
    var CompanyId = selectedCompany.value;
    var BuyerId = selectedBuyer.value;
    var SeasonId = selectedSeason.value;
    var StyleId = selectedStyle.value;
    var Po = selectedPo.label;
    var Color = selectedColor.label;
    var Size = selectedSize.label;

    if (CompanyId && BuyerId && SeasonId && StyleId && Po && Color && Size) {
      return instance
        .post(
          `sewing_line/get_gateup_kill_production/${encodeURIComponent(
            CompanyId
          )}/${encodeURIComponent(BuyerId)}/${encodeURIComponent(
            SeasonId
          )}/${encodeURIComponent(StyleId)}/${encodeURIComponent(
            Po
          )}/${encodeURIComponent(Color)}/${encodeURIComponent(Size)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);

          if (result) {
            setTempData(result);
          } else {
            toast.error("Data not found");
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  const resetForm = (e) => {
    setSeasonOptions([]);
    setStyleOption([]);
    setPoOption([]);
    setColorOption([]);
    setSizeOption([]);

    setSelectedCompany({ label: "", value: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
    setSelectedColor({ value: "", label: "" });
    setSelectedSize({ value: "", label: "" });
    setIsSubmitDisabled(false);

    setTempData([]);
    setPrimarySelectData([]);
    setData([]);
    setSelectedKillCompany({
      label: "",
      value: "",
    });
    setFloor([]);
    setSelecteFloor({
      label: "",
      value: "",
    });
    setLineValue([]);
    setSelectedLine({
      label: "",
      value: "",
    });
    getDate();
  };

  var columns = [
    {
      title: "company",
      field: "CompanyName",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "line",
      field: "LineName",
    },
    {
      title: "job",
      field: "JobTitle",
    },
    {
      title: "ppc Qty",
      field: "ProductionQty",
    },
    {
      title: "Pre Kill Qty",
      field: "PreviousKillQty",
    },
    {
      title: "Avail Kill Qty",
      field: "AvailableKillQty",
    },
    {
      title: "kill qty",
      field: "KillQty",
      render: (props, olddata) => {
        return (
          <input
            key={props.tableData.RowNo}
            type="number"
            style={inputStyle}
            // defaultValue={props.KillQty || ""}
            value={props.KillQty || ""}
            onChange={(e) => {
              if (
                parseInt(e.target.value) >
                  parseInt(
                    props.AvailableKillQty ? props.AvailableKillQty : 0
                  ) ||
                parseInt(e.target.value) < 0
              ) {
                props.KillQty = 0;
                e.target.value = 0;

                setData((data) => [...data]);

                toast.error(
                  "Kill quantity cannot be more than total PPC quantity"
                );
              } else {
                props.KillQty = parseInt(e.target.value);
                setData((data) => [...data]);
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
      title: "DESTINATION",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DeliveryPlace",
      field: "DeliveryPlace",
    },
  ];

  var GateKillColumns = [
    {
      title: "company",
      field: "CompanyName",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "line",
      field: "LineName",
    },
    {
      title: "job",
      field: "JobTitle",
    },
    {
      title: "kill qty",
      field: "KillQty",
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
      title: "DESTINATION",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DeliveryPlace",
      field: "DeliveryPlace",
    },
  ];

  const handleSelectChange = (row) => {
    setPrimarySelectData([...row]);
  };

  const handleRowAdd = () => {
    var addListData = [],
      notAddListData = [],
      vAlreadyAdded = 0,
      vDetailsDataNotFound = 0,
      vExistDataCheck = 0;

    if (PrimarySelectData.length > 0) {
      tempData.map((psd) => {
        if (psd.tableData.checked && parseInt(psd.KillQty) > 0) {
          vExistDataCheck = 0;

          data.map((e) => {
            if (
              e.Po == psd.Po &&
              e.Color == psd.Color &&
              e.Size == psd.Size &&
              e.LineId == psd.LineId &&
              e.jobid == psd.jobid &&
              e.ShipDate == psd.ShipDate &&
              e.BuyDate == psd.BuyDate &&
              e.DestinationPlace == psd.DestinationPlace &&
              e.DeliveryPlace == psd.DeliveryPlace &&
              e.ProtoNo == psd.ItemNumber
            ) {
              vExistDataCheck = 1;
              vAlreadyAdded = 1;
            }
          });

          if (vExistDataCheck == 0) {
            addListData.push(psd);
          } else {
            notAddListData.push(psd);
          }
        } else {
          notAddListData.push(psd);
        }
      });
      setTempData((tempData) => [...notAddListData]);

      if (addListData.length > 0) {
        setData([...data, ...addListData]);
      } else {
        vDetailsDataNotFound = 1;
      }

      if (vAlreadyAdded === 1) {
        toast.dark(`Selected data already added`);
      } else if (vDetailsDataNotFound === 1) {
        toast.error(`Details data not found...`);
      }
    } else {
      toast.error(`Details data not found...`);
    }
  };

  const postAllData = () => {
    var DetailArray = [];

    data.forEach((elem) => {
      DetailArray.push({
        id: 0,
        companyid: elem.CompanyId,
        po: elem.Po,
        color: elem.Color,
        size: elem.Size,
        lineid: elem.LineId,
        jobid: elem.jobid,
        shipdate: elem.ShipDate ? elem.ShipDate : "",
        buydate: elem.BuyDate ? elem.BuyDate : "",
        destinationplace: elem.DestinationPlace ? elem.DestinationPlace : "",
        deliveryplace: elem.DeliveryPlace ? elem.DeliveryPlace : "",
        protono: elem.ProtoNo ? elem.ProtoNo : "",
        itemnumber: elem.ItemNumber ? elem.ItemNumber : "",
        setcode: elem.SetCode ? elem.SetCode : "",
        killqty: elem.KillQty,
        active: 1,
        ssogno: 0,
      });
    });

    const masterData = {};
    masterData.id = 0;
    masterData.CompanyId = selectedCompany.value;
    masterData.BuyerId = selectedBuyer.value;
    masterData.SeasonId = selectedSeason.value;
    masterData.StyleId = selectedStyle.value;
    masterData.Po = selectedPo.label;
    masterData.Color = selectedColor.label;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.killcompanyid = selectedKillCompany.value;
    masterData.killfloorid = selectedFloor.value;
    masterData.killlineid = selectedLine.value.toString();
    masterData.killdate = killDate;

    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (selectedKillCompany.value && selectedFloor.value && killDate) {
      if (DetailArray.length > 0) {
        instance
          .post("sewing_line/AddUpdateGateUpKillMaster", JSON.stringify(master))
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              // instance.post(
              //   `sewing_line/Ppc_Missing_Getup_Kill_Send_To_Kafka/${encodeURIComponent(
              //     vMasterId
              //   )}`
              // );
              setTimeout(function () {
                resetForm();
                // backToList();
              }, 1000);
            } else {
              setIsSubmitDisabled(false);
              toast.error(`Data not saved`);
            }
          });
      } else {
        setIsSubmitDisabled(false);
        setIsSubmitDisabled(false);
        toast.error(`Details data not found`);
      }
    } else {
      setIsSubmitDisabled(false);
      toast.error(`Please select all reqired filed`);
    }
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
              {/* Company  */}
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Company:</label>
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
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });

                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });

                            setSeasonOptions([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setPoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ value: "", label: "" });
                            setTempData([]);
                            setPrimarySelectData([]);
                            setData([]);
                            setIsSubmitDisabled(false);

                            loadBuyerOptions(e.value);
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
              {/* Buyer */}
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

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setSeasonOptions([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setPoOption([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSizeOption([]);
                            setSelectedSize({ value: "", label: "" });
                            setTempData([]);
                            setPrimarySelectData([]);
                            setData([]);
                            setIsSubmitDisabled(false);

                            handleChangeBuyer(selectedCompany.value, e.value);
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
              {/* Season  */}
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
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOptions}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setPoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ value: "", label: "" });
                              setTempData([]);
                              setPrimarySelectData([]);
                              setData([]);
                              setIsSubmitDisabled(false);

                              handleChangeSeason(
                                selectedCompany.value,
                                selectedBuyer.value,
                                e.value,
                                0
                              );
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
              {/* Style  */}
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style :
                    </label>
                    <div className="col-md-7 ">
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
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedPo({ label: "", value: "" });
                              setPoOption([]);
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSizeOption([]);
                              setSelectedSize({ value: "", label: "" });
                              setTempData([]);
                              setPrimarySelectData([]);
                              setData([]);
                              setIsSubmitDisabled(false);

                              loadPoOptionsOnStyleChange(e.value, 0);
                              loadColorOptionOnPoStyleChange(e.value, 0, 0);
                            }}
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                handleChangeSeason(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  e
                                );
                              }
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
                    <label className="control-label required">PO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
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
                              (val.label, val.value),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),

                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),
                              setSizeOption([]),
                              setSelectedSize({ value: "", label: "" }),
                              setTempData([]),
                              setPrimarySelectData([]),
                              setData([]),
                              setIsSubmitDisabled(false),

                              loadColorOptionOnPoStyleChange(
                                selectedStyle.value,
                                val.label,
                                0
                              )
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPoOptionsOnStyleChange(
                                selectedStyle.value,
                                e
                              );
                            }
                          }}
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              }),

                              setSizeOption([]),
                              setSelectedSize({ value: "", label: "" }),
                              setTempData([]),
                              setPrimarySelectData([]),
                              setData([]),
                              setIsSubmitDisabled(false),

                              loadSize(val.label)
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadColorOptionOnPoStyleChange(
                                selectedStyle.value,
                                selectedPo.label,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedColor.label,
                            value: selectedColor.label,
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
                    <label className="control-label required">Size:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="PO"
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
                          getOptionValue={(e) => e.label}
                          options={sizeOption}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedSize({
                                label: val.label,
                                value: val.label,
                              }),
                              setTempData([]),
                              setPrimarySelectData([]),
                              setIsSubmitDisabled(false)
                            )
                          }
                          value={{
                            label: selectedSize.label,
                            value: selectedSize.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={getGateUpKillData}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
            <div className="form-row">
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    title="PRODUCTION DETAILS"
                    onSelectionChange={handleSelectChange}
                    columns={columns}
                    data={tempData}
                    icons={tableIcons}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: true,
                      showTitle: true,
                      toolbar: true,
                      search: true,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        // <--- ADD THIS AND IT WILL WORK
                        height: 10,
                        width: 10,
                        fontSize: "11px",
                        overflow: "hidden",
                        textAlign: "left",
                        textTransform: "uppercase",
                        paddingTop: "2px",
                        paddingBottom: "2px",
                      },
                      cellStyle: {
                        backgroundColor: "white",
                        color: "black",
                        height: "15px",
                        padding: "1px",
                        textAlign: "left",
                        paddingLeft: "15px",
                      },
                      rowStyle: {
                        fontSize: "12px",
                        border: "none",
                        height: "10px",
                        padding: "1px",
                      },
                      width: "600px",
                      maxBodyHeight: "300px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div
                  className="pull-right"
                  style={{ marginRight: "1.5em", borderRadius: "4px" }}
                >
                  <button
                    style={{
                      borderRadius: "4px",
                      borderStyle: "solid 5px",
                    }}
                    className="btn btn-info"
                    onClick={handleRowAdd}
                  >
                    <i
                      className="fa fa-plus-circle"
                      style={{ color: "yellow" }}
                    ></i>
                    Add To List
                  </button>
                </div>
              </div>
            </div>
            {data.length > 0 && (
              <>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={GateKillColumns}
                      data={data}
                      icons={tableIcons}
                      style={{
                        whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                      }}
                      options={{
                        selection: false,
                        showTitle: false,
                        toolbar: false,
                        search: false,
                        paging: false,

                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          // <--- ADD THIS AND IT WILL WORK
                          height: 10,
                          width: 10,
                          fontSize: "11px",
                          overflow: "hidden",
                          textAlign: "left",
                          textTransform: "uppercase",
                          paddingTop: "2px",
                          paddingBottom: "2px",
                        },
                        cellStyle: {
                          backgroundColor: "white",
                          color: "black",
                          height: "15px",
                          padding: "1px",
                          textAlign: "left",
                          paddingLeft: "15px",
                        },
                        rowStyle: {
                          fontSize: "12px",
                          border: "none",
                          height: "10px",
                          padding: "1px",
                        },
                        width: "600px",
                        maxBodyHeight: "300px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </Grid>
                </Grid>
                <div className="form-row pt-4">
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Kill Date:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <input
                          type="date"
                          style={inputStyle}
                          name="killDate"
                          id="killDate"
                          defaultValue={killDate}
                          onChange={(e) => {
                            setKillDate(e.target.value);
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Assi. Company:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          control={control}
                          name="styleId"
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
                              options={company ? company : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedLine({ label: "", value: "" }),
                                  setSelecteFloor({ label: "", value: "" }),
                                  setFloor([]),
                                  loadFloor(val.value),
                                  setSelectedKillCompany({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedKillCompany.label,
                                value: selectedKillCompany.value,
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
                          Assign Floor:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          control={control}
                          name="styleId"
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
                              options={floor ? floor : []}
                              onChange={(val) => {
                                onChange(
                                  loadLine(val.value),
                                  (val.value, val.label),
                                  setSelecteFloor({
                                    label: val.label,
                                    value: val.value,
                                  })
                                );
                              }}
                              value={{
                                label: selectedFloor.label,
                                value: selectedFloor.value,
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
                        <label className="control-label">Assign Line:</label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          control={control}
                          name="styleId"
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
                              options={lineValue ? lineValue : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedLine({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedLine.label,
                                value: selectedLine.value,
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
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-primary"
                        onClick={(e) => {
                          setIsSubmitDisabled(true);
                          postAllData();
                        }}
                        disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default GateUpKillEntry;
