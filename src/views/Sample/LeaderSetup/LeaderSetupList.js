import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";

function LeaderSetupList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  const [data, setData] = useState({});
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [searchValue, setSearchValue] = useState("");

  const [page, setPage] = useState(1);
  const countPerPage = 15;

  useEffect(() => {
    GetUserDeletepermission();
  }, []);

  useEffect(() => {
    getItemList(searchValue);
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
        console.log(err);
      });
  };

  const getItemList = async (searchValue) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    await instance
      .post("teamSetup/Smp_LineWise_Leader_Grid/?param1=" + searchValue, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const columns = [
    {
      name: "Action",
      width: "150px",
      center: true,
      selector: (row) => (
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
              {isdeletePermit === true && (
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
    {
      name: "Line",
      selector: "lineName",
      sortable: true,
      center: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Produciton Leader",
      selector: "productionLeader",
      sortable: true,
      center: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Technical Leader",
      selector: "technicalLeader",
      sortable: true,
      center: true,
      wrap: true,
      grow: 3,
    },
  ];

  const AddNew = () => {
    history.push("/smp/setup/line-wise-leader-setup");
  };

  const handleDelete = (row) => {
    var finaldata = { ...row, ...globalValue };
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
                    "teamSetup/deleteLineWiseLeader",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) > 0) {
                      toast.success("Successfully Deleted !");
                      getItemList(searchValue);
                    } else {
                      toast.error("Failed to Delete !");
                    }
                  })
                  .catch((error) => console.log(error));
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

  const handleEdit = (row) => {
    const id = row.lineId;
    history.push({
      pathname: "/smp/setup/line-wise-leader-setup-edit/" + id,
    });
  };

  return (
    <Fragment>
      <ToastLoad />
      <div>
        <div className="row">
          <div className="col-md-2">
            <button
              id="btnAddNew"
              className="btn btn-primary m-0 rounded"
              type="button"
              onClick={AddNew}
            >
              <i className="fa fa-plus-circle"></i> Add New
            </button>
          </div>
          <div className="col-md-8 offset-sm-2 ">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item">
                <label>Team name:</label>
              </li>
              <li className="list-inline-item">
                <input
                  type="text"
                  className="form-control p-4"
                  style={inputStyle}
                  id="search"
                  name="Search"
                  value={searchValue}
                  onChange={(event) => {
                    setSearchValue(event.target.value);
                  }}
                />
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-info rounded"
                  onClick={() => {
                    getItemList(searchValue);
                  }}
                  title="Search"
                >
                  <i className="fa fa-search"></i>
                </button>
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-danger rounded"
                  onClick={() => {
                    setSearchValue("");
                    getItemList("");
                  }}
                  title="reset"
                >
                  <i className="fa fa-repeat"></i>
                </button>
              </li>
            </ul>
          </div>
          <div className="col-md-2"></div>
        </div>
        {data.items ? (
          <DataTable
            title="Item List"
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
            noHeader={true}
          />
        ) : (
          <LoaderBar />
        )}
        <br />
      </div>
    </Fragment>
  );
}

export default LeaderSetupList;
