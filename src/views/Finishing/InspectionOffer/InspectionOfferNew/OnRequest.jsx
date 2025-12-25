import React, { useContext, useState, useEffect } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import instance from "src/axios/axiosHeader";
import DataTable from "react-data-table-component";
import tableIcons from "src/views/table_mui/TableMui";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ReportBaseURL from "src/axios/ReportUrl";

function OnRequest(props) {
  const { data, countPerPage, setPage, page, setSearchStatus } = props;
  setSearchStatus("Yes");
  console.log(props);
  debugger;

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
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

  var columns = [
    {
      name: "pack list no",
      selector: "packinglistmstid",
      wrap: true,
    },
    {
      name: "offer Date",
      selector: "packingListDate",
      wrap: true,
    },
    {
      name: "gp qc",
      selector: "fullname",
      wrap: true,
    },
    {
      name: "offer status",
      selector: "inspectionofferstatus",
      wrap: true,
    },
    {
      name: "ins. date",
      selector: "inspectiondate",
      wrap: true,
    },
    {
      name: "inspection by",
      selector: "inspectionedby",
      wrap: true,
    },
    {
      name: "factory",
      selector: "factoryAddress",
      wrap: true,
    },
    {
      name: "buyer",
      selector: "buyerName",
      wrap: true,
    },
    {
      name: "season",
      selector: "season",
      wrap: true,
    },
    {
      name: "style",
      selector: "style",
      wrap: true,
    },
    {
      name: "po",
      selector: "po",
      wrap: true,
    },
    {
      name: "carton qty",
      selector: "cartonQty",
      wrap: true,
    },
    {
      name: "pcs",
      selector: "pcsQty",
      wrap: true,
    },
    {
      name: "ACTION",
      right: true,
      width: "10%",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() => PackingListReport(row.packinglistmstid)}
              type="button"
            >
              offer Report
            </button>
          </li>
        </ul>
      ),
    },
  ];

  const PackingListReport = (packingMasterId) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/PackingList/PackingList.aspx?";
    src = src + "tkcnfrce=" + Token + "&PackingListId=" + packingMasterId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <>
      <ToastLoad />
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <DataTable
            style={{
              overflow: "auto",
              // maxHeight: "650px",
              minHeight: "450px",
            }}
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
          <br />
        </Grid>
      </Grid>
    </>
  );
}
export default OnRequest;
