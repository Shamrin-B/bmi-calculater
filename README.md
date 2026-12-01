

# Ex06 BMI Calculator
## Date: 

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

App.jsx
```

import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useSearchParams
} from "react-router-dom";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">♥</span>
        Fitora
      </Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/bmi">BMI Calculator</Link>
      </div>
      <Link to="/bmi" className="nav-button">Get Started ↗</Link>
    </nav>
  );
}

function Home() {
  return (
    <>
      <Navbar />
      <main className="home-page">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">✦ YOUR PERSONAL WELLNESS SPACE</span>
            <h1>
              A healthier you,
              <span> starts here.</span>
            </h1>
            <p>
              Understand your Body Mass Index and take
              a small step towards a healthier lifestyle.
            </p>
            <Link to="/bmi" className="primary-button">
              Calculate My BMI <span>→</span>
            </Link>
            <div className="hero-note">
              <span>✓</span> Simple, quick and free
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle">
              <div className="art-inner">
                <span className="art-heart">♥</span>
                <strong>YOUR<br />HEALTH</strong>
                <small>MATTERS EVERY DAY</small>
              </div>
            </div>
            <div className="floating-card card-one">
              <span>✦</span> Your wellness journey
            </div>
            <div className="floating-card card-two">
              <strong>100%</strong>
              <small>Free to use</small>
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="section-heading">
            <span className="eyebrow">KNOW YOUR BODY</span>
            <h2>What is BMI?</h2>
            <p>
              BMI stands for Body Mass Index. It is a screening
              measure calculated using your height and weight.
            </p>
          </div>

          <div className="info-grid">
            <div className="info-card">
              <span className="info-icon">⚖</span>
              <h3>Know your BMI</h3>
              <p>Calculate your BMI using your height and weight.</p>
            </div>
            <div className="info-card">
              <span className="info-icon">◉</span>
              <h3>Understand your range</h3>
              <p>See which standard adult BMI category you fall into.</p>
            </div>
            <div className="info-card">
              <span className="info-icon">♡</span>
              <h3>Stay informed</h3>
              <p>Get simple guidance to support your wellness journey.</p>
            </div>
          </div>
        </section>

        <footer>Made with ♥ for a healthier you · Fitora</footer>
      </main>
    </>
  );
}

function Calculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!Number.isFinite(h) || !Number.isFinite(w) ||
        h <= 0 || w <= 0 || h > 300 || w > 500) {
      setError("Please enter valid height and weight values.");
      return;
    }

    navigate(`/result?height=${h}&weight=${w}`);
  }

  return (
    <>
      <Navbar />
      <main className="form-page">
        <div className="form-heading">
          <span className="eyebrow">YOUR WELLNESS CHECK-IN</span>
          <h1>Let's calculate your BMI.</h1>
          <p>Enter your details below to discover your BMI range.</p>
        </div>

        <div className="calculator-card">
          <div className="card-top">
            <div>
              <span className="step-label">PERSONAL DETAILS</span>
              <h2>Your measurements</h2>
            </div>
            <span className="card-symbol">✦</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="height">Height</label>
              <div className="input-wrap">
                <span className="field-icon">↕</span>
                <input
                  id="height"
                  type="number"
                  min="1"
                  max="300"
                  step="0.1"
                  placeholder="Enter your height"
                  value={height}
                  onChange={(e) => {
                    setHeight(e.target.value);
                    setError("");
                  }}
                  required
                />
                <span className="unit">cm</span>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="weight">Weight</label>
              <div className="input-wrap">
                <span className="field-icon">⚖</span>
                <input
                  id="weight"
                  type="number"
                  min="0.1"
                  max="500"
                  step="0.1"
                  placeholder="Enter your weight"
                  value={weight}
                  onChange={(e) => {
                    setWeight(e.target.value);
                    setError("");
                  }}
                  required
                />
                <span className="unit">kg</span>
              </div>
            </div>

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="primary-button full-button">
              Calculate My BMI <span>→</span>
            </button>
          </form>

          <div className="privacy-note">
            <span>♢</span> Your measurements are used only for this calculation.
          </div>
        </div>

        <Link to="/" className="back-link">← Back to home</Link>
      </main>
      <footer>Made with ♥ for a healthier you · Fitora</footer>
    </>
  );
}

function Result() {
  const [params] = useSearchParams();

  const height = Number(params.get("height"));
  const weight = Number(params.get("weight"));

  const valid =
    params.has("height") &&
    params.has("weight") &&
    Number.isFinite(height) &&
    Number.isFinite(weight) &&
    height > 0 &&
    weight > 0 &&
    height <= 300 &&
    weight <= 500;

  if (!valid) {
    return (
      <>
        <Navbar />
        <main className="form-page">
          <div className="calculator-card result-card">
            <h1>Let's start again</h1>
            <p>Please enter valid height and weight details first.</p>
            <Link to="/bmi" className="primary-button full-button">
              Go to Calculator →
            </Link>
          </div>
        </main>
      </>
    );
  }

  const bmi = weight / Math.pow(height / 100, 2);

  let category;
  let description;
  let advice;
  let categoryClass;

  if (bmi < 18.5) {
    category = "Underweight";
    description = "Your BMI is below the standard adult reference range.";
    advice = "Consider discussing your nutrition and weight with a healthcare professional.";
    categoryClass = "underweight";
  } else if (bmi < 25) {
    category = "Normal";
    description = "Your BMI is within the standard adult reference range.";
    advice = "Continue supporting your wellbeing with balanced nutrition and regular activity.";
    categoryClass = "normal";
  } else if (bmi < 30) {
    category = "Overweight";
    description = "Your BMI is above the standard adult reference range.";
    advice = "Consider discussing your health goals and lifestyle with a healthcare professional.";
    categoryClass = "overweight";
  } else {
    category = "Obese";
    description = "Your BMI is in the higher adult screening range.";
    advice = "A healthcare professional can help you understand your individual health needs.";
    categoryClass = "obese";
  }

  const percentage = Math.min(
    100,
    Math.max(0, ((bmi - 15) / 25) * 100)
  );

  return (
    <>
      <Navbar />
      <main className="result-page">
        <div className="result-heading">
          <span className="eyebrow">YOUR PERSONAL REPORT</span>
          <h1>Your results are ready!</h1>
          <p>Here's an overview of your Body Mass Index.</p>
        </div>

        <div className="result-layout">
          <section className="score-card">
            <span className="step-label">YOUR BMI SCORE</span>

            <div className={`score-circle ${categoryClass}`}>
              <div className="score-inner">
                <span>Your BMI</span>
                <strong>{bmi.toFixed(1)}</strong>
                <small>kg/m²</small>
              </div>
            </div>

            <span className={`category-pill ${categoryClass}`}>
              {category}
            </span>

            <p className="score-description">{description}</p>

            <div className="measurement-row">
              <div>
                <span>HEIGHT</span>
                <strong>{height} cm</strong>
              </div>
              <div>
                <span>WEIGHT</span>
                <strong>{weight} kg</strong>
              </div>
            </div>
          </section>

          <section className="range-card">
            <span className="step-label">UNDERSTAND YOUR RESULT</span>
            <h2>BMI categories</h2>
            <p className="range-intro">
              Standard adult BMI screening categories.
            </p>

            <div className="range-list">
              <div className={`range-item ${categoryClass === "underweight" ? "selected" : ""}`}>
                <span className="range-dot blue"></span>
                <span>Underweight</span>
                <strong>Below 18.5</strong>
              </div>
              <div className={`range-item ${categoryClass === "normal" ? "selected" : ""}`}>
                <span className="range-dot green"></span>
                <span>Normal</span>
                <strong>18.5 – 24.9</strong>
              </div>
              <div className={`range-item ${categoryClass === "overweight" ? "selected" : ""}`}>
                <span className="range-dot yellow"></span>
                <span>Overweight</span>
                <strong>25 – 29.9</strong>
              </div>
              <div className={`range-item ${categoryClass === "obese" ? "selected" : ""}`}>
                <span className="range-dot red"></span>
                <span>Obese</span>
                <strong>30 or above</strong>
              </div>
            </div>

            <div className="advice-box">
              <span>✦ A little guidance</span>
              <p>{advice}</p>
            </div>
          </section>
        </div>

        <div className="result-actions">
          <Link to="/bmi" className="primary-button">
            Calculate Again →
          </Link>
          <Link to="/" className="secondary-button">
            Back to Home
          </Link>
        </div>

        <p className="disclaimer">
          BMI is a screening tool, not a medical diagnosis. Adult BMI
          categories may not be appropriate for children, teenagers or pregnancy.
        </p>
      </main>
      <footer>Made with ♥ for a healthier you · Fitora</footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<Calculator />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```
