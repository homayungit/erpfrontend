import React, { useState, useEffect } from "react";
import { CFooter } from "@coreui/react";
import { Url_15_15 } from "src/config";

const TheFooter = () => {
  const [vYear, setVYear] = useState();
  const GetYear = () => {
    setVYear(new Date().getFullYear());
  };
  useEffect(() => {
    GetYear();
  }, []);
  var link = `${Url_15_15}:3000/#/dashboard`;
  return (
    <CFooter fixed={false}>
      <div>
        <a href={link} target="_blank" rel="noopener noreferrer">Snowtex</a>
        <span className="ml-1"> <b>&copy; {vYear} (V-0.4)</b></span>
      </div>
      <div className="mfs-auto">
        <span className="mr-1">Developed by</span>
        <a href={link} target="_blank" rel="noopener noreferrer">Snowtex Developement Team</a>
      </div>
    </CFooter>
  );
};

export default React.memo(TheFooter);
