import React, { useContext, useState, useEffect } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import instance from "src/axios/axiosHeader";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import tableIcons from "src/views/table_mui/TableMui";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { parseInt } from "lodash";
import { Button, Modal } from "react-bootstrap";
import MaterialTable from "material-table";

function PackingEntryList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const AddNew = () => {
    history.push("/packing/packing-create");
  };

  // const AddNew = () => {
  //   var url = window.location.href.split("#")[0];

  //   window.open(
  //     url + "#/packing/packing-create",
  //     "_blank",
  //     "noopener,noreferrer"
  //   );
  // };

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [data, setData] = useState([]);
  const [assortmentData, setAssortmentData] = useState([]);
  const [caseSlData, setCaseSlData] = useState([]);

  const [ReportData, setReportData] = useState([
    23, 18, 93, 1, 22, 25, 15, 64, 11, 3, 106, 26,
  ]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const globalValue = useContext(GlobalValue);
  const [showModalSendTo, setShowModalSendTo] = useState(false);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [impactAssortNo, setImpactAssortNo] = useState(null);
  const [impactCountry, setImpactCountry] = useState(null);
  const [impactAssortment, setImpactAssortment] = useState(null);

  const [showModalCaseSl, setShowModalCaseSl] = useState(false);
  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);

  useEffect(() => {
    loadBuyer();
    handleChangeBuyer(0);
    loadStyle(0, 0);
    loadPo(0, 0, 0, 0);
    getGridList(
      fromdate ? fromdate : 0,
      todate ? todate : 0,
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyle.value ? selectedStyle.value : 0,
      selectedPo.value ? selectedPo.value : 0
    );
    GetUserDeletepermission();
  }, [page]);

  const GetUserDeletepermission = async () => {
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
      });
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const handleCloseSendTo = () => {
    setShowModalSendTo(false);
    setAssortmentData([]);
    setIsSubmitDisabled(false);
    setImpactAssortNo("");
    setImpactCountry("");
    setImpactAssortment("");
  };

  const handleOpenSendTo = () => {
    setShowModalSendTo(true);
  };

  const handleCloseCaseSl = () => {
    setShowModalCaseSl(false);
    setCaseSlData([]);
    setIsSubmitDisabled(false);
  };

  const handleOpenCaseSl = () => {
    setShowModalCaseSl(true);
  };

  const loadBuyer = () => {
    instance
      .post(`PackingList/get_packing_list_buyer_for_search`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `PackingList/get_packing_list_season_for_search/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyer, season) => {
    instance
      .post(
        `PackingList/get_packing_list_style_for_search/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        console.log(res);
        setStyleOption(res.data.res);
      });
  };

  const loadPo = (buyerid, seasonid, styleid, pono) => {
    instance
      .post(
        `PackingList/get_packing_list_po_for_search/${encodeURIComponent(
          buyerid ? buyerid : 0
        )}/${encodeURIComponent(seasonid ? seasonid : 0)}/${encodeURIComponent(
          styleid ? styleid : 0
        )}/${encodeURIComponent(pono ? pono : 0)}`
      )
      .then((res) => {
        console.log(res);
        setPoOption(res.data.res);
      });
  };

  const getAssortmentData = async (vPackingMstId) => {
    instance
      .post(
        `PackingList/get_pack_List_ctn_sl/${encodeURIComponent(vPackingMstId)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setAssortmentData(result);
          setCaseSlData(result);
        }
      });
  };

  const getGridList = async (fdate, tdate, byr, sgn, styl, po) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = byr ? byr : "0";
    var param2 = sgn ? sgn : "0";
    var param3 = styl ? styl : "0";
    var param4 = po ? encodeURIComponent(po) : "0";
    var param5 = globalValue.userid;
    var param6 = fdate ? fdate : "0";
    var param7 = tdate ? tdate : "0";

    await instance
      .post(
        "PackingList/Packing_List_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6 +
          "&param7=" +
          param7,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListForReset = async () => {
    var data = {
      skip: 1,
      take: 15,
    };

    var param1 = "0";
    var param2 = "0";
    var param3 = "0";
    var param4 = "0";
    var param5 = globalValue.userid;
    var param6 = "0";
    var param7 = "0";

    await instance
      .post(
        "PackingList/Packing_List_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6 +
          "&param7=" +
          param7,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleEdit = (id) => {
    var url = window.location.href.split("#")[0];

    window.open(
      url + "#/packing/packing-edit/" + id,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleDelete = (row) => {
    var finaldata = {};

    var finaldata = {
      id: row.id,
      ...globalValue,
    };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    "PackingList/DeletePackingListMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) == 999) {
                      toast.error(
                        "Data not deleted (This PO already inspection offered)"
                      );
                    } else {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(0, 0, 0, 0, 0, 0);
                      }, 200);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  const handlePackingSlRearrange = (row) => {
    var finaldata = {};

    var finaldata = {
      id: row.id,
      buyerid: row.buyerid,
      ...globalValue,
    };

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            {/* <h1>Are you sure?</h1> */}
            <p>You want to rearrange carton serial?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(
                    "PackingList/PackingListSlRearrange",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) > 0) {
                      toast.success(
                        "Cartor Serial Rearrange SuccessFully Completed"
                      );
                      setTimeout(function () {
                        getGridList(
                          fromdate ? fromdate : 0,
                          todate ? todate : 0,
                          selectedBuyer.value ? selectedBuyer.value : 0,
                          selectedSeason.value ? selectedSeason.value : 0,
                          selectedStyle.value ? selectedStyle.value : 0,
                          selectedPo.value ? selectedPo.value : 0
                        );
                      }, 200);
                    } else {
                      toast.error("Error.....");
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
                onClose();
              }}
            >
              Yes
            </button>
          </div>
        );
      },
    });
  };

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setFromDate("");
    setToDate("");

    loadBuyer();
    handleChangeBuyer(0);
    loadStyle(0, 0);
    loadPo(0, 0, 0, 0);
    setData([]);

    getGridListForReset();
  };

  var columns = [
    {
      name: "pack. no",
      selector: "id",
      wrap: true,
    },
    {
      name: "buyer",
      selector: "buyerName",
      wrap: true,
      width: "80px",
    },
    {
      name: "season",
      selector: "season",
      wrap: true,
    },
    {
      name: "style",
      selector: "style",
      wrap: true,
    },
    {
      name: "po",
      selector: "po",
      wrap: true,
    },
    {
      name: "Date",
      selector: "packingListDate",
      wrap: true,
    },
    {
      name: "com",
      selector: "factoryAddress",
      wrap: true,
    },
    {
      name: "del. Add",
      selector: "deliveryAddress",
      wrap: true,
      width: "100px",
    },
    // {
    //   name: "description",
    //   selector: "description",
    // },
    {
      name: "CTN (PCS)",
      selector: (row) => `${row.cartonQty}(${row.pcsQty})`,
      wrap: true,
    },
    // {
    //   name: "pcs",
    //   selector: "pcsQty",
    //   wrap: true,
    // },
    // {
    //   name: "cbm",
    //   selector: "cbm",
    //   wrap: true,
    // },
    {
      name: "ACTION",
      left: true,
      width: "50%",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-outline-secondary btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
              onClick={() => {
                handleViews(row.buyerid, row.packidwithpono);

                // if (ReportData.includes(parseInt(row.buyerid))) {
                //   handleViews(row.buyerid, row.packidwithpono);
                // } else {
                //   PackingListReport(row.id);
                // }
              }}
              type="button"
            >
              Report
            </button>
            <button
              disabled={row.StatusDesc == 1 ? true : false}
              className="btn btn-outline-secondary btn-sm"
              onClick={() => handleEdit(row.id)}
              type="button"
              height="5px"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true && (
              <button
                disabled={row.status == 1 ? true : false}
                className="btn btn-outline-danger btn-sm"
                onClick={() => handleDelete(row)}
                type="button"
                height="5px"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
            <button
              className="btn btn-outline-primary btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
              onClick={() => {
                handlePackingSlRearrange(row);
              }}
              type="button"
            >
              CTN SL Rearrange
            </button>
            <button
              className="btn btn-outline-success btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
              onClick={() => {
                getAssortmentData(row.id);
                handleOpenSendTo();
              }}
              type="button"
              // disabled={row.buyerid == 22 ? false : true}
            >
              assortment
            </button>
            <button
              className="btn btn-outline-primary btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
              onClick={() => {
                getAssortmentData(row.id);
                handleOpenCaseSl();
              }}
              type="button"
              // disabled={row.buyerid == 25 ? false : true}
            >
              assign case sl
            </button>
            <button
              className="btn btn-outline-primary btn-sm"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
              onClick={() => {
                debugger;
                // setTimeout(function () {
                //   sendPkListNotificationToKafka(row.id, row.buyerid, row.po);
                // }, 200);
                setTimeout(function () {
                  handleViews(row.buyerid, row.packidwithpono);
                }, 200);
              }}
              type="button"
            >
              file down
            </button>
          </li>
        </ul>
      ),
      // grow: 3,
    },
  ];

  var AssortmentColumns = [
    {
      title: "Sl",
      field: "SerialNo",
      defaultSort: "asc",
    },
    {
      title: "Ctn No",
      field: "CartonSlNo",
      cellStyle: {
        width: "100px",
        minWidth: "100px",
      },
      headerStyle: {
        width: "100px",
        minWidth: "100px",
      },
    },
    {
      title: (
        <span>
          AS ST.
          <span style={{ color: "red", fontSize: "18px", paddingTop: "15px" }}>
            *
          </span>
        </span>
      ),
      field: "AssortNo",
      cellStyle: {
        width: "100px",
        minWidth: "100px",
      },
      headerStyle: {
        width: "100px",
        minWidth: "100px",
      },
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.AssortNo}
            onChange={(e) => {
              props.AssortNo = e.target.value;
              setAssortmentData((assortmentData) => [...assortmentData]);
            }}
          />
        );
      },
    },
    {
      title: (
        <span>
          Country
          <span style={{ color: "red", fontSize: "18px", paddingTop: "15px" }}>
            *
          </span>
        </span>
      ),
      field: "Country",
      cellStyle: {
        width: "150px",
        minWidth: "150px",
      },
      headerStyle: {
        width: "150px",
        minWidth: "150px",
      },
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.Country}
            onChange={(e) => {
              props.Country = e.target.value;
              setAssortmentData((assortmentData) => [...assortmentData]);
            }}
          />
        );
      },
    },
    {
      title: "Assortment",
      field: "Assortment",
      cellStyle: {
        width: "200px",
        minWidth: "200px",
      },
      headerStyle: {
        width: "200px",
        minWidth: "200px",
      },
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            value={props.Assortment}
            onChange={(e) => {
              props.Assortment = e.target.value;
              setAssortmentData((assortmentData) => [...assortmentData]);
            }}
          />
        );
      },
    },
    {
      title: "Color",
      field: "Color",
      cellStyle: {
        width: "100px",
        minWidth: "100px",
      },
      headerStyle: {
        width: "100px",
        minWidth: "100px",
      },
    },
    {
      title: "Size",
      field: "Size",
      // cellStyle: {
      //   width: "200px",
      //   minWidth: "200px",
      // },
      // headerStyle: {
      //   width: "200px",
      //   minWidth: "200px",
      // },
    },
    {
      title: "PCB",
      field: "PCB",
    },
    {
      title: "Ctn Qty",
      field: "CartonQty",
    },
    {
      title: "Pcs Qty",
      field: "PcsQty",
    },
    {
      title: "ctn type",
      field: "ItemStatus",
    },
    // {
    //   title: "Cbm",
    //   field: "CbmName",
    // },
  ];

  var CaseSlColumns = [
    {
      title: "Sl",
      field: "SerialNo",
      defaultSort: "asc",
    },
    {
      title: "Ctn No",
      field: "CartonSlNo",
      cellStyle: {
        width: "100px",
        minWidth: "100px",
      },
      headerStyle: {
        width: "100px",
        minWidth: "100px",
      },
    },
    {
      title: (
        <span>
          start case sl
          <span style={{ color: "red", fontSize: "18px", paddingTop: "15px" }}>
            *
          </span>
        </span>
      ),
      field: "StartCaseSl",
      cellStyle: {
        width: "150px",
        minWidth: "150px",
      },
      headerStyle: {
        width: "150px",
        minWidth: "150px",
      },
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.StartCaseSl ? props.StartCaseSl : ""}
            onChange={(e) => {
              props.StartCaseSl = e.target.value;
              setCaseSlData((caseSlData) => [...caseSlData]);
            }}
          />
        );
      },
    },
    {
      title: (
        <span>
          end case sl
          <span style={{ color: "red", fontSize: "18px", paddingTop: "15px" }}>
            *
          </span>
        </span>
      ),
      field: "EndCaseSl",
      cellStyle: {
        width: "150px",
        minWidth: "150px",
      },
      headerStyle: {
        width: "150px",
        minWidth: "150px",
      },
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.EndCaseSl ? props.EndCaseSl : ""}
            onChange={(e) => {
              props.EndCaseSl = e.target.value;
              setCaseSlData((caseSlData) => [...caseSlData]);
            }}
          />
        );
      },
    },
    {
      title: "Color",
      field: "Color",
      cellStyle: {
        width: "100px",
        minWidth: "100px",
      },
      headerStyle: {
        width: "100px",
        minWidth: "100px",
      },
    },
    {
      title: "Size",
      field: "Size",
      // cellStyle: {
      //   width: "200px",
      //   minWidth: "200px",
      // },
      // headerStyle: {
      //   width: "200px",
      //   minWidth: "200px",
      // },
    },
    {
      title: "PCB",
      field: "PCB",
    },
    {
      title: "Ctn Qty",
      field: "CartonQty",
    },
    {
      title: "Pcs Qty",
      field: "PcsQty",
    },
    {
      title: "ctn type",
      field: "ItemStatus",
    },
    // {
    //   title: "Cbm",
    //   field: "CbmName",
    // },
  ];

  const PackingListReport = (packingMasterId) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/PackingList/PackingList.aspx?";
    src = src + "tkcnfrce=" + Token + "&PackingListId=" + packingMasterId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleViews = (BuyerId, PoNo) => {
    if (BuyerId && PoNo) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Finishing/BuyerWisePackingList/BuyerWisePackingList.aspx?";
      src = src + "tkcnfrce=" + Token + "&BuyerId=" + BuyerId + "&PoNo=" + PoNo;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  // const sendPkListNotificationToKafka = (packingId, buyerId, PoNo) => {
  //   debugger;
  //   instance
  //     .post(
  //       `Challan/get_export_pk_list_notification/${encodeURIComponent(
  //         packingId
  //       )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(PoNo)}`
  //     )
  //     .then((rlt) => {
  //       toast.success(`Sended to kafka`);
  //       console.log("Test");
  //     });
  // };

  const postAllData = () => {
    var DetailArray = [],
      vStatus = 0;

    assortmentData.forEach((elem) => {
      if (parseInt(elem.AssortNo) > 0 && elem.Country) {
        DetailArray.push({
          id: elem.Id,
          serialno: elem.SerialNo,
          packingmstid: elem.PackingMstId,
          assortno: parseInt(elem.AssortNo) ? parseInt(elem.AssortNo) : 0,
          assortment: elem.Assortment,
          country: elem.Country,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      } else {
        vStatus = 1;
      }
    });

    if (parseInt(vStatus) == 0) {
      if (DetailArray.length > 0) {
        instance
          .post(
            "PackingList/AddUpdatePkListAssortment",
            JSON.stringify(DetailArray)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Updated`);

              setTimeout(function () {
                // resetForm();
                // backToList();
                handleCloseSendTo();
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
      toast.error(`Details data not found`);
    }
  };

  const postCaseSlData = () => {
    debugger;
    var DetailArray = [],
      vStatus = 0;

    caseSlData.forEach((elem) => {
      if (parseInt(elem.StartCaseSl) && parseInt(elem.EndCaseSl)) {
        DetailArray.push({
          id: elem.Id,
          serialno: elem.SerialNo,
          packingmstid: elem.PackingMstId,
          startcasesl: elem.StartCaseSl.toString(),
          endcasesl: elem.EndCaseSl.toString(),
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      } else {
        vStatus = 1;
      }
    });

    if (parseInt(vStatus) == 0) {
      if (DetailArray.length > 0) {
        instance
          .post(
            "PackingList/AddUpdatePkListCaseSl",
            JSON.stringify(DetailArray)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Updated`);

              setTimeout(function () {
                handleCloseCaseSl();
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
      toast.error(`Details data not found`);
    }
  };

  const impactAsSt = () => {
    if (parseInt(impactAssortNo) > 0 && impactCountry) {
      assortmentData.forEach((elem) => {
        elem.AssortNo = impactAssortNo;
        elem.Assortment = impactAssortment;
        elem.Country = impactCountry;
      });

      setAssortmentData((assortmentData) => [...assortmentData]);

      setImpactAssortNo("");
      setImpactCountry("");
      setImpactAssortment("");
    } else {
      toast.error(`Please enter all required filed`);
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
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">From Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      //defaultValue={fromdate}
                      value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">To Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todate}
                      onChange={(e) => {
                        setToDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            loadPo(e.value, "0", "0", 0);
                            setSelectedPo({
                              label: "",
                              value: "",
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
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              loadStyle(selectedBuyer.value, e.value, 0);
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-8">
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
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
                          }}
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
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
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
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
              <div className="form-group col-md-12  d-flex justify-content-end">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  // onClick={resetForm}
                  onClick={() => {
                    setData([]);
                    getGridList(
                      fromdate ? fromdate : 0,
                      todate ? todate : 0,
                      selectedBuyer.value ? selectedBuyer.value : 0,
                      selectedSeason.value ? selectedSeason.value : 0,
                      selectedStyle.value ? selectedStyle.value : 0,
                      selectedPo.value ? selectedPo.value : 0
                    );
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
            style={{ borderRadius: "5px" }}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
      </div>
      <ToastLoad />
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <DataTable
            style={{ overflow: "auto" }}
            title=""
            columns={columns}
            data={data.items}
            icons={tableIcons}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={data.totalCount}
            paginationPerPage={countPerPage}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
          />
        </Grid>
      </Grid>

      {/* ------------Assortment Modal------------------------------------ */}
      <React.Fragment>
        <Modal
          show={showModalSendTo}
          onHide={() => handleCloseSendTo()}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            // onClick={(e) => {
            //   handleCloseSendTo();
            // }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                ASSIGN ASSORTMENT
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="form-row">
              <div className="form-group col-md-2 pt-1">
                <div className="row p-0">
                  <div className="col-md-4 text-right pb-0">
                    <label className="control-label required">AS ST.:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="number"
                      style={inputStyle}
                      name="impactAssortNo"
                      id="impactAssortNo"
                      value={impactAssortNo}
                      onChange={(e) => {
                        setImpactAssortNo(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-4  pt-1">
                <div className="row p-0">
                  <div className="col-md-3 text-right pb-0">
                    <label className="control-label required">Country:</label>
                  </div>
                  <div className="col-md-9 pb-0">
                    <input
                      type="text"
                      style={inputStyle}
                      name="impactCountry"
                      id="impactCountry"
                      value={impactCountry}
                      onChange={(e) => {
                        setImpactCountry(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-4  pt-1">
                <div className="row p-0">
                  <div className="col-md-3 text-right pb-0">
                    <label className="control-label">Assortment:</label>
                  </div>
                  <div className="col-md-9 pb-0">
                    <input
                      type="text"
                      style={inputStyle}
                      name="impactAssortment"
                      id="impactAssortment"
                      value={impactAssortment}
                      onChange={(e) => {
                        setImpactAssortment(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2 ">
                <Button
                  variant="primary"
                  onClick={() => {
                    impactAsSt();
                  }}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fas fa-bolt" style={{ color: "yellow" }}></i>
                  Impact
                </Button>
              </div>
            </div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={AssortmentColumns}
                  title="Packing Details"
                  icons={tableIcons}
                  data={assortmentData}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: false,
                    paging: false,
                    search: false,
                    toolbar: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      paddingTop: "4px",
                      paddingBottom: "4px",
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
              onClick={() => {
                setIsSubmitDisabled(true);
                postAllData();
              }}
              style={{ borderRadius: "4px" }}
              disabled={isSubmitDisabled}
            >
              Save
            </Button>
            <Button
              variant="danger"
              onClick={(e) => {
                handleCloseSendTo();
              }}
              style={{ borderRadius: "4px" }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      {/* ------------Case Sl Modal------------------------------------ */}
      <React.Fragment>
        <Modal
          show={showModalCaseSl}
          onHide={() => handleCloseCaseSl()}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            // onClick={(e) => {
            //   handleCloseSendTo();
            // }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                ASSIGN CASE SL
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={CaseSlColumns}
                  title="Packing Details"
                  icons={tableIcons}
                  data={caseSlData}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: false,
                    paging: false,
                    search: false,
                    toolbar: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      paddingTop: "4px",
                      paddingBottom: "4px",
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
              onClick={() => {
                setIsSubmitDisabled(true);
                postCaseSlData();
              }}
              style={{ borderRadius: "4px" }}
              disabled={isSubmitDisabled}
            >
              Save
            </Button>
            <Button
              variant="danger"
              onClick={(e) => {
                handleCloseCaseSl();
              }}
              style={{ borderRadius: "4px" }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default PackingEntryList;
