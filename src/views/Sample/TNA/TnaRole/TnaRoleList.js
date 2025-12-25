import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import * as Yup from "yup";
import MaterialTable from "material-table";
import $, { error } from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import ReportBaseURL from "src/axios/ReportUrl";

// require("./Customstyles.css");

function TnaRoleList() {
  // const [selectedSeason, setRuleName] = useState({ label: "", value: "" })

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [data, setData] = useState([]);
  const [leftoverData, setLeftoverData] = useState({});
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);

  const [selectedTakenType, setSelectedTakenType] = useState({
    label: "",
    value: "",
  });

  const [ruleName, setRuleName] = useState(null);
  const [selectedRuleName, setSelectedRuleName] = useState({
    label: "",
    value: "",
  });
  const [sampleTypeOption, setSampleTypeOption] = useState();
  const [selectedSampleType, setSelectedSampleType] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    // getDate();
    loadBuyerOptions();
    loadAllRuleName();
    loadSampleOptions();
  }, []);

  const loadAllRuleName = () => {
    debugger;
    instance.post(`Tna/get_sample_tna_all_rule_name`).then((res) => {
      let arr = [];

      JSON.parse(res.data.res).map(
        (el) => {
          el.value = el.Id;
          el.label = el.RuleName;
          delete el.Id;
          delete el.RuleName;
          arr.push(el);
        } //)
      );
      debugger;
      setRuleName(arr);
    });
  };

  const loadSampleOptions = () => {
    return instance
      .post("MerchantSample/get_sample_type")
      .then((res) => setSampleTypeOption(res.data.res));
  };

  const AddNew = () => {
    history.push("/sample/tna/role-create");
  };

  const handleEdit = (row) => {
    debugger;
    history.push({
      pathname: "/sample/tna/role-edit/" + row.id,
    });
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    // setDate(today);
    // loadBuyerOptions(today);
    // setCurrentDate(today);
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    getGridList(0, 0, 0, 0, 0);
  }, [page]);

  const getGridList = async (byr, rule, smplid, a, b) => {
    // setIsShow(false);
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = byr ? byr : 0;
    var param2 = rule ? rule : 0;
    var param3 = smplid ? smplid : 0;
    var param4 = 0;
    var param5 = 0;
    debugger;
    await instance

      .post(
        "Tna/Smp_Tna_Rule_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5,
        data
      )
      .then((res) => {
        setData(res.data.res);
        if (res.data.res.items.length < 1) {
          toast.error("No data found.");
        }
      })
      .catch((err) => {
        setData([]);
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

  var columns = [
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },
    // { name: "ID", selector: "id", wrap: true, grow: 0 },
    { name: "Buyer Name", selector: "buyername", wrap: true, grow: 1 },
    { name: "Sample Type", selector: "sampletypename", wrap: true, grow: 1 },
    { name: "Rule Name", selector: "rulename", wrap: true, grow: 1 },
    { name: "From SMV", selector: "fromsmv", wrap: true, grow: 1 },
    { name: "To SMV", selector: "tosmv", wrap: true, grow: 1 },

    {
      name: "Action",
      width: "150px",
      grow: 1,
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
            {/* {isdeletePermit===true && ( */}
            {/* <button
              className="btn btn-danger btn-sm rounded-0"
              onClick={() => handleDelete(row)}
              disabled={row.isplanned === 0 ? false : true}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              <i className="fa fa-trash"></i>
            </button> */}

            {/* )} */}
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const loadCompany = () => {
    instance
      .post(`stock_balance_declaration/Get_Leftover_Second_Goods_Company`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setSelectedPo({ label: "", value: "" });
    setStyleOption(null);
    var companyid = selectedCompany.value;

    var buyer = value;
    instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Season/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setRuleName(res.data.res));
  };

  const loadStyleOptions = (sgn, styl) => {
    var companyid = selectedCompany.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Style/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  // const loadPoOptions = (sgn, styl, po) => {
  //   return instance
  //     .post(
  //       `stock_balance_declaration/Get_ClosingAndStockBalancePo/${selectedBuyer.value}/${sgn}/${styl}/${po}`
  //     )
  //     .then((res) => setPoOption(res.data.res));
  // };
  const loadColorOptions = (styl, color) => {
    var companyid = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedRuleName.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Color/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        var allcolor = res.data.res;
        allcolor.unshift({ value: 0, label: "All Color" });
        setColorOption(allcolor);
      });
  };
  const loadSizeOptions = (styl, color, size) => {
    var companyid = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedRuleName.label;
    // var styl = selectedStyle.value;
    return instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Size/${encodeURIComponent(
          companyid
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}`
      )
      .then((res) => {
        var allsize = res.data.res;
        allsize.unshift({ value: "0", label: "All Size" });
        setSizeOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSampleType({ label: "", value: "" });
    setSelectedRuleName({ label: "", value: "" });
    getGridList(0, 0, 0, 0, 0);
  };

  return (
    <>
      <ToastLoad />
      <div className="col-md-2 mb-2 p-0" style={{ marginTop: "-15px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary m-0 rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <div className="card mb-2">
        <div
          className="form-row card-body p-0 m-0 pt-2"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Buyer:</label>
              </div>
              <div className="col-lg-7">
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
                        console.log(ruleName);
                        onChange(e.label);

                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                        getGridList(
                          e.value,
                          selectedRuleName.label,
                          selectedSampleType.value,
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
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label">Rule Name :</label>
                <div className="col-md-7 ">
                  <Controller
                    control={control}
                    name="season"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        options={ruleName}
                        onChange={(e) => {
                          debugger;
                          onChange(e.RuleName);

                          setSelectedRuleName({
                            label: e.label,
                            value: e.value,
                          });
                          getGridList(
                            selectedBuyer.value,
                            e.label,
                            selectedSampleType.value,
                            0,
                            0
                          );
                        }}
                        value={{
                          value: selectedRuleName.value,
                          label: selectedRuleName.label,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Sample Type:</label>
              </div>
              <div className="col-lg-7">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={sampleTypeOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedSampleType({
                          label: e.label,
                          value: e.value,
                        });
                        getGridList(
                          selectedBuyer.value,
                          selectedRuleName.label,
                          e.value,
                          0,
                          0
                        );
                      }}
                      value={{
                        value: selectedSampleType.value,
                        label: selectedSampleType.label,
                      }}
                    />
                  )}
                  name="sampletype"
                  control={control}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3 d-flex flex-column align-items-end">
            {/* <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button> */}
            <button className="btn btn-danger rounded" onClick={resetForm}>
              <i className="fa fa-repeat" /> Reset
            </button>
          </div>
        </div>
      </div>

      {data.length === 0 ? (
        <LoaderBar />
      ) : data.items.length < 1 ? (
        <h3 style={{ backgroundColor: "white", padding: "10px" }}>
          No data found !
        </h3>
      ) : (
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
          noHeader={true}
        />
      )}
    </>
  );
}
export default TnaRoleList;
