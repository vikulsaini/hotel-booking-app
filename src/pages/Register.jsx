import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  sendSignInLinkToEmail,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import AuthHeader from "../components/AuthHeader";

export default function Register() {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [message, setMessage] = useState("");

  /* ================= GOOGLE ================= */
  const handleGoogleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  /* ================= MAIN REGISTER ================= */
  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    // EMAIL FLOW
    if (identifier.includes("@")) {
      try {
        const actionCodeSettings = {
          url: "http://localhost:5173/",
          handleCodeInApp: true,
        };

        await sendSignInLinkToEmail(auth, identifier, actionCodeSettings);
        localStorage.setItem("emailForSignIn", identifier);
        setMessage("Verification link sent to your email");
      } catch (err) {
        alert(err.message);
      }
      return;
    }

    // PHONE FLOW
    try {
      // Ensure phone is in +91 format
      if (!identifier.startsWith("+")) {
        alert("Use phone number with country code, e.g. +91XXXXXXXXXX");
        return;
      }

      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          "recaptcha",
          { size: "invisible" }
        );
      }

      const appVerifier = window.recaptchaVerifier;

      const result = await signInWithPhoneNumber(
        auth,
        identifier,
        appVerifier
      );

      setConfirmation(result);
      setMessage("OTP sent to your phone");
    } catch (err) {
      alert(err.message);
      window.recaptchaVerifier?.clear();
      window.recaptchaVerifier = null;
    }
  };

  /* ================= VERIFY PHONE OTP ================= */
  const verifyOtp = async () => {
    if (!otp || otp.length < 6) {
      alert("Enter valid OTP");
      return;
    }

    try {
      await confirmation.confirm(otp);
      navigate("/");
    } catch {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative">
      <AuthHeader />

      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f1ec] via-[#f7f6f3] to-[#f4f1ec]" />

      <div className="relative z-10 w-full max-w-md bg-white p-10 border shadow-xl">
        <h1 className="text-3xl font-serif text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-sm text-gray-500 mb-8">
          Use email or phone number
        </p>

        {/* MAIN FORM */}
        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Email or Phone (+91...)"
            className="w-full px-4 py-3 border focus:outline-none focus:border-gray-900"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full py-3 border border-gray-900 hover:bg-gray-900 hover:text-white transition"
          >
            Continue
          </button>
        </form>

        {/* PHONE OTP */}
        {confirmation && (
          <div className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Enter OTP"
              className="w-full px-4 py-3 border"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              onClick={verifyOtp}
              className="w-full py-3 border hover:bg-gray-900 hover:text-white"
            >
              Verify OTP
            </button>
          </div>
        )}

        {message && (
          <p className="mt-4 text-sm text-center text-green-600">
            {message}
          </p>
        )}

        {/* DIVIDER */}
        <div className="my-8 flex items-center gap-4 text-gray-400 text-sm">
          <div className="flex-1 h-[1px] bg-gray-200" />
          OR
          <div className="flex-1 h-[1px] bg-gray-200" />
        </div>

        {/* GOOGLE */}
        <button
          onClick={handleGoogleSignup}
          className="w-full py-3 border hover:bg-gray-900 hover:text-white"
        >
          Continue with Google
        </button>

        <div id="recaptcha"></div>

        <p className="mt-8 text-sm text-center text-gray-500">
          Already registered?{" "}
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer text-gray-900 underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
