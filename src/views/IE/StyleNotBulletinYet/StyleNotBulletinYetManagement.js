import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import { confirmAlert } from "react-confirm-alert";
import DataTable from "react-data-table-component";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import ExpandableStyleListNotBulletinYet from "../StyleNotBulletinYet/ExpandableStyleListNotBulletinYet";
import "../StyleManagement/StyleManagementList";
function StyleManagementList() {
  const globalValue = useContext(GlobalValue);

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const [buyerId, setBuyerId] = useState();
  const [toggleStatus, setToggleStatus] = useState();

  const [style, setstyle] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  useEffect(() => {
    getstyleList();
  }, [page]);

  const getstyleList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)

    await instance
      .post("StyleItem/GetAll", data)
      .then((res) => {
        setstyle(res.data.res);
        console.log(res.data.res);
      })
      .catch((err) => {
        setstyle({});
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
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        // fontSize: "10px", shahir
        fontSize: "13px",
        fontWeight: "400",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#fff",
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

  // ---------------------------------------

  const columns = [
    {
      name: "ID",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "Buyer Name",
      selector: "buyername",
      sortable: true,
    },
  ];

  const onRowExpandGetID = (e, row) => {
    //console.log(e, row);
    //setBuyerId(row.buyerId);
    setToggleStatus(e);
  };
  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        {style.items ? (
          <DataTable
            title="Style List"
            columns={columns}
            data={style.items}
            highlightOnHover={true}
            striped={true}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
            expandableRows={true}
            expandOnRowClicked={true}
            onRowExpandToggled={(e, row) => onRowExpandGetID(e, row)}
            expandableRowsComponent={
              <ExpandableStyleListNotBulletinYet toggle={toggleStatus} />
            }
          />
        ) : (
          <LoaderBar />
        )}
        <br />
      </div>
    </Fragment>
  );
}

export default StyleManagementList;
