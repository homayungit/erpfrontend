import React, { useContext, useEffect, useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { Controller } from "react-hook-form";
import Select from "react-select";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";

function BuyerWiseCapacityDeclare() {
  const { register, control, errors } = useForm({});
  const inputStyle = {
    width: "110px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const inputStyleText = {
    width: "100px",
    height: "25px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    textAlign: "left",
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "25px",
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

  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [checkboxValue, setcheckboxValue] = useState(false);
  const [fromdate, setFromDate] = useState();
  const [todate, setToDate] = useState();
  const [data, setData] = useState();
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: "",
  });
  const [gmtSubtypeOptions, setGmtSubTypeOptions] = useState([]);
  const [selectedGmtSubType, setSelectedGmtSubType] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [isDisabled, setIsDisabled] = useState(false);
  const [capacityGridData, setCapacityGridData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [page, setPage] = useState(1);

  const countPerPage = 15;

  useEffect(() => {
    //GetByID();
    loadBuyerOptions();
    // loadGmtTypeOptions();
  }, []);

  useEffect(() => {
    SearchGrid();
  }, [page]);

  const SearchGrid = (val) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var buyerId = val === 1 && selectedBuyer.value ? selectedBuyer.value : "0";
    var brandId = val === 1 && selectedBrand.value ? selectedBrand.value : "0";
    var seasonId =
      val === 1 && selectedSeason.value ? selectedSeason.value : "0";
    var gmtTypeId =
      val === 1 && selectedGmtType.value ? selectedGmtType.value : "0";
    var gmtSubTypeId =
      val === 1 && selectedGmtSubType.value ? selectedGmtSubType.value : "0";
    var fromdatep = val === 1 && fromdate ? fromdate : "0";
    var todatep = val === 1 && todate ? todate : "0";

    instance
      .post(
        "CapacityPlanning/get_buyer_wise_capacity_grid/?param1=" +
          buyerId +
          "&param2=" +
          seasonId +
          "&param3=" +
          gmtTypeId +
          "&param4=" +
          gmtSubTypeId +
          "&param5=" +
          brandId +
          "&param6=" +
          fromdatep +
          "&param7=" +
          todatep,
        data
      )
      .then((res) => {
        setCapacityGridData({});
        setCapacityGridData(res.data.res);
      })
      .catch((err) => {
        setCapacityGridData({});
      });
  };

  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadBrand = (buyerId) => {
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => {
        //setBrandOption(res.data.res);
        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setBrandOption(res.data.res);
        setSelectedBrand(data[0]);
      });
    loadGmtTypeOptions();
    loadGmtTypeSubOptions("0");
  };

  const loadSeason = (buyerId, year) => {
    instance
      .post(
        `Common/Get_Buyer_Season_By_Year/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
        //var data = res.data.res;
        //data.unshift({ value: 0, label: " All " });
        //setSelectedSeason(data[0]);
      });
  };
  const loadGmtTypeOptions = () => {
    instance.post(`Common/get_gmtType`).then((res) => {
      //setGmtTypeOption(res.data.res);
      var data = res.data.res;
      data.unshift({ value: 0, label: " All " });
      setGmtTypeOption(res.data.res);
      setSelectedGmtType(data[0]);
    });
  };

  const loadGmtTypeSubOptions = (gmttypeid) => {
    // return instance.post("Common/GetDropDownItem").then((res) => res.data.res);
    return instance
      .post(`Common/get_gmtSubType/${encodeURIComponent(gmttypeid)}`)
      .then((res) => {
        //setGmtSubTypeOptions(res.data.res);
        var data = res.data.res;
        data.unshift({ value: 0, label: " All " });
        setGmtSubTypeOptions(res.data.res);
        setSelectedGmtSubType(data[0]);
      });
  };
  const backToList = () => {
    history.goBack();
  };
  const handelFromDateChange = (e) => {
    setFromDate(e.target.value);
    setToDate("");
    setData([]);
  };
  const handelToDateChange = (e) => {
    setToDate();
    setData([]);
    if (e.target.value >= fromdate) setToDate(e.target.value);
    else toast.error("Enter Correct Date !");
  };
  const handleCheckbox = (e) => {
    setcheckboxValue(e.target.checked);
    if (e.target.checked) {
      setFromDate(null);
      setToDate(null);
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  };

  const findData = async () => {
    setIsEditing(false);
    var buyerId = selectedBuyer.value;
    var brandId = selectedBrand.value;
    var seasonId = selectedSeason.value;
    var gmtTypeId = selectedGmtType.value;
    var gmtSubTypeId = selectedGmtSubType.value;
    var isDefault = checkboxValue === true ? 1 : 0;
    var fromDate = fromdate ? fromdate + "-01" : "0";
    var toDate = todate ? todate + "-01" : "0";

    if (!buyerId) {
      toast.error("Please select Buyer...!!!");
      return;
    } else if (brandId === null || brandId === "") {
      toast.error("Please select Brand...!!!");
      return;
    } else if (seasonId === null || seasonId === "") {
      toast.error("Please select Season...!!!");
      return;
    } else if (gmtTypeId === null || gmtTypeId === "") {
      toast.error("Please select GMT Type...!!!");
      return;
    } else if (gmtSubTypeId === null || gmtSubTypeId === "") {
      toast.error("Please select GMT Sub Type...!!!");
      return;
    } else if (fromDate === "0" || toDate === "0") {
      toast.error("Please select Range...!!!");
      return;
    } else {
      await instance
        .post(
          `CapacityPlanning/get_buyer_wise_capacity/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(gmtTypeId)}/${encodeURIComponent(
            gmtSubTypeId
          )}/${encodeURIComponent(isDefault)}/${encodeURIComponent(
            fromDate
          )}/${encodeURIComponent(toDate)}`
        )
        .then((res) => {
          setData([]);
          if (res.data.res) {
            var Dt = JSON.parse(res.data.res);
            setData(Dt);
          } else {
            toast.error("Data Already Exist !");
          }
        })
        .catch((err) => {});
    }
  };

  const ResetData = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedBrand({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedGmtType({ label: "", value: "" });
    setSelectedGmtSubType({ label: "", value: "" });
    setGmtSubTypeOptions([]);
    setFromDate(null);
    setToDate(null);
    setcheckboxValue(false);
    setData([]);
    setIsEditing(false);
    SearchGrid();
  };

  const handleSubmitData = async () => {
    const master = { ...globalValue }; // Assuming globalValue is an object you want to spread into master
    const fData = [...data]; // Assuming data is an array

    // Iterate over each element of dt
    for (let i = 0; i < fData.length; i++) {
      // Push master object into each element of dt
      fData[i].adloginid = master.adloginid;
      fData[i].userid = master.userid;
      fData[i].FromDate = fData[i].FromDate
        ? (fData[i].FromDate + "-01").substring(0, 10)
        : null;
      fData[i].ToDate = fData[i].ToDate
        ? (fData[i].ToDate + "-01").substring(0, 10)
        : null;
      fData[i].mp = fData[i].mp ? parseInt(fData[i].mp) : null;
      fData[i].mc = fData[i].mc ? parseInt(fData[i].mc) : null;
      fData[i].eff = fData[i].eff ? parseInt(fData[i].eff) : null;
      fData[i].smv = fData[i].smv ? parseFloat(fData[i].smv) : null;
      fData[i].wh = fData[i].wh ? parseFloat(fData[i].wh) : null;
    }
    await instance
      .post(
        "CapacityPlanning/BuyerWiseCapacityInsertUpdate",
        JSON.stringify(fData)
      )
      .then((res) => {
        var dt = res.data.res;
        if (dt === "Success") {
          toast.success("Successfully Saved...!!!");
          setSelectedBuyer({ label: "", value: "" });
          setSelectedBrand({ label: "", value: "" });
          setSelectedSeason({ label: "", value: "" });
          setSeasonOption([]);
          setBrandOption([]);
          setSelectedGmtType({ label: "", value: "" });
          setSelectedGmtSubType({ label: "", value: "" });
          setGmtTypeOption([]);
          setGmtSubTypeOptions([]);
          setFromDate(null);
          setToDate(null);
          setcheckboxValue(false);
          setIsEditing(false);
          setData([]);

          SearchGrid(1);
        } else if (dt === "Already exists !") {
          toast.error("Already exists !");
        } else {
          toast.error("Error");
        }
      })
      .catch((error) => console.log(error));
  };

  const EditableCell = ({ value, onChange }) => {
    const [text, setText] = useState(value);

    const handleChange = (event) => {
      setText(event.target.value);
      onChange(event.target.value);
      console.log(data);
    };

    return (
      <input
        type="number"
        style={inputStyleText}
        value={text}
        onChange={handleChange}
      />
    );
  };
  const columns = [
    {
      name: "P.Name",
      selector: "AdditionalInfo",
      sortable: true,
      wrap: true,
      editable: true,
      // cell: row => <EditableCell value={row.pName} onChange={newValue => row.pName = newValue} />,
    },
    {
      name: "MP",
      selector: "mp",
      sortable: true,
      wrap: true,
      editable: true,
      cell: (row) => (
        <EditableCell
          value={row.mp}
          onChange={(newValue) => (row.mp = newValue)}
        />
      ),
    },
    {
      name: "M/C",
      selector: "mc",
      sortable: true,
      wrap: true,
      editable: true,
      cell: (row) => (
        <EditableCell
          value={row.mc}
          onChange={(newValue) => (row.mc = newValue)}
        />
      ),
    },
    {
      name: "Eff %",
      selector: "eff",
      sortable: true,
      wrap: true,
      editable: true,
      cell: (row) => (
        <EditableCell
          value={row.eff}
          onChange={(newValue) => (row.eff = newValue)}
        />
      ),
    },
    {
      name: "Avg SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
      editable: true,
      cell: (row) => (
        <EditableCell
          value={row.smv}
          onChange={(newValue) => (row.smv = newValue)}
        />
      ),
    },
    {
      name: "WH",
      selector: "wh",
      sortable: true,
      wrap: true,
      editable: true,
      cell: (row) => (
        <EditableCell
          value={row.wh}
          onChange={(newValue) => (row.wh = newValue)}
        />
      ),
    },
  ];

  const columnsGrid = [
    {
      name: "BuyerName",
      selector: "buyerName",
      sortable: true,
    },
    {
      name: "BrandName",
      selector: "brandName",
      sortable: true,
    },
    {
      name: "SeasonName",
      selector: "seasonName",
      sortable: true,
    },
    {
      name: "GmtTypeName",
      selector: "gmtTypeName",
      sortable: true,
    },
    {
      name: "GmtSubTypeName",
      selector: "gmtSubTypeName",
      sortable: true,
    },
    {
      name: "FromDate",
      selector: "fromDate",
      sortable: true,
    },
    {
      name: "ToDate",
      selector: "toDate",
      sortable: true,
    },
    {
      name: "IsDefault",
      selector: "isDefault",
      sortable: true,
    },
    {
      name: "Capacity",
      selector: "capacityInfo",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Action",
      width: "200px",
      right: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-info btn-sm rounded-0"
                onClick={() => findEditableData(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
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
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const findEditableData = async (row) => {
    await instance
      .post(
        `CapacityPlanning/get_buyer_wise_capacity_edit/${encodeURIComponent(
          row.id
        )}`
      )
      .then((res) => {
        ResetData();
        if (res.data.res) {
          var Dt = JSON.parse(res.data.res);
          setIsEditing(true);
          setSelectedBuyer({ label: Dt[0].BuyerName, value: Dt[0].BuyerId });
          setSelectedBrand({
            label: Dt[0].BrandName || "All",
            value: Dt[0].BrandId,
          });
          setSelectedSeason({ label: Dt[0].SeasonName, value: Dt[0].SeasonId });
          setFromDate(Dt[0].FromDate);
          setToDate(Dt[0].ToDate);
          setSelectedGmtType({
            label: Dt[0].GmtTypeName || "All",
            value: Dt[0].GmtTypeId,
          });
          setSelectedGmtSubType({
            label: Dt[0].GmtSubTypeName || "All",
            value: Dt[0].GmtSubTypeId,
          });
          setData(Dt);
        } else {
          setIsEditing(false);
        }
      })
      .catch((err) => {
        setIsEditing(false);
      });
  };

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
                instance
                  .post(
                    `CapacityPlanning/capacity_delete/${finaldata.id}/${finaldata.userid}/${finaldata.adloginid}`
                  )
                  .then((res) => {
                    ResetData();
                  })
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
  return (
    <Fragment>
      <ToastLoad />

      <div className="row ">
        <div className="col-md-6">
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-lg-2 text-right">
                <label className="control-label required">Buyer:</label>
              </div>
              <div className="col-lg-4">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      isDisabled={isEditing}
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                        setSelectedSeason({ label: "", value: "" });
                        setSeasonOption([]);
                        setSelectedBrand({ label: "", value: "" });
                        setBrandOption([]);
                        setData([]);
                        loadBrand(e.value);
                        loadSeason(e.value, "0");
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
                {errors.buyer && (
                  <span style={{ color: "hotpink" }}>
                    {errors.buyer.message}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-lg-2 text-right">
                <label className="control-label ">Brand:</label>
              </div>
              <div className="col-lg-4">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      isDisabled={brandOption.length === 0 || isEditing}
                      options={brandOption}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedBrand({
                          label: e.label,
                          value: e.value,
                        });
                        setData([]);
                      }}
                      value={{
                        value: selectedBrand.value,
                        label: selectedBrand.label,
                      }}
                    />
                  )}
                  name="brand"
                  control={control}
                />
                {errors.brand && (
                  <span style={{ color: "hotpink" }}>
                    {errors.brand.message}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-lg-2 text-right">
                <label className="control-label required">Season:</label>
              </div>
              <div className="col-lg-4">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      isDisabled={seasonOption.length === 0 || isEditing}
                      options={seasonOption}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedSeason({
                          label: e.label,
                          value: e.value,
                        });
                        setFromDate(e.label2);
                        setToDate(e.label3);
                        setData([]);
                      }}
                      value={{
                        value: selectedSeason.value,
                        label: selectedSeason.label,
                      }}
                    />
                  )}
                  name="season"
                  control={control}
                />
                {errors.season && (
                  <span style={{ color: "hotpink" }}>
                    {errors.season.message}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-lg-2 text-right">
                <label className="control-label required">Range:</label>
              </div>
              <div className="col-lg-4">
                <input
                  type="month"
                  style={inputStyle}
                  name="fromdate"
                  id="fromdate"
                  value={fromdate || ""}
                  onChange={handelFromDateChange}
                  ref={register}
                  disabled
                  // disabled={isEditing}
                />
                To
                <input
                  type="month"
                  style={inputStyle}
                  name="todate"
                  id="todate"
                  value={todate || ""}
                  onChange={handelToDateChange}
                  ref={register}
                  disabled
                  // disabled={isEditing}
                />
              </div>
            </div>
          </div>

          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-lg-2 text-right">
                <label className="control-label ">Gmt Type:</label>
              </div>
              <div className="col-lg-4">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={gmtTypeOption ? gmtTypeOption : []}
                      isDisabled={gmtTypeOption.length === 0 || isEditing}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedGmtType({
                          label: e.label,
                          value: e.value,
                        });
                        setSelectedGmtSubType({ label: "", value: "" });
                        setGmtSubTypeOptions([]);
                        setData([]);
                        loadGmtTypeSubOptions(e.value);
                      }}
                      value={{
                        value: selectedGmtType.value,
                        label: selectedGmtType.label,
                      }}
                    />
                  )}
                  name="gmtType"
                  control={control}
                />
                {errors.gmtType && (
                  <span style={{ color: "hotpink" }}>
                    {errors.gmtType.message}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="form-horizontal">
            <div className="row form-group">
              <div className="col-lg-2 text-right">
                <label className="control-label ">Gmt Sub Type:</label>
              </div>
              <div className="col-lg-4">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      isDisabled={gmtSubtypeOptions.length === 0 || isEditing}
                      options={gmtSubtypeOptions ? gmtSubtypeOptions : []}
                      onChange={(e) => {
                        onChange(e.label);
                        setSelectedGmtSubType({
                          label: e.label,
                          value: e.value,
                        });
                        setData([]);
                      }}
                      value={{
                        value: selectedGmtSubType.value,
                        label: selectedGmtSubType.label,
                      }}
                    />
                  )}
                  name="gmtSubType"
                  control={control}
                />
                {errors.gmtSubType && (
                  <span style={{ color: "hotpink" }}>
                    {errors.gmtSubType.message}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div style={{ background: "green" }}>
            {data && data.length > 0 ? (
              <DataTable
                style={{ overflow: "auto" }}
                title="Capacity List"
                columns={columns}
                data={data}
                highlightOnHover
                customStyles={customStyles}
                noHeader={true}
              />
            ) : null}
          </div>
        </div>
      </div>
      <div className="row form-group">
        <div className="col-lg-5 ">
          <ul className="list-inline m-0 pull-right">
            <li className="list-inline-item">
              <button
                type="button"
                onClick={findData}
                className="btn btn-info"
                data-toggle="tooltip"
                data-placement="Find"
                title="Find"
              >
                <i className="fa fa-search"> </i> Find
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="button"
                onClick={() => {
                  SearchGrid(1);
                }}
                className="btn btn-primary"
                data-toggle="tooltip"
                data-placement="Search on List"
                title="Search on List"
              >
                <i className="fa fa-search"> </i> Search on List
              </button>
            </li>
          </ul>
        </div>
        <div className="col-lg-5 ">
          <ul className="list-inline m-0 pull-right">
            {data && data.length > 0 ? (
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  onClick={handleSubmitData}
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Submit"
                >
                  <i className="fa fa-floppy-o"></i> Submit
                </button>
              </li>
            ) : null}
            <li className="list-inline-item">
              <button
                type="button"
                onClick={ResetData}
                className="btn btn-danger"
                data-toggle="tooltip"
                data-placement="Reset"
                title="Reset"
              >
                <i className="fa fa-refresh"> </i> Reset
              </button>
            </li>
            <li className="list-inline-item">
              <button
                type="button"
                onClick={backToList}
                className="btn btn-info"
                data-toggle="tooltip"
                data-placement="Back"
                title="Back"
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <DataTable
          title="List"
          columns={columnsGrid}
          data={capacityGridData.items}
          highlightOnHover
          pagination
          paginationServer
          paginationTotalRows={capacityGridData.totalCount}
          paginationPerPage={countPerPage}
          // touchScrollEnabled={true}
          paginationComponentOptions={{
            noRowsPerPage: true,
          }}
          onChangePage={(page) => setPage(page)}
          customStyles={customStyles}
          noHeader={true}
        />
      </div>
    </Fragment>
  );
}

export default BuyerWiseCapacityDeclare;
