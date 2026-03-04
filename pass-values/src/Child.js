import React, { useContext } from "react";
import MyContext from "./MyContext";

function Child() {
  const message = useContext(MyContext);

  return (
    <div>
      <h3>Child Component</h3>
      <p>{message}</p>
    </div>
  );
}

export default Child;
