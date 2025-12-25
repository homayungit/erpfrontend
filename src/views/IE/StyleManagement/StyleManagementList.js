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
import ExpandableStyleList from "./ExpandableStyleList";
import "./StyleManagementList";
import $ from "jquery";
import axios from "axios";

function StyleManagementList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/ie/stylemanagement/create-stylemanagement");
  };
  // // ---------------------------------------
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.50rem",
    // borderRadius: "0.25rem",
  };
  const [buyerId, setBuyerId] = useState();
  const [toggleStatus, setToggleStatus] = useState();

  const [titleBuyer, setTitleBuyer] = useState("");
  const [titleStyle, setTitleStyle] = useState("");
  const [titleArticle, setTitleArticle] = useState("");

  const [pendingListData, setPendingListData] = useState();
  const [pendingListDataOld, setPendingListDataOld] = useState();

  const [style, setstyle] = useState({});
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  useEffect(() => {
    getstyleList();
   // handleProcess();
    handlePendingList();
  }, [page]);

  const getstyleList = async () => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };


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

  const formatDate = (date) => {
    const d = new Date(date);
    const formattedDate = `${d.getDate()}-${(d.getMonth() + 1)
      .toString()
      .padStart(
        2,
        "0"
      )}-${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`;
    return formattedDate;
  };
  const handleProcess = async () => {
    const getDataBySetcode = { ...globalValue };
    //  SetIsLoading(true);
    await instance
      .post(
        `head_office/ho_style_data_process_set_date/${encodeURIComponent(
          globalValue.userid
        )}`
      )
      .then(async (res) => {
        if (res.data.res) {
          var SEDateTime = JSON.parse(res.data.res);
          var startDatetime = SEDateTime[0].StartDateTime
            ? SEDateTime[0].StartDateTime
            : "";
          var EndDateTime = SEDateTime[0].EndDateTime
            ? SEDateTime[0].EndDateTime
            : "";
          //  console.log(startDatetime,EndDateTime,"http://192.168.2.246:86/api/merchandising/factoryapi/GetSampleStyleListForFactory?FromDate="+startDatetime+"&ToDate="+EndDateTime);
          const formattedFromDate =
            startDatetime == "" ? startDatetime : formatDate(startDatetime);
          const formattedToDate =
            EndDateTime == "" ? EndDateTime : formatDate(EndDateTime);

          const url =
            "http://192.168.2.246:90/api/merchandising/FactoryAPI/GetSampleStyleListForFactory?FromDate=" +
            formattedFromDate +
            "&ToDate=" +
            formattedToDate;
          // const url="http://192.168.2.246:90/api/merchandising/FactoryAPI/GetSampleStyleListForFactory?FromDate=18-12-2023%2012:15:42&ToDate=18-12-2023%2012:20:43"
          await axios
            .get(url)
            .then((resp) => {
              if (resp.status === 200) {
                var RespData = resp.data;
                // JSON.parse(resp.data.res);
                var styleData = [];
                var SizeData = [];
                var styleDetailsData = [];
                var additionalInfoData = [];

                RespData.forEach((element) => {
                  let style = { ...element };
                  if (style.size_details) {
                    style.size_details.forEach((elementSize) => {
                      SizeData.push(elementSize);
                    });
                  }
                  if (style.style_Details) {
                    style.style_Details.forEach((elem) => {
                      let styleDetails = { ...elem };
                      if (styleDetails.additional_Info_Details) {
                        //   additionalInfoData.push(styleDetails.additional_Info_Details);
                        styleDetails.additional_Info_Details.forEach(
                          (elementAddiInfo) => {
                            additionalInfoData.push(elementAddiInfo);
                          }
                        );
                      }
                      delete styleDetails.additional_Info_Details;
                      styleDetailsData.push(styleDetails);
                    });
                  }

                  delete style.size_details;
                  delete style.style_Details;
                  styleData.push(style);
                });

                //console.log(JSON.stringify(styleData));
                //  console.log(JSON.stringify(SizeData));
                // console.log(JSON.stringify(styleDetailsData));

                var mainData = {};
                mainData.styleData = styleData;
                mainData.sizeData = SizeData;
                mainData.styleDetailsData = styleDetailsData;
                mainData.additionalInfoData = additionalInfoData;
                //  console.log(JSON.stringify(mainData));
                instance
                  .post(
                    `head_office/HO_Style_Data_Process`,
                    JSON.stringify(mainData)
                  )
                  .then((res) => {
                    if (res.status === 200 && res.data.res === "Success") {
                      // toast.success("Successfully Processed Data ");
                      //  SetIsLoading(false);
                    } else {
                      // SetIsLoading(false);
                      //toast.error("Error to send data Snowtex ERP");
                    }
                  })
                  .catch((error) => {
                    console.log(error);
                  });
              } else {
                //  SetIsLoading(false);
                toast.error("Error to Get Data from SCO ...!!!");
              }
            })
            .catch((error) => {
              console.log(error);
              // SetIsLoading(false);
            });
        } else {
          toast.error("Error to Process data...!!!");
        }
      });
  };
  const Search = (e) => {
    debugger;
    var param =
      $("#searchBuyer").val() === undefined ? 0 : $("#searchBuyer").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    setstyle([]);

    instance
      .post("StyleItem/GetAll/?param1=" + param, data)
      .then((res) => {
        setstyle(res.data.res);
      })
      .catch((err) => {
        setstyle([]);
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
      name: "Buyer Code",
      selector: "remarks",
      sortable: true,
      width: "150px",
      left: true,
    },
    {
      name: "Buyer Short Name",
      selector: "buyercode",
      sortable: true,
      width: "300px",
      left: true,
    },
    {
      name: "Buyer Name",
      selector: "buyername",
      sortable: true,
    },
  ];

  const columnsPendingList = [
    {
      // name: "BuyerName",
      name: (
        <div>
          Buyer Name
          <input
            id="BuyerName"
            type="text"
            placeholder="Search..."
            value={titleBuyer}
            onChange={(e) => onChangeBuyerName(e)}
            style={{ width: "80%", color: "Black" }}
          //  autoFocus={true}
          />
        </div>
      ),
      selector: "BuyerName",
      title: "BuyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Year",
      selector: "Year",
      title: "Year",
      sortable: true,
      wrap: true,
    },
    {
      name: "SeasonName",
      selector: "SeasonName",
      title: "SeasonName",
      sortable: true,
      wrap: true,
    },
    {
      // name: "StyleName",
      name: (
        <div>
          Style Name
          <input
            id="rStyleeq"
            type="text"
            placeholder="Search..."
            value={titleStyle}
            onChange={(e) => onChangeStyleName(e)}
            style={{ width: "80%", color: "Black" }}
          // autoFocus={true}
          />
        </div>
      ),
      selector: "StyleName",
      title: "StyleName",
      //   sortable: true,
      wrap: true,
    },
    {
      name: (
        <div>
          Article
          <input
            id="Article"
            type="text"
            placeholder="Search..."
            value={titleArticle}
            onChange={(e) => onChangeArticle(e)}
            style={{ width: "80%", color: "Black" }}
          //   autoFocus={true}
          />
        </div>
      ),
      selector: "Article",
      title: "Article",
      // sortable: true,
      wrap: true,
    },
    // {
    //   name: "Action",
    //   width: "250px",
    //   grow: 5,
    //   left: true,
    //   selector: (row) => (
    //     <ul className="list-inline m-0">
    //       <li className="list-inline-item">
    //         <button
    //           className="btn btn-outline-info pr-2 pl-2 pt-1 pb-1"
    //           onClick={() => handleReceive(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Report"
    //         >
    //           Receive
    //         </button>

    //         <button
    //           className="btn btn-outline-danger pr-2 pl-2 pt-1 pb-1"
    //           onClick={() => handleDecline(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Report"
    //         >
    //           Decline
    //         </button>
    //       </li>
    //     </ul>
    //   ),
    //   grow: 3,
    // },
  ];
  // const handleReceive = (row) => {
  //   debugger;
  //   const win = window.open(
  //     "/#/productionorder/ho-style-mgmt/style-receive/" + row.ID,
  //     "_blank"
  //   );
  //   // win.focus();
  //   //   /productionorder/ho-style-mgmt/style-receive
  // };
  const handlePendingList = async () => {
    await instance
      .post("head_office/get_ho_style_pending_list")
      .then((res) => {
        if (JSON.parse(res.data.res).length > 0) {
          setPendingListData(JSON.parse(res.data.res));
          console.log(JSON.parse(res.data.res));
          setPendingListDataOld(JSON.parse(res.data.res));
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // const handleDecline = (row) => {
  //   confirmAlert({
  //     customUI: ({ onClose }) => {
  //       return (
  //         <div className="alert alert-success">
  //           <h1>Are you sure?</h1>
  //           <p>You want to Decline this record?</p>
  //           <button className="btn btn-danger" onClick={onClose}>
  //             No
  //           </button>{" "}
  //           <button
  //             className="btn btn-success"
  //             onClick={() => {
  //               instance
  //                 .post("head_office/HoStyleDecline/" + row.ID)
  //                 .then((res) => {
  //                   if (parseInt(res.data.res) === row.ID) {
  //                     const dataDelete = [...pendingListData];
  //                     let index = dataDelete.findIndex(
  //                       (x) => parseInt(x.ID) === parseInt(res.data.res)
  //                     );
  //                     dataDelete.splice(index, 1);
  //                     setPendingListData(dataDelete);
  //                     toast.error("Successfully Declined");
  //                   }
  //                 })
  //                 .catch((error) => console.log(error))
  //                 .finally();
  //               onClose();
  //             }}
  //           >
  //             Yes, Decline it!
  //           </button>
  //         </div>
  //       );
  //     },
  //   });
  // };

  const onChangeStyleName = async (e) => {
    e.preventDefault();
    setTitleStyle(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.StyleName) {
          if (
            item.StyleName.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("rStyleeq").focus();
    }, 0);
  };

  const onChangeBuyerName = async (e) => {
    e.preventDefault();
    setTitleBuyer(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.BuyerName) {
          if (
            item.BuyerName.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("BuyerName").focus();
    }, 0);
  };

  const onChangeArticle = async (e) => {
    e.preventDefault();
    setTitleArticle(e.target.value);
    console.log(e);
    if (e.target.value) {
      var searchData = pendingListData.filter((item) => {
        if (item.Article) {
          if (
            item.Article.toString()
              .toLowerCase()
              .includes(e.target.value.toLowerCase())
          ) {
            return item;
          }
        }
      });
      if (searchData.length > 0) {
        setPendingListData(searchData);
      } else {
        var dt = [...pendingListDataOld];
        setPendingListData(dt);
        toast.error("No Item Found...!!!");
      }
    } else {
      var dt = [...pendingListDataOld];
      setPendingListData(dt);
    }
    setTimeout(() => {
      document.getElementById("Article").focus();
    }, 0);
  };
  const onRowExpandGetID = (e, row) => {
    //console.log(e, row);
    //setBuyerId(row.buyerId);
    setToggleStatus(e);
  };
  return (
    <Fragment>
      <DataTable
        title="Style Pending List"
        columns={columnsPendingList}
        data={pendingListData}
        fixedHeader
        fixedHeaderScrollHeight="200px"
        highlightOnHover
        customStyles={customStyles}
        paginationComponentOptions={{
          noRowsPerPage: true,
        }}
      />
      <ToastLoad />

      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-2">
            <button
              style={{ borderRadius: "5px" }}
              id="btnAddNew"
              className="btn btn-primary"
              type="button"
              onClick={AddNew}
            >
              <i className="fa fa-plus-circle"></i> Add New
            </button>
          </div>
          <div className="col-md-10">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item">
                <label>Buyer Name:</label>
              </li>
              <li className="list-inline-item">
                <input
                  type="text"
                  className="form-control p-4"
                  style={inputStyle}
                  id="searchBuyer"
                  name="searchBuyer"
                  placeholder="Search  here...!!!"
                />
              </li>
              <li className="list-inline-item ">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info"
                  onClick={Search}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                >
                  <i className="fa fa-search"></i>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <br />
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
              <ExpandableStyleList toggle={toggleStatus} />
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
