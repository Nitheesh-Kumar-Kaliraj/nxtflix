import { useState } from "react";
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loadingStatus, setLoadingStatus] = useState(false);
    const [errorMsg, setErrorMsg] = useState('')
    const navigate = useNavigate();

    const onSuccessLogin = token => {
        Cookies.set('jwt_token', token, {expires: 30})
        navigate('/' , {replace: true})
    }

    const onFailureLogin = message => {
        setErrorMsg(message)
    }

    const onSubmitForm = async event => {
        event.preventDefault();
        setLoadingStatus(true)
        const userDetails = {email, password};
        const option = {
            method: 'POST',
            headers:{
                'Content-Type': "application/json"
            },
            body: JSON.stringify(userDetails)
        }
        const url = 'https://serverless-api-teal.vercel.app/api/auth/signin';
        const response = await fetch(url, option);
        const data = await response.json();
        if (response.ok){
            onSuccessLogin(data.data.token)
            console.log(data.data.token)
        }else{
            onFailureLogin(data.message)
            console.log(data.message)
        }
        setLoadingStatus(false)
    }

    const jwtToken = Cookies.get('jwt_token');
    if (jwtToken){
        return <Navigate to = "/" replace />
    }

    return(
        <div className="login-bg-container">
            <div className="about-app-container">
                <h1 className="login-head">NXTFLIX</h1>
                <p className="login-desc">Unlimited movies, shows and more. Watch anywhere. cancel anytime</p>
            </div>
            <div className="login-container">
                <form onSubmit={onSubmitForm} className="form-container">
                    <h1 className="form-head">Sign In</h1>
                    {errorMsg && <p className="error-msg">{errorMsg}</p>}
                    <label htmlFor="email" className="label">EMAIL</label>
                    <input id="email" type="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder="Enter your email." />
                    <label htmlFor="password" className="label">PASSWORD</label>
                    <input id="password" type="password" value={password} onChange={(e)=> setPassword(e.target.value)} placeholder="Enter your password." />
                    <button type="submit" className="login-button">{loadingStatus ? "Sign In": "Signing In..."}</button>
                </form>
            </div>
        </div>
    )


}


export default Login