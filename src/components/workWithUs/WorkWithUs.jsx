import React, { useState } from 'react';
import './WorkWithUs.css';
import cleaningAnimation from "../../assets/friends.json";
import { Player } from '@lottiefiles/react-lottie-player';
import { CheckCircle, X } from 'lucide-react';
import SwipeUpAnimation from "../../assets/blue loading.json";

export default function WorkWithUs() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    workType: ''
  });

  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxw_hbK15otVp5Tlay4mrlfGkK8-_Md7fGQJmxmSGWSr518C14rcFRL1k-e5ZOOp-zE2w/exec";

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.age || !formData.workType) return;

    setIsSubmitting(true);

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          type: "hiring",
          name: formData.name,
          email: formData.email,
          age: formData.age,
          workType: formData.workType
        })
      });

      setIsSubmitting(false);
      setIsSubmitted(true);

    } catch (err) {
      setIsSubmitting(false);
      alert("Submission failed. Please try again.");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setIsSubmitted(false);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', age: '', workType: '' });
  };

  return (
    <>
      <div className="work-with-us-container">
        <div className="work-with-us-grid">
          <div className="image-section">
            <Player autoplay loop src={cleaningAnimation} />
          </div>

          <div className="content-section">
            <div className="badge">Join Our Team</div>

            <h2 className="main-heading">Want to work with us?</h2>

            <p className="description">
              We're always looking for dedicated individuals to join our team.
              Share your information and our team will contact you soon.
            </p>

            <button onClick={() => setIsModalOpen(true)} className="apply-button">
              Apply Now
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container" style={isSubmitting ? { pointerEvents: 'none' } : {}}>
            <button onClick={handleClose} className="modal-close">
              <X />
            </button>

            {!isSubmitted ? (
              <>
                <h3 className="modal-title">Join Our Team</h3>
                <p className="modal-subtitle">
                  Fill in your details and we'll contact you soon
                </p>

                <div className="form-container">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      min="18"
                      max="99"
                      className="form-input"
                      placeholder="Your age"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Type of Work</label>
                    <select
                      name="workType"
                      value={formData.workType}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Select work type</option>
                      <option value="window-cleaning">Window Cleaning</option>
                      <option value="general-cleaning">General Cleaning</option>
                      <option value="both">Both</option>
                    </select>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={!formData.name || !formData.email || !formData.age || !formData.workType}
                    className="submit-button"
                  >
                    Submit Application
                  </button>
                </div>
              </>
            ) : (
              <div className="confirmation-content">
                <div className="confirmation-icon">
                  <CheckCircle style={{ width: 80, height: 80, color: '#10b981' }} />
                </div>
                <h3 className="success-title">Application Submitted!</h3>
                <p className="success-text">
                  Thank you, {formData.name}. Your hiring request has been successfully registered.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {isSubmitting && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000002
        }}>
          <Player autoplay loop src={SwipeUpAnimation} style={{ width: 280, height: 280 }} />
        </div>
      )}
    </>
  );
}
