import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
// require("./Customstyles.css");

function RollList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [invoiceOption, setInvoiceOption] = useState();
  const [selectedInvoice, setSelectedInvoice] = useState({
    label: "",
    value: 0,
  });

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadInvoice = (search) => {
    var search = search?search:'0'
    instance
    .post(`Grn/grn_invoice/${
      encodeURIComponent(search)}`)
      .then((res) => setInvoiceOption(res.data.res));
  };

  const handleChangeInvoice = (val) => {
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
  };

  // const handleChangeBuyer = (val) => {
  //     setSelectedSeason({  label: "", value: 0});
  //     setSelectedStyle({  label: "", value: 0});
  //     setStyleOption(null);
  //     instance.post(`Common/buyerwiseseason/${val}`).then((res) => setSeasonOption(res.data.res));
  // };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption(null);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      buyerId: 0,
      seasonId: 0,
      grnid: 0,
      detailData : [],
      invoice: row.invoice,
      id: 100,
      active: 1,
      isCheck: 0,
      ...globalValue,

    };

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
                    "Grn/Str_Roll_Details_Insert",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      loadDataList(0, 0, 0, 0);
                    }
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

  const handleViews = (row) => {
    debugger;
    if (row.buyerId  && row.invoice  && row.seasonId) {
      var buyerid = row.buyerId;
      var seasonid = row.seasonId;
      var invoice = row.invoice;
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "StoreRoom/RollDetails/RollDetails.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token + "&invoice=" +
        invoice +
        "&Buyerid=" +
        buyerid +
        "&Seasonid=" +
        seasonid 
       ;

      /*var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';*/
      window.open(src, "_blank");
      window.focus();
    } else {
      debugger;
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  useEffect(() => {
    // loadDataList(0, 0, 0, 0);
    loadDataList(
      selectedInvoice.label?selectedInvoice.label:'0',
      selectedBuyer.value?selectedBuyer.value:'0',
      selectedSeason.value?selectedSeason.value:'0',
      '0'
    );
    loadBuyerOptions();
    GetUserDeletepermission();
    loadInvoice();
  }, [page]);

  const generatePackingSticker = (buyerid, seasonid, invoice) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/RollSticker/Sticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&buyerid=" +
      buyerid +
      "&seasonid=" +
      seasonid +
      "&invoice=" +
      invoice;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };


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

  const handleEdit = (row) => {
    debugger;
    history.push({
      pathname: "/store/roll/edit/" + row.buyerId + "/" + row.seasonId + "/" + row.invoice,
    });
  };

  const AddNew = (row) => {
    debugger;
    history.push({
      pathname: "/store/roll/create-roll",
    });
  };

  const [data, setData] = useState({});

  const loadDataList = async (invoice, byr, sgn, styl) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    await instance
      .post(
        "Grn/Str_Roll_Details_Grid/?param1=" +
          invoice +
          "&param2=" +
          byr +
          "&param3=" +
          sgn +
          "&param4=" +
          styl,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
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

  const countPerPage = 15;
  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const columns = [
    { name: "SL", selector: "id", hide: 2000 },
    {
      name: "Inv. Rcv. Date",
      selector: "invRcvDate",
      title: "invRcvDate",
      sortable: true,
      wrap: true,
       grow: 1,
    },

    {
      name: "Invoice",
      selector: "invoice",
      title: "Invoice",
      sortable: true,
      wrap: true,
      //  grow: 2,
    },
    {
      name: "Consignment",
      selector: "consignment",
      title: "Consignment",
      sortable: true,
      wrap: true,
       grow: 2,
    },

    {
      name: "Supplier ",
      selector: "supplier",
      title: "supplier",
      sortable: true,
      wrap: true,
       grow: 3,
    },

    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, 
     grow: 2
  },
    { name: "Season", selector: "season", sortable: true, wrap: true,
      grow: 1
    },
    { name: "Total Roll", selector: "totalRoll", sortable: true, wrap: true,
    
    },

    {
      name: "Roll (yds)",
      selector: "rollqty",
      sortable: true,
      wrap: true,
       grow: 2,
    },
    // {
    //   name: "Roll Width",
    //   selector: "rollwidth",
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    // },

    {
      name: "Action",
      // width: "250px",
       grow: 7,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
          <button
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() => generatePackingSticker(row.buyerId,row.seasonId,row.invoice)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Generate Sticker"
            >
              Generate Sticker
            </button>

            <button
              
              className="btn btn-info rounded-0"
                 onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>

            <button
              className="btn btn-success m-0 rounded-0"
              onClick={() => handleEdit(row)}
              
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>{" "}
            </button>
            {isdeletePermit === true && (
              <button
                className="btn btn-danger m-0 rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              
                disabled={row.description == 0 ? false : true}
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  // const AddNew = () => {
  //   history.push("/store/requirement-sheet/requirement-sheet-create");
  // }

  return (
    <>
      <div>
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
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Invoice No:</label>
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
                            options={invoiceOption}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadInvoice(val)
                              }
                            }}

                            onChange={(e) => {
                              handleChangeInvoice(e.value);
                              setSelectedInvoice({
                                label: e.label,
                                value: e.value,
                              });
                              loadDataList(e.label, 0, 0, 0);
                            }}
                            value={{
                              value: selectedInvoice.value,
                              label: selectedInvoice.label,
                            }}
                          />
                        )}
                        name="invoiceNo"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-4">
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
                              handleChangeBuyer(e.value);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              //  loadDataList(e.value,0,0);
                              loadDataList(
                                selectedInvoice.label,
                                e.value,
                                0,
                                0
                              );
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

                <div className="form-group col-md-4">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Season:</label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeSeason(e.value);
                                loadDataList(
                                  selectedInvoice.label,
                                  selectedBuyer.value,
                                  e.value,
                                  0
                                );
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* <div className="form-group col-md-3">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-5  control-label">
                                        Style :
                                    </label>
                                    <div className="col-md-7">
                                        <Controller 
                                            control={control}
                                            name="seasonid"
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={styleOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedStyle({ label: e.label,  value: e.value });
                                                                    loadDataList(selectedBuyer.value,selectedSeason.value,e.value);
                                                                }}
                                                        value={{ value: selectedStyle.value, label: selectedStyle.label }}
                                                    />
                                                )}
                                            ref={register}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div> */}
              </div>
            </div>
          </div>
        </div>

        <div className="tab-content">
          <div
            className="tab-pane fade show active"
            id="home"
            style={{ marginTop: "25px" }}
          >
            <h2 className="mt-2 mb-2">Roll List</h2>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <DataTable
                  title="Process Bulletin List"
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
    </>
  );
}
export default RollList;
