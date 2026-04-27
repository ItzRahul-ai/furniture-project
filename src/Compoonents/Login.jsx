import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import loginbg from '../assets/login bbg.jpg';
import InputField from './InputField';
import Signup from './signup';

const Login = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-screen w-full bg-gray-100 overflow-hidden">
      {/* Left side image */}
      <div className="hidden lg:block w-full h-full relative">
        <img className="w-full h-full object-cover" src={loginbg} alt="login background" />
        <div className="absolute top-0 w-full z-10 h-full">
          <div className="flex flex-col items-start justify-center h-full text-white w-full">
            <div className="bg-white/10 ml-5 backdrop-blur-md border border-white/20 shadow-2xl rounded-3xl py-5 pl-5 pr-30 mb-100">
              <div className="flex flex-col items-start gap-2">
                <h1 className="noto-serif text-4xl font-extrabold mb-2 leading-tight text-white drop-shadow-lg">
                  Welcome
                </h1>
                <h2 className="poppins text-2xl font-semibold mb-2 ml-1 text-white/90 tracking-wide">
                  To Our Shop
                </h2>
                <p className="text-sm poppins">
                  "Design is not just what it looks like <br />
                  <span className="ml-3">and feels like. Design is how it works."</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side form switcher */}
      <Switcher />
    </div>
  );
};

function Switcher() {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(true);
  const [animating, setAnimating] = useState(false);

  const handleSwitch = () => {
    setAnimating(true);
    setTimeout(() => {
      setShowLogin((prev) => !prev);
      setAnimating(false);
    }, 400);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Generate mock OTP and store it
    const otp = "123456";
    localStorage.setItem("otp", otp);
    navigate("/otp");
  };

  return (
    <div className="flex relative px-10 justify-center items-center bg-gray-100 w-full h-full overflow-hidden">
      {/* Login form */}
      <div
        className={`absolute md:w-3/5 w-4/5 transition-all duration-500 ${
          showLogin
            ? animating ? "-translate-x-full opacity-0" : "translate-x-0 opacity-100"
            : animating ? "translate-x-0 opacity-0" : "-translate-x-full opacity-0"
        }`}
        style={{ zIndex: showLogin ? 2 : 1 }}
      >
        <LoginForm onSubmit={handleLoginSubmit} onSwitch={handleSwitch} />
      </div>

      {/* Signup form */}
      <div
        className={`absolute md:w-3/5 w-4/5 transition-all duration-500 ${
          !showLogin
            ? animating ? "translate-x-full opacity-0" : "translate-x-0 opacity-100"
            : animating ? "translate-x-0 opacity-0" : "translate-x-full opacity-0"
        }`}
        style={{ zIndex: !showLogin ? 2 : 1 }}
      >
        <Signup onSwitch={handleSwitch} />
      </div>
    </div>
  );
}

function LoginForm({ onSubmit, onSwitch }) {
  const [values, setValues] = useState({ UserName: "", email: "", password: "" });

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form onSubmit={onSubmit} className="lg:mb-100 px-4 py-6 flex flex-col gap-4">
      <h1 className="noto-serif text-4xl font-semibold">Login</h1>
      <span className="poppins text-sm mb-5">Enter your credentials to access your private studio.</span>

      <InputField label="Username" type="text" id="UserName" name="UserName" value={values.UserName} onChange={handleChange} />
      <InputField label="Email" type="email" id="email" name="email" value={values.email} onChange={handleChange} />
      <InputField label="Password" type="password" id="password" name="password" value={values.password} onChange={handleChange} />

      <button type="submit" className="mt-10 cursor-pointer w-full bg-black/90 rounded-lg py-3 noto-serif text-xl text-white hover:bg-black/80">
        Login
      </button>
      <div className="text-sm poppins w-full flex justify-center gap-1">
        <span>I don't have an account.</span>
        <button type="button" className="cursor-pointer underline" onClick={onSwitch}>Sign Up</button>
      </div>
    </form>
  );
}

export default Login;
