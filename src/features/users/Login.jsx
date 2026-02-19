import React, { useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from './services/userService';
import { UserContext } from '../../UserContext';
import '../../core/global.scss';
import './users.scss';

const Login = () => {
  const { login } = useContext(UserContext);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setError('');
    setLoading(true);

    try {
      const token = await loginUser(data.username, data.password);
      login(token);

      navigate('/profile');
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError('Neispravno korisničko ime ili lozinka.');
      } else {
        setError('Greška na serveru. Proveri Network tab ili upotrebi debugger.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        <h2>Prijava</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label>Korisničko ime:</label>
          <input
            type="text"
            placeholder="Unesite korisničko ime"
            {...register('username', { required: 'Korisničko ime je obavezno' })}
          />
          {errors.username && <span className="error-message">{errors.username.message}</span>}
        </div>

        <div className="form-group">
          <label>Lozinka:</label>
          <input
            type="password"
            placeholder="Unesite lozinku"
            {...register('password', { required: 'Lozinka je obavezna' })}
          />
          {errors.password && <span className="error-message">{errors.password.message}</span>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? 'Prijava u toku...' : 'Prijavi se'}
        </button>

        <div className="form-actions">
          <p>
            Nemaš nalog? <Link to="/register" style={{ color: "#007bff" }}>Registruj se</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
