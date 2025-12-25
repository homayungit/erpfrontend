import React from 'react';
import {Route,Redirect} from 'react-router-dom'
function ProtectedRoute({component:Component,...rest}) {
    // Containers
const TheLayout = React.lazy(() => import('./containers/TheLayout'));
    return (
        <Route {...rest} render={props => (
            localStorage.getItem('token')
                ? <TheLayout {...props} />
                : <Redirect to={{ pathname: '/login', state: { from: props.location } }} />
        )} />
    )
}

export default ProtectedRoute;
