import React, { useState, useEffect, useContext } from "react";
import DataTable from "react-data-table-component";
import ReportBaseURL from "src/axios/ReportUrl";
import { useHistory } from "react-router";
import { confirmAlert } from "react-confirm-alert";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";

function StockDeliveryPendingList({
  checkLengthForData,
  data,
  setPage,
  page,
  columnsPending,
  getStatus,
  handleDelivery,
  handlePendingRowSelected,
  addToList,
  selectedRows,
  countPerPage,
}) {
  debugger;
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  // const countPerPage = 100;
  // const [page, setPage] = useState(1);

  var fromDB1 = {
    nameofsendto: "",
    addressofsendto: "",
    mobileofsendto: "",
    attentionofsendto: "",
    serial: null,
  };

  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "22px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "10px",
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "30px",
        padding: "25px 0px 25px 0px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        padding: "10px",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  return (
    <>
      {data.length > 0 ? (
        <>
          <MaterialTable
            columns={columnsPending}
            // title="Delivery Pending List"
            //style={{ width: "68%", marginLeft: "5%" }}
            icons={tableIcons}
            data={data}
            onSelectionChange={handlePendingRowSelected}
            options={{
              filtering: false,
              selection: true,
              search: true,
              showTitle: false,
              toolbar: true,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                height: 10,
                width: 200,

                fontSize: "11px",
                textAlign: "center",
                textTransform: "uppercase",
                padding: "5px",
              },
              cellStyle: {
                position: "sticky",
                color: "#000000",
                fontSize: "12px",
                height: "15px",
                padding: "1px",
                textAlign: "center",
                //fontWeight: "bolder",
              },
              rowStyle: {
                fontSize: "14px",
                border: "none",
                height: "10px",
                padding: "1px",
              },
              maxBodyHeight: 400,
              actionsColumnIndex: -1,
              addRowPosition: "last",
            }}
          />
          <div className="col-md-12 text-right">
            <button
              style={{
                borderRadius: "5px",
                padding: "5px",
                margin: "10px",
              }}
              type="button"
              className="btn btn-info ml-3"
              onClick={addToList}
              data-toggle="tooltip"
              data-placement="Find"
              title="Find"
            >
              <i className="fa fa-plus"> </i> Add to list
            </button>
          </div>
        </>
      ) : (
        <p className="mb-3 font-weight-bold text-danger">
          No Pending List Available !
        </p>
      )}

      {selectedRows.length > 0 ? (
        <>
          <MaterialTable
            columns={columnsPending}
            title="Selected Delivery Pending List"
            //style={{ width: "68%", marginLeft: "5%" }}
            icons={tableIcons}
            data={selectedRows}
            options={{
              filtering: false,
              selection: false,
              search: false,
              showTitle: true,
              toolbar: false,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                height: 10,
                width: 200,

                fontSize: "11px",
                textAlign: "center",
                textTransform: "uppercase",
                padding: "5px",
              },
              cellStyle: {
                position: "sticky",
                color: "#000000",
                fontSize: "12px",
                height: "15px",
                padding: "1px",
                textAlign: "center",
                //fontWeight: "bolder",
              },
              rowStyle: {
                fontSize: "14px",
                border: "none",
                height: "10px",
                padding: "1px",
              },
              maxBodyHeight: 400,
              actionsColumnIndex: -1,
              addRowPosition: "last",
            }}
          />
          {selectedRows.length > 1 ? (
            <div className="col-md-12 text-right">
              <button
                className="btn btn-outline-secondary"
                onClick={() => handleDelivery()}
                style={{
                  borderRadius: "4px",
                  fontWeight: "bold",
                  color: "red",
                  fontSize: "12px",
                  padding: "5px",
                  margin: "10px",
                }}
              >
                <i
                  className="fa fa-location-arrow"
                  aria-hidden="true"
                  style={{
                    fontSize: "20px",
                    color: "blue",
                    paddingRight: "13px",
                  }}
                ></i>
                Delivery
              </button>
            </div>
          ) : (
            ""
          )}
        </>
      ) : (
        ""
      )}
    </>
  );
}
export default StockDeliveryPendingList;
