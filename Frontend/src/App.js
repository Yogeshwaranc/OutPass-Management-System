import "./App.css";
import NavBar from "./component-class/NavBar";
import BodyHandle from "./component-class/BodyHandle";
import Login from "./component-class/Login";
import Register from "./component-class/Register";
import FrontPageBody from "./component-class/FrontPageBody";
import NavBarBottom from "./component-class/NavBarBottom";
import 'react-toastify/dist/ReactToastify.css';


function App() {

  const isLoggedIn = cookieCheck();
  function cookieCheck() {
    var token= window.sessionStorage.getItem('sessionToken');
    if(token===null||token===undefined||token===""){
      return false;
    }
    else{
      return true;
    }
  }

  if (isLoggedIn) {

    const datain = {
      name: window.localStorage.getItem('name'),
      accessSpecifier: window.localStorage.getItem('accessSpecifier')
    }
    return (
      <>
        <NavBar name={datain.name} />
        <BodyHandle accessSpecifier={datain.accessSpecifier} />
        <NavBarBottom />
      </>
    );
  }
  else {
    return (
      <>
        <NavBar name="" />
        <Login />
        <Register />
        <FrontPageBody />
        <NavBarBottom />
        
      </>
    );
  }
}

export default App;
