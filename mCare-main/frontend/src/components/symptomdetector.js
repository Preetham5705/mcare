import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// Example mini-database (replace with Firebase later)
const symptomsDB = {
  initial: ["Fever", "Cough", "Headache", "Fatigue"],
  Fever: ["Chills", "Sweating", "Body Pain"],
  Cough: ["Sore Throat", "Shortness of Breath"],
  Headache: ["Nausea", "Blurred Vision"],
  Fatigue: ["Weakness", "Dizziness"],
  // Example final mapping
  "Fever+Cough": { disease: "Flu", severity: 60 },
  "Headache+Fatigue": { disease: "Migraine", severity: 80 },
};

function SymptomDetector() {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState([]);
  const [nextSymptoms, setNextSymptoms] = useState([]);
  const [result, setResult] = useState(null);

  const handleNext = () => {
    if (step === 1) {
      let related = [];
      selected.forEach((s) => {
        if (symptomsDB[s]) related = [...related, ...symptomsDB[s]];
      });
      setNextSymptoms([...new Set(related)]);
      setStep(2);
    } else if (step === 2) {
      const key = selected.sort().join("+");
      if (symptomsDB[key]) {
        setResult(symptomsDB[key]);
        setStep(3);
      } else {
        setResult({ disease: "Unknown Condition", severity: 40 });
        setStep(3);
      }
    }
  };

  const handleSelect = (symptom) => {
    setSelected((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  return (
    <div className="container text-white my-5">
      <h2 className="mb-4">Symptom Detector</h2>

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h5>Select your symptoms:</h5>
          {symptomsDB.initial.map((symptom) => (
            <div key={symptom} className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                onChange={() => handleSelect(symptom)}
              />
              <label className="form-check-label">{symptom}</label>
            </div>
          ))}
          <button className="btn btn-primary mt-3" onClick={handleNext}>
            Next →
          </button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h5>Related symptoms:</h5>
          {nextSymptoms.map((symptom) => (
            <div key={symptom} className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                onChange={() => handleSelect(symptom)}
              />
              <label className="form-check-label">{symptom}</label>
            </div>
          ))}
          <button className="btn btn-primary mt-3" onClick={handleNext}>
            Next →
          </button>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && result && (
        <div className="mt-4">
          <h4>Disease Prediction: {result.disease}</h4>

          {/* Severity Meter */}
          <div className="progress mt-3">
            <div
              className={`progress-bar ${
                result.severity > 70 ? "bg-danger" : "bg-success"
              }`}
              role="progressbar"
              style={{ width: result.severity + "%" }}
            >
              {result.severity}%
            </div>
          </div>

          {/* Emergency Button */}
          {result.severity > 70 && (
            <button className="btn btn-danger mt-3">
              <i className="bi bi-telephone-fill"></i> Emergency Helpline
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default SymptomDetector;
