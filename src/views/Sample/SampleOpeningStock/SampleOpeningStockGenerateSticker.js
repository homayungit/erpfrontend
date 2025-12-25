import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import ReportBaseURL from "src/axios/ReportUrl";
require("../../../views/Store/GrnIssue/issue.css");

function SampleOpeningStockGenerateSticker() {
  const [data, setData] = useState([]);
  const globalValue = useContext(GlobalValue);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [isDisplay, setIsDisplay] = useState(false);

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

  const { control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadCompany();
    handleChangeCompany(selectedCompany.label);
    handleChangeBuyer(selectedCompany.label, selectedBuyer.label);
    handleChangeSeason(
      selectedCompany.label,
      selectedBuyer.label,
      selectedSeason.label
    );
    handleChangeStyle(
      selectedCompany.label,
      selectedBuyer.label,
      selectedSeason.label,
      selectedStyle.label
    );
    handleChangeColor(
      selectedCompany.label,
      selectedBuyer.label,
      selectedSeason.label,
      selectedStyle.label,
      selectedColor.label
    );
    debugger;
    getGridList(
      selectedCompany.label,
      selectedBuyer.label,
      selectedSeason.label,
      selectedStyle.label,
      selectedColor.label,
      selectedSize.label,
      0,
      0,
      0
    );
    GetUserDeletepermission();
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

  const loadCompany = async () => {
    const res = await instance.post(`sample/get_smp_opening_stock_company`);
    return setCompanyOption(res.data.res);
  };
  const handleChangeCompany = async (company) => {
    var cmpny = company ? company : 0;
    const res = await instance.post(
      `sample/get_smp_opening_stock_buyer_by_company/${encodeURIComponent(
        cmpny
      )}`
    );
    return setBuyerOption(res.data.res);
  };

  const handleChangeBuyer = (company, buyer) => {
    var cmpny = company ? company : 0;
    var byr = buyer ? buyer : 0;
    debugger;
    instance
      .post(
        `sample/get_smp_opening_stock_season_by_company_buyer/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (company, buyer, season) => {
    var cmpny = company ? company : 0;
    var byr = buyer ? buyer : 0;
    var sgn = season ? season : 0;
    instance
      .post(
        `sample/get_smp_opening_stock_style_by_company_buyer_season/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(sgn)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (company, buyer, season, style) => {
    var cmpny = company ? company : 0;
    var byr = buyer ? buyer : 0;
    var sgn = season ? season : 0;
    var styl = style ? style : 0;
    instance
      .post(
        `sample/get_smp_opening_stock_color_by_company_buyer_season_style/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const handleChangeColor = (company, buyer, season, style, color) => {
    var cmpny = company ? company : 0;
    var byr = buyer ? buyer : 0;
    var sgn = season ? season : 0;
    var styl = style ? style : 0;
    var clr = color ? color : 0;

    instance
      .post(
        `sample/get_smp_opening_stock_size_by_company_buyer_season_style_color/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(clr)}`
      )
      .then((res) => setSizeOption(res.data.res));
  };

  const resetForm = (e) => {
    debugger;

    selectedCompany.label = "";
    selectedCompany.value = "";
    selectedBuyer.label = "";
    selectedBuyer.value = "";
    selectedSeason.label = "";
    selectedSeason.value = "";
    selectedStyle.label = "";
    selectedStyle.value = "";
    selectedColor.label = "";
    selectedColor.value = "";
    selectedSize.label = "";
    selectedSize.value = "";
    setCompanyOption(() => []);
    setBuyerOption(() => []);
    setSeasonOption(() => []);
    setStyleOption(() => []);
    setColorOption(() => []);
    setSizeOption(() => []);
    setData([]);
    getResetGridList();
    loadCompany();
    // handleChangeCompany(0);
    // handleChangeBuyer(0, 0);
    // handleChangeSeason(0, 0, 0);
    // handleChangeStyle(0, 0, 0, 0);
    // handleChangeColor(0, 0, 0, 0, 0);
    handleChangeCompany(selectedCompany.label);
    handleChangeBuyer(selectedCompany.label, selectedBuyer.label);
    handleChangeSeason(
      selectedCompany.label,
      selectedBuyer.label,
      selectedSeason.label
    );
    handleChangeStyle(
      selectedCompany.label,
      selectedBuyer.label,
      selectedSeason.label,
      selectedStyle.label
    );
    handleChangeColor(
      selectedCompany.label,
      selectedBuyer.label,
      selectedSeason.label,
      selectedStyle.label,
      selectedColor.label
    );
  };

  const getGridList = async (
    company,
    buyer,
    season,
    style,
    color,
    size,
    model,
    hanger,
    location
  ) => {
    debugger;

    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = company ? company : 0;
    var param2 = buyer ? buyer : 0;
    var param3 = season ? season : 0;
    var param4 = style ? style : 0;
    var param5 = color ? color : 0;
    var param6 = size ? size : 0;
    var param7 = model ? model : 0;
    var param8 = hanger ? hanger : 0;
    var param9 = location ? location : 0;

    await instance
      .post(
        "sample/Smp_Opening_Stock_Grid/?param1=" +
          encodeURIComponent(param1) +
          "&param2=" +
          encodeURIComponent(param2) +
          "&param3=" +
          encodeURIComponent(param3) +
          "&param4=" +
          encodeURIComponent(param4) +
          "&param5=" +
          encodeURIComponent(param5) +
          "&param6=" +
          encodeURIComponent(param6) +
          "&param7=" +
          encodeURIComponent(param7) +
          "&param8=" +
          encodeURIComponent(param8) +
          "&param9=" +
          encodeURIComponent(param9),
        data
      )
      .then((res) => {
        debugger;

        setData(res.data.res);
        console.log(res.data.res);
        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const getResetGridList = async () => {
    debugger;

    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;
    var param7 = 0;
    var param8 = 0;
    var param9 = 0;

    await instance
      .post(
        "sample/Smp_Opening_Stock_Grid/?param1=" +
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
          param7 +
          "&param8=" +
          param8 +
          "&param9=" +
          param9,
        data
      )
      .then((res) => {
        debugger;

        setData(res.data.res);
        console.log(res.data.res);
        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  var columns = [
    {
      name: "ACTION",
      center: true,
      wrap: true,
      selector: (row) => (
        //render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() => generatePackingSticker(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Generate Sticker"
            >
              Generate Sticker
            </button>
            {isdeletePermit === true && (
              <button
                disabled={row.sendCartonStatus > 0 ? true : false}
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
      ),
      grow: 2,
    },
    {
      name: "ID",
      selector: "id",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      width: "100px",
    },
    {
      name: "Company",
      selector: "company",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      width: "130px",
    },
    {
      name: "Hanger No",
      selector: "hangerNo",
      left: true,
      sortable: true,
      wrap: true,

      width: "80px",
    },
    {
      name: "Hanger Location",
      selector: "hangerLocation",
      left: true,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "BUYER",
      selector: "buyer",
      left: true,
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "100px",
    },
    {
      name: "Brand",
      selector: "brand",
      left: true,
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "100px",
    },
    {
      name: "SEASON",
      selector: "season",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "STYLE",
      selector: "style",
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "100px",
    },
    {
      name: "Model",
      selector: "model",
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "150px",
    },
    {
      name: "COLOR",
      selector: "color",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "SIZE",
      selector: "size",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    // {
    //   name: "COUNTRY",
    //   selector: "countryname",
    //   sortable: true,
    //   wrap: true,
    //   //grow: 2,
    //   width: "150px",
    // },
    {
      name: "QTY",
      selector: "qtyInt",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "Sample Type",
      selector: "sampleType",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "Item",
      selector: "item",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "SMV",
      selector: "smvDecimal",
      sortable: true,
      wrap: true,
      grow: 1,
      width: "100px",
    },
    {
      name: "Disposal Date",
      selector: "disposalDate",
      sortable: true,
      wrap: true,
      grow: 1,
      width: "100px",
    },
    {
      name: "Responsible Person",
      selector: "responsiblePerson",
      sortable: true,
      wrap: true,
      grow: 1,
      width: "100px",
    },
    {
      name: "Responsible Person Id",
      selector: "responsiblePersonId",
      sortable: true,
      wrap: true,
      grow: 1,
      width: "100px",
    },
  ];

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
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
                    // "Packing/DeletePackingMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(
                          selectedCompany.label,
                          selectedBuyer.label,
                          selectedSeason.label,
                          selectedStyle.label,
                          selectedColor.label,
                          selectedSize.label,
                          0,
                          0,
                          0
                        );
                      }, 200);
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

  const generatePackingSticker = (openingStockId) => {
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Sample/OpeningStockSticker/OpeningStockSticker.aspx?";
    src = src + "tkcnfrce=" + Token + "&MasterId=" + openingStockId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <>
      <div className="card mb-2">
        <div
          className="card-body form-row p-0 pt-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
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
                        handleChangeCompany(e.label);
                        handleChangeBuyer(e.label, 0);
                        handleChangeSeason(e.label, 0, 0);
                        handleChangeStyle(e.label, 0, 0, 0);
                        handleChangeColor(e.label, 0, 0, 0, 0);
                        setSelectedCompany({
                          label: e.label,
                          value: e.value,
                        });

                        setBuyerOption([]);
                        setSelectedBuyer({ label: "", value: "" });
                        setSeasonOption([]);
                        setSelectedSeason({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: "" });
                        setColorOption([]);
                        setSelectedColor({ label: "", value: "" });
                        setSizeOption([]);
                        setSelectedSize({ label: "", value: "" });
                      }}
                      value={{
                        value: selectedCompany.value,
                        label: selectedCompany.label,
                      }}
                    />
                  )}
                  name="company"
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
                        // handleChangeBuyer(selectedCompany.label, e.label);

                        handleChangeCompany(selectedCompany.label);
                        handleChangeBuyer(selectedCompany.label, e.label);
                        handleChangeSeason(selectedCompany.label, e.label, 0);
                        handleChangeStyle(selectedCompany.label, e.label, 0, 0);
                        handleChangeColor(
                          selectedCompany.label,
                          e.label,
                          0,
                          0,
                          0
                        );

                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                        setSeasonOption([]);
                        setSelectedSeason({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: "" });
                        setColorOption([]);
                        setSelectedColor({ label: "", value: "" });
                        setSizeOption([]);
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
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="season"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        options={seasonOption}
                        onChange={(e) => {
                          onChange(e.label);
                          // handleChangeSeason(
                          //   selectedCompany.label,
                          //   selectedBuyer.label,
                          //   e.label
                          // );

                          handleChangeCompany(selectedCompany.label);
                          handleChangeBuyer(
                            selectedCompany.label,
                            selectedBuyer.label
                          );
                          handleChangeSeason(
                            selectedCompany.label,
                            selectedBuyer.label,
                            e.label
                          );
                          handleChangeStyle(
                            selectedCompany.label,
                            selectedBuyer.label,
                            e.label,
                            0
                          );
                          handleChangeColor(
                            selectedCompany.label,
                            selectedBuyer.label,
                            e.label,
                            0,
                            0
                          );

                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });
                          setSizeOption([]);
                          setSelectedSize({ label: "", value: "" });
                          setSelectedSeason({
                            label: e.label,
                            value: e.value,
                          });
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
                  name="style"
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
                      onChange={(e) =>
                        onChange(
                          (e.value, e.label),
                          // handleChangeStyle(
                          //   selectedCompany.label,
                          //   selectedBuyer.label,
                          //   selectedSeason.label,
                          //   e.label
                          // ),

                          handleChangeCompany(selectedCompany.label),
                          handleChangeBuyer(
                            selectedCompany.label,
                            selectedBuyer.label
                          ),
                          handleChangeSeason(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label
                          ),
                          handleChangeStyle(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label,
                            e.label
                          ),
                          handleChangeColor(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label,
                            e.label,
                            0
                          ),

                          setSelectedStyle({
                            label: e.label,
                            value: e.value,
                          }),

                          setColorOption([]),
                          setSelectedColor({ label: "", value: "" }),
                          setSizeOption([]),
                          setSelectedSize({ label: "", value: "" })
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
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Color:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  control={control}
                  name="color"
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
                      onChange={(e) =>
                        onChange(
                          (e.value, e.label),
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          }),
                          // handleChangeColor(
                          //   selectedCompany.label,
                          //   selectedBuyer.label,
                          //   selectedSeason.label,
                          //   selectedStyle.label,
                          //   e.label
                          // ),

                          handleChangeCompany(selectedCompany.label),
                          handleChangeBuyer(
                            selectedCompany.label,
                            selectedBuyer.label
                          ),
                          handleChangeSeason(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label
                          ),
                          handleChangeStyle(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label,
                            selectedStyle.label
                          ),
                          handleChangeColor(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label,
                            selectedStyle.label,
                            e.label
                          ),

                          setSizeOption([]),
                          setSelectedSize({ label: "", value: "" })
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
          </div>
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Size:</label>
              </div>
              <div className="col-lg-8">
                <Controller
                  control={control}
                  name="po"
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
                      onChange={(e) =>
                        onChange(
                          (e.value, e.label),
                          // handleChangeColor(
                          //   selectedCompany.label,
                          //   selectedBuyer.label,
                          //   selectedSeason.label,
                          //   selectedStyle.label,
                          //   selectedColor.label,
                          //   e.label
                          // ),
                          handleChangeCompany(selectedCompany.label),
                          handleChangeBuyer(
                            selectedCompany.label,
                            selectedBuyer.label
                          ),
                          handleChangeSeason(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label
                          ),
                          handleChangeStyle(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label,
                            selectedStyle.label
                          ),
                          handleChangeColor(
                            selectedCompany.label,
                            selectedBuyer.label,
                            selectedSeason.label,
                            selectedStyle.label,
                            selectedColor.label
                          ),

                          setSelectedSize({
                            label: e.label,
                            value: e.value,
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
          </div>
          <div className="form-group col-md-12">
            <div className="pull-right">
              <button
                type="button"
                className="btn btn-info rounded"
                onClick={() => {
                  setData([]);
                  getGridList(
                    selectedCompany.label,
                    selectedBuyer.label,
                    selectedSeason.label,
                    selectedStyle.label,
                    selectedColor.label,
                    selectedSize.label,
                    0,
                    0,
                    0
                  );
                }}
                data-toggle="tooltip"
                data-placement="Find"
                title="Find"
              >
                <i className="fa fa-search"> </i>
              </button>
              <button
                type="button"
                className="btn btn-danger rounded"
                onClick={resetForm}
                data-toggle="tooltip"
                data-placement="Reset"
                title="Reset"
              >
                <i className="fa fa-repeat"> </i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <ToastLoad />

        {/* <Grid container spacing={1}>
        <Grid item xs={12}>
          <MaterialTable
            title="Inspection Offer"
            columns={columns}
            data={data.items}
            icons={tableIcons}
            // options={{
            //   paging: false,
            //   headerStyle: {
            //     position: "sticky",
            //     top: "0",
            //     backgroundColor: "#066791",
            //     color: "#fff",
            //     fontSize: "10px",
            //   },
            //   maxBodyHeight: "500px",

            //   selection: true,
            // }}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              showTitle: false,
              toolbar: false,
              search: false,
              paging: false,
              headerStyle: {
                position: "static",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                // <--- ADD THIS AND IT WILL WORK
                height: 10,
                fontSize: "14px",
                overflow: "hidden",
              },
              cellStyle: {
                backgroundColor: "#05AABE",
                color: "#fff",
                height: "18px",
                padding: "2px",
                //textAlign: "center",
                textAlign: "left",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "14px",
                padding: "2px",
              },
              width: "650px",
              maxBodyHeight: "800px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
        </Grid>
      </Grid> */}

        {data.items ? (
          <div className="tab-content">
            <div className="tab-pane fade show active" id="home">
              {/* <h2 className="mt-2 mb-2">Solid Packing List</h2> */}

              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Solid Packing List"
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
        ) : (
          <LoaderBar />
        )}
      </div>
    </>
  );
}
export default SampleOpeningStockGenerateSticker;
