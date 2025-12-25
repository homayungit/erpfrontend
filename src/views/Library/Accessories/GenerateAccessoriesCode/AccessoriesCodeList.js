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

function AccessoriesCodeList() {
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

  const [stCodeOption, setStCodeOption] = useState([]);
  const [selectedStCode, setSelectedStCode] = useState({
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
      isCheck: 0,
      detailsData: [],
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
                      "accessorieslibrary/DeleteAccessoriesCode",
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
    loadAccessories();
  
    GetUserDeletepermission();
  }, [page]);

  const loadAccessories = () => {
    instance.post(`AccesoriesType/get_str_lib_accessories_type`).then((res) => {
      setAccessoriesTypeOption(res.data.res);
    });
  };

  const loadStCode = (itemid, search) => {
    instance.post(`accessorieslibrary/get_st_code/${
      encodeURIComponent(itemid)}/${
        encodeURIComponent(search)}`).then((res) => {
      setStCodeOption(res.data.res);
    });
  };

  const resetForm = ()=>{
    loadLibrary(0, 0, 0);
    loadAccessories();
    setSelectedAccessoriesType({label:'', value:0});
    setSelectedStCode({label:'', value:0});
    setStCodeOption([]);


  }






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
      pathname: `/library/accessories/edit-code/${row.id}`,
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
        "accessorieslibrary/GET_GRID_accessories/?param1=" +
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
     { name: "SL",
     width: "50px",
      cell: (row, index) => index + 1 },
     {
      name: "Item",
      selector: "typename",
      sortable: true,
      wrap: true,
      grow: 3,
      width: "150px",
    },
     {
      name: "ST CODE",
      selector: "stcode",
      sortable: true,
      wrap: true,
      grow: 3,
      width: "350px",
    },

    {
      name: "Details",
      selector: "namevalue",
      sortable: true,
      wrap: true,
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
    history.push("/library/accessories/generate-code");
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
                      <label className="col-md-4  control-label">Item :</label>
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
                        setSelectedStCode({
                          label: '',
                          value: 0,
                        });
                        loadStCode(e.value, '0');
                        // loaddetails(e.value);
                      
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
                      <label className="col-md-4  control-label">ST-Code:</label>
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
                      options={stCodeOption}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedStCode({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedStCode.value,
                        label: selectedStCode.label,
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
                <div className="pull-left">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                     onClick={() => { 
                      loadLibrary(
                        selectedAccessoriesType.value?selectedAccessoriesType.value:'0',
                        selectedStCode.value?selectedStCode.value:'0',
                        '0',
                     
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
              title="Accessories Library"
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
export default AccessoriesCodeList;
