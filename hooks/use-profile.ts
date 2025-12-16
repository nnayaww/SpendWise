import React, { createContext, useContext, useMemo, useState } from "react";

type ProfileContextValue = {
  avatarUri: string;
  setAvatarUri: (uri: string) => void;
};

const DEFAULT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCOC3SpvHPY_CvSik0nUzNcuBNWC3kK_Ilj-fVw9IcbMqiJOKGs6zt-Hix0lKfX6YWT9bDK4oP8bgNVR-pqJPoCTDplAtbp69MYiYenjP0PhoKICATbsGc99PplUfEj-x0GY2vATrolhmArKOOe70094z1RrpRg6pvh0g6sJAwMJdFweNdmPDMIn6wns6X_B5uHDUQciUq8HSYylsYNVW4sZOhZAgLXRhS3lgpI81IY9Q1f37loNKw1LdQqh3J48f6X6Q4Nq6zVBiI";

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export const ProfileProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [avatarUri, setAvatarUri] = useState(DEFAULT_AVATAR);

  const value = useMemo(
    () => ({
      avatarUri,
      setAvatarUri,
    }),
    [avatarUri]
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
