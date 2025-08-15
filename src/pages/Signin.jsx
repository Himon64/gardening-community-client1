import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { auth } from "../firebase/firebase.config";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import toast from "react-hot-toast";

const Signin = () => {
    const{signInUser} = use(AuthContext);
     const provider = new GoogleAuthProvider();

    const handleSignIn = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        //firebase
        signInUser(email,password)
        .then(result => {
            toast.success("Sign in successfully.")
        })
        .catch((error) => {
            const errorMessage = error.message;
            toast.error("SingIn is not successfully!")
        })
    }

     const signUpWithGoogle = (e) => {
      e.preventDefault();
          signInWithPopup(auth, provider)
          .then(result => {
                toast.success("Google signUp successfully.")
            })
            .catch((error) => {
                const errorMessage = error.message;
                toast.error("Google signUp is not successfully")
            })
        }

  return (
    <div className=" bg-green-800 py-36">
      <div className="card bg-base-100 mx-auto max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-5xl text-center font-bold">Sign In now!</h1>
          <form onSubmit={handleSignIn} className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">SignIn</button>
            <button type="button" onClick={signUpWithGoogle} className="btn btn-primary">google</button>
            <p>Not a member? <Link className="text-red-500 underline" to={'/signup'}>SignUp here</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signin;
