import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import userIcon from "../../public/user.jpg";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Logout Successfully.",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => {
        toast.error(error);
      });
  };
  return (
    <div className="navbar p-0 md:p-0.5 bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          {user ? (
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink className="font-semibold" to="/">
                Home
              </NavLink>
              <NavLink className="font-semibold" to="/explore">
                ExploreGardeners
              </NavLink>
              <NavLink className="font-semibold" to="/browser">
                BrowserTips
              </NavLink>
              <NavLink className="font-semibold" to="/gardenTip">
                ShareGardenTip
              </NavLink>
              <NavLink className="font-semibold" to="/myTips">
                MyTips
              </NavLink>
            </ul>
          ) : (
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink className="font-semibold" to="/">
                Home
              </NavLink>
              <NavLink className="font-semibold" to="/explore">
                ExploreGardeners
              </NavLink>
              <NavLink className="font-semibold" to="/browser">
                BrowserTips
              </NavLink>
            </ul>
          )}
        </div>
        <div className="flex">
          <img
            className="w-10 md:w-12 rounded-full"
            src="https://i.ibb.co.com/R4CdbY6f/ol-TBe-Jf-ASSe-Up-Bdbwhj-JPA.webp"
            alt=""
          />
          <a className="btn btn-ghost text-[14px] md:text-2xl lg:text-3xl text-green-800">
            Garden Community
          </a>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {user ? (
            <div className="space-x-3">
              <NavLink className="font-semibold" to="/">
                Home
              </NavLink>
              <NavLink className="font-semibold" to="/explore">
                ExploreGardeners
              </NavLink>
              <NavLink className="font-semibold" to="/browser">
                BrowserTips
              </NavLink>
              <NavLink className="font-semibold" to="/gardenTip">
                ShareGardenTip
              </NavLink>
              <NavLink className="font-semibold" to="/myTips">
                MyTips
              </NavLink>
            </div>
          ) : (
            <div className="space-x-3">
              <NavLink className="font-semibold" to="/">
                Home
              </NavLink>
              <NavLink className="font-semibold" to="/explore">
                ExploreGardeners
              </NavLink>
              <NavLink className="font-semibold" to="/browser">
                BrowserTips
              </NavLink>
            </div>
          )}
        </ul>
      </div>
      <div className="navbar-end gap-2 flex flex-col md:flex-row my-2">

        <div className="flex">
        <img
          className="rounded-full w-7 h-7 md:w-12 md:h-12 object-cover"
          src={`${user ? user.photoURL : userIcon}`}
          alt=""
        />
        <div className="text-[11px] md:text-[15px] ">
          <div>{user && user.email}</div>
          <div>{user && user.displayName}</div>
        </div>
        </div>

        <div className="flex ml-12 md:ml-0">
        <div>
          {user ? (
            <button
              onClick={handleLogOut}
              className="btn text-white bg-green-800 hover:bg-yellow-500"
            >
              LogOut
            </button>
          ) : (
            <Link to="/signup">
              <button className="btn btn-active text-white bg-green-800 hover:bg-yellow-500">
                SignUp
              </button>
            </Link>
          )}
        </div>
        <Link to="/signin">
          <button className="btn btn-active text-white bg-green-800 hover:bg-yellow-500">
            SignIn
          </button>
        </Link>
        </div>


      </div>
    </div>
  );
};

export default Navbar;
