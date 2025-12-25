import React, { useState, useEffect, useContext } from 'react'
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import ToastLoad from "src/reusable/ToastLoad";

function BuyerWiseStyleSMV() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const [selectedBuyer, setSelectedBuyer] = useState({ value: 0, label: " All " });

    const [buyerOption, setBuyerOption] = useState();
    const [season, setSeason] = useState(null);

    const inputStyle = {
        width: "100%",
        height: "36px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
    };


    debugger
    useEffect(() => {
        loadBuyerOptions();
    }, []);
    const loadBuyerOptions = () => {
        return instance
            .post("Common/GetDropDownBuyer")
            .then((res) => {
                var data = res.data.res;
                data.unshift({ value: 0, label: " All " });
                setBuyerOption(res.data.res)
                setSelectedBuyer(data[0])
            }
            );
    };


    const { register, reset, control } = useForm(
        {
            mode: "onTouched",
        }
    );

    const resetForm = (e) => {
        setSelectedBuyer({ value: 0, label: " All " });
        setSeason(null);
    };

    const handleChangeBuyer = (value) => {

        var buyer = value;
        instance
            .post(`Common/buyerwiseseason/${
                encodeURIComponent(buyer)}`)
            .then((res) => setSeason(res.data.res));
    };


    debugger
    const handleViews = () => {

        const buyerid = selectedBuyer.value === undefined ? '0' : selectedBuyer.value;
        var Token = localStorage.getItem("token");
        var src = ReportBaseURL + "IE/BuyerWiseStyleSMV/BuyerWiseStyleSMV.aspx?";
        src = src + "tkcnfrce=" + Token + "&id=" + buyerid;

        var iframe =
            '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
            src +
            '" allowfullscreen></iframe>';
        window.open(src, "_blank");
        window.focus();

    };


    return (
        <>

            <ToastLoad />

            <div id="accordion">
                <div className="card">
                    <div>
                        <div className="card-body">
                            <div className="form-row">
                                <div className="form-group col-md-4">
                                    <div className="row">
                                        <div className="col-lg-4 text-right">
                                            <label className="control-label">Buyer:</label>
                                        </div>
                                        <div className="col-lg-6">
                                            <Controller
                                                render={({ onChange, value }) => (
                                                    <Select
                                                        options={buyerOption}
                                                        onChange={(e) => {
                                                            onChange(e.label);
                                                            handleChangeBuyer(e.value);
                                                            setSelectedBuyer({
                                                                label: e.label,
                                                                value: e.value,
                                                            });
                                                        }}
                                                        value={{
                                                            //how to access label here?
                                                            value: selectedBuyer.value,
                                                            label: selectedBuyer.label,
                                                        }}
                                                    // defaultValue={{
                                                    //     //how to access label here?
                                                    //     value: selectedBuyer.value,
                                                    //     label: selectedBuyer.label,
                                                    // }}
                                                    />
                                                )}
                                                name="buyer"
                                                control={control}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group col-md-4">
                                    <div className=" col-lg-12 pull-left">
                                        <ul className="list-inline mb-1 pull-left">

                                            <li className="list-inline-item">

                                                <button
                                                    disabled="" type="submit"
                                                    onClick={() => handleViews()}
                                                    className="btn btn-primary"
                                                    data-placement="top" title="View"
                                                    data-toggle="collapse"
                                                    data-target="#collapseOne"
                                                    aria-expanded="true" aria-controls="collapseOne">
                                                    <i className="fa fa-search"></i>View
                                                </button>

                                            </li>

                                            <li className="list-inline-item">
                                                <button
                                                    type="reset"
                                                    className="btn btn-danger"
                                                    onClick={resetForm}
                                                    data-toggle="tooltip"
                                                    data-placement="Reset"
                                                    title="Reset"
                                                >
                                                    <i className="fa fa-repeat"> </i> Reset
                                                </button>
                                            </li>

                                        </ul>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>
                </div>
            </div>



        </>
    )
}

export default BuyerWiseStyleSMV
