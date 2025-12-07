import { useState } from 'react';
import { HostAccount } from '../types';
import './Header.css';

interface HeaderProps {
  host: HostAccount;
  messageCount?: number;
}

export function Header({ host, messageCount = 9 }: HeaderProps) {
  const [hostMenuOpen, setHostMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const hostMenuItems = [
    { label: 'Create House Manual', subtitle: 'Want to share your Home? Create a Free House Manual with AI' },
    { label: 'Manage Listing', subtitle: '' },
    { label: 'Legal Information', subtitle: 'Review most important policies' },
    { label: 'Ask a Specialist Co-host!', subtitle: 'Review most important policies' },
    { label: 'Manage Proposals', subtitle: '' },
  ];

  const profileMenuItems = [
    { label: 'My Profile', icon: '👤', badge: null },
    { label: 'Listings & Proposals', icon: '🏠', badge: '5' },
    { label: 'House Manuals', icon: '📋', badge: null },
    { label: 'Payout Setup', icon: '💳', badge: null },
    { label: 'Reviews Manager', icon: '⭐', badge: null },
    { label: 'Referral', icon: '🎁', badge: null },
    { label: 'Messages', icon: '💬', badge: messageCount > 0 ? `${messageCount}+` : null },
  ];

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <a href="/" className="header-logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="14" stroke="white" strokeWidth="2"/>
              <path d="M10 16h12M16 10v12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="logo-text">Split Lease</span>
        </a>

        {/* Host with Us Dropdown */}
        <div className="header-dropdown-wrapper">
          <button
            className="header-dropdown-trigger"
            onClick={() => {
              setHostMenuOpen(!hostMenuOpen);
              setProfileMenuOpen(false);
            }}
          >
            <span>Host with Us</span>
            <svg
              className={`dropdown-arrow ${hostMenuOpen ? 'open' : ''}`}
              width="12"
              height="12"
              viewBox="0 0 12 12"
            >
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </button>

          {hostMenuOpen && (
            <div className="header-dropdown-menu">
              {hostMenuItems.map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="dropdown-item"
                  onClick={() => setHostMenuOpen(false)}
                >
                  <span className="dropdown-item-label">{item.label}</span>
                  {item.subtitle && (
                    <span className="dropdown-item-subtitle">{item.subtitle}</span>
                  )}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Right Section */}
        <div className="header-right">
          {/* Messages Icon */}
          <button className="header-messages">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 5H3C2.45 5 2 5.45 2 6V18C2 18.55 2.45 19 3 19H21C21.55 19 22 18.55 22 18V6C22 5.45 21.55 5 21 5ZM21 7L12 12.5L3 7V6L12 11.5L21 6V7Z" fill="white"/>
            </svg>
            {messageCount > 0 && (
              <span className="message-badge">{messageCount}+</span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="header-dropdown-wrapper">
            <button
              className="header-profile-trigger"
              onClick={() => {
                setProfileMenuOpen(!profileMenuOpen);
                setHostMenuOpen(false);
              }}
            >
              <img
                src={host.avatar || `https://ui-avatars.com/api/?name=${host.firstName}+${host.lastName}&background=random`}
                alt={host.firstName}
                className="profile-avatar"
              />
              <span className="profile-name">{host.firstName}</span>
            </button>

            {profileMenuOpen && (
              <div className="header-dropdown-menu profile-menu">
                {profileMenuItems.map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="dropdown-item"
                    onClick={() => setProfileMenuOpen(false)}
                  >
                    <span className="dropdown-item-icon">{item.icon}</span>
                    <span className="dropdown-item-label">{item.label}</span>
                    {item.badge && (
                      <span className="dropdown-item-badge">{item.badge}</span>
                    )}
                  </a>
                ))}
                <div className="dropdown-divider"></div>
                <a href="#" className="dropdown-item sign-out">
                  <span className="dropdown-item-icon">🚪</span>
                  <span className="dropdown-item-label">Sign Out</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
