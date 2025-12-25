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

function WarehouseLocationEdit() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    informationname: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });

  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState();
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const loadItemGroupOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
  };

  const loadItemCategoryOptions = (groupId) => {
    //debugger
    instance.post(`Common/GetDropDownItemCategory/${encodeURIComponent(groupId)}`).then((res) => {
      setItemCategoryData(res.data.res);
      // console.log(res.data.res);
    });
  };

  useEffect(() => {
    GetByID();
    loadItemGroupOptions();
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  function onChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    // setcheckbox(e.target.checked);
  }

  const handelChangeBuyer = (buyerid, style) => {
    instance
      .post(`Grn/get_style_by_buyerid/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(style)}`)
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const GetByID = async () => {
    const result = await instance.post(`Item/get_item_by_id/${encodeURIComponent(Id)}`);
    // console.log(result);
    seteditdata(result.data);
    setSelectedItemGroup({
      label: result.data.itemgroupname,
      value: result.data.itemgroupid,
    });
    loadItemCategoryOptions(result.data.itemgroupid);
    setSelectedItemCategory({
      label: result.data.itemcategoryname,
      value: result.data.itemcategoryid,
    });
    setSelectedBuyer({ label: result.data.buyer, value: result.data.buyerid });
    setSelectedStyle({ label: result.data.style, value: result.data.styleId });
    handelChangeBuyer(result.data.buyerid, "0");
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    itemcategoryid: Yup.string(),
    itemgroupid: Yup.string(),
    itemname: Yup.string().required("Item name is required"),
    stcode: Yup.string(),
    hscode: Yup.string(),
    bitemcode: Yup.string(), //.required("PDM / Item Code  is required"),
    remarks: Yup.string(),
    fabricModel: Yup.string(),
    r3Code: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    debugger;
    data.active = 1;
    data.ssogno = 0;
    data.itemcategoryid = selectedItemCategory.value;
    data.itemgroupid = selectedItemGroup.value;
    data.buyerid = selectedBuyer.value;
    data.styleId = selectedStyle.value == "" ? 0 : selectedStyle.value;
    var fdata = { ...data, ...globalValue };
    //console.log(fdata);
    await instance
      .post("Item/AddUpdateItem", JSON.stringify(fdata))
      .then((res) => {
        //console.log(res);

        res.data == "Updated"
          ? toast.success(res.data)
          : toast.warning(res.data);

        backToList();
      })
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
                <div className="form-group">
                  <div className="row">
                    <div className="col-md-5 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-md-7">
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
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <div className="row">
                    <div className="col-md-5 text-right">
                      <label className="control-label">Style:</label>
                    </div>
                    <div className="col-md-7">
                      <Controller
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
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                        name="styleid"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-5  control-label required">
                    Item Group
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="itemgroupid"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          // cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          //  getOptionLabel={(e) => e.label}
                          //  getOptionValue={(e) => e.value}
                          options={itemGroupData ? itemGroupData : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              setSelectedItemGroup({
                                label: val.label,
                                value: val.value,
                              }),
                              loadItemCategoryOptions(val.value)
                            );
                          }}
                          value={{
                            label: selectedItemGroup.label
                              ? selectedItemGroup.label
                              : "",
                            value: selectedItemGroup.value
                              ? selectedItemGroup.value
                              : "",
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-5  control-label required">
                    Item Category
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="itemcategoryid"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          // cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          // getOptionLabel={(e) => e.label}
                          //  getOptionValue={(e) => e.value}
                          options={itemCategoryData ? itemCategoryData : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              setSelectedItemCategory({
                                label: val.label,
                                value: val.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedItemCategory.label
                              ? selectedItemCategory.label
                              : "",
                            value: selectedItemCategory.value
                              ? selectedItemCategory.value
                              : "",
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-5  control-label required">
                    Item Name:
                  </label>
                  <div className="col-md-7 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="itemname"
                      placeholder="Enter Item Name"
                      defaultValue={editdata.itemname}
                      ref={register}
                    />
                    {errors.itemname && (
                      <span style={{ color: "hotpink" }}>
                        {errors.itemname.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-5  control-label">ST Code:</label>
                  <div className="col-md-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="stcode"
                      placeholder="Enter ST Code"
                      defaultValue={editdata.stcode}
                      ref={register}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-5  control-label">HS Code:</label>
                  <div className="col-md-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="hscode"
                      placeholder="Enter HS Code"
                      defaultValue={editdata.hscode}
                      ref={register}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-5  control-label">
                    PDM / Item Code :
                  </label>
                  <div className="col-md-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="bitemcode"
                      placeholder="Enter PDM / Item Code"
                      defaultValue={editdata.bitemcode}
                      ref={register}
                    />
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-5  control-label">
                    Fabric Model :
                  </label>
                  <div className="col-md-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="fabricModel"
                      defaultValue={editdata.fabricModel}
                      placeholder="Model"
                      ref={register}
                    />
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-5  control-label">R3 Code :</label>
                  <div className="col-md-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="r3Code"
                      placeholder="R3 Code"
                      defaultValue={editdata.r3Code}
                      ref={register}
                    />
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-5  control-label">
                    Description:
                  </label>
                  <div className="col-md-7 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="remarks"
                      placeholder="Enter Remarks"
                      defaultValue={editdata.remarks}
                      ref={register}
                    />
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
}

export default WarehouseLocationEdit;
