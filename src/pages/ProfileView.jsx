import { useRecoilValue } from "recoil";
import { profileState } from "../state/profileState";

export default function ProfileView() {
  const profile = useRecoilValue(profileState);

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <div className="flex flex-col items-center mb-6">
        {profile.avatar ? (
          <img src={profile.avatar} alt="avatar" className="w-24 h-24 rounded-full mb-2"/>
        ) : (
          <div className="w-24 h-24 rounded-full bg-gray-300 mb-2 flex items-center justify-center text-gray-600">
            No Image
          </div>
        )}
        <p className="text-lg font-semibold">{profile.name}</p>
        <p className="text-gray-500">{profile.email}</p>
      </div>

      <div className="space-y-2">
        <p><span className="font-semibold">Phone:</span> {profile.phone || "-"}</p>
        <p><span className="font-semibold">Address:</span> {profile.address || "-"}</p>
      </div>
    </div>
  );
}
