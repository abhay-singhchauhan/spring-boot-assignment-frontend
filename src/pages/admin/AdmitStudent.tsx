import { useState, type FormEvent } from 'react';
import { admitStudent } from '../../api/admin';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Input, Select } from '../../components/ui/FormField';
import { ADDRESS_TYPES, emptyAddress } from '../../utils/address';
import type { Address, ApiError, Gender } from '../../types';

export function AdmitStudent() {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<Gender>('MALE');
  const [studentCode, setStudentCode] = useState('');
  const [addresses, setAddresses] = useState<Address[]>([
    emptyAddress('PERMANENT'),
  ]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function updateAddress(index: number, field: keyof Address, value: string) {
    setAddresses((prev) =>
      prev.map((addr, i) =>
        i === index ? { ...addr, [field]: value } : addr,
      ),
    );
  }

  function addAddress() {
    setAddresses((prev) => [...prev, emptyAddress('CURRENT')]);
  }

  function removeAddress(index: number) {
    setAddresses((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const student = await admitStudent({
        name,
        dateOfBirth,
        gender,
        studentCode,
        addresses: addresses.filter(
          (a) => a.city.trim() || (a.street?.trim() ?? ''),
        ),
      });
      setSuccess(`Student admitted: ${student.name} (${student.studentCode})`);
      setName('');
      setDateOfBirth('');
      setStudentCode('');
      setAddresses([emptyAddress('PERMANENT')]);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Failed to admit student');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="Student admission" subtitle="Add a new student record">
      <form className="form-stack" onSubmit={handleSubmit}>
        {error && <Alert variant="error">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <div className="form-row">
          <FormField label="Full name">
            <Input value={name} onChange={(e) => setName(e.target.value)} required />
          </FormField>
          <FormField label="Student code" hint="Must be unique">
            <Input
              value={studentCode}
              onChange={(e) => setStudentCode(e.target.value)}
              required
            />
          </FormField>
        </div>

        <div className="form-row">
          <FormField label="Date of birth">
            <Input
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              required
            />
          </FormField>
          <FormField label="Gender">
            <Select
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </Select>
          </FormField>
        </div>

        <fieldset className="fieldset">
          <legend>Addresses</legend>
          {addresses.map((addr, index) => (
            <div key={index} className="address-block">
              <div className="address-block-header">
                <FormField label="Type">
                  <Select
                    value={addr.type}
                    onChange={(e) =>
                      updateAddress(index, 'type', e.target.value)
                    }
                  >
                    {ADDRESS_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </Select>
                </FormField>
                {addresses.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => removeAddress(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>
              <FormField label="Street">
                <Input
                  value={addr.street ?? ''}
                  onChange={(e) =>
                    updateAddress(index, 'street', e.target.value)
                  }
                />
              </FormField>
              <div className="form-row">
                <FormField label="City">
                  <Input
                    value={addr.city}
                    onChange={(e) =>
                      updateAddress(index, 'city', e.target.value)
                    }
                  />
                </FormField>
                <FormField label="State">
                  <Input
                    value={addr.state}
                    onChange={(e) =>
                      updateAddress(index, 'state', e.target.value)
                    }
                  />
                </FormField>
              </div>
              <FormField label="Pincode">
                <Input
                  value={addr.pincode ?? ''}
                  onChange={(e) =>
                    updateAddress(index, 'pincode', e.target.value)
                  }
                />
              </FormField>
            </div>
          ))}
          <Button type="button" variant="secondary" onClick={addAddress}>
            + Add address
          </Button>
        </fieldset>

        <Button type="submit" loading={loading}>
          Admit student
        </Button>
      </form>
    </Card>
  );
}
