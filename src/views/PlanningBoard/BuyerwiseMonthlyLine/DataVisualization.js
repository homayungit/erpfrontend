import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';

const DataVisualization = ({ index, data, handleChange }) => {
  return (
    <div className="row mb-2">
      <div className="col-md-1">{data.line}</div>
      <div className="col-md-2">
        <input
          type="text"
          name="buyer"
          value={data.buyer}
          onChange={(e) => handleChange(index, e)}
          className="form-control"
        />
      </div>
      <div className="col-md-2">
        <input
          type="text"
          name="style"
          value={data.style}
          onChange={(e) => handleChange(index, e)}
          className="form-control"
        />
      </div>
      <div className="col-md-2">
        <input
          type="date"
          name="layoutDate"
          value={data.layoutDate}
          onChange={(e) => handleChange(index, e)}
          className="form-control"
        />
      </div>
      <div className="col-md-2">
        <input
          type="date"
          name="startDate"
          value={data.startDate}
          onChange={(e) => handleChange(index, e)}
          className="form-control"
        />
      </div>
      <div className="col-md-2">
        <input
          type="date"
          name="endDate"
          value={data.endDate}
          onChange={(e) => handleChange(index, e)}
          className="form-control"
        />
      </div>
      <div className="col-md-1">
        <input
          type="number"
          name="qty"
          value={data.qty}
          onChange={(e) => handleChange(index, e)}
          className="form-control"
        />
      </div>
    </div>
  );
};

export default DataVisualization;
