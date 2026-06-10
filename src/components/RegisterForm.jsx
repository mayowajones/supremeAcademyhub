import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/authService.js';

function RegisterForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const userData = await AuthService.register(form);
      setMessage('Registration successful! Redirecting to the course application form...');

      setTimeout(() => {
        navigate('/apply');
      }, 1200);
      return userData;
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || 'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-secondary/95 backdrop-blur p-8 rounded-xl max-w-md mx-auto shadow-2xl shadow-slate-950/20"
    >
      <h1 className="text-3xl font-bold mb-6 text-white">Register</h1>

      {message && <p className="mb-4 text-sm text-emerald-300">{message}</p>}
      {error && <p className="mb-4 text-sm text-rose-300">{error}</p>}

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        className="w-full p-3 mb-4 rounded bg-slate-800 text-white border border-slate-700"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="w-full p-3 mb-4 rounded bg-slate-800 text-white border border-slate-700"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className="w-full p-3 mb-4 rounded bg-slate-800 text-white border border-slate-700"
        required
      />

      <button
        type="submit"
        className="w-full form-btn p-3 rounded-lg font-semibold transition-colors"
        disabled={loading}
      >
        {loading ? 'Creating account...' : 'Create Account'}
      </button>
    </form>
  );
}

export default RegisterForm;