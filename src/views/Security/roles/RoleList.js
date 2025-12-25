import React, { useEffect, useState,useContext,Fragment } from 'react';
import DataTable from 'react-data-table-component';
import { useHistory } from 'react-router';
import { confirmAlert } from 'react-confirm-alert';
import { toast } from 'react-toastify';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import ToastLoad from 'src/reusable/ToastLoad';
function RoleList() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();

    const AddNew = () => {
        history.push('/security/role/create-role');
    }


    // // ---------------------------------------

    const [roles, setroles] = useState({});
    const [page, setPage] = useState(1);
    const countPerPage = 15;

    useEffect(() => {
        getroleList();
    }, [page]);
    const getroleList = async () => {

        var data = {
            'skip': ((page - 1) * countPerPage) + 1,
            'take': page * countPerPage,
        };

        // console.log(data)

        await instance.post("Role/GetAll", data).then(res => {
            setroles(res.data.res);
            //  console.log(res.data.res);
        }).catch(err => {
            setroles({});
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
                fontSize: '15px',
                fontWeight: '500',
                textTransform: 'uppercase',
                backgroundColor: '#3c8dbc',
                color: "#FFF"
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
            name:'ID',
            selector: 'id',
            sortable: true,
            hide:2000
            
        },
        {
            name: 'Role Name',
            selector: 'rolename',
            sortable: true
        },
        {
            name: 'Serial NO',
            selector: 'serialno',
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
            right:true,
            selector: row => (
                <div className="pull-right">
                    <ul className="list-inline m-0">
                        <li className="list-inline-item">
                            <button className="btn btn-success btn-sm rounded-0" onClick={() => handleEdit(row)} type="button" data-toggle="tooltip" data-placement="top" title="Edit"><i className="fa fa-edit"></i></button>
                        </li>
                        <li className="list-inline-item">
                            <button className="btn btn-danger btn-sm rounded-0" onClick={() => handleDelete(row)} type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                        </li>
                    </ul>
                </div>
            )
        }
    ];
   
    const handleDelete = row => {
        
        var finaldata={...row,...globalValue}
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
                                instance.post('Role/Delete',JSON.stringify(finaldata))
                                    .then(res =>
                                        getroleList()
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
            pathname: '/security/role/edit-role/' + id,
            state: { detail: row }
        });
    }
   
    return (
        <Fragment>
        <ToastLoad />
        <div className="GridDiv" id="GridDiv">
            <div className="row">
                <div className="col-md-4">
                    <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew} >
                        <i className="fa fa-plus-circle"></i>   Add New
                    </button>
                </div>
                <div className="col-md-8">
                </div>
            </div>
            <br />
            {roles.items
                ? (
                    <DataTable
                        columns={columns}
                        data={roles.items}
                        highlightOnHover
                        pagination
                        paginationServer
                        paginationTotalRows={roles.totalCount}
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

export default RoleList
