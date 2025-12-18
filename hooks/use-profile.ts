import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as SecureStore from "expo-secure-store";

type ApiUser = {
  id: number;
  name: string;
  email: string;
};

type ProfileContextValue = {
  avatarUri: string;
  fullName: string;
  email: string;
  /** Backend user id, if authenticated */
  userId: number | null;
  /** JWT or auth token returned from the backend */
  authToken: string | null;
  setAvatarUri: (uri: string) => void;
  setFullName: (name: string) => void;
  setEmail: (email: string) => void;
  /** Persist the auth token (or clear when null) */
  setAuthToken: (token: string | null) => void;
  /**
   * Convenience helper to sync profile details and token
   * after a successful login / sign up.
   */
  applyAuthSession: (user: ApiUser, token: string) => void;
  /** Clear any stored auth state, used when logging out */
  clearAuthSession: () => void;
};

const DEFAULT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCOC3SpvHPY_CvSik0nUzNcuBNWC3kK_Ilj-fVw9IcbMqiJOKGs6zt-Hix0lKfX6YWT9bDK4oP8bgNVR-pqJPoCTDplAtbp69MYiYenjP0PhoKICATbsGc99PplUfEj-x0GY2vATrolhmArKOOe70094z1RrpRg6pvh0g6sJAwMJdFweNdmPDMIn6wns6X_B5uHDUQciUq8HSYylsYNVW4sZOhZAgLXRhS3lgpI81IY9Q1f37loNKw1LdQqh3J48f6X6Q4Nq6zVBiI";
const DEFAULT_NAME = "Alex Morgan";
const DEFAULT_EMAIL = "alex.morgan@email.com";

const PROFILE_AVATAR_KEY = "spendwise_profile_avatar";
const PROFILE_NAME_KEY = "spendwise_profile_name";
const PROFILE_EMAIL_KEY = "spendwise_profile_email";
const PROFILE_USER_ID_KEY = "spendwise_profile_user_id";
const AUTH_TOKEN_KEY = "spendwise_auth_token";

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export const ProfileProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [avatarUri, setAvatarUriState] = useState(DEFAULT_AVATAR);
  const [fullName, setFullNameState] = useState(DEFAULT_NAME);
  const [email, setEmailState] = useState(DEFAULT_EMAIL);
  const [userId, setUserIdState] = useState<number | null>(null);
  const [authToken, setAuthTokenState] = useState<string | null>(null);

  // Bootstrap persisted profile on first mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const [storedAvatar, storedName, storedEmail, storedUserId, storedToken] = await Promise.all([
          SecureStore.getItemAsync(PROFILE_AVATAR_KEY),
          SecureStore.getItemAsync(PROFILE_NAME_KEY),
          SecureStore.getItemAsync(PROFILE_EMAIL_KEY),
          SecureStore.getItemAsync(PROFILE_USER_ID_KEY),
          SecureStore.getItemAsync(AUTH_TOKEN_KEY),
        ]);

        if (storedAvatar) {
          setAvatarUriState(storedAvatar);
        }
        if (storedName) {
          setFullNameState(storedName);
        }
        if (storedEmail) {
          setEmailState(storedEmail);
        }
        if (storedUserId) {
          const parsed = Number(storedUserId);
          if (!Number.isNaN(parsed)) {
            setUserIdState(parsed);
          }
        }
        if (storedToken) {
          setAuthTokenState(storedToken);
        }
      } catch (e) {
        console.warn("Failed to load profile from storage", e);
      }
    };

    loadProfile();
  }, []);

  const setAvatarUri = (uri: string) => {
    setAvatarUriState(uri);
    SecureStore.setItemAsync(PROFILE_AVATAR_KEY, uri).catch((e) =>
      console.warn("Failed to persist avatar", e)
    );
  };

  const setFullName = (name: string) => {
    setFullNameState(name);
    SecureStore.setItemAsync(PROFILE_NAME_KEY, name).catch((e) =>
      console.warn("Failed to persist profile name", e)
    );
  };

  const setEmail = (nextEmail: string) => {
    setEmailState(nextEmail);
    SecureStore.setItemAsync(PROFILE_EMAIL_KEY, nextEmail).catch((e) =>
      console.warn("Failed to persist profile email", e)
    );
  };

  const setUserId = (nextUserId: number | null) => {
    setUserIdState(nextUserId);
    if (nextUserId == null) {
      SecureStore.deleteItemAsync(PROFILE_USER_ID_KEY).catch((e) =>
        console.warn("Failed to clear profile user id", e)
      );
    } else {
      SecureStore.setItemAsync(PROFILE_USER_ID_KEY, String(nextUserId)).catch((e) =>
        console.warn("Failed to persist profile user id", e)
      );
    }
  };

  const setAuthToken: ProfileContextValue["setAuthToken"] = (token) => {
    setAuthTokenState(token);
    if (!token) {
      SecureStore.deleteItemAsync(AUTH_TOKEN_KEY).catch((e) =>
        console.warn("Failed to clear auth token", e)
      );
    } else {
      SecureStore.setItemAsync(AUTH_TOKEN_KEY, token).catch((e) =>
        console.warn("Failed to persist auth token", e)
      );
    }
  };

  const applyAuthSession: ProfileContextValue["applyAuthSession"] = (user, token) => {
    setUserId(user.id);
    setFullName(user.name);
    setEmail(user.email);
    setAuthToken(token);
  };

  const clearAuthSession = () => {
    setUserId(null);
    setAuthToken(null);
    // We intentionally do not reset avatar/name/email visuals here,
    // but we clear the persisted core identity and token.
    SecureStore.deleteItemAsync(AUTH_TOKEN_KEY).catch((e) =>
      console.warn("Failed to clear auth token", e)
    );
    SecureStore.deleteItemAsync(PROFILE_USER_ID_KEY).catch((e) =>
      console.warn("Failed to clear profile user id", e)
    );
  };

  const value = useMemo(
    () => ({
      avatarUri,
      setAvatarUri,
      fullName,
      setFullName,
      email,
      setEmail,
      userId,
      authToken,
      setAuthToken,
      applyAuthSession,
      clearAuthSession,
    }),
    [avatarUri, fullName, email, userId, authToken]
  );

  return React.createElement(ProfileContext.Provider, { value }, children);
};

export const useProfile = (): ProfileContextValue => {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error("useProfile must be used within ProfileProvider");
  }
  return ctx;
};
