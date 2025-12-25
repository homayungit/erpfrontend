import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const SampleStageExpiryList = () => {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [isDeletePermit, setIsDeletePermit] = useState(false);

  const [data, setData] = useState({});

  const [page, setPage] = useState(1);
  let countPerPage = 15;

  const AddNew = () => {
    history.push("/sample/sample-stage-expiry-create");
  };

  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/sample/sample-stage-expiry-edit/" + id,
    });
  };

  const fetchStageExpiryFunc = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };
    var param1 = 0;
    var param2 = 0;
    var param3 = 0;

    await instance
      .post(
        "SampleStageExpiry/Smp_Stage_Expiry_Grid_Json?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        console.log("res?.data: ", JSON.stringify(res?.data?.res, null, 2));
        setData(res?.data?.res);
      })
      .catch((err) => {
        console.log("Error to fetch List: ", err?.message);
      });
  };

  const GetUserDeletepermission = async () => {
    setIsDeletePermit(false);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };

    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsDeletePermit(false);
        } else {
          setIsDeletePermit(true);
        }
      })
      .catch((err) => {
        setIsDeletePermit(false);
      });
  };

  useEffect(() => {
    fetchStageExpiryFunc();
    GetUserDeletepermission();
  }, [page]);

  const handleDelete = (row) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>
            <button
              className="btn btn-success"
              onClick={async () => {
                await instance
                  .post(
                    `SampleStageExpiry/DeleteSampleStageExpiry?id=${encodeURIComponent(
                      row?.id
                    )}&userId=${encodeURIComponent(
                      globalValue.userid
                    )}&adLoginId=${encodeURIComponent(globalValue.adloginid)}`
                  )
                  .then((res) => {
                    const deleteResult = res?.data?.res ? res.data.res : null;

                    if (deleteResult?.statusCode == 200) {
                      toast.success(deleteResult?.message);
                      fetchStageExpiryFunc();
                    }
                  })
                  .catch((err) => {
                    toast.error("Failed to delete !");
                  });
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

  const columns = [
    {
      name: "Action",
      width: "180px",
      left: true,
      selector: (row) => (
        <ul className="list-inline mb-0" style={{ marginBottom: 0 }}>
          <li className="list-inline-item" style={{ marginRight: "2px" }}>
            <button
              className="btn btn-success btn-sm px-4 py-2 rounded "
              onClick={() => handleEdit(row)}
              type="button"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
          </li>
          {isDeletePermit && (
            <li className="list-inline-item" style={{ marginRight: "2px" }}>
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
            </li>
          )}
        </ul>
      ),
    },
    {
      name: "Buyer",
      selector: "buyerName",
      title: "Buyer",
      sortable: true,
      wrap: true,
    },
    {
      name: "Sample Stage",
      selector: "sampleType",
      title: "Sample Stage",
      sortable: true,
      wrap: true,
    },
    {
      name: "No Of Days",
      selector: "noOFDays",
      title: "No Of Days",
      sortable: true,
      wrap: true,
    },
  ];

  return (
    <Fragment>
      <ToastLoad />
      <div className="row">
        <button
          id="btnAddNew"
          className="btn btn-primary m-0 rounded mb-2"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle" /> Add New
        </button>

        {data?.items && data?.items?.length > 0 && (
          <DataTable
            title="Sample Stage Expiry List"
            columns={columns}
            data={data.items}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={data?.totalCount}
            paginationPerPage={countPerPage}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
          />
        )}
      </div>
    </Fragment>
  );
};

export default SampleStageExpiryList;
