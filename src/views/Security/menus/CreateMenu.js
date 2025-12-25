import React, { useContext, useEffect, useState } from "react";
import GlobalValue from "src/GlobalValue";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import { Controller, useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import Select from "react-select";
import AsyncSelect from "react-select/async";
import "./Menu.css";

function CreateMenu() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const routeStyle = {
    width: "750px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  const globalValue = useContext(GlobalValue);

  const [selectedMenu, setSelectedMenu] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [rowSelectValue, setrowSelectValue] = useState();
  const [menuList, setMenuList] = useState([]);
  const history = useHistory();

  ///-----Dropdown Load
  const loadMenuOptions = () => {
    return instance
      .post("Common/GetDropDownMenu")
      .then((res) => setMenuList(res.data.res));
  };
  const loadPositionOptions = () => {
    return instance
      .post("Common/GetDropDownPosition")
      .then((res) => res.data.res);
  };

  ///--------List Menu Action
  const customStyles = {
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "15px",
        fontWeight: "500",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "14px",
        //paddingLeft: '0 8px',
      },
    },
  };

  // ---------------------------------------

  const columns = [
    {
      selector: "actionid",
      hide: 2000,
    },
    {
      name: "Action Name",
      selector: "actionname",
      width: "200px",
      sortable: true,
    },
    {
      name: "RouteName",
      width: "820px",
      selector: (row) => (
        <input
          type="text"
          style={routeStyle}
          name={row.routename}
          defaultValue={row.routename}
          onChange={(e) => {
            row.routename = e.target.value;
          }}
          placeholder="Enter Route Name"
          disabled={row.actionid === 4 ? true : false}
        />
      ),
    },
    {
      selector: "active",
      hide: 2000,
    },
  ];

  const [menuactions, setmenuactions] = useState([]);

  useEffect(() => {
    loadMenuOptions();
    const getmenuActionList = async () => {
      var data = {};

      // console.log(data)

      await instance
        .post("MenuAction/GetAllMenuActionInsert", data)
        .then((res) => {
          setmenuactions(res.data.res);
          console.log(res.data.res);
        })
        .catch((err) => {
          setmenuactions([]);
        });
    };

    getmenuActionList();
  }, []);

  ////----

  const schema = Yup.object().shape({
    menuname: Yup.string().required("Menu Name is required"),
    menuurl: Yup.string().required("Menu URL is required"),
    serialno: Yup.string(),
    menuicon: Yup.string(),
    bnmenu: Yup.string(),
    menutitle: Yup.string(),
    menupositionid: Yup.object().shape({
      id: Yup.string().required("Please Select"),
    }),
    menureferid: Yup.object().shape({
      id: Yup.string(),
    }),
  });
  function resetForm(e) {
    e.preventDefault();
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  // handle selection
  const handleChangeMenu = (value) => {
    setSelectedMenu(value);
  };
  const handleChangePosition = (value) => {
    //console.log(value);
    setSelectedPosition(value);
  };

  const onSubmit = async (data) => {
    var array = [];
    if (rowSelectValue) {
      rowSelectValue.forEach((element) => {
        array.push({ ...element, active: 1, id: 0 });
      });
    }
    var actionlist = [];
    if (array.length > 0) {
      actionlist = array;
    } else {
      actionlist = menuactions;
    }

    var positionid = data.menupositionid.id;
    var menuid = data.menureferid.id;
    var fdata = { ...data, ...globalValue };
    var finaldata = {
      ...fdata,
      menupositionid: positionid,
      menureferid: menuid ? menuid : null,
      actionlist: actionlist,
    };
    console.log(finaldata);
    await instance
      .post("Menu/CreateUpdate", finaldata)
      .then((res) => history.goBack())
      .catch((error) => console.log(error))
      .finally(reset());
  };

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-4">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Menu Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="menuname"
                    placeholder="Enter Menu Name"
                    ref={register}
                  />
                  {errors.menuname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.menuname.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label">
                  Bangla Menu Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="bnmenu"
                    placeholder="Enter Bangla Menu Name"
                    ref={register}
                  />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Menu URL:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="menuurl"
                    placeholder="Enter Menu URL"
                    ref={register}
                  />
                  {errors.menuurl && (
                    <span style={{ color: "hotpink" }}>
                      {errors.menuurl.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label">Menu Title:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="menutitle"
                    placeholder="Enter Menu Title"
                    ref={register}
                  />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label">Menu Icon:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="menuicon"
                    placeholder="Enter Menu Icon"
                    ref={register}
                  />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label">Serial No:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="serialno"
                    placeholder="Enter Serial No"
                    ref={register}
                  />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label">Parent Menu</label>
                <div className="col-md-8 ">
                  {/* <Controller
                    control={control}
                    name="menureferid"
                    as={
                      <AsyncSelect
                        cacheOptions
                        defaultOptions
                        value={selectedMenu}
                        getOptionLabel={(e) => e.menuname}
                        getOptionValue={(e) => e.id}
                        loadOptions={loadMenuOptions}
                        //onInputChange={handleInputChange}
                        onChange={handleChangeMenu}
                      />
                    }
                  /> */}

                  <Controller
                    control={control}
                    name="menureferid"
                    as={
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                            width: 400,
                          }),
                        }}
                        getOptionLabel={(e) => e.menuname}
                        getOptionValue={(e) => e.id}
                        options={menuList ? menuList : []}
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            loadMenuOptions(val);
                          }
                        }}
                      />
                    }
                  />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Menu Position
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="menupositionid"
                    as={
                      <AsyncSelect
                        cacheOptions
                        defaultOptions
                        value={selectedPosition}
                        getOptionLabel={(e) => e.menupositionname}
                        getOptionValue={(e) => e.id}
                        loadOptions={loadPositionOptions}
                        //onInputChange={handleInputChange}
                        onChange={handleChangePosition}
                      />
                    }
                  />
                  {errors.menupositionid && (
                    <span style={{ color: "hotpink" }}>
                      {errors.menupositionid.id.message}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-8">
            {menuactions ? (
              <DataTable
                //title="Menu List"

                columns={columns}
                data={menuactions}
                highlightOnHover
                customStyles={customStyles}
                noHeader={true}
                onSelectedRowsChange={(row) =>
                  setrowSelectValue(row.selectedRows)
                }
                selectableRows // add for checkbox selection
                Clicked
              />
            ) : (
              <LoaderBar />
            )}
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-5 ">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-floppy-o"></i> Save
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
              <li className="list-inline-item">
                <button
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
      </form>
    </div>
  );
}

export default CreateMenu;
