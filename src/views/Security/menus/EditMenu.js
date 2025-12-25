import React, { useContext, useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Controller, useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import LoaderBar from "src/reusable/LoaderBar";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import DataTable from "react-data-table-component";
import { toast } from "react-toastify";

function EditMenu() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [menuList, setMenuList] = useState([]);
  const backToList = () => {
    history.goBack();
    reset();
  };

  const { Id } = useParams();

  var initialValue = {
    id: "",
    menuname: "",
    menuurl: "",
    menutitle: "",
    bnmenu: "",
    menuicon: "",
    serialno: "",
    menureferid: "",
    menupositionid: "",
    menupositionname: "",
    parentmenuname: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    loadMenuOptions();
    GetByID();
    getmenuActionList();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(`Menu/GetByID/${
      encodeURIComponent(Id)}`);

    seteditdata(result.data.res);
    console.log(result.data.res);
  };
  ///-----Dropdown Load
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const loadMenuOptions = async () => {
    return await instance
      .post("Common/GetDropDownMenu")
      .then((res) => setMenuList(res.data.res));
  };
  const loadPositionOptions = async () => {
    return await instance
      .post("Common/GetDropDownPosition")
      .then((res) => res.data.res);
  };
  ///-----ListAction
  const [menuactions, setmenuactions] = useState([]);
  const getmenuActionList = async () => {
    const result = await instance.post(`MenuAction/GetActionByMenuID/${
      encodeURIComponent(Id)}`);

    setmenuactions(result.data.res);
    console.log(result.data.res);
  };

  const [rowSelectValue, setrowSelectValue] = useState();
  const routeStyle = {
    width: "750px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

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

  const columns = [
    {
      selector: "id",
      hide: 2000,
    },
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
          disabled={row.actionid == 4}
        />
      ),
    },
    {
      selector: "active",
      hide: 2000,
    },
  ];
  ///

  const schema = Yup.object().shape({
    menuname: Yup.string().required("Menu Name is required"),
    menuurl: Yup.string().required("Menu URL is required"),
  });
  const { register, handleSubmit, errors, control, reset } = useForm({
    resolver: yupResolver(schema),
  });
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };
  // handle selection
  const handleChangeMenu = (value) => {
    setSelectedMenu(value);
  };
  const handleChangePosition = (value) => {
    setSelectedPosition(value);
  };
  const onSubmit = async (data) => {
    debugger;
    var array = [];
    if (rowSelectValue) {
      //console.log(rowSelectValue);
      rowSelectValue.forEach((element) => {
        array.push({ ...element, active: 1 });
      });
    }
    var actionList = [];
    if (array.length > 0) {
      actionList = array;
    } else {
      menuactions.forEach((element) => {
        actionList.push({ ...element, active: 2 });
      });
    }
    var positionid = data.menupositionid.id;
    var menuid = data.menureferid.id;
    var fdata = { ...data, ...globalValue };
    var finaldata = {
      ...fdata,
      menupositionid: positionid,
      menureferid: menuid ? menuid : null,
      actionlist: actionList,
    };
    //console.log(finaldata);
    await instance
      .post("Menu/CreateUpdate", JSON.stringify(finaldata))
      .then((res) => history.goBack())
      .catch((error) => console.log(error))
      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  return (
    <div>
      {editdata.id > 0 ? (
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div className="row ">
            <input
              type="hidden"
              name="id"
              value={editdata.id}
              onChange={onInputChange}
              ref={register}
            />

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
                      value={editdata.menuname}
                      onChange={onInputChange}
                      placeholder="Enter Department Name"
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
                      value={editdata.bnmenu || ""}
                      onChange={onInputChange}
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
                      value={editdata.menuurl}
                      onChange={onInputChange}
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
                      value={editdata.menutitle}
                      onChange={onInputChange}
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
                      value={editdata.menuicon || ""}
                      onChange={onInputChange}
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
                      value={editdata.serialno}
                      onChange={onInputChange}
                      placeholder="Enter Serial No"
                      ref={register}
                    />
                    {errors.serialno && (
                      <span style={{ color: "hotpink" }}>
                        {errors.serialno.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    Parent Menu:
                  </label>
                  <div className="col-md-8 ">
                    {/* <Controller
                      control={control}
                      name="menureferid"
                      defaultValue={{
                        id: editdata.menureferid,
                        menuname: editdata.parentmenuname,
                      }}
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          value={selectedMenu}
                          getOptionLabel={(e) => e.menuname}
                          getOptionValue={(e) => e.id}
                          loadOptions={loadMenuOptions}
                          onChange={handleChangeMenu}
                          isClearable={true}
                        />
                      }
                    /> */}

                    <Controller
                      control={control}
                      name="menureferid"
                      defaultValue={{
                        id: editdata.menureferid,
                        menuname: editdata.parentmenuname,
                      }}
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

                    {errors.menureferid && (
                      <span style={{ color: "hotpink" }}>
                        {errors.menureferid.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Menu Position:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="menupositionid"
                      defaultValue={{
                        id: editdata.menupositionid,
                        menupositionname: editdata.menupositionname,
                      }}
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          value={selectedPosition}
                          getOptionLabel={(e) => e.menupositionname}
                          getOptionValue={(e) => e.id}
                          loadOptions={loadPositionOptions}
                          onChange={handleChangePosition}
                          isClearable={true}
                        />
                      }
                    />
                    {errors.menupositionid && (
                      <span style={{ color: "hotpink" }}>
                        {errors.menupositionid.message}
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
                  selectableRowSelected={(row) => row.active == 1}
                  //Selected={handleChangeCheckBox}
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
                    title="Update"
                  >
                    <i className="fa fa-floppy-o"></i> Update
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
      ) : (
        <LoaderBar />
      )}
    </div>
  );
}

export default EditMenu;
