
import { useRef, useState } from "react";

import {
    uploadProfilePhoto,
    removeProfilePhoto,
} from "../api/user.api";

import "../styles/ProfilePhoto.css";

function ProfilePhoto({ user, setUser }) {
    const fileInputRef = useRef(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    const profilePhoto = user?.profilePhoto?.url;

    function handleSelectPhoto() {
        setMenuOpen(false);
        fileInputRef.current.click();
    }

    async function handleUpload(event) {
        const file = event.target.files[0];

        if (!file) return;

        setError("");

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Only JPEG, PNG and WEBP images are allowed.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must not exceed 5 MB.");
            event.target.value = "";
            return;
        }

        try {
            setLoading(true);

            const response = await uploadProfilePhoto(file);

            setUser((previousUser) => ({
                ...previousUser,
                profilePhoto: response.data.profilePhoto,
            }));

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to upload profile photo."
            );
        } finally {
            setLoading(false);
            event.target.value = "";
        }
    }

    async function handleRemovePhoto() {
        try {
            setLoading(true);
            setError("");
            setMenuOpen(false);

            await removeProfilePhoto();

            setUser((previousUser) => ({
                ...previousUser,
                profilePhoto: null,
            }));

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to remove profile photo."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="profile-photo-container">

            <button
                type="button"
                className="profile-avatar"
                onClick={() => setMenuOpen((previous) => !previous)}
                disabled={loading}
                aria-label="Profile photo options"
                aria-expanded={menuOpen}
            >
                {profilePhoto ? (
                    <img src={profilePhoto} alt="Profile" />
                ) : (
                    <span>
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                    </span>
                )}
            </button>

            <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                ref={fileInputRef}
                onChange={handleUpload}
                hidden
            />

            {menuOpen && (
                <div className="profile-dropdown">

                    <div className="profile-dropdown-header">
                        <strong>{user?.name}</strong>
                        <span>Manage profile photo</span>
                    </div>

                    <button
                        type="button"
                        onClick={handleSelectPhoto}
                    >
                        Change Photo
                    </button>

                    {profilePhoto && (
                        <button
                            type="button"
                            className="remove-photo-option"
                            onClick={handleRemovePhoto}
                        >
                            Remove Photo
                        </button>
                    )}

                </div>
            )}

            {loading && (
                <span className="profile-loading">
                    Updating...
                </span>
            )}

            {error && (
                <p className="profile-photo-error">
                    {error}
                </p>
            )}

        </div>
    );
}

export default ProfilePhoto;
