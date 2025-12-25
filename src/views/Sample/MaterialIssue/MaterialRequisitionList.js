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

function MaterialRequisitionList() {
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

  const countPerPage = 15;
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
  const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({
    label: "",
    value: 0,
  });
  const [requisitionOption, setRequisitionOption] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });


  const loadRequisition = () => {
    instance
      .post("MaterialsReceive/get_smp_req_no")
      .then((res) => {
        if (res.data.res) setRequisitionOption(res.data.res)
      });
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => {
        if (res.data.res) setBuyerOption(res.data.res)
      }
      );

  };

  const handleChangeBuyer = (buyer) => {
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setR3ColorCodeOption([]);
    setSelectedR3ColorCode({ label: "", value: 0 });
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });
    instance
      .post(
        `MaterialsReceive/get_smp_req_season/${encodeURIComponent(
          buyer
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };


  const handleChangeSeason = (buyer, season) => {

    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setR3ColorCodeOption([]);
    setSelectedR3ColorCode({ label: "", value: 0 });
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });

    instance
      .post(
        `MaterialsReceive/get_smp_req_style/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };


  const loadR3ColorCode = (buyer, season, style) => {
    setR3ColorCodeOption([]);
    setSelectedR3ColorCode({ label: "", value: 0 });
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });
    instance
      .post(
        `MaterialsReceive/get_smp_req_r3code/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}`
      )
      .then((res) => setR3ColorCodeOption(res.data.res));
  };

  const loadGmtColor = (buyerid, seasonid, styleid, r3code) => {
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });
    instance
      .post(`MaterialsReceive/get_smp_req_color/${encodeURIComponent(buyerid)}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}/${encodeURIComponent(r3code)}`)
      .then((res) => {
        setColorOption(res.data.res);
      });
  };


  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    loadBuyerOptions();
    loadRequisition();
    loadDataList();
    GetUserDeletepermission();
  }, [page]);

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

  const handleEdit = (row) => {
    history.push({
      pathname: `/sample/smp-material-req-edit/${row.reqno}`,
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

    var param1 = selectedRequisition.label ? selectedRequisition.label : "0";
    var param2 = selectedBuyer.value ? selectedBuyer.value : "0";
    var param3 = selectedSeason.value ? selectedSeason.value : "0";
    var param4 = selectedStyle.value ? selectedStyle.value : "0";
    var param5 = selectedColor.value ? selectedColor.value : "0";
    var param6 = selectedR3ColorCode.label ? selectedR3ColorCode.label : "0";

    await instance

      .post(
        "MaterialsReceive/SampleMaterialRequisitionList/?param1=" +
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
              disabled={row.materialRcvId == 0 ? true : false}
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
      name: "Smp Mat Req No",
      selector: "reqno",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Season",
      selector: "season",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Brand",
      selector: "brand",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Year",
      selector: "year",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "R3 Code",
      selector: "r3_code",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Color",
      selector: "color",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Required Qty",
      selector: "requiredqty",
      sortable: true,
      wrap: true,
      grow: 2,
    },

  ];

  const resetForm = () => {
    setSelectedRequisition({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setR3ColorCodeOption([]);
    setSelectedR3ColorCode({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setData({});
    loadDataList();
  }


  const handleDelete = (row) => {

    const masterData = {};
    masterData.id = row.id;
    masterData.IsCheck = 2;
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
                    "MaterialsReceive/SampleMaterialReqCreate",
                    JSON.stringify(master)
                  )
                  .then((res) => {
                    if (res) {
                      if (res.data.res !== 'Failed') {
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

  const AddNew = () => {
    history.push("/sample/sample-material-requisition");
  };

  return (
    <>
      <div>
        <ToastLoad />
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
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Smp Mat Req No:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={requisitionOption}
                        onChange={(e) => {
                          setSelectedRequisition({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedRequisition.value,
                          label: selectedRequisition.label,
                        }}
                      />
                    )}
                    name="requisitionOption"
                    control={control}
                    ref={register({ required: true })}
                  // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          setSelectedBuyer({ label: e.label, value: e.value });
                          handleChangeBuyer(e.value);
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
                  <label className="col-md-4  control-label  ">
                    Season:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });

                            handleChangeSeason(selectedBuyer.value, e.value);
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
                  <label className="col-md-4  control-label  ">Style :</label>

                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            loadR3ColorCode(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e.value);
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
          </div>
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label  ">
                    Model/Color Code:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={r3ColorCodeOption}
                          onChange={(e) => {
                            setSelectedR3ColorCode({
                              label: e.label,
                              value: e.value,
                            });
                            loadGmtColor(
                              selectedBuyer.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              e.label);
                          }}
                          value={{
                            value: selectedR3ColorCode.value,
                            label: selectedR3ColorCode.label,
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
                  <label className="col-md-4  control-label  ">
                    Color Name:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedColor.value,
                            label: selectedColor.label,
                          }}

                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>


            <div className="form-group col-md-6">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    loadDataList();
                  }
                  }
                >
                  <i className="fa fa-search"> </i> Find
                </button>

                <button className="btn btn-danger" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
                </button>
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
export default MaterialRequisitionList;
