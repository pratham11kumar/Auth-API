// import { useState } from "react";

// function App() {
//   const [mode, setMode] = useState("login");
//   const [loading, setLoading] = useState(false);
//   const [user, setUser] = useState(null);

//   const [loginForm, setLoginForm] = useState({
//     username: "",
//     password: "",
//   });

//   const [registerForm, setRegisterForm] = useState({
//     email: "",
//     username: "",
//     password: "",
//   });

//   // 🔥 REGISTER
//   const register = async () => {
//     try {
//       setLoading(true);

//       const res = await fetch(
//         "https://api.freeapi.app/api/v1/users/register",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             email: registerForm.email.trim(),
//             username: registerForm.username.trim(),
//             password: registerForm.password.trim(),
//             role: "ADMIN",
//           }),
//         }
//       );

//       const data = await res.json();
//       console.log("REGISTER RESPONSE:", data);

//       if (!res.ok) {
//         alert(data?.message || "Register failed");
//         return;
//       }

//       alert("Registered successfully ✅");

//       setRegisterForm({
//         email: "",
//         username: "",
//         password: "",
//       });

//       setMode("login");
//     } catch (err) {
//       console.log("REGISTER ERROR:", err);
//       alert("Network error during register");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔥 LOGIN (STABLE - NO CREDENTIAL ISSUES)
//   const login = async () => {
//     try {
//       setLoading(true);

//       const res = await fetch(
//         "https://api.freeapi.app/api/v1/users/login",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             username: loginForm.username.trim(),
//             password: loginForm.password.trim(),
//           }),
//         }
//       );

//       const data = await res.json();

//       console.log("LOGIN STATUS:", res.status);
//       console.log("LOGIN RESPONSE:", data);

//       if (!res.ok) {
//         alert(data?.message || "Login failed ❌");
//         return;
//       }

//       setUser(data?.data || null);
//       setMode("profile");
//     } catch (err) {
//       console.log("NETWORK ERROR:", err);
//       alert("Network error: API not reachable");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔥 LOGOUT
//   const logout = async () => {
//     try {
//       await fetch(
//         "https://api.freeapi.app/api/v1/users/logout",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//         }
//       );
//     } catch (err) {
//       console.log("Logout error:", err);
//     }

//     setUser(null);
//     setMode("login");
//   };

//   return (
//     <div className="app">
//       <h1>🔐 Auth App</h1>

//       {/* REGISTER */}
//       {mode === "register" && (
//         <div className="card">
//           <h2>Register</h2>

//           <input
//             placeholder="Email"
//             value={registerForm.email}
//             onChange={(e) =>
//               setRegisterForm({
//                 ...registerForm,
//                 email: e.target.value,
//               })
//             }
//           />

//           <input
//             placeholder="Username"
//             value={registerForm.username}
//             onChange={(e) =>
//               setRegisterForm({
//                 ...registerForm,
//                 username: e.target.value,
//               })
//             }
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={registerForm.password}
//             onChange={(e) =>
//               setRegisterForm({
//                 ...registerForm,
//                 password: e.target.value,
//               })
//             }
//           />

//           <button onClick={register} disabled={loading}>
//             {loading ? "Loading..." : "Register"}
//           </button>

//           <p onClick={() => setMode("login")}>
//             Already have an account? Login
//           </p>
//         </div>
//       )}

//       {/* LOGIN */}
//       {mode === "login" && (
//         <div className="card">
//           <h2>Login</h2>

//           <input
//             placeholder="Username"
//             value={loginForm.username}
//             onChange={(e) =>
//               setLoginForm({
//                 ...loginForm,
//                 username: e.target.value,
//               })
//             }
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={loginForm.password}
//             onChange={(e) =>
//               setLoginForm({
//                 ...loginForm,
//                 password: e.target.value,
//               })
//             }
//           />

//           <button onClick={login} disabled={loading}>
//             {loading ? "Loading..." : "Login"}
//           </button>

