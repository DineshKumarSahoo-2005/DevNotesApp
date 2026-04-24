import React, { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.filter((p) => p._id === id)[0];
  if (!paste) return <div>Paste Not Found</div>;
  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-2 w-[66%] pl-5 rounded-2xl place-content-evenly mt-2 bg-black"
          type="text"
          placeholder="Enter title here..."
          value={paste.title}
          onChange={(e) => setTitle(e.target.value)}
          disabled
        />
      </div>
      <div className="mt-8">
        <textarea
          value={paste.content}
          placeholder="Enter content here.."
          onChange={(e) => setValue(e.target.value)}
          rows={30}
          className="rounded-2xl mt-4 min-w-[500px] p-4 bg-black"
          disabled
        ></textarea>
      </div>
    </div>
  );
};

export default ViewPaste;
