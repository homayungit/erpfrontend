import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Select from "react-select";
import { parseInt } from "lodash";

function MaterialIssueList() {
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
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });


  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  const [fromdate, setFromDate] = useState(null);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadDataList(0, 0, 0, 0, 0);
    loadBuyerOptions();
    GetUserDeletepermission();
  
    loadRequisition();
  }, [page]);

  const loadRequisition = () => {
    instance
      .post("MaterialsReceive/get_sample_requisition_list")
      .then((res) => setRequisitionData(res.data.res));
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

  const addMaterial = (row) => {
    history.push({
      pathname: "/sample/material-issue/" + row.merchantreqid,
    });
  };

  // const AddNew = () => {
  //   history.push("/sample/merchant-material-requisition");
  // }

  const handleEdit = (row)=>{
    history.push({
      pathname: `/sample/material-issue-edit/${row.id}/${row.merchantreqid}`,
    });
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadDataList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = fromdate ? fromdate : 0;
    var param2 = selectedRequisition.value ? selectedRequisition.value : 0;
    var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value ? selectedSeason.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param6 = globalValue.userid;

    await instance

      .post(
        "MaterialsReceive/material_issue_list/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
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

  const loadDataListForReset = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    var param6 = globalValue.userid;

    await instance

      .post(
        "MaterialsReceive/material_issue_list/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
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
      name: "Action",
      width: "280px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
        

            <button
              style={{
                borderRadius: "4px",
                color: "yellow",
                fontSize: "11px",
              }}
              className="btn btn-success btn-sm"
              onClick={() => addMaterial(row)}
              type="button"
            >
              Add Materials
            </button>

            <button
              style={{
                borderRadius: "4px",
                color: "yellow",
                fontSize: "11px",
              }}
              className="btn btn-primary btn-sm"
              onClick={() => handleEdit(row)}
              type="button"
              disabled={row.materialRcvId==0?true:false}
            >
              <i className="fa fa-edit"></i>
            </button>

            {isdeletePermit === true && (
              <button
                style={{
                  borderRadius: "4px",
                  fontSize: "11px",
                }}
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}          
            
          </li>
        </ul>
      ),
    },

    {
      name: "Issue No",
      selector: "issueno",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Issue Date",
      selector: "dateofissue",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Sample No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Mer. Req. No",
      selector: "merchantreqno",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    { name: "Article", selector: "article", sortable: true, wrap: true, grow: 4 },
    { name: "Color", selector: "colorname", sortable: true, wrap: true, grow: 4 },
    { name: "Model", selector: "model", sortable: true, wrap: true, grow: 4 },
    // {
    //   name: "Sample Type",
    //   selector: "sampletyp",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3.5,
    // },
    // {
    //   name: "Style Status",
    //   selector: "stylestatus",
    //   sortable: true,
    //   wrap: true,
    //   grow: 4,
    // },
    
    {
      name: "Mat. Rcv. Status",
      // selector: "acceptedstatus",
      selector: (rowData) =>
        rowData.materialstatus == "Yes" && (
          <div
            style={{
              color: "blue",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(232 226 235)",
              padding: "5px 50px 5px 50px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            {rowData.materialstatus}
          </div>
        ),

      grow: 4,
    },
    
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedRequisition({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setFromDate("");
    loadDataListForReset();
  };

  const handleDelete = (row) => {
    debugger;
    var DetailArray = [];

    const masterData = {};
      masterData.id = row.id;
      masterData.issueno = row.issueno;
      masterData.requisitionid = row.requisitionid;
      masterData.merchantreqid = row.merchantreqid;
      masterData.issuedate  =  row.issuedate;   
      masterData.detailsData = [];;
   



    const master = { ...masterData, ...globalValue };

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
                    "MaterialsReceive/DeleteMaterialIssue",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (res) {
                      var vMasterId = parseInt(res.data.res);
                      if (parseInt(vMasterId) > 0) {
                        toast.success("SuccessFully Deleted");
                        loadDataList();
                      } else {
                        toast.error(`Data not deleted`);
                      }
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
  };

  return (
    <>
      <div>
      {/* <div className="col-md-2">
                    <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew}>
                        <i className="fa fa-plus-circle"></i>   Add New
                    </button>
                </div> */}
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
                  <label className="control-label required">Req No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={requisitionData}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value, val.quantity),
                            // GetByID(val.value,0),
                         
                            setSelectedRequisition({
                              label: val.label,
                              value: val.value,
                            }),
                           
                          )
                        }
                        value={{
                          label: selectedRequisition.label,
                          value: selectedRequisition.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Buyer:</label>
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
                            options={buyerOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              // loadDataList(
                              //   e.value,
                              //   0,
                              //   0,
                              //   fromdate,
                              //   selectedReq.value
                              // );
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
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
                      <label className="col-md-4  control-label">Season:</label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeSeason(e.value);
                                // loadDataList(
                                //   selectedBuyer.value,
                                //   e.value,
                                //   0,
                                //   fromdate,
                                //   selectedReq.value
                                // );
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Style :</label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                // loadDataList(
                                //   selectedBuyer.value,
                                //   selectedSeason.value,
                                //   e.value,
                                //   fromdate,
                                //   selectedReq.value
                                // );
                              }}
                              value={{
                                value: selectedStyle.value,
                                label: selectedStyle.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-12">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      loadDataList();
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
        <div className="tab-content">
          {checkLengthForData > 0 && (
            <DataTable
              //   title="Sample Requisition List"
              columns={columns}
              data={data.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              //noHeader={true}
            />
          )}
          <br />
        </div>
      </div>
    </>
  );
}
export default MaterialIssueList;