//           <p onClick={() => setMode("register")}>
//             Create new account
//           </p>
//         </div>
//       )}

//       {mode === "profile" && user && (
//   <div className="card">
//     <h2>Welcome 👋</h2>

//     <p>
//       <b>Username:</b> {user.username || "N/A"}
//     </p>

//     <p>
//       <b>Email:</b> {user.email || "N/A"}
//     </p>

//     <button onClick={logout}>Logout</button>
//   </div>
// )}
//     </div>
//   );
// }

// export default App;


import { useState } from "react";

function App() {
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    email: "",
    username: "",
    password: "",
  });

  // 🔥 REGISTER
  const register = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "https://api.freeapi.app/api/v1/users/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: registerForm.email.trim(),
            username: registerForm.username.trim(),
            password: registerForm.password.trim(),
            role: "ADMIN",
          }),
        }
      );

      const data = await res.json();

      console.log("REGISTER RESPONSE:", data);

      if (!res.ok) {
        alert(data?.message || "Register failed");
        return;
      }

      alert("Registered successfully ✅");
      setRegisterForm({ email: "", username: "", password: "" });
      setMode("login");
    } catch (err) {
      console.log(err);
      alert("Register network error");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 LOGIN (FULL FIXED USER EXTRACTION)
  const login = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "https://api.freeapi.app/api/v1/users/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: loginForm.username.trim(),
            password: loginForm.password.trim(),
          }),
        }
      );

      const data = await res.json();

      console.log("LOGIN RESPONSE:", data);

      if (!res.ok) {
        alert(data?.message || "Login failed ❌");
        return;
      }

      // 🔥 SAFE EXTRACTION (FIX FOR N/A ISSUE)
      const raw = data?.data;

      const extractedUser =
        raw?.user ||
        raw?.data ||
        raw ||
        {};

      setUser({
        username: extractedUser.username || "Unknown",
        email: extractedUser.email || "Unknown",
      });

      setMode("profile");
    } catch (err) {
      console.log("LOGIN ERROR:", err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 LOGOUT
  const logout = async () => {
    try {
      await fetch(
        "https://api.freeapi.app/api/v1/users/logout",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (err) {
      console.log(err);
    }

    setUser(null);
    setMode("login");
  };

  return (
    <div className="app">
      <h1>🔐 Auth App</h1>

      {/* REGISTER */}
      {mode === "register" && (
        <div className="card">
          <h2>Register</h2>

          <input
            placeholder="Email"
            value={registerForm.email}
            onChange={(e) =>
              setRegisterForm({
                ...registerForm,
                email: e.target.value,
              })
            }
          />

          <input
            placeholder="Username"
            value={registerForm.username}
            onChange={(e) =>
              setRegisterForm({
                ...registerForm,
                username: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={registerForm.password}
            onChange={(e) =>
              setRegisterForm({
                ...registerForm,
                password: e.target.value,
              })
            }
          />

          <button onClick={register} disabled={loading}>
            {loading ? "Loading..." : "Register"}
          </button>

          <p onClick={() => setMode("login")}>
            Already have account? Login
          </p>
        </div>
      )}

      {/* LOGIN */}
      {mode === "login" && (
        <div className="card">
          <h2>Login</h2>

          <input
            placeholder="Username"
            value={loginForm.username}
            onChange={(e) =>
              setLoginForm({
                ...loginForm,
                username: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={loginForm.password}
            onChange={(e) =>
              setLoginForm({
                ...loginForm,
                password: e.target.value,
              })
            }
          />

          <button onClick={login} disabled={loading}>
            {loading ? "Loading..." : "Login"}
          </button>

          <p onClick={() => setMode("register")}>
            Create new account
          </p>
        </div>
      )}

      {/* PROFILE */}
      {mode === "profile" && user && (
        <div className="card">
          <h2>Welcome 👋</h2>

          <p>
            <b>Username:</b> {user.username}
          </p>

          <p>
            <b>Email:</b> {user.email}
          </p>

          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default App;