import React from "react";
import { FadeLoader } from "react-spinners";

const Loading = () => {
  return (
    <div className="flex justify-center my-72 ">
      <FadeLoader />
    </div>
  );
};

export default Loading;
