import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import ReportBaseURL from "src/axios/ReportUrl";

function BinManagement() {
  const history = useHistory();

  const [data, setData] = useState([]);
  const [isDisplay, setIsDisplay] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const globalValue = useContext(GlobalValue);

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const getGridList = async (BinId, from) => {
    //debugger;
    //setData([]);
    await instance
      .post(`Store/get_all_rolls_by_bin/${BinId}`)
      .then((res) => {
        //debugger;
        setData(JSON.parse(res.data.res));
        if (JSON.parse(res.data.res).length > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
          if (from == "search") toast.error("No data found...");
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
        if (from == "search" && BinId != "") toast.error("No data found...");
        if (from == "search" && BinId == "")
          toast.error("Enter Bin Id to search...");
      });
  };

  const resetSearchBar = () => {
    setSearchText("");
    getGridList("", "reset");
  };

  const deleteAllData = () => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete all the records?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                instance
                  .post(`Store/clear_bin/${searchText}/${globalValue.userid}`)
                  .then((res) => {
                    getGridList(searchText, "delete");
                  })
                  .finally(toast.success("SuccessFully Deleted"));
                onClose();
              }}
            >
              Yes, Delete all !
            </button>
          </div>
        );
      },
    });
  };
  const deleteSingleData = (row) => {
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
                    `Store/clear_roll_from_bin/${row.id}/${globalValue.userid}`
                  )
                  .then((res) => {
                    getGridList(searchText, "delete");
                  })
                  .finally(toast.success("SuccessFully Deleted"));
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
      wrap: false,
      center: true,
      grow: 2,
      selector: (row) => (
        <button
          className="btn btn-danger btn-sm rounded-0"
          type="button"
          data-toggle="Delete"
          data-placement="top"
          title="Delete"
          onClick={() => deleteSingleData(row)}
        >
          <i className="fa fa-trash"></i>
        </button>
      ),
    },
    {
      name: "Buyer Id",
      selector: "buyerid",
      sortable: true,
    },
    {
      name: "Buyer",
      selector: "buyer",
      sortable: true,
    },
    {
      name: "Seasoni Id",
      selector: "seasonid",
      sortable: true,
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
    },
    {
      name: "Invoice",
      selector: "invoice",
      sortable: true,
    },
    {
      name: "Item Name",
      selector: "itemname",
      sortable: true,
    },
    {
      name: "PDM",
      selector: "pdm",
      sortable: true,
    },
    {
      name: "Item Details",
      selector: "itemdetails",
      sortable: true,
    },
    {
      name: "Roll No",
      selector: "rollno",
      sortable: true,
    },
    {
      name: "Lot No",
      selector: "lotno",
      sortable: true,
    },
    {
      name: "UOM",
      selector: "uom",
      sortable: true,
    },
    {
      name: "Roll QTY",
      selector: "rollqty",
      sortable: true,
    },
    {
      name: "Roll Width",
      selector: "rollwidth",
      sortable: true,
    },
    {
      name: "Roll Color",
      selector: "rollcolor",
      sortable: true,
    },
    {
      name: "Consignment",
      selector: "consignment",
      sortable: true,
    },
    {
      name: "Bell No",
      selector: "bellno",
      sortable: true,
    },
    {
      name: "Net Weight",
      selector: "netweight",
      sortable: true,
    },
    {
      name: "Gross Weight",
      selector: "grossweight",
      sortable: true,
    },
    {
      name: "Supplier",
      selector: "supplier",
      sortable: true,
    },
    {
      name: "Rack Bin",
      selector: "rackbin",
      sortable: true,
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
              <div className="form-group col-md-2">
                <div className="row ">
                  <div className="col-lg-4">
                    <label className="control-label">Enter Bin : </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="text"
                      className="form-control p-4"
                      style={inputStyle}
                      id="search"
                      name="Search"
                      value={searchText}
                      placeholder="Search  here...!!!"
                      onChange={(event) => setSearchText(event.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <button
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    getGridList(searchText, "search");
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetSearchBar}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button>
                {isDisplay == true && (
                  <button
                    type="button"
                    className="btn btn-danger ml-3"
                    onClick={deleteAllData}
                    data-toggle="tooltip"
                    data-placement="Delete All"
                    title="Delete All"
                  >
                    <i className="fa fa-trash"> </i> Delete all
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <ToastLoad />
        {isDisplay == true &&
          (data ? (
            <div className="tab-content">
              <div
                className="tab-pane fade show active"
                id="home"
                style={{ marginTop: "25px" }}
              >
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <DataTable
                      style={{
                        height: "550px",
                        overflowX: "auto",
                        overflowY: "auto",
                      }}
                      columns={columns}
                      data={data}
                      highlightOnHover
                      noHeader={true}
                      customStyles={customStyles}
                    />
                    <br />
                  </Grid>
                </Grid>
              </div>
            </div>
          ) : (
            <LoaderBar />
          ))}
      </div>
    </>
  );
}
export default BinManagement;
