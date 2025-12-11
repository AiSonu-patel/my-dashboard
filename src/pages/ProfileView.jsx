import { useRecoilValue } from "recoil";
import { profileState } from "../state/profileState";
import { ThemeContext } from "../context/ThemeContext";
import { useContext } from "react";

export default function ProfileView() {
  const profile = useRecoilValue(profileState);
  const { colors } = useContext(ThemeContext);

  return (
    <div className={`max-w-xl mx-auto p-6 rounded shadow ${colors.cardBg}`}>
      <h2 className="text-2xl font-bold mb-4">Profile</h2>

      <div className="flex flex-col items-center mb-6">
        {profile.avatar ? (
          <img
            src={profile.avatar}
            alt="avatar"
            className="w-24 h-24 rounded-full mb-2"
          />
        ) : (
          <div
            className={`w-24 h-24 rounded-full mb-2 flex items-center justify-center
              ${colors.cardBg === "bg-white text-gray-900" ? "bg-gray-300 text-gray-600" : "bg-gray-700 text-gray-300"}`}
          >
            No Image
          </div>
        )}

        <p className="text-lg font-semibold">{profile.name}</p>
        <p className={colors.textSecondary}>{profile.email}</p>
      </div>

      <div className="space-y-2">
        <p>
          <span className="font-semibold">Phone:</span> {profile.phone || "-"}
        </p>
        <p>
          <span className="font-semibold">Address:</span> {profile.address || "-"}
        </p>
      </div>
    </div>
  );
}
