import React, { useState } from "react";
import "remixicon/fonts/remixicon.css";

const App = () => {
  const [headding, setHeadding] = useState("");
  const [notes, setnotes] = useState("");
  const [task, setTask] = useState([]);

  let Reload = (e) => {
    e.preventDefault();
    let copyTask = [...task];
    copyTask.push({ headding, notes });
    setTask(copyTask);

    setHeadding("");
    setnotes("");
  };

  let deleteNotes = (idx) => {
    let copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div
      className="h-screen overflow-hidden lg:flex  
     w-full px-10 py-5 bg-blue-200  "
    >
      <form
        onSubmit={(e) => {
          Reload(e);
        }}
        className="flex gap-4 lg:w-1/2 flex-col mb-5"
      >
        <h1 className=" mx-2 mb-3 font-bold text-5xl ">Add Notes</h1>

        {/* notes title input */}
        <input
          type="text"
          value={headding}
          placeholder="Title"
          className=" w-full border-4 p-5 text-black font-bold"
          onChange={(e) => {
            setHeadding(e.target.value);
          }}
        />

        <textarea
          name=""
          id=""
          value={notes}
          onChange={(e) => {
            setnotes(e.target.value);
          }}
          className="h-30 w-full border-4 px-4 text-black py-3
          "
          placeholder="Start Typing..."
        ></textarea>

        <button className="w-full active:bg-blue-500 bg-blue-800 p-7   font-bold text-white  rounded-full">
          subbmit
        </button>
      </form>
      <div className="lg:ml-20 w-full h-full lg:border-l-2 lg:1/2 ">
        <h1 className=" mx-12 font-bold text-5xl ">Your Notes</h1>

        <div
          id="notesContainer"
          className="flex flex-wrap items-start  h-full overflow-auto  mt-5"
        >
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="h-50 w-45 relative mx-5 my-4 flex flex-col
               flex-wrap bg-white rounded-2xl"
              >
                <h4 className="py-2 px-4 font-bold leading-tight ">
                  {elem.headding}
                </h4>
                <p className="leading-tight mt-2 px-2 text-gray-400 font-semibold ">
                  {elem.notes}
                </p>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="absolute top-1 right-1 
                    p-1   rounded-full text-[10px]  lucide lucide-x-icon lucide-x"
                  onClick={() => {
                    deleteNotes(idx);
                  }}
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
