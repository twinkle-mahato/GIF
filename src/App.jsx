
import React from "react";
import Random from "./components/Random";
import Tag from "./components/Tag";
import Spinner from "./components/Spinner";
import useGif from "./hooks/useGif";

export default function App() {
  return (
    <div className="w-full h-screen flex flex-col background relative overflow-x-hidden items-center">

      <h1 className=" w-11/12 text-center bg-white rounded-lg mt-[40px]  px-10 py-2 text-4xl font-bold">RANDOM GIFS</h1>
      <div className="flex flex-col w-full items-center mt-[30px] gap-y-10">
        <Random/>
        <Tag/>

      </div>
    </div>
  );
}