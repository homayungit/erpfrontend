import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
// require("./Customstyles.css");

function SampleDeliveryReqOpeningCreate() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "15px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    textAlign: "Center",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [fromdate, setFromDate] = useState(null);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = (company) => {
    setSelectedBuyer({ label: "", value: 0 });
    setBuyerOption([]);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setData([]);

    instance
      .post(`processstock/delivery_req_buyer/${encodeURIComponent(company)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (buyer) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setData([]);

    instance
      .post(
        `processstock/delivery_req_brand/${encodeURIComponent(
          selectedCompany.label
        )}/${encodeURIComponent(buyer)}`
      )

      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setData([]);

    instance
      .post(
        `processstock/delivery_req_season/${encodeURIComponent(
          selectedCompany.label
        )}/${encodeURIComponent(selectedBuyer.label)}/${encodeURIComponent(
          val
        )}`
      )

      .then((res) => setSeasonOption(res.data.res));
  };

  const loadSeason = (buyerName) => {
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setData([]);

    var val = "0";
    instance
      .post(
        `processstock/delivery_req_season/${encodeURIComponent(
          selectedCompany.label
        )}/${encodeURIComponent(buyerName)}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setData([]);

    debugger;
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    if (season) {
      instance
        .post(
          `processstock/delivery_req_style/${encodeURIComponent(
            selectedCompany.label
          )}/${encodeURIComponent(selectedBuyer.label)}/${encodeURIComponent(
            selectedBrand.label ? selectedBrand.label : "0"
          )}/${encodeURIComponent(season)}`
        )
        .then((res) => setStyleOption(res.data.res));
    }
  };

  const loadColor = (style) => {
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setData([]);

    if (style) {
      instance
        .post(
          `processstock/delivery_req_color/${encodeURIComponent(
            selectedCompany.label
          )}/${encodeURIComponent(selectedBuyer.label)}/${encodeURIComponent(
            selectedBrand.label ? selectedBrand.label : "0"
          )}/${encodeURIComponent(
            selectedSeason.label ? selectedSeason.label : "0"
          )}/${encodeURIComponent(style)}`
        )
        .then((res) => setColorOption(res.data.res));
    }
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    // loadBuyerOptions();
    loadReqOptions();
    loadCompany();
  }, [page]);

  const loadCompany = () => {
    instance
      .post(`processstock/delivery_req_company`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const postAllData = async () => {
    debugger;
    var DetailArray = [];

    data?.forEach((e) => {
      if (parseInt(e.DeliveryQty) > 0 || e.id > 0) {
        DetailArray.push({
          id: 0,
          deliveryreqid: 0,
          openingstockid: e.openingId,
          deliveryqty: e.DeliveryQty,
          deliverystatus: 0,
          size: e.Size,
          model: e.Model,

          companyid: e.CompanyId,
          buyerid: e.BuyerId,
          brandid: e.BrandId,
          seasonid: e.SeasonId,
          styleid: e.StyleId,
          colorid: e.ColorId,
          sizeid: e.SizeId,
          gmttypeid: e.GmtTypeId,
          item: e.Item,
          model: e.Model,
          isreturn: e.isreturn,
          comments: "",
          active: 1,
        });
      }
    });

    var masterData = {};
    masterData.id = 0;
    masterData.company = selectedCompany.label;
    masterData.buyer = selectedBuyer.label;
    masterData.brand = selectedBrand.label;
    masterData.season = selectedSeason.label;
    masterData.style = selectedStyle.label;
    masterData.color = selectedColor.label;
    masterData.model = DetailArray[0].model;
    masterData.isCheck = 1;
    masterData.detailsData = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      await instance
        .post(
          "processstock/Smp_OpeningDeliveryRequisition",
          JSON.stringify(master)
        )
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);
            setTimeout(function () {
              backToList();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      toast.error(`Details data not found`);
    }
    setIsSubmitDisabled(false);
  };

  const resetForm = () => {
    setData([]);
    setSelectedCompany({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setBuyerOption([]);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
  };
  //   const handleEdit = (row) => {
  //     debugger;
  //     const win = window.open(
  //       "/#/sample/sample-delivery-req-view/" + row.id,
  //       "_blank"
  //     );
  //     win.focus();
  //   };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-delivery-req-view/" + row.id,
    });
  };

  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = (com, byr, brnd, sgn, styl, clr) => {
    debugger;
    if (com && byr && sgn && styl && clr) {
      instance
        .post(
          `processstock/get_openingstock_list/${encodeURIComponent(
            com
          )}/${encodeURIComponent(byr)}/${encodeURIComponent(
            brnd.toString()
          )}/${encodeURIComponent(sgn)}/${encodeURIComponent(
            styl
          )}/${encodeURIComponent(clr)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
          } else {
            toast.error("No Data Found");
          }
        });
    } else {
      toast.error("Please Select All the Required Fields");
    }
  };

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

  var sizeColumns = [
    {
      title: "Company",
      field: "Company",
      //  width: 150,
    },

    {
      title: "Buyer",
      field: "Buyer",
      // width: 150,
    },
    {
      title: "Brand",
      field: "BrandName",
      //  width: 150,
    },
    {
      title: "Season",
      field: "Season",
      //width: 150,
    },
    {
      title: "Style",
      field: "Style",
      //width: 150,
    },
    {
      title: "Color",
      field: "Color",
      //width: 150,
    },
    {
      title: "Model",
      field: "Model",
      //width: 150,
    },
    {
      title: "Size",
      field: "Size",
      //width: 150,
    },
    {
      title: "Item",
      field: "Item",
      //width: 150,
    },
    // {
    //   title: "Item",
    //   field: "Item",
    //   //width: 150,
    // },
    // {
    //   title: "Sample Type",
    //   field: "SampleType",
    //   //width: 150,
    // },
    {
      title: "Available Qty",
      field: "AvailableQty",
      //width: 150,
    },
    {
      title: "Delivery Qty",
      field: "DeliveryQty",
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              style={inputStyleTabColumn}
              defaultValue={props.DeliveryQty ? props.DeliveryQty : ""}
              onChange={(e) => {
                if (parseInt(e.target.value) > parseInt(props.AvailableQty)) {
                  e.target.value = "";

                  toast.error(
                    "Delivery quantity cannot be more than total quantity"
                  );
                } else {
                  props.DeliveryQty = e.target.value;
                }

                setData((data) => [...data]);
              }}
            />
          </div>
        );
      },
    },
    {
      title: "is return",
      field: "isreturn",
      filtering: true,
      cellStyle: { textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        fontSize: "13px",
        paddingLeft: "25px",
      },
      render: (rowData) => (
        <input
          style={{
            ...inputStyle1,
            accentColor: "green",
            cursor: "pointer",
            width: "18px",
            height: "18px",
          }}
          type="checkbox"
          checked={rowData.isreturn == 1}
          onChange={(e) => {
            const checked = e.target.checked ? 1 : 0;
            rowData.isreturn = checked;
            setData((data) => [...data]);
          }}
        />
      ),
    },
  ];
  return (
    <>
      <div>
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
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Company</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              loadBuyerOptions(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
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
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              loadBrand(e.label);
                              loadSeason(e.label);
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
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3 pb-0">
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label className="control-label">Brand:</label>
                    </div>
                    <div className="col-md-8 pb-0">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={brandOption}
                            onChange={(e) => {
                              setData([]);
                              handleChangeBuyer(e.label);
                              // handleChangeBuyer(e.value);
                              setSelectedBrand({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedBrand.value,
                              label: selectedBrand.label,
                            }}
                            isDisabled={data.length > 0 && true}
                          />
                        )}
                        name="brandid"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeSeason(e.label);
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
                      <label className="col-md-4  control-label required">
                        Style :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadColor(e.label);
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
                      <label className="col-md-4  control-label required">
                        Color :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={colorOption}
                              onChange={(e) => {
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
                {/* test */}
                <div className="form-group col-md-6">
                  <div className="pull-right">
                    <button
                      style={{
                        height: "30px",
                        paddingTop: "5px",
                        borderRadius: "4px",
                      }}
                      className="btn btn-primary"
                      onClick={(e) => {
                        debugger;
                        loadDataList(
                          selectedCompany.label,
                          selectedBuyer.label,
                          selectedBrand.label ? selectedBrand.label : "0",
                          selectedSeason.label,
                          selectedStyle.label,
                          selectedColor.label
                        );
                      }}
                      // disabled={isSubmitDisabled}
                    >
                      {" "}
                      <i className="fa fa-search"></i> Find
                    </button>
                    <button
                      type="button"
                      onClick={backToList}
                      className="btn btn-info pull-right"
                      style={{
                        height: "30px",
                        paddingTop: "5px",
                        borderRadius: "4px",
                      }}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      {" "}
                      <i className="fa fa-arrow-left"> </i> Back To List{" "}
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={resetForm}
                      style={{
                        height: "30px",
                        paddingTop: "5px",
                        borderRadius: "4px",
                      }}
                    >
                      {" "}
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <br />
        {data.length > 0 ? (
          <div className="form-group col-md-12">
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    // title="Size List"
                    // nodeRef={nodeRef}
                    columns={sizeColumns}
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
                        textTransform: "uppercase",
                        paddingTop: "6px",
                        paddingBottom: "6px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 15,
                        textAlign: "center",
                        // paddingLeft:"5px",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 15,
                        padding: 2,
                      },

                      width: "600px",
                      maxBodyHeight: "480px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>

            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="form-row justify-content-end">
                  <div className="form-group col-md-4 justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={(e) => {
                          setIsSubmitDisabled(true);
                          postAllData();
                        }}
                        disabled={isSubmitDisabled}
                        style={{ borderRadius: "4px" }}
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
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
}
export default SampleDeliveryReqOpeningCreate;
