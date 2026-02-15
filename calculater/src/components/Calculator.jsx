import React from "react";
import { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleclick = (value) => {
    setInput(input + value);
  };

  const clear = () => {
    setInput("");
  };

  const result = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const backspace = () => {
    setInput(input.slice(0, -1));
  };

  return (
    
    <div className="min-h-screen flex items-center justify-center px-2">
      
      <div
        className='w-full max-w-[380px] sm:max-w-[420px] md:max-w-[500px] h-auto sm:h-[600px] bg-[url("./assets/img.jpg")] bg-cover rounded-xl shadow-indigo-400 shadow-2xl p-4 border-2 border-gray-800 mt-6'>
        <h1 className="text-white text-center text-xl sm:text-2xl font-bold mt-2">
          Calculator
        </h1>

        <span className="block text-right mt-1 text-white text-sm">
          Created by Basit
        </span>

        
        <input
          value={input}
          type="text"
          placeholder="0"
          readOnly
          className="w-full h-14 sm:h-16 text-right text-2xl sm:text-3xl p-2 border-2 border-gray-300 rounded-lg mt-4 text-white bg-black/40"/>

        
        <div className="p-4 sm:p-8 grid grid-cols-4 gap-3 sm:gap-4">
          <button
            onClick={clear}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold"
          >
            Ac
          </button>

          <button
            onClick={() => handleclick("%")}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold"
          >
            %
          </button>

          <button
            onClick={backspace}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold text-xs"
          >
            back
          </button>

          <button
            onClick={() => handleclick("/")}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold"
          >
            /
          </button>

          <button
            onClick={() => handleclick("7")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            7
          </button>

          <button
            onClick={() => handleclick("8")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            8
          </button>

          <button
            onClick={() => handleclick("9")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            9
          </button>

          <button
            onClick={() => handleclick("*")}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold"
          >
            *
          </button>

          <button
            onClick={() => handleclick("6")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            6
          </button>

          <button
            onClick={() => handleclick("5")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            5
          </button>

          <button
            onClick={() => handleclick("4")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            4
          </button>

          <button
            onClick={() => handleclick("-")}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold"
          >
            -
          </button>

          <button
            onClick={() => handleclick("3")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            3
          </button>

          <button
            onClick={() => handleclick("2")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            2
          </button>

          <button
            onClick={() => handleclick("1")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            1
          </button>

          <button
            onClick={() => handleclick("+")}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold"
          >
            +
          </button>

          <button
            onClick={() => handleclick("0")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold col-span-2"
          >
            0
          </button>

          <button
            onClick={() => handleclick(".")}
            className="w-full h-12 sm:h-14 bg-gray-500 text-amber-50 rounded-xl font-bold"
          >
            .
          </button>

          <button
            onClick={result}
            className="w-full h-12 sm:h-14 bg-emerald-300 text-amber-50 rounded-xl font-bold"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
