// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../services/api";

// const Login = () => {
//   const [step, setStep] = useState("email");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleEmailContinue = () => {
//     if (email) setStep("password");
//   };

//   const handleLogin = async () => {
//     try {
//       const res = await API.post("/auth/login", {
//         email,
//         password
//       });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       navigate("/home");

//     } catch (err) {
//       alert("Invalid credentials");
//     }
//   };

//   const handleGoogleLogin = async () => {
//     alert("Frontend Google login setup comes next (OAuth)");
//   };

//   return (
//     <div className="flex justify-center items-center h-screen">
//       <div className="card w-96 bg-base-100 shadow-xl p-6">
//         <h2 className="text-xl font-bold mb-4">Login</h2>

//         {step === "email" ? (
//           <>
//             <input
//               type="email"
//               placeholder="Email"
//               className="input input-bordered w-full mb-4"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />

//             <button
//               className="btn btn-primary w-full mb-2"
//               onClick={handleEmailContinue}
//             >
//               Continue with Email
//             </button>

//             <button
//               className="btn btn-outline w-full"
//               onClick={handleGoogleLogin}
//             >
//               Continue with Google
//             </button>
//           </>
//         ) : (
//           <>
//             <input
//               type="password"
//               placeholder="Password"
//               className="input input-bordered w-full mb-4"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />

//             <button
//               className="btn btn-primary w-full"
//               onClick={handleLogin}
//             >
//               Login
//             </button>
//           </>
//         )}

//         <p className="text-sm mt-4">
//           New user?{" "}
//           <Link to="/register" className="link link-primary">
//             Register
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import API from "../services/api";

const Login = () => {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleEmailContinue = () => {
    if (email) setStep("password");
  };

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");

    } catch {
      alert("Invalid credentials");
    }
  };

  // ✅ GOOGLE LOGIN HANDLER
//   const handleGoogleSuccess = async (credentialResponse) => {
//     try {
//       const res = await API.post("/auth/google", {
//         token: credentialResponse.credential
//       });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       navigate("/home");

//     } catch (err) {
//       console.error(err);
//       alert("Google login failed");
//     }
//   };

const handleGoogleSuccess = async (credentialResponse) => {
  console.log("Google credential:", credentialResponse.credential);

  try {
    const res = await API.post("/auth/google", {
      token: credentialResponse.credential
    });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    navigate("/home");

  } catch (err) {
    console.error(err);
    alert("Google login failed");
  }
};

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="card w-96 bg-base-100 shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        {step === "email" ? (
          <>
            <input
              type="email"
              placeholder="Email"
              className="input input-bordered w-full mb-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="btn btn-primary w-full mb-3"
              onClick={handleEmailContinue}
            >
              Continue with Email
            </button>

            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => alert("Google Login Failed")}
              />
            </div>
          </>
        ) : (
          <>
            <input
              type="password"
              placeholder="Password"
              className="input input-bordered w-full mb-4"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-primary w-full"
              onClick={handleLogin}
            >
              Login
            </button>
          </>
        )}

        <p className="text-sm mt-4">
          New user?{" "}
          <Link to="/register" className="link link-primary">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
