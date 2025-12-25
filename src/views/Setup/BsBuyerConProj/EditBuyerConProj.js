import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Select from "react-select";
import * as Yup from "yup";
import moment from "moment";
import makeAnimated from "react-select/animated";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";

const EditBuyerConProj = (props) => {
  const animatedComponents = makeAnimated();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    buyerName: "",
    sl: "",
    active: "",
  };
  const schema = Yup.object().shape({
    buyerName: Yup.string().required("Buyer Name is required"),
    sl: Yup.string(),
    teamLeader: Yup.string().required("Team Leader is required"),
  });
  const { register, handleSubmit, errors, reset, control } = useForm({
    resolver: yupResolver(schema),
  });
  const [editdata, seteditdata] = useState(initialValue);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyerList, setSelectedBuyerList] = useState([]);
  const [allBuyers, setAllBuyers] = useState("");

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    var val2 = [];
    await instance.post("sample/get_all_buyerlist").then((res) => {
      val2 = res.data.res;
      setBuyerOption(val2);
    });

    await instance
      .post(`BuyerConProj/GetByID/${encodeURIComponent(Id)}`)
      .then((result) => {
        var val = result.data.res;
        if (val.allBuyers) {
          setAllBuyers(val.allBuyers);
          var buyerIds = val?.allBuyers?.split(",").map(Number);
          setSelectedBuyerList(
            val2.filter((item) => buyerIds.includes(parseInt(item.value)))
          );
        }

        seteditdata(val);
      });
  };

  const onSubmit = async (data) => {
    var finaldata = { ...data, allBuyers, ...globalValue };
    console.log(finaldata);
    await instance
      .post("BuyerConProj/CreateUpdate", JSON.stringify(finaldata))
      .then((res) => history.goBack())
      .catch((error) => console.log(error))
      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  return (
    <div>
      {editdata.id > 0 ? (
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div className="row ">
            <input
              type="hidden"
              name="id"
              defaultValue={editdata.id}
              ref={register}
            />

            <div className="col-md-5">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Buyer Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="buyerName"
                      defaultValue={editdata.buyerName}
                      placeholder="Enter Department Name"
                      ref={register}
                    />
                    {errors.buyerName && (
                      <span style={{ color: "hotpink" }}>
                        {errors.buyerName.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-3  control-label ">
                    Related Buyers:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="fabricColorCode"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isMulti
                          isClearable
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={buyerOption || []}
                          value={selectedBuyerList}
                          components={animatedComponents}
                          onChange={(e) => {
                            if (e) {
                              setSelectedBuyerList(e);
                              var buyers = e.map(function (item) {
                                return item["value"];
                              });
                              setAllBuyers(buyers.toString());
                            } else {
                              setSelectedBuyerList([]);
                            }
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    SL:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="number"
                      style={inputStyle}
                      name="sl"
                      defaultValue={editdata.sl || ""}
                      placeholder="Enter Sl."
                      ref={register}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Team Leader:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      defaultValue={editdata.teamLeader || ""}
                      name="teamLeader"
                      placeholder="Enter Team Leader Name"
                      ref={register}
                    />
                    {errors.teamLeader && (
                      <span style={{ color: "hotpink" }}>
                        {errors.teamLeader.message}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row form-group ">
            <div className="col-lg-5">
              <ul className="list-inline m-0  pull-right">
                <li className="list-inline-item">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
                  >
                    <i className="fa fa-floppy-o"></i> Update
                  </button>
                </li>
                <li className="list-inline-item">
                  <button
                    type="button"
                    onClick={backToList}
                    className="btn btn-info"
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </form>
      ) : (
        <LoaderBar />
      )}
    </div>
  );
};

export default EditBuyerConProj;
