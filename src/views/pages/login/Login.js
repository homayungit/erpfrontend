import React from 'react';
import { useForm} from 'react-hook-form';
import axios from 'axios';
// import '../login/Login.css';
import jwt_decode from "jwt-decode";
import {useHistory} from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CInput,
  CInputGroup,
  CInputGroupPrepend,
  CInputGroupText,
  CRow
} from '@coreui/react'
import CIcon from '@coreui/icons-react';

const Login = () => {
  const schema = yup.object().shape({
    username: yup.string().required(),
    password: yup.string().required(),
  });
const {register,handleSubmit,errors}=useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema)});


const history = useHistory();
const headers = {
    'Content-Type': 'application/json'
};
const onSubmit=async(data)=>{
    const url="https://localhost:44323/api/Login/DoLogin";

    const response=await axios.post(url,data,{headers});
           //console.log(response.data);
    const token=localStorage.setItem('token', response.data.token);
    const get_token=localStorage.getItem('token');    
    
    if(get_token){
        
        history.push('/');   
    }
            
        
        
};
  return (
    <div className="login-box" >
        <div className="login-logo text-center">
            <a href="#" className="text-uppercase">Snowtex Erp</a>
        </div>
        

          <div className="login-box-body" >
          <form  onSubmit={handleSubmit(onSubmit)}>
              <p className="login-box-msg"><strong>Be Happy, Make Happy!</strong></p>
              <div className="form-group has-feedback">
                  <input type="text" className="form-control " name="username" placeholder="User Name" ref={register} />
                  <span className="glyphicon glyphicon-user form-control-feedback"></span>
                  {errors.username?.type=='required' && <span className='text-danger'>User name is required!</span> }
              </div>
              <div className="form-group has-feedback">
                  <input type="password" className="form-control" name="password"  placeholder="Password" ref={register} />
                  <span className="glyphicon glyphicon-lock form-control-feedback"></span>
                  {errors.password?.type=='required' && <span className='text-danger'>Password is required!</span> }
              </div>
              <div className="form-group login-box-footer rap">
                  <button type="submit" className="btn button" >Sign In</button>
              </div>
              <div className="form-group register-span">
                  <a href="#">Sign Up!</a>
              </div>
              </form>
          </div>


    </div>
    
  )
}

export default Login
