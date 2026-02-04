
import React, { useState } from "react";
import { useNavigate } from "react-router";
import "./login.css";

function Register() {
  const [isLogin, setIsLogin] = useState(true);
  const [userName, setName] = useState("");
  const [emailId, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [degree, setDegree] = useState("");
  const [studentdata, setStudentdata] = useState([]);


const navigate = useNavigate();
const FormSubmitlogin = (e) => {
  e.preventDefault();


  fetch("http://localhost:4000/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ emailId, password }),
  })
    .then((res) => res.json())
  .then((data) => {

 if (data.status === 400 || data.status === 404 || data.status === 401) {
   alert(data.message);
   return;
 }

 localStorage.setItem("user", JSON.stringify(data.user)); // ✅ STORE USER

 navigate("/dashboard");
})

}


 const formSubmitsign = (e) => {
  e.preventDefault();
  if (!userName || !emailId || !password || !degree) {
  alert("Please fill all signup fields");
  return;
}


  fetch("http://localhost:4000/api/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userName, emailId, password, degree }),
  })
    .then((res) => res.json())
  .then((d) => {
 if(d.status===409 || d.status===400){
   alert(d.message);
   return;
 }

 localStorage.setItem("user", JSON.stringify(d.user)); // ✅ SAVE USER

 setName("");
 setEmail("");
 setPassword("");
 setDegree("");
 setIsLogin(true);
 navigate("/dashboard");
})

    .catch((err) => console.log(err));
};


  return (
    <div className="container">
      {isLogin ? (
        <div className="form-box">
          <h2>Login</h2>

          <input
  type="email"
  name="email"
 autoComplete="off"
  placeholder="Email"
  value={emailId}
  onChange={(e) => setEmail(e.target.value)}
/>


        <input
  type="password"
  name="password"
  autoComplete="off"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

          <button onClick={FormSubmitlogin}>Login</button>

          <p>
            Don't have an account?{" "}
            <span onClick={() => setIsLogin(false)}>Sign Up</span>
          </p>
        </div>
      ) : (
        <div className="form-box">
          <h2>Sign Up</h2>

          <input
            type="text"
            placeholder="Full Name"
             autoComplete="off"
            value={userName}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
             autoComplete="off"
            value={emailId}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
             autoComplete="off"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
 <input
            type="text"
            placeholder="degree"
             autoComplete="off"
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
          />
          <button onClick={formSubmitsign}>Sign Up</button>

          <p>
            Already have an account?{" "}
            <span onClick={() => setIsLogin(true)}>Login</span>
          </p>
        </div>
      )}
    </div>
  );
}

export default Register;

