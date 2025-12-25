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
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ImageBaseURL from "src/axios/ImageUrl";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";

function SampleDeliveryReturnManual() {
  const inputStyle = {
    width: "100%",
    height: "29px",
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const globalValue = useContext(GlobalValue);

  const [sampleData, setSampleData] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: 0 });

  useEffect(() => {
    loadBuyer();
  }, []);

  const loadBuyer = () => {
    instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeason = (buyerId) => {
    instance
      .post(`Common/get_season_by_buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (season) => {
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadColor = (style) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    instance
      .post(`Common/get_smp_delivery_color`)
      .then((res) => setColorOption(res.data.res));
  };

  const loadSize = (colorid) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    instance
      .post(`Common/get_smp_delivery_size/${encodeURIComponent(colorid)}`)
      .then((res) => setSizeOption(res.data.res));
  };

  const ResetAll = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });
    setSizeOption([]);
    setSelectedSize({ label: "", value: 0 });
    setSampleData([]);
  };

  const findData = () => {
    setSampleData([]);
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var color = selectedColor.value ? selectedColor.value : "0";
    var size = selectedSize.value ? selectedSize.value : "0";

    if (buyer && season && style) {
      instance
        .post(
          `sample/get_sample_delivery_mnl_list/${encodeURIComponent(
            buyer
          )}/${encodeURIComponent(season)}/${encodeURIComponent(
            style
          )}/${encodeURIComponent(color)}/${encodeURIComponent(size)}`
        )
        .then((res) => {
          var value = JSON.parse(res.data.res);
          if (value) {
            setSampleData(value);
          } else {
            toast.error("No data found !!!");
          }
        });
    } else {
      toast.error("Fill the Required Fields !!!");
    }
  };

  const postAllData = () => {
    var data = [];
    sampleData?.forEach((e) => {
      if (e.Qty) {
        data.push({
          DeliveryId: e.DeliveryReqId,
          DeliveryReqDate: e.DeliveryReqDate,
          GatePass: e.GatePass,
          DeliveryNo: e.DeliveryNo,
          RequisitionId: e.RequisitionId,
          ReqSizeDtlId: e.ReqSizeDtlId,
          StyleTypeId: e.StyleTypeId,
          GmtTypeId: e.GmtTypeId,
          GmtSubTypeId: e.GmtSubTypeId,
          Model: e.Model,
          ColorId: e.ColorId,
          SizeId: e.SizeId,
          StickerId: e.StickerId ? e.StickerId : 0,
          ReturnQty: e.Qty,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    if (data.length < 1) {
      toast.error("Enter Qty first !");
      return;
    }
    instance
      .post("sample/CreateUpdateSampleDeliveryReqReturn", JSON.stringify(data))
      .then((res) => {
        var result = res.data.res;
        if (result === "Saved" || result === "Updated") {
          toast.success(`Successfully Saved`);
          findData();
        } else {
          toast.error(`Data not saved`);
        }
      });
  };

  var columns = [
    {
      title: "Req No",
      field: "HoReqNo",
    },
    {
      title: "Style Type",
      field: "StyleTypeName",
    },
    {
      title: "Gmt Type",
      field: "GmtTypeName",
    },
    {
      title: "Gmt SubType",
      field: "GmtSubTypeName",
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
      title: "Size",
      field: "Size",
    },
    {
      title: "Delivery Qty",
      field: "DeliveryQty",
    },
    {
      title: "Available Qty",
      field: "AvailableQty",
    },
    {
      title: "Return Qty",
      field: "Qty",
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              style={inputStyleTabColumn}
              onChange={(e) => {
                if (
                  parseInt(e.target.value) > parseInt(props.AvailableQty) ||
                  parseInt(e.target.value) < 1
                ) {
                  e.target.value = "";
                  toast.error("Invalid Qty");
                } else {
                  props.Qty = parseInt(e.target.value);
                }
              }}
            />
          </div>
        );
      },
    },
    {
      title: "Sticker No",
      field: "StickerNo",
    },
    {
      title: "Delivery No",
      field: "DeliveryNo",
    },
    {
      title: "Gate Pass",
      field: "GatePass",
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                          loadSeason(e.value);
                          setSelectedSeason({ label: "", value: 0 });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: 0 });
                          setSizeOption([]);
                          setSelectedSize({ label: "", value: 0 });
                          setSampleData([]);
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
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
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            loadStyle(e.value);
                            setSelectedStyle({ label: "", value: 0 });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: 0 });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: 0 });
                            setSampleData([]);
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
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            loadColor(e.value);
                            setSelectedColor({ label: "", value: 0 });
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: 0 });
                            setSampleData([]);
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
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Color:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={colorOption}
                        onChange={(e) => {
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          });
                          loadSize(e.value);
                          setSelectedSize({ label: "", value: 0 });
                          setSampleData([]);
                        }}
                        value={{
                          value: selectedColor.value,
                          label: selectedColor.label,
                        }}
                      />
                    )}
                    name="itemgroupid"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Size:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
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
                          setSampleData([]);
                        }}
                        value={{
                          value: selectedSize.value,
                          label: selectedSize.label,
                        }}
                      />
                    )}
                    name="itemgroupid"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-9">
              <div className="pull-right">
                <button
                  type="button"
                  onClick={() => {
                    findData();
                  }}
                  className="btn btn-info"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-search"> </i>Find{" "}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    ResetAll();
                  }}
                  className="btn btn-danger ml-3"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i>Reset{" "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {sampleData.length > 0 ? (
        <div>
          <MaterialTable
            columns={columns}
            title=""
            icons={tableIcons}
            data={sampleData}
            style={{
              overflowY: "auto",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
            options={{
              exportButton: false,
              exportAllData: true,
              paging: false,
              search: true,
              toolbar: true,
              headerStyle: {
                position: "sticky",
                backgroundColor: "#3c8dbc",
                fontSize: "11px",
                textTransform: "uppercase",
                color: "#fff",
              },
              rowStyle: {
                transition: "all 300000ms ease 0s",
                backgroundColor: "white",
                color: "black",
                opacity: "6.2 !important",
              },
              maxBodyHeight: 500,
              actionsColumnIndex: -1,
              addRowPosition: "last",
            }}
          />
          <div style={{ height: "10px" }} />
          <div className="pull-right">
            <button
              className="btn btn-primary"
              onClick={(e) => {
                postAllData();
              }}
              style={{ borderRadius: "4px" }}
            >
              {" "}
              <i className="fa fa-floppy-o "></i>
              Submit
            </button>
          </div>
          <div style={{ height: "5px" }} />
        </div>
      ) : <LoaderBar />}
    </>
  );
}
export default SampleDeliveryReturnManual;
