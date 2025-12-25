import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import LoaderBar from "src/reusable/LoaderBar";

function DailyIssueLineWise() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [data, setData] = useState([]);
  const [isShow, setTIsShow] = useState(true);

  const [floorIdOption, setFloorIdOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [lineValue, setLineValue] = useState(null);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [po, setPo] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    console.log("Check----1")
    loadFloorId();
    loadLine();
    loadBuyerOptions();
  }, []);

  const loadLine = () => {

    return instance
      .post("Common/get_daily_issue_linewise_line")
      .then((res) => setLineValue(res.data.res));
  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorIdOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const getColor = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    // var style = selectedStyle[0].value;
    var style = selectedStyle.value;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `Common/get_po_color_by_buyer_season_style_po/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };
  const handleChangeSeason = (value) => {

    var buyer = selectedBuyer.value;
    instance
      .post(`Common/get_cutting_style/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(value)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeStyle = (value) => {

    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    instance
      .post(`Common/get_cutting_po/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(value)}`)
      .then((res) => setPo(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedFloorId({ value: "", label: "" });
    setFromDates("");
    setToDates("");
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });

    // setLineValue([]);
    setSelectedStyle({ value: "", label: "" });
    setSelectedLine({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
    setPo(null);
    setSeason(null);
    setStyleOption(null);
    setSelectedColor({ value: "", label: "" });
    setColorOption(null);

  };

  const getitemlist = () => {
    debugger
    const fromdate = fromdates;
    const todate = todates;
    const floorId = selectedFloorId.label;
    // const lineName = selectedLine.label?selectedLine.label:'0';
    const lineName = selectedLine.label;
    const buyerId = selectedBuyer.value;
    const seasonId = selectedSeason.value;
    // const styleId = selectedStyle.label?selectedStyle.label:'0';
    const styleId = selectedStyle.label;
    const po = selectedPo.label?selectedPo.label:'0';
    const color = selectedColor.label?selectedColor.label:'0';
    if (fromdate && todate &&  floorId  &&  buyerId &&  seasonId &&  lineName && styleId) {
    instance
      .post(`AccessoriesIssue/get_materiallist_bydailyissue/${
        encodeURIComponent(fromdate)}/${
          encodeURIComponent(todate)}/${
            encodeURIComponent(floorId)}/${
              encodeURIComponent(lineName)}/${
                encodeURIComponent(buyerId)}/${
                  encodeURIComponent(seasonId)}/${
                    encodeURIComponent(styleId)}/${
                      encodeURIComponent(po)}/${
                        encodeURIComponent(color)}`)
      .then((res) => {
       
          var result =  JSON.parse(res.data.res);
          if(result){
          setData(result);
          setTIsShow(true);
        }else{
          toast.error("No Data Found")
        }
      
      });
    
   }else{
    toast.error("Please Select Line, Buyer, Season and Style")
   }
  }

  const handleViews = () => {

    const fromdate = fromdates;
    const todate = todates;
    const floorId = selectedFloorId.label;
    const lineName = selectedLine.label;
    const buyerId = selectedBuyer.value;
    const seasonId = selectedSeason.value;
    const styleId = selectedStyle.label;
    const po = selectedPo.label;
    const color = selectedColor.label;

    if (fromdate && todate &&  floorId) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "StoreRoom/RequiredItemsByDailyIssue/ItemDetailsByDailyIssue.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        todate +
        "&Floor=" +
        floorId +
        "&lineName=" +
        lineName +
        "&BuyerId=" +
        buyerId +
        "&SeasonId=" +
        seasonId +
        "&StyleId=" +
        styleId +
        "&Po=" +
        po +
        "&color=" +
        color;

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

  var columns = [
    {
      title: "SL",
      field: "sl",
      filtering: false,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    // {
    //   title: "Line",
    //   field: "LineName",
    //   filtering: true,
    // },
    // {
    //   title: "Buyer",
    //   field: "Buyer",
    //   filtering: true,
    // },
    // {
    //   title: "Season",
    //   field: "Season",
    //   filtering: true,
    // },
    {
      title: "Color",
      field: "Color",
      filtering: true,
    },
    {
      title: "Size",
      field: "Size",
      filtering: true,
    },
    {
      title: "Item Name",
      field: "ItemName",
      filtering: true,
    },
    {
      title: "Item Code",
      field: "BItemCode",
      filtering: true,

      // render: (props, olddata) => {
      //   return <div>{props.Size == "0" ? "All Size" : props.Size}</div>;
      // },
    },
    {
      title: "Item Details",
      field: "ItemDetails",
      filtering: true,

      // render: (props, olddata) => {
      //   return <div>{props.Size == "0" ? "All Size" : props.Size}</div>;
      // },
    },
    {
      title: "Item Size",
      field: "ItemSizeName",
      filtering: true,

      render: (props, olddata) => {
        return <div>{props.ItemSizeName == "0" ? "All Size" : props.ItemSizeName}</div>;
      },
    },
    {
      title: "Item Color",
      field: "ColorName",
      filtering: true,
    },
    {
      title: "Order Qty",
      field: "OrderQty",
      filtering: false,

      render: (props, olddata) => {
        return <div>{props.OrderQty}</div>;
      },
    },
    {
      title: "Line Issue",
      field: "IssueQty",
      filtering: false,

      render: (props, olddata) => {
        return <div>{props.IssueQty}</div>;
      },
    },

    {
      title: "Consumption",
      field: "Consumption",
      filtering: false,
    },
    {
      title: "Required Qty",
      field: "reqQty",
      filtering: false,

      render: (props, olddata) => {
        return <div>{props.reqQty}</div>;
      },
    },
    {
      title: "UOM",
      field: "Measurement_UnitId",
      filtering: false,
    },
    
    {
      title: "Available",
      field: "available",
      filtering: false,
    },
    
    {
      title: "Take Qty",
      field: "TakeQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
           
            defaultValue={props.TakeQty ? props.TakeQty : ""}
            min="0"
            step="1"
            key={props.RequirementSheetDetailId}
            onChange={(e) => {
              var checkBalance = props.TakeQty;

              if (parseInt(e.target.value) < 1) {
                props.TakeQty = 0;
              } else {
                if (parseInt(e.target.value) > parseInt(props.available)) {
                  props.TakeQty = parseFloat(checkBalance);
                  e.target.value = parseFloat(checkBalance);
                  // props.requiredQty = "";
                  toast.error("Take value cannot be more than total value");
                } else {
                  props.TakeQty = parseFloat(e.target.value).toFixed(3);
                  // props.requiredQty = parseFloat(
                  //   parseFloat(e.target.value) * parseFloat(props.consumption)
                  // ).toFixed(3);
                }
              }
            }}
          />
        );
      },
    },

  ];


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
                    <label className="control-label required">
                       From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      onChange={(e) => {
                        setFromDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
               <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      onChange={(e) => {
                        setToDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div> 

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Floor:</label>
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
                          options={floorIdOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedLine({ label: "", value: "" });
                            setLineValue([]);
                            loadLine();
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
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
                    <label className="control-label">Line:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          // getOptionLabel={(e) => e.label}
                          // getOptionValue={(e) => e.value}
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                            setSelectedSeason({ value: "", label: "" });
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedSeason({ value: "", label: "" });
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
                              handleChangeSeason(e.value);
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
                    <label className="col-md-4  control-label">Style :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedPo({ value: "", label: "" });
                              handleChangeStyle(e.value);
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Po :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="po"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={po}
                            onChange={(e) => {
                              onChange(e.label);
                              getColor(e.label);
                              setSelectedPo({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedPo.value,
                              label: selectedPo.label,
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
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="Color"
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
               
              <div className="form-group col-md-12">
             
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                    className="btn btn-primary"
                    onClick={() => getitemlist()}
                  >
                    <i className="fa fa-search"> </i> Show List
                  </button>
                  <button
                    className="btn btn-info"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> Show Report
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {data.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                // title={selectedItemGroup.label + "LIST"}
                icons={tableIcons}
                data={data}
    
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: true,
                  filtering: true,
                  exportButton: true,
                  exportAllData: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    paddingTop: "2px",
                    paddingBottom: "2px",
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
            </Grid>
          </Grid>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div
                className="pull-right"
                style={{ marginRight: "1.5em", color: "black" }}
              >
                <button
                  className="btn btn-warning"
                  // onClick={addToList}
                  disabled={data.length == 0}
                  style={{ color: "black" }}
                >
                  {" "}
                  <i className="fa fa-floppy-o"></i> Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )  : isShow == false ? (
        <LoaderBar />
      ) : null}
    </>
  );
}

export default DailyIssueLineWise;
