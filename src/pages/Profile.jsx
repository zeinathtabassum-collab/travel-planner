import { useEffect,useState } from "react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("profile");

  return savedUser
    ? JSON.parse(savedUser)
    : {
        name: "John Doe",
        email: "john@example.com",
        phone: "+91 9876543210",
        country: "India",
        bio: "I love travelling and exploring new places.",
        image: "https://i.pravatar.cc/200",
      };
});

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setUser({
      ...user,
      image: reader.result,
    });
  };

  reader.readAsDataURL(file);
};

  useEffect(() => {
  localStorage.setItem("profile", JSON.stringify(user));
}, [user]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">

        <div className="flex flex-col items-center">
          <img
            src={user.image}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-blue-500"
          />

{isEditing && (
  <input
    type="file"
    accept="image/*"
    onChange={handleImageChange}
    className="mt-4"
  />
)}

          {isEditing ? (
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="border mt-4 p-2 rounded w-full"
            />
          ) : (
            <h1 className="text-3xl font-bold mt-4">{user.name}</h1>
          )}

          <p className="text-gray-500">{user.email}</p>
        </div>

        <div className="mt-6 space-y-4">

          <div>
            <label className="font-semibold">Phone</label>

            {isEditing ? (
              <input
                type="text"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            ) : (
              <p>{user.phone}</p>
            )}
          </div>

          <div>
            <label className="font-semibold">Country</label>

            {isEditing ? (
              <input
                type="text"
                name="country"
                value={user.country}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            ) : (
              <p>{user.country}</p>
            )}
          </div>

          <div>
            <label className="font-semibold">About</label>

            {isEditing ? (
              <textarea
                name="bio"
                value={user.bio}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            ) : (
              <p>{user.bio}</p>
            )}
          </div>

        </div>

        <div className="mt-8 flex gap-4">
          <button
           onClick={() => {
  if (isEditing) {
    alert("Profile Saved Successfully!");
  }

  setIsEditing(!isEditing);
}}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
          >
            {isEditing ? "Save" : "Edit Profile"}
          </button>

          <button
            className="flex-1 bg-red-500 text-white py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Profile;