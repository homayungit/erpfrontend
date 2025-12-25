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
// require("./Customstyles.css");

function AttributeTagList() {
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

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);


  const [accessoriesTypeOption, setAccessoriesTypeOption] = useState([]);
  const [selectedAccessoriesType, setSelectedAccessoriesType] = useState({
    label: "",
    value: "",
  });

  const [attributeNameOption, setAttributeNameOption] = useState([]);
  const [selectedAttributeName, setSelectedAttributeName] = useState({
    label: "",
    value: "",
  });

  const [attributeTypeOption, setAttributeTypeOption] = useState([]);
  const [selectedAttributeType, setSelectedAttributeType] = useState({
    label: "",
    value: "",
  });
  



  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      detailsData: [],
      isCheck: 0,

      ...globalValue,
    };

    // if(row.createdby == globalValue.userid){
      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <h1>Are you sure?</h1>
              <p>You want to delete this record?</p>
              <button className="btn btn-danger" onClick={onClose}>
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  instance
                    .post(
                      "AccesoriesType/DeleteStr_Lib_Attribute_Tag",
                      JSON.stringify(finaldata)
                    )
                    .then((res) => {
                      if (res) {
                        toast.success("SuccessFully Deleted");
                        loadLibrary();
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();
                }}
              >
                Yes, Delete it!
              </button>
            </div>
          );
        },
      });

    // }else{
    //   toast.error("You did not create the Job");
    // }

    
  };

  useEffect(() => {
    loadLibrary(0, 0, 0);
    loadAttribute();
    loadAttributeType();
    loadAccessories();
    GetUserDeletepermission();
  }, [page]);

  const resetForm = ()=>{
    loadLibrary(0, 0, 0);
    loadAttribute();
    loadAttributeType();
    loadAccessories();
    setSelectedAccessoriesType({label:'', value:0});
    setSelectedAttributeType({label:'', value:0});
    setSelectedAttributeName({label:'', value:0});
    


  }



  const loadAccessories = () => {
    instance.post(`AccesoriesType/get_str_lib_accessories_type`).then((res) => {
      setAccessoriesTypeOption(res.data.res);
    });
  };

  const loadAttribute = () => {
    instance.post(`AccesoriesType/get_Str_Lib_Attribute`).then((res) => {
       setAttributeNameOption(res.data.res);
    });
  };


  const loadAttributeType = () => {
    instance.post(`AccesoriesType/get_Str_Lib_AttributeType`).then((res) => {
       setAttributeTypeOption(res.data.res);
    });
  };

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const handleEdit = (row) => {

    history.push({
      pathname: `/library/accessories-setup/edit-attribute-tag/${row.id}`,
    });

  };



  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);



  const loadLibrary = async (composition, materialtype, material) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = composition == undefined ? 0 : composition;
    var param2 = materialtype == undefined ? 0 : materialtype;
    var param3 = material == undefined ? 0 : material;


    await instance

      .post(
        "AccesoriesType/Attribute_Tag_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        setData(res.data.res);
        console.log("respondes" + res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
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

  const countPerPage = 15;


  const columns = [
     { name: "SL", cell: (row, index) => index + 1 },
   
     {
      name: "Accessories Type",
      selector: "accessoriestype",
      sortable: true,
      wrap: true,
      grow: 3,
    },

    {
      name: "Attribute",
      selector: "attribute",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Attribute Type",
      selector: "attributetype",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Field Name",
      selector: "fieldname",
      sortable: true,
      wrap: true,
      grow: 3,
    },

    {
      name: "Is Mandatory",
      width: "150px",
      grow: 3,
      center: true,
      selector: (row) =>
      row.ismandatory == true ? (
        <button
          style={{ background: "#8071ce" }}
          className="btn btn-default btn-sm rounded-0"
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="Approved"
        >
          <i className="fa fa-check" aria-hidden="true"></i>
        </button>
      ) : (
       ""
      ),
      grow: 3,
    },
   
   
    {
      name: "Action",
      width: "150px",
      grow: 3,
      center: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
                onClick={() => handleEdit(row)}
                type="button"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
            <li className="list-inline-item">
              {isdeletePermit === true && (
                <button
                  className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
                  onClick={() => handleDelete(row)}
                  type="button"
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-trash"></i>
                </button>
              )}
            </li>
          </ul>
        </div>

      ),
      grow: 3,
    },
  ];

  const AddNew = () => {
    history.push("/library/accessories-setup/attribute-tag");
  };

  return (
    <>
      <div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">

              <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Accessories Type:</label>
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
                      options={accessoriesTypeOption}
                      onChange={(e) => {
                        onChange(e.label);
                   
                      
                        setSelectedAccessoriesType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAccessoriesType.value,
                        label: selectedAccessoriesType.label,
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

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Attribute:</label>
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
                      options={attributeNameOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          // loadFabricSubType(selectedFabricType.value, val);
                         
                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedAttributeName({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAttributeName.value,
                        label: selectedAttributeName.label,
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
               
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Attribute Type:</label>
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
                      options={attributeTypeOption}
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          // loadFabricSubType(selectedFabricType.value, val);
                         
                        }
                      }}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedAttributeType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedAttributeType.value,
                        label: selectedAttributeType.label,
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
                <div className="pull-left">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                     onClick={() => { 
                      loadLibrary(
                        selectedAccessoriesType.value?selectedAccessoriesType.value:'0',
                        selectedAttributeName.value?selectedAttributeName.value:'0',
                        selectedAttributeType.value?selectedAttributeType.value:'0',
                       
                     
                    ); }}                     
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-danger ml-3"
                     onClick={resetForm}
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    <i className="fa fa-repeat"> </i>
                  </button>
                  </div>
                </div>


              </div>
            </div>
          </div>
        </div>

        <br />
        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
              title="Attribute Tag List"
              columns={columns}
              data={data.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
            />

      


          ) : (
            <h1
              className="control-label text-center bg bg-info"
              style={{
                fontSize: "30px",
                padding: "15px",
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              Please select to your Buyer and Season !!
            </h1>
          )}
          <br />
        </div>
      </div>
    </>
  );
}
export default AttributeTagList;
