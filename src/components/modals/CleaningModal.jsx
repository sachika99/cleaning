import React, { useState, useEffect } from 'react';
import { Home, Bath, Flower2, DollarSign, User, MapPin, Phone, Mail, ArrowRight, CheckCircle, X } from 'lucide-react';
import './CleaningModal.css';
import { Player } from '@lottiefiles/react-lottie-player';
import SwipeUpAnimation from "../../assets/blue loading.json";

export default function CleaningModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);
  const [floors, setFloors] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    location: '',
    phone: '',
    email: ''
  });

  const ROOM_PRICE = 20;
  const BATHROOM_PRICE = 30;
  
  const totalCost = (rooms * ROOM_PRICE) + (bathrooms * BATHROOM_PRICE);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const handleProceed = () => {
    setStep(2);
  };

  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxw_hbK15otVp5Tlay4mrlfGkK8-_Md7fGQJmxmSGWSr518C14rcFRL1k-e5ZOOp-zE2w/exec";

  const handleSubmit = async () => {
    if (!(customerInfo.name && customerInfo.location && customerInfo.phone && customerInfo.email)) {
      alert("Please fill all fields");
      return;
    }
    setIsSubmitting(true);
    const payload = {
      rooms,
      bathrooms,
      floors,
      totalCost,
      name: customerInfo.name,
      location: customerInfo.location,
      phone: customerInfo.phone,
      email: customerInfo.email
    };

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      
      if (result) {
        setIsSubmitting(false);
        setSubmitted(true);
      } else {
        setIsSubmitting(false);
        alert("Submission failed");
      }
    } catch (error) {
      setIsSubmitting(false);
      alert("Network error: " + error.message);
    }
  };

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      setStep(1);
      setSubmitted(false);
      setRooms(1);
      setBathrooms(1);
      setFloors(1);
      setCustomerInfo({ name: '', location: '', phone: '', email: '' });
      onClose();
    }, 200);
  };

  if (!isOpen) return null;

  if (submitted) {
    return (
      <div className={`cleaning-modal-overlay ${isVisible ? 'visible' : ''}`} onClick={handleClose}>
        <div className="cleaning-modal-container confirmation-modal" onClick={(e) => e.stopPropagation()}>
          <button className="cleaning-modal-close-btn" onClick={handleClose}>
            <X className="icon-close" />
          </button>
          
          <div className="confirmation-content">
            <div className="confirmation-icon">
              <CheckCircle style={{ width: '80px', height: '80px', color: '#10b981' }} />
            </div>
            <h2 className="confirmation-title">Booking Confirmed!</h2>
            <p className="confirmation-message">
              Thank you, {customerInfo.name}! We've received your booking request.
            </p>
            <div className="confirmation-summary">
              <h3 className="summary-title">Booking Summary</h3>
              <div className="summary-details">
                <p><span className="summary-label">Rooms:</span> {rooms} × ${ROOM_PRICE} = ${rooms * ROOM_PRICE}</p>
                <p><span className="summary-label">Bathrooms:</span> {bathrooms} × ${BATHROOM_PRICE} = ${bathrooms * BATHROOM_PRICE}</p>
                <p><span className="summary-label">Floors:</span> {floors}</p>
                <div className="summary-divider"></div>
                <p className="summary-total">Total: ${totalCost}</p>
              </div>
            </div>
            <button className="confirmation-btn" onClick={handleClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`cleaning-modal-overlay ${isVisible ? 'visible' : ''}`} onClick={handleClose}>
      <div className="cleaning-modal-container" onClick={(e) => e.stopPropagation()} style={isSubmitting ? { pointerEvents: 'none' } : {}}>
        <button className="cleaning-modal-close-btn" onClick={handleClose}>
          <X className="icon-close" />
        </button>
        {step === 1 && (
          <div className="cleaning-modal-header">
            <div className="header-text">
              <p className="modal-subtitle">Professional cleaning at affordable rates</p>
              <h2 className="modal-prices">Per Rooms: ${ROOM_PRICE} | Per Bathroom: ${BATHROOM_PRICE}</h2>
            </div>
          </div>
        )}

        <div className="cleaning-modal-content">
          {step === 1 ? (
            <div>
              <div className="input-grid">
                <div className="input-group">
                  <label className="input-label">
                    <div className="label-icon">
                      <Home className="icon" />
                    </div>
                    Rooms
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={rooms}
                    onChange={(e) => setRooms(Math.max(1, parseInt(e.target.value) || 1))}
                    className="input-field"
                    placeholder="1"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">
                    <div className="label-icon">
                      <Bath className="icon" />
                    </div>
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={bathrooms}
                    onChange={(e) => setBathrooms(Math.max(1, parseInt(e.target.value) || 1))}
                    className="input-field"
                    placeholder="1"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">
                    <div className="label-icon">
                      <Flower2 className="icon" />
                    </div>
                    Floors
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={floors}
                    onChange={(e) => setFloors(Math.max(1, parseInt(e.target.value) || 1))}
                    className="input-field"
                    placeholder="1"
                  />
                </div>
              </div>

              <div className="total-cost">
                <div className="total-content">
                  <p className="total-label">Total Cleaning Cost</p>
                  <div className="total-amount">
                    <DollarSign className="dollar-icon" />
                    <span className="total-value">{totalCost}</span>
                    <span className="total-cents">.00</span>
                  </div>
                </div>

                <div className="hint-action-row">
                  <p className="total-hint">
                    {rooms} room(s) × ${ROOM_PRICE} + {bathrooms} bathroom(s) × ${BATHROOM_PRICE}
                  </p>
                  <button className="submit-btn" onClick={handleProceed}>
                    Proceed to Contact Info 
                    <ArrowRight style={{ width: '1rem', height: '1rem', marginLeft: '0.5rem' }} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="contact-title">Enter Your Contact Information</h3>

              <div className="input-grid">
                <div className="input-group">
                  <label className="input-label">
                    <div className="label-icon">
                      <User className="icon" />
                    </div>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={customerInfo.name}
                    onChange={handleInputChange}
                    required
                    className="input-field input-field-text"
                    placeholder="John Doe"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">
                    <div className="label-icon">
                      <MapPin className="icon" />
                    </div>
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={customerInfo.location}
                    onChange={handleInputChange}
                    required
                    className="input-field input-field-text"
                    placeholder="123 Main St"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">
                    <div className="label-icon">
                      <Phone className="icon" />
                    </div>
                    Telephone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    required
                    className="input-field input-field-text"
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">
                    <div className="label-icon">
                      <Mail className="icon" />
                    </div>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={customerInfo.email}
                    onChange={handleInputChange}
                    required
                    className="input-field input-field-text"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="action-buttons">
                <button className="back-btn" onClick={() => setStep(1)}>
                  Back
                </button>
                <button className="confirm-btn" onClick={handleSubmit}>
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {isSubmitting && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000002
        }}>
          <Player
            autoplay
            loop
            src={SwipeUpAnimation}
            style={{ width: 280, height: 280 }}
          />
        </div>
      )}
    </div>
  );
}