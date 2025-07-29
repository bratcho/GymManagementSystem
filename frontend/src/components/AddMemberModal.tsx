import React, { useState } from 'react';
import './AddMemberModal.css';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (formData: FormData) => void;
}

const AddMemberModal: React.FC<AddMemberModalProps> = ({ isOpen, onClose, onRegister }) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [membership, setMembership] = useState('1 Month Membership');
  const [photo, setPhoto] = useState<File | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('mobile', mobile);
    formData.append('address', address);
    formData.append('date', date);
    formData.append('membership', membership);
    if (photo) formData.append('photo', photo);
    onRegister(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>Add New Member</h2>
        <form className="add-member-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="text" placeholder="Name of the Joined" value={name} onChange={e => setName(e.target.value)} required />
            <input type="text" placeholder="Mobile No" value={mobile} onChange={e => setMobile(e.target.value)} required />
          </div>
          <div className="form-row">
            <input type="text" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required />
            <input type="date" placeholder="dd-mm-yyyy" value={date} onChange={e => setDate(e.target.value)} required />
          </div>
          <div className="form-row">
            <select value={membership} onChange={e => setMembership(e.target.value)}>
              <option>1 Month Membership</option>
              <option>3 Month Membership</option>
              <option>6 Month Membership</option>
              <option>12 Month Membership</option>
            </select>
            <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files?.[0] || null)} />
          </div>
          <div className="form-row">
            <button type="submit" className="register-btn">Register</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMemberModal; 