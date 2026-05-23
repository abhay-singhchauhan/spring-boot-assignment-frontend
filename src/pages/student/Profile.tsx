import { useEffect, useState, type FormEvent } from 'react';
import { getProfile, updateProfile } from '../../api/student';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Input, Select } from '../../components/ui/FormField';
import { ADDRESS_TYPES, emptyAddress } from '../../utils/address';
import type { Address, ApiError } from '../../types';

export function Profile() {
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [studentInfo, setStudentInfo] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then((profile) => {
        setEmail(profile.email ?? '');
        setMobileNumber(profile.mobileNumber ?? '');
        setFatherName(profile.fatherName ?? '');
        setMotherName(profile.motherName ?? '');
        setAddresses(
          profile.addresses?.length ? profile.addresses : [],
        );
        setStudentInfo(
          `${profile.name} · ${profile.studentCode} · DOB ${profile.dateOfBirth}`,
        );
      })
      .catch((err: ApiError) => {
        setError(err.message ?? 'Failed to load profile');
      })
      .finally(() => setInitialLoading(false));
  }, []);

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
      const updated = await updateProfile({
        email,
        mobileNumber,
        fatherName,
        motherName,
        addresses,
      });
      setAddresses(updated.addresses?.length ? updated.addresses : addresses);
      setSuccess('Profile updated successfully');
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Update failed');
    } finally {
      setLoading(false);
    }
  }

  if (initialLoading) {
    return <p className="muted">Loading profile…</p>;
  }

  return (
    <Card title="Profile" subtitle={studentInfo}>
      <form className="form-stack" onSubmit={handleSubmit}>
        {error && <Alert variant="error">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <div className="form-row">
          <FormField label="Email">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>
          <FormField label="Mobile number">
            <Input
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
          </FormField>
        </div>

        <div className="form-row">
          <FormField label="Father's name">
            <Input
              value={fatherName}
              onChange={(e) => setFatherName(e.target.value)}
            />
          </FormField>
          <FormField label="Mother's name">
            <Input
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
            />
          </FormField>
        </div>

        <fieldset className="fieldset">
          <legend>Addresses from your record</legend>
          <p className="form-hint fieldset-hint">
            {addresses.length > 0
              ? `${addresses.length} address(es) loaded — edit below and save.`
              : 'No address on file yet. Add one below.'}
          </p>

          {addresses.map((addr, index) => (
            <div
              key={addr.id ?? `new-${index}`}
              className="address-block address-block-saved"
            >
              <div className="address-block-header">
                <h3 className="address-block-title">
                  {addr.id != null
                    ? `Saved address #${addr.id}`
                    : `New address ${index + 1}`}
                  <span className="badge">{addr.type}</span>
                </h3>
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
          Save changes
        </Button>
      </form>
    </Card>
  );
}
