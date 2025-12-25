import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import Grid from "@material-ui/core/Grid";
import ReportBaseURL from "src/axios/ReportUrl";
require("../../../views/Store/GrnIssue/issue.css");

function SampleCancelToLeftoverList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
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
  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const [data, setData] = useState({});
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [date, setDate] = useState(null);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const countPerPage = 15;
  const [page, setPage] = useState(1);

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    getDate();
    loadCompany();
  }, []);

  const AddNew = () => {
    history.push("/sample/sample-cancel-to-leftover-create");
  };

  const handleEdit = (row) => {
    history.push({
      pathname: "/sample/sample-cancel-to-leftover-edit/" + row.id,
    });
  };
  var regularButton = "btn btn-warning p-2 text-dark";
  const changeButtonColor = (Id) => {
    document.getElementById(Id).className = "btn btn-info p-2 text-white";
  };

  const gatePassReport = (gatepassno, from) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL +
      "PPC/LeftoverSecondGoodsGatePass/LeftoverSecondGoodsGatePass.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&gatepassno=" +
      gatepassno +
      "&from=" +
      from +
      "&userid=" +
      globalValue.userid;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const getDate = () => {
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
  };

  useEffect(() => {
    getGridList(false);
  }, [page]);

  const getGridList = async (isReset) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    const param1 =
      !isReset && selectedCompany.value ? selectedCompany.value : 0;
    const param2 = !isReset && selectedBuyer.value ? selectedBuyer.value : 0;
    const param3 = !isReset && selectedSeason.value ? selectedSeason.value : 0;
    const param4 = !isReset && selectedStyle.value ? selectedStyle.value : 0;
    const param5 = !isReset && selectedColor.label ? selectedColor.label : 0;
    const param6 = !isReset && selectedSize.label ? selectedSize.label : 0;
    const param7 = !isReset && date ? date : 0;

    await instance
      .post(
        "sample/SMP_Cancel_To_Leftover_Grid/?param1=" +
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
          param6 +
          "&param7=" +
          param7,
        data
      )
      .then((res) => {
        setData([]);
        if (res.data.res.items.length > 0) {
          setData(res.data.res);
        } else {
          toast.error("No data found.");
        }
      })
      .catch((err) => {
        setData({});
      });
  };

  var columns = [
    { name: "Refference By", selector: "refferenceBy", wrap: true, grow: 0 },
    { name: "Ref Mobile", selector: "refmobile", wrap: true, grow: 0 },
    { name: "Date", selector: "declarationDate", wrap: true, grow: 1 },
    { name: "Company Name", selector: "companyName", wrap: true },
    { name: "Buyer Name", selector: "buyerName", wrap: true },
    {
      name: "Season Name",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "styleName",
      sortable: true,
      wrap: true,
    },
    {
      hide: 2000,
      name: "Color",
      selector: "color",
      sortable: true,
      wrap: true,
    },
    {
      hide: 2000,
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
    },
    {
      hide: 2000,
      name: "Taken Pcs",
      selector: "takenPcs",
      sortable: true,
      wrap: true,
    },
    {
      name: "Taken Type",
      selector: "takenType",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size & Qty",
      selector: "sizeWiseQuantity",
      sortable: true,
      wrap: true,
      grow: 0.5,
    },
    {
      name: "GatePass No",
      selector: "gatePassNo",
      sortable: true,
      wrap: true,
    },

    {
      wrap: true,
      center: true,
      name: "Report",
      selector: (row) =>
        row.gatePassNo === null || row.gatePassNo === "" ? (
          ""
        ) : (
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                id={row.id + "GATEPASS"}
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  borderRadius: "5px",
                }}
                disabled={row.isApprovedGatePass === 0 ? true : false}
                className={regularButton}
                onClick={() => {
                  gatePassReport(row.gatePassNo, "SecondGoods");
                  changeButtonColor(row.id + "GATEPASS");
                }}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Gate Pass"
              >
                GATE PASS
              </button>
            </li>
          </ul>
        ),
    },
    {
      name: "Action",
      width: "150px",
      grow: 5,
      left: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row)}
              disabled={row.isApprovedGatePass === 1 ? true : false}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const loadCompany = () => {
    instance.post(`sample/cancel_to_leftover_company`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadBuyerOptions = (companyid) => {
    return instance
      .post(`sample/cancel_to_leftover_buyer/${encodeURIComponent(companyid)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (companyId, buyerId) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);
    instance
      .post(
        `sample/cancel_to_leftover_season/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(buyerId)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (seasonId) => {
    return instance
      .post(
        `sample/cancel_to_leftover_style/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          seasonId
        )}`
      )
      .then((res) => setStyleOption(res.data.res));
  };
  const loadColorOptions = (styleId) => {
    return instance
      .post(
        `sample/cancel_to_leftover_color/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: "0", label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (styl, color) => {
    return instance
      .post(
        `sample/cancel_to_leftover_size/${encodeURIComponent(
          selectedCompany.value
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          selectedSeason.value
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setColorOption([]);
    setSizeOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });
    setDate("");
    loadCompany();
    setData({});
    getGridList(true);
  };

  return (
    <>
      <ToastLoad />
      <div className="col-md-2 p-0" style={{ marginTop: "-18px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <ToastLoad />
      <div className="card mb-2">
        <div
          className="card-body form-row p-0 pt-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Date: </label>
              </div>
              <div className="col-lg-8">
                <input
                  type="date"
                  style={inputStyle1}
                  name="date"
                  id="date"
                  defaultValue={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setData([]);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Company:</label>
              </div>
              <div className="col-lg-8">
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
                        setSelectedCompany({
                          label: e.label,
                          value: e.value,
                        });
                        setBuyerOption([]);
                        setSelectedBuyer({ label: "", value: "" });
                        setSeason([]);
                        setSelectedSeason({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: "" });
                        setSelectedPo({ label: "", value: "" });
                        setColorOption([]);
                        setSizeOption([]);
                        setSelectedColor({ label: "", value: "" });
                        setSelectedSize({ label: "", value: "" });
                        loadBuyerOptions(e.value);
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
              <div className="col-lg-4 text-right">
                <label className="control-label">Buyer:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        onChange(e.label);
                        handleChangeBuyer(selectedCompany.value, e.value);

                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                        setSeason([]);
                        setSelectedSeason({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: "" });
                        setSelectedPo({ label: "", value: "" });
                        setColorOption([]);
                        setSizeOption([]);
                        setSelectedColor({ label: "", value: "" });
                        setSelectedSize({ label: "", value: "" });
                      }}
                      value={{
                        value: selectedBuyer.value,
                        label: selectedBuyer.label,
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
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label">Season :</label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="season"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        options={season}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedSeason({
                            label: e.label,
                            value: e.value,
                          });
                          loadStyleOptions(e.value);

                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSizeOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setSelectedSize({ label: "", value: "" });
                        }}
                        value={{
                          value: selectedSeason.value,
                          label: selectedSeason.label,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Style:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  control={control}
                  name="styleId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={styleOption ? styleOption : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedStyle({
                            label: val.label,
                            value: val.value,
                          }),
                          setSelectedColor({ label: "", value: "" }),
                          setSelectedSize({ label: "", value: "" }),
                          loadColorOptions(val.value),
                          loadSizeOptions(val.value, 0)
                        )
                      }
                      value={{
                        label: selectedStyle.label,
                        value: selectedStyle.value,
                      }}
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div>
          {/* <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Color:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  control={control}
                  name="styleId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={colorOption ? colorOption : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedColor({
                            label: val.label,
                            value: val.value,
                          }),
                          setSelectedSize({ label: "", value: "" }),
                          loadSizeOptions(selectedStyle.value, val.value)
                        )
                      }
                      value={{
                        label: selectedColor.label,
                        value: selectedColor.value,
                      }}
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div> */}
          {/* <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Size:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  control={control}
                  name="styleId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      cacheOptions
                      defaultOptions
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={sizeOption ? sizeOption : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedSize({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedSize.label,
                        value: selectedSize.value,
                      }}
                    />
                  )}
                  rules={{ required: "Please Select" }}
                />
              </div>
            </div>
          </div> */}
          <div className="form-group col-md-2">
            <div className="pull-right">
              <button
                className="btn btn-info rounded"
                onClick={() => {
                  getGridList(false);
                }}
              >
                <i className="fa fa-search"> </i> Find
              </button>
              <button className="btn btn-danger rounded" onClick={resetForm}>
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      <DataTable
        title="Leftover Declaration"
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
    </>
  );
}
export default SampleCancelToLeftoverList;
