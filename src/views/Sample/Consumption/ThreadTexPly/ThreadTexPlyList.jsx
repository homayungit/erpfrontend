import React, { useContext, useState, useEffect } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import instance from "src/axios/axiosHeader";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import tableIcons from "src/views/table_mui/TableMui";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import Select from "react-select";

function ThreadColorList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const AddNew = () => {
    history.push("/thread-tex-ply-create");
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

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

  const [data, setData] = useState([]);
  const globalValue = useContext(GlobalValue);
  const [supplierOption, setSupplierOption] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  useEffect(() => {
    loadSupplier();
    getGridList(
      selectedSupplier.value ? selectedSupplier.value : "0",
      selectedBrand.value ? selectedBrand.value : "0"
    );
    GetUserDeletepermission();
  }, [page]);

  const GetUserDeletepermission = async () => {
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
      });
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const loadSupplier = () => {
    instance.post(`MaterialsReceive/get_thread_supplier`).then((res) => {
      setSupplierOption(res.data.res);
    });
  };

  const loadSupplierBrand = (value) => {
    instance
      .post(
        `MaterialsReceive/get_thread_supplier_brand/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const getGridList = async (byr, sgn) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = byr;
    var param2 = sgn;
    var param3 = "0";
    var param4 = "0";
    var param5 = "0";
    var param6 = "0";

    await instance
      .post(
        "MaterialsReceive/GET_Thread_Tex_Ply_Grid/?param1=" +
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
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListForReset = async () => {
    var data = {
      skip: 1,
      take: 15,
    };

    var param1 = "0";
    var param2 = "0";
    var param3 = "0";
    var param4 = "0";
    var param5 = "0";
    var param6 = "0";

    await instance
      .post(
        "MaterialsReceive/GirdThreadColor/?param1=" +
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
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/thread-tex-ply-edit/" + id,
    });
  };

  const handleDelete = (row) => {
    var finaldata = {};

    var finaldata = {
      id: row.id,
      ...globalValue,
    };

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
                    "MaterialsReceive/Smp_ThreadSupplierTex_PlyDelete",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          selectedSupplier.value ? selectedSupplier.value : "0",
                          selectedBrand.value ? selectedBrand.value : "0"
                        );
                      }, 200);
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

  const resetForm = (e) => {
    setSelectedSupplier({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setData([]);
    getGridListForReset();
  };

  var columns = [
    {
      name: "supplier name",
      selector: "suppliername",
      wrap: true,
    },
    {
      name: "brand code",
      selector: "brandcode",
      wrap: true,
    },
    {
      name: "brand name",
      selector: "brandname",
      wrap: true,
    },
    {
      name: "tex",
      selector: "tex",
      wrap: true,
    },
    {
      name: "ply",
      selector: "count_ply",
      wrap: true,
    },
    {
      name: "ticket",
      selector: "ticket",
      wrap: true,
    },
    {
      name: "standard packing (Meter)",
      selector: "standardpacking",
      wrap: true,
    },
    {
      name: "ACTION",
      right: true,
      width: "15%",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              onClick={() => handleEdit(row.id)}
              type="button"
              className="btn btn-outline-primary btn-md"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true ? (
              <button
                className="btn btn-outline-danger btn-md"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                disabled="true"
                className="btn btn-outline-danger btn-md"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <ToastLoad />
      {/* <div className="card"> */}
        {/* <div> */}
          {/* <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          > */}
            <div className="form-row"  style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Supplier Name:
                    </label>
                  </div>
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
                          options={supplierOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setBrandOption([]);
                            setSelectedBrand({ label: "", value: "" });
                            setSelectedSupplier({
                              label: e.label,
                              value: e.value,
                            });

                            loadSupplierBrand(e.value);
                          }}
                          value={{
                            value: selectedSupplier.value,
                            label: selectedSupplier.label,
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Supplier Brand:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={brandOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedBrand({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedBrand.value,
                              label: selectedBrand.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6 d-flex pull-left" style={{marginTop:"-1px"}}>
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    getGridList(
                      selectedSupplier.value ? selectedSupplier.value : "0",
                      selectedBrand.value ? selectedBrand.value : "0"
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
          {/* </div> */}
        {/* </div> */}
      {/* </div> */}
   
        <div className="col-md-2 d-flex justify-content-start">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
            style={{ borderRadius: "5px",  }}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>

      <ToastLoad />
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <DataTable
            style={{ overflow: "auto" }}
            title=""
            columns={columns}
            data={data.items}
            icons={tableIcons}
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
            noHeader={true}
          />
        </Grid>
      </Grid>
    </>
  );
}
export default ThreadColorList;
