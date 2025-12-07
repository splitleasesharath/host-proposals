import { useState } from 'react';
import './Footer.css';

interface FooterProps {
  userEmail?: string;
  referralCode?: string;
}

export function Footer({ userEmail = 'user@example.com', referralCode = '1690289847404x238941120515853380' }: FooterProps) {
  const [referralMethod, setReferralMethod] = useState<'text' | 'email' | 'link'>('email');
  const [referralInput, setReferralInput] = useState('');
  const [listingUrl, setListingUrl] = useState('');

  const referralLink = `www.split.lease/?referral=${referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    alert('Link copied to clipboard!');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          {/* For Hosts Column */}
          <div className="footer-column">
            <h4 className="footer-heading">For Hosts</h4>
            <ul className="footer-links">
              <li><a href="#">List Property Now</a></li>
              <li><a href="#">How to List</a></li>
              <li><a href="#">Legal Section</a></li>
              <li><a href="#">Free House Manual</a></li>
              <li><a href="#">View FAQ</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><a href="#">About Periodic Tenancy</a></li>
              <li><a href="#">About the Team</a></li>
              <li><a href="#">Careers at Split Lease</a></li>
              <li><a href="#">View Blog</a></li>
            </ul>
            <button className="emergency-btn">
              Emergency assistance
            </button>
          </div>

          {/* Referral & Import Column */}
          <div className="footer-column referral-column">
            {/* Refer a Friend */}
            <div className="referral-section">
              <h4 className="footer-heading">
                Refer a friend
                <span className="referral-reward">You get $50 and they get $50 *after their first booking</span>
              </h4>

              <div className="referral-methods">
                <label className={`method-option ${referralMethod === 'text' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="referral-method"
                    checked={referralMethod === 'text'}
                    onChange={() => setReferralMethod('text')}
                  />
                  <span>Text</span>
                </label>
                <label className={`method-option ${referralMethod === 'email' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="referral-method"
                    checked={referralMethod === 'email'}
                    onChange={() => setReferralMethod('email')}
                  />
                  <span>Email</span>
                </label>
                <label className={`method-option ${referralMethod === 'link' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="referral-method"
                    checked={referralMethod === 'link'}
                    onChange={() => setReferralMethod('link')}
                  />
                  <span>Link</span>
                </label>
              </div>

              <div className="referral-input-group">
                {referralMethod === 'text' && (
                  <>
                    <input
                      type="tel"
                      placeholder="Your friend's phone number"
                      value={referralInput}
                      onChange={(e) => setReferralInput(e.target.value)}
                      className="referral-input"
                    />
                    <button className="referral-submit">Text referral</button>
                  </>
                )}
                {referralMethod === 'email' && (
                  <>
                    <input
                      type="email"
                      placeholder="Your friend's email address"
                      value={referralInput}
                      onChange={(e) => setReferralInput(e.target.value)}
                      className="referral-input"
                    />
                    <button className="referral-submit">Share now</button>
                  </>
                )}
                {referralMethod === 'link' && (
                  <>
                    <span className="referral-link">{referralLink}</span>
                    <button className="referral-submit copy-btn" onClick={handleCopyLink}>
                      Copy Link
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Import Listing */}
            <div className="import-section">
              <h4 className="footer-heading">Import your listing from another site</h4>
              <input
                type="url"
                placeholder="https:\\your-listing-link"
                value={listingUrl}
                onChange={(e) => setListingUrl(e.target.value)}
                className="import-input"
              />
              <div className="import-row">
                <input
                  type="email"
                  value={userEmail}
                  disabled
                  className="import-email"
                />
                <button className="import-submit">Submit</button>
              </div>
            </div>
          </div>
        </div>

        {/* Promo Section */}
        <div className="footer-promo">
          <div className="promo-item mobile-app">
            <div className="promo-content">
              <p>Now you can change your nights <em>on the go</em>.</p>
              <a href="#" className="app-store-badge">
                <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on App Store" />
              </a>
            </div>
          </div>

          <div className="promo-item alexa">
            <div className="promo-content">
              <p>Voice-controlled concierge, at your service.</p>
              <p className="alexa-command">"Alexa, enable Split Lease"</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-logo">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="white" strokeWidth="2"/>
              <path d="M10 16h12M16 10v12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <a href="#">Terms of Use</a>
          </div>
          <span className="copyright">© 2025 SplitLease</span>
        </div>
      </div>
    </footer>
  );
}
