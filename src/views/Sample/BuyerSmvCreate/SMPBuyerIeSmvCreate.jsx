import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import { trim } from "lodash";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function SMPBuyerIeSmvCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [smvOperations, setSmvOperations] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [sampleOption, setSampleOption] = useState([]);
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });
  const [StyleTypeOption, setStyleTypeOption] = useState([]);
  const [buyerSeasonStyleListAll, setBuyerSeasonStyleListAll] = useState([]);
  const [buyerSeasonStyleList, setBuyerSeasonStyleList] = useState([]);
  const [pageNo, setPageNo] = useState(0);
  const [pageSize, setpPageSize] = useState(20);
  const [slicedData, setSlicedData] = useState([]);
  const [filters, setFilters] = useState({});
  const [selectedStyleType, setSelectedStyleType] = useState({
    label: "",
    value: 0,
  });

  useEffect(() => {
    loadBuyer();
    loadBuyerSeasonStyleList();
    //loadAllSmvOperations();
  }, []);

  const loadAllSmvOperations = () => {
    instance.post(`sample/get_all_smv_operations`).then((res) => {
      setSmvOperations(res.data.res);
    });
  };

  const loadBuyer = () => {
    instance.post(`sample/get_sampleCommentBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadBrand = (buyerId) => {
    instance
      .post(`sample/get_sampleCommentBrand/${encodeURIComponent(buyerId)}`)
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const loadSeason = (buyerId) => {
    instance
      .post(
        `sample/get_sampleCommentSeason/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, brandId, seasonId) => {
    instance
      .post(
        `sample/get_sampleCommentStyle/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadSampleType = (buyerId, brandId, seasonId, styleId) => {
    instance
      .post(
        `sample/get_sampleCommentSampleType/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        setSampleOption(res.data.res);
      });
  };

  const loadStyleType = () => {
    var buyerId = selectedBuyer.value || "0";
    var brandId = selectedBrand.value || "0";
    var seasonId = selectedSeason.value || "0";
    var styleId = selectedStyle.value || "0";
    var sampleTypeId = selectedSample.value || "0";

    if (
      buyerId !== "0" &&
      seasonId !== "0" &&
      styleId !== "0" &&
      sampleTypeId !== "0"
    ) {
      instance
        .post(
          `sample/get_sample_Comment_StyleType/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(styleId)}/${encodeURIComponent(sampleTypeId)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) setData(result);
          else toast.error("No Data Found !");
        });
    } else {
      toast.error("Fill Required Fields !");
    }
  };

  const loadBuyerSeasonStyleList = () => {
    instance.post(`sample/get_buyer_season_style_list`).then((res) => {
      var data = JSON.parse(res.data.res) || [];
      setBuyerSeasonStyleListAll(data);
      setBuyerSeasonStyleList(data);
      setSlicedData(data.slice(0, pageSize));
    });
  };

  const postAllData = async () => {
    setIsSubmitDisabled(true);
    if (
      data.some((val) =>
        val.operations.some(
          (op) =>
            parseFloat(op.OperationId) === 0 &&
            (parseFloat(op.Smv) === 0 || !op.Smv)
        )
      )
    ) {
      toast.error("Enter Required Fields !");
      return;
    }
    var detailsData = [];
    var SmvMasterId = 0;
    data.forEach((val) =>
      val.operations.forEach((operation) => {
        SmvMasterId = operation.SmvMasterId || 0;
        if (parseFloat(operation.Smv) > 0)
          detailsData.push({
            id: 0,
            styleTypeId: parseInt(val.styleTypeId),
            operationId: parseInt(operation.OperationId),
            smv: parseFloat(operation.Smv),
            version: val.version,
            active: 1,
          });
      })
    );

    var masterData = {
      id: SmvMasterId,
      buyerId: parseInt(selectedBuyer.value),
      brandId: parseInt(selectedBrand.value),
      seasonId: parseInt(selectedSeason.value),
      styleId: parseInt(selectedStyle.value),
      sampleTypeId: parseInt(selectedSample.value),
      active: 1,
      detailsData: detailsData,
      userid: parseInt(globalValue.userid),
      adloginid: globalValue.adloginid,
    };

    if (detailsData.length > 0) {
      await instance
        .post("sample/sample_IE_Buyer_Smv_Create", JSON.stringify(masterData))
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            sendIEdataToHeadOffice(parseInt(res.data.res));
            toast.success("Successful !");
            resetForm();
          } else {
            toast.error("Failed To Submit !");
          }
        })
        .catch((err) => {
          toast.error("Failed To Submit !");
        });
    } else {
      toast.error("Add Data First !");
    }
    setIsSubmitDisabled(false);
  };

  const sendIEdataToHeadOffice = (masterId) => {
    instance
      .post(
        `hoRequisition/get_SOSL_IE_Sample_Data/${encodeURIComponent(masterId)}`
      )
      .then((res) => {});
  };

  const StyleSelect = (rowData) => {
    setSlicedData(
      slicedData.map((val) =>
        val.sl === rowData.sl
          ? { ...val, selected: 1 }
          : { ...val, selected: 0 }
      )
    );
    setBuyerSeasonStyleList(
      buyerSeasonStyleList.map((val) =>
        val.sl === rowData.sl
          ? { ...val, selected: 1 }
          : { ...val, selected: 0 }
      )
    );
    setBuyerSeasonStyleListAll(
      buyerSeasonStyleListAll.map((val) =>
        val.sl === rowData.sl
          ? { ...val, selected: 1 }
          : { ...val, selected: 0 }
      )
    );
    setSelectedBuyer({ label: rowData.BuyerName, value: rowData.BuyerId });
    setSelectedSeason({ label: rowData.SeasonName, value: rowData.SeasonId });
    setSelectedStyle({ label: rowData.StyleName, value: rowData.StyleId });
    setData([]);
    setStyleTypeOption([]);
    loadBrand(rowData.BuyerId);
    loadSampleType(rowData.BuyerId, "0", rowData.SeasonId, rowData.StyleId);
  };

  const columns = [
    {
      title: "Select",
      sortable: true,
      width: "100px",
      render: (rowData) => {
        return (
          <>
            <input
              type="radio"
              value="male"
              style={{ accentColor: "green" }}
              checked={rowData.selected === 1}
              onChange={(e) => StyleSelect(rowData)}
            />
          </>
        );
      },
    },
    {
      title: "Buyer",
      field: "BuyerName",
      sortable: true,
    },
    {
      title: "Season",
      field: "SeasonName",
      sortable: true,
    },
    {
      title: "Style",
      field: "StyleName",
      sortable: true,
    },
  ];

  const customColumns = columns.map((column) => {
    return {
      ...column,
      filterComponent: () =>
        column.field !== "status" && (
          <input
            id={column.field}
            type="text"
            onChange={(e) => {
              FilterFromAll(column.field, e.target.value);
            }}
            value={filters[column.field]}
            style={{
              position: "sticky",
              top: 0,
              width: "60%",
              height: "20px",
              border: "1px solid grey",
              borderRadius: "3px",
              fontSize: "12px",
              padding: "5px",
              boxSizing: "border-box",
            }}
          />
        ),
    };
  });
  const FilterFromAll = (field, value) => {
    const newFilters = { ...filters, [field]: value?.toLowerCase() };
    setFilters(newFilters);

    const newFilteredData = buyerSeasonStyleListAll.filter((item) =>
      Object.entries(newFilters).every(([key, val]) => {
        if (!val) return true;
        const itemVal = (item[key] ?? "").toString().toLowerCase();
        return itemVal.includes(trim(val));
      })
    );
    setPageNo(0);
    setBuyerSeasonStyleList(newFilteredData);
    setSlicedData(newFilteredData.slice(0, pageSize));
    if (field)
      setTimeout(() => {
        document.getElementById(field).focus();
      }, 0);
  };

  const onPagingClick = (from) => {
    var totalPage = Math.ceil(buyerSeasonStyleList.length / pageSize) - 1;
    if (from === "first") {
      setPageNo(0);
      setSlicedData(buyerSeasonStyleList.slice(0, pageSize));
    } else if (from === "back" && pageNo !== 0) {
      setPageNo(pageNo - 1);
      setSlicedData(
        buyerSeasonStyleList.slice(
          (pageNo - 1) * pageSize,
          (pageNo - 1) * pageSize + pageSize
        )
      );
    } else if (from === "next" && totalPage > pageNo) {
      setPageNo(pageNo + 1);
      setSlicedData(
        buyerSeasonStyleList.slice(
          (pageNo + 1) * pageSize,
          (pageNo + 1) * pageSize + pageSize
        )
      );
    } else if (from === "last") {
      setPageNo(totalPage);
      setSlicedData(
        buyerSeasonStyleList.slice(
          totalPage * pageSize,
          totalPage * pageSize + pageSize
        )
      );
    }
  };

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setSampleOption([]);
    setSelectedSample({ label: "", value: "" });
    setData([]);
    setStyleTypeOption([]);
    setSlicedData(slicedData.map((val) => ({ ...val, selected: 0 })));
    setBuyerSeasonStyleListAll(
      buyerSeasonStyleListAll.map((val) => ({ ...val, selected: 0 }))
    );
    setBuyerSeasonStyleList(
      buyerSeasonStyleList.map((val) => ({ ...val, selected: 0 }))
    );
  };

  return (
    <>
      <ToastLoad />
      <>
        <MaterialTable
          title=""
          columns={customColumns}
          data={slicedData}
          icons={tableIcons}
          style={{
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            marginTop: "-15px",
          }}
          options={{
            selection: false,
            showTitle: false,
            toolbar: false,
            search: false,
            paging: false,
            filtering: true,
            hideFilterIcons: true,
            headerStyle: {
              position: "sticky",
              zIndex: 5,
              backgroundColor: "#4c9464ff",
              color: "#fff",
              padding: "3px 0px 3px 0px",
              fontSize: "12px",
              overflow: "hidden",
              textAlign: "center",
            },
            filterCellStyle: {
              position: "sticky",
              top: 22,
              zIndex: 3,
              background: "#ffff",
              padding: "1px",
              textAlign: "center",
            },
            cellStyle: {
              position: "sticky",
              padding: "3px",
              textAlign: "center",
              fontSize: "13px",
            },
            maxBodyHeight: "180px",
            // height: "250px",
            overflowY: "inherit",
            actionsColumnIndex: -1,
            addRowPosition: "first",
          }}
        />
        <div className="col-md-12 row mt-3 mb-3 d-flex justify-content-end">
          <i
            className="fa fa-rotate-right"
            style={{
              cursor: "pointer",
              fontSize: "25px",
              color: "grey",
              marginRight: "25px",
            }}
            onClick={() => {
              FilterFromAll();
            }}
          />
          <i
            className="fa fa-chevron-left"
            style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
            onClick={() => {
              onPagingClick("first");
            }}
          />
          <i
            className="fa fa-chevron-left"
            style={{
              cursor: "pointer",
              fontSize: "25px",
              color: "grey",
              marginRight: "15px",
            }}
            onClick={() => {
              onPagingClick("first");
            }}
          />
          <i
            className="fa fa-chevron-left"
            style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
            onClick={() => {
              onPagingClick("back");
            }}
          />
          <div style={{ marginLeft: "10px", marginRight: "10px" }}>{`${
            buyerSeasonStyleList.length === 0 ? 0 : pageNo * pageSize + 1
          }-${
            buyerSeasonStyleList.length === 0 ? 0 : pageNo * pageSize + pageSize
          } of ${buyerSeasonStyleList.length}`}</div>
          <i
            className="fa fa-chevron-right"
            style={{
              cursor: "pointer",
              fontSize: "25px",
              color: "grey",
              marginRight: "15px",
            }}
            onClick={() => {
              onPagingClick("next");
            }}
          />
          <i
            className="fa fa-chevron-right"
            style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
            onClick={() => {
              onPagingClick("last");
            }}
          />
          <i
            className="fa fa-chevron-right"
            style={{ cursor: "pointer", fontSize: "25px", color: "grey" }}
            onClick={() => {
              onPagingClick("last");
            }}
          />
        </div>
      </>
      <div className="row">
        <div className="row col-md-12 pt-2">
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-lg-3 text-right">
                <label className="control-label required">Buyer:</label>
              </div>
              <div className="col-lg-9">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        onChange(e.label);
                        loadBrand(e.value);
                        loadSeason(e.value);
                        setSelectedBuyer({ label: e.label, value: e.value });
                        setBrandOption([]);
                        setSelectedBrand({ label: "", value: "" });
                        setSeasonOption([]);
                        setSelectedSeason({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: "" });
                        setSampleOption([]);
                        setSelectedSample({ label: "", value: "" });
                        setData([]);
                        setStyleTypeOption([]);
                        setSlicedData(
                          slicedData.map((val) => ({ ...val, selected: 0 }))
                        );
                        setBuyerSeasonStyleListAll(
                          buyerSeasonStyleListAll.map((val) => ({
                            ...val,
                            selected: 0,
                          }))
                        );
                        setBuyerSeasonStyleList(
                          buyerSeasonStyleList.map((val) => ({
                            ...val,
                            selected: 0,
                          }))
                        );
                      }}
                      value={{
                        value: selectedBuyer.value,
                        label: selectedBuyer.label,
                      }}
                      isDisabled={data.length > 0}
                    />
                  )}
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2 pb-0">
            <div className="row p-0">
              <div className="col-md-3 text-right pb-0">
                <label className="control-label">Brand:</label>
              </div>
              <div className="col-md-9 pb-0">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={brandOption}
                      onChange={(e) => {
                        setSelectedBrand({ label: e.label, value: e.value });
                        setSampleOption([]);
                        setSelectedSample({ label: "", value: "" });
                        setData([]);
                        setStyleTypeOption([]);
                        loadSampleType(
                          selectedBuyer.value,
                          e.value,
                          selectedSeason.value,
                          selectedStyle.value
                        );
                      }}
                      value={{
                        value: selectedBrand.value,
                        label: selectedBrand.label,
                      }}
                      isDisabled={data.length > 0}
                    />
                  )}
                  name="brandid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Season:
                </label>
                <div className="col-md-9 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={seasonOption}
                        onChange={(e) => {
                          loadStyle(
                            selectedBuyer.value,
                            selectedBrand.value ? selectedBrand.value : "0",
                            e.value
                          );
                          setSelectedSeason({ label: e.label, value: e.value });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });
                          setSampleOption([]);
                          setSelectedSample({ label: "", value: "" });
                          setData([]);
                          setStyleTypeOption([]);
                          setSlicedData(
                            slicedData.map((val) => ({ ...val, selected: 0 }))
                          );
                          setBuyerSeasonStyleListAll(
                            buyerSeasonStyleListAll.map((val) => ({
                              ...val,
                              selected: 0,
                            }))
                          );
                          setBuyerSeasonStyleList(
                            buyerSeasonStyleList.map((val) => ({
                              ...val,
                              selected: 0,
                            }))
                          );
                        }}
                        value={{
                          value: selectedSeason.value,
                          label: selectedSeason.label,
                        }}
                        isDisabled={data.length > 0}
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
                <label className="col-md-3  control-label required">
                  Style :
                </label>
                <div className="col-md-9">
                  <Controller
                    control={control}
                    name="styleid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={styleOption}
                        onChange={(e) => {
                          loadSampleType(
                            selectedBuyer.value,
                            selectedBrand.value ? selectedBrand.value : "0",
                            selectedSeason.value,
                            e.value
                          );
                          setSelectedStyle({ label: e.label, value: e.value });
                          setSampleOption([]);
                          setSelectedSample({ label: "", value: "" });
                          setData([]);
                          setStyleTypeOption([]);
                          setSlicedData(
                            slicedData.map((val) => ({ ...val, selected: 0 }))
                          );
                          setBuyerSeasonStyleListAll(
                            buyerSeasonStyleListAll.map((val) => ({
                              ...val,
                              selected: 0,
                            }))
                          );
                          setBuyerSeasonStyleList(
                            buyerSeasonStyleList.map((val) => ({
                              ...val,
                              selected: 0,
                            }))
                          );
                        }}
                        value={{
                          value: selectedStyle.value,
                          label: selectedStyle.label,
                        }}
                        isDisabled={data.length > 0}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="row p-0">
              <div className="col-md-3 text-right pb-0">
                <label className="control-label required">Sample Type:</label>
              </div>
              <div className="col-md-9 pb-0">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={sampleOption}
                      onChange={(e) => {
                        setSelectedSample({ label: e.label, value: e.value });
                        setData([]);
                        setStyleTypeOption([]);
                      }}
                      value={{
                        value: selectedSample.value,
                        label: selectedSample.label,
                      }}
                      isDisabled={data.length > 0}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-2 d-flex justify-content-end">
            <div>
              <button className="btn btn-info rounded" onClick={loadStyleType}>
                <i className="fa fa-search" />
              </button>
              <button className="btn btn-danger rounded" onClick={resetForm}>
                <i className="fa fa-repeat" />
              </button>
              <button className="btn btn-primary rounded" onClick={backToList}>
                <i className="fa fa-arrow-left" />
              </button>
            </div>
          </div>
        </div>
        {data.length > 0 && (
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-12">
                {data.map((val) => {
                  return (
                    <div style={{ backgroundColor: "white", marginTop: "5px" }}>
                      <div className="form-row p-2">
                        <div className="form-group row col-md-12 d-flex justify-content-between align-items-center">
                          <h2 className="pl-5">{val.styleTypeName}</h2>
                          <h5>Version : {val.version}</h5>
                        </div>

                        {val.operations.map((operation) => (
                          <div className="form-group col-md-2">
                            <div className="row">
                              <div className="col-lg-7 text-right">
                                <label
                                  className={`control-label ${
                                    operation.OperationId !== 0
                                      ? ""
                                      : "required"
                                  }`}
                                >
                                  {operation.OperationName}:
                                </label>
                              </div>
                              <div className="col-md-5 pb-0">
                                <input
                                  id={
                                    "StyleOption" +
                                    val.styleTypeId +
                                    "Operation" +
                                    operation.OperationId
                                  }
                                  type="number"
                                  style={inputStyle}
                                  value={operation.Smv}
                                  onChange={(e) => {
                                    setData(
                                      data.map((obj) =>
                                        obj.operations
                                          ? {
                                              ...obj,
                                              operations: obj.operations.map(
                                                (inner) =>
                                                  obj.styleTypeId ===
                                                    val.styleTypeId &&
                                                  inner.OperationId ===
                                                    operation.OperationId
                                                    ? {
                                                        ...inner,
                                                        Smv: e.target.value,
                                                      }
                                                    : inner
                                              ),
                                            }
                                          : obj
                                      )
                                    );
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="d-flex justify-content-end mt-4">
              <button
                style={{ borderRadius: "5px" }}
                type="button"
                className="btn btn-success"
                isDisabled={isSubmitDisabled}
                onClick={() => {
                  postAllData();
                }}
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
export default SMPBuyerIeSmvCreate;
