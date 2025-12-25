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
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import { confirmAlert } from "react-confirm-alert";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";

function InspectionOfferList() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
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
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

  const [isView, setisView] = useState(false);
  const [userList, setUserList] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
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

  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  // const [inspectionOfferDate, setInspectionOfferDate] = useState("");

  const [inspectionOfferDate, setInspectionOfferDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [isDisplay, setIsDisplay] = useState(false);


  useEffect(() => {
    getGridList(0, 0, 0, 0, 0);
    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);
    loadUserOptions();
    GetUserDeletepermission();

    // console.log(selectedUser.label, selectedUser.value);
    //getDate();
  }, []);

  const GetUserDeletepermission = async () => {
    debugger;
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
        console.log(err);
      });
  };

  const getGridList = async (buyerId, seasonId, styleId, po, OfferDate) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    debugger;
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;
    var param5 = OfferDate ? OfferDate : 0;

    // var param1 =
    //   buyerId == undefined
    //     ? selectedBuyer.value == "" || undefined
    //       ? 0
    //       : selectedBuyer.value
    //     : buyerId;
    // var param2 =
    //   seasonId == undefined
    //     ? selectedSeason.value == "" || undefined
    //       ? 0
    //       : selectedSeason.value
    //     : seasonId;
    // var param3 =
    //   styleId == undefined
    //     ? selectedStyle.value == "" || undefined
    //       ? 0
    //       : selectedStyle.value
    //     : styleId;
    // var param4 =
    //   po == undefined
    //     ? selectedPo.label == "" || undefined
    //       ? 0
    //       : selectedPo.label
    //     : po;
    // var param5 = OfferDate ? OfferDate : 0;

    await instance
      .post(
        `Inspection/Fin_Inspection_Master_Grid/?param1=` +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
        data
      )
      .then((res) => {
        debugger;
        setData(res.data.res);
        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    //debugger;
    return instance
      .post(`Common/GetDropDownUser/${
        encodeURIComponent(id)}`)
      .then((res) => setUserList(res.data.res));
  };

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setInspectionOfferDate(today);
  };

  const loadBuyer = () => {
    return instance
      .post(`Inspection/get_inspection_list_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(`Inspection/get_inspection_list_season_by_buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    //debugger;
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Inspection/get_inspection_list_style_by_season/${
          encodeURIComponent(param1)}/${
            encodeURIComponent(param2)}/${
              encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, poNo) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = poNo ? poNo : 0;

    instance
      .post(
        `Inspection/get_inspection_list_po_by_buyer_season_style/${
          encodeURIComponent(param1)}/${
            encodeURIComponent(param2)}/${
              encodeURIComponent(param3)}/${
                encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  // handle Edit
  const handleEdit = (id) => {
    history.push({
      pathname: "/inspection-offer/inspection-offer-edit/" + id,
    });
  };

  // handle Row Delete
  const handleDelete = (row) => {
    var finaldata = {};
    //debugger;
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
                    "Inspection/DeleteInspectionMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(0, 0, 0, 0, 0);
                        resetForm();
                      }, 1200);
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

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      left: true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "INSPECTION OFFER DATE",
      field: "inspectionOfferDate",
      left: true,
      //   hidden: true,
    },
    {
      title: "INSPECTIONSED BY",
      field: "userName",
      //   hidden: true,
    },
    {
      title: "TOTAL INSPECTION QTY",
      field: "inspectionTotalCartonQty",
    },
    {
      title: "ACTION",
      //name: "Action",
      screenLeft: true,
      //selector: (row) => (
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              // disabled={row.isapproved == 1 ? true : false}
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {/* </li> */}
            {/* <li className="list-inline-item"> */}
            {isdeletePermit === true && (
              <button
                disabled={row.isapproved == 1 ? true : false}
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    //setColorOption([]);
    //setSelectedColor({ label: "", value: "" });
    setInspectionOfferDate("");

    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);
    getGridList(0, 0, 0, 0, 0);

    //getDate();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setTotalDisplay(false);
  };

  const AddNew = () => {
    history.push("/inspection-offer/inspection-offer-create");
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
                    <label className="col-md-4 control-label">
                      Ins. Offer Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={inspectionOfferDate}
                        value={inspectionOfferDate}
                        onChange={(e) => {
                          setInspectionOfferDate(e.target.value);
                          getGridList(
                            selectedBuyer.value,
                            selectedSeason.value,
                            selectedStyle.value,
                            selectedPo.label,
                            e.target.value
                          );
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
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

                            getGridList(
                              e.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              selectedPo.label,
                              inspectionOfferDate
                            );

                            //setStyleOption([]);
                            //setSelectedStyle({ label: "", value: "" });
                            //setPoOption([]);
                            //setSelectedPo({ label: "", value: "" });
                            // setColorOption([]);
                            // setSelectedColor({ label: "", value: "" });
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
                              //setStyleOption([]);
                              //setSelectedStyle({ label: "", value: "" });

                              //handleChangeSeason(selectedBuyer.value,e.value);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyle(selectedBuyer.value, e.value, 0);
                              getGridList(
                                selectedBuyer.value,
                                e.value,
                                selectedStyle.value,
                                selectedPo.label,
                                inspectionOfferDate
                              );
                              //setPoOption([]);
                              //setSelectedPo({ label: "", value: "" });
                              // setColorOption([]);
                              // setSelectedColor({ label: "", value: "" });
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
                              //setPoOption([]),
                              //setSelectedPo({ label: "", value: "" }),
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              ),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              getGridList(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                selectedPo.label,
                                inspectionOfferDate
                              )
                              // setColorOption([]),
                              // setSelectedColor({ label: "", value: "" })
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
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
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
                              // setColorOption([]),
                              // setSelectedColor({ label: "", value: "" }),

                              //handleChangePo(val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              getGridList(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                val.value,
                                inspectionOfferDate
                              )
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label "> </label>
                  </div>
                  {/* <div className="col-lg-4 ">
                    <button
                      id="btnAddNew"
                      className="btn btn-primary"
                      style={{ padding: "0.84rem 3.14rem" }}
                      // style={{ padding: "15px", marginLeft: "150px" }}
                      type="button"
                      onClick={getGridList}
                    >
                      <i className="fa fa-search"></i>Find
                      
                    </button>
                  </div> */}
                  <div className="col-lg-4 ">
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* New Row Added  */}
            {totalDisplay && (
              <div className="form-row justify-content-md-end ">
                <div className="form-group col-md-3">
                  <div className="row  bg-info p-2 mr-3 ">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Total Send Carton:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalBalance}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="col-md-2 pb-4">
        <button
          id="btnAddNew"
          className="btn btn-primary"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <ToastLoad />
      {isDisplay == true && (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <MaterialTable
              title=""
              //onSelectionChange={handleSelectChange}
              columns={columns}
              data={data.items}
              icons={tableIcons}
              style={{
                // whiteSpace: "pre",
                overflowY: "auto",
                textOverflow: "ellipsis",
              }}
              options={{
                selection: false,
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
                maxBodyHeight: "900px",
                minBodyHeight: "300px",
                overflowY: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
              }}
            />
          </Grid>
        </Grid>
      )}

      {/* <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title="Inspection Offer"
            columns={columns}
            data={data.items}
            icons={tableIcons}
            // options={{
            //   paging: false,
            //   headerStyle: {
            //     position: "sticky",
            //     top: "0",
            //     backgroundColor: "#066791",
            //     color: "#fff",
            //     fontSize: "10px",
            //   },
            //   maxBodyHeight: "500px",

            //   selection: true,
            // }}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              showTitle: false,
              toolbar: false,
              search: false,
              paging: false,
              headerStyle: {
                position: "static",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                // <--- ADD THIS AND IT WILL WORK
                height: 10,
                fontSize: "14px",
                overflow: "hidden",
              },
              cellStyle: {
                backgroundColor: "#05AABE",
                color: "#fff",
                height: "15px",
                padding: "1px",
                //textAlign: "center",
                textAlign: "left",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "10px",
                padding: "1px",
              },
              width: "600px",
              maxBodyHeight: "500px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid> */}
    </>
  );
}
export default InspectionOfferList;
