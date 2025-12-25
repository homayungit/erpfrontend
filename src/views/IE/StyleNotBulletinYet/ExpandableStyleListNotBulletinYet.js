import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import MyDialog from "./MyDialog";
import { Paper } from "@material-ui/core";
import { Button } from "react-bootstrap";
import DialogDetails from "./DialogDetails";
import MaterialTable, { MTableToolbar } from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import "./StyleNotBulletinYetManagement";

function ExpandableStyleListNotBulletinYet(props) {
  const [IsdialogOpen, setIsdialogOpen] = useState(false);
  var buyerid = "";

  const [editdata, seteditdata] = useState();
  const [updateSizeGroupList, setUpdateSizeGroupList] = useState();
  if (props.toggle == true) {
    buyerid = props.data.buyerid;
  }
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [style, setstyle] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const GetByID = async (id) => {
    debugger;
    seteditdata(null);
    //var id = buyerid;
    const result = await instance.post(`StyleItem/GetViewByID/${encodeURIComponent(id)}`);
    //setmasterId(id);
    var data = JSON.parse(result.data.res);

    seteditdata(data[0]);
  };
  //console.log(editdata);
  useEffect(() => {
    getStyleList();
  }, [page]);

  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    //console.log(param)

    instance
      .post(
        "StyleItem/GetAllBuyerWiseStyle/?param1=" +
        buyerid +
        "&param2=" +
        param,
        data
      )
      .then((res) => {
        setstyle(res.data.res);
        //  console.log(res.data.res);
      })
      .catch((err) => {
        setstyle({});
      });
  };

  const getStyleList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)

    await instance
      .post(
        "StyleItem/GetAllBuyerWiseStyleNotBulletinYet/?param1=" + buyerid,
        data
      )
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
        // fontSize: "10px" shahir,
        fontSize: "12px",
        fontWeight: "500",
        textTransform: "uppercase",
        backgroundColor: "lightgreen",
        color: "#000",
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
  var columnsitem = [
    { title: "id", field: "id", hidden: true },
    { title: "styleid", field: "styleid", hidden: true },
    {
      title: "GMT.Type",
      field: "itemname",
      cellStyle: {
        // width: "10px",
        // maxWidth: "10px",
      },
      headerStyle: {
        // width: "10px",
        // maxWidth: "10px",
      },
    },
    // { title: "Ratio", field: "ratio" },
    {
      title: "Factory-SMV",
      field: "smv",
      cellStyle: {
        width: 10,
        maxWidth: 10,
      },
      headerStyle: {
        width: 10,
        maxWidth: 10,
      },
    },
    {
      title: "Selected Operation",
      field: "operationlist",
      render: (props) => {
        return props.operationlist
          .filter((c) => c.active == 1)
          .map((value, index) => {
            return (
              <label
                key={index}
                style={{
                  fontWeight: "bold",
                  color: "#ff1a8c",
                  marginLeft: "4px",
                }}
              >
                {value.operationName},
              </label>
            );
          });
      },
    },
    { title: "Remarks", field: "remarks" },
  ];
  const columns = [
    {
      name: "ID",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "Buyer ID",
      selector: "buyerid",
      sortable: true,
      hide: 2000,
    },
    {
      name: "Brand",
      selector: "brandName",
      sortable: true,
    },

    {
      name: "Year",
      selector: "year",
      sortable: true,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
    },
    {
      name: "Style Name",
      selector: "stylename",
      sortable: true,
    },
    {
      name: "Remarks",
      selector: "remarks",
      sortable: true,
    },
    {
      name: "Action",
      width: "20",
      right: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-info btn-sm rounded-0"
                onClick={() => showDetails(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Details"
              >
                <i className="fas fa-binoculars"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const showDetails = (row) => {
    debugger;
    const id = row.id;
    //console.log(row);
    GetByID(id);
    setIsdialogOpen(true);
  };
  const handleDialogClose = () => {
    setIsdialogOpen(false);
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const textStyle = {
    fontSize: "15px",
    fontWeight: "400",
    border: "1px solid",
  };
  const headerStyle = {
    fontSize: "18px",
    fontWeight: "400",
    border: "1px solid",
    backgroundColor: "#42daf5",
    textAlign: "center",
  };

  var columnupdatedsizegroup = [
    { title: "Id", field: "id", hidden: true },
    { title: "sizegroupid", field: "sizegroupid", hidden: true },

    {
      title: "IsActive",
      field: "active",
      // width: "10%",
      hidden: true,
    },
    { title: "Size Group Name", field: "sizegroupname", width: "30%" },
    {
      title: "Selected Size",
      field: "sizelist",
      render: (props) => {
        var sizeList = props.sizelist;
        return (
          sizeList &&
          sizeList
            .filter((c) => c.active == 1)
            .map((value, index) => {
              return (
                <label
                  key={index}
                  style={{
                    backgroundColor: "green",
                    color: "#fff",
                    padding: "1px",
                    fontWeight: "bold",
                    marginLeft: "2px",
                  }}
                >
                  {value.sizename}
                </label>
              );
            })
        );
      },
    },
  ];
  return (
    <div className="row">
      <div className="col-md-1"></div>
      <div className="col-md-10">
        <ToastLoad />
        <div className="GridDiv" id="GridDiv">
          <div className="row">
            <div className="col-md-8 offset-sm-4 ">
              <ul className="list-inline m-0 float-right">
                <li className="list-inline-item">
                  <label>Style Name:</label>
                </li>
                <li className="list-inline-item">
                  <input
                    type="text"
                    style={inputStyle}
                    id="search"
                    name="Search"
                    placeholder="Search  here...!!!"
                  />
                </li>
                <li className="list-inline-item ">
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={Search}
                    data-toggle="tooltip"
                    data-placement="Search"
                    title="Search"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                </li>
              </ul>
            </div>
            <div className="col-md-2"></div>
          </div>
          <br />
          {style.items ? (
            <DataTable
              title="GMT.Type"
              columns={columns}
              data={style.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={style.totalCount}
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
      </div>
      <div className="col-md-1"></div>
      {editdata && (
        <DialogDetails
          title="Style Details"
          isOpen={IsdialogOpen}
          onClose={handleDialogClose}
        >
          <Paper style={{ padding: "2em" }}>
            <table
              style={{ border: "1px solid", padding: "2em", width: "100%" }}
            >
              <tr style={headerStyle}>
                <th style={headerStyle}>Buyer Name</th>
                <th style={headerStyle}>Season Name</th>
                <th style={headerStyle}>Style Name</th>
                <th style={headerStyle}>Remarks</th>
                <th style={(headerStyle, { width: "35%" })}>
                  Size Group & Size
                </th>
                <th style={headerStyle}>Items & Operations</th>
              </tr>
              <tr style={textStyle}>
                <td style={textStyle}>{editdata.buyername}</td>
                <td style={textStyle}>{editdata.seasonName}</td>
                <td style={textStyle}>{editdata.stylename}</td>
                <td style={textStyle}>{editdata.remarks}</td>
                <td style={textStyle}>
                  {" "}
                  <MaterialTable
                    columns={columnupdatedsizegroup}
                    data={editdata.sizegrouplist}
                    icons={tableIcons}
                    title={
                      <h5 style={{ width: "200px", fontWeight: "500" }}>
                        Size Group List
                      </h5>
                    }
                    components={{
                      Toolbar: (props) => (
                        <div
                          style={{
                            height: "40px",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <MTableToolbar {...props} />
                        </div>
                      ),
                    }}
                  />
                </td>
                <td style={textStyle}>
                  <MaterialTable
                    data={editdata.itemdetails}
                    columns={columnsitem}
                    title={
                      <h5 style={{ width: "200px", fontWeight: "500" }}>
                        GMT.Type Details
                      </h5>
                    }
                    icons={tableIcons}
                    options={{
                      search: false,

                      paging: false,
                      toolbar: false,

                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                    components={{
                      Toolbar: (props) => (
                        <div
                          style={{
                            height: "40px",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <MTableToolbar {...props} />
                        </div>
                      ),
                    }}
                  />
                </td>
              </tr>
            </table>

            <div className="row" style={{ marginTop: "3em" }}>
              <div className="col-md-12">
                <Button
                  className="btn btn-danger float-right"
                  onClick={handleDialogClose}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Paper>
        </DialogDetails>
      )}
    </div>
  );
}

export default React.memo(ExpandableStyleListNotBulletinYet);
