import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";

function WarehouseLineCapacityCreate() {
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

  const globalValue = useContext(GlobalValue);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });


  useEffect(() => {
    loadCompany();
  }, []);

  const loadCompany = () => {
    instance
      .post(`WarehouseStockReceived/get_warehouse/${
        encodeURIComponent('0')}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const GetWarehouseLine = async (CompanyId) => {
    instance
      .post(`WarehouseLineCapacity/get_warehouse_line/${
        encodeURIComponent(CompanyId)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          result.forEach((element) => {
            if (element.WhCapacityId > 0) {
              element.tableData = { checked: true };
            } else {
              element.tableData = { checked: false };
            }
          });

          setData(result);
        }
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
      title: "WAREHOUSE LINE",
      field: "WhStorageLine",
    },
    {
      title: "CAPACITY",
      field: "Capacity",
      width: "100px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.Capacity == 0 ? "" : props.Capacity}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                props.Capacity = 0;
              }
              props.Capacity = e.target.value;
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "",
    },
  ];

  const handleSelectChange = (row) => {
    setDetailData([...row]);
  };

  const postAllData = () => {
    debugger;
    var CompanyId = selectedCompany.value;
    var vIsCheck;
    var vStatus;

    if (CompanyId) {
      if (data.length > 0) {
        data.forEach((data) => {
          if (
            data.tableData.checked == true &&
            (data.WhCapacityId == 0 || data.WhCapacityId > 0)
          ) {
            // insert or uppdate
            vIsCheck = 1;
            vStatus = 1;
          } else if (data.tableData.checked == false && data.WhCapacityId > 0) {
            // delete
            vIsCheck = 0;
            vStatus = 1;
          } else if (
            data.tableData.checked == false &&
            data.WhCapacityId == 0
          ) {
            // not insert
            vIsCheck = 0;
            vStatus = 0;
          }

          if (parseInt(data.Capacity) >= 0 && parseInt(vStatus) == 1) {
            instance
              .post(
                "WarehouseLineCapacity/CreateUpdateMaster",
                JSON.stringify({
                  id: data.WhCapacityId,
                  companyid: CompanyId,
                  whlineid: data.WhLineId,
                  capacity: data.Capacity.toString(),
                  comments: "",
                  active: 1,
                  ssogno: 0,
                  ischeck: vIsCheck,
                  userid: globalValue.userid,
                  adloginid: globalValue.adloginid,
                })
              )
              .then((res) => {
                //toast.success(`Successfully Saved Details!!!`)
              });
          }
        });

        toast.success(`Successfully Saved`);
        resetForm();
      } else {
        setTimeout(function () {
          toast.error(`Details data not found!!!`);
        }, 800);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    setData([]);
    setDetailData([]);
    setSelectedCompany({ label: "", value: "" });
  };

  return (
    <>
      <ToastLoad />
      <div className="row">
        <div className="form-group col-md-4">
          <div className="row">
            <div className="col-lg-4 text-right">
              <label className="control-label required">Warehouse:</label>
            </div>
            <div className="col-lg-6">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    styles={{
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    options={companyOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setData([]);
                      setSelectedCompany({
                        label: e.label,
                        value: e.value,
                      });
                      GetWarehouseLine(e.value ? e.value : 0);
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
      </div>
      <div className="row col-md-6">
        {data.length > 0 && (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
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
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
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
                  maxBodyHeight: "580px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
        )}
      </div>
      <div>
        <div className="form-row">
          <div className="form-group col-md-6 ">
            <div className="pull-right" style={{ marginRight: "2em" }}>
              {data.length > 0 && (
                <>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      postAllData();
                    }}
                    // disabled={isSubmitDisabled}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    SUBMIT
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                </>
              )}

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

export default WarehouseLineCapacityCreate;
