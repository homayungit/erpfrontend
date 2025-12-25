import React, { useState, useEffect, useContext } from "react";
import DataTable from "react-data-table-component";
import ReportBaseURL from "src/axios/ReportUrl";
import { useHistory } from "react-router";
import { confirmAlert } from "react-confirm-alert";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

function StockDeliveryCompleteList({
  checkLengthForData,
  data,
  setPage,
  page,
  columnsComplete,
  handleDelivery,
  handleDeliveryEdit,
  handleRowSelected,
  selectedRows,
  countPerPage,
}) {
  ////debugger;
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const globalValue = useContext(GlobalValue);
  const [toggleStatus, setToggleStatus] = useState("");
  const [detailsData, setDetailsData] = useState([]);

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

  const customStyles1 = {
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
        backgroundColor: "#80B9AD",
        color: "#FFF",
        padding: "-1px 0px -1px 0px",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  // const countPerPage = 100;

  const columnsCompleteDetails = [
    {
      name: "SL",
      cell: (row, index) => index + 1,
      wrap: true,
      grow: 1,
    },
    {
      name: "GatePass",
      selector: "gatepass",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Delivery No",
      selector: "OpeningDeliveryNo",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Req. Date",
      selector: "deliveryreqdate",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Company",
      selector: "company",
      sortable: true,
      grow: 1,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 3 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 3 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 3 },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 4 },
    { name: "Model", selector: "model", sortable: true, wrap: true, grow: 4 },
    {
      name: "Total Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 4,
    },
  ];

  const [expandedRowId, setExpandedRowId] = useState(null);

  const onRowExpandGetID = (e, row) => {
    debugger;
    if (toggleStatus == row.gatepass) {
      setToggleStatus("");
    } else {
      GetDetailsData(row.gatepass);
      setToggleStatus(row.gatepass);
    }
    if (expandedRowId === row.gatepass) {
      setExpandedRowId(null); // Collapse the currently expanded row
    } else {
      setExpandedRowId(row.gatepass); // Expand the clicked row
    }
  };

  const ExpandedComponent = (props) => {
    ////debugger;
    return (
      <div className="card p-0 m-0">
        <div className="card-body pb-0 mb-0">
          <DataTable
            title={false}
            columns={columnsCompleteDetails}
            data={detailsData}
            highlightOnHover
            customStyles={customStyles1}
            noHeader={true}
          />
        </div>
      </div>
    );
  };

  const GetDetailsData = async (AllGatePasssNo) => {
    await instance
      .post(
        `processstock/SampleStockMultiDeliveryComList/${encodeURIComponent(
          AllGatePasssNo
        )}`
      )
      .then((res) => {
        var vArray = JSON.parse(res.data.res);
        setDetailsData(vArray);
      });
  };

  const handleEdit = (row) => {
    const win = window.open(
      "/#/sample/smp-requisition-view/" + row.id,
      "_blank"
    );
    win.focus();
  };

  return (
    <>
      <div className="card p-0 m-0">
        <div className="card-body pb-0 mb-0">
          {data.length > 0 ? (
            <DataTable
              // title="Sample Requisition List"
              title={false}
              columns={columnsComplete}
              data={data}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={checkLengthForData}
              paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
              expandableRows
              onRowExpandToggled={(e, row) => {
                setDetailsData([]);
                onRowExpandGetID(e, row);
              }}
              expandableRowsComponent={
                <ExpandedComponent
                // toggle={toggleStatus}
                />
              }
              expandableRowExpanded={(row) => row.gatepass === expandedRowId}
            />
          ) : (
            <p className="mb-3 font-weight-bold text-danger">No data found!</p>
          )}
        </div>
      </div>
    </>
  );
}
export default StockDeliveryCompleteList;
