import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

const SampleStageExpiryCreate = () => {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [fetchData, setFetchData] = useState({
    listData: [],
    noOFDays: 0,
    buyerOption: [],
    selectedBuyer: {
      label: "",
      value: 0,
    },
    sampleOption: [],
    selectedSample: {
      label: "",
      value: 0,
    },
  });

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) =>
        setFetchData((prev) => ({ ...prev, buyerOption: res.data.res }))
      );
  };

  const loadSampleType = () => {
    instance
      .post("sample/get_sampletype")
      .then((res) =>
        setFetchData((prev) => ({ ...prev, sampleOption: res.data.res }))
      );
  };

  const { register, control, reset } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    loadSampleType();
  }, []);

  const addToListFunc = () => {
    if (
      !fetchData?.selectedBuyer?.value ||
      !fetchData?.selectedSample?.value ||
      !fetchData?.noOFDays
    ) {
      toast.error("Please select Buyer, Sample Stage and enter No of Days !");
      return;
    }

    const newEntry = {
      buyerId: fetchData?.selectedBuyer.value,
      BuyerName: fetchData?.selectedBuyer.label,
      sampleStageId: fetchData?.selectedSample.value,
      SampleType: fetchData?.selectedSample.label,
      noOFDays: Number(fetchData?.noOFDays),
    };

    setFetchData((prev) => {
      const exists = prev.listData?.some(
        (item) =>
          item.buyerId === newEntry.buyerId &&
          item.sampleStageId === newEntry.sampleStageId
      );

      let updatedList;
      if (exists) {
        updatedList = prev.listData;

        toast.info("Already added to list !");
      } else {
        // add new
        updatedList = [...prev.listData, newEntry];
        toast.success("Added to list !");
      }

      return { ...prev, listData: updatedList };
    });

    // reset inputs if needed
    resetForm();
  };

  const removeFromListFunc = (buyerId, sampleStageId) => {
    setFetchData((prev) => {
      const updatedList = prev.listData.filter(
        (item) =>
          !(item.buyerId == buyerId && item.sampleStageId == sampleStageId)
      );
      return { ...prev, listData: updatedList };
    });

    toast.success("Removed from list!");
  };

  const postSaveFunc = async (data) => {
    if (!data || data.length === 0) {
      toast.error("No data to save !");
      return;
    }
    const sampleStageList = await (data &&
      data?.length > 0 &&
      data.map(({ buyerId, sampleStageId, noOFDays }) => ({
        buyerId,
        sampleStageId,
        noOFDays,
      })));

    const masterData = await {
      sampleStageList: JSON.stringify(sampleStageList),
      ...globalValue,
    };

    setIsSubmitDisabled(true);
    await instance
      .post("SampleStageExpiry/CreateSampleStageExpiry", masterData)
      .then((res) => {
        const response = res?.data?.res;
        if (response?.statusCode == 200) {
          toast.success("Data saved successfully!");

          setTimeout(() => {
            setFetchData((prev) => ({ ...prev, listData: [] }));
            backToList();
          }, 1000);
        }
      })
      .catch((error) => {
        toast.error("Failed to save data!");
      })
      .finally(() => {
        setIsSubmitDisabled(false);
      });
  };

  const backToList = () => {
    history.goBack();
    reset();
  };
  const resetForm = () => {
    setFetchData((prev) => ({
      ...prev,
      noOFDays: 0,
      selectedBuyer: {
        label: "",
        value: 0,
      },
      selectedSample: {
        label: "",
        value: 0,
      },
    }));
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "14px",
        paddingLeft: "1px",
        paddinRight: "0px",
      },
    },
    rows: {
      style: {
        minHeight: "38px",
        paddingLeft: "10px",
        paddinRight: "0px",
      },
    },
    headCells: {
      style: {
        paddingLeft: "10px",
        paddinRight: "0px",
        fontSize: "11px",
        fontWeight: "250",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        paddingLeft: "0px",
        paddinRight: "0px",
        fontSize: "12px",
      },
    },
  };

  const columns = [
    {
      name: "Buyer",
      selector: "BuyerName",
      title: "Buyer",
      sortable: true,
      wrap: true,
    },
    {
      name: "Sample Type",
      selector: "SampleType",
      title: "Sample Type",
      sortable: true,
      wrap: true,
    },
    {
      name: "No Of Days",
      selector: "noOFDays",
      title: "No Of Days",
      sortable: true,
      wrap: true,
    },
    {
      name: "Action",
      width: "180px",
      left: true,
      selector: (row) => (
        <ul className="list-inline mb-0" style={{ marginBottom: 0 }}>
          <li className="list-inline-item" style={{ marginRight: "2px" }}>
            <button
              className="btn btn-danger btn-sm px-4 py-1 rounded "
              onClick={() => removeFromListFunc(row.buyerId, row.sampleStageId)}
              type="button"
              title="Delete"
            >
              <i className="fa fa-trash" style={{ fontSize: "30px" }}></i>
            </button>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <Fragment>
      <ToastLoad />
      <div
        className="card-body"
        style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
      >
        <div className="form-row pt-1">
          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label required">Buyer:</label>
              </div>
              <div className="col-md-8 pb-0">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={fetchData.buyerOption}
                      onChange={(e) => {
                        setFetchData((prev) => ({
                          ...prev,
                          selectedBuyer: { label: e.label, value: e.value },
                        }));
                      }}
                      value={{
                        value: fetchData?.selectedBuyer.value,
                        label: fetchData?.selectedBuyer.label,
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
                <label className="control-label required">Sample Stage:</label>
              </div>
              <div className="col-md-8 pb-0">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={fetchData?.sampleOption}
                      onChange={(e) => {
                        setFetchData((prev) => ({
                          ...prev,
                          selectedSample: { label: e.label, value: e.value },
                        }));
                      }}
                      value={{
                        value: fetchData?.selectedSample.value,
                        label: fetchData?.selectedSample.label,
                      }}
                    />
                  )}
                  name="sampleStageId"
                  control={control}
                  ref={register({ required: true })}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-3 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label required">No Of Days:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  type="number"
                  style={inputStyle}
                  name="noOFDays"
                  value={fetchData.noOFDays}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^\d*$/.test(val)) {
                      setFetchData((prev) => ({ ...prev, noOFDays: val }));
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="form-row d-flex justify-content-end mt-2">
          {fetchData.listData && fetchData.listData.length > 0 && (
            <button
              style={{ height: "30px" }}
              className="btn btn-primary text-center"
              onClick={(e) => {
                postSaveFunc(fetchData.listData);
              }}
              disabled={isSubmitDisabled}
            >
              Submit
            </button>
          )}
          <button
            style={{ height: "30px" }}
            className="btn btn-success text-center"
            onClick={(e) => {
              addToListFunc();
            }}
          >
            Add To List
          </button>
          <button
            className="btn btn-danger"
            onClick={resetForm}
            style={{ height: "30px", paddingTop: "5px" }}
          >
            <i className="fa fa-repeat"> </i> Reset
          </button>
          <button
            className="btn btn-info text-center"
            onClick={backToList}
            style={{ height: "30px", paddingTop: "5px" }}
          >
            <i className="fa fa-arrow-left"> </i> Back To List
          </button>
        </div>
      </div>

      <DataTable
        title="Sample Stage Expiry Added List"
        columns={columns}
        data={fetchData.listData}
        highlightOnHover
        customStyles={customStyles}
        noHeader={true}
      />
    </Fragment>
  );
};

export default SampleStageExpiryCreate;

/*

<input
    type="checkbox"
    id="followastechpack"
    style={{height:"28px", width:"20px"}}
    checked={props.followastechpack === 1 ? "checked" : ""}
    disabled={props.followastechpack==1?true:false}
    onChange={ (e)=>{
      debugger
      console.log(props.additionalInfoId)
      if(props.followastechpack== 0){
        props.followastechpack = 1 ;
      }else{
        props.followastechpack = 0 ;
      }
      setAdditionalInformationOption(()=>[...additionalInformationOption])
    } 
    }
  />


*/
