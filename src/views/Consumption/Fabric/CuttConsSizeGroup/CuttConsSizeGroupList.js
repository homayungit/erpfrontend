import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import moment from "moment";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import $ from "jquery";

function CuttConsSizeGroupList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/consumption/fabric/cutt-cons-size-group/create");
  };



  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const [sizeGroups, setSizeGroups] = useState({ items: [], totalCount: 0 });
  const [isDeletePermit, setIsDeletePermit] = useState(true);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const countPerPage = 15;

  // Column filters
  const [columnFilters, setColumnFilters] = useState({
    sizeGroupName: '',
    active: '',
    createdBy: '',
    createdDate: '',
    updatedBy: '',
    updatedDate: '',
  });
  const [filteredData, setFilteredData] = useState({ items: [], totalCount: 0 });

  const Search = (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    
    const searchParam = $("#search").val() === undefined ? "" : $("#search").val();
    
    const data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("CuttConsSizeGroup/GetAll/?param1=" + searchParam, data)
      .then((res) => {
        setSizeGroups(res.data.res);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching size groups:", err);
        setSizeGroups({ items: [], totalCount: 0 });
        setLoading(false);
        toast.error("Failed to fetch size groups");
      });
  };

  // Handle column filter changes
  const handleColumnFilterChange = (columnKey, value) => {
    const newFilters = { ...columnFilters, [columnKey]: value };
    setColumnFilters(newFilters);
    
    // Apply filters to the data
    if (sizeGroups.items) {
      const filtered = sizeGroups.items.filter(item => {
        return Object.keys(newFilters).every(key => {
          const filterValue = newFilters[key].toLowerCase();
          if (!filterValue) return true;
          
          const itemValue = item[key];
          if (itemValue === null || itemValue === undefined) return false;
          
          // Handle special cases
          if (key === 'active') {
            const activeText = itemValue === 1 ? 'active' : 'inactive';
            return activeText.includes(filterValue);
          }
          
          return itemValue.toString().toLowerCase().includes(filterValue);
        });
      });
      
      setFilteredData({
        items: filtered,
        totalCount: filtered.length
      });
    }
  };

  // Clear all column filters
  const clearColumnFilters = () => {
    setColumnFilters({
      sizeGroupName: '',
      active: '',
      createdBy: '',
      createdDate: '',
      updatedBy: '',
      updatedDate: '',
    });
    setFilteredData(sizeGroups);
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "36px",
        fontSize: "12px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "600",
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
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
      width: "80px",
      omit: true,
    },
    {
      name: (
        <div>
          <div style={{ marginBottom: "4px" }}>Size Group Name</div>
          <input
            type="text"
            placeholder="Filter..."
            value={columnFilters.sizeGroupName}
            onChange={(e) => handleColumnFilterChange('sizeGroupName', e.target.value)}
            style={{
              width: "100%",
              padding: "2px 4px",
              fontSize: "10px",
              border: "1px solid #ddd",
              borderRadius: "2px",
              backgroundColor: "#fff",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ),
      selector: (row) => row.sizeGroupName,
      sortable: true,
      wrap: true,
      minWidth: "200px",
      grow: 2,
    },
    {
      name: (
        <div>
          <div style={{ marginBottom: "4px" }}>Status</div>
          <input
            type="text"
            placeholder="Filter..."
            value={columnFilters.active}
            onChange={(e) => handleColumnFilterChange('active', e.target.value)}
            style={{
              width: "100%",
              padding: "2px 4px",
              fontSize: "10px",
              border: "1px solid #ddd",
              borderRadius: "2px",
              backgroundColor: "#fff",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ),
      selector: (row) => row.active,
      sortable: true,
      width: "120px",
      cell: (row) => (
        <span
          style={{
            display: "inline-block",
            padding: "4px 8px",
            borderRadius: "12px",
            backgroundColor: row.active === 1 ? "#28a745" : "#dc3545",
            color: "white",
            fontSize: "11px",
            fontWeight: "600",
            minWidth: "60px",
            textAlign: "center",
          }}
        >
          {row.active === 1 ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      name: (
        <div>
          <div style={{ marginBottom: "4px" }}>Created By</div>
          <input
            type="text"
            placeholder="Filter..."
            value={columnFilters.createdBy}
            onChange={(e) => handleColumnFilterChange('createdBy', e.target.value)}
            style={{
              width: "100%",
              padding: "2px 4px",
              fontSize: "10px",
              border: "1px solid #ddd",
              borderRadius: "2px",
              backgroundColor: "#fff",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ),
      selector: (row) => row.createdBy,
      sortable: true,
      width: "120px",
      omit: false,
    },
    {
      name: (
        <div>
          <div style={{ marginBottom: "4px" }}>Created Date</div>
          <input
            type="text"
            placeholder="Filter..."
            value={columnFilters.createdDate}
            onChange={(e) => handleColumnFilterChange('createdDate', e.target.value)}
            style={{
              width: "100%",
              padding: "2px 4px",
              fontSize: "10px",
              border: "1px solid #ddd",
              borderRadius: "2px",
              backgroundColor: "#fff",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ),
      selector: (row) => row.createdDate,
      sortable: true,
      width: "150px",
      cell: (row) => row.createdDate ? new Date(row.createdDate).toLocaleDateString() : "",
    },
    {
      name: (
        <div>
          <div style={{ marginBottom: "4px" }}>Updated By</div>
          <input
            type="text"
            placeholder="Filter..."
            value={columnFilters.updatedBy}
            onChange={(e) => handleColumnFilterChange('updatedBy', e.target.value)}
            style={{
              width: "100%",
              padding: "2px 4px",
              fontSize: "10px",
              border: "1px solid #ddd",
              borderRadius: "2px",
              backgroundColor: "#fff",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ),
      selector: (row) => row.updatedBy,
      sortable: true,
      width: "120px",
    },
    {
      name: (
        <div>
          <div style={{ marginBottom: "4px" }}>Updated Date</div>
          <input
            type="text"
            placeholder="Filter..."
            value={columnFilters.updatedDate}
            onChange={(e) => handleColumnFilterChange('updatedDate', e.target.value)}
            style={{
              width: "100%",
              padding: "2px 4px",
              fontSize: "10px",
              border: "1px solid #ddd",
              borderRadius: "2px",
              backgroundColor: "#fff",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ),
      selector: (row) => row.updatedDate,
      sortable: true,
      width: "150px",
      cell: (row) => row.updatedDate ? new Date(row.updatedDate).toLocaleDateString() : "",
    },
    {
      name: "Action",
      width: "120px",
      right: true,
      cell: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
            <li className="list-inline-item">
              {isDeletePermit === true && (
                <button
                  className="btn btn-danger btn-sm rounded-0"
                  onClick={() => handleDelete(row)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Delete"
                >
                  <i className="fa fa-trash"></i>
                </button>
              )}
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const handleDelete = (row) => {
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
                const finaldata = { ...row, ...globalValue };
                instance
                  .post("CuttConsSizeGroup/Delete", JSON.stringify(finaldata))
                  .then((res) => {
                    console.log("Delete Response:", res.data.res);
                    if (res.data.res && res.data.res !== "Error") {
                      toast.success("Successfully Deleted");
                      getSizeGroupList();
                    } else {
                      toast.error("Failed to delete size group");
                    }
                  })
                  .catch((error) => {
                    console.error("Delete error:", error);
                    toast.error("Failed to delete size group");
                  })
                  .finally(() => {
                    onClose();
                  });
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/consumption/fabric/cutt-cons-size-group/edit/" + id,
      state: { rowData: row }
    });
  };

  const getSizeGroupList = () => {
    Search();
  };

  useEffect(() => {
    getSizeGroupList();
  }, [page]);

  // Update filtered data when sizeGroups changes
  useEffect(() => {
    setFilteredData(sizeGroups);
    // Clear filters when new data loads
    if (sizeGroups.items && sizeGroups.items.length > 0) {
      setColumnFilters({
        sizeGroupName: '',
        active: '',
        createdBy: '',
        createdDate: '',
        updatedBy: '',
        updatedDate: '',
      });
    }
  }, [sizeGroups]);

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row mb-3">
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
          <div className="col-md-6 offset-md-4">
            <div className="row">
              <div className="col-md-8">
                <div className="d-flex align-items-center">
                  <label className="mr-2">Size Group Name:</label>
                  <input
                    type="text"
                    id="search"
                    className="form-control"
                    style={inputStyle}
                    placeholder="Search..."
                  />
                </div>
              </div>
              <div className="col-md-4">
                <div className="d-flex">
                  <button
                    className="btn btn-success mr-2"
                    type="button"
                    onClick={Search}
                  >
                    <i className="fa fa-search"></i> Search
                  </button>
                  <button
                    className="btn btn-warning"
                    type="button"
                    onClick={clearColumnFilters}
                    title="Clear all column filters"
                  >
                    <i className="fa fa-times"></i> Clear Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: "4px",
                border: "1px solid #dee2e6",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  backgroundColor: "#3c8dbc",
                  color: "#fff",
                  padding: "8px 15px",
                  fontSize: "13px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>Cutting Consumption Size Group List</span>
                <span>Total: {filteredData.totalCount || 0}</span>
              </div>

              {loading ? (
                <LoaderBar />
              ) : (
                <DataTable
                  columns={columns}
                  data={filteredData.items || []}
                  customStyles={customStyles}
                  highlightOnHover
                  pagination
                  paginationPerPage={countPerPage}
                  paginationComponentOptions={{
                    noRowsPerPage: true,
                  }}
                  paginationServer
                  paginationTotalRows={filteredData.totalCount || 0}
                  onChangePage={(newPage) => setPage(newPage)}
                  noHeader={true}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}

export default CuttConsSizeGroupList;