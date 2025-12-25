import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";

function SizeTable({ setSizeData, sizeData, sizeGroupAndMoqList, isDisabled }) {
  const [sizeGroupList, setSizeGroupList] = useState([...sizeGroupAndMoqList]);
  const [selectedSizeGroup, setSelectedSizeGroup] = useState({
    label: "",
    value: 0,
  });

  const inputStyle = {
    width: "100%",
    height: "22px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "10px",
    fontWeight: "bold",
  };

  const customDropdownStyles = {
    control: (provided) => ({
      ...provided,
      paddingTop: "0px",
      minHeight: "25px",
      maxHeight: "25px",
      fontSize: "10px",
      padding: "0px",
      lineHeight: "12px",
    }),
    indicatorsContainer: (provided) => ({
      ...provided,
      height: "5px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      height: "8px",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      height: "5px",
    }),
    menu: (provided) => ({
      ...provided,
      // maxHeight: "200px",
      fontSize: "12px",
      overflowY: "auto",
      zIndex: 9999,
    }),
  };
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  // useEffect(() => {
  //   loadSizeGroup();
  // }, []);

  // const loadSizeGroup = () => {
  //   instance.post(`MerchantConsumption/get_sizeGroupList`).then((res) => {
  //     debugger;
  //     let result = res.data.res;
  //     setSizeGroupList(result);
  //   });
  // };

  const sumOfRatio = (moq, szGrpid) => {
    var result = [];
    sizeData.reduce(function (res, value) {
      if (!res[value.sizeGroupId]) {
        res[value.sizeGroupId] = { sizeGroupId: value.sizeGroupId, ratio: 0 };
        result.push(res[value.sizeGroupId]);
      }
      res[value.sizeGroupId].ratio += value.ratio;
      return res;
    }, {});

    console.log(result);
    console.log(sizeData);

    sizeData.forEach((element) => {
      result.forEach((rs) => {
        if (
          element.sizeGroupId == rs.sizeGroupId &&
          element.sizeGroupId == szGrpid &&
          rs.ratio > 0
        ) {
          element.Qty = Math.ceil((moq / rs.ratio) * element.ratio);
        }
      });
    });
    setSizeData((sizeData) => [...sizeData]);
    // return sizeData.reduce((accumulator, currentValue) => {
    //   if(id == currentValue.sizeGroupId){
    //     return accumulator + parseInt(currentValue.ratio);
    //   }
    // }, 0);

    // return sizeData.reduce((accumulator, currentValue) => {

    //   sizeData.forEach(element => {
    //   if(element.sizeGroupId == currentValue.sizeGroupId){
    //     return accumulator + parseInt(currentValue.ratio);
    //   }
    // });

    // }, 0);
  };

  const sumOfRatio1 = (id) => {
    debugger;
    return sizeData.reduce((accumulator, currentValue) => {
      if (id == currentValue.sizeGroupId) {
        return accumulator + parseInt(currentValue.ratio);
      }
    }, 0);

    // return sizeData.reduce((accumulator, currentValue) => {

    //   sizeData.forEach(element => {
    //   if(element.sizeGroupId == currentValue.sizeGroupId){
    //     return accumulator + parseInt(currentValue.ratio);
    //   }
    // });

    // }, 0);
  };

  return (
    <>
      <div className="card p-0 m-0">
        <div className="card-body pb-0mb-0">
          <div className="form-row">
            {sizeData.length > 0 && (
              <table className="table table-bordered border">
                <thead className="thead  table-primary">
                  <tr>
                    <th scope="col" className="text-center align-items-center">
                      Is Base
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <th
                          scope="col"
                          className="text-center align-items-center"
                        >
                          <div className="d-flex justify-content-around">
                            <span className="d-flex justify-content-around align-items-center">
                              <input
                                disabled={isDisabled === true ? true : false}
                                className="ml-2"
                                type="checkbox"
                                id={`isBaseSize${i}`}
                                name="isBaseSize"
                                value="isBaseSize"
                                checked={size.isBaseSize === 0 ? false : true}
                                onChange={(e) => {
                                  debugger;
                                  if (e.target.checked) {
                                    sizeData.map((sz) => {
                                      // && sz.sizeGroupId !=1
                                      if (
                                        sz.sizeGroupId ==
                                        sizeData[i].sizeGroupId
                                      ) {
                                        sz.isBaseSize = 0;
                                      }
                                    });
                                    sizeData[i].isBaseSize = 1;
                                    setSizeData((sizeData) => [...sizeData]);
                                  }
                                }}
                              />
                            </span>
                            {/* <span>{size.SizeName} </span> */}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <thead className="thead-light">
                  <tr>
                    <th scope="col" className="text-center align-items-center">
                      Size Group
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <th
                          scope="col"
                          className="text-center align-items-center"
                        >
                          <div
                            className="d-flex justify-content-around"
                            style={{ fontWeight: "bold" }}
                          >
                            {/* <span style={{ fontWeight: "bold" }}>
                              {size.SizeName}{" "}
                            </span> */}

                            <div className="col-md-12 pb-0">
                              <Controller
                                render={({ onChange, value }) => (
                                  <Select
                                    // styles={customDropdownStyles}
                                    isDisabled={
                                      isDisabled === true ? true : false
                                    }
                                    options={size.sizegroupList}
                                    onChange={(e) => {
                                      size.sizeGroupId = e.value;
                                      size.sizeGroup = e.label;

                                      if (sizeData[i].ratio) {
                                        size.sizegroupList.map((szGrp) => {
                                          if (
                                            sizeData[i].sizeGroupId ===
                                            szGrp.value
                                          ) {
                                            sumOfRatio(
                                              parseInt(szGrp.moq),
                                              e.value
                                            );
                                          }
                                        });
                                      }
                                    }}
                                    defaultValue={{
                                      value: size.sizeGroupId,
                                      label: size.sizeGroup,
                                    }}
                                  />
                                )}
                                name="buyerid"
                                control={control}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <thead className="thead-light">
                  <tr>
                    <th scope="col" className="text-center align-items-center">
                      Size
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <th
                          scope="col"
                          className="text-center align-items-center"
                        >
                          <div
                            className="d-flex justify-content-around"
                            style={{ fontWeight: "bold" }}
                          >
                            <span style={{ fontWeight: "bold" }}>
                              {size.SizeName}{" "}
                            </span>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="p-1 m-1">
                  <tr className="p-1 m-1">
                    <th
                      scope="row"
                      className="p-1 m-1 text-center align-items-center"
                    >
                      Ratio
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <td scope="col" className="p-1 m-1 text-center">
                          <input
                            disabled={isDisabled === true ? true : false}
                            className="text-center"
                            autoComplete="off"
                            type="number"
                            style={inputStyle}
                            name="ratio"
                            id={`ratio${i}`}
                            // value={size.ratio || ""}
                            defaultValue={size.ratio || ""}
                            onChange={(e) => {
                              let value = e.target.value;
                              if (
                                value === "" ||
                                value === NaN ||
                                value === null
                              ) {
                                sizeData[i].ratio = 0;
                              } else {
                                sizeData[i].ratio = parseInt(e.target.value);
                                debugger;
                                size.sizegroupList.map((szGrp) => {
                                  if (sizeData[i].sizeGroupId === szGrp.value) {
                                    sumOfRatio(
                                      //parseInt(size.moq),
                                      parseInt(szGrp.moq),
                                      //size.sizeGroupId
                                      szGrp.value
                                    );
                                  }
                                });

                                // sizeData[i].Qty = Math.ceil(
                                //   (parseInt(minimumOrderQty) * parseInt(e.target.value)) /
                                //     sumOfRatio(parseInt(minimumOrderQty),size.sizeGroupId)
                                // );
                              }
                              setSizeData((sizeData) => [...sizeData]);
                            }}
                          />
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="table-info">
                    <th
                      scope="row"
                      className="p-1 m-1 text-center  align-items-center"
                    >
                      Qty
                    </th>
                    {sizeData?.map((size, i) => {
                    
                      return (
                        <td scope="col" className="p-1 m-1 text-center">
                          <input
                            disabled
                            className="text-center"
                            autoComplete="off"
                            type="number"
                            style={inputStyle}
                            name="orderQty"
                            id={`orderQty${i}`}
                            value={size.Qty}
                            // defaultValue={size.Qty}
                            // value={
                            //   (size.Qty = Math.ceil(
                            //     (minimumOrderQty * parseInt(size.ratio)) /
                            //       sumOfRatio(1)
                            //   ))
                            // }
                            // defaultValue={
                            //   (size.Qty = Math.ceil(
                            //     (minimumOrderQty * parseInt(size.ratio)) /
                            //       sumOfRatio(1)
                            //   ))
                            // }
                            // onChange={(e) => {
                            //   sizeData[i].Qty = parseInt(e.target.value);
                            //   setSizeData((sizeData) => [...sizeData]);
                            // }}
                          />
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default SizeTable;
