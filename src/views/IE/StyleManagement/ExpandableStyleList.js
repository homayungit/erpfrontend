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
import Grid from "@material-ui/core/Grid";

import "./StyleManagementList";
function ExpandableStyleList(props) {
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
  // const GetDetsilsByID = async () => {
  //     const result = await instance.post(`StyleItem/GetDetailsByID/${Id}`);
  //     //setDataGrid(JSON.parse(result.data.res));
  //     console.log(JSON.parse(result.data.res))
  //   };
  const GetByID = async (id) => {
    debugger;
    seteditdata(null);
    //var id = buyerid;
    const result = await instance.post(
      `StyleItem/GetViewByID/${encodeURIComponent(id)}`
    );
    //setmasterId(id);
    var data = JSON.parse(result.data.res);

    seteditdata(data[0]);
  };
  //console.log(editdata);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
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

  useEffect(() => {
    getStyleList();
    GetUserDeletepermission();
  }, [page]);
  const getStyleList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)

    await instance
      .post("StyleItem/GetAllBuyerWiseStyle/?param1=" + buyerid, data)
      .then((res) => {
        setstyle(res.data.res);
        //  console.log(res.data.res);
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
  var additionalInformationColumns = [
    {
      title: "Additional Information",
      field: "operationName",
      width: 250,
    },

    {
      title: "Remarks",
      field: "remarks",
    },
  ];

  var columnsitem = [
    // { title: "id", field: "id", hidden: true },
    // { title: "styleid", field: "styleid", hidden: true },
    {
      title: "Style Type",
      field: "styletypename",
    },
    {
      title: "GMT.Type",
      field: "gmttypename",
    },
    {
      title: "GMT. Sub. Type",
      field: "gmtsubtypename",
    },
    {
      title: "Factory-SMV",
      field: "smv",
      cellStyle: {
        width: 15,
        maxWidth: 15,
      },
      headerStyle: {
        width: 10,
        maxWidth: 10,
      },
    },
    {
      title: "Additional Information",
      field: "operationlist",
      width: "500px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={additionalInformationColumns}
                data={rowData.operationlist}
                style={{
                  overflowY: "hidden",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
                options={{
                  exportButton: false,
                  exportAllData: true,
                  search: false,
                  toolbar: false,
                  paging: false,
                  headerStyle: {
                    padding: "10px",
                    position: "sticky",

                    top: "0",
                    backgroundColor: "#3c8dbc",
                    overflow: "hidden",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  maxBodyHeight: 400,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
              />
            </Grid>
          </Grid>
        );
      },
    },

    // {
    //   title: "Selected Operation",
    //   field: "operationlist",
    //   render: (props) => {
    //     return props.operationlist
    //       .filter((c) => c.active == 1)
    //       .map((value, index) => {
    //         return (
    //           <div>
    //           <label
    //             key={index}
    //             style={{
    //               fontWeight: "bold",
    //               color: "#ff1a8c",
    //               marginLeft: "4px",
    //             }}
    //           >
    //             {value.operationName},
    //           </label>
    //            <label
    //            key={index}
    //            style={{
    //              fontWeight: "bold",
    //              color: "#ff1a8c",
    //              marginLeft: "4px",
    //            }}
    //          >
    //            {value.operationName},
    //          </label>
    //           </div>

    //         );
    //       });
    //   },
    // },

    { title: "Remarks", field: "remarks" },
  ];
  const columns = [
    // {
    //   name: "ID",
    //   selector: "id",
    //   sortable: true,
    //   hide: 2000,
    // },
    // {
    //   name: "Buyer ID",
    //   selector: "buyerid",
    //   sortable: true,
    //   hide: 2000,
    // },
    {
      name: "Con.Buyer",
      selector: "contructualBuyer",
      sortable: true,
    },
    {
      name: "Brand",
      selector: "brandName",
      sortable: true,
      wrap: true,
    },

    {
      name: "Year",
      selector: "year",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season",
      selector: "mainSeasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Factory Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "stylename",
      sortable: true,
      wrap: true,
    },
    {
      name: "Article Name",
      selector: "articlename",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Remarks",
    //   selector: "remarks",
    //   sortable: true,
    // },
    {
      name: "Action",
      right: true,
      wrap: true,
      grow: 3,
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
  ];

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
                // instance.post('subsection/Delete', JSON.stringify(finaldata))
                instance
                  .post("StyleItem/Delete", JSON.stringify(finaldata))
                  .then((res) => getStyleList())
                  .catch((error) => console.log(error))
                  .finally(toast.success("SuccessFully Deleted"));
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
    // history.push({
    //   pathname: "/ie/stylemanagement/edit-stylemanagement/" + id,
    // });
    const win = window.open(
      "/#/ie/stylemanagement/edit-stylemanagement/" + row.id,
      "_blank"
    );
    win.focus();
  };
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
                <th style={headerStyle}>Con.Buyer</th>
                <th style={headerStyle}>Buyer Name</th>
                <th style={headerStyle}>Season Name</th>
                <th style={headerStyle}>Style Name</th>
                <th style={headerStyle}>Article Name</th>
                <th style={headerStyle}>Description</th>
                <th style={headerStyle}>Remarks</th>
                <th style={(headerStyle, { width: "35%" })}>
                  Size Group & Size
                </th>
                <th style={headerStyle}>Gmt. Type & Additional Information</th>
              </tr>
              <tr style={textStyle}>
                <td style={textStyle}>{editdata.contructualbuyername}</td>
                <td style={textStyle}>{editdata.buyername}</td>
                <td style={textStyle}>{editdata.seasonName}</td>
                <td style={textStyle}>{editdata.stylename}</td>
                <td style={textStyle}>{editdata.articlename}</td>
                <td style={textStyle}>{editdata.descriptions}</td>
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

export default React.memo(ExpandableStyleList);
