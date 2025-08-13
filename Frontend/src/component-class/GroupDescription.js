import React from "react";
import avatar from "../assets/avatar.png";

export default function GroupDescription() {
  return (
    <>
      <div className="mt-5" style={{ width: "100%" }}>

        {/* Row 2 */}
        <div className="d-flex mt-2">
          {/* Gowtham */}
          <div className="flex-fill">
            <div className="flex-fill d-flex flex-column">
              <div className="d-flex justify-content-center">
                <img
                  className="img-thumbnail mt-5 rounded-circle"
                  style={{ width: 100 }}
                  src={avatar}
                  alt="logo"
                />
              </div>
              <div className="d-flex justify-content-center">
                <p className="display-6">GOWTHAM</p>
              </div>
              <div className="d-flex justify-content-center">
                <p className="lead">Back-End Developer, API Development</p>
              </div>
            </div>
          </div>

          {/* Yogeshwaran */}
          <div className="flex-fill">
            <div className="flex-fill d-flex flex-column">
              <div className="d-flex justify-content-center">
                <img
                  className="img-thumbnail mt-5 rounded-circle"
                  style={{ width: 100 }}
                  src={avatar}
                  alt="logo"
                />
              </div>
              <div className="d-flex justify-content-center">
                <p className="display-6">YOGESHWARAN</p>
              </div>
              <div className="d-flex justify-content-center">
                <p className="lead">Front-End Developer, UI/UX Design</p>
              </div>
            </div>
          </div>

          {/* Subaksha */}
          <div className="flex-fill">
            <div className="flex-fill d-flex flex-column">
              <div className="d-flex justify-content-center">
                <img
                  className="img-thumbnail mt-5 rounded-circle"
                  style={{ width: 100 }}
                  src={avatar}
                  alt="logo"
                />
              </div>
              <div className="d-flex justify-content-center">
                <p className="display-6">SUBAKSHA</p>
              </div>
              <div className="d-flex justify-content-center">
                <p className="lead">Database Administrator, Data Security</p>
              </div>
            </div>
          </div>

          {/* Original TRINISHA */}
          <div className="flex-fill">
            <div className="flex-fill d-flex flex-column">
              <div className="d-flex justify-content-center">
                <img
                  className="img-thumbnail mt-5 rounded-circle"
                  style={{ width: 100 }}
                  src={avatar}
                  alt="logo"
                />
              </div>
              <div className="d-flex justify-content-center">
                <p className="display-6">PRAVEEM KUMAR</p>
              </div>
              <div className="d-flex justify-content-center">
                <p className="lead">AXIOS Implementation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
