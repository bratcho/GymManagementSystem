import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddMemberModal from './AddMemberModal';
import './MembersPage.css';

interface Member {
  id: number;
  name: string;
  mobile: string;
  address: string;
  date: string;
  membership: string;
  photo: string | null;
}

const AddPaymentModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  memberId: number;
  onPaymentAdded: () => void;
}> = ({ isOpen, onClose, memberId, onPaymentAdded }) => {
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  if (!isOpen) return null;
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:4000/members/${memberId}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, date, description })
    });
    if (res.ok) {
      onPaymentAdded();
      onClose();
    } else {
      alert('Failed to add payment');
    }
  };
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ minWidth: 350, maxWidth: 400 }}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>Add Payment</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="number" step="0.01" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required />
            <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
          </div>
          <div className="form-row">
            <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div className="form-row">
            <button type="submit" className="register-btn">Add Payment</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PaymentHistory: React.FC<{ memberId: number }> = ({ memberId }) => {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const fetchPayments = () => {
    setLoading(true);
    fetch(`http://localhost:4000/members/${memberId}/payments`)
      .then(res => res.json())
      .then(data => {
        setPayments(data);
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchPayments();
  }, [memberId]);
  return (
    <div style={{ marginTop: 18 }}>
      <h3 style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Payment History
        <button
          className="register-btn"
          style={{ fontSize: '0.95rem', padding: '6px 16px', marginLeft: '18px' }}
          onClick={() => setShowAddPayment(true)}
        >
          Add Payment
        </button>
      </h3>
      {loading ? (
        <div>Loading...</div>
      ) : payments.length === 0 ? (
        <div>No payments found.</div>
      ) : (
        <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
          {payments.map(payment => (
            <li key={payment.id} style={{ marginBottom: 8, borderBottom: '1px solid #eee', paddingBottom: 4 }}>
              <b>${payment.amount}</b> on {payment.date} <br />
              <span style={{ color: '#888' }}>{payment.description}</span>
            </li>
          ))}
        </ul>
      )}
      <AddPaymentModal
        isOpen={showAddPayment}
        onClose={() => setShowAddPayment(false)}
        memberId={memberId}
        onPaymentAdded={fetchPayments}
      />
    </div>
  );
};

const MemberDetailsModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  member: Member | null;
  children?: React.ReactNode;
}> = ({ isOpen, onClose, member, children }) => {
  if (!isOpen || !member) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ minWidth: 350, maxWidth: 500 }}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>Member Details</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18 }}>
          <div style={{ width: 70, height: 70, borderRadius: '50%', overflow: 'hidden', border: '3px solid #a259ff', background: '#f7f8fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {member.photo ? (
              <img src={`http://localhost:4000/uploads/${member.photo}`} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span role="img" aria-label="avatar" style={{ fontSize: '2.5rem' }}>👤</span>
            )}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '1.2rem' }}>{member.name}</div>
            <div style={{ color: '#23264a' }}>{member.mobile}</div>
            <div style={{ color: '#888' }}>Joined: {member.date}</div>
          </div>
        </div>
        <div><b>Address:</b> {member.address}</div>
        <div><b>Membership:</b> {member.membership}</div>
        <PaymentHistory memberId={member.id} />
        {children}
      </div>
    </div>
  );
};

const MemberEditModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  member: Member | null;
  onSave: (formData: FormData, id: number) => void;
}> = ({ isOpen, onClose, member, onSave }) => {
  const [name, setName] = useState(member?.name || '');
  const [mobile, setMobile] = useState(member?.mobile || '');
  const [address, setAddress] = useState(member?.address || '');
  const [date, setDate] = useState(member?.date || '');
  const [membership, setMembership] = useState(member?.membership || '1 Month Membership');
  const [photo, setPhoto] = useState<File | null>(null);

  useEffect(() => {
    setName(member?.name || '');
    setMobile(member?.mobile || '');
    setAddress(member?.address || '');
    setDate(member?.date || '');
    setMembership(member?.membership || '1 Month Membership');
    setPhoto(null);
  }, [member, isOpen]);

  if (!isOpen || !member) return null;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('mobile', mobile);
    formData.append('address', address);
    formData.append('date', date);
    formData.append('membership', membership);
    if (photo) formData.append('photo', photo);
    onSave(formData, member.id);
  };
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ minWidth: 350, maxWidth: 500 }}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>Edit Member</h2>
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
            <button type="submit" className="register-btn">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MembersPage: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:4000/members')
      .then(res => res.json())
      .then(data => {
        setMembers(data);
        setLoading(false);
      });
  }, []);

  const handleRegister = async (formData: FormData) => {
    try {
      const res = await fetch('http://localhost:4000/members', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.message || 'Failed to add member');
        return;
      }
      alert('Member registered successfully!');
      setShowAddModal(false);
      window.location.reload();
    } catch (err) {
      alert('Network error. Please try again.');
    }
  };

  const handleEditSave = async (formData: FormData, id: number) => {
    try {
      const res = await fetch(`http://localhost:4000/members/${id}`, {
        method: 'PUT',
        body: formData
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.message || 'Failed to update member');
        return;
      }
      alert('Member updated successfully!');
      setShowEditModal(false);
      setShowDetailsModal(false);
      window.location.reload();
    } catch (err) {
      alert('Network error. Please try again.');
    }
  };
  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this member?')) return;
    try {
      const res = await fetch(`http://localhost:4000/members/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) {
        alert('Failed to delete member');
        return;
      }
      alert('Member deleted successfully!');
      setShowDetailsModal(false);
      window.location.reload();
    } catch (err) {
      alert('Network error. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const filteredMembers = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.mobile.includes(search)
  );

  const handleMemberClick = (member: Member) => {
    setSelectedMember(member);
    setShowDetailsModal(true);
  };

  return (
    <div className="members-root">
      <aside className="dashboard-sidebar">
        <div className="profile-section">
          <img
            src="/gym-icon.png"
            alt="gym icon"
            className="profile-img"
            style={{ 
              objectFit: 'cover',
              borderRadius: '50%',
              border: '3px solid #a259ff',
              width: '85px',
              height: '85px'
            }}
          />
          <div className="greeting">
            <span>Good Evening <span className="greeting-dot">●</span></span>
            <div className="admin-label">admin</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          <button className="nav-btn" onClick={() => navigate('/dashboard')}>Dashboard</button>
          <button className="nav-btn active">Members</button>
          <button className="nav-btn" onClick={handleLogout}>Logout</button>
        </nav>
      </aside>
      <main
        className="members-main"
        style={{
          background: "url('/dashboard-bg.jpg') no-repeat center center fixed",
          backgroundSize: "cover",
          minHeight: "100vh"
        }}
      >
        <div className="members-topbar">
          <button
            className="back-link-btn"
            onClick={() => navigate('/dashboard')}
            style={{ marginRight: 'auto' }}
          >
            &larr; Back to Dashboard
          </button>
          <button
            className="add-member-btn"
            onClick={() => setShowAddModal(true)}
          >
            Add Member +
          </button>
        </div>
        <div className="search-row">
          <input
            type="text"
            placeholder="Search By Name or Mobile No"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="search-btn">🔍</button>
        </div>
        <div className="total-members">
          Total Members
          <span className="members-count-badge">{members.length}</span>
        </div>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="members-list">
            {filteredMembers.map(member => (
              <div className="member-card" key={member.id} onClick={() => handleMemberClick(member)} style={{ cursor: 'pointer' }}>
                <div className="member-status-dot" style={{ background: 'limegreen' }} />
                <div className="member-photo">
                  {member.photo ? (
                    <img src={`http://localhost:4000/uploads/${member.photo}`} alt={member.name} />
                  ) : (
                    <span role="img" aria-label="avatar" style={{ fontSize: '2.5rem' }}>👤</span>
                  )}
                </div>
                <div className="member-name">{member.name}</div>
                <div className="member-mobile">{member.mobile}</div>
                <div className="member-bill">Next Bill Date : {member.date}</div>
              </div>
            ))}
          </div>
        )}
        
        <AddMemberModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onRegister={handleRegister}
        />
        <MemberDetailsModal
          isOpen={showDetailsModal}
          onClose={() => setShowDetailsModal(false)}
          member={selectedMember}
          >
            {selectedMember && (
              <div style={{ marginTop: 18, display: 'flex', gap: 12 }}>
                <button className="register-btn" onClick={() => { setShowEditModal(true); }}>Edit</button>
                <button className="register-btn" style={{ background: '#ff4d4f' }} onClick={() => handleDelete(selectedMember.id)}>Delete</button>
              </div>
            )}
          </MemberDetailsModal>
        <MemberEditModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          member={selectedMember}
          onSave={handleEditSave}
        />
      </main>
    </div>
  );
};

export default MembersPage;
