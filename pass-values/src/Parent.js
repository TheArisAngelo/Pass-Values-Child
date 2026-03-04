import React from "react";
import MyContext from "./MyContext";
import Child from "./Child";

function Parent() {
  const message = "Hello from Parent using Context";

  return (
    <MyContext.Provider value={message}>
      <div>
        <h2>Parent Component</h2>
      </div>
    </MyContext.Provider>
  );
}

export default Parent;
