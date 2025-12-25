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
import tableIcons from "src/views/table_mui/TableMui";
import MaterialTable from "material-table";
// require("./Customstyles.css");

function SampleDeliveryReqOpeningCreate() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [fromdate, setFromDate] = useState(null);

  const loadBuyerOptions = () => {
    // setSelectedBuyer({label:'', value:0});
    // setBuyerOption([])

    // setSelectedSeason({label:'', value:0});
    // setSeasonOption([])
    // setSelectedStyle({label:'', value:0});
    // setStyleOption([])
    // setSelectedColor({label:'', value:0});
    // setColorOption([]);

    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (company, buyer) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    instance
      .post(
        `processstock/get_opening_brand_list/${encodeURIComponent(
          company
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    setSelectedStyle({ label: "", value: 0 });
    var season = season;
    if (season) {
      instance
        .post(
          `processstock/get_opening_style_list/${encodeURIComponent(
            selectedCompany.label ? selectedCompany.label : "0"
          )}/${encodeURIComponent(selectedBuyer.label)}/${encodeURIComponent(
            selectedBrand.label ? selectedBrand.label : "0"
          )}/${encodeURIComponent(season)}`
        )
        .then((res) => setStyleOption(res.data.res));
    }
  };

  const loadColor = (style) => {
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    if (style) {
      instance
        .post(
          `processstock/get_opening_color_list/${encodeURIComponent(
            selectedCompany.label ? selectedCompany.label : "0"
          )}/${encodeURIComponent(selectedBuyer.label)}/${encodeURIComponent(
            selectedBrand.label ? selectedBrand.label : "0"
          )}/${encodeURIComponent(
            selectedSeason.label ? selectedSeason.label : "0"
          )}/${encodeURIComponent(style)}`
        )
        .then((res) => setColorOption(res.data.res));
    }
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    //  loadDataList( encodeURIComponent(selectedCompany.label?selectedCompany.label:'0'),
    //  encodeURIComponent(selectedBuyer.label?selectedBuyer.label :'0'),
    //  encodeURIComponent(selectedBrand.label?selectedBrand.label :'0'),
    //  encodeURIComponent(selectedSeason.label?selectedSeason.label :'0'),
    //  encodeURIComponent(selectedStyle.label?selectedStyle.label :'0'),
    //  encodeURIComponent(selectedColor.label?selectedColor.label :'0'));
    // loadDataList();
    loadBuyerOptions();
    loadCompany();
  }, [page]);

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const resetForm = () => {
    setData({});
    setSelectedCompany({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    // setBuyerOption([])
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    // loadDataList('0','0','0','0','0','0')
  };
  //   const handleEdit = (row) => {
  //     debugger;
  //     const win = window.open(
  //       "/#/sample/sample-delivery-req-view/" + row.id,
  //       "_blank"
  //     );
  //     win.focus();
  //   };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-delivery-req-view/" + row.id,
    });
  };

  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  // const loadDataList =  ( com, byr, brnd,  sgn, styl, clr) => {
  //   debugger
  //   if(com && byr && brnd && sgn && styl && clr){
  //     instance
  //     .post(`processstock/opening_stock_list_to_process/${encodeURIComponent(com)}/${encodeURIComponent(byr)}/${encodeURIComponent(brnd)}/${encodeURIComponent(sgn)}/${encodeURIComponent(styl)}/${encodeURIComponent(clr)}`

  //       )
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       if(result.length>0){
  //         setData(result)
  //       }else{
  //         toast.error("No Data Found")
  //       }

  //     });
  //   }else{
  //     toast.error("Please Select All the Required Fields")
  //   }

  // };

  const process_Stock = (row) => {
    debugger;

    if (row.balanceQty > 0) {
      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <h1>Are you sure?</h1>
              <p>You want to Process this stock?</p>
              <button className="btn btn-danger" onClick={onClose}>
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  instance
                    .post(
                      `processstock/opening_stock_process/${encodeURIComponent(
                        row.id.toString()
                      )}/${encodeURIComponent(
                        globalValue.userid
                      )}/${encodeURIComponent(globalValue.adloginid)}`
                    )

                    .then((res) => {
                      var result = res.data.res;
                      if (result[0].label == "Processed Successfully") {
                        toast.success("Stock Process Successfull");
                        loadDataList(
                          encodeURIComponent(
                            selectedCompany.label ? selectedCompany.label : "0"
                          ),
                          encodeURIComponent(
                            selectedBuyer.label ? selectedBuyer.label : "0"
                          ),
                          encodeURIComponent(
                            selectedBrand.label ? selectedBrand.label : "0"
                          ),
                          encodeURIComponent(
                            selectedSeason.label ? selectedSeason.label : "0"
                          ),
                          encodeURIComponent(
                            selectedStyle.label ? selectedStyle.label : "0"
                          ),
                          encodeURIComponent(
                            selectedColor.label ? selectedColor.label : "0"
                          )
                        );
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();
                }}
              >
                Yes, Process it!
              </button>
            </div>
          );
        },
      });
    } else {
      toast.error(`You have Pending Issue WIP- ${row.needToIssue}`);
    }
  };

  const countPerPage = 15;
  // com, byr, brnd,  sgn, styl, clr
  const loadDataList = async (com, byr, brnd, sgn, styl, clr) => {
    debugger;

    setData([]);
    setCheckLengthForData(0);

    if (byr != "0" && sgn != "0") {
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      var param1 = com == (undefined || "" || null) ? 0 : com;
      var param2 = byr == (undefined || "" || null) ? 0 : byr;
      var param3 = brnd == (undefined || "" || null) ? 0 : brnd;
      var param4 = sgn == (undefined || "" || null) ? 0 : sgn;
      var param5 = styl == (undefined || "" || null) ? 0 : styl;
      var param6 = clr == (undefined || "" || null) ? 0 : clr;

      // var param1 =  encodeURIComponent(selectedCompany.label?selectedCompany.label:'0');
      // var param2 = encodeURIComponent(selectedBuyer.label?selectedBuyer.label :'0');
      // var param3 = encodeURIComponent(selectedBrand.label?selectedBrand.label :'0');
      // var param4 = encodeURIComponent(selectedSeason.label?selectedSeason.label :'0');
      // var param5 = encodeURIComponent(selectedStyle.label?selectedStyle.label :'0');
      // var param6 = encodeURIComponent(selectedColor.label?selectedColor.label :'0');

      await instance

        .post(
          "processstock/Smp_Stock_Procss_Opening_list/?param1=" +
            param1 +
            "&param2=" +
            param2 +
            "&param3=" +
            param3 +
            "&param4=" +
            param4 +
            "&param5=" +
            param5 +
            "&param6=" +
            param6,
          data
        )
        .then((res) => {
          var result = res.data.res;
          if (result.items.length > 0) {
            setData(res.data.res);
            console.log("respondes" + res.data.res);
            setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
          } else {
            toast.error("No Data Found");
          }
        })
        .catch((err) => {
          setData({});
        });
    } else {
      toast.error("Please select all the required fields");
    }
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

  const columns = [
    {
      name: "Company",
      selector: "company",
      sortable: true,
      wrap: true,
    },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true },
    { name: "Brand", selector: "brand", sortable: true, wrap: true },
    { name: "Season", selector: "season", sortable: true, wrap: true },
    { name: "Style/Article", selector: "style", sortable: true, wrap: true },
    { name: "Color", selector: "color", sortable: true, wrap: true },
    { name: "Size", selector: "size", sortable: true, wrap: true },
    { name: "Item", selector: "item", sortable: true, wrap: true },

    {
      name: "Smp Type",
      selector: "sampletype",
      sortable: true,
      wrap: true,
    },
    // {
    //   name: "Smp Qty",
    //   selector: "qty",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "delivery req qty",
    //   selector: "deliveryqty",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Issue qty",
    //   selector: "issueQty",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Issue WIP",
    //   selector: "needToIssue",
    //   sortable: true,
    //   wrap: true,
    // },
    {
      name: "Balance",
      selector: "balanceQty",
      sortable: true,
      wrap: true,
    },

    {
      name: "Action",
      width: "200px",
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-info "
              onClick={() => process_Stock(row)}
              type="button"
              disabled={row.qty == row.deliveryqty ? true : false}
            >
              <i
                className="fa fa-history"
                aria-hidden="true"
                style={{
                  fontSize: "20px",
                  color: row.balanceQty > 0 ? "blue" : "red",
                  paddingRight: "13px",
                }}
              ></i>
              Process Stock
            </button>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Company</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              loadBuyerOptions();
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Buyer:</label>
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
                              loadBrand(selectedCompany.label, e.label);
                              setSelectedBrand({ label: "", value: 0 });
                              setBrandOption([]);
                              setSelectedSeason({ label: "", value: 0 });
                              setSeasonOption([]);
                              setSelectedStyle({ label: "", value: 0 });
                              setStyleOption([]);
                              setSelectedColor({ label: "", value: 0 });
                              setColorOption([]);

                              handleChangeBuyer(e.value);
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

                <div className="form-group col-md-3 pb-0">
                  <div className="row p-0">
                    <div className="col-md-4 text-right pb-0">
                      <label className="control-label">Brand:</label>
                    </div>
                    <div className="col-md-8 pb-0">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={brandOption}
                            onChange={(e) => {
                              setSelectedBrand({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedBrand.value,
                              label: selectedBrand.label,
                            }}
                          />
                        )}
                        name="brandid"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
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
                                handleChangeSeason(e.label);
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

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Style :</label>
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
                              options={styleOption}
                              onChange={(e) => {
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadColor(e.label);
                              }}
                              value={{
                                value: selectedStyle.value,
                                label: selectedStyle.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Color :</label>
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
                              options={colorOption}
                              onChange={(e) => {
                                setSelectedColor({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedColor.value,
                                label: selectedColor.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-6">
                  <div className="pull-left">
                    <button
                      style={{ height: "30px", paddingTop: "5px" }}
                      className="btn btn-primary"
                      // onClick={(e) => {
                      //   loadDataList(selectedCompany.label, selectedBuyer.label, selectedBrand.label, selectedSeason.label, selectedStyle.label, selectedColor.label);
                      // }}
                      onClick={(e) => {
                        loadDataList(
                          encodeURIComponent(
                            selectedCompany.label ? selectedCompany.label : "0"
                          ),
                          encodeURIComponent(
                            selectedBuyer.label ? selectedBuyer.label : "0"
                          ),
                          encodeURIComponent(
                            selectedBrand.label ? selectedBrand.label : "0"
                          ),
                          encodeURIComponent(
                            selectedSeason.label ? selectedSeason.label : "0"
                          ),
                          encodeURIComponent(
                            selectedStyle.label ? selectedStyle.label : "0"
                          ),
                          encodeURIComponent(
                            selectedColor.label ? selectedColor.label : "0"
                          )
                        );
                      }}
                    >
                      {" "}
                      <i className="fa fa-search"></i> Find
                    </button>
                    <button
                      type="button"
                      onClick={backToList}
                      className="btn btn-info pull-right"
                      style={{ height: "30px", paddingTop: "5px" }}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      {" "}
                      <i className="fa fa-arrow-left"> </i> Back To List{" "}
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={resetForm}
                      style={{ height: "30px", paddingTop: "5px" }}
                    >
                      {" "}
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <br />
        {/* {data.length > 0 ? (
        <div className="form-group col-md-12">
        
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    icons={tableIcons}
                    columns={sizeColumns}
                    data={data}
                    options={{
                      filtering: false,
                      selection: false,
                      search: false,
                      toolbar: false,
                      paging: false,

                      headerStyle: {
                        position: "sticky",
                        top: "0",
                        backgroundColor: "#3c8dbc",
                        color: "#fff",
                        height: 10,

                        fontSize: "12px",
                        textAlign: "center",
                        textTransform: "uppercase",
                        paddingTop: "6px",
                        paddingBottom: "6px",
                      },
                      cellStyle: {
                        position: "sticky",
                        color: "#000000",
                        height: 15,
                        textAlign: "center",
                        fontWeight: "boalder",
                      },
                      rowStyle: {
                        height: 15,
                        padding: 2,
                      },

                      width: "600px",
                      maxBodyHeight: "480px",
                      overflowY: "inherit",
                      overflowX: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                  />
                </Grid>
              </Grid>
            </div>
          
           <div className="form-row">
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="form-group col-md-4 justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                        setIsSubmitDisabled(true);
                       postAllData();
                    }}
                      disabled={isSubmitDisabled}
                    style={{ borderRadius: "4px" }}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
       ) : (
        ""
      )} */}

        <div className="tab-content">
          {checkLengthForData > 0 ? (
            <DataTable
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
            />
          ) : (
            ""
          )}
          <br />
        </div>
      </div>
    </>
  );
}
export default SampleDeliveryReqOpeningCreate;
