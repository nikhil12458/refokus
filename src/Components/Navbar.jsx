import React from "react";
import Button from "./Button";

const Navbar = () => {
  return (
    <div className=" max-w-screen-xl mx-auto py-6 flex items-center justify-between border-b-[1px] border-zinc-700 ">
      <div className="nleft flex items-center">
        <img
          className="invert h-4"
          src="https://imgs.search.brave.com/xrJj3_1EUFD1d9eV6WH2Lj48eoPdx5dcI63HoczizIw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS81/ZGJmYmU1YjliZjEz/ZTFlYmI1NGU5MWYv/NjA1MjRlMDc1OTFi/OTA1N2MyNDFjMDYw/X3JlZm9rdXMtbG9n/by1ibGFjay5zdmc"
          alt=""
        />
        <div className="links flex gap-14 ml-20">
          {["Home", "Work", "Culture", "", "News"].map((elem, index) =>
            elem.length === 0 ? (
              <span key={index} className="w-[2px] h-7 bg-zinc-700"></span>
            ) : (
              <a key={index}
                className=" font-regular text-sm flex items-center gap-1 "
                href="#"
              >
                {index === 1 && (
                  <span key={index}
                    style={{ boxShadow: "0 0 0.45rem #00FF19" }}
                    className=" inline-block w-1.5 h-1.5 rounded-full bg-green-500 "
                  ></span>
                )}
                {elem}
              </a>
            )
          )}
        </div>
      </div>
      <Button />
    </div>
  );
};

export default Navbar;
