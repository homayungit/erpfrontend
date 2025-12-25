import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import { Paper } from "@material-ui/core";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";

function BuyerWiseSeasonCreate() {
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [selectedFieldType, setSelectedFieldType] = useState({
    label: "",
    value: "",
  });
  const [IsShow, setIsShow] = useState(false);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);
  const [data, setData] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  // const loadBuyerOptions = () => {
  //   return instance.post("Common/GetDropDownBuyer").then((res) => res.data.res);
  // };

  const loadBuyerOptions = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    setIsShow(false);
    setData(null);

    instance
      .post(`Common/get_bs_buyer_season/${encodeURIComponent(value)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          result.forEach((element) => {
            if (element.active == 1) {
              element.tableData = { checked: true };
            }
          });
          setData(result);
          setIsShow(true);
        } else {
          toast.error("Data not found");
        }
      });
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  var column = [
    {
      title: "SL",
      field: "sl",
      width: "200px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    { title: "SEASON", field: "SeasonName" },
    {
      title: "Range",
      field: "Range",
      width: "300px",
      render: (row, index) => (
        <div>
          <div className="row form-group">
            <div className="col-md-12 d-flex align-items-center gap-2">
              <input
                type="month"
                style={inputStyle}
                name="fromdate"
                id={`fromdate-${index}`}
                value={row.fromdate || ""}
                onChange={(e) => {
                  var val = data.map((v) =>
                    v.bsseasonid === row.bsseasonid
                      ? { ...v, fromdate: e.target.value }
                      : v
                  );
                  setData(val);
                }}
                ref={register}
              />
              <span>To</span>
              <input
                type="month"
                style={inputStyle}
                name="todate"
                id={`todate-${index}`}
                value={row.todate || ""}
                onChange={(e) => {
                  row.todate = "";
                  if (e.target.value >= row.fromdate)
                    row.todate = e.target.value;
                  else toast.error("Enter Correct Date !");

                  const val = data.map((v) =>
                    v.bsseasonid === row.bsseasonid
                      ? { ...v, todate: row.todate }
                      : v
                  );
                  setData(val);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>
      ),
    },
    // { title: "bsseasonid", field: "bsseasonid" },
  ];

  const postAllData = () => {
    var DetailArray = [],
      vStaus;

    data?.forEach((e) => {
      vStaus =
        parseInt(e.buyerseasonid) && e.tableData.checked == false
          ? true
          : e.tableData.checked == true
          ? true
          : false;
      if (vStaus == true) {
        DetailArray.push({
          bsseasonid: e.bsseasonid,
          buyerseasonid: parseInt(e.buyerseasonid),
          buyerid: parseInt(selectedBuyer.value),
          fromdate: e.fromdate ? e.fromdate + "-01" : "",
          todate: e.fromdate ? e.todate + "-01" : "",
          active:
            parseInt(e.buyerseasonid) && e.tableData.checked == false
              ? 2
              : e.tableData.checked == true
              ? 1
              : 0,
          ssogno: 0,
          comments: null,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });
    debugger;
    if (DetailArray.length > 0) {
      instance
        .post("Season/CreateUpdateBuyerSeason", JSON.stringify(DetailArray))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              resetForm();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
            // setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Details data not found`);
      //   setIsSubmitDisabled(false);
    }
  };

  const resetForm = () => {
    selectedBuyer.label = "";
    //selectedBuyer({ label: "", value: "" });
    setData(null);
    setIsShow(false);
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="row">
        <div className="col-md-4">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5  control-label">Buyer :</label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, label, name, ref }) => (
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
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              handleChangeBuyer(val.value),
                              setSelectedBuyer({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedBuyer.label,
                            value: selectedBuyer.value,
                          }}
                        />
                      )}
                      name="company"
                      control={control}
                    />
                    // <AsyncSelect
                    //   cacheOptions
                    //   defaultOptions
                    //   styles={{
                    //     // Fixes the overlapping problem of the component
                    //     menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    //   }}
                    //   getOptionLabel={(e) => e.label}
                    //   getOptionValue={(e) => e.value}
                    //   loadOptions={loadBuyerOptions}
                    //   onChange={(val) =>
                    //     onChange(
                    //       (val.value, val.label),
                    //       handleChangeBuyer(val.value),
                    //       setSelectedBuyer({
                    //         label: val.label,
                    //         value: val.value,
                    //       })
                    //     )
                    //   }
                    //   value={{
                    //     label: selectedBuyer.label,
                    //     value: selectedBuyer.value,
                    //   }}
                    // />
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {IsShow == true && (
        <div className="row">
          <div className="col-md-6">
            <Paper style={{ padding: "2em", minHeight: "600px" }}>
              {data && (
                <MaterialTable
                  columns={column}
                  data={data}
                  icons={tableIcons}
                  title="SEASON LIST"
                  options={{
                    search: true,
                    paging: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      fontSize: "12px",
                    },
                    maxBodyHeight: "500px",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                    selection: true,
                  }}
                />
              )}
            </Paper>
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  onClick={postAllData}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-floppy-o"></i> Submit
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  title="Reset"
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </Fragment>
  );
}

export default BuyerWiseSeasonCreate;
