
import React, { useEffect, useState } from "react";

import {
    UserRound,
    LockKeyhole,
    Save,
    ShieldCheck
} from "lucide-react";

import {
    getAdminProfile,
    updateAdminProfile,
    changeAdminPassword
} from "../../services/settingsService";

import "./Settings.css";

function Settings() {

    const [adminId, setAdminId] = useState(null);

    const [profile, setProfile] = useState({
        username: "",
        email: ""
    });

    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [profileMessage, setProfileMessage] = useState("");
    const [passwordMessage, setPasswordMessage] = useState("");

    const [profileError, setProfileError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const [profileLoading, setProfileLoading] = useState(true);
    const [profileSaving, setProfileSaving] = useState(false);
    const [passwordSaving, setPasswordSaving] = useState(false);

    // Load Admin Profile
    useEffect(() => {

        const fetchProfile = async () => {

            try {
                const storedAdmin = sessionStorage.getItem("admin");

                if (!storedAdmin) {
                    throw new Error("Admin session not found. Please login again.");
                }

                const admin = JSON.parse(storedAdmin);

                if (!admin.adminId) {
                    throw new Error("Admin ID not found. Please login again.");
                }

                setAdminId(admin.adminId);

                const response = await getAdminProfile(admin.adminId);

                setProfile({
                    username: response.username || "",
                    email: response.email || ""
                });

            } catch (error) {
                console.error("Profile Loading Error:", error);

                setProfileError(true);
                setProfileMessage(
                    error.message || "Unable to load admin profile."
                );

            } finally {
                setProfileLoading(false);
            }
        };

        fetchProfile();

    }, []);

    // Profile Input Change
    const handleProfileChange = (event) => {

        const { name, value } = event.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value
        }));

        setProfileMessage("");
        setProfileError(false);
    };

    // Password Input Change
    const handlePasswordChange = (event) => {

        const { name, value } = event.target;

        setPassword((previous) => ({
            ...previous,
            [name]: value
        }));

        setPasswordMessage("");
        setPasswordError(false);
    };

    // Update Profile
    const handleProfileSubmit = async (event) => {

        event.preventDefault();

        setProfileMessage("");
        setProfileError(false);

        if (!adminId) {
            setProfileError(true);
            setProfileMessage("Admin session not found. Please login again.");
            return;
        }

        const username = profile.username.trim();
        const email = profile.email.trim();

        if (!username || !email) {
            setProfileError(true);
            setProfileMessage("Please fill in all profile fields.");
            return;
        }

        setProfileSaving(true);

        try {

            const response = await updateAdminProfile(adminId, {
                username,
                email
            });

            // Update browser session with saved profile details
            const storedAdmin = sessionStorage.getItem("admin");

            if (storedAdmin) {

                const admin = JSON.parse(storedAdmin);

                const updatedAdmin = {
                    ...admin,
                    adminId: response.adminId,
                    username: response.username,
                    email: response.email
                };

                sessionStorage.setItem(
                    "admin",
                    JSON.stringify(updatedAdmin)
                );
            }

            setProfile({
                username: response.username,
                email: response.email
            });

            setProfileMessage(
                response.message || "Profile updated successfully."
            );

        } catch (error) {

            console.error("Profile Update Error:", error);

            setProfileError(true);
            setProfileMessage(
                error.message || "Unable to update profile."
            );

        } finally {
            setProfileSaving(false);
        }
    };

    // Change Password
    const handlePasswordSubmit = async (event) => {

        event.preventDefault();

        setPasswordMessage("");
        setPasswordError(false);

        if (!adminId) {
            setPasswordError(true);
            setPasswordMessage("Admin session not found. Please login again.");
            return;
        }

        if (
            !password.currentPassword ||
            !password.newPassword ||
            !password.confirmPassword
        ) {
            setPasswordError(true);
            setPasswordMessage("Please fill in all password fields.");
            return;
        }

        if (password.newPassword.length < 8) {
            setPasswordError(true);
            setPasswordMessage(
                "New password must contain at least 8 characters."
            );
            return;
        }

        if (password.newPassword !== password.confirmPassword) {
            setPasswordError(true);
            setPasswordMessage("New passwords do not match.");
            return;
        }

        if (password.currentPassword === password.newPassword) {
            setPasswordError(true);
            setPasswordMessage(
                "New password must be different from current password."
            );
            return;
        }

        setPasswordSaving(true);

        try {

            const response = await changeAdminPassword(adminId, {
                currentPassword: password.currentPassword,
                newPassword: password.newPassword
            });

            setPassword({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

            setPasswordMessage(
                typeof response === "string"
                    ? response
                    : "Password updated successfully."
            );

        } catch (error) {

            console.error("Password Update Error:", error);

            setPasswordError(true);
            setPasswordMessage(
                error.message || "Unable to update password."
            );

        } finally {
            setPasswordSaving(false);
        }
    };

    return (
        <div className="settings-page">

            {/* Page Header */}
            <div className="settings-header">

                <div>
                    <h1>Settings</h1>

                    <p>
                        Manage your account and security preferences.
                    </p>
                </div>

                <div className="settings-header-icon">
                    <ShieldCheck size={25} />
                </div>

            </div>

            {/* Admin Profile */}
            <section className="settings-card">

                <div className="settings-card-header">

                    <div className="settings-icon profile-icon">
                        <UserRound size={21} />
                    </div>

                    <div>
                        <h2>Admin Profile</h2>

                        <p>
                            Manage your personal account information.
                        </p>
                    </div>

                </div>

                {profileLoading ? (

                    <div className="settings-loading">
                        Loading admin profile...
                    </div>

                ) : (

                    <form
                        className="settings-form"
                        onSubmit={handleProfileSubmit}
                    >

                        <div className="settings-form-grid">

                            <div className="settings-field">

                                <label htmlFor="admin-username">
                                    Username
                                </label>

                                <input
                                    id="admin-username"
                                    type="text"
                                    name="username"
                                    placeholder="Enter your username"
                                    value={profile.username}
                                    onChange={handleProfileChange}
                                    maxLength={100}
                                    required
                                />

                            </div>

                            <div className="settings-field">

                                <label htmlFor="admin-email">
                                    Email Address
                                </label>

                                <input
                                    id="admin-email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    value={profile.email}
                                    onChange={handleProfileChange}
                                    maxLength={150}
                                    required
                                />

                            </div>

                        </div>

                        {profileMessage && (
                            <p
                                className={`settings-message ${
                                    profileError
                                        ? "settings-error"
                                        : "settings-success"
                                }`}
                                role="status"
                            >
                                {profileMessage}
                            </p>
                        )}

                        <div className="settings-form-actions">

                            <button
                                type="submit"
                                className="settings-save-btn"
                                disabled={profileSaving}
                            >
                                <Save size={17} />

                                {profileSaving
                                    ? "Saving..."
                                    : "Save Profile"}
                            </button>

                        </div>

                    </form>

                )}

            </section>

            {/* Change Password */}
            <section className="settings-card">

                <div className="settings-card-header">

                    <div className="settings-icon password-icon">
                        <LockKeyhole size={21} />
                    </div>

                    <div>
                        <h2>Change Password</h2>

                        <p>
                            Update your password to keep your account secure.
                        </p>
                    </div>

                </div>

                <form
                    className="settings-form"
                    onSubmit={handlePasswordSubmit}
                >

                    <div className="settings-field">

                        <label htmlFor="current-password">
                            Current Password
                        </label>

                        <input
                            id="current-password"
                            type="password"
                            name="currentPassword"
                            placeholder="Enter current password"
                            value={password.currentPassword}
                            onChange={handlePasswordChange}
                            autoComplete="current-password"
                            required
                        />

                    </div>

                    <div className="settings-form-grid">

                        <div className="settings-field">

                            <label htmlFor="new-password">
                                New Password
                            </label>

                            <input
                                id="new-password"
                                type="password"
                                name="newPassword"
                                placeholder="Enter new password"
                                value={password.newPassword}
                                onChange={handlePasswordChange}
                                autoComplete="new-password"
                                minLength={8}
                                required
                            />

                        </div>

                        <div className="settings-field">

                            <label htmlFor="confirm-password">
                                Confirm New Password
                            </label>

                            <input
                                id="confirm-password"
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm new password"
                                value={password.confirmPassword}
                                onChange={handlePasswordChange}
                                autoComplete="new-password"
                                minLength={8}
                                required
                            />

                        </div>

                    </div>

                    {passwordMessage && (
                        <p
                            className={`settings-message ${
                                passwordError
                                    ? "settings-error"
                                    : "settings-success"
                            }`}
                            role="status"
                        >
                            {passwordMessage}
                        </p>
                    )}

                    <div className="settings-form-actions">

                        <button
                            type="submit"
                            className="settings-save-btn"
                            disabled={passwordSaving}
                        >
                            <LockKeyhole size={17} />

                            {passwordSaving
                                ? "Updating..."
                                : "Update Password"}
                        </button>

                    </div>

                </form>

            </section>

        </div>
    );
}

export default Settings;
