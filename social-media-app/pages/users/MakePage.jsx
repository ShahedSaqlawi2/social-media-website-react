import React from "react";

function MakePage() {
  return (
    <>
      <div className="card postCard d-flex flex-column gap-3">
        <div className="d-flex align-items-center gap-3">
          <div className="purbleBox">
            <i className="fa-solid fa-plus"></i>
          </div>
          <h4>Create pages & groups </h4>
        </div>
        <div className="text-center">
          <h5>you dont have any pages or groups</h5>
        </div>
      </div>
    </>
  );
}

export default MakePage;
