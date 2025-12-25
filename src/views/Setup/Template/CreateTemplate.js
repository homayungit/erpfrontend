import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import { Paper } from "@material-ui/core";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";

function CreateTemplate() {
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
  console.log(globalValue);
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

  const loadFieldTypeOptions = () => {
    return instance
      .post("Common/GetDropDownFieldType")
      .then((res) => res.data.res);
  };
  const handleChangeBuyer = async (value) => {
    //console.log(value);
    setIsShow(false);
    setData(null);
    var id = value;
    const result = await instance.post(`Template/GetByID/${
      encodeURIComponent(id)}`);
    result.data.res.forEach((element) => {
      if (element.active == 1) {
        element.tableData = { checked: true };
      }
    });
    //console.log(result.data.res);
    setData(result.data.res);
    setIsShow(true);
  };
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  var column = [
    { title: "Id", field: "id", hidden: true },
    { title: "BuyerId", field: "buyerid", hidden: true },

    { title: "Field Name", field: "fieldname" },
    { title: "Field Name", field: "fieldtypename", hidden: true },
    {
      title: "Field Type",
      field: "fieldtypeid",
      render: (props) => {
        return (
          <AsyncSelect
            cacheOptions
            defaultOptions
            styles={{
              // Fixes the overlapping problem of the component
              menu: (provided) => ({ ...provided, zIndex: 9999 }),
            }}
            defaultValue={{
              label: props.fieldtypename ? props.fieldtypename : "",
              value: props.fieldtypeid ? props.fieldtypeid : "",
            }}
            getOptionLabel={(e) => e.label}
            getOptionValue={(e) => e.value}
            loadOptions={loadFieldTypeOptions}
            onChange={(val) => (props.fieldtypeid = val ? val.value : "")}
            isClearable
          />
        );
      },
    },
    {
      title: "Active",
      field: "active",
      width: "10%",
      hidden: true,
    },
    {
      title: "Serial No",
      field: "serialno",
      render: (props) => {
        return (
          <input
            type="number"
            defaultValue={props.serialno}
            onChange={(e) => (props.serialno = e.target.value)}
            placeholder="Enter Serial No"
            style={inputStyle}
          />
        );
      },
    },
    {
      title: "Is Dropdown",
      field: "isdropdown",
      render: (props) => {
        return (
          <label>
            <input
              type="checkbox"
              defaultChecked={props.isdropdown == 1 ? true : false}
              onChange={(e) =>
                e.target.checked == true
                  ? (props.isdropdown = 1)
                  : (props.isdropdown = 0)
              }
            />
            IsDropdown
          </label>
        );
      },
    },
  ];
  const Submit = async () => {
    debugger;
    console.log(globalValue);
    var isCheckedRequired = true;
    var isSerialRequired = true;
    console.log(data);
    data.forEach((element) => {
      element.userid = globalValue.userid;
      element.adloginid = globalValue.adloginid;
      element.serialno =
        element.serialno === "" || element.serialno === undefined
          ? null
          : element.serialno;
      element.fieldtypeid =
        element.fieldtypeid === "" || element.fieldtypeid === undefined
          ? null
          : element.fieldtypeid;
      element.fieldtypename =
        element.fieldtypeid === "" || element.fieldtypeid === undefined
          ? null
          : element.fieldtypename;
    });
    var fdata = data;
    console.log(fdata);
    fdata.forEach((element) => {
      if (element.tableData.checked == true) {
        element.active = 1;
        isCheckedRequired = false;
      } else {
        element.active = 0;
      }
    });

    if (isCheckedRequired == true) {
      alert("Please Select at lease on checkbox");
      return;
    } else {
      debugger;
      await instance
        .post("Template/CreateUpdateTemplate", fdata)

        .then((res) => {
          selectedBuyer.label = "";
          //selectedBuyer({ label: "", value: "" });
          setData(null);
          setIsShow(false);
          toast.success(res.data.res);
        })
        .catch((error) => toast.error(error));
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
                {/* <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, label, name, ref }) => (
                    <AsyncSelect
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      loadOptions={loadBuyerOptions}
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
                /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {IsShow == true && (
        <div className="row">
          <div className="col-md-8">
            <Paper style={{ padding: "2em", minHeight: "600px" }}>
              {data && (
                <MaterialTable
                  columns={column}
                  data={data}
                  icons={tableIcons}
                  title="Field List"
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
                  id="submit"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                  onClick={Submit}
                >
                  <i className="fa fa-floppy-o"></i> Submit
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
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

export default CreateTemplate;
