import DataTable from "react-data-table-component";

function OverallList({ checkLengthForData, data, setPage, page, columns }) {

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
  const countPerPage = 15;

  return (
    <>
      <div className="card p-0 m-0">
        <div className="card-body pb-0mb-0">
          {checkLengthForData > 0 ? (
            <DataTable
              title={false}
              columns={columns}
              data={data.items}
              highlightOnHover
              pagination
              paginationServer
              paginationTotalRows={data.totalCount}
              paginationPerPage={countPerPage}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
              noHeader={true}
            />
          ) : (
            <div>No data found!</div>
          )}
        </div>
      </div>
    </>
  );
}
export default OverallList;
