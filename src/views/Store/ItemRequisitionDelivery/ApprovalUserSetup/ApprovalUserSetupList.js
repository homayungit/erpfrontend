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

function ApprovalUserSetupList() {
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
        fontSize: "12px",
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

  const [page, setPage] = useState(1);
  const countPerPage = 15;

  useEffect(() => {
    getList();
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

  const getList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    await instance
      .post("ItemDeliveryReq/GET_APPROVAL_USER_GRID", data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const Search = (e) => {
    setData([]);
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("ItemDeliveryReq/GET_APPROVAL_USER_GRID/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const columns = [
    {
      name: "user type",
      selector: "usertypename",
      sortable: true,
      wrap: true,
    },
    {
      name: "approval user",
      selector: "approvalusername",
      sortable: true,
      wrap: true,
    },
    {
      name: "total assign person",
      selector: "totalassignperson",
      sortable: true,
      grow: 3,
    },
    {
      name: "Action",
      center: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            {parseInt(row.usertypeid) == 1 ? (
              <li className="list-inline-item">
                <button
                  className="btn btn-outline-success"
                  type="button"
                  style={{ borderRadius: "4px" }}
                  disabled
                >
                  <i className="fa fa-edit"></i>
                </button>
              </li>
            ) : (
              <li className="list-inline-item">
                <button
                  className="btn btn-outline-success"
                  onClick={() => handleEdit(row)}
                  type="button"
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-edit"></i>
                </button>
              </li>
            )}

            <li className="list-inline-item">
              {isdeletePermit === true && (
                <button
                  className="btn btn-outline-danger"
                  onClick={() => handleDelete(row)}
                  type="button"
                  style={{ borderRadius: "4px" }}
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

  const AddNew = () => {
    history.push("/store/approval-user-setup-create");
  };

  const handleDelete = (row) => {
    //debugger;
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
                    "ItemDeliveryReq/AddUpdateAppUserDelete",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    toast.success("Successfully Deleted");
                    getList();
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

  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/store/approval-user-setup-edit/" + id,
    });
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-2">
            <button
              id="btnAddNew"
              className="btn btn-primary"
              type="button"
              onClick={AddNew}
              style={{ borderRadius: "4px" }}
            >
              <i className="fa fa-plus-circle"></i> Add New
            </button>
          </div>
          <div className="col-md-8 offset-sm-2 ">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item">
                <label>Search:</label>
              </li>
              <li className="list-inline-item">
                <input
                  type="text"
                  className="form-control p-4"
                  style={inputStyle}
                  id="search"
                  name="Search"
                  placeholder="Search with team name..!!!"
                />
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={Search}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-search"></i>
                </button>
              </li>
            </ul>
          </div>
          <div className="col-md-2"></div>
        </div>
        <br />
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

export default ApprovalUserSetupList;
