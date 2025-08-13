import React, { useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";

export default function NavBar(props) {
  // Registration states
  const [secondform, setsecondform] = useState(false);
  const [emaildata, setemaildata] = useState("");
  const [inputs, setInputs] = useState({});

  // Step 1: Check email
  const matchemail = async (emaildata) => {
    if (emaildata && emaildata.trim() !== "") {
      try {
        const response = await axios.post(
          `http://localhost:8086/api/emp/empByEmail/${emaildata}`
        );
        if (
          response.data.employeeid !== null &&
          response.data.employeeid !== undefined &&
          response.data.employee !== ""
        ) {
          return true;
        } else {
          return false;
        }
      } catch (error) {
        return false;
      }
    }
    return false;
  };

  const firstcheckhandler = async (e) => {
    e.preventDefault();
    const emailExists = await matchemail(emaildata);
    if (emailExists) {
      alert("Email Already Used!!!");
    } else {
      document.getElementById("warningtext").hidden = true;
      document.getElementById("firstregisterform").hidden = true;
      setsecondform(true);
    }
  };

  const registerFirstChange = (e) => {
    setemaildata(e.target.value);
  };

  // Step 2: Save registration
  const registerChangeHandler = (event) => {
    const name = event.target.name;
    let value = event.target.value;
    if (name === "inputDob") {
      if (value.split("-")[0] > 2099) {
        alert("Year should be less than 2099");
        value = "";
      }
    }
    setInputs((values) => ({ ...values, [name]: value }));
    setInputs((values) => ({
      ...values,
      inputEmail: emaildata,
    }));
  };

  const dBRegistrationHandler = (e) => {
    e.preventDefault();

    if (
      !inputs.inputName ||
      !inputs.inputPassword ||
      !inputs.passwordCheck ||
      !inputs.role
    ) {
      alert("Please enter all required fields");
      return;
    }

    if (inputs.inputPassword === inputs.passwordCheck) {
      axios
        .post("http://localhost:8086/api/emp/save", {
          email: inputs.inputEmail,
          employeename: inputs.inputName,
          role: inputs.role,
          password: inputs.inputPassword,
        })
        .then((response) => {
          if (response.status === 200)
            axios
              .post(
                `http://localhost:8086/api/emp/empByEmail/${inputs.inputEmail}`
              )
              .then((response) => {
                var empid = response.data.employeeid;
                axios
                  .post(`http://localhost:8086/api/emp/leave_type/save`, {
                    lvt_id: empid,
                    casual_leave: 14,
                    medical_leave: 14,
                    earned_leave: 14,
                  })
                  .then((response) => {
                    if (response.status === 200) {
                      alert("Registration Successful");
                      window.location.reload();
                    } else
                      alert(
                        "Registration Failed due to " + response.status + " error"
                      );
                  });
              });
        })
        .catch((error) => {
          console.log(error);
          alert("Registration Failed due to " + error + " error");
        });
    } else {
      alert("Passwords Don't Match!!!");
    }
  };

  // Logout
  // const logoutHandler = () => {
  //   window.localStorage.clear();
  //   window.sessionStorage.clear();
  //   window.location.reload();
  // };

  return (
    <>
      <nav className="navbar navbar-expand bg-white">
        <div className="container-fluid">
          <div className="navbar-brand">
            <strong className="text-light"></strong>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarText">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0"></ul>
            {props.name ? (
              <>
              </>
            ) : (
              <>
               
                <span className="navbar-text me-3">
                  <button
                    type="button"
                    className="btn btn-danger"
                    data-bs-toggle="modal"
                    data-bs-target="#registerModal"
                  >
                    Register New User
                  </button>
                </span>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Register Modal */}
      <div
        className="modal fade"
        id="registerModal"
        tabIndex="-1"
        aria-labelledby="registerModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="registerModalLabel">
                Register
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              {!secondform && (
                <form id="firstregisterform" onSubmit={firstcheckhandler}>
                  <div className="mb-3">
                    <label
                      htmlFor="registeremailcheck"
                      className="form-label"
                    >
                      Email address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="registeremailcheck"
                      id="registeremailcheck"
                      onChange={registerFirstChange}
                    />
                    <p
                      className="text-danger"
                      id="warningtext"
                      hidden
                    >
                      Email already used
                    </p>
                  </div>
                </form>
              )}

              {secondform && (
                <form
                  id="secondregistraionform"
                  onSubmit={dBRegistrationHandler}
                  className="mb-3"
                >
                  <div>
                    <label htmlFor="inputEmail" className="form-label">
                      Email address
                    </label>
                    <input
                      type="email"
                      name="inputEmail"
                      className="form-control"
                      value={emaildata}
                      id="inputEmail"
                      disabled
                    />
                  </div>
                  <div>
                    <label htmlFor="inputName" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      name="inputName"
                      className="form-control"
                      id="inputName"
                      onChange={registerChangeHandler}
                    />
                  </div>
                  <div className="mt-2">
                    <label className="form-label">Role</label>
                  </div>
                  <div className="form-check d-flex ms-4 mb-2">
                    <input
                      className="form-check-input"
                      type="radio"
                      id="roleUser"
                      name="role"
                      value="user"
                      onChange={registerChangeHandler}
                    />
                    <label
                      className="form-check-label ps-2"
                      htmlFor="roleUser"
                    >
                      Student
                    </label>
                    <input
                      className="form-check-input ms-3"
                      type="radio"
                      id="roleAdmin"
                      name="role"
                      value="warden"
                      onChange={registerChangeHandler}
                    />
                    <label
                      className="form-check-label ps-2"
                      htmlFor="roleAdmin"
                    >
                      Warden
                    </label>
                  </div>
                  <div>
                    <label
                      htmlFor="inputPassword"
                      className="form-label"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="inputPassword"
                      name="inputPassword"
                      onChange={registerChangeHandler}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="passwordCheck"
                      className="form-label"
                    >
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      name="passwordCheck"
                      id="passwordCheck"
                      onChange={registerChangeHandler}
                    />
                  </div>
                </form>
              )}
            </div>
            <div className="modal-footer py-0 pt-1">
              <button
                type="submit"
                className="btn btn-danger"
                form={!secondform ? "firstregisterform" : "secondregistraionform"}
              >
                {!secondform ? "Check E-Mail" : "Register"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

NavBar.propTypes = {
  name: PropTypes.string.isRequired,
};
