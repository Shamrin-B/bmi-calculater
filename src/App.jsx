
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
