import React, { use, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router";
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

const Signup = () => {
  const { createUser,updateUser,setUser } = use(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const provider = new GoogleAuthProvider();

  const handleSignUp = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const { email, password,name,photo } = Object.fromEntries(formData.entries());

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least uppercase later");
      return;
    }
    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least lower case later");
      return;
    }
    if (!/[@\!\#\$\%\&\*\^]/.test(password)) {
      toast.error("Password must contain at least special later");
      return;
    }

    // firebase
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({displayName:name,photoURL:photo})
        .then(()=>{
          setUser({...user,displayName:name,photoURL:photo})
        })
        .catch((error)=>{
        })
        console.log(result.user);
        Swal.fire({
          title: "Signup successfully",
          icon: "success",
          draggable: true,
        });
      })
      .catch((error) => {
        const errorMessage = error.message;
      });
  };

  const signUpWithGoogle = (e) => {
    e.preventDefault();
    signInWithPopup(auth, provider)
      .then((result) => {
        toast.success("Google signUp successfully.")
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error("Google signUp is not successfully")
      });
  };

  return (
    <div className=" bg-green-800 py-20">
      <div className="card bg-base-100 mx-auto max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-5xl text-center font-bold">Sign Up now!</h1>
          <form onSubmit={handleSignUp} className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Your Name"
              required
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
              required
            />
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              className="input"
              placeholder="Photo URL"
              required
            />
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input"
                placeholder="Password"
                required
              />
              <Link
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-3 right-6"
              >
                {showPassword ? (
                  <IoIosEye size={22} />
                ) : (
                  <IoIosEyeOff size={22} />
                )}
              </Link>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              SignUp
            </button>
            <button
              type="button"
              onClick={signUpWithGoogle}
              className="btn btn-primary"
            >
              Login with Google
            </button>
            <p>
              Already have an account?{" "}
              <Link className="text-red-500 underline" to={"/signin"}>
                SignIn here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
