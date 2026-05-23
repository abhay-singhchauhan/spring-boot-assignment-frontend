import type { Address, AddressType } from '../types';

export const ADDRESS_TYPES: { value: AddressType; label: string }[] = [
  { value: 'PERMANENT', label: 'Permanent' },
  { value: 'CORRESPONDENCE', label: 'Correspondence' },
  { value: 'CURRENT', label: 'Current' },
];

export function emptyAddress(type: AddressType = 'PERMANENT'): Address {
  return {
    type,
    street: '',
    city: '',
    state: '',
    pincode: '',
  };
}

/** Shape sent to the API (null for empty optional fields). */
export function toAddressPayload(address: Address): Address {
  return {
    id: address.id,
    type: address.type,
    street: address.street?.trim() ? address.street.trim() : null,
    city: address.city,
    state: address.state,
    pincode: address.pincode?.trim() ? address.pincode.trim() : null,
  };
}
