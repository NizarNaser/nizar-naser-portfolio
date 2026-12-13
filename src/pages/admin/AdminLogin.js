import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext';

const AdminLogin = () => {
  const { login } = useAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(password);
    } catch (err) {
      setError(err.message || "كلمة المرور غير صحيحة");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-4 bg-[#191b1e] p-8 rounded-lg"
      >
        <h1 className="text-xl text-gray-200 font-medium text-center">
          لوحة التحكم
        </h1>
        <input
          type="password"
          className="contactInput"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
        />
        {error && <p className="text-designColor text-sm">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 bg-designColor text-white rounded-lg disabled:opacity-50"
        >
          {submitting ? "..." : "دخول"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin
