import AppBar from "@material-ui/core/AppBar";
import Tab from "@material-ui/core/Tab";
import Tabs from "@material-ui/core/Tabs";
import React, { useEffect, useState, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import TabPanel from "src/reusable/TabPanel";
import { useTheme } from "@material-ui/core/styles";
import DataTable from "react-data-table-component";
import { Grid } from "@material-ui/core";
import instance from "src/axios/axiosHeader";
import { confirmAlert } from "react-confirm-alert";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";

function SampleDisverseList() {
  const [value, setValue] = React.useState(0); // Set initial value to 1 for pending status
  const [data, setData] = React.useState({ items: [], totalCount: 0 });
  const [page, setPage] = React.useState(1);
  const [reqOption, setReqOption] = useState([]);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [fromdate, setFromDate] = useState(null);

  const handleChange = (event, newValue) => {
    debugger;
    setValue(newValue);
    getstatuswiselist(newValue);
  };

  const handleView = (rowId) => {
    debugger;
    alert("View clicked for ID: " + rowId + " and value: " + value);
  };

  const handleDisberse = (rowId) => {
    debugger;
    history.push({
      pathname: "/ppc/sample-disverse/edit/" + rowId,
    });
  };

  const handleRejec = (rowId) => {
    alert("Reject clicked for ID: " + rowId);
    requisitionRejecPopup(rowId);
  };

  const UpdateDisverseStatus = async (rowId) => {
    alert("Disverse clicked for ID: " + rowId);
  };

  const loadReqOptions = () => {
    debugger;
    //setSelectedReq({ label: "", value: 0 });
    //var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`InternalMovements/get_int_movement_ReqNo_List`)
      .then((res) => {
        debugger;
        setReqOption(res.data.res);
      });
  };

  const loadBuyerOptions = async () => {
    try {
      const res = await instance.post("InternalMovements/get_buyer_list");
      setBuyerOption(res.data.res);
    } catch (error) {
      console.error("Error loading buyers:", error);
    }
  };

  const getItemList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = fromdate ? fromdate : "0";
    var param2 = selectedReq.value ? selectedReq.value : "0";
    var param3 = selectedBuyer.value ? selectedBuyer.value : "0";

    await instance
      .post(
        "InternalMovements/internalMovementGridList/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        debugger;
        setData(res.data.res);
        var data1 = res.data.res;
        console.log(data1);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const requisitionDisversePopup = (rowId) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>Would you like to Disverse this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                UpdateDisverseStatus(rowId);
                onClose();
              }}
            >
              Yes, Disverse it!
            </button>
          </div>
        );
      },
    });
  };

  const requisitionRejecPopup = (rowId) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>Would you like to Reject this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              // onClick={() => {
              //   cuttingProcessApprove(row);
              //   onClose();
              // }}
            >
              Yes, Reject it!
            </button>
          </div>
        );
      },
    });
  };

  const { Id } = useParams();
  const theme = useTheme();
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const getstatuswiselist = async (status) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    try {
      const res = await instance.post(
        `InternalMovements/StatusWiseList/?param1=${encodeURIComponent(
          status
        )}`,
        data
      );
      debugger;
      setData(res.data.res);
    } catch (error) {
      console.error("Error loading styles:", error);
    }
  };

  useEffect(() => {
    getstatuswiselist(0); // Load the pending list by default on first load
    loadReqOptions();
    loadBuyerOptions();
  }, []);

  const handleReturnReceived = (rowId) => {
    history.push({
      pathname: "/ppc/sample-disverse/edit/" + rowId,
    });
  };

  const handleReport = () => {
    debugger;
    //const id = row.id;
    const styleId = 22688;
    const poNo = "450131572100100";
    const color = "Jet Black";
    const seasonId = 1265;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "Finishing/StyleReconcilitionAfterShipment/StyleReconcilitionAfterShipment.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&styleId=" +
      styleId +
      "&poNo=" +
      poNo +
      "&color=" +
      color +
      "&seasonId=" +
      seasonId;
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

  const countPerPage = 15;
  const columns = [
    {
      name: "ID",
      selector: "masterId", // Ensure this matches the property name in your data
      sortable: true,
      hide: 2000,
    },
    {
      name: "Requisition Date",
      selector: "requisitionDate", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Requisition No",
      selector: "requisitionNo", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Company Name",
      selector: "companyName", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Buyer",
      selector: "buyerName", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Request Qty",
      selector: "takenQty", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Request By",
      selector: "employeeName", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Department",
      selector: "department", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Mobile No",
      selector: "phoneNo", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Employee Id",
      selector: "cardNo", // Ensure this matches the property name in your data
      sortable: true,
    },
    {
      name: "Action",
      width: "20",
      right: true,
      selector: (row) => {
        console.log(row.masterId); // Log the row object to check its structure
        return (
          <div className="pull-right">
            <ul className="list-inline m-0">
              <li className="list-inline-item">
                {value === 0 && data.items[0].status === 0 && (
                  <button
                    className="btn btn-success btn-md rounded-0"
                    onClick={() => handleDisberse(data.items[0].masterId)}
                    type="button"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Disverse"
                  >
                    Disburse
                  </button>
                )}
                <button
                  className="btn btn-info btn-md rounded-0"
                  onClick={() => handleReturnReceived(row.masterId)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Return Received"
                >
                  <i className="fa fa-eye"></i>
                </button>
                { 
                  data.items.map((item, indx) => {
                    if (item.disvStatus === 1 && item.isReturn === true) {
                      debugger; // This will pause the execution here
                      return (
                        <div
                          key={indx}
                          style={{
                            color: "blue",
                            fontSize: "15px",
                            fontWeight: "Bold",
                            backgroundColor: "rgb(234 228 237)",
                            padding: "5px 5px 5px 5px",
                            borderRadius: "4px",
                            textOverflow: "initial",
                            marginBottom: "5px", // Adds spacing between elements
                          }}
                        >
                          Return Received
                        </div>
                      );
                    }
                    return null;
                  })
                }
                {/* {value === 1 &&
                  data.items.map((item, index) => (
                    <div key={index}>
                      {item.disvStatus === 1 && item.isReturn === true ? (
                        <div
                          style={{
                            color: "blue",
                            fontSize: "15px",
                            fontWeight: "Bold",
                            backgroundColor: "rgb(234 228 237)",
                            padding: "5px 5px 5px 5px",
                            borderRadius: "4px",
                            textOverflow: "initial",
                            marginBottom: "5px", // Adds spacing between elements
                          }}
                        >
                          Return Received
                        </div>
                      ) : (
                        <button
                          className="btn btn-orange btn-md rounded-0"
                          onClick={() => handleReturnReceived(item.masterId)}
                          type="button"
                          data-toggle="tooltip"
                          data-placement="top"
                          title="Return Received"
                        >
                          Return Received
                        </button>
                      )}
                    </div>
                  ))} */}
              </li>
            </ul>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          aria-label="full width tabs example"
        >
          <Tab
            style={{
              backgroundColor: "default",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Pending List"
            {...a11yProps(0)} // Updated index to 1 for pending status
          />
          <Tab
            style={{
              backgroundColor: "green",
              fontWeight: "bolder",
              fontSize: "16px",
              color: "white",
            }}
            label="Done List"
            {...a11yProps(1)} // Updated index to 2 for done status
          />
          <Tab
            style={{
              backgroundColor: "red",
              fontWeight: "bolder",
              fontSize: "16px",
              color: "white",
            }}
            label="Rejected List"
            {...a11yProps(2)} // Updated index to 3 for rejected status
          />
        </Tabs>
      </AppBar>
      <hr></hr>
      <div
        className="card-body"
        style={{
          backgroundColor: "#b6e2b6",
          paddingTop: "1px",
          height: "55px",
        }}
      >
        <div className="form-row pt-2">
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Date: </label>
              </div>
              <div className="col-lg-8">
                <input
                  type="date"
                  style={inputStyle}
                  name="fromdate"
                  id="fromdate"
                  defaultValue={fromdate}
                  onChange={(e) => {
                    setFromDate(e.target.value);
                    loadReqOptions(e.target.value);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Req No:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={reqOption}
                      onChange={(e) => {
                        setSelectedReq({
                          label: e.label,
                          value: e.value,
                        });
                        setSelectedBuyer({ label: "", value: 0 });
                      }}
                      value={{
                        value: selectedReq.value,
                        label: selectedReq.label,
                      }}
                    />
                  )}
                  name="reqNo"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label">Buyer:</label>
              </div>
              <div className="col-md-8">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedBuyer.value,
                        label: selectedBuyer.label,
                      }}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <button
              style={{ borderRadius: "5px" }}
              type="button"
              className="btn btn-info ml-3"
              onClick={() => {
                getItemList(
                  fromdate ? fromdate : "0",
                  selectedReq.value ? selectedReq.value : "0",
                  selectedBuyer.value ? selectedBuyer.value : "0"
                );
              }}
              data-toggle="tooltip"
              data-placement="Find"
              title="Find"
            >
              <i className="fa fa-search"> </i>
            </button>
            <button
              style={{ borderRadius: "5px" }}
              type="button"
              className="btn btn-info ml-3"
              onClick={() => {
                handleReport();
              }}
              data-toggle="tooltip"
              data-placement="Find"
              title="Find"
            >
              Go to Report
            </button>
          </div>
        </div>
      </div>
      <TabPanel value={value} index={0} dir={theme.direction}>
        {" "}
        {/* Updated index to 1 for pending status */}
        <div className="form-row pt-1">
          <div className="tab-content" style={{ width: "100%" }}>
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1} style={{ width: "100%" }}>
                <Grid item xs={12} style={{ width: "100%" }}>
                  <DataTable
                    title="Pending List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={1} dir={theme.direction}>
        <div className="form-row pt-1">
          <div className="tab-content" style={{ width: "100%" }}>
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1} style={{ width: "100%" }}>
                {console.log("HK ", data.items)}
                <Grid item xs={12} style={{ width: "100%" }}>
                  <DataTable
                    title="Done List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={2} dir={theme.direction}>
        {" "}
        {/* Updated index to 3 for rejected status */}
        <div className="form-row pt-1">
          <div className="tab-content" style={{ width: "100%" }}>
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1} style={{ width: "100%" }}>
                <Grid item xs={12} style={{ width: "100%" }}>
                  <DataTable
                    title="Rejected List"
                    columns={columns}
                    //data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                  />
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        </div>
      </TabPanel>
    </>
  );
}
export default SampleDisverseList;
