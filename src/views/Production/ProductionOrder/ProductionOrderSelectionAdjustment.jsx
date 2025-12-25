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
import makeAnimated from "react-select/animated";
import ReportBaseURL from "src/axios/ReportUrl";

function ProductionOrderSelectionAdjustment() {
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
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const globalValue = useContext(GlobalValue);

  const [data, setData] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadBrand = (buyerId) => {
    return instance.post(`Common/Get_Brand_By_Buyer/${buyerId}`).then((res) => {
      setBrandOption(res.data.res);
    });
  };

  const loadSeason = (buyerId, brandId) => {
    return instance
      .post(
        `master_po_management/get_order_selection_season/${buyerId}/${brandId}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadIman = (seasonId) => {
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value ? selectedBrand.value : "0";

    return instance
      .post(
        `master_po_management/get_order_selection_style/${buyerId}/${brandId}/${seasonId}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const getOrderSelectionData = () => {
    setData([]);
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value ? selectedBrand.value : "0";
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;

    if (buyerId && seasonId && styleId) {
      instance
        .post(
          `master_po_management/get_order_selection_adjust_data/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(styleId)}`
        )
        .then((res) => {
          debugger;
          var value = JSON.parse(res.data.res);
          setData(value);
        });
    } else {
      toast.error("Please select all required fields");
    }
  };

  var columns = [
    {
      title: "SL No",
      field: "slNo",
      render: (rowData) => rowData.tableData.id + 1,
    },
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Brand",
      field: "Brand",
    },
    {
      title: "Year",
      field: "Year",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style/ Iman",
      field: "Iman",
    },
    {
      title: "Model",
      field: "Model",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Prev. Qty",
      field: "PreviousQty",
    },
    {
      title: "Adjust Qty",
      field: "CrQty",
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              style={inputStyle}
              defaultValue={props.CrQty ? props.CrQty : ""}
              onChange={(e) => {
                props.CrQty = e.target.value;
                if (parseInt(e.target.value) > 0) {
                  props.TotalQty =
                    parseInt(props.PreviousQty) + parseInt(e.target.value);
                } else {
                  props.TotalQty = parseInt(props.PreviousQty);
                }

                setData((data) => [...data]);
              }}
              readOnly={props.DrQty ? true : false}
            />
          </div>
        );
      },
    },
    {
      title: "Decrement Qty",
      field: "DrQty",
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              style={inputStyle}
              defaultValue={props.DrQty ? props.DrQty : ""}
              onChange={(e) => {
                if (
                  parseInt(e.target.value) > 0 &&
                  parseInt(props.PreviousQty) > 0
                ) {
                  props.DrQty = e.target.value;
                  props.TotalQty =
                    parseInt(props.PreviousQty) - parseInt(e.target.value);
                } else {
                  props.TotalQty = parseInt(props.PreviousQty);
                  props.DrQty = 0;
                  e.target.value = "";
                }

                setData((data) => [...data]);
              }}
              readOnly={props.CrQty ? true : false}
            />
          </div>
        );
      },
    },
    {
      title: "Tot Qty",
      field: "TotalQty",
    },
    {
      title: "Zone",
      field: "Zone",
    },
    {
      width: "110px",
      screenLeft: true,
      render: (rowData) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-success btn-sm"
              onClick={() => {
                handleViews(
                  rowData.BuyerId,
                  rowData.BrandId,
                  rowData.Year,
                  rowData.SeasonId,
                  rowData.ImanId,
                  rowData.Model,
                  rowData.Color,
                  rowData.ZoneId
                );
              }}
              type="button"
            >
              <span style={{ fontSize: "10px" }}>REPORT</span>
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const handleViews = (
    BuyerId,
    BrandId,
    Year,
    SeasonId,
    StyleId,
    Model,
    Color,
    ZoneId
  ) => {
    debugger;
    var Token = localStorage.getItem("token");

    var src = ReportBaseURL + "Production/OrderSelection/OrderSelection.aspx?";

    src =
      src +
      "tkcnfrce=" +
      Token +
      "&BuyerId=" +
      BuyerId +
      "&BrandId=" +
      BrandId +
      "&Year=" +
      Year +
      "&SeasonId=" +
      SeasonId +
      "&StyleId=" +
      StyleId +
      "&Model=" +
      Model +
      "&Color=" +
      Color +
      "&ZoneId=" +
      ZoneId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();

    // setTimeout(function () {
    //   resetForm("");
    // }, 2000);
  };

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setData([]);
    setIsDisabled(false);
  };

  const onSubmit = (e) => {
    var finalarray = [];

    if (selectedBuyer.value && selectedSeason.value && selectedStyle.value) {
      for (let index = 0; index < data.length; index++) {
        var element = data[index];

        if (element.CrQty || element.DrQty) {
          var tempArr = [];
          tempArr.id = 0;
          tempArr.buyerid = element.BuyerId.toString();
          tempArr.buyer = element.Buyer;
          tempArr.brandid = element.BrandId.toString();
          tempArr.brand = element.Brand;
          tempArr.year = element.Year;
          tempArr.seasonid = element.SeasonId.toString();
          tempArr.season = element.Season;
          tempArr.imanid = element.ImanId.toString();
          tempArr.iman = element.Iman;
          tempArr.model = element.Model;
          tempArr.color = element.Color;
          tempArr.crqty = element.CrQty ? element.CrQty : "0";
          tempArr.drqty = element.DrQty ? element.DrQty : "0";
          tempArr.zoneid = element.ZoneId.toString();
          tempArr.zone = element.Zone;
          tempArr.status = "Adjustment";
          tempArr.userid = globalValue.userid;
          tempArr.adloginid = globalValue.adloginid;

          var array = { ...tempArr, ...globalValue };

          finalarray.push(array);
        }
      }

      if (finalarray.length > 0) {
        instance
          .post(
            `master_po_management/AddUpdateSelectionOrderData`,
            JSON.stringify(finalarray)
          )
          .then((res) => {
            if (res.data.res === "Success") {
              resetForm();
              toast.success("Successfully Saved");
            } else {
              setIsDisabled(false);
              toast.error("Data not saved.");
            }
          });
      } else {
        setIsDisabled(false);
        toast.error("Details data not found...!");
      }
    } else {
      setIsDisabled(false);
      toast.error(`Please select all required filed`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="card-body" style={{ paddingTop: "5px" }}>
            <div className="form-row d-flex">
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Buyer :
                  </label>
                  <div className="col-sm-8 ">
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
                          onChange={(val) => {
                            loadBrand(val.value);
                            loadSeason(val.value, "0");
                            setSelectedBrand({
                              label: "",
                              value: "",
                            });
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setData([]);

                            setSelectedBuyer({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedBuyer.label,
                            value: selectedBuyer.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label">Brand:</label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={brandOption}
                          onChange={(val) => {
                            loadSeason(selectedBuyer.value, val.value);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setSelectedBrand({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedBrand.label,
                            value: selectedBrand.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Season:
                  </label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(val) => {
                            loadIman(val.value);
                            setSelectedStyle({ label: "", value: "" });
                            setData([]);

                            setSelectedSeason({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedSeason.label,
                            value: selectedSeason.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="row form-group">
                  <label className="col-sm-4  control-label required">
                    Style/ Iman:
                  </label>
                  <div className="col-sm-8 ">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={styleOption}
                          onChange={(val) => {
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            });
                          }}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                      defaultValue={null}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="row">
              <div className="col-md-12 text-right">
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  style={{ borderRadius: "4px" }}
                  onClick={getOrderSelectionData}
                >
                  <i className="fa fa-search fa-sm"> </i> Find
                </button>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        columns={columns}
                        //   title="Upload Sample Opening Stock"
                        icons={tableIcons}
                        data={data}
                        style={{
                          boxShadow: "none",
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                        }}
                        //   localization={{
                        //     toolbar: {
                        //       exportCSVName: "Export Excel",
                        //       exportPDFName: "Export PDF",
                        //     },
                        //   }}
                        title={false}
                        options={{
                          toolbar: false,
                          exportButton: false,
                          exportAllData: true,
                          paging: false,
                          search: false,
                          title: false,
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
                          // row: {
                          //   transition: "all 300ms ease 0s",
                          //  backgroundColor: "white",
                          //  color: "black",
                          //  opacity: "6.2 !important",
                          // },
                          maxBodyHeight: 400,
                          actionsColumnIndex: -1,
                          addRowPosition: "last",
                        }}
                        editable={
                          {
                            // onRowAdd: (newData) =>
                            //   new Promise((resolve, reject) => {
                            //     setTimeout(() => {
                            //       //handleRowAdd(newData, resolve);
                            //     }, 10);
                            //   }),
                            // onRowUpdate: (newData, oldData) =>
                            //   new Promise((resolve, reject) => {
                            //     setTimeout(() => {
                            //       handleRowUpdate(newData, oldData, resolve);
                            //       resolve();
                            //     }, 10);
                            //   }),
                            // onRowDelete: (deleteData) =>
                            //   new Promise((resolve, reject) => {
                            //     setTimeout(() => {
                            //       handleRowDelete(deleteData, resolve);
                            //       resolve();
                            //     }, 700);
                            //   }),
                          }
                        }
                      />
                    </Grid>
                  </Grid>
                </>
                {/* )} */}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12 text-right">
                <button
                  disabled={isDisabled}
                  className="btn btn-info"
                  style={{ height: "38px", borderRadius: "5px" }}
                  onClick={(e) => {
                    setIsDisabled(true);
                    onSubmit(e);
                  }}
                >
                  SUBMIT
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  style={{ height: "38px", borderRadius: "5px" }}
                  onClick={resetForm}
                >
                  Reset
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProductionOrderSelectionAdjustment;
