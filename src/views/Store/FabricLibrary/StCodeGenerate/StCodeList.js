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

function StCodeList() {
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

  const [fabricTypeOption, setFabricTypeOption] = useState([]);
  const [selectedFabricType, setSelectedFabricType] = useState({
    label: "",
    value: "",
  });

  const [fabricSubTypeOption, setFabricSubTypeOption] = useState([]);
  const [selectedFabricSubType, setSelectedFabricSubType] = useState({
    label: "",
    value: "",
  });

  const [compositionOption, setCompositionOption] = useState();
  const [selectedComposition, setSelectedComposition] = useState({
    label: "",
    value: 0,
  });

  const [pdmOption, setPdmOption] = useState([]);
  const [selectedPdm, setSelectedPdm] = useState({ label: "", value: 0 });

  const [fabitem_color_pantoncodeOption, setFabitem_color_pantoncodeOption] = useState([]);
  const [fabitem_color_pantoncode, setFabitem_color_pantoncode] = useState({ label: "", value: 0 });
  const loadCompositionOptions = (search) => {
    instance
      .post(`fabriclibrary/get_composition_list/${
        encodeURIComponent(search)}`)
      .then((res) => setCompositionOption(res.data.res));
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
                    "fabriclibrary/CreateUpdateLibrary",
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
    loadLibrary();
    loadCompositionOptions("0");
    loadFabricType();
    loadpdm('0', '0', '0', '0');
    GetUserDeletepermission();
  }, [page]);

  const resetForm = () => {
    // window.location.reload();
    setSelectedComposition({label:'', value:0});
    setSelectedFabricType({label:'', value:0});
    setSelectedFabricSubType({label:'', value:0});
    setFabitem_color_pantoncode({label:'', value:0});

    setSelectedPdm({label:'', value:0});

  
    loadCompositionOptions('0');
    loadFabricType();
  
    setFabricSubTypeOption([]);
    setFabitem_color_pantoncodeOption([]);

     loadLibrary();
     loadLibrary();

  };

  const loadpdm = (item, itemcategory, placement, search) => {
    return instance
      .post(`materialcollection/get_pdm_sundrise_code/${
       encodeURIComponent(item)}/${
          encodeURIComponent(itemcategory)}/${
            encodeURIComponent(placement)}/${
              encodeURIComponent(search)}`)
      .then((res) => {
        var result = res.data.res

        setPdmOption(res.data.res);

      });
  };
  const loadColorCode = (pdm, search) => {
    return instance
      .post(`materialcollection/get_pdm_color_code/${
        encodeURIComponent(pdm)}/${
          encodeURIComponent(search)}`)
      .then((res) => {
        var result = res.data.res

        setFabitem_color_pantoncodeOption(res.data.res);

      });
  };
  const loadFabricType = () => {
    instance.post(`fabriclibrary/get_lib_fabric_type`).then((res) => {
      setFabricTypeOption(res.data.res);
    });
  };



  const loadFabricSubType = (fabricTypeId, search) => {
    instance
      .post(`fabriclibrary/get_lib_fabric_sub_type/${
        encodeURIComponent(fabricTypeId)}/${
          encodeURIComponent(search)}`)
      .then((res) => {
        setFabricSubTypeOption(res.data.res);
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
    const win = window.open(
      "/#/fabric-library/st-code/edit/" + row.id,
      "_blank"
    );
    win.focus();

    // history.push({
    //   pathname: `/fabric-library/st-code/edit/${row.id}`,
    // });
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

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

  const loadLibrary = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedFabricType.value ? selectedFabricType.value : "0";
    var param2 = selectedFabricSubType.value
      ? selectedFabricSubType.value
      : "0";
    var param3 = selectedComposition.value ? selectedComposition.value : "0";
    var param4 = selectedPdm.label ? selectedPdm.label : "0";
    var param5 = fabitem_color_pantoncode.label ? fabitem_color_pantoncode.label : "0";



    await instance

      .post(
        "fabriclibrary/GET_GRID_Library/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          encodeURIComponent(param4) 
          +
          "&param5=" +
          encodeURIComponent(param5) 
          
          
          ,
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
    {
      name: "SL",
      cell: (row, index) => index + 1,

      wrap: true,

      width: "50px",
    },

    {
      name: "ST CODE",
      selector: "stcode",
      sortable: true,
      wrap: true,
      //  grow: 3,
      width: "150px",
    },

    {
      name: "Fabric Type",
      selector: "fabricTypeName",
      sortable: true,
      wrap: true,
      width: "80px",
    },
    {
      name: "Fabric SubType",
      selector: "subTypeName",
      sortable: true,
      wrap: true,
      width: "100px",
    },
    {
      name: "Density",
      selector: "density",
      sortable: true,
      wrap: true,
      width: "100px",
    },
    {
      name: "Yarn Count",
      selector: "yarncount",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Composition",
      selector: "composition",
      sortable: true,
      wrap: true,
      grow: 3,
    },

    {
      name: "Weight",
      selector: "measurementUnitShortName",
      sortable: true,
      wrap: true,
      width: "120px",
    },
    {
      name: "Design",
      selector: "designName",
      sortable: true,
      wrap: true,
      width: "100px",
    },
    {
      name: "Dyeing",
      selector: "dyeingName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    // {
    //   name: "Finishing",
    //   selector: "finishingName",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },
    {
      name: "Model/PDM Code",
      selector: "pdm",
      sortable: true,
      wrap: true,
      width: "100px",
    },
    // {
    //   name: "Certification",
    //   selector: "certificationName",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },
    {
      name: "Item/Color/Panton Code",
      selector: "colorcode",
      sortable: true,
      wrap: true,
      width: "100px",
    },
    {
      name: "Gridvalue/Color Name",
      selector: "colorname",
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
    history.push("/fabric-library/st-code/generate");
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
                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Fabric Type:
                      </label>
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
                              options={fabricTypeOption}
                              onChange={(e) => {
                                onChange(e.label);
                                loadFabricSubType(e.value, "0");
                                setSelectedFabricSubType({
                                  label: "",
                                  value: 0,
                                });

                                setSelectedFabricType({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedFabricType.value,
                                label: selectedFabricType.label,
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

                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Fabric Sub Type:
                      </label>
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
                              options={fabricSubTypeOption}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedFabricSubType({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedFabricSubType.value,
                                label: selectedFabricSubType.label,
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

                <div className="form-group col-md-2">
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
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Model/PDM Code:</label>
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
                            options={pdmOption}
                            onChange={(e) => {
                              setSelectedPdm({
                                label: e.label,
                                value: e.value,
                              });
                              setFabitem_color_pantoncode({ label: "", value: 0 });
                                loadColorCode(  e.label, '0')
                            }}
                            value={{
                              value: selectedPdm.value,
                              label: selectedPdm.label,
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
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Item/Color/ Panton Code:</label>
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
                            options={fabitem_color_pantoncodeOption ? fabitem_color_pantoncodeOption : []}
                            onChange={(e) => {
                              setFabitem_color_pantoncode({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: fabitem_color_pantoncode.value,
                              label: fabitem_color_pantoncode.label,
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
                <div className="form-group col-md-2">
                  <div className="pull-left">
                    <button
                      style={{ borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        loadLibrary(
                        
                        );
                      }}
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
              title="Library List"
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
export default StCodeList;
