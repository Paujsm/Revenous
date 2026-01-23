import React from "react";
import Business from "../business/Business";
import "./BusinessList.css";

function BusinessList({ businesses }) {
  return (
    <div className="BusinessList">
      {businesses.map((business, index) => {
        return <Business key={index} business={business} />;
      })}
    </div>
  );
}

export default BusinessList;
