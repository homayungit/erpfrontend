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
import tableIcons from "src/views/table_mui/TableMui";

// require("./styles2.css");

function LaywiseCuttingEntryCreate() {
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
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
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

  const [iserror, setIserror] = useState(false);
  const [detailsData, setdetailsData] = useState(false);
  const [checkRatioData, setCheckRatioData] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [masterId, setMasterId] = useState(null);
  const [layQty, setLayQty] = useState(null);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [poOption, setpoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  // const [data, setData] = useState([]);
  const [data, setData] = useState([]);
  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [cutno, setCutNo] = useState(null);
  const [cutdate, setdate] = useState(null);
  const [tableNo, settableNo] = useState(null);
  const [cutBy, setCutBy] = useState(null);
  const [width, setWidth] = useState(null);
  const [length, setLength] = useState(null);
  const [sizeOption, setSizeOption] = useState(null);
  const [markerNo, setMarkerNo] = useState(null);
  const [markerDate, setMarkerDate] = useState(null);
  const [markerBy, setmMrkerBy] = useState(null);
  const [efficiency, setEfficiency] = useState(null);
  const [markerNote, setMarkerNote] = useState(null);
  const [rowNumber, setRowNumber] = useState(0);

  const getColor = (val) => {
    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance.post(`Laycutting/get_color_by_po/${
      encodeURIComponent(val)}`).then((res) => {
      setColorOption(res.data.res);
    });
  };

  const getSizeList = (val) => {
    // setSelectedColor({label:'',value:''})
    setSizeOption(null);
    return instance.post(`Laycutting/get_size_by_po/${val}`).then((res) => {
      setSizeOption(res.data.res);
    });
  };

  const loadPoOptions = (val) => {
    return instance
      .post(
        `Common/PObyBuyerSeasonStyle/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(val)}`
      )
      .then((res) => {
        setpoOption(res.data.res);
      });
  };

  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
    GetReqNo();
    loadYear();
  }, []);

  const GetReqNo = () => {
    return instance.post("Laycutting/get_cutNo_date").then((res) => {
      setCutNo(res.data.res.cutno);
      setdate(res.data.res.cutdate);
    });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadYear = () => {
    return instance.post("Common/GetYear").then((res) => {
      setYearValue(res.data.res);
      var currentYear = new Date().getFullYear();
      //setSelecteYear({label :res.data.res.label === currentYear, value:21})
      // res.data.res.filter(word => word.length > 6)
      res.data.res.filter((element) => {
        if (element.label == currentYear) {
          setSelecteYear({ label: element.label, value: element.value });
        }
      });
    });
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });

    return instance
      .post(`Common/getFloorByCompany/${
        encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(`Common/getStyleBuyerSeason/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(val)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const checkMasterData = () => {
    if (
      selectedCompany.value &&
      selectedFloor.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label &&
      selectedColor.label &&
      selectedYear.label &&
      cutno &&
      cutdate &&
      tableNo &&
      cutBy &&
      length &&
      width &&
      layQty
    ) {
      return true;
    } else {
      return false;
    }
  };

  const checkDetailsData = () => {
    if (data.length > 0) {
      data.forEach((data) => {
        if (
          data.Color &&
          data.RollNo &&
          data.QtyYds &&
          data.LayQty &&
          data.TotalLay &&
          data.CutPcYds &&
          data.ShadeNo
        ) {
          setdetailsData(true);
        } else {
          setdetailsData(false);
        }
      });

      // if (data[0].Color && data[0].RollNo && data[0].QtyYds && data[0].LayQty && data[0].TotalLay && data[0].CutPcYds && data[0].ShadeNo) {
      //     return true;
      // } else {
      //     return false;
      // }
    } else {
      setdetailsData(false);
    }
  };
  const validRatioData = () => {
    if (sizeOption != null) {
      sizeOption.forEach((data) => {
        if (
          data.ratio &&
          data.label &&
          markerNo &&
          markerDate &&
          markerBy &&
          efficiency
        ) {
          setCheckRatioData(true);
        } else {
          setCheckRatioData(false);
        }
      });
    } else {
      setCheckRatioData(false);
    }
  };

  const postAllData = () => {
    checkDetailsData();
    validRatioData();
    const masterData = {};
    masterData.id = 0;
    masterData.cutno = cutno;
    masterData.companyid = selectedCompany.value;
    masterData.floorid = selectedFloor.value;
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.po = selectedPo.label;
    masterData.color = selectedColor.label;
    masterData.layqty = layQty;
    masterData.year = selectedYear.value;
    masterData.cutBy = cutBy;
    masterData.length = length;
    masterData.width = width;
    masterData.cutdate = cutdate;
    masterData.tableNo = tableNo;
    masterData.active = 1;
    masterData.isapproved = 0;

    console.log("Master Data" + masterData);

    const ratioData = {};
    ratioData.markerNo = markerNo;
    ratioData.markerDate = markerDate;
    ratioData.markerBy = markerBy;
    ratioData.efficiency = efficiency;
    ratioData.markerNote = markerNote;
    console.log("Ratio" + sizeOption);
    console.log("Details" + data);

    // if(checkMasterData() && detailsData == true && checkRatioData == true   ){
    //     console.log("Data" + ratioData)
    // }else{
    //     toast.error("Can't save" );
    // }

    const master = { ...masterData, ...globalValue };
    const details = { ...data, ...globalValue };
    const ratio = { ...sizeOption, ...globalValue };
    if (checkMasterData()) {
      instance
        .post("Laycutting/CreateUpdateMaster", JSON.stringify(master))
        .then((res) => {
          if (res.data.res === "Duplicate found") {
            toast.error("Duplicate Found");
          } else {
            setMasterId(parseInt(res.data.res));
            toast.success(`Successfully Saved`);
          }

          if (res.data.res > 0) {
            if (data.length > 0) {
              data.forEach((data) => {
                if (
                  data.Color &&
                  data.RollNo &&
                  data.QtyYds &&
                  data.LayQty &&
                  data.TotalLay &&
                  data.CutPcYds &&
                  data.ShadeNo
                ) {
                  instance
                    .post(
                      "Laycutting/Cut_Lay_Prod_Details",
                      JSON.stringify({
                        id: 0,
                        layprodmasterid: parseInt(res.data.res),
                        color: data.Color,
                        rollno: data.Color,
                        qtyyds: data.QtyYds,
                        layqty: data.LayQty,
                        totallay: data.TotalLay,
                        cutpcyds: data.CutPcYds,
                        shinkage: data.Shrink,
                        shadeno: data.ShadeNo,
                        shortyds: data.ShortYds,
                        remarks: data.Remarks,
                        active: 1,
                        isapproved: 0,
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                      // toast.success(`Successfully Saved Details!!!`)
                    });
                }
              });
            } else {
              toast.error(`Details data not found`);
            }
            debugger;
            if (sizeOption.length > 0) {
              sizeOption.forEach((data) => {
                if (
                  data.label &&
                  markerNo &&
                  markerDate &&
                  markerBy &&
                  efficiency
                ) {
                  instance
                    .post(
                      "Laycutting/Cut_Lay_Prod_Marker_Ratio",
                      JSON.stringify({
                        id: 0,
                        layprodmasterid: parseInt(res.data.res),
                        markerno: markerNo,
                        markerDate: markerDate,
                        by: markerBy,
                        effeciency: efficiency,
                        note: markerNote,
                        size: data.label,
                        ratio: data.ratio,
                        active: 1,
                        isapproved: 0,
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                      // toast.success(`Successfully Saved Ratio!!!`)
                      resetForm();
                    });
                }
              });
            } else {
              toast.error(`Marker Ratio data not found`);
            }
          }
        });
    } else {
      toast.error("Data not saved");
    }

    // if (checkMasterData())
    // {

    // instance.post("CuttingRoomMagt/CreateUpdateMaster", JSON.stringify({
    //     requisitionNo: selectedReq.label,
    //     companyId: selectedCompany.value,
    //     floorId: selectedFloor.value,
    //     deptId: selectedDpt.value,
    //     buyerId: selectedBuyer.value,
    //     seasonId: selectedSeason.value,
    //     styleId: selectedStyle.value,
    //     po: selectedPo.label.toString(),
    //     orderQty: selectedQty.label.toString(),
    //     cutQty: cutQty,
    //     totalCut: totalCut,
    //     balance: balance,
    //     ...globalValue
    // }))
    //     .then((res) => {
    //         if (res.data.res === "Duplicate found") {
    //             toast.error("Duplicate Found");
    //         } else {
    //             setMasterId(parseInt(res.data.res));
    //             toast.success(`Successfully Saved ${masterId}!!!`)
    //         }
    //     })

    // } else {
    //     toast.error("Can't save");
    // }
  };

  const generateRow = () => {
    // for(var i = 0; i<rowNumber; i++){
    //     data.push({
    //         SL: 1,
    //         Color: "Red",
    //         RollNo: "1",
    //         QtyYds: "100",
    //         LayQty: "100",
    //         TotalLay: "200",
    //         CutPcYds: "50",
    //         Shrink: "yes",
    //         ShadeNo: "10",
    //         ShortYds: "5",
    //         Remarks: "fine",
    //     })
    //     console.log("Length"+data.length)
    // }

    const arr = data.length > 0 ? [...data] : [];

    const len = arr.length;

    for (var i = 0; i < rowNumber; i++) {
      arr.push({
        SL: 0,
        Color: "",
        RollNo: "",
        QtyYds: "",
        LayQty: "",
        TotalLay: "",
        CutPcYds: "",
        Shrink: "",
        ShadeNo: "",
        ShortYds: "",
        Remarks: "",
      });
    }
    setData((data) => [...arr]);
  };

  const handleRowAdd = (newData, resolve) => {
    let errorList = [];
    if (
      newData.Color === "" ||
      newData.Color === "undefined" ||
      newData.Color === undefined
    ) {
      errorList.push("Please Enter Bal Qty");
    }
    if (
      newData.RollNo === "" ||
      newData.RollNo === "undefined" ||
      newData.RollNo === undefined
    ) {
      errorList.push("Please Enter Color");
    }
    if (
      newData.QtyYds === "" ||
      newData.QtyYds === "undefined" ||
      newData.QtyYds === undefined
    ) {
      errorList.push("Please Enter Comsumption");
    }

    if (
      newData.LayQty === "" ||
      newData.LayQty === "undefined" ||
      newData.LayQty === undefined
    ) {
      errorList.push("Please Enter Cutting Qty");
    }
    if (
      newData.TotalLay === "" ||
      newData.TotalLay === "undefined" ||
      newData.TotalLay === undefined
    ) {
      errorList.push("Please Enter Description");
    }
    if (
      newData.CutPcYds === "" ||
      newData.CutPcYds === "undefined" ||
      newData.CutPcYds === undefined
    ) {
      errorList.push("Please Enter Factory Issue Qty");
    }

    if (
      newData.ShadeNo === "" ||
      newData.ShadeNo === "undefined" ||
      newData.ShadeNo === undefined
    ) {
      errorList.push("Please Enter Factory UOM");
    }

    if (errorList.length < 1) {
      setData([...data, newData]);
      resolve();
    } else {
      setErrorMessages(errorList);
      setIserror(true);
      resolve();
    }
  };

  const handleRowUpdate = (newData, oldData, resolve) => {
    let errorList = [];
    if (
      newData.Color === "" ||
      newData.Color === "undefined" ||
      newData.Color === undefined
    ) {
      errorList.push("Please Enter Color");
    }
    if (
      newData.RollNo === "" ||
      newData.RollNo === "undefined" ||
      newData.RollNo === undefined
    ) {
      errorList.push("Please Enter RollNo");
    }
    if (
      newData.QtyYds === "" ||
      newData.QtyYds === "undefined" ||
      newData.QtyYds === undefined
    ) {
      errorList.push("Please Enter QtyYds");
    }

    if (
      newData.LayQty === "" ||
      newData.LayQty === "undefined" ||
      newData.LayQty === undefined
    ) {
      errorList.push("Please Enter Cutting Qty");
    }
    if (
      newData.TotalLay === "" ||
      newData.TotalLay === "undefined" ||
      newData.TotalLay === undefined
    ) {
      errorList.push("Please Enter TotalLay");
    }
    if (
      newData.CutPcYds === "" ||
      newData.CutPcYds === "undefined" ||
      newData.CutPcYds === undefined
    ) {
      errorList.push("Please Enter CutPcYds");
    }

    if (
      newData.ShadeNo === "" ||
      newData.ShadeNo === "undefined" ||
      newData.ShadeNo === undefined
    ) {
      errorList.push("Please Enter ShadeNo");
    }

    if (errorList.length < 1) {
      const dataUpdate = [...data];
      const index = oldData.tableData.id;
      dataUpdate[index] = newData;
      setData([...dataUpdate]);
      resolve();
    } else {
      toast.error(...errorList);
      // setErrorMessages(errorList);
      // setIserror(true);
      // resolve();
    }
  };

  const handleRowDelete = (oldData, resolve) => {
    oldData.ischeck = 0;
    var DDdata = { ...oldData, ...globalValue };
    instance
      .post("ProcessBulletIn/CreateUpdateDetails", DDdata)
      .then((res) => {
        const dataDelete = [...data];
        const index = oldData.tableData.id;
        dataDelete.splice(index, 1);

        var newArr = [];
        dataDelete.map((c) => {
          if (parseInt(c.partcode) === parseInt(oldData.partcode)) {
            newArr.push(c);
          }
          return 0;
        });
        var newArrFinal = [];
        newArr.map((d, i) => {
          dataDelete.map((c) => {
            if (d.tableData.id === c.tableData.id) {
              var ind = i + 1;
              d.process_index = d.partcode + "." + (ind > 9 ? ind : "0" + ind);
              newArrFinal.push(d);
              var idata = { ...d, ...globalValue };
              instance
                .post("ProcessBulletIn/CreateUpdateDetails", idata)
                .then((res) => {});
            }
            return 0;
          });
          return 0;
        });

        setData(dataDelete);

        resolve();
      })
      .catch((error) => {
        setErrorMessages(["Delete failed! Server error"]);
        setIserror(true);
        resolve();
      });
  };
  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const onInputChange = (name, data, e) => {
    sizeOption.forEach((element) => {
      if (element.label == data.label) {
        element[name] = e.target.value;
      }
      setSizeOption(sizeOption);
    });
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },

    {
      title: "Color",
      field: "Color",

      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.Color ? props.rowData.Color : props.Color
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Roll No",
      field: "RollNo",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.RollNo ? props.rowData.RollNo : props.RollNo
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Qty (Yds)",
      field: "QtyYds",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.QtyYds ? props.rowData.QtyYds : props.QtyYds
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Lay Qty",
      field: "LayQty",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.LayQty ? props.rowData.LayQty : props.LayQty
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Total Lay",
      field: "TotalLay",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.TotalLay ? props.rowData.TotalLay : props.TotalLay
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Cut Pc Yds",
      field: "CutPcYds",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.CutPcYds ? props.rowData.CutPcYds : props.CutPcYds
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Shinkage",
      field: "Shrink",
      cellStyle: {
        width: 100,
        minWidth: 100,
      },
      headerStyle: {
        width: 100,
        minWidth: 100,
      },
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.Shrink ? props.rowData.Shrink : props.Shrink
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Shade No",
      field: "ShadeNo",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.ShadeNo ? props.rowData.ShadeNo : props.ShadeNo
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Short Yds",
      field: "ShortYds",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.ShortYds ? props.rowData.ShortYds : props.ShortYds
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "Remarks",
      editComponent: (props) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={
              props.rowData.Remarks ? props.rowData.Remarks : props.Remarks
            }
            onChange={(e) => props.onChange(e.target.value)}
          />
        );
      },
    },
  ];

  const resetForm = (e) => {
    // e.preventDefault();
    setColorOption(null);
    setMasterId(null);
    setSelectedColor({ label: "", value: "" });
    setpoOption(null);
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });
    setCompanyValue(null);
    setSelecteCompany({ label: "", value: "" });
    //  setCutNo(null);
    //  setdate(null);
    settableNo("");
    setCutBy("");
    setWidth(0);
    setLength("");
    setSizeOption(null);
    setMarkerNo(null);
    setMarkerDate(null);
    setmMrkerBy(null);
    setEfficiency(null);
    setMarkerNote(null);
    setRowNumber(0);
    setLayQty(0);
    setSizeOption(null);
    setData([]);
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Cut No:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="cutno"
                        disabled
                        defaultValue={cutno}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Date:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                name="cutdate"
                                                style={inputStyle}
                                                disabled
                                                defaultValue={cutdate}
                                                ref={register({ required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div> */}

              {/* <div className="form-group col-md-3">
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required">Year:</label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            render={({ onChange, value }) => (
                                                <Select
                                                    options={yearValue}
                                                    onChange={(e) => {
                                                        onChange(e.label);                                                      
                                                        setSelecteYear({
                                                            label: e.label,
                                                            value: e.value,
                                                        });
                                                       
                                                    }}
                                                    value={{

                                                        value: selectedYear.value,
                                                        label: selectedYear.label,
                                                    }}

                                                />
                                            )}
                                            name="year"
                                            control={control}
                                        />
                                    </div>
                                </div>
                            </div> */}

              {/* <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Table No:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                style={inputStyle}
                                                name="cutQty"
                                                min="0"
                                                step="0.01"
                                                value={tableNo}
                                                ref={register({ required: true })}
                                                onChange={(e) => {
                                                    settableNo(e.target.value)
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div> */}
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required"> Company: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={company ? company : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              loadFloor(val.value),
                              setSelecteCompany({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedCompany.label,
                            value: selectedCompany.value,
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
                    <label className="control-label required"> Floor: </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={floor ? floor : []}
                          onChange={(val) => {
                            onChange(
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
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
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
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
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
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Style:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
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
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedPo({ label: "", value: "" }),
                              setpoOption([]),

                              loadPoOptions(val.value)
                            )
                          }
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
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
                    <label className="control-label required">PO:</label>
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              }),

                              getColor(val.label),
                              getSizeList(val.label)
                            )
                          }
                          value={{
                            label: selectedPo ? selectedPo.label : "",
                            value: selectedPo ? selectedPo.label : "",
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
                              })
                            )
                          }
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Marker By:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="cutBy"
                        min="0"
                        step="0.01"
                        value={cutBy}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setCutBy(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Length:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        name="length"
                        value={length}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLength(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Width:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="text"
                        style={inputStyle}
                        ref={register({ required: true })}
                        name="width"
                        value={width}
                        onChange={(e) => {
                          setWidth(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Lay QTY:
                    </label>
                    <div className="col-md-7">
                      <input
                        type="number"
                        style={inputStyle}
                        name="layQty"
                        min="0"
                        step="0.01"
                        value={layQty}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setLayQty(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Row Number:
                    </label>
                    <div className="col-md-4">
                      <input
                        type="number"
                        style={inputStyle}
                        name="rowNumber"
                        min="0"
                        step="0.01"
                        value={rowNumber}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setRowNumber(e.target.value);
                        }}
                      />
                      <span></span>
                    </div>

                    <button
                      type="button"
                      style={{ fontSize: "12px", height: "30px" }}
                      className="btn btn-info btn-md"
                      onClick={generateRow}
                      data-toggle="tooltip"
                      data-placement="Add Node After"
                      title="Add Node After"
                      // disabled={disableValue}
                    >
                      <i className="fa fa-plus-square"> </i> Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {sizeOption && (
        <div
          className="card-body"
          style={{
            backgroundColor: "rgb(149 148 142 / 45%)",
            paddingTop: "10px",
          }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Marker No:
                  </label>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="markerNo"
                      defaultValue={markerNo}
                      onChange={(e) => {
                        setMarkerNo(e.target.value);
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Date:
                  </label>
                  <div className="col-md-8">
                    {/* <input
                                                type="text"
                                                style={inputStyle}
                                                name="markerDate"
                                               
                                                defaultValue={markerDate}
                                                onChange = {(e)=>{
                                                    setMarkerDate(e.target.value)
                                              }}
                                                
                                                ref={register({ required: true })}
                                            /> */}
                    <input
                      type="date"
                      style={inputStyle}
                      name="markerDate"
                      id="markerDate"
                      defaultValue={markerDate}
                      onChange={(e) => {
                        setMarkerDate(e.target.value);
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">By:</label>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="markerBy"
                      defaultValue={markerBy}
                      onChange={(e) => {
                        setmMrkerBy(e.target.value);
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5 control-label required">
                    Efficiency:
                  </label>
                  <div className="col-md-7">
                    <input
                      type="number"
                      style={inputStyle}
                      name="efficiency"
                      defaultValue={efficiency}
                      onChange={(e) => {
                        setEfficiency(e.target.value);
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Note:</label>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="markerNote"
                      multiple
                      defaultValue={markerNote}
                      onChange={(e) => {
                        setMarkerNote(e.target.value);
                      }}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ width: "80%", height: "100%", overflow: "auto" }}>
            <table className="table table-bordered table-hover">
              <thead>
                <tr style={{ textAlign: "center" }}>
                  <span
                    style={{
                      paddingTop: "5px",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Size:
                  </span>
                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <th
                        key={idx + 1}
                        style={{
                          verticalAlign: "middle",
                          textAlign: "center",
                          backgroundColor: "rgb(85 118 218 / 86%)",
                          color: "white",
                        }}
                      >
                        <h5>
                          {" "}
                          <b>{element.label}</b>
                        </h5>
                      </th>
                    ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ textAlign: "center" }}>
                  <span
                    style={{
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Ratio:
                  </span>

                  {sizeOption &&
                    sizeOption.map((element, idx) => (
                      <>
                        <td
                          key={idx + 9}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={inputStyle}
                            name="ratio"
                            type="number"
                            defaultValue={element.label}
                            onChange={(e) => onInputChange("ratio", element, e)}
                          />
                        </td>
                      </>
                    ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* {data.length>0 && ( */}
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            columns={columns}
            title="Laywise Cut Details"
            icons={tableIcons}
            data={data}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
            localization={{
              toolbar: {
                exportCSVName: "Export Excel",
                exportPDFName: "Export PDF",
              },
            }}
            options={{
              exportButton: true,
              exportAllData: true,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "12px",
              },
              maxBodyHeight: 400,
              actionsColumnIndex: -1,
              addRowPosition: "last",
              overflowY: "scroll",
            }}
            editable={{
              onRowAdd: (newData) =>
                new Promise((resolve, reject) => {
                  setTimeout(() => {
                    handleRowAdd(newData, resolve);
                  }, 10);
                }),
              onRowUpdate: (newData, oldData) =>
                new Promise((resolve, reject) => {
                  setTimeout(() => {
                    handleRowUpdate(newData, oldData, resolve);
                    resolve();
                  }, 10);
                }),
              onRowDelete: (oldData) =>
                new Promise((resolve, reject) => {
                  setTimeout(() => {
                    const dataDelete = [...data];
                    const index = oldData.tableData.id;
                    dataDelete.splice(index, 1);
                    setData([...dataDelete]);

                    resolve();
                  }, 1000);
                }),
            }}
          />
        </Grid>
      </Grid>
      {/* )} */}

      {/* {masterId && (
                <div className="col-lg-12" style={{ marginTop: "3em" }}>
                    <div className="pull-right" style={{ marginRight: "1.5em" }}>
                        <button
                            className="btn btn-primary"
                            onClick={handleRowAdd}
                            disabled={!masterId}
                        > <i className="fa fa-floppy-o "></i>
                            Submit
                        </button>
                        <button
                            disabled={!masterId}
                            className="btn btn-danger"

                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )} */}
      <div>
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              <button
                className="btn btn-primary"
                onClick={postAllData}
                disabled={masterId}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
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
    </>
  );
}
export default LaywiseCuttingEntryCreate;
