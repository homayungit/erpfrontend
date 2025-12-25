import React, { useState } from "react";

const BulkDataToStringFn = (e, fieldName) => {
  debugger;
  return e
    .map(function (val) {
      return val[fieldName];
    })
    .toString();
};

const BulkDataToStringFnStar = (e, fieldName) => {
  debugger;
  if (!e || e.length === 0) return "";
  return e.map((val) => val[fieldName]).join("!");
};

const BulkDataToStringFnLabel = (e, fieldName) => {
  debugger;
  return e
    .map(function (val) {
      return val[fieldName].substring(0, val[fieldName].indexOf("-("));
    })
    .toString();
};

const BulkDataToStringFnLabel1 = (e, fieldName) => {
  debugger;
  return e
    .map(function (label) {
      return label[fieldName].substring(0, label[fieldName].indexOf("-("));
    })
    .toString();
};

const BulkDataToStringFnCustom = (e, fieldName) => {
  debugger;
  var one = [];
  var res = e.map(function (val) {
    return val[fieldName];
  });
  let custom = res;
  res.forEach((element) => {
    one.push(element + "--");
  });
  one.toString();
  console.log(one);
  return one;
};

// const BulkIDToStringFnCustom = (e, fieldName) => {
//   debugger;
//   var one = [];
//   var res = e.map(function (val) {
//     return val[fieldName];
//   });
//   let custom = res;
//   res.forEach((element) => {
//     one.push(element + ",");
//   });
//   one.toString();
//   console.log(one);
//   return one;
// };

const BulkIDToStringFnCustom = (e, fieldName) => {
  const res = e.map(val => val[fieldName]);
  return res.map((x, i) => i === res.length - 1 ? x : x + ",");
};


const reloadPageFn = (pageVal) => {
  const reloadCountVal = localStorage.getItem(pageVal);
  // debugger
  //console.log(reloadCountVal);
  if (reloadCountVal < 1) {
    localStorage.setItem(pageVal, String(reloadCountVal + 1));
    window.location.reload();
  } else {
    localStorage.removeItem(pageVal);
  }
};
const RoundValueFn = (val) => {
  return Math.round(val);
};

const clone = (items) =>
  items.map((item) => (Array.isArray(item) ? clone(item) : item));

//React table column value show hide.
//Implement by mahedi
const ColumnValueShowHide = ({ pValue, InitialShowDigit }) => {
  const [showFull, setShowFull] = useState(false);
  const toggle = () => setShowFull(!showFull);

  if (!pValue) return null;

  const shortText = pValue.substring(0, parseInt(InitialShowDigit));

  return (
    <div>
      <span>{showFull ? pValue : shortText}</span>
      {pValue.length > parseInt(InitialShowDigit) && (
        <button
          type="button"
          onClick={toggle}
          style={{
            border: "none",
            padding: "0px",
            margin: "0px 0px 0px 4px",
            backgroundColor: "transparent",
            color: "#4E71FF",
            borderRadius: "5px",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          {showFull ? "▲" : "▼"}
        </button>
      )}
    </div>
  );
};

export {
  BulkDataToStringFn,
  reloadPageFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
  BulkDataToStringFnLabel,
  clone,
  ColumnValueShowHide,
  BulkDataToStringFnStar,
  BulkIDToStringFnCustom,
};
