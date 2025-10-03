import React, { useState } from "react";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    bloodType: "",
    phone: "",
    gender: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        // 1. Create Auth user (email + password)
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        const user = userCredential.user;

        // 2. Save extra details in Firestore under "users/{uid}"
        await setDoc(doc(db, "users", user.uid), {
          firstName: formData.firstName,
          lastName: formData.lastName,
          bloodType: formData.bloodType,
          phone: formData.phone,
          gender: formData.gender,
          email: formData.email,
          createdAt: new Date(),
        });

        alert("✅ User registered successfully!");
      } else {
        // Login with Firebase Auth
        const userCredential = await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        const user = userCredential.user;

        // Fetch user details from Firestore
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          alert(`✅ Login successful! Welcome ${userData.firstName} ${userData.lastName}`);
        } else {
          alert("⚠️ Login successful, but user details not found in Firestore.");
        }
      }
    } catch (error) {
      alert("❌ " + error.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card p-4 shadow-lg" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">{isRegister ? "Register" : "Login"}</h3>
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="form-control mb-2"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="form-control mb-2"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="bloodType"
                placeholder="Blood Type"
                className="form-control mb-2"
                value={formData.bloodType}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="form-control mb-2"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <select
                name="gender"
                className="form-control mb-2"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-2"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-2"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary w-100">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>
        <p className="text-center mt-3">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button className="btn btn-link p-0" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
