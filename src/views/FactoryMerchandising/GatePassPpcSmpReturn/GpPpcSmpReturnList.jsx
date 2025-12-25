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

function GpPpcSmpReturnList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const AddNew = () => {
    history.push("/gatepass/ppc-msample-return-create");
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
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  useEffect(() => {
    loadBuyer();
    getGridList(selectedBuyer.value ? selectedBuyer.value : "0");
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

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const getGridList = async (byr) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = byr;

    await instance
      .post(
        "MerchantSample/Grid_MerchantPPCSampleReturn/?param1=" + param1,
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

    await instance
      .post(
        "MerchantSample/Grid_MerchantPPCSampleReturn/?param1=" + param1,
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
      pathname: "/gatepass/ppc-msample-return-edit/" + id,
    });
  };

  const handleDelete = (row) => {
    var finaldata = {};

    var finaldata = {
      id: row.id,
      ischeck: 2,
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
                    "MerchantSample/MerchantPPCSampleReturnAddUpdate",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          selectedBuyer.value ? selectedBuyer.value : "0"
                        );
                      }, 1200);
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
    setSelectedBuyer({ label: "", value: "" });
    setData([]);
    getGridListForReset();
  };

  var columns = [
    {
      name: "buyer",
      selector: "buyername",
      wrap: true,
    },
    {
      name: "return by",
      selector: "returnby",
      wrap: true,
    },
    {
      name: "return date",
      selector: "returndate",
      wrap: true,
    },
    {
      name: "return qty",
      selector: "returnqty",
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
      // grow: 3,
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-9  d-flex justify-content-end">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    getGridList(
                      selectedBuyer.value ? selectedBuyer.value : "0"
                    );
                  }}
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
                >
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
            style={{ borderRadius: "5px" }}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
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
export default GpPpcSmpReturnList;
