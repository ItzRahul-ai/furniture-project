import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";

const Signup = ({ onSwitch }) => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    UserName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Generate mock OTP and store it
    const otp = "123456";
    localStorage.setItem("otp", otp);
    navigate("/otp");
  };

  return (
    <form onSubmit={handleSubmit} className="lg:mb-100 px-4 py-6 flex flex-col gap-4">
      <h1 className="noto-serif text-4xl font-semibold">Sign Up</h1>
      <span className="poppins text-sm mb-5">Create your account to access your private studio.</span>

      <InputField label="Username" type="text" id="UserName" name="UserName" value={values.UserName} onChange={handleChange} />
      <InputField label="Email" type="email" id="email" name="email" value={values.email} onChange={handleChange} />
      <InputField label="Password" type="password" id="password" name="password" value={values.password} onChange={handleChange} />
      <InputField label="Confirm Password" type="password" id="confirmPassword" name="confirmPassword" value={values.confirmPassword} onChange={handleChange} />

      <button type="submit" className="mt-10 cursor-pointer w-full bg-black/90 rounded-lg py-3 noto-serif text-xl text-white hover:bg-black/80">
        Sign Up
      </button>
      <div className="text-sm poppins w-full flex justify-center gap-1">
        <span>Already have an account?</span>
        <button type="button" className="cursor-pointer underline" onClick={onSwitch}>Login</button>
      </div>
    </form>
  );
};

export default Signup;
