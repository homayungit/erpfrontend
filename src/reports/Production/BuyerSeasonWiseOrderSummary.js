import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function BuyerSeasonWiseOrderSummary() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [data, setData] = useState([]);
  const [tableSlNo, setTableSlNo] = useState(0);
  const [newData, setNewData] = useState([]);

  const [btnDisable, setBtnDisable] = useState(true);

  const inputStyle = {
    width: "100%",
    height: "36px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => {
      var data = res.data.res;
      setBuyerOption(res.data.res);
    });
  };

  const { register, reset, control } = useForm({
    mode: "onTouched",
  });

  const resetForm = (e) => {
    e.preventDefault();

    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeason([]);
    setSelectedSeason({ label: "", value: "" });
    setData([]);
    setNewData([]);
    setTableSlNo(0);
    loadBuyerOptions();
  };

  const handelChangeBuyer = (buyerid) => {
    setSeason([]);
    setSelectedSeason({ label: "", value: "" });
    return instance.post(`Common/buyerwiseseason/${
      encodeURIComponent(buyerid)}`).then((res) => {
      var data = res.data.res;

      setSeason(res.data.res);
    });
  };

  const handleRowAdd = () => {
    //debugger
    var buyerid = selectedBuyer.value === undefined ? "0" : selectedBuyer.value;
    var seasonid =
      selectedSeason.value === undefined ? "0" : selectedSeason.value;
    var buyername = selectedBuyer.label;
    var seasonname = selectedSeason.label;
    var checkStatus = 0;
    const tableRowData = {};
    setNewData([]);

    if (buyerid && seasonid && buyername && seasonname) {
      for (var i = 0; i < data.length; i++) {
        if (data[i].BuyerId == buyerid && data[i].SeasonId == seasonid) {
          checkStatus = 1;
        }
      }

      if (checkStatus == 0) {
        tableRowData.sl = tableSlNo + 1;
        tableRowData.BuyerId = buyerid;
        tableRowData.BuyerName = buyername;
        tableRowData.SeasonId = seasonid;
        tableRowData.SeasonName = seasonname;

        newData.push(tableRowData);

        setData([...data, ...newData]);
        setTableSlNo(tableSlNo + 1);

        selectedBuyer.label = "";
        selectedBuyer.value = "";

        selectedSeason.label = "";
        selectedSeason.value = "";
      } else {
        toast.error(`Buyer and Season already added!!!`);
        selectedBuyer.label = "";
        selectedBuyer.value = "";

        selectedSeason.label = "";
        selectedSeason.value = "";
      }
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
    },
    {
      title: "Buyer Id",
      field: "BuyerId",
      hidden: true,
    },
    {
      title: "BUYER",
      field: "BuyerName",
    },
    {
      title: "SeasonId",
      field: "SeasonId",
      hidden: true,
    },
    {
      title: "SEASON",
      field: "SeasonName",
    },
  ];

  const handleViews = () => {
    //debugger
    var BuyerIdSeasonId = "";

    for (var i = 0; i < data.length; i++) {
      if (i == 0) {
        BuyerIdSeasonId = data[i].BuyerId + "" + data[i].SeasonId;
      } else {
        BuyerIdSeasonId =
          BuyerIdSeasonId + "," + data[i].BuyerId + "" + data[i].SeasonId;
      }
    }

    //if (data.length > 0 && BuyerIdSeasonId) {

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Production/BuyerSeasonWiseOrderSummary/BuyerSeasonWiseOrderSummary.aspx?";
    src = src + "tkcnfrce=" + Token + "&BuyerIdSeasonId=" + BuyerIdSeasonId;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();

    //}
    // else {
    //     toast.error("Data not found..!!!");
    // }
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
                            handelChangeBuyer(e.value);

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
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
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
              <div className="form-group col-md-3">
                <div className="col-md-12 d-md-flex justify-content-md-end">
                  <button
                    id="btnAddNew"
                    className="btn bg-primary text-white"
                    style={{ padding: "8px", marginRight: "260px" }}
                    type="button"
                    onClick={handleRowAdd}
                  >
                    <i className="fa fa-plus-circle"></i>Add List
                  </button>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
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

      <div>
        <br></br>
        <Grid container spacing={1}>
          <Grid style={{ paddingRight: "18px" }} item xs={6}>
            <div className="form-row">
              <Grid item xs={12}>
                <MaterialTable
                  title="Buyer & Season List"
                  columns={columns}
                  data={data}
                  icons={tableIcons}
                  options={{
                    //exportButton: true,
                    exportAllData: true,
                    paging: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "12px",
                      textTransform: "uppercase",
                    },
                    maxBodyHeight: 500,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                    overflowY: "scroll",
                  }}
                  editable={{
                    onRowDelete: (oldData) =>
                      new Promise((resolve, reject) => {
                        setTimeout(() => {
                          const dataDelete = [...data];
                          const index = oldData.tableData.id;
                          dataDelete.splice(index, 1);
                          setData([...dataDelete]);
                          toast.success(`Successfully Deleted`);
                          resolve();
                        }, 100);
                      }),
                  }}
                />
              </Grid>
            </div>
          </Grid>
        </Grid>
      </div>
    </>
  );
}

export default BuyerSeasonWiseOrderSummary;
