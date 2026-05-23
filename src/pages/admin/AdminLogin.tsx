import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Input } from '../../components/ui/FormField';
import { useAuth } from '../../context/AuthContext';
import type { ApiError } from '../../types';

export function AdminLogin() {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginAdmin({ username, password });
      navigate('/admin');
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <Card title="Admin sign in" subtitle="Use your admin credentials">
        <form className="form-stack" onSubmit={handleSubmit}>
          {error && <Alert variant="error">{error}</Alert>}
          <FormField label="Username">
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </FormField>
          <FormField label="Password">
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </FormField>
          <Button type="submit" loading={loading} className="btn-block">
            Sign in
          </Button>
        </form>
        <p className="auth-footer">
          <Link to="/">← Back to home</Link>
        </p>
      </Card>
    </div>
  );
}
