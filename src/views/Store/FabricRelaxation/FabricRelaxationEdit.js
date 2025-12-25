import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";

function FabricRelaxationEdit() {
  const { buyerId, seasonId, buyDate, styleId } = useParams();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const [relaxationData, setRelaxationData] = useState([]);
  const [relaxedData, setRelaxedData] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: 0,
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  useEffect(() => {
    FindData();
  }, []);

  const FindData = async () => {
    if (
      (![1, 64].includes(buyerId) &&
        buyerId !== 0 &&
        1 &&
        seasonId !== 0 &&
        styleId !== 0) ||
      ([1, 64].includes(buyerId) &&
        seasonId !== 0 &&
        buyDate !== 0 &&
        styleId !== 0)
    ) {
      setRelaxationData([]);
      await instance
        .post(
          `Store/get_fabric_relaxation_create_list/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
            buyDate
          )}/${encodeURIComponent(styleId)}`
        )
        .then((res) => {
          var val = JSON.parse(res.data.res);
          if (val) {
            setSelectedBuyer({
              value: val[0].buyerId,
              label: val[0].buyerName,
            });
            setSelectedSeason({
              value: val[0].seasonId,
              label: val[0].seasonName,
            });
            setSelectedBuyDate({
              value: val[0].buyDateShow,
              label: val[0].buyDateShow,
            });
            setSelectedStyle({
              value: val[0].styleId,
              label: val[0].styleName,
            });
            setRelaxationData(val.filter((item) => item.id === 0));
            setRelaxedData(val.filter((item) => item.id > 0));
          } else toast.error("No Data Found !");
        });
    } else {
      toast.error("Required Fields Are Empty !");
    }
  };

  const submit = async () => {
    setIsSubmitDisabled(true);
    var selectedData = [];
    relaxationData.forEach((val) => {
      if (val.selected === 1)
        selectedData.push({
          id: 0,
          ...val,
          ...globalValue,
        });
    });

    if (selectedData.length > 0) {
      await instance
        .post(
          "Store/FabricRelaxationCreateUpdate",
          JSON.stringify(selectedData)
        )
        .then((res) => {
          if (parseInt(res.data) > 0) {
            toast.success("Successfull !");
            resetForm();
            setIsSubmitDisabled(false);
          } else {
            toast.error("Failed To Submit !");
            setIsSubmitDisabled(false);
          }
        })
        .catch((err) => {
          toast.error("Failed To Submit !");
          setIsSubmitDisabled(false);
        });
    } else {
      toast.error("Add Data First !");
      setIsSubmitDisabled(false);
    }
  };

  const resetForm = (e) => {
    FindData();
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      width: "100px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Buyer",
      field: "buyerName",
    },
    {
      title: "Season",
      field: "seasonName",
    },
    {
      title: "Buy Date",
      field: "buyDateShow",
    },
    {
      title: "Style",
      field: "styleName",
    },
    {
      title: "Item",
      field: "itemName",
    },
  ];

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />
      <div className="card mb-2">
        <div
          className="card-body form-row rounded p-0 pt-2 pb-2 rounded"
          style={{ backgroundColor: "#b6e2b6" }}
        >
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required p-0 m-0">Buyer:</label>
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
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required p-0 m-0">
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
                <label
                  className={`col-md-4  control-label p-0 m-0 ${
                    [1, 64].includes(parseInt(buyerId)) ? "required" : ""
                  }`}
                >
                  Buy Date :
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="BuyDate"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        value={{
                          value: selectedBuyDate.value,
                          label: selectedBuyDate.label,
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
                <label className="col-md-4  control-label required p-0 m-0">
                  Style :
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
          <div className="form-group col-md-4">
            <div className="pull-right">
              <button
                className="btn btn-danger rounded m-0 mr-2"
                onClick={resetForm}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
              <button
                onClick={backToList}
                className="btn btn-info rounded m-0 mr-2"
              >
                <i className="fa fa-arrow-left"> </i> Back
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="form-group col-md-12">
        {relaxationData.length > 0 && (
          <div>
            <MaterialTable
              columns={columns}
              data={relaxationData}
              style={{
                overflowY: "hidden",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
              options={{
                exportButton: false,
                exportAllData: true,
                selection: true,
                search: false,
                toolbar: false,
                paging: false,
                headerStyle: {
                  padding: "10px",
                  position: "sticky",
                  top: "0",
                  backgroundColor: "#3c8dbc",
                  overflow: "hidden",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  textAlign: "center",
                  color: "white",
                },
                rowStyle: {
                  transition: "all 300000ms ease 0s",
                  backgroundColor: "white",
                  color: "black",
                  opacity: "6.2 !important",
                },
                cellStyle: {
                  color: "black",
                  height: "15px",
                  padding: "1px",
                  textAlign: "center",
                },
                maxBodyHeight: 400,
                actionsColumnIndex: -1,
                addRowPosition: "last",
              }}
              onSelectionChange={(selectedList) => {
                setRelaxationData(
                  relaxationData.map((item) => {
                    return {
                      ...item,
                      selected: selectedList
                        .map((val) => val.itemId)
                        .includes(item.itemId)
                        ? 1
                        : 0,
                    };
                  })
                );
              }}
            />
            <div className="pull-right m-2">
              <button
                id="Search"
                className="btn btn-success rounded"
                disabled={isSubmitDisabled}
                onClick={() => submit()}
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
      {relaxedData.length > 0 && (
        <div
          style={{
            height: "45px",
            fontSize: "17px",
            fontWeight: "bold",
            paddingLeft: "20px",
            paddingTop: "20px",
          }}
        >
          Already Selected
        </div>
      )}
      <div className="form-group col-md-12">
        {relaxedData.length > 0 && (
          <MaterialTable
            columns={columns}
            data={relaxedData}
            style={{
              overflowY: "hidden",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
            options={{
              exportButton: false,
              exportAllData: true,
              selection: false,
              search: false,
              toolbar: false,
              paging: false,
              headerStyle: {
                padding: "10px",
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                overflow: "hidden",
                fontSize: "11px",
                textTransform: "uppercase",
                textAlign: "center",
                color: "white",
              },
              rowStyle: {
                transition: "all 300000ms ease 0s",
                backgroundColor: "white",
                color: "black",
                opacity: "6.2 !important",
              },
              cellStyle: {
                color: "black",
                height: "15px",
                padding: "1px",
                textAlign: "center",
              },
              maxBodyHeight: 400,
              actionsColumnIndex: -1,
              addRowPosition: "last",
            }}
          />
        )}
      </div>
    </>
  );
}

export default FabricRelaxationEdit;
