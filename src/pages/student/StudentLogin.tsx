import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Input } from '../../components/ui/FormField';
import { useAuth } from '../../context/AuthContext';
import type { ApiError } from '../../types';

export function StudentLogin() {
  const { loginStudent } = useAuth();
  const navigate = useNavigate();
  const [studentCode, setStudentCode] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginStudent({ studentCode, dateOfBirth });
      navigate('/student');
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Verification failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <Card
        title="Student verification"
        subtitle="Enter your student code and date of birth"
      >
        <form className="form-stack" onSubmit={handleSubmit}>
          {error && <Alert variant="error">{error}</Alert>}
          <FormField label="Student code">
            <Input
              value={studentCode}
              onChange={(e) => setStudentCode(e.target.value)}
              placeholder="e.g. STU2024001"
              required
            />
          </FormField>
          <FormField label="Date of birth">
            <Input
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              required
            />
          </FormField>
          <Button type="submit" loading={loading} className="btn-block">
            Continue
          </Button>
        </form>
        <p className="auth-footer">
          <Link to="/">← Back to home</Link>
        </p>
      </Card>
    </div>
  );
}
