import React, { useState, useEffect, useContext } from "react";
import DataTable from "react-data-table-component";
import ReportBaseURL from "src/axios/ReportUrl";
import { useHistory } from "react-router";
import { confirmAlert } from "react-confirm-alert";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import LoaderBar from "src/reusable/LoaderBar";

const inputStyle = {
  width: "100%",
  height: "22px",
  border: "1px solid #ced4da",
  borderRadius: "0.25rem",
  color: "black",
  backgroundColor: "white",
  fontSize: "10px",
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


function Style() {
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  // const [page, setPage] = useState(1);
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const countPerPage = 15;
  const [data, setData] = useState("");
  const [page, setPage] = useState(1);
  const [searchValue, setSearchValue] = useState(null);

  useEffect(() => {

    getStyleList(page, 0);
  }, [page]);

  const getStyleList = async (page, search) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    var param1 = search ? search.trim() : 0;
    await instance
      .post("StyleItem/GET_IE_STYLE_GRID/?param1=" + param1, data)
      .then((res) => {
        if (page === 1 && search !== 0) setData("");
        setData(res.data.res);
      })
      .catch((err) => {
        setData("");
      });
  };



  const columns = [
    {
      name: "Contructual Buyer",
      selector: "contructualBuyer",
      sortable: true,
    },
    {
      name: "BuyerName",
      selector: "buyername",
      sortable: true,
    },
    {
      name: "Brand",
      selector: "brandName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Year",
      selector: "year",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season",
      selector: "mainSeasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Factory Season",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "stylename",
      sortable: true,
      wrap: true,
    },
    {
      name: "Article Name",
      selector: "articlename",
      sortable: true,
      wrap: true,
    },
    {
      name: "Action",
      right: true,
      wrap: true,
      //   grow: 3,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm "
                onClick={() => handleEdit(row)}
                type="button"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const handleEdit = (row) => {
    const id = row.id;
    const win = window.open(
      "/#/ie/stylemanagement/edit-stylemanagement/" + row.id,
      "_blank"
    );
    win.focus();
  };

  return (
    <>
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-10 offset-sm-2 ">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item">
                <label>Style Name:</label>
              </li>
              <li className="list-inline-item">
                <input
                  type="text"
                  className="form-control p-4"
                  style={inputStyle}
                  id="search"
                  name="Search"
                  placeholder="Search  here...!!!"
                  value={searchValue}
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                  }}
                />
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={() => {
                    getStyleList(1, searchValue);
                  }}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-search"></i>
                </button>
              </li>
            </ul>
          </div>
          <div className="col-md-2"></div>
        </div>
        {!data ? <LoaderBar /> : data.totalCount < 1 ? <div>No data found!</div> : (
          <DataTable
            title="GMT.Type"
            columns={columns}
            data={data.items}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={data.totalCount}
            paginationPerPage={countPerPage}
            // touchScrollEnabled={true}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
          />
        )}
      </div>
    </>
  );
}
export default Style;
