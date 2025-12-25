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

function CompositionList() {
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


  const [compositionOption, setCompositionOption] = useState();
  const [selectedComposition, setSelectedComposition] = useState({ label: "", value: 0 });
  const [materialTypeOption, setMaterialTypeOption] = useState([]);
  const [selectedMaterialType, setSelectedMaterialType] = useState({
    label: "",
    value: "",
  });
  const [materialOption, setMaterialOption] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState({
    label: "",
    value: "",
  });
  




  const loadCompositionOptions = (search) => {
    instance
      .post(`fabriclibrary/get_composition_list/${
        encodeURIComponent(search)}`)
      .then((res) => setCompositionOption(res.data.res));
  };

  const loadMaterialType = () => {
    instance.post(`fabriclibrary/get_materialType`).then((res) => {
      setMaterialTypeOption(res.data.res);
    });
  };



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
      detailsData : [],
      isCheck: 0,
      ...globalValue,
    };

    if(row.createdby == globalValue.userid){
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
                      "fabriclibrary/DeleteComposition",
                      JSON.stringify(finaldata)
                    )
                    .then((res) => {
                      if (res) {
                        toast.success("SuccessFully Deleted");
                        loadComposition();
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

    }else{
      toast.error("You did not create the Job");
    }

    
  };

  useEffect(() => {
    loadComposition(0, 0, 0);
    loadCompositionOptions();
    loadMaterialType();
    GetUserDeletepermission();
  }, [page]);

  const resetForm = ()=>{
    loadComposition(0, 0, 0);
    loadCompositionOptions();
    loadMaterialType();
    setSelectedComposition({label:'', value:0});
    setSelectedMaterialType({label:'', value:0});
    setSelectedMaterial({label:'', value:0});
    setMaterialOption([]);
  //  setMaterialTypeOption([]);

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
   
    // const win = window.open(
    //   "/#/sample/planning/jobs-edit/" + row.id,
    //   "_blank"
    // );
    // win.focus();
    history.push({
      pathname: `/fabric-library/composition/edit/${row.id}`,
    });

  };

  const loadMaterial = (buyerid) => {
    debugger

    instance.post(`fabriclibrary/get_materialSubType/${
      encodeURIComponent(buyerid)}`).then((res) => {
      setMaterialOption(res.data.res);


    });
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  // const loadDataList = async (byr,sgn,styl) => {
  //     debugger
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };
  //     await instance .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + byr + "&param2=" + sgn+ "&param3=" + styl + "&param4=" +globalValue.userid, data )
  //         .then((res) => {
  //             setData(res.data.res);
  //             console.log("respondes"+res.data.res)
  //             setCheckLengthForData(res.data.res?res.data.res.length:0);
  //         }) .catch((err) => { setData({}); });
  // };

  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/SampleRequisition/SampleRequisition.aspx?";
    src = src + "tkcnfrce=" + Token + "&RequisitionId=" + id;

    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const loadComposition = async (composition, materialtype, material) => {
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
        "fabriclibrary/GET_GRID_Composition/?param1=" +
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

  // const Search = (e) => {
  //     var param = $("#search").val() === undefined ? 0 : $("#search").val();
  //     e.preventDefault();
  //     var data = {
  //         skip: (page - 1) * countPerPage + 1,
  //         take: page * countPerPage,
  //     };

  //     instance
  //         .post("RequirementSheet/Str_RequirementSheet_Grid_new/?param1=" + param, data)
  //         .then((res) => {
  //             setData(res.data.res);

  //         })
  //         .catch((err) => {
  //             setData({});
  //         });
  // };

  const columns = [
     { name: "SL", cell: (row, index) => index + 1 },
   
    {
      name: "Composition",
      selector: "composition",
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
        <ul className="list-inline m-0">
          <li className="list-inline-item">        
            <button
             disabled = {row.isplanned>0? true:false}
             className="btn btn-outline-primary pr-2 pl-2 pt-1 pb-1"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button>
            {isdeletePermit === true && (
              <button
               disabled = {row.isplanned>0? true:false}
               className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const AddNew = () => {
    history.push("/fabric-library/composition/create");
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
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Composition:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={compositionOption}
                            onChange={(e) => {
                            
                              setSelectedComposition({
                                label: e.label,
                                value: e.value,
                              });
                            
                            }}
                            value={{
                              value: selectedComposition.value,
                              label: selectedComposition.label,
                            }}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Material Type:</label>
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
                      options={materialTypeOption}
                      onChange={(e) => {
                        onChange(e.label);
                        loadMaterial(e.value);
                       setSelectedMaterial({ label: '', value: 0 });
                     

                        setSelectedMaterialType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedMaterialType.value,
                        label: selectedMaterialType.label,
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
                      <label className="col-md-4  control-label">Material Name:</label>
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
                      options={materialOption}
                      onChange={(e) => {
                        onChange(e.label);
                     
                        setSelectedMaterial({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedMaterial.value,
                        label: selectedMaterial.label,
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
                      loadComposition(
                      selectedComposition.value?selectedComposition.value:'0',
                      selectedMaterialType.value?selectedMaterialType.value:'0',
                      selectedMaterial.value?selectedMaterial.value:'0',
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
              title="Composition List"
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
export default CompositionList;
