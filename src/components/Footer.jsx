import React from "react";
import toast from "react-hot-toast";
import { Bounce } from "react-toastify";

const Footer = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("SUBSCRIBE successfully", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
    e.target.reset();
  };

  return (
    <footer className="footer sm:footer-horizontal bg-green-400 text-base-content p-10">
      <nav>
        <h6 className="footer-title">Services</h6>
        <a target="_blank" href="https://www.gardeners.com/buy/gifts-for-gardeners?srsltid=AfmBOoqxqjphLuIUPTjnveXZJaO4csPXGONyHLKKeLapLe_LDwfTJDWX" className="link link-hover">For Gardeners</a>
        <a target="_blank" href="https://www.rhs.org.uk/garden-design" className="link link-hover">Garden Design</a>
        <a target="_blank" href="https://desygner.com/blog/industry/how-to-market-gardeners-business" className="link link-hover">Marketing</a>
        <a target="_blank" href="https://au.pinterest.com/gavindavidson6051/gardening-advert/" className="link link-hover">Advertisement</a>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a target="_blank" href="https://www.gardendesign.com/how-to/" className="link link-hover">About Gardeners</a>
        <a target="_blank" href="https://www.google.com/search?q=gardener%20near%20Moulvibazar&sca_esv=0ca5cf9eb183326c&sxsrf=AE3TifPzQAGxY6r-BsECWd759-Zw2Y2t4A%3A1755248790244&ei=lvieaJreDuXLseMPsKTD6QE&uact=5&oq=gardener+contact+&gs_lp=Egxnd3Mtd2l6LXNlcnAiEWdhcmRlbmVyIGNvbnRhY3QgMgoQIxiABBgnGIoFMgUQABiABDIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjIGEAAYFhgeMggQABgWGAoYHkjsPlCmB1ikM3ADeAGQAQCYAcYBoAHtCqoBBDAuMTC4AQPIAQD4AQGYAgmgAucGwgIKEAAYsAMY1gQYR8ICCxAAGIAEGJECGIoFwgIHEAAYgAQYCpgDAIgGAZAGB5IHBTMuNS4xoAeHVLIHBTAuNS4xuAfcBsIHBTAuNC41yAcb&sclient=gws-wiz-serp&lqi=ChBnYXJkZW5lciBjb250YWN0IgIQAUiy6PKG9bmAgAhaDBAAIghnYXJkZW5lcpIBCGdhcmRlbmVyqgFICggvbS8wM2JtNhABKgwiCGdhcmRlbmVyKAAyHhABIhpt9jRDDvzqviSU1-XlENSypsypoaai1XKkJjIMEAIiCGdhcmRlbmVy&llpgabe=CgovbS8wN2tmcWI3&ved=2ahUKEwiQ7q7iu4yPAxWUcGwGHUvOOBoQ5ZgEKAB6BAgCEAA#rlimm=5340783277162409299" className="link link-hover">Contact</a>
        <a target="_blank" href="https://bikroy.com/en/ads/bangladesh/gardener-jobs" className="link link-hover">Jobs</a>
        <a target="_blank" href="https://herbariumsupply.com/product/gardeners-press/" className="link link-hover">Press kit</a>
      </nav>
      <nav>
        <h6 className="footer-title">Legal</h6>
        <a target="_blank" href="https://gardnerscookies.co.uk/pages/privacy-policy" className="link link-hover">Privacy policy</a>
        <a target="_blank" href="https://www.gardenersdream.co.uk/pages/cookie-policy?srsltid=AfmBOop6D7RUlISzgygr9xs1s_37kcrbrzaB29MfTCU3nbL964bGUP0r" className="link link-hover">Cookie policy</a>
      </nav>
      <form onSubmit={handleSubmit}>
        <h6 className="footer-title">Newsletter</h6>
        <fieldset className="w-80">
          <label>Enter your email address</label>
          <div className="join">
            <input
              type="email"
              placeholder="username@site.com"
              className="input input-bordered join-item"
              required
            />
            <button className="btn btn-primary join-item">Subscribe</button>
          </div>
        </fieldset>
      </form>
    </footer>
  );
};

export default Footer;
