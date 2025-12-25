import React, { useEffect, useState, useContext, Fragment } from 'react';
import DataTable from 'react-data-table-component';
import "react-toastify/dist/ReactToastify.css";
import 'font-awesome/css/font-awesome.min.css';
import { useHistory } from 'react-router';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import { confirmAlert } from 'react-confirm-alert';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import $ from "jquery";

function DestinationCountryList() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();

    const AddNew = () => {
        history.push('/setup/destinationcountry/create-destinationcountry');
    }


    // // ---------------------------------------
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem" };


    const [destinationcountry, setdestinationcountry] = useState({});
    const [page, setPage] = useState(1);
    const countPerPage = 15;

    const Search = (e) => {
        var param = $('#search').val() === undefined ? 0 : $('#search').val();
        e.preventDefault();
        var data = {
            'skip': ((page - 1) * countPerPage) + 1,
            'take': page * countPerPage,
        };

        //console.log(param)

        instance.post('DestinationCountry/GetAll/?param1=' + param, data).then(res => {
            setdestinationcountry(res.data.res);
            //  console.log(res.data.res);
        }).catch(err => {
            setdestinationcountry({});
        })
    }

    const [isdeletePermit,setIsdeletePermit] =useState(null);
    useEffect(() => {
        getdestinationCountryList();
GetUserDeletepermission();

    }, [page]);



const GetUserDeletepermission = async () => {
debugger;
setIsdeletePermit(null);

var url=(window.location.href).split("#")[1];

var data={
   id: globalValue.userid,
   menujson:url
}
await instance
.post(
 "Common/get_user_delete_permission",
 JSON.stringify(data) 
)
.then((res) => {
if(res.data.res==="false"){
setIsdeletePermit(false);
}else{
setIsdeletePermit(true);
}

})
.catch((err) => {
setIsdeletePermit(null);
console.log(err)
});

};

    
    const getdestinationCountryList = async () => {

        var data = {
            'skip': ((page - 1) * countPerPage) + 1,
            'take': page * countPerPage,
        };

        // console.log(data)

        await instance.post("DestinationCountry/GetAll", data).then(res => {
            setdestinationcountry(res.data.res);
            //  console.log(res.data.res);
        }).catch(err => {
            setdestinationcountry({});
        })
    }
    const customStyles = {
        title: {
            style: {
                fontSize: '15px',
            }
        },
        rows: {
            style: {
                minHeight: '20px', // override the row height
            }
        },
        headCells: {
            style: {
                //fontSize: "10px",
                fontSize: "12px",
                fontWeight: "300",
                textTransform: "uppercase",
                backgroundColor: "#3c8dbc",
                color: "#FFF",
                // paddingLeft: '0 8px'
            },
        },
        cells: {
            style: {
                fontSize: '13px',
                //paddingLeft: '0 8px',
            },
        },
    };

    // ---------------------------------------

    const columns = [

        {
            name: 'ID',
            selector: 'id',
            sortable: true,
            hide: 2000

        },
        {
            name: 'DestinationCountry Name',
            selector: 'destinationcountryname',
            sortable: true
        },
        {
            name: 'Address',
            selector: 'address',
            sortable: true
        },
        {
            name: 'Remarks',
            selector: 'remarks',
            sortable: true
        },
        {
            name: 'Action',
            width: '20',
            right: true,
            selector: row => (
                <div className="pull-right">
                    <ul className="list-inline m-0">
                        <li className="list-inline-item">
                            <button className="btn btn-success btn-sm rounded-0" onClick={() => handleEdit(row)} type="button" data-toggle="tooltip" data-placement="top" title="Edit"><i className="fa fa-edit"></i></button>
                        </li>
                        <li className="list-inline-item">
                        {isdeletePermit===true && (
                            <button className="btn btn-danger btn-sm rounded-0" onClick={() => handleDelete(row)} type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                            )}
                        </li>
                    </ul>
                </div>
            )
        }
    ];

    const handleDelete = row => {

        var finaldata = { ...row, ...globalValue }
        confirmAlert({
            customUI: ({ onClose }) => {
                return (
                    <div className='alert alert-success'>
                        <h1>Are you sure?</h1>
                        <p>You want to delete this record?</p>
                        <button className="btn btn-danger" onClick={onClose}>No</button>
                        {' '}
                        {' '}
                        <button className="btn btn-success"
                            onClick={() => {
                                instance.post('Destinationcountry/Delete', JSON.stringify(finaldata))
                                    .then(res =>
                                        getdestinationCountryList()
                                    )
                                    .catch(error => console.log(error))
                                    .finally(toast.success("SuccessFully Deleted"));
                                onClose();
                            }}
                        >
                            Yes, Delete it!
                        </button>
                    </div>
                );
            }
        });

    }
    const handleEdit = row => {
        const id = row.id
        history.push({
            pathname: '/setup/destinationcountry/edit-destinationcountry/' + id
        });
    }
    return (
        <Fragment>
            <ToastLoad />
            <div className="GridDiv" id="GridDiv">
                <div className="row">
                    <div className="col-md-2">
                        <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew} >
                            <i className="fa fa-plus-circle"></i>   Add New
                        </button>
                    </div>
                    <div className="col-md-8 offset-sm-2 ">
                        <ul className="list-inline m-0 float-right" >
                            <li className="list-inline-item">
                                <label >DestinationCountry Name</label>
                            </li>
                            <li className="list-inline-item">
                                <input type="text" className="form-control p-4" style={inputStyle} id="search" name="Search" placeholder="Search  here...!!!" />
                            </li>
                            <li className="list-inline-item ">
                                <button type="button" className="btn btn-info" onClick={Search} data-toggle="tooltip" data-placement="Search" title="Search" ><i className="fa fa-search"></i></button>
                            </li>
                        </ul>
                    </div>
                    <div className="col-md-2"></div>
                </div>
                <br />
                {destinationcountry.items
                    ? (
                        <DataTable
                            title="DestinationPort List"
                            columns={columns}
                            data={destinationcountry.items}
                            highlightOnHover
                            pagination
                            paginationServer
                            paginationTotalRows={destinationcountry.totalCount}
                            paginationPerPage={countPerPage}
                            // touchScrollEnabled={true}
                            paginationComponentOptions={{
                                noRowsPerPage: true
                            }}
                            onChangePage={page => setPage(page)}
                            customStyles={customStyles}
                            noHeader={true}
                        />


                    ) :
                    (
                        <LoaderBar />
                    )
                }
                <br />
            </div>

        </Fragment>
    )
}

export default DestinationCountryList
