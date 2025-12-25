import React, { useContext, useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";

function CreateAccessoriesType() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    buyercode: Yup.string(),
    buyername: Yup.string().required("Buyer Name is required"),
    country: Yup.string(),
    remarks: Yup.string(),
  });

  function resetForm(e) {
    e.preventDefault();
    reset();
    setSelectedAccessoriesType({ label: "", vlaue: "" });
    setAttributeTagTypeOption([]);
    setSelectedAttributeTagType({ label: "", vlaue: "" });
    setDropdownValue("");
    setListData([]);
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  var initialValue = {
    id: "",
    buyername: "",
    country: "",
    remarks: "",
  };

  const [editdata, seteditdata] = useState(initialValue);
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    console.log(editdata);
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const [isDisabled, setIsDisabled] = useState(true);
  const [accessoriesTypeOption, setAccessoriesTypeOption] = useState([]);
  const [selectedAccessoriesType, setSelectedAccessoriesType] = useState({
    label: "",
    value: "",
  });
  const [attributeTagTypeOption, setAttributeTagTypeOption] = useState([]);
  const [selectedAttributeTagType, setSelectedAttributeTagType] = useState({
    label: "",
    value: "",
  });

  const [listData, setListData] = useState([]);
  const [dropdownValue, setDropdownValue] = useState();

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
      title: "Accesories Type Name",
      field: "accessoriesTypeName",
    },
    {
      title: "Attribute Tag Type",
      field: "attributeTagTypeName",
    },
    {
      title: "Value",
      field: "dropDownValue",
    },
  ];
  useEffect(() => {
    loadAccessoriesType();
  }, []);

  const loadAccessoriesType = async () => {
    const res = await instance.post(
      `AccesoriesType/get_str_lib_accessories_type`
    );
    setAccessoriesTypeOption(res.data.res);
  };
  const loadAttributeTagType = async (value) => {
    debugger;
    const accTypeId = value;
    const res = await instance.post(
      `AccesoriesType/get_Str_Lib_AttributeTagTypeByAccTypeId/${encodeURIComponent(accTypeId)}`
    );
    setAttributeTagTypeOption(res.data.res);
  };

  const handleRowAdd = () => {
    if (dropdownValue) {
      var tableRowData = {};
      var newData = [];
      var vExistRecCheck = 0;

      listData.map((e) => {
        if (e.accessoriesTypeName == dropdownValue) {
          vExistRecCheck = 1;
        }

        // if (e.BrandName == brandName) {
        //   vExistRecCheck = 1;
        // }
      });

      if (parseInt(vExistRecCheck) == 0) {
        tableRowData.id = 0;
        tableRowData.accessoriesTypeId = selectedAccessoriesType.value;
        tableRowData.accessoriesTypeName = selectedAccessoriesType.label;
        tableRowData.attributeTagTypeId = selectedAttributeTagType.value;
        tableRowData.attributeTagTypeName = selectedAttributeTagType.label;
        tableRowData.dropDownValue = dropdownValue;
        tableRowData.active = 1;
        tableRowData.ssogno = 1;
        tableRowData.userid = globalValue.userid;
        tableRowData.adloginid = globalValue.adloginid;

        newData.push(tableRowData);
        setListData([...listData, ...newData]);
        setDropdownValue("");
      } else {
        toast.error(`Data already added`);
      }
    } else {
      toast.error(`Please Enter Required Fields!!!`);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const deleteData = [...listData];
    var index = deletedData.tableData.id;

    deleteData.splice(index, 1);
    setListData([...deleteData]);
    toast.success("Deleted");
    resolve();
  };

  const postAllData = async () => {
    debugger;
    if (listData.length > 0) {
      await instance
        .post(
          "AccesoriesType/AddUpdateAttributeTagType",
          JSON.stringify(listData)
        )
        .then((res) => {
          debugger;

          const result = res.data.res;
          result == "Created"
            ? toast.success("Saved")
            : result == "Updated"
            ? toast.success("Updated")
            : result == "Deleted"
            ? toast.success("Deleted")
            : result == "Duplicate Found"
            ? toast.error("Duplicate Found")
            : toast.success("Error");

          reset();
          setListData([]);
        })
        .catch((error) => console.log(error));
    }
  };

  return (
    <div>
      <ToastLoad />
      <div className="row">
        <div
          className="col-md-5"
          style={{
            backgroundColor: "#A3DFC9",
            padding: "10px",
            paddingTop: "20px",
            borderRadius: "5px",
          }}
        >
          <div className="row form-group">
            <label className="col-md-4  control-label required">
              Accessories Type:
            </label>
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
                    options={accessoriesTypeOption}
                    onChange={(e) => {
                      onChange(e.label);

                      setSelectedAccessoriesType({
                        label: e.label,
                        value: e.value,
                      });
                      loadAttributeTagType(e.value);
                      // setIsDisabled(false);
                    }}
                    value={{
                      value: selectedAccessoriesType.value,
                      label: selectedAccessoriesType.label,
                    }}
                  />
                )}
                name="dropdownValue"
                control={control}
              />
            </div>
          </div>
          <div className="row form-group">
            <label className="col-md-4  control-label required">
              Attribute Tag Type:
            </label>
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
                    options={attributeTagTypeOption}
                    onChange={(e) => {
                      onChange(e.label);

                      setSelectedAttributeTagType({
                        label: e.label,
                        value: e.value,
                      });
                    }}
                    value={{
                      value: selectedAttributeTagType.value,
                      label: selectedAttributeTagType.label,
                    }}
                    isDisabled={selectedAccessoriesType.value ? false : true}
                  />
                )}
                name="attributeTagType"
                control={control}
              />
            </div>
          </div>
          <div className="row form-group">
            <label className="col-md-4  control-label required">Value:</label>
            <div className="col-md-8 ">
              <input
                disabled={selectedAttributeTagType.value ? false : true}
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="remarks"
                placeholder="Enter value"
                value={dropdownValue}
                onChange={(e) => {
                  setDropdownValue(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
          <div className="row form-group">
            <div className="col-lg-12 ">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    //   title="Save"
                    style={{ borderRadius: "5px" }}
                    onClick={handleRowAdd}
                  >
                    <i className="fa fa-plus-circle"></i> Add to list
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="row form-group">
            <div className="col-md-12">
              {listData.length > 0 && (
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <MaterialTable
                      columns={columns}
                      title="Accessories Type"
                      icons={tableIcons}
                      data={listData}
                      style={{
                        boxShadow: "none",
                        whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                      // localization={{
                      //   toolbar: {
                      //     exportCSVName: "Export Excel",
                      //     exportPDFName: "Export PDF",
                      //   },
                      // }}
                      options={{
                        // exportButton: true,
                        // exportAllData: true,
                        toolbar: false,
                        paging: false,
                        search: false,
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
                      editable={{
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
                        onRowDelete: (deleteData) =>
                          new Promise((resolve, reject) => {
                            setTimeout(() => {
                              handleRowDelete(deleteData, resolve);
                              resolve();
                            }, 700);
                          }),
                      }}
                    />
                  </Grid>
                </Grid>
              )}
            </div>
          </div>
          <div className="row form-group">
            <div className="col-lg-12">
              <ul className="list-inline m-0 pull-right">
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "5px" }}
                    // type="submit"
                    onClick={postAllData}
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
                    disabled={listData.length > 0 ? false : true}
                  >
                    <i className="fa fa-floppy-o"></i> Save
                  </button>
                </li>
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "5px" }}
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
                <li className="list-inline-item">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    onClick={backToList}
                    className="btn btn-info"
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateAccessoriesType;
