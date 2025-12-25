import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
// require("./styles2.css");

function CreateClosingAndStockBalanceDeclaration() {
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
    width: "100%",
    height: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    ":focus": {
      border: "1px solid rgb(179, 219, 255)",
    },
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

  const [seasonData, setSeasonData] = useState([]);
  const [styleData, setStyleData] = useState([]);
  const [poData, setPoData] = useState([]);

  const [tableShow, setTableShow] = useState(true);

  const [poWiseOrder, setPoWiseOrder] = useState();
  const [poWiseCutting, setPoWiseCutting] = useState();
  const [poWiseProduction, setPoWiseProduction] = useState();
  const [poWiseShipout, setPoWiseShipout] = useState();
  const [poWiseBalance, setPoWiseBalance] = useState();
  const [poWiseAvailableStock, setPoWiseAvailableStock] = useState();

  const [manualOrder, setManualOrder] = useState(0);
  const [manualCutting, setManualCutting] = useState(0);
  const [manualProduction, setManualProduction] = useState(0);
  const [manualShipout, setManualShipout] = useState(0);
  const [manualBalance, setManualBalance] = useState(0);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const globalValue = useContext(GlobalValue);

  useEffect(() => {
    loadCompany();
    // loadBuyerOptions();
  }, []);

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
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

  //   const handleChangeSeason = (season) => {
  //     var buyer = selectedBuyer.value;
  //     var season = season;
  //     instance
  //       .post(`Common/getStyleBuyerSeason/${buyer}/${season}`)
  //       .then((res) => setStyleOption(res.data.res));
  //   };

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
  const loadPoStatus = async (po) => {
    var Po = po ? po : 0;
    debugger;
    return instance
      .post(`Common/get_po_closing_status/${encodeURIComponent(Po)}`)
      .then((res) => {
        if (!res.data.res) {
          return;
        } else if (res.data.res[0].value == 1) {
          toast.error("This po is already closed...");
        }

        //  else {
        //   toast.success("This po is not closed...");
        // }
        //setPoStatusOption(res.data.res);
      });
  };

  const loadData = () => {
    debugger;
    setPoWiseOrder(0);
    setPoWiseCutting(0);
    setPoWiseProduction(0);
    setPoWiseShipout(0);
    setPoWiseBalance(0);
    setPoWiseAvailableStock(0);

    setManualOrder(0);
    setManualCutting(0);
    setManualProduction(0);
    setManualShipout(0);
    setManualBalance(0);
    // setTableShow(false);
    const companyid = selectedCompany.value ? selectedCompany.value : 0;
    const buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    const seasonid = selectedSeason.value ? selectedSeason.value : 0;
    const styleid = selectedStyle.value ? selectedStyle.value : 0;
    const po = selectedPo.label ? selectedPo.label : 0;
    const color = selectedColor.label ? selectedColor.label : 0;

    var result1;
    var result2;
    var result3;

    if (companyid && buyerid && seasonid && styleid && po && color) {
      instance
        .post(
          `stock_balance_declaration/get_season_wise_summary/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          result1 = JSON.parse(res.data.res);
          console.log("Season", res.data.res);

          if (result1) {
            setSeasonData(result1);
          } else {
            // toast.error("No Data Found!!!");
          }
        });
      instance
        .post(
          `stock_balance_declaration/get_style_wise_summary/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          result2 = JSON.parse(res.data.res);
          console.log("Style", res.data.res);
          if (result2) {
            setStyleData(result2);
          } else {
            // toast.error("No Data Found!!!");
          }
        });

      instance
        .post(
          `stock_balance_declaration/get_po_wise_summary/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          debugger;
          result3 = JSON.parse(res.data.res);

          if (result3) {
            // setTableShow(true);
            setPoData(result3);
          } else {
            // toast.error("No Data Found!!!");
          }

          if (!result1 && !result2 && !result3) {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const resetForm = (e) => {
    setCompanyOption(null);
    setSelectedCompany({ label: "", value: "" });
    setPoWiseOrder(0);
    setPoWiseCutting(0);
    setPoWiseProduction(0);
    setPoWiseShipout(0);
    setPoWiseBalance(0);
    setPoWiseAvailableStock(0);

    setManualOrder(0);
    setManualCutting(0);
    setManualProduction(0);
    setManualShipout(0);
    setManualBalance(0);

    // setTableShow(false);
    setSeasonData([]);
    setStyleData([]);
    setPoData([]);

    setBuyerOption([]);
    setSeasonOptions([]);
    setStyleOption([]);
    setPoOption([]);
    setColorOption([]);

    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
    setSelectedColor({ value: "", label: "" });
    loadCompany();
    // loadBuyerOptions();
  };

  const handleSelectChange = (row) => {
    let warningCount = 0;
    setIsSubmitDisabled(false);
    setPoWiseOrder(0);
    setPoWiseCutting(0);
    setPoWiseProduction(0);
    setPoWiseShipout(0);
    setPoWiseBalance(0);
    setPoWiseAvailableStock(0);

    let TotalOrderQty = 0;
    let TotalCuttingQty = 0;
    let TotalProductionQty = 0;
    let TotalShipOutQty = 0;
    let TotalBalanceQty = 0;
    let TotalAvailableStockQty = 0;

    poData.forEach((e) => {
      if (e.tableData.checked == true) {
        // if (parseInt(e.ProductionQty) === parseInt(e.IssueQty)) {
        if (parseInt(e.WIP) >= 0) {
          var ordrStrngToNmbr = e.OrderQty;
          ordrStrngToNmbr = ordrStrngToNmbr.replace(/\,/g, "");

          var ctngStrngToNmbr = e.CuttingQty;
          ctngStrngToNmbr = ctngStrngToNmbr.replace(/\,/g, "");

          var prodStrngToNmbr = e.ProductionQty;
          prodStrngToNmbr = prodStrngToNmbr.replace(/\,/g, "");

          var shipStrngToNmbr = e.ShipOut;
          shipStrngToNmbr = shipStrngToNmbr.replace(/\,/g, "");

          var blncStrngToNmbr = e.BalanceQty;
          blncStrngToNmbr = blncStrngToNmbr.replace(/\,/g, "");

          var availabeStockStrngToNmbr = e.AvailableStockQty;
          // availabeStockStrngToNmbr = availabeStockStrngToNmbr.replace(/\,/g, "");

          TotalOrderQty =
            parseInt(TotalOrderQty) +
            parseInt(ordrStrngToNmbr ? ordrStrngToNmbr : 0);

          TotalCuttingQty =
            parseInt(TotalCuttingQty) +
            parseInt(ctngStrngToNmbr ? ctngStrngToNmbr : 0);

          TotalProductionQty =
            parseInt(TotalProductionQty) +
            parseInt(prodStrngToNmbr ? prodStrngToNmbr : 0);

          TotalShipOutQty =
            parseInt(TotalShipOutQty) +
            parseInt(shipStrngToNmbr ? shipStrngToNmbr : 0);

          TotalBalanceQty =
            parseInt(TotalBalanceQty) +
            parseInt(blncStrngToNmbr ? blncStrngToNmbr : 0);

          TotalAvailableStockQty =
            parseInt(TotalAvailableStockQty) +
            parseInt(availabeStockStrngToNmbr ? availabeStockStrngToNmbr : 0);
        } else {
          e.tableData.checked = false;
          warningCount += 1;
        }
      }
    });
    setPoData((poData) => [...poData]);
    if (warningCount > 0) {
      toast.warning(`Production Qty should be equal to Issue Qty`);
    }
    warningCount = 0;
    setPoWiseOrder(TotalOrderQty);
    setPoWiseCutting(TotalCuttingQty);
    setPoWiseProduction(TotalProductionQty);
    setPoWiseShipout(TotalShipOutQty);
    setPoWiseBalance(TotalBalanceQty);
    setPoWiseAvailableStock(TotalAvailableStockQty);
  };

  var columns = [
    {
      title: "STYLE",
      field: "Style",
    },
    {
      title: "PO",
      field: "Po",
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
      title: "ORDER QTY",
      field: "OrderQty",
    },
    {
      title: "CUTTING QTY",
      field: "CuttingQty",
    },
    {
      title: "ISSUE QTY",
      field: "IssueQty",
    },
    {
      title: "PRODUCTION QTY",
      field: "ProductionQty",
    },
    {
      title: "WIP QTY",
      field: "WIP",
      cellStyle: (e, rowData) => {
        if (rowData.WIP < 0) {
          return { color: "red" };
        } else {
          return { color: "green" };
        }
      },
    },

    {
      title: "SHIPOUT QTY",
      field: "ShipOut",
    },
    {
      title: "BALANCE QTY",
      field: "BalanceQty",
    },
    {
      title: "EDIT BALANCE QTY",
      field: "EditBalanceQty",
      // width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            defaultValue={props.EditBalanceQty}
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

              props.EditBalanceQty = parseInt(value);
              props.AvailableStockQty =
                parseInt(value) -
                (parseInt(props.FinishingKill) +
                  parseInt(props.Gift) +
                  parseInt(props.Sample));
              setPoData((poData) => [...poData]);
              // Po Wise Available Stock Calculation
              setPoWiseAvailableStock(0);
              let TotalAvailableStockQty = 0;
              poData.forEach((e) => {
                if (e.tableData.checked == true) {
                  var availabeStockStrngToNmbr = e.AvailableStockQty;
                  TotalAvailableStockQty =
                    parseInt(TotalAvailableStockQty) +
                    parseInt(
                      availabeStockStrngToNmbr ? availabeStockStrngToNmbr : 0
                    );
                }
              });
              setPoWiseAvailableStock(TotalAvailableStockQty);

              // }
            }}
          />
        );
      },
    },

    {
      title: "PROD SAMPLE",
      field: "Sample",
      // width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            defaultValue={props.Sample}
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

              props.Sample = parseInt(value);

              props.AvailableStockQty =
                parseInt(props.EditBalanceQty) -
                (parseInt(value) +
                  parseInt(props.Gift) +
                  parseInt(props.FinishingKill));

              setPoData((poData) => [...poData]);

              // Po Wise Available Stock Calculation
              setPoWiseAvailableStock(0);
              let TotalAvailableStockQty = 0;
              poData.forEach((e) => {
                if (e.tableData.checked == true) {
                  var availabeStockStrngToNmbr = e.AvailableStockQty;

                  TotalAvailableStockQty =
                    parseInt(TotalAvailableStockQty) +
                    parseInt(
                      availabeStockStrngToNmbr ? availabeStockStrngToNmbr : 0
                    );
                }
              });
              setPoWiseAvailableStock(TotalAvailableStockQty);
              // }
            }}
          />
        );
      },
    },
    {
      title: "After Closing Qty",
      field: "Gift",
      // width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            defaultValue={props.Gift}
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

              props.Gift = parseInt(value);

              props.AvailableStockQty =
                parseInt(props.EditBalanceQty) -
                (parseInt(value) +
                  parseInt(props.Sample) +
                  parseInt(props.FinishingKill));

              setPoData((poData) => [...poData]);

              // Po Wise Available Stock Calculation
              setPoWiseAvailableStock(0);
              let TotalAvailableStockQty = 0;
              poData.forEach((e) => {
                if (e.tableData.checked == true) {
                  var availabeStockStrngToNmbr = e.AvailableStockQty;

                  TotalAvailableStockQty =
                    parseInt(TotalAvailableStockQty) +
                    parseInt(
                      availabeStockStrngToNmbr ? availabeStockStrngToNmbr : 0
                    );
                }
              });
              setPoWiseAvailableStock(TotalAvailableStockQty);
              // }
            }}
          />
        );
      },
    },
    {
      title: "FINISHING KILL",
      field: "FinishingKill",
      // width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            defaultValue={props.FinishingKill}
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

              props.FinishingKill = parseInt(value);

              props.AvailableStockQty =
                parseInt(props.EditBalanceQty) -
                (parseInt(value) +
                  parseInt(props.Gift) +
                  parseInt(props.Sample));

              setPoData((poData) => [...poData]);
              // Po Wise Available Stock Calculation
              setPoWiseAvailableStock(0);
              let TotalAvailableStockQty = 0;
              poData.forEach((e) => {
                if (e.tableData.checked == true) {
                  var availabeStockStrngToNmbr = e.AvailableStockQty;

                  TotalAvailableStockQty =
                    parseInt(TotalAvailableStockQty) +
                    parseInt(
                      availabeStockStrngToNmbr ? availabeStockStrngToNmbr : 0
                    );
                }
              });
              setPoWiseAvailableStock(TotalAvailableStockQty);
            }}
          />
        );
      },
    },
    {
      title: "AVAILABLE STOCK QTY",
      field: "AvailableStockQty",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
  ];

  const postAllData = (row) => {
    setIsSubmitDisabled(true);
    // setPackingMasterId("");
    var detailErrorList = [];
    var DetailArray = [];

    if (poData.length > 0) {
      poData.forEach((data) => {
        if (data.BalanceQty) {
          var check = 0;
        } else {
          detailErrorList.push(`Error`);
        }
      });

      if (detailErrorList.length == 0) {
        poData?.forEach((data) => {
          if (data.tableData.checked == true) {
            var ordrStrngToNmbr = data.OrderQty;
            ordrStrngToNmbr = ordrStrngToNmbr.replace(/\,/g, "");

            var ctngStrngToNmbr = data.CuttingQty;
            ctngStrngToNmbr = ctngStrngToNmbr.replace(/\,/g, "");

            var prodStrngToNmbr = data.ProductionQty;
            prodStrngToNmbr = prodStrngToNmbr.replace(/\,/g, "");

            var shipStrngToNmbr = data.ShipOut;
            shipStrngToNmbr = shipStrngToNmbr.replace(/\,/g, "");

            var blncStrngToNmbr = data.BalanceQty;
            blncStrngToNmbr = blncStrngToNmbr.replace(/\,/g, "");

            // var availabeStockStrngToNmbr = data.AvailableStockQty;
            // // availabeStockStrngToNmbr = availabeStockStrngToNmbr.replace(/\,/g, "");

            var editBalanceQtyStrngToNmbr = data.EditBalanceQty;
            // editBalanceQtyStrngToNmbr = editBalanceQtyStrngToNmbr.replace(
            //   /\,/g,
            //   ""
            // );

            var finishingKillStrngToNmbr = data.FinishingKill;
            // finishingKillStrngToNmbr = finishingKillStrngToNmbr.replace(
            //   /\,/g,
            //   ""
            // );

            var giftStrngToNmbr = data.Gift;
            // giftStrngToNmbr = giftStrngToNmbr.replace(/\,/g, "");

            var sampleStrngToNmbr = data.Sample;
            // sampleStrngToNmbr = sampleStrngToNmbr.replace(/\,/g, "");

            var availabeStockStrngToNmbr = data.AvailableStockQty;
            // availabeStockStrngToNmbr = availabeStockStrngToNmbr.replace(/\,/g, "");

            debugger;
            DetailArray.push({
              id: 0,
              styleid: data.StyleId,
              po: data.Po,
              color: data.Color,
              size: data.Size,
              orderqty: parseInt(ordrStrngToNmbr),
              cuttingqty: parseInt(ctngStrngToNmbr),
              productionqty: parseInt(prodStrngToNmbr),
              cloasingqty: parseInt(shipStrngToNmbr),
              balanceqty: parseInt(blncStrngToNmbr),

              editbalanceqty: parseInt(editBalanceQtyStrngToNmbr),
              finishingkillqty: parseInt(finishingKillStrngToNmbr),
              giftqty: parseInt(giftStrngToNmbr),
              sampleqty: parseInt(sampleStrngToNmbr),
              availablestockqty: parseInt(availabeStockStrngToNmbr),
              buydate: data.BuyDate,
              shipdate: data.ShipDate,
              setcode: data.SetCode,
              protono: data.ProtoNo,
              itemnumber: data.ItemNumber,
              destinationplace: data.DestinationPlace,
              // orderqty: data.OrderQty,
              // cuttingqty: data.CuttingQty,
              // productionqty: data.ProductionQty,
              // cloasingqty: data.ShipOut,
              // balanceqty: data.BalanceQty,
              active: 1,
              ssogno: "",
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            });
          }
        });
      } else {
        toast.error(`Please Enter All Details Required Fields!!!`);
      }
    } else {
      setTimeout(function () {
        toast.error(`Details data not found!!!`);
      }, 800);
    }

    const masterData = {};

    masterData.id = 0;

    masterData.companyid = selectedCompany.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    // masterData.styleid = selectedStyle.value ? selectedStyle.value : 0;
    // masterData.pono = selectedPo.label ? selectedPo.label : 0;
    // masterData.colorid = selectedColor.label;

    masterData.erporderqty = poWiseOrder ? poWiseOrder : 0;
    masterData.erpcuttingqty = poWiseCutting ? poWiseCutting : 0;
    masterData.erpproductionqty = poWiseProduction ? poWiseProduction : 0;
    masterData.erpcloasingqty = poWiseShipout ? poWiseShipout : 0;
    masterData.erpbalanceqty = poWiseBalance ? poWiseBalance : 0;
    masterData.erpavailablestockqty = poWiseAvailableStock
      ? poWiseAvailableStock
      : 0;

    masterData.manualorderqty = manualOrder ? manualOrder : 0;
    masterData.manualcuttingqty = manualCutting ? manualCutting : 0;
    masterData.manualproductionqty = manualProduction ? manualProduction : 0;
    masterData.manualcloasingqty = manualShipout ? manualShipout : 0;
    masterData.manualbalanceqty = manualBalance ? manualBalance : 0;

    masterData.active = 1;
    masterData.ssogno = "";
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to close this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                // Check master data
                if (masterData.buyerid && masterData.seasonid) {
                  if (DetailArray.length > 0) {
                    instance
                      .post(
                        "stock_balance_declaration/CreateUpdateMaster",
                        JSON.stringify(master)
                      )
                      .then((res) => {
                        var vMasterId = parseInt(res.data.res);
                        if (parseInt(vMasterId) > 0) {
                          // setPackingMasterId(vMasterId);
                          // setstickerBtnDisplay(true);
                          toast.success(`Successfully Saved`);

                          setTimeout(function () {
                            resetForm();
                          }, 1000);
                        } else {
                          // setIsSubmitDisabled(false);
                          toast.error(`Data not saved`);
                        }
                      });
                  } else {
                    // setIsSubmitDisabled(false);
                    toast.error(`Details data not found`);
                  }
                } else {
                  toast.error(`Please Enter All Required Fields!!!`);
                }

                onClose();
              }}
            >
              Yes, Close it!
            </button>
          </div>
        );
      },
    });
  };

  // const postAllData = () => {
  //
  //   // setPackingMasterId("");
  //   var detailErrorList = [];
  //   var DetailArray = [];

  //
  //   if (poData.length > 0) {
  //     poData.forEach((data) => {
  //       if (data.BalanceQty) {
  //         var check = 0;
  //       } else {
  //         detailErrorList.push(`Error`);
  //       }
  //     });

  //     if (detailErrorList.length == 0) {
  //       poData?.forEach((data) => {
  //         if (data.tableData.checked == true) {
  //           var ordrStrngToNmbr = data.OrderQty;
  //           ordrStrngToNmbr = ordrStrngToNmbr.replace(/\,/g, "");

  //           var ctngStrngToNmbr = data.CuttingQty;
  //           ctngStrngToNmbr = ctngStrngToNmbr.replace(/\,/g, "");

  //           var prodStrngToNmbr = data.ProductionQty;
  //           prodStrngToNmbr = prodStrngToNmbr.replace(/\,/g, "");

  //           var shipStrngToNmbr = data.ShipOut;
  //           shipStrngToNmbr = shipStrngToNmbr.replace(/\,/g, "");

  //           var blncStrngToNmbr = data.BalanceQty;
  //           blncStrngToNmbr = blncStrngToNmbr.replace(/\,/g, "");

  //           DetailArray.push({
  //             id: 0,
  //             styleid: data.StyleId,
  //             po: data.Po,
  //             color: data.Color,
  //             orderqty: parseInt(ordrStrngToNmbr),
  //             cuttingqty: parseInt(ctngStrngToNmbr),
  //             productionqty: parseInt(prodStrngToNmbr),
  //             cloasingqty: parseInt(shipStrngToNmbr),
  //             balanceqty: parseInt(blncStrngToNmbr),
  //             // orderqty: data.OrderQty,
  //             // cuttingqty: data.CuttingQty,
  //             // productionqty: data.ProductionQty,
  //             // cloasingqty: data.ShipOut,
  //             // balanceqty: data.BalanceQty,
  //             active: 1,
  //             ssogno: "",
  //             userid: globalValue.userid,
  //             adloginid: globalValue.adloginid,
  //           });
  //         }
  //       });
  //     } else {
  //       toast.error(`Please Enter All Details Required Fields!!!`);
  //     }
  //   } else {
  //     setTimeout(function () {
  //       toast.error(`Details data not found!!!`);
  //     }, 800);
  //   }

  //   const masterData = {};

  //   masterData.id = 0;

  //   masterData.buyerid = selectedBuyer.value;
  //   masterData.seasonid = selectedSeason.value;
  //   // masterData.styleid = selectedStyle.value ? selectedStyle.value : 0;
  //   // masterData.pono = selectedPo.label ? selectedPo.label : 0;
  //   // masterData.colorid = selectedColor.label;

  //   masterData.erporderqty = poWiseOrder ? poWiseOrder : 0;
  //   masterData.erpcuttingqty = poWiseCutting ? poWiseCutting : 0;
  //   masterData.erpproductionqty = poWiseProduction ? poWiseProduction : 0;
  //   masterData.erpcloasingqty = poWiseShipout ? poWiseShipout : 0;
  //   masterData.erpbalanceqty = poWiseBalance ? poWiseBalance : 0;

  //   masterData.manualorderqty = manualOrder ? manualOrder : 0;
  //   masterData.manualcuttingqty = manualCutting ? manualCutting : 0;
  //   masterData.manualproductionqty = manualProduction ? manualProduction : 0;
  //   masterData.manualcloasingqty = manualShipout ? manualShipout : 0;
  //   masterData.manualbalanceqty = manualBalance ? manualBalance : 0;

  //   masterData.active = 1;
  //   masterData.ssogno = "";
  //   masterData.detaildata = DetailArray;

  //   const master = { ...masterData, ...globalValue };

  //   // Check master data
  //   if (masterData.buyerid && masterData.seasonid) {
  //     if (DetailArray.length > 0) {
  //       instance
  //         .post(
  //           "stock_balance_declaration/CreateUpdateMaster",
  //           JSON.stringify(master)
  //         )
  //         .then((res) => {
  //
  //           var vMasterId = parseInt(res.data.res);
  //           if (parseInt(vMasterId) > 0) {
  //             // setPackingMasterId(vMasterId);
  //             // setstickerBtnDisplay(true);
  //             toast.success(`Successfully Saved`);

  //             setTimeout(function () {
  //               resetForm();
  //             }, 1000);
  //           } else {
  //             // setIsSubmitDisabled(false);
  //             toast.error(`Data not saved`);
  //           }
  //         });
  //     } else {
  //       // setIsSubmitDisabled(false);
  //       toast.error(`Details data not found`);
  //     }
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
  //   }
  // };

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

                            setSeasonData([]);
                            setStyleData([]);
                            setPoData([]);
                            // loadRequisitionNo(e.label);
                            loadBuyerOptions(e.value);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                          // isDisabled={
                          //   findClickedCount
                          //     ? findClickedCount > 0
                          //       ? true
                          //       : false
                          //     : ""
                          // }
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
                            handleChangeBuyer(selectedCompany.value, e.value);

                            setSeasonOptions([]);
                            setSelectedSeason({ label: "", value: "" });

                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedPo({ label: "", value: "" });
                            setPoOption([]);

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });

                            setSeasonData([]);
                            setStyleData([]);
                            setPoData([]);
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
                            options={seasonOptions}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeSeason(
                                selectedCompany.value,
                                selectedBuyer.value,
                                e.value,
                                0
                              );
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

                              setSelectedPo({ label: "", value: "" });
                              setPoOption([]);

                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });

                              setSeasonData([]);
                              setStyleData([]);
                              setPoData([]);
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
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              loadPoOptionsOnStyleChange(e.value, 0);
                              loadColorOptionOnPoStyleChange(e.value, 0, 0);

                              setSelectedPo({ label: "", value: "" });
                              setPoOption([]);

                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });

                              setSeasonData([]);
                              setStyleData([]);
                              setPoData([]);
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
              {/* PO */}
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
                              loadColorOptionOnPoStyleChange(
                                selectedStyle.value,
                                val.label,
                                0
                              ),
                              loadPoStatus(val.label),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setSeasonData([]),
                              setStyleData([]),
                              setPoData([])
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
              {/* Color  */}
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

                              setSeasonData([]),
                              setStyleData([]),
                              setPoData([])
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
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.label : "",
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
                    // disabled={
                    //   seasonData.length != null && seasonData.length > 0
                    // }
                    onClick={loadData}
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
          </div>
        </div>
      </div>

      <div id="poList" role="tablist" aria-multiselectable="true">
        <div className="card">
          <div className="row">
            <div className="col-md-4">
              <h3 className="text-center">Season Wise Summary</h3>
              <div
                className="card-body"
                style={{ backgroundColor: "#BCCEF8", paddingTop: "5px" }}
              >
                <div className="form-row mb-0">
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group d-flex">
                        <label className="col-md-10 text-center ">Season</label>
                        <div className="col-md-10 item-center ">
                          <input
                            className="text-center"
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={seasonData[0] ? seasonData[0].Season : ""}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group d-flex">
                        <label className="col-md-10 text-center ">
                          Total Style
                        </label>
                        <div className="col-md-10 ">
                          <input
                            className="text-center "
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={styleData[0] ? styleData[0].Style : ""}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group d-flex">
                        <label className="col-md-10 text-center ">
                          Order Qty
                        </label>
                        <div className="col-md-10 ">
                          <input
                            className="text-center "
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={seasonData[0] ? seasonData[0].OrderQty : ""}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group d-flex">
                        <label className="col-md-10 text-center ">
                          Cutting Qty
                        </label>
                        <div className="col-md-10 ">
                          <input
                            className="text-center "
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={
                              seasonData[0] ? seasonData[0].CuttingQty : ""
                            }
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group d-flex">
                        <label className="col-md-10 text-center ">
                          Prod Qty
                        </label>
                        <div className="col-md-10 ">
                          <input
                            className="text-center "
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={
                              seasonData[0] ? seasonData[0].ProductionQty : ""
                            }
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group d-flex">
                        <label className="col-md-10 ">Ship Qty</label>
                        <div className="col-md-10 ">
                          <input
                            className="text-center "
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={seasonData[0] ? seasonData[0].ShipOut : ""}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group d-flex">
                        <label className="col-md-10 text-center  ">
                          Balance Qty
                        </label>
                        <div className="col-md-10 ">
                          <input
                            className="text-center "
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={
                              seasonData[0] ? seasonData[0].BalanceQty : ""
                            }
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
                      className="btn btn-danger"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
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
            </div> */}
              </div>
            </div>
            <div className="col-md-4">
              <h3 className="text-center">ERP Summary</h3>
              <div
                className="card-body"
                style={{ backgroundColor: "#97DECE", paddingTop: "5px" }}
              >
                <div className="form-row">
                  {/* <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Total Style :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={styleData[0] ? styleData[0].Style : ""}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div> */}
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Order Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={poWiseOrder ? poWiseOrder : 0}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Cutting Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={poWiseCutting ? poWiseCutting : 0}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Prod Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={poWiseProduction ? poWiseProduction : 0}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Ship Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={poWiseShipout ? poWiseShipout : 0}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Balance Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={poWiseBalance ? poWiseBalance : 0}
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Avlbl Stock Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={
                              poWiseAvailableStock ? poWiseAvailableStock : 0
                            }
                            onChange={(e) => {
                              // setPo(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
                      className="btn btn-danger"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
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
            </div> */}
              </div>
            </div>
            <div className="col-md-4">
              <h3 className="text-center">Manual Summary</h3>
              <div
                className="card-body"
                style={{ backgroundColor: "#C7F2A4", paddingTop: "5px" }}
              >
                <div className="form-row ">
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Order Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            // readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={manualOrder ? manualOrder : 0}
                            onChange={(e) => {
                              setManualOrder(parseInt(e.target.value));
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Cutting Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            // readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={manualCutting ? manualCutting : 0}
                            onChange={(e) => {
                              setManualCutting(parseInt(e.target.value));
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Prod Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            // readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={manualProduction ? manualProduction : 0}
                            onChange={(e) => {
                              setManualProduction(parseInt(e.target.value));
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Ship Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            // readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={manualShipout ? manualShipout : 0}
                            onChange={(e) => {
                              setManualShipout(parseInt(e.target.value));
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-5 control-label">
                          Balance Qty :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            // readOnly
                            // readOnly={selectedItemDesc.label ? true : false}
                            // hidden={selectedItemDesc.label ? true : false}
                            autoComplete="off"
                            type="text"
                            style={inputStyle1}
                            name="mobileno"
                            id="mobileno"
                            value={manualBalance ? manualBalance : 0}
                            onChange={(e) => {
                              setManualBalance(parseInt(e.target.value));
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
                      className="btn btn-danger"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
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
            </div> */}
              </div>
            </div>
            <div className="col-md-12">
              {/* <h3 className="text-center pt-2">PO Wise Summary</h3> */}
              <div
                className="card-body"
                style={
                  {
                    // backgroundColor: "#b6e2b6",
                    //  paddingTop: "5px"
                  }
                }
              >
                <div className="form-row pt-4">
                  {/* {tableShow == true ? ( */}
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        title="PO Wise Summary"
                        onSelectionChange={handleSelectChange}
                        columns={columns}
                        data={poData ? poData : ""}
                        // onRowClick={(evt, selectedRow) =>
                        //   setSelectedRow(selectedRow.tableData.id)
                        // }
                        icons={tableIcons}
                        style={{
                          // whiteSpace: "pre",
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
                            fontSize: "12px",
                            overflow: "hidden",
                            textAlign: "center",
                          },
                          cellStyle: {
                            backgroundColor: "white",
                            color: "black",
                            height: "15px",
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
                          maxBodyHeight: "350px",
                          overflowY: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                          rowStyle: (rowData) => ({
                            backgroundColor:
                              rowData.tableData.selection == true
                                ? "#f2e6d9"
                                : "#FFF",
                          }),
                        }}
                      />
                    </Grid>
                  </Grid>
                  {/* ) : (
                    <LoaderBar />
                  )} */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
                  onClick={(e) => {
                    // setSubmitBtnEnDis(true);
                    postAllData();
                  }}
                  disabled={isSubmitDisabled}
                  // onClick={postAllData}
                  // disabled={masterId}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default CreateClosingAndStockBalanceDeclaration;
