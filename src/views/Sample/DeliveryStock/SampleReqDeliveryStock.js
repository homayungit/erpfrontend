import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
// require("./Customstyles.css");

function SampleReqDeliveryStock() {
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
  const [brandOption, setBrandOption] = useState(null);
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
  const [countPerPage, setCountPerPage] = useState(15);

  const [fromdate, setFromDate] = useState(null);

  const loadReqOptions = (date) => {
    setSelectedReq({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`sample/get_sampleReqNo_List/${encodeURIComponent(d)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setBuyerOption([]);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setData([]);

    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (season) => {
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    var season = season;
    if (season) {
      instance
        .post(
          `processstock/get_opening_style_list/${encodeURIComponent(
            selectedCompany.label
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
            selectedCompany.label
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
    GetUserDeletepermission();
    loadDataList("0", "0", "0", "0", "0", "0");
    loadBuyerOptions();
    loadReqOptions();
    loadCompany();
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

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const resetForm = () => {
    setData([]);
    setSelectedCompany({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setBuyerOption([]);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    loadDataList("0", "0", "0", "0", "0", "0");
  };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-requisiton-delivery-stock-view/" + row.id,
    });
  };

  const [data, setData] = useState({});

  const loadDataList = async (com, buy, brnd, sea, sty, col) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = com;
    var param2 = buy;
    var param3 = brnd;
    var param4 = sea;
    var param5 = sty;
    var param6 = col;

    await instance

      .post(
        "processstock/stock_deliveryReq_list/?param1=" +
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

  var columns = [
    {
      name: "Req Date",
      selector: "deliveryreqdate",
      title: "Req Date",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Company",
      selector: "company",
      title: "Company",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Buyer",
      selector: "buyer",
      title: "Company",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Brand",
      selector: "brand",
      title: "brand",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Season",
      selector: "season",
      title: "season",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Style",
      selector: "style",
      title: "style",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "color",
      selector: "color",
      title: "color",
      sortable: true,
      wrap: true,
      grow: 5,
    },
    {
      name: "Model",
      selector: "model",
      title: "model",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Quantity",
      selector: "qty",
      title: "qty",
      sortable: true,
      wrap: true,
      grow: 5,
    },

    {
      name: "Action",
      grow: 4,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {/* <button

              className=" m-0 rounded-0"
               onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            > 
              <i className="fa fa-telegram"></i> Delivery

            </button> */}
            <button
              className=" m-0 rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              {" "}
              <i
                className="fab fa-telegram-plane"
                style={{ fontSize: "20px", color: "red" }}
              ></i>{" "}
              &nbsp; &nbsp; Delivery
            </button>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card mb-2">
        <div
          className="card-body form-row p-0 pt-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-2">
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
                        loadBrand(e.value);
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
          <div className="form-group col-md-2">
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
                        // handleChangeBuyer(e.value);
                        setSelectedBrand({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedBrand.value,
                        label: selectedBrand.label,
                      }}
                      isDisabled={data.length > 0 && true}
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
          <div className="form-group col-md-2">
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
          <div className="form-group col-md-2">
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
          <div className="form-group col-md-2">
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
          <div className="form-group col-md-12">
            <div className="pull-right">
              <button
                className="btn btn-info rounded"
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
                <i className="fa fa-search"></i> Find
              </button>
              <button
                className="btn btn-danger rounded"
                onClick={() => resetForm()}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="tab-content">
        {data.items ? (
          <DataTable
            title="Sample Requisition List"
            columns={columns}
            data={data.items}
            fixedHeader
            fixedHeaderScrollHeight="600px"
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
          // <h1
          //   className="control-label text-center bg bg-info"
          //   style={{
          //     fontSize: "30px",
          //     padding: "15px",
          //     color: "#fff",
          //     fontWeight: "bold",
          //   }}
          // >
          //   No Data Found
          // </h1>
        )}
        <br />
      </div>
    </>
  );
}
export default SampleReqDeliveryStock;
