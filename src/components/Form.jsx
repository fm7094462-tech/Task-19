import { useState } from "react";

function Form() {
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "Arcade",
    billing: "Monthly",
    addons: [],
  });

  const plans = {
    Arcade: { Monthly: 9, Yearly: 90 },
    Advanced: { Monthly: 12, Yearly: 120 },
    Pro: { Monthly: 15, Yearly: 150 },
  };

  const addons = [
    { name: "Online service", description: "Access to multiplayer games", Monthly: 1, Yearly: 10 },
    { name: "Larger storage", description: "Extra 1TB of cloud save", Monthly: 2, Yearly: 20 },
    { name: "Customizable profile", description: "Custom theme on your profile", Monthly: 2, Yearly: 20 },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddonChange = (e) => {
    const { value, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      addons: checked
        ? [...prev.addons, value]
        : prev.addons.filter((item) => item !== value),
    }));
  };

  const nextStep = (e) => {
    const form = e.currentTarget.closest("form");

    if (currentStep === 1 && !form.reportValidity()) return;

    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const planPrice = plans[formData.plan][formData.billing];

  const addonsPrice = addons
    .filter((addon) => formData.addons.includes(addon.name))
    .reduce((total, addon) => total + addon[formData.billing], 0);

  const total = planPrice + addonsPrice;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your form has been submitted successfully.");
  };

  const steps = ["YOUR INFO", "SELECT PLAN", "ADD-ONS", "SUMMARY"];

  return (
    <div className="form-container">
      <aside className="sidebar">
        {steps.map((step, index) => (
          <div
            className={`step ${currentStep === index + 1 ? "active" : ""}`}
            key={step}
          >
            <span>{index + 1}</span>
            <div>
              <small>STEP {index + 1}</small>
              <p>{step}</p>
            </div>
          </div>
        ))}
      </aside>

      <form className="form-content" onSubmit={handleSubmit}>
        {currentStep === 1 && (
          <>
            <h1>Personal info</h1>
            <p>Please provide your name, email address, and phone number.</p>

            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Stephen King"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="e.g. stephenking@lorem.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="e.g. +1 234 567 890"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </>
        )}

        {currentStep === 2 && (
          <>
            <h1>Select your plan</h1>
            <p>You have the option of monthly or yearly billing.</p>

            <div className="plans-list">
              {Object.keys(plans).map((plan) => (
                <label
                  className={`plan-card ${formData.plan === plan ? "selected" : ""}`}
                  key={plan}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={plan}
                    checked={formData.plan === plan}
                    onChange={handleChange}
                  />
                  <div>
                    <strong>{plan}</strong>
                    <p>
                      ${plans[plan][formData.billing]}/
                      {formData.billing === "Monthly" ? "mo" : "yr"}
                    </p>
                    {formData.billing === "Yearly" && (
                      <small>2 months free</small>
                    )}
                  </div>
                </label>
              ))}
            </div>

            <div className="billing-toggle">
              <span className={formData.billing === "Monthly" ? "chosen" : ""}>
                Monthly
              </span>
              <button
                type="button"
                className="toggle-button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    billing: prev.billing === "Monthly" ? "Yearly" : "Monthly",
                  }))
                }
                aria-label="Switch billing period"
              >
                <span className={formData.billing === "Yearly" ? "yearly" : ""}></span>
              </button>
              <span className={formData.billing === "Yearly" ? "chosen" : ""}>
                Yearly
              </span>
            </div>
          </>
        )}

        {currentStep === 3 && (
          <>
            <h1>Pick add-ons</h1>
            <p>Add-ons help enhance your gaming experience.</p>

            <div className="addons-list">
              {addons.map((addon) => (
                <label
                  className={`addon-card ${formData.addons.includes(addon.name) ? "selected" : ""}`}
                  key={addon.name}
                >
                  <input
                    type="checkbox"
                    value={addon.name}
                    checked={formData.addons.includes(addon.name)}
                    onChange={handleAddonChange}
                  />
                  <div className="addon-info">
                    <strong>{addon.name}</strong>
                    <p>{addon.description}</p>
                  </div>
                  <span className="addon-price">
                    +${addon[formData.billing]}/{formData.billing === "Monthly" ? "mo" : "yr"}
                  </span>
                </label>
              ))}
            </div>
          </>
        )}

        {currentStep === 4 && (
          <>
            <h1>Finishing up</h1>
            <p>Double-check everything looks OK before confirming.</p>

            <div className="summary-box">
              <div className="summary-plan">
                <div>
                  <strong>
                    {formData.plan} ({formData.billing})
                  </strong>
                  <button type="button" onClick={() => setCurrentStep(2)}>
                    Change
                  </button>
                </div>
                <strong>
                  ${planPrice}/{formData.billing === "Monthly" ? "mo" : "yr"}
                </strong>
              </div>

              {formData.addons.map((name) => {
                const addon = addons.find((item) => item.name === name);

                return (
                  <div className="summary-addon" key={name}>
                    <span>{name}</span>
                    <strong>
                      +${addon[formData.billing]}/{formData.billing === "Monthly" ? "mo" : "yr"}
                    </strong>
                  </div>
                );
              })}
            </div>

            <div className="summary-total">
              <span>Total (per {formData.billing === "Monthly" ? "month" : "year"})</span>
              <strong>
                ${total}/{formData.billing === "Monthly" ? "mo" : "yr"}
              </strong>
            </div>

            <div className="customer-info">
              <p>Name: {formData.name}</p>
              <p>Email: {formData.email}</p>
              <p>Phone: {formData.phone}</p>
            </div>
          </>
        )}

        <div className="form-buttons">
          {currentStep > 1 && (
            <button type="button" className="back-button" onClick={prevStep}>
              Go Back
            </button>
          )}

          {currentStep < 4 ? (
            <button type="button" onClick={nextStep}>
              Next Step
            </button>
          ) : (
            <button type="submit">Confirm</button>
          )}
        </div>
      </form>
    </div>
  );
}

export default Form;