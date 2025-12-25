import React, { lazy,useEffect } from 'react'
import {
  CBadge,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCol,
  CProgress,
  CRow,
  CCallout,
  CCardGroup,
  CCardHeader
} from '@coreui/react'
import {
  CChartBar,
  CChartLine,
  CChartDoughnut,
  CChartRadar,
  CChartPie,
  CChartPolarArea
} from '@coreui/react-chartjs'
import { DocsLink } from 'src/reusable'
import CIcon from '@coreui/icons-react';
import { toast, ToastContainer } from "react-toastify";
import jwt_decode from "jwt-decode";
import MainChartExample from '../charts/MainChartExample.js'
import ChartBarSimple from '../charts/ChartBarSimple.js'

import instance from 'src/axios/axiosHeader.js';
import LoaderBar from 'src/reusable/LoaderBar.js';

const WidgetsDropdown = lazy(() => import('../widgets/WidgetsDropdown.js'))
const DashboardPieChart = lazy(() => import('../widgets/DashboardPieChart.js'))

const WidgetsBrand = lazy(() => import('../widgets/WidgetsBrand.js'))

const Dashboard = () => {
  useEffect(() => {
    
    const token= localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //console.log(decoded);
  var username= decoded.fullname;
  
  function triggerSuccess() {
    toast.success(<div>Welcome  {username}</div>);
  }
  
  triggerSuccess();
  
  }, []);

  
  return (
    <>
    <ToastContainer
      position="top-right"
      hideProgressBar={false}
      newestOnTop={true}
      closeOnClick={false}
      draggable={false}
      rtl={false}
      autoClose={1000}
    />
      <WidgetsDropdown /> 
      <DashboardPieChart />
      
      
    </>
  )
}

export default Dashboard
