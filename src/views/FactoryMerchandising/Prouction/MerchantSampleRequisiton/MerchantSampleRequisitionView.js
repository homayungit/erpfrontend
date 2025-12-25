import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import { checkPropTypes, element } from "prop-types";
import { TableCell, TableFooter, TableHead, TableRow } from "@material-ui/core";
import MaterialTable, { MTableBody } from "material-table";
import ImageBaseURL from "src/axios/ImageUrl";


function MerchantSampleRequisitionView() {
  const history = useHistory();
  const { Id, IsApproved, IsDeclined } = useParams();
  const FinishingLine = "Finishing Line";
  const SewingLine = "Sewing Line";

  const globalValue = useContext(GlobalValue);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);

  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });
  const [total, setTotal] = useState(0);
  const [buyerCheck, setBuyerCheck] = useState();
  const [previousBuyer, setPreviousBuyer] = useState("");
  const [masterId, setMasterId] = useState(0);
  const [accessoriesData, setAccessoriesData] = useState([]);
  const [sampleFromOption, setSampleFromOption] = useState([
    // {
    //   label: SewingLine,
    //   value: SewingLine,
    // },
    // {
    //   label: FinishingLine,
    //   value: FinishingLine,
    // },
  ]);
  const [selectedSampleFrom, setSelectedSampleFrom] = useState({
    label: "",
    value: "",
  });
  const [findClickedCount, setFindClickedCount] = useState(0);
  const [dataGetClickedCount, setDataGetClickedCount] = useState(0);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [requisitionNo, setRequisitionNo] = useState("");

  const [date, setDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);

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
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  const [userDeperatment, setUserDepartment] = useState([]);
  const [selectedUserDepartment, setSelectedUserDepartment] = useState({
    label: "",
    value: "",
  });
  const [remarks, setRemarks] = useState();
  const [selectedDoc, setSelectedDoc] = useState("");
  const [toggleDropdown, setToggleDropdown] = useState("PPC");

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyle1 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    // marginRight: "10px",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadUserDepartment(globalValue.userid);
    GetMasterByID();
    loadCompany();
    // loadBuyerOptions();
    loadSampleOptions();
    setSampleFromOption([
      {
        label: SewingLine,
        value: SewingLine,
      },
      {
        label: FinishingLine,
        value: FinishingLine,
      },
    ]);
  }, []);

  const loadUserDepartment = (userid) => {
    instance.post(`Common/get_department_by_user_id/${encodeURIComponent(userid)}`).then((res) => {
      setUserDepartment(res.data.res);
      setSelectedUserDepartment({
        label: res.data.res[0].label,
        value: res.data.res[0].value,
      });
      debugger;
    });
  };

  const GetMasterByID = async () => {
    instance
      .post(`MerchantSample/get_merchant_sample_master_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        debugger
        if (result !== null) {
          var tableData = {};
          var newArr = [];
          setDate(result[0].Date);
          setReturnDate(result[0].ReturnDate);
          setMasterId(result[0].Id);
          setSelectedCompany({
            value: result[0].CompanyId,
            label: result[0].CompanyName,
          });
          setSelectedBuyer({
            value: result[0].BuyerId,
            label: result[0].BuyerName,
          });

          setSelectedUserDepartment({
            label: result[0].DepartmentName,
            value: result[0].DepartmentId,
          });
          setTotal(parseInt(result[0].TotalSum));
          setRequisitionNo(result[0].RequisitionNo);
          setBuyerCheck(result[0].BuyerId);
          setDataGetClickedCount(1);
          handleChangeBuyer(result[0].CompanyId, result[0].BuyerId);
          setPreviousBuyer(result[0].BuyerName);
          result[0]?.details.map((e) => {
            e.tableData = tableData;
            e.tableData.checked = true;
            newArr.push(e);
          });
          setRemarks(result[0].Remarks);
          setSelectedDoc({ data: "", url: result[0].DocumentUrl });
          instance.post(`MerchantSample/DownloadFileFromFtpServer/${encodeURIComponent(result[0].Id)}/${encodeURIComponent(result[0].DocumentUrl)}`);
          setData(newArr);

          if (result[0].AccMasterId > 0) {
            instance
              .post(
                `MerchantSample/get_merchant_accessories_master_by_id/${encodeURIComponent(result[0].AccMasterId)}`
              )
              .then((res) => {
                var result = JSON.parse(res.data.res);
                if (result !== null) {
                  var tableData = {};
                  var Arr = [];

                  result[0]?.details.map((e) => {
                    e.tableData = tableData;
                    e.tableData.checked = true;
                    Arr.push(e);
                  });
                  setAccessoriesData(Arr);
                }
              });
          }
        }
      });
  };

  const loadSampleOptions = () => {
    return instance
      .post("MerchantSample/get_sample_type")
      .then((res) => setSampleTypeOption(res.data.res));
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadBuyerOptions = async (ppcpoly) => {
    var companyid = selectedCompany.value;
    if (companyid == "" || companyid == 0 || companyid == null) {
      toast.error("Please select company...");
      return;
    } else {
      debugger;
      if (ppcpoly === "PPC") {
        return await instance
          .post(`MerchantSample/get_buyer_from_ppc/${encodeURIComponent(companyid)}`)
          .then((res) => setBuyerOption(res.data.res));
      } else if (ppcpoly === "POLY") {
        return await instance
          .post(`MerchantSample/get_ppc_buyer_poly_rpt/${encodeURIComponent(companyid)}`)
          .then((res) => setBuyerOption(res.data.res));
      } else {
        return;
      }
    }
  };

  const handleChangeBuyer = async (cmpny, value) => {
    var company = cmpny;
    debugger;
    var buyer = value;
    if (toggleDropdown === "PPC") {
      await instance
        .post(`MerchantSample/get_season_from_ppc/${encodeURIComponent(company)}/${encodeURIComponent(buyer)}`)
        .then((res) => {
          setSeason(res.data.res);
        });
    } else if (toggleDropdown === "POLY") {
      await instance
        .post(`MerchantSample/get_ppc_season_poly_rpt/${encodeURIComponent(company)}/${encodeURIComponent(buyer)}`)
        .then((res) => {
          setSeason(res.data.res);
        });
    } else {
      return;
    }
  };

  const loadRequisitionNo = async (value) => {
    debugger;
    await instance.post(`MerchantSample/get_requisition_no`).then((res) => {
      debugger;
      // if (res.data.res.length <= 0) {
      //   toast.error("Requisition No not found ...");
      // }

      setRequisitionNo(
        res.data.res ? value + "-" + parseInt(res.data.res[0].value + 1) : ""
      );
      // console.log(parseInt(res.data.res[0].value) + 1);
    });
  };

  const handleChangeSeason = async (value) => {
    var company = selectedCompany.value;
    var buyer = selectedBuyer.value;
    if (toggleDropdown === "PPC") {
      await instance
        .post(`MerchantSample/get_style_from_ppc/${encodeURIComponent(company)}/${encodeURIComponent(buyer)}/${encodeURIComponent(value)}`)
        .then((res) => setStyleOption(res.data.res));
    } else if (toggleDropdown === "POLY") {
      await instance
        .post(
          `MerchantSample/get_ppc_style_poly_rpt/${encodeURIComponent(company)}/${encodeURIComponent(buyer)}/${encodeURIComponent(value)}`
        )
        .then((res) => setStyleOption(res.data.res));
    } else {
      return;
    }
  };

  const loadPo = async (companyId, buyerId, seasonId, styleId, po) => {
    debugger;
    var param1 = companyId ? companyId : 0;
    var param2 = buyerId ? buyerId : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = styleId ? styleId : 0;
    var param5 = po ? po : 0;

    if (toggleDropdown === "PPC") {
      await instance
        .post(
          `MerchantSample/get_po_from_ppc/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}`
        )
        .then((res) => setPoOption(res.data.res));
    } else if (toggleDropdown === "POLY") {
      await instance
        .post(
          `MerchantSample/get_po_from_poly/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}`
        )
        .then((res) => setPoOption(res.data.res));
    } else {
      return;
    }
  };

  const handleApproveDecline = (masterId, action) => {
    debugger;
    // row.ischeck = 1;
    var finaldata = {
      ischeck: 1,
      masterid: masterId,
      action: action,
      // samplefrom: row.sampleFrom,
      // sampleqty: row.sampleQty,
      userid: globalValue.userid,
      adloginid: globalValue.adloginid,
    };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to {action} this record?</p>

            <div className="row form-group">
              <label className="col-md-auto text-dark">Remarks: </label>
              <div className="col-md-9">
                <textarea
                  type="text"
                  // style={inputStyle}
                  name="comments"
                  placeholder="Enter Remarks"
                  rows="4"
                  cols="40"
                  id="comments"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-4"></div>
              <div className="col-7">
                <button className="btn btn-danger" onClick={onClose}>
                  No
                </button>{" "}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    console.log(finaldata);
                    // finaldata.comments = $("#comments").val();

                    instance
                      .post(`MerchantSample/ApproveMerchantSample`, finaldata)
                      .then((res) => {
                        debugger;
                        if (res.data.res) {
                          toast.success(
                            res.data.res ? res.data.res : "Success"
                          );
                          GetMasterByID();
                        } else {
                          toast.error(`Not ${action}...`);
                        }
                      })
                      .catch((error) => console.log(error))
                      .finally(toast.success("Approved"));
                    onClose();
                  }}
                >
                  Yes, {action} it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };

  const loadColor = async (companyId, buyerId, seasonId, styleId, po) => {
    var param1 = companyId ? companyId : 0;
    var param2 = buyerId ? buyerId : 0;
    var param3 = seasonId ? seasonId : 0;
    var param4 = styleId ? styleId : 0;
    var param5 = po ? po : 0;
    // var param5 = transferPo ? transferPo : 0;

    if (toggleDropdown === "PPC") {
      await instance
        .post(
          `MerchantSample/get_color_from_ppc/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}/${encodeURIComponent(param5)}`
        )
        .then((res) => setColorOption(res.data.res));
    } else if (toggleDropdown === "POLY") {
      await instance
        .post(
          `MerchantSample/get_ppc_color_poly_rpt/${encodeURIComponent(param1)}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}/${encodeURIComponent(param4)}/${encodeURIComponent(param5)}`
        )
        .then((res) => setColorOption(res.data.res));
    } else {
      return;
    }
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const getSampleData = async () => {
    debugger;

    setData2([]);
    // setData([]);
    var Date = date;
    var companyId = selectedCompany.value;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var po = selectedPo.label ? selectedPo.label : "0";
    var color = selectedColor.label ? selectedColor.label : "0";

    // var companyId = "1";
    // var buyerId = "26";
    // var seasonId = "01172";
    // var styleId = "105";
    // var po = "4519072390";
    // var color = "8640297";

    // var size = selectedSize.label ? selectedSize.label : "0";

    if (Date && companyId && buyerId && seasonId && styleId && po && color) {
      if (toggleDropdown === "PPC") {
        await instance
          .post(
            `MerchantSample/get_merchant_sample_data_from_ppc/${encodeURIComponent(companyId)}/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}/${encodeURIComponent(po)}/${encodeURIComponent(color)}`
          )
          .then((res) => {
            var Result = JSON.parse(res.data.res);

            if (Result == null) {
              toast.error(`Data not found!!!`);
            } else {
              setData2(Result);
              setDataGetClickedCount(dataGetClickedCount + 1);
            }
          });
      } else if (toggleDropdown === "POLY") {
        await instance
          .post(
            `MerchantSample/get_merchant_sample_data_from_poly/${encodeURIComponent(companyId)}/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}/${encodeURIComponent(po)}/${encodeURIComponent(color)}`
          )
          .then((res) => {
            var Result = JSON.parse(res.data.res);

            if (Result == null) {
              toast.error(`Data not found!!!`);
            } else {
              setData2(Result);
              setDataGetClickedCount(dataGetClickedCount + 1);
            }
          });
      }
    } else {
      toast.error("Please Selected All the Required Fields");
    }
  };

  var tempDataColumns = [
    {
      title: "Company",
      field: "Company",
    },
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
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "Production Qty",
      field: "ProductionQty",
    },
    {
      title: "Poly Qty",
      field: "PolyQty",
    },
    {
      title: "Packing Qty",
      field: "PackingQty",
    },
    {
      title: "Available Poly Qty",
      field: "AvailableQty",
    },
    {
      title: "Sample Qty",
      field: "SampleQty",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            value={props.SampleQty ? props.SampleQty : ""}
            onChange={(e) => {
              // var checkBalance =parseInt(props.AvailableTransferQty);
              debugger;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              debugger;
              if (selectedSampleFrom.label == SewingLine) {
                if (parseInt(value) > parseInt(props.ProductionQty)) {
                  // Check Taken Qty
                  var TotalTakenProductionQty = 0;
                  if (data.length > 0) {
                    data.forEach((e) => {
                      debugger;
                      if (
                        props.BuyerId === e.BuyerId &&
                        props.SeasonId === e.SeasonId &&
                        props.StyleId === e.StyleId &&
                        props.Color === e.Color &&
                        props.Size === e.Size &&
                        props.Po === e.Po &&
                        props.BuyDate === e.BuyDate &&
                        props.ShipDate === e.ShipDate
                      ) {
                        TotalTakenProductionQty =
                          parseInt(TotalTakenProductionQty) +
                          parseInt(e.SampleQty);
                      }
                    });
                  }

                  if (
                    parseInt(TotalTakenProductionQty) + parseInt(value) >
                    parseInt(props.ProductionQty)
                  ) {
                    e.target.value =
                      parseInt(props.ProductionQty) -
                      parseInt(TotalTakenProductionQty);
                    props.SampleQty =
                      parseInt(props.ProductionQty) -
                      parseInt(TotalTakenProductionQty);

                    setData2((data2) => [...data2]);
                    // toast.error(
                    //   `You already added ${parseInt(
                    //     TotalTakenProductionQty
                    //   )} production qty`
                    // );
                  } else {
                    e.target.value = parseInt(props.ProductionQty);
                    props.SampleQty = parseInt(props.ProductionQty);
                  }
                  // Check Taken Qty End

                  setData2((data2) => [...data2]);

                  toast.error(
                    "Taken quantity cannot be more than production qty"
                  );
                } else {
                  // Calculate previously added qty
                  var TotalTakenProductionQty2 = 0;
                  if (data.length > 0) {
                    data.forEach((e) => {
                      debugger;
                      if (
                        props.BuyerId === e.BuyerId &&
                        props.SeasonId === e.SeasonId &&
                        props.StyleId === e.StyleId &&
                        props.Color === e.Color &&
                        props.Size === e.Size &&
                        props.Po === e.Po &&
                        props.BuyDate === e.BuyDate &&
                        props.ShipDate === e.ShipDate
                      ) {
                        TotalTakenProductionQty2 =
                          parseInt(TotalTakenProductionQty2) +
                          parseInt(e.SampleQty);
                      }
                    });
                  }
                  if (
                    parseInt(TotalTakenProductionQty2) + parseInt(value) >
                    parseInt(props.ProductionQty)
                  ) {
                    e.target.value =
                      parseInt(props.ProductionQty) -
                      parseInt(TotalTakenProductionQty2);
                    props.SampleQty =
                      parseInt(props.ProductionQty) -
                      parseInt(TotalTakenProductionQty2);

                    setData2((data2) => [...data2]);
                    toast.error(
                      `You already added ${parseInt(
                        TotalTakenProductionQty2
                      )} production qty`
                    );
                  } else {
                    props.SampleQty = parseInt(value);
                    setData2((data2) => [...data2]);
                  }
                  // Calculate previously added qty End
                }
              } else if (selectedSampleFrom.label == FinishingLine) {
                debugger;
                if (parseInt(value) > parseInt(props.AvailableQty)) {
                  // Check Taken Qty
                  var TotalTakenPolyQty = 0;
                  if (data.length > 0) {
                    data.forEach((e) => {
                      debugger;
                      if (
                        props.BuyerId === e.BuyerId &&
                        props.SeasonId === e.SeasonId &&
                        props.StyleId === e.StyleId &&
                        props.Color === e.Color &&
                        props.Size === e.Size &&
                        props.Po === e.Po &&
                        props.BuyDate === e.BuyDate &&
                        props.ShipDate === e.ShipDate
                      ) {
                        TotalTakenPolyQty =
                          parseInt(TotalTakenPolyQty) + parseInt(e.SampleQty);
                      }
                    });
                  }

                  if (
                    parseInt(TotalTakenPolyQty) + parseInt(value) >
                    parseInt(props.AvailableQty)
                  ) {
                    e.target.value =
                      parseInt(props.AvailableQty) -
                      parseInt(TotalTakenPolyQty);
                    props.SampleQty =
                      parseInt(props.AvailableQty) -
                      parseInt(TotalTakenPolyQty);

                    setData2((data2) => [...data2]);
                    // toast.error(
                    //   `You already added ${parseInt(
                    //     TotalTakenProductionQty
                    //   )} production qty`
                    // );
                  } else {
                    e.target.value = parseInt(props.AvailableQty);
                    props.SampleQty = parseInt(props.AvailableQty);
                  }
                  // Check Taken Qty End

                  setData2((data2) => [...data2]);
                  toast.error("Taken quantity cannot be more than poly qty");
                } else {
                  // Calculate previously added qty

                  var TotalTakenPolyQty2 = 0;
                  if (data.length > 0) {
                    data.forEach((e) => {
                      debugger;
                      if (
                        props.BuyerId === e.BuyerId &&
                        props.SeasonId === e.SeasonId &&
                        props.StyleId === e.StyleId &&
                        props.Color === e.Color &&
                        props.Size === e.Size &&
                        props.Po === e.Po &&
                        props.BuyDate === e.BuyDate &&
                        props.ShipDate === e.ShipDate
                      ) {
                        TotalTakenPolyQty2 =
                          parseInt(TotalTakenPolyQty2) + parseInt(e.SampleQty);
                      }
                    });
                  }

                  if (
                    parseInt(TotalTakenPolyQty2) + parseInt(value) >
                    parseInt(props.AvailableQty)
                  ) {
                    e.target.value =
                      parseInt(props.AvailableQty) -
                      parseInt(TotalTakenPolyQty2);
                    props.SampleQty =
                      parseInt(props.AvailableQty) -
                      parseInt(TotalTakenPolyQty2);

                    setData2((data2) => [...data2]);
                    toast.error(
                      `You already added ${parseInt(
                        TotalTakenPolyQty2
                      )} poly qty`
                    );
                  } else {
                    props.SampleQty = parseInt(value);
                    setData2((data2) => [...data2]);
                  }
                  // Calculate previously added qty End

                  // props.SampleQty = parseInt(value);
                  setData2((data2) => [...data2]);
                }
              }
            }}
          />
        );
      },
    },
  ];

  var columns = [
    { title: "id", field: "id", hidden: true },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

    //   editComponent: (rowData) => {
    //     return <input type="text" style={inputStyle} disabled />;
    //   },
    // },
    {
      title: "Company",
      field: "Company",
    },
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
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "Production Qty",
      field: "ProductionQty",
    },
    {
      title: "Poly Qty",
      field: "PolyQty",
    },
    {
      title: "Packing Qty",
      field: "PackingQty",
    },
    {
      title: "Available Poly Qty",
      field: "AvailableQty",
    },

    {
      title: "Sample Qty",
      field: "SampleQty",
      cellStyle: {
        backgroundColor: "#FFCA28",
        color: "black",
        // fontSize: "rem",
        fontWeight: "bold",
        textAlign: "center",
      },
    },
    // {
    //   title: "Sample Qty",
    //   field: "SampleQty",
    // },
    {
      title: "Sample Type",
      field: "SampleType",
    },
    {
      title: "Sample From",
      field: "SampleFrom",
    },
  ];

  var accessoriesColumns = [
    // { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" value={""} style={inputStyle} disabled />;
      },
    },
    // {
    //   title: "Company",
    //   field: "Company",
    // },
    {
      title: "BUYER",
      field: "buyername",
    },
    {
      title: "SEASON",
      field: "seasonname",
    },
    {
      title: "STYLE",
      field: "stylename",
    },
    {
      title: "Model/Color",
      field: "modelcolor",
    },
    {
      title: "Item Code",
      field: "itemcode",
    },
    {
      title: "Item Name",
      field: "itemname",
    },

    {
      title: "Item Color",
      field: "itemcolor",
    },
    {
      title: "Item Group",
      field: "itemgroup",
    },
    {
      title: "Rcv/Grn Qty",
      field: "receivedqty",
    },
    {
      title: "Issue Qty",
      field: "issueUnit",
    },
    {
      title: "Store Balance",
      field: "balanceUnit",
    },

    {
      title: "Taken From",
      field: "takenFrom",
      width: "180px",
      render: (props, olddata) => {
        return (
          <Controller
            defaultValue={{
              label: "Cutting Floor",
              value: "Cutting Floor",
            }}
            control={control}
            name="takenFrom"
            render={({ onChange, value, label, name }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                value={{
                  label: props.takenFrom,
                  value: props.takenFrom,
                }}
                isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "Taken Qty",
      field: "takenQty",
      width: 200,
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="number"
            style={inputStyle1}
            value={props.takenQty || ""}
            onChange={(e) => {
              // var checkBalance =parseInt(props.AvailableTransferQty);

              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }

              if (props.takenFrom == "Cutting Floor") {
                if (parseInt(props.issueUnit) >= parseInt(value)) {
                  props.takenQty = parseInt(value);
                } else {
                  toast.error("Taken qty can't greater than issue qty!");
                  props.takenQty = parseInt(props.takenQtyCheck);
                }
              } else {
                if (parseInt(props.balanceUnit) >= parseInt(value)) {
                  props.takenQty = parseInt(value);
                } else {
                  toast.error(
                    "Taken qty can't greater than Store Balance qty!"
                  );
                  props.takenQty = parseInt(props.takenQtyCheck);
                }
              }
              setAccessoriesData((accessoriesData) => [...accessoriesData]);
            }}
          />
        );
      },
    },
  ];

  const handleSelectChangePo = (row) => {
    debugger;
    if (row.length > 0) {
      var id = row[0].tableData.id;

      // row.forEach((e) => {
      //   if (e.tableData.id == id && e.tableData.checked == true) {
      //     e.tableData.checked = true;
      //   } else {
      //     e.tableData.checked = false;
      //   }
      // });
    }

    // setData([]);
  };

  const handleSelectChange = (row) => {
    debugger;
    var total = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.TransferQty ? e.TransferQty : 0);
    });
  };

  const AddToList = (value) => {
    var checkBoxCount = 0;

    var tempData = [];
    var tempData2 = [];
    var checkBoxCount = 0;
    var checkSampleQty = 0;
    // Count Checked Data
    data2.map((elem) => {
      if (elem.tableData.checked === true) {
        checkBoxCount += 1;
      }
    });
    // Count Checked data but Sample qty is not greater than zero or undefined
    data2.map((elem) => {
      if (
        elem.tableData.checked === true &&
        (elem.SampleQty == 0 ||
          elem.SampleQty == "0" ||
          elem.SampleQty == "" ||
          elem.SampleQty == undefined)
      ) {
        checkSampleQty += 1;
      }
    });
    if (checkBoxCount > 0) {
      if (checkSampleQty == 0) {
        data2?.map((tdt) => {
          if (tdt.tableData.checked === true) {
            var vCheckExistData = 0;
            data.map((dt) => {
              if (
                dt.BuyerId === tdt.BuyerId &&
                dt.SeasonId === tdt.SeasonId &&
                dt.StyleId === tdt.StyleId &&
                dt.Color === tdt.Color &&
                dt.Size === tdt.Size &&
                dt.Po === tdt.Po &&
                dt.BuyDate === tdt.BuyDate &&
                dt.ShipDate === tdt.ShipDate &&
                dt.SampleFrom === selectedSampleFrom.label &&
                dt.SampleType === selectedSampleType.label
              ) {
                vCheckExistData = 1;
              }
            });

            if (parseInt(vCheckExistData) == 0) {
              tdt.SampleType = selectedSampleType.label;
              tdt.SampleFrom = selectedSampleFrom.label;
              // Check Sample Qty added in upper table and after that again in bellow table before add to list.
              var TotalTakenSampleQty = 0;
              if (data.length > 0) {
                data.forEach((e) => {
                  if (
                    tdt.BuyerId === e.BuyerId &&
                    tdt.SeasonId === e.SeasonId &&
                    tdt.StyleId === e.StyleId &&
                    tdt.Color === e.Color &&
                    tdt.Size === e.Size &&
                    tdt.Po === e.Po &&
                    tdt.BuyDate === e.BuyDate &&
                    tdt.ShipDate === e.ShipDate &&
                    tdt.SampleFrom === e.SampleFrom &&
                    tdt.SampleType !== e.SampleType
                  ) {
                    TotalTakenSampleQty =
                      parseInt(TotalTakenSampleQty) + parseInt(e.SampleQty);
                  }
                });
              }

              if (tdt.SampleFrom == SewingLine) {
                if (
                  parseInt(TotalTakenSampleQty) + tdt.SampleQty >
                  tdt.ProductionQty
                ) {
                  toast.error(
                    `Total qty is greater than available qty.Your inputted Sample Qty was ${tdt.SampleQty} and Sample Qty is ${TotalTakenSampleQty}`
                  );
                  tdt.SampleQty = 0;
                  // return;
                } else {
                  tempData.push(tdt);
                }
              } else if (tdt.SampleFrom == FinishingLine) {
                if (
                  parseInt(TotalTakenSampleQty) + tdt.SampleQty >
                  tdt.AvailableQty
                ) {
                  toast.error(
                    `Total qty is greater than available qty.Your inputted Sample Qty was ${tdt.SampleQty}  and Sample Qty is ${TotalTakenSampleQty}`
                  );
                  tdt.SampleQty = 0;
                  // return;
                } else {
                  tempData.push(tdt);
                }
              }

              // tempData.push(tdt);
            } else {
              toast.error("Data already added...");
            }
          } else {
            tempData2.push(tdt);
          }
        });

        setData(() => [...data, ...tempData]);
        setData2([]);
        setData2(() => [...tempData2]);
        resetFormAddToList();
      } else {
        toast.error("Sample Qty can't be zero or empty...");
      }
    } else {
      toast.error("Please select Checkbox");
    }
  };

  const resetForm = (e) => {
    setDate("");
    setSeason([]);
    setStyleOption([]);
    setPoOption([]);

    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });

    setData([]);

    setData2([]);

    // setCompanyOption([]);
    setSelectedCompany({ value: "", label: "" });

    setFindClickedCount(0);
    setDataGetClickedCount(0);
    setBuyerCheck();
    setSelectedSampleType({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSampleFrom({ label: "", value: "" });
    setRequisitionNo();

    loadSampleOptions();
    setSampleFromOption([
      {
        label: SewingLine,
        value: SewingLine,
      },
      {
        label: FinishingLine,
        value: FinishingLine,
      },
    ]);
  };
  const resetFormAddToList = (e) => {
    setSeason([]);
    setStyleOption([]);
    setPoOption([]);

    // setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });

    setData2([]);

    setSelectedSampleType({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSampleFrom({ label: "", value: "" });

    loadSampleOptions();
    setSampleFromOption([
      {
        label: SewingLine,
        value: SewingLine,
      },
      {
        label: FinishingLine,
        value: FinishingLine,
      },
    ]);
  };

  const resetForSubmit = (e) => {
    setData([]);
  };

  const postAllData = () => {
    debugger;

    var DetailArray = [];

    data.forEach((data) => {
      if (data.tableData.checked && parseInt(data.SampleQty) > 0) {
        DetailArray.push({
          id: data.DetailsId,

          seasonid: data.SeasonId,
          seasonname: data.SeasonName,
          styleid: data.StyleId,
          stylename: data.StyleName,
          po: data.Po,
          color: data.Color,
          size: data.Size,
          buydate: data.BuyDate,
          shipdate: data.ShipDate,
          sampletype: data.SampleType,
          samplefrom: data.SampleFrom,
          productionqty: data.ProductionQty,
          polyqty: data.PolyQty,
          sampleqty: data.SampleQty,

          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    if (DetailArray.length > 0) {
      debugger;
      var masterData = {};
      masterData.id = masterId ? masterId : 0;
      masterData.company = selectedCompany.label ? selectedCompany.label : "";
      masterData.companyid = selectedCompany.value ? selectedCompany.value : 0;
      masterData.buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      masterData.buyername = selectedBuyer.label ? selectedBuyer.label : "";
      masterData.date = date ? date : "";
      masterData.requisitionno = requisitionNo ? requisitionNo : "";

      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;
      masterData.detaildata = DetailArray;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "MerchantSample/FM_Merchant_Sample_Insert",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);
            setTimeout(function () {
              resetForSubmit();
              resetForm();
              GetMasterByID();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      toast.error(`Details data not found`);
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
            <div className="form-row d-flex justify-content-between pt-2 pb-2 bg-success">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required text-white">
                      Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      disabled
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      // defaultValue={date}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                      }}
                      ref={register}
                    // disabled={
                    //   findClickedCount
                    //     ? findClickedCount > 0
                    //       ? true
                    //       : false
                    //     : ""
                    // }
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">From:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      defaultValue={{
                        value: selectedUserDepartment.value,
                        label: selectedUserDepartment.label,
                      }}
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          defaultValue={{
                            value: selectedUserDepartment.value,
                            label: selectedUserDepartment.label,
                          }}
                          options={userDeperatment}
                          onChange={(e) => {
                            console.log(globalValue);
                            debugger;
                            onChange(e.label);
                            setSelectedUserDepartment({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedUserDepartment.value,
                            label: selectedUserDepartment.label,
                          }}
                          isDisabled
                        />
                      )}
                      name="department"
                      control={control}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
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
                            // loadRequisitionNo(e.label);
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
                          isDisabled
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
                  <div className="col-md-4 text-right">
                    <label className="control-label text-white required">
                      Requisition No:
                    </label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="requisitionNo"
                      //   value={requisitionNo ? requisitionNo : ""}
                      defaultValue={requisitionNo ? requisitionNo : ""}
                      ref={register}
                      readOnly
                      // disabled={
                      //   findClickedCount
                      //     ? findClickedCount > 0
                      //       ? true
                      //       : false
                      //     : ""
                      // }
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Sample Type:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={sampleTypeOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setBuyerOption([]);
                            setSeason([]);
                            setStyleOption([]);
                            setPoOption([]);

                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
                            setSelectedPo({ value: "", label: "" });
                            // setData([]);

                            // handleChangeBuyer(e.value);

                            setSelectedSampleType({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSampleType.value,
                            label: selectedSampleType.label,
                          }}
                          // isDisabled={
                          //   findClickedCount
                          //     ? findClickedCount > 0
                          //       ? true
                          //       : false
                          //     : ""
                          // }
                          isDisabled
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
                      Sample From:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={sampleFromOption ? sampleFromOption : ""}
                          onChange={(e) => {
                            onChange(e.label);

                            if (
                              selectedCompany.value == "" ||
                              selectedCompany.value == 0 ||
                              selectedCompany.value == null
                            ) {
                              toast.error("Please select company...");
                              return;
                            } else {
                              if (e.label == "Sewing Line") {
                                setToggleDropdown("PPC");
                                loadBuyerOptions("PPC");
                              } else if (e.label == "Finishing Line") {
                                setToggleDropdown("POLY");
                                loadBuyerOptions("POLY");
                              } else {
                                return;
                              }
                            }

                            setSeason([]);
                            setStyleOption([]);
                            setPoOption([]);
                            setColorOption([]);
                            setSelectedBuyer({ value: "", label: "" });
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
                            setSelectedPo({ value: "", label: "" });
                            setSelectedColor({ value: "", label: "" });

                            // setData([]);

                            // loadBuyerOptions();

                            // handleChangeBuyer(e.value);

                            setSelectedSampleFrom({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedSampleFrom.value,
                            label: selectedSampleFrom.label,
                          }}
                          // isDisabled={
                          //   findClickedCount
                          //     ? findClickedCount > 0
                          //       ? true
                          //       : false
                          //     : ""
                          // }
                          isDisabled
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              {selectedSampleFrom.label && (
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              debugger;

                              if (
                                dataGetClickedCount &&
                                dataGetClickedCount > 0 &&
                                buyerCheck !== e.value
                              ) {
                                toast.warning(
                                  `Please select same buyer.
                                    Previous Buyer Was ${previousBuyer ? previousBuyer : ""
                                  }`
                                );
                                return;
                              } else {
                                setBuyerCheck(e.value);
                                onChange(e.label);
                                setSeason([]);
                                setStyleOption([]);
                                setPoOption([]);
                                setColorOption([]);

                                setSelectedSeason({ value: "", label: "" });
                                setSelectedStyle({ value: "", label: "" });
                                setSelectedPo({ value: "", label: "" });
                                setSelectedColor({ label: "", value: "" });
                                // setData([]);

                                handleChangeBuyer(
                                  selectedCompany.value,
                                  e.value
                                );

                                setSelectedBuyer({
                                  label: e.label,
                                  value: e.value,
                                });
                              }
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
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
              )}
              {selectedSampleFrom.label && (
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
                                setSelectedStyle({ value: "", label: "" });
                                setSelectedPo({ value: "", label: "" });
                                setColorOption([]);
                                setSelectedColor({ label: "", value: "" });
                                // setData([]);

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
              )}
              {selectedSampleFrom.label && (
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
                                setSelectedPo({ value: "", label: "" });
                                setColorOption([]);
                                setSelectedColor({ label: "", value: "" });

                                // setData([]);
                                // setTotalBalance(0);

                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadPo(
                                  selectedCompany.value,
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
              )}
              {selectedSampleFrom.label && (
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">PO:</label>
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
                                // setData([]),

                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setColorOption([]),
                                setSelectedColor({ label: "", value: "" }),
                                loadColor(
                                  selectedCompany.value,
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  val.label,
                                  0
                                )
                              )
                            }
                            // onInputChange={(e, value) => {
                            //   if (value !== "") {
                            //     loadPo(
                            //       selectedBuyer.value,
                            //       selectedSeason.value,
                            //       selectedStyle.value,
                            //       e
                            //     );
                            //   }
                            // }}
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
              )}
              {selectedSampleFrom.label && (
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Color:</label>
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
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                // setData([]),

                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                })
                                // loadColor(
                                //   selectedCompany.value,
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   selectedStyle.value,
                                //   val.label,
                                //   0
                                // )
                              )
                            }
                            // onInputChange={(e, value) => {
                            //   if (value !== "") {
                            //      loadColor(
                            //   selectedBuyer.value,
                            //   selectedSeason.value,
                            //   selectedStyle.value,
                            //   val.label,
                            //   0
                            // );
                            //   }
                            // }}
                            value={{
                              label: selectedColor.label,
                              value: selectedColor.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Remarks:</label>
                  </div>
                  <div className="col-lg-7">
                    <textarea
                      readOnly
                      style={inputStyle}
                      name="Remarks"
                      placeholder="Enter Remarks"
                      value={remarks}
                      ref={register}
                    ></textarea>
                  </div>
                </div>
              </div>
              {selectedDoc.url && !selectedDoc.data && (
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Attach File :
                      </label>
                    </div>
                    <div className="form-group col-md-7 row">
                      {
                        <div>
                          <a
                            href={
                              selectedDoc.url
                                ? ImageBaseURL + "SampleImages/" + selectedDoc.url
                                : selectedDoc.url
                            }
                            download="Example-PDF-document"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <img
                              src={
                                selectedDoc.url
                                  ? ImageBaseURL +
                                  "SampleImages/" +
                                  selectedDoc?.url
                                  : selectedDoc?.url
                              }
                              alt={
                                selectedDoc.url
                                  ? selectedDoc?.url
                                  : selectedDoc?.data?.name
                              }
                              width="50"
                              height="50"
                              style={{ border: "2px solid black" }}
                            />
                          </a>
                        </div>}
                    </div>

                  </div>
                </div>
              )}

              <div
                className="form-group col-md-3 justify-content-end"
                style={{ paddingRight: "18px" }}
              >
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    disabled
                    className="btn btn-primary"
                    onClick={() => {
                      debugger;
                      setFindClickedCount(findClickedCount + 1);

                      getSampleData();
                    }}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button
                    className="btn btn-danger"
                    disabled
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  {/* <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button> */}
                </div>
              </div>
            </div>

            <div className="form-row mt-3">
              {data2.length > 0 && (
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      title="INCREMENT DETAILS"
                      onSelectionChange={handleSelectChangePo}
                      columns={tempDataColumns}
                      data={data2}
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
              )}
              {data2.length > 0 && (
                <div>
                  <div>
                    <div className="form-row">
                      <div className="form-group col-md-12">
                        <div
                          className="pull-right"
                          style={{ marginRight: "1.5em" }}
                        >
                          <button
                            className="btn btn-primary"
                            onClick={(e) => {
                              AddToList();
                            }}
                          // disabled={data1.length > 0 ? true : false}
                          >
                            {" "}
                            <i className="fa fa-floppy-o "></i>
                            Add To List
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                components={{
                  Body: (props) => (
                    <>
                      <MTableBody {...props} />
                      <TableFooter>
                        <TableRow>
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "right",
                              fontWeight: "bolder",
                            }}
                            colSpan={13}
                          />
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "right",
                              fontWeight: "bold",
                            }}
                            colSpan={1}
                          >
                            Total:
                          </TableCell>
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "center",
                              fontWeight: "bold",
                            }}
                            colSpan={1}
                          >
                            {total ? total : 0}
                          </TableCell>
                          <TableCell
                            style={{
                              backgroundColor: "#6cd7b9",
                              fontSize: "16px",
                              textAlign: "right",
                              fontWeight: "bold",
                            }}
                            colSpan={2}
                          ></TableCell>
                        </TableRow>
                      </TableFooter>
                    </>
                  ),
                }}
                title="DECREMENT DETAILS"
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data ? data : ""}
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
                  maxBodyHeight: "600px",
                  minBodyHeight: "220px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>

          {accessoriesData.length > 0 && (
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  // components={{
                  //   Body: (props) => (
                  //     <>
                  //       <MTableBody {...props} />
                  //       <TableFooter>
                  //         <TableRow>
                  //           <TableCell
                  //             style={{
                  //               backgroundColor: "#6cd7b9",
                  //               fontSize: "16px",
                  //               textAlign: "right",
                  //               fontWeight: "bolder",
                  //             }}
                  //             colSpan={11}
                  //           />
                  //           <TableCell
                  //             style={{
                  //               backgroundColor: "#6cd7b9",
                  //               fontSize: "16px",
                  //               textAlign: "right",
                  //               fontWeight: "bold",
                  //             }}
                  //             colSpan={1}
                  //           >
                  //             Total:
                  //           </TableCell>
                  //           <TableCell
                  //             style={{
                  //               backgroundColor: "#6cd7b9",
                  //               fontSize: "16px",
                  //               textAlign: "center",
                  //               fontWeight: "bold",
                  //             }}
                  //             colSpan={1}
                  //           >
                  //             {accessoriesTotal ? accessoriesTotal : 0}
                  //           </TableCell>
                  //           <TableCell
                  //             style={{
                  //               backgroundColor: "#6cd7b9",
                  //               fontSize: "16px",
                  //               textAlign: "right",
                  //               fontWeight: "bold",
                  //             }}
                  //             colSpan={2}
                  //           ></TableCell>
                  //         </TableRow>
                  //       </TableFooter>
                  //     </>
                  //   ),
                  // }}
                  title="Store Items"
                  // onSelectionChange={handleSelectChange}
                  columns={accessoriesColumns}
                  data={accessoriesData}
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
                    maxBodyHeight: "420px",
                    minBodyHeight: "50px",
                    overflowY: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
          )}
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-success  rounded-0"
                  // style={{ fontSize: '0.75rem' }}

                  onClick={() => handleApproveDecline(parseInt(Id), "Accept")}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Accept"
                  disabled={IsApproved == 1 || IsDeclined == 1 ? true : false}
                >
                  Accept
                </button>
                <button
                  className="btn btn-danger  rounded-0"
                  // style={{ fontSize: '0.75rem' }}

                  onClick={() => handleApproveDecline(parseInt(Id), "Decline")}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Decline"
                  disabled={IsApproved == 1 || IsDeclined == 1 ? true : false}
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default MerchantSampleRequisitionView;
