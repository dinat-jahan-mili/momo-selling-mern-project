import { useState, useEffect } from "react";

export default function ProfileForm({ userData, onSubmit }) {
  // userData is optional; if user is returning, pass existing info
  const [form, setForm] = useState({
    name: userData?.name || "",
    gender: userData?.gender || "",
    hall: userData?.hall || "",
    roomNumber: userData?.roomNumber || "",
    phone: userData?.phone || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form); // send form data to parent component or backend
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded shadow mt-6">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Complete Your Profile
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Gender</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          >
            <option value="">Select Gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>

        <div>
          <label className="block mb-1">Hall</label>
          <input
            type="text"
            name="hall"
            value={form.hall}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Your hall name"
            required
          />
        </div>

        {form.gender === "female" && (
          <div>
            <label className="block mb-1">Room Number</label>
            <input
              type="text"
              name="roomNumber"
              value={form.roomNumber}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              placeholder="Your room number"
              required
            />
          </div>
        )}

        <div>
          <label className="block mb-1">Phone (Optional)</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="e.g., 017XXXXXXXX"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}
