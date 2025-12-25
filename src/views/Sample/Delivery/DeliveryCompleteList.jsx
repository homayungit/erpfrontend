import React, { useState, useEffect, useContext } from "react";
import DataTable from "react-data-table-component";
import ReportBaseURL from "src/axios/ReportUrl";
import { useHistory } from "react-router";
import { confirmAlert } from "react-confirm-alert";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

function DeliveryCompleteList({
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
      name: "Action",
      wrap: true,
      center: "left",
      grow: 2,
      selector: (row) => (
        <ul className="list-inline">
          <li className="list-inline-item" style={{ marginLeft: "-7px" }}>
            <button
              className="btn btn-outline-primary btn-md"
              onClick={() => handleEdit(row)}
              type="button"
              style={{ borderRadius: "4px" }}
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
    },
    {
      name: "SL",
      cell: (row, index) => index + 1,
      wrap: true,
      grow: 1,
    },
    {
      name: "Req. No",
      selector: "requisitionno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "deli. no",
      selector: "deliveryno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Com.",
      selector: "company",
      sortable: true,
      // wrap: true,
      // grow: 2,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 4 },
    { name: "Season", selector: "season", sortable: true, wrap: true, grow: 4 },
    { name: "Style", selector: "style", sortable: true, wrap: true, grow: 4 },
    {
      name: "Sample Type",
      selector: "sampletyp",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    // {
    //   name: "Style Status",
    //   selector: "stylestatus",
    //   sortable: true,
    //   wrap: true,
    //   grow: 2,
    // },
    {
      name: "Article",
      selector: "article",
      sortable: true,
      wrap: true,
      grow: 4,
    },
    {
      name: "Assumes SMV",
      selector: "assumedsmv",
      sortable: true,
      wrap: true,
      grow: 2,
    },
    {
      name: "Req Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Delv. Qty",
      selector: "qty",
      sortable: true,
      wrap: true,
      grow: 1,
    },
  ];

  const [expandedRowId, setExpandedRowId] = useState(null);

  const onRowExpandGetID = (e, row) => {
    ////debugger;
    if (toggleStatus == row.gatepass) {
      setToggleStatus("");
    } else {
      GetDetailsData(row.gatepass);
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

  const GetDetailsData = async (GatePasssNo) => {
    await instance
      .post(
        `MaterialsRequisition/SampleMultiDeliveryComList/${encodeURIComponent(
          GatePasssNo
        )}`
      )
      .then((res) => {
        var vArray = JSON.parse(res.data.res);
        setDetailsData(vArray);
        setToggleStatus(vArray[0].gatepass);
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
          {checkLengthForData > 0 ? (
            <DataTable
              // title="Sample Requisition List"
              title={false}
              columns={columnsComplete}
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
            <div>No data found!</div>
          )}
        </div>
      </div>
    </>
  );
}
export default DeliveryCompleteList;