App.css
```
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #29213b;
  background: #faf8ff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-width: 320px;
  min-height: 100vh;
  background: #faf8ff;
}

a {
  text-decoration: none;
  color: inherit;
}

button, input {
  font: inherit;
}

.navbar {
  height: 82px;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #eee9f5;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: Manrope, sans-serif;
  font-size: 25px;
  font-weight: 800;
  color: #4c287c;
}

.brand-icon {
  width: 37px;
  height: 37px;
  display: grid;
  place-items: center;
  background: #eee5ff;
  border-radius: 12px;
  color: #854bd1;
}

.nav-links {
  display: flex;
  gap: 35px;
  color: #716b7c;
  font-size: 14px;
  font-weight: 600;
}

.nav-links a:hover,
.back-link:hover {
  color: #854bd1;
}

.nav-button {
  padding: 12px 20px;
  background: #7041aa;
  border-radius: 10px;
  color: white;
  font-size: 13px;
  font-weight: 700;
}

.home-page {
  overflow: hidden;
}

.hero {
  min-height: 510px;
  padding: 70px 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  background: linear-gradient(115deg, #f7f2ff 0%, #eee4ff 55%, #e4d5ff 100%);
}

.hero-content {
  max-width: 550px;
}

.eyebrow {
  color: #8655bf;
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 800;
}

.hero h1,
.form-heading h1,
.result-heading h1 {
  margin-top: 20px;
  font-family: Manrope, sans-serif;
  font-size: clamp(36px, 5vw, 57px);
  line-height: 1.15;
  letter-spacing: -2px;
  color: #302044;
}

.hero h1 span {
  display: block;
  color: #8850c8;
}

.hero-content > p,
.form-heading > p,
.result-heading > p {
  max-width: 440px;
  margin-top: 20px;
  color: #777080;
  font-size: 16px;
  line-height: 1.8;
}

.primary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-top: 28px;
  padding: 16px 24px;
  background: linear-gradient(110deg, #8050bd, #63369e);
  border: 0;
  border-radius: 12px;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 8px 20px #7546a52b;
  transition: transform .2s, box-shadow .2s;
}

.primary-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px #7546a53d;
}

.hero-note {
  margin-top: 22px;
  color: #777080;
  font-size: 12px;
}

.hero-note span {
  color: #5b9a76;
  margin-right: 7px;
}

.hero-art {
  width: 360px;
  height: 330px;
  position: relative;
  display: grid;
  place-items: center;
}

.art-circle {
  width: 270px;
  height: 270px;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, #b58be7, #7142ac);
  border-radius: 50%;
  box-shadow: 0 25px 55px #7951a54a;
}

.art-inner {
  width: 210px;
  height: 210px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid #ffffff75;
  border-radius: 50%;
  color: white;
  text-align: center;
}

.art-heart {
  font-size: 40px;
  margin-bottom: 10px;
}

.art-inner strong {
  font-family: Manrope, sans-serif;
  font-size: 23px;
  letter-spacing: 2px;
  line-height: 1.3;
}

.art-inner small {
  margin-top: 10px;
  font-size: 9px;
  letter-spacing: 2px;
}

.floating-card {
  position: absolute;
  padding: 14px 18px;
  background: white;
  border: 1px solid #eee5fa;
  border-radius: 13px;
  box-shadow: 0 10px 30px #583c7720;
  color: #59416f;
  font-size: 12px;
  font-weight: 700;
}

.card-one {
  top: 35px;
  left: -15px;
}

.card-one span {
  color: #a66add;
  margin-right: 5px;
}

.card-two {
  bottom: 30px;
  right: -5px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.card-two strong {
  font-size: 20px;
  color: #7545ad;
}

.card-two small {
  color: #89818f;
  font-weight: 500;
}

.info-section {
  padding: 75px 10%;
}

.section-heading {
  max-width: 560px;
  margin: auto;
  text-align: center;
}

.section-heading h2,
.range-card h2 {
  margin-top: 12px;
  font-family: Manrope, sans-serif;
  font-size: 32px;
  color: #302044;
}

.section-heading p {
  margin-top: 12px;
  color: #7d7685;
  line-height: 1.7;
  font-size: 14px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-top: 40px;
}

.info-card {
  padding: 28px;
  background: white;
  border: 1px solid #eee9f5;
  border-radius: 17px;
  box-shadow: 0 7px 24px #4d32700a;
}

.info-icon {
  width: 45px;
  height: 45px;
  display: grid;
  place-items: center;
  background: #f1eaff;
  border-radius: 13px;
  color: #8050bd;
  font-size: 22px;
}

.info-card h3 {
  margin-top: 19px;
  font-size: 16px;
  color: #453354;
}

.info-card p {
  margin-top: 9px;
  color: #89818f;
  font-size: 13px;
  line-height: 1.7;
}

footer {
  padding: 25px;
  text-align: center;
  color: #958c9e;
  font-size: 12px;
  border-top: 1px solid #eee9f5;
}

/* Calculator page */

.form-page,
.result-page {
  min-height: calc(100vh - 135px);
  padding: 65px 20px;
  background:
    radial-gradient(circle at 10% 10%, #eee4ff 0, transparent 35%),
    #faf8ff;
}

.form-heading,
.result-heading {
  text-align: center;
  margin-bottom: 30px;
}

.form-heading h1,
.result-heading h1 {
  font-size: clamp(30px, 4vw, 42px);
  letter-spacing: -1.5px;
}

.form-heading > p,
.result-heading > p {
  margin: 12px auto 0;
  font-size: 14px;
}

.calculator-card {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 35px;
  background: white;
  border: 1px solid #eee8f5;
  border-radius: 20px;
  box-shadow: 0 15px 45px #52347512;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 27px;
}

.step-label {
  color: #9873bd;
  font-size: 10px;
  letter-spacing: 1.5px;
  font-weight: 800;
}

.card-top h2 {
  margin-top: 8px;
  font-family: Manrope, sans-serif;
  font-size: 22px;
  color: #352447;
}

.card-symbol {
  width: 45px;
  height: 45px;
  display: grid;
  place-items: center;
  background: #f0e8ff;
  color: #8c5ac4;
  border-radius: 13px;
  font-size: 22px;
}

.field-group {
  margin-bottom: 22px;
}

.field-group label {
  display: block;
  margin-bottom: 10px;
  color: #50465c;
  font-size: 13px;
  font-weight: 700;
}

.input-wrap {
  height: 55px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 15px;
  background: #fbfaff;
  border: 1px solid #e9e2f1;
  border-radius: 11px;
  transition: border .2s, box-shadow .2s;
}

.input-wrap:focus-within {
  border-color: #9b70cf;
  box-shadow: 0 0 0 3px #a77cda1c;
}

.field-icon {
  color: #9567c4;
  font-size: 19px;
}

.input-wrap input {
  width: 100%;
  min-width: 0;
  background: transparent;
  border: 0;
  outline: 0;
  color: #382a48;
  font-size: 14px;
}

.input-wrap input::placeholder {
  color: #b0a8b8;
}

.unit {
  color: #8665a8;
  font-size: 12px;
  font-weight: 700;
}

.full-button {
  width: 100%;
  margin-top: 8px;
}

.privacy-note {
  margin-top: 22px;
  color: #9b94a1;
  font-size: 11px;
  text-align: center;
}

.privacy-note span {
  color: #9566c4;
  margin-right: 5px;
}

.back-link {
  display: block;
  width: fit-content;
  margin: 25px auto 0;
  color: #8050bd;
  font-size: 13px;
  font-weight: 700;
}

.error-message {
  margin-bottom: 12px;
  color: #d64e66;
  font-size: 12px;
}

/* Results page */

.result-page {
  padding-top: 55px;
}

.result-layout {
  max-width: 920px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 22px;
}

.score-card,
.range-card {
  padding: 30px;
  background: white;
  border: 1px solid #eee8f5;
  border-radius: 20px;
  box-shadow: 0 12px 35px #5234750d;
}

.score-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.score-circle {
  width: 190px;
  height: 190px;
  display: grid;
  place-items: center;
  margin: 23px 0 18px;
  border-radius: 50%;
  background: conic-gradient(#9b70d0 0% 72%, #eee5f8 72% 100%);
  position: relative;
}

.score-circle::before {
  content: "";
  position: absolute;
  width: 164px;
  height: 164px;
  background: white;
  border-radius: 50%;
}

.score-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.score-inner span {
  color: #96899f;
  font-size: 12px;
}

.score-inner strong {
  color: #56347d;
  font-family: Manrope, sans-serif;
  font-size: 43px;
  line-height: 1.3;
}

.score-inner small {
  color: #a69cab;
  font-size: 11px;
}

.category-pill {
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 800;
}

.category-pill.underweight { background: #e6f0ff; color: #3972b5; }
.category-pill.normal { background: #e2f6eb; color: #338257; }
.category-pill.overweight { background: #fff3d9; color: #a77a24; }
.category-pill.obese { background: #ffe6e8; color: #bd4d5b; }

.score-description {
  max-width: 280px;
  margin: 16px 0 23px;
  color: #8b8392;
  font-size: 12px;
  line-height: 1.7;
}

.measurement-row {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-top: 1px solid #f0ebf4;
  padding-top: 20px;
}

.measurement-row div {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.measurement-row div + div {
  border-left: 1px solid #f0ebf4;
}

.measurement-row span {
  color: #a198a9;
  font-size: 10px;
  letter-spacing: 1px;
}

.measurement-row strong {
  color: #4c3a5d;
  font-size: 17px;
}

.range-card h2 {
  font-size: 24px;
}

.range-intro {
  margin: 9px 0 22px;
  color: #918998;
  font-size: 12px;
}

.range-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.range-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px;
  border: 1px solid #f0ebf4;
  border-radius: 10px;
  color: #756c7e;
  font-size: 12px;
}

.range-item strong {
  margin-left: auto;
  color: #51465c;
  font-size: 11px;
}

.range-item.selected {
  background: #f6f0ff;
  border-color: #d7c2ef;
  color: #603d87;
  font-weight: 800;
}

.range-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.range-dot.blue { background: #6ca6e8; }
.range-dot.green { background: #58b982; }
.range-dot.yellow { background: #eab54f; }
.range-dot.red { background: #e87883; }

.advice-box {
  margin-top: 23px;
  padding: 17px;
  background: #f6f0ff;
  border-radius: 12px;
}

.advice-box span {
  color: #7546a5;
  font-size: 12px;
  font-weight: 800;
}

.advice-box p {
  margin-top: 8px;
  color: #786b86;
  font-size: 12px;
  line-height: 1.7;
}

.result-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 27px 0 15px;
}

.result-actions .primary-button {
  margin-top: 0;
}

.secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 23px;
  border: 1px solid #d9c8ec;
  border-radius: 12px;
  color: #7041a0;
  font-size: 13px;
  font-weight: 700;
}

.disclaimer {
  max-width: 620px;
  margin: 20px auto 0;
  color: #a29aa8;
  font-size: 11px;
  line-height: 1.7;
  text-align: center;
}

.result-card {
  text-align: center;
}

.result-card p {
  margin: 15px 0;
  color: #81788b;
}

/* Responsive layout */

@media (max-width: 750px) {
  .navbar {
    height: 70px;
    padding: 0 5%;
  }

  .nav-links {
    display: none;
  }

  .hero {
    padding: 55px 7%;
    flex-direction: column;
    text-align: center;
  }

  .hero-content > p {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-art {
    width: 100%;
    max-width: 340px;
    height: 300px;
  }

  .info-section {
    padding: 55px 7%;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .result-layout {
    grid-template-columns: 1fr;
    max-width: 480px;
  }
}

@media (max-width: 420px) {
  .brand {
    font-size: 21px;
  }

  .nav-button {
    padding: 10px 12px;
    font-size: 11px;
  }

  .calculator-card,
  .score-card,
  .range-card {
    padding: 23px 19px;
  }

  .form-page,
  .result-page {
    padding: 40px 14px;
  }

  .range-item {
    gap: 7px;
    font-size: 11px;
  }

  .range-item strong {
    font-size: 10px;
  }
}
```

## OUTPUT

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
