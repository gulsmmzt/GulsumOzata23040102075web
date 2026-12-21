import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  changePassword,
  clearSession,
  deleteAccount,
  getProfile,
  getSession,
  getWallet,
  updateProfile,
  updateSessionInfo
} from '../services/api';
import '../styles/Account.css';

const EMPTY_PROFILE = {
  fullName: '',
  email: '',
  zodiac: '',
  relationshipStatus: '',
  birthday: '',
  birthTime: '',
  gender: '',
  role: 'Celestial Seeker',
  memberSince: '',
  kvkkAcceptedAt: null
};

// Backend'den gelen profili sayfanın kullandığı biçime çevirir
function mapProfile(p) {
  return {
    fullName: p.username,
    email: p.email,
    zodiac: p.zodiac || '',
    relationshipStatus: p.relationshipStatus || '',
    birthday: p.birthDate || '',
    birthTime: p.birthTime || '',
    gender: p.gender || '',
    role: p.role === 'ADMIN' ? 'Administrator' : 'Celestial Seeker',
    memberSince: p.createdAt
      ? new Date(p.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      : '',
    kvkkAcceptedAt: p.kvkkAcceptedAt
  };
}

export default function Account() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(getSession()?.token);

  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [coinBalance, setCoinBalance] = useState(0);
  const [loadError, setLoadError] = useState('');

  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftEmail, setDraftEmail] = useState('');
  const [draftZodiac, setDraftZodiac] = useState('');
  const [draftRelationship, setDraftRelationship] = useState('');
  const [draftBirthday, setDraftBirthday] = useState('');
  const [draftBirthTime, setDraftBirthTime] = useState('');
  const [draftGender, setDraftGender] = useState('');
  const [profileNotice, setProfileNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState({ type: '', text: '' });

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState('');

  // Profil ve bakiye backend'den: GET /api/account/profile ve GET /api/wallet
  useEffect(() => {
    if (!isLoggedIn) return;
    getProfile()
      .then((p) => setProfile(mapProfile(p)))
      .catch((err) => setLoadError(err.message));
    getWallet()
      .then((w) => setCoinBalance(w.balance))
      .catch(() => {});
  }, [isLoggedIn]);

  const openEditMode = () => {
    setDraftName(profile.fullName);
    setDraftEmail(profile.email);
    setDraftZodiac(profile.zodiac);
    setDraftRelationship(profile.relationshipStatus);
    setDraftBirthday(profile.birthday);
    setDraftBirthTime(profile.birthTime);
    setDraftGender(profile.gender);
    setProfileNotice('');
    setIsEditing(true);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setProfileNotice('');
    try {
      const updated = await updateProfile({
        username: draftName.trim(),
        email: draftEmail.trim(),
        birthDate: draftBirthday || null,
        birthTime: draftBirthTime || null,
        gender: draftGender || null,
        relationshipStatus: draftRelationship || null,
        zodiac: draftZodiac || null
      });
      const mapped = mapProfile(updated);
      setProfile(mapped);
      updateSessionInfo({ fullName: mapped.fullName, email: mapped.email });
      setIsEditing(false);
      setProfileNotice('Profile updated and saved with Tomy.');
      setTimeout(() => setProfileNotice(''), 2600);
    } catch (err) {
      setProfileNotice(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPasswordStatus({ type: 'error', text: 'New password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    try {
      await changePassword(currentPassword, newPassword);
      setPasswordStatus({ type: 'success', text: 'Password updated successfully.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setIsPasswordOpen(false);
        setPasswordStatus({ type: '', text: '' });
      }, 1400);
    } catch (err) {
      setPasswordStatus({ type: 'error', text: err.message });
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDeleteError('');
    try {
      await deleteAccount(deletePassword);
      clearSession();
      navigate('/home');
    } catch (err) {
      setDeleteError(err.message);
    }
  };

  const handleLogout = () => {
    clearSession();
    navigate('/home');
  };

  if (!isLoggedIn) {
    return (
      <div className="account-page">
        <div className="account-header">
          <span className="account-kicker">LUNARCANA SANCTUARY</span>
          <h1 className="account-title">My Account</h1>
          <p className="account-subtitle">Please log in to manage your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="account-page">
      <div className="account-header">
        <span className="account-kicker">LUNARCANA SANCTUARY</span>
        <h1 className="account-title">My Account</h1>
        <p className="account-subtitle">
          Manage your celestial profile, security preferences, and Tomy&apos;s sanctuary settings.
        </p>
      </div>

      {loadError && <div className="account-error">{loadError}</div>}

      <div className="account-grid">
        <div className="account-card">
          <div className="account-card-top">
            <div>
              <span className="card-eyebrow">IDENTITY</span>
              <h2>Profile Information</h2>
            </div>
            <span className="role-pill">✦ {profile.role}</span>
          </div>

          {!isEditing ? (
            <div className="profile-details-list">
              <div className="detail-row">
                <span className="detail-label">Full Name</span>
                <strong className="detail-value">{profile.fullName}</strong>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email Address</span>
                <strong className="detail-value">{profile.email}</strong>
              </div>
              <div className="detail-row">
                <span className="detail-label">Relationship Status</span>
                <strong className="detail-value">{profile.relationshipStatus || 'Not set'}</strong>
              </div>
              <div className="detail-row">
                <span className="detail-label">Birthday</span>
                <strong className="detail-value">{profile.birthday || 'Not set'}</strong>
              </div>
              <div className="detail-row">
                <span className="detail-label">Birth Time</span>
                <strong className="detail-value">{profile.birthTime || 'Not set'}</strong>
              </div>
              <div className="detail-row">
                <span className="detail-label">Gender</span>
                <strong className="detail-value">{profile.gender || 'Not set'}</strong>
              </div>
              <div className="detail-row">
                <span className="detail-label">Zodiac Sign</span>
                <strong className="detail-value">{profile.zodiac || 'Not set'}</strong>
              </div>
              <div className="detail-row">
                <span className="detail-label">Member Since</span>
                <strong className="detail-value">{profile.memberSince}</strong>
              </div>

              {profileNotice && <div className="account-notice">{profileNotice}</div>}

              <div className="account-card-actions">
                <button
                  type="button"
                  className="gold-outline-btn"
                  onClick={openEditMode}
                >
                  Edit Profile ✦
                </button>
              </div>
            </div>
          ) : (
            <form className="profile-edit-form" onSubmit={handleSaveProfile}>
              <label className="account-field">
                <span>Full Name</span>
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  required
                />
              </label>

              <label className="account-field">
                <span>Email Address</span>
                <input
                  type="email"
                  value={draftEmail}
                  onChange={(e) => setDraftEmail(e.target.value)}
                  required
                />
              </label>

              <label className="account-field">
                <span>Relationship Status</span>
                <select
                  value={draftRelationship}
                  onChange={(e) => setDraftRelationship(e.target.value)}
                >
                  <option value="">Not set</option>
                  <option value="Single">Single</option>
                  <option value="In a Relationship">In a Relationship</option>
                  <option value="Engaged">Engaged</option>
                  <option value="Married">Married</option>
                  <option value="It&apos;s Complicated">It&apos;s Complicated</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </label>

              <div className="account-field-pair">
                <label className="account-field">
                  <span>Birthday</span>
                  <input
                    type="date"
                    value={draftBirthday}
                    onChange={(e) => setDraftBirthday(e.target.value)}
                  />
                </label>

                <label className="account-field">
                  <span>Birth Time</span>
                  <input
                    type="time"
                    value={draftBirthTime}
                    onChange={(e) => setDraftBirthTime(e.target.value)}
                  />
                </label>
              </div>

              <label className="account-field">
                <span>Gender</span>
                <select
                  value={draftGender}
                  onChange={(e) => setDraftGender(e.target.value)}
                >
                  <option value="">Not set</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-binary">Non-binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </label>

              <label className="account-field">
                <span>Zodiac Sign</span>
                <select
                  value={draftZodiac}
                  onChange={(e) => setDraftZodiac(e.target.value)}
                >
                  <option value="">Not set</option>
                  <option value="Aries">Aries</option>
                  <option value="Taurus">Taurus</option>
                  <option value="Gemini">Gemini</option>
                  <option value="Cancer">Cancer</option>
                  <option value="Leo">Leo</option>
                  <option value="Virgo">Virgo</option>
                  <option value="Libra">Libra</option>
                  <option value="Scorpio">Scorpio</option>
                  <option value="Sagittarius">Sagittarius</option>
                  <option value="Capricorn">Capricorn</option>
                  <option value="Aquarius">Aquarius</option>
                  <option value="Pisces">Pisces</option>
                </select>
              </label>

              {profileNotice && <div className="account-error">{profileNotice}</div>}

              <div className="account-card-actions">
                <button
                  type="button"
                  className="subtle-btn"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="gold-solid-btn" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes ✦'}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="account-side-column">
          <div className="account-card">
            <span className="card-eyebrow">GUARDIAN BOND</span>
            <h2>Tomy&apos;s Sanctuary Pass</h2>
            <p className="guardian-summary-text">
              Welcome back, <strong>{profile.fullName}</strong>. Tomy keeps your current balance of{' '}
              <strong>✦ {coinBalance} Moon Coins</strong> ready for your next tarot spread.
            </p>
            <div className="quick-links-row">
              <button
                type="button"
                className="subtle-btn"
                onClick={() => navigate('/my-wallet')}
              >
                Open Wallet
              </button>
              <button
                type="button"
                className="subtle-btn"
                onClick={() => navigate('/my-history')}
              >
                View History
              </button>
            </div>
          </div>

          <div className="account-card">
            <span className="card-eyebrow">SECURITY</span>
            <h2>Account Settings</h2>
            <p className="settings-desc">
              Update your password or sign out from your current Lunarcana session.
            </p>
            <div className="account-card-actions">
              <button
                type="button"
                className="gold-outline-btn"
                onClick={() => {
                  setIsPasswordOpen(true);
                  setPasswordStatus({ type: '', text: '' });
                }}
              >
                Change Password
              </button>
              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                Log Out
              </button>
            </div>
          </div>

          <div className="account-card">
            <span className="card-eyebrow">PRIVACY · KVKK</span>
            <h2>Your Personal Data</h2>
            <p className="settings-desc">
              {profile.kvkkAcceptedAt
                ? `You accepted the KVKK Privacy Notice on ${new Date(profile.kvkkAcceptedAt).toLocaleDateString('en-US', { dateStyle: 'long' })}.`
                : 'Read how Lunarcana processes and protects your personal data.'}{' '}
              <Link to="/privacy" className="account-link">Read the notice →</Link>
            </p>
            <p className="settings-desc">
              You can delete your account at any time. Your tarot readings and profile details will be
              erased; order records are kept anonymously as required by law.
            </p>
            {profile.role !== 'Administrator' && (
              <div className="account-card-actions">
                <button
                  type="button"
                  className="logout-btn"
                  onClick={() => {
                    setIsDeleteOpen(true);
                    setDeleteError('');
                    setDeletePassword('');
                  }}
                >
                  Delete My Account
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isPasswordOpen && (
        <div
          className="account-modal-backdrop"
          onClick={() => setIsPasswordOpen(false)}
        >
          <div className="account-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="account-modal-header">
              <div>
                <span className="card-eyebrow">SECURITY UPDATE</span>
                <h3>Change Password</h3>
              </div>
              <button
                type="button"
                className="modal-x-btn"
                onClick={() => setIsPasswordOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="profile-edit-form" onSubmit={handlePasswordSubmit}>
              <label className="account-field">
                <span>Current Password</span>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </label>

              <label className="account-field">
                <span>New Password</span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </label>

              <label className="account-field">
                <span>Confirm New Password</span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </label>

              {passwordStatus.text && (
                <div
                  className={
                    passwordStatus.type === 'error' ? 'account-error' : 'account-notice'
                  }
                >
                  {passwordStatus.text}
                </div>
              )}

              <div className="account-card-actions">
                <button
                  type="button"
                  className="subtle-btn"
                  onClick={() => setIsPasswordOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="gold-solid-btn">
                  Update Password ✦
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteOpen && (
        <div className="account-modal-backdrop" onClick={() => setIsDeleteOpen(false)}>
          <div className="account-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="account-modal-header">
              <div>
                <span className="card-eyebrow">KVKK · RIGHT TO ERASURE</span>
                <h3>Delete My Account</h3>
              </div>
              <button type="button" className="modal-x-btn" onClick={() => setIsDeleteOpen(false)}>
                ✕
              </button>
            </div>

            <form className="profile-edit-form" onSubmit={handleDeleteAccount}>
              <p className="settings-desc">
                This cannot be undone. Your profile details and tarot readings will be permanently
                deleted and you will be logged out. Enter your password to confirm.
              </p>
              <label className="account-field">
                <span>Password</span>
                <input
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  required
                />
              </label>

              {deleteError && <div className="account-error">{deleteError}</div>}

              <div className="account-card-actions">
                <button type="button" className="subtle-btn" onClick={() => setIsDeleteOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="logout-btn">
                  Permanently Delete
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}