import { useState } from "react";
import { useNavigate } from "react-router-dom";

const OtpPage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();
    const storedOtp = localStorage.getItem("otp");

    if (otp === storedOtp) {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.removeItem("otp");
      navigate("/home");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  const handleResend = () => {
    // Re-generate the same mock OTP
    localStorage.setItem("otp", "123456");
    setResent(true);
    setError("");
    setTimeout(() => setResent(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-screen w-full bg-gray-100 overflow-hidden">
      {/* Left decorative side */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-[#1a1a18] px-16">
        <span className="font-body text-[11px] tracking-[0.36em] text-[#b08b58] uppercase mb-6">
          CURATED
        </span>
        <h2 className="font-display text-[42px] italic leading-[1.05] text-white text-center">
          One step away from your sanctuary.
        </h2>
        <p className="mt-5 font-body text-[12px] leading-6 text-[#666] text-center max-w-[320px]">
          We've sent a 6-digit verification code. Enter it to complete your authentication.
        </p>
        <div className="mt-10 flex gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-1.5 w-6 rounded-full bg-[#b08b58]/30" />
          ))}
        </div>
      </div>

      {/* Right OTP form */}
      <div className="flex items-center justify-center bg-gray-100 px-10">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <span className="lg:hidden block font-body text-[11px] tracking-[0.36em] text-[#b08b58] uppercase mb-8">
            CURATED
          </span>

          <h1 className="noto-serif text-4xl font-semibold text-gray-900">Verify OTP</h1>
          <p className="poppins text-sm text-gray-500 mt-2 mb-8">
            Enter the 6-digit code sent to your email.
            <br />
            <span className="text-[#b08b58] font-medium">Hint: use 123456</span>
          </p>

          <form onSubmit={handleVerify} className="flex flex-col gap-4">
            <div className="relative">
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                placeholder="Enter 6-digit OTP"
                className="w-full px-4 py-4 border border-gray-200 bg-blue-50 rounded-xl focus:outline-none focus:border-gray-400 text-gray-900 text-center text-2xl tracking-[0.5em] font-semibold placeholder:text-sm placeholder:tracking-normal placeholder:font-normal"
              />
            </div>

            {error && (
              <p className="poppins text-sm text-red-500 text-center">{error}</p>
            )}

            {resent && (
              <p className="poppins text-sm text-green-600 text-center">OTP resent successfully!</p>
            )}

            <button
              type="submit"
              className="mt-4 cursor-pointer w-full bg-black/90 rounded-lg py-3 noto-serif text-xl text-white hover:bg-black/80 transition-colors"
            >
              Verify OTP
            </button>

            <div className="text-sm poppins w-full flex justify-center gap-1 mt-2">
              <span className="text-gray-500">Didn't receive the code?</span>
              <button
                type="button"
                onClick={handleResend}
                className="cursor-pointer underline text-gray-700 hover:text-black"
              >
                Resend OTP
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-center poppins text-xs text-gray-400 hover:text-gray-600 mt-1"
            >
              ← Back to Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
