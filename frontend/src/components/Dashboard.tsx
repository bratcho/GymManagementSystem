import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import AddMemberModal from './AddMemberModal';

interface Member {
  id: number;
  name: string;
  mobile: string;
  address: string;
  date: string;
  membership: string;
  photo: string | null;
}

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
              <span role="img" aria-label="avatar" style={{ fontSize: '2.5rem' }}>🧑‍💼</span>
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
        {children}
      </div>
    </div>
  );
};

const MembersListModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  members: Member[];
  onMemberClick?: (member: Member) => void;
}> = ({ isOpen, onClose, title, members, onMemberClick }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ minWidth: 400, maxWidth: 600 }}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>{title}</h2>
        <div style={{ maxHeight: 350, overflowY: 'auto' }}>
          {members.length === 0 ? (
            <div>No members found.</div>
          ) : (
            members.map(member => (
              <div key={member.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 12, gap: 12, cursor: 'pointer' }} onClick={() => onMemberClick && onMemberClick(member)}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', overflow: 'hidden', border: '2px solid #a259ff', background: '#f7f8fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {member.photo ? (
                    <img src={`http://localhost:4000/uploads/${member.photo}`} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span role="img" aria-label="avatar" style={{ fontSize: '2rem' }}>🧑‍💼</span>
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{member.name}</div>
                  <div style={{ fontSize: '0.98rem', color: '#23264a' }}>{member.mobile}</div>
                  <div style={{ fontSize: '0.95rem', color: '#888' }}>Joined: {member.date}</div>
                </div>
              </div>
            ))
          )}
        </div>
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

const Dashboard: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showMonthlyModal, setShowMonthlyModal] = useState(false);
  const [members, setMembers] = useState<Member[]>([]);
  const navigate = useNavigate();
  const [showExpiring3Modal, setShowExpiring3Modal] = useState(false);
  const [showExpiring7Modal, setShowExpiring7Modal] = useState(false);
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [showInactiveModal, setShowInactiveModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetch('http://localhost:4000/members')
      .then(res => res.json())
      .then(data => setMembers(data));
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

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  // Filter members who joined this month
  const now = new Date();
  const monthlyMembers = members.filter(m => {
    if (!m.date) return false;
    const d = new Date(m.date);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });

  // Filter members expiring within 3 days
  const expiring3Members = members.filter(m => {
    if (!m.date) return false;
    const d = new Date(m.date);
    const diff = (d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 3;
  });

  // Filter members expiring within 4-7 days
  const expiring7Members = members.filter(m => {
    if (!m.date) return false;
    const d = new Date(m.date);
    const diff = (d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diff > 3 && diff <= 7;
  });

  // Filter members whose membership has expired
  const expiredMembers = members.filter(m => {
    if (!m.date) return false;
    const d = new Date(m.date);
    return d.getTime() < now.getTime();
  });

  // Filter inactive members (no activity in last 30 days)
  const inactiveMembers = members.filter(m => {
    if (!m.date) return false;
    const d = new Date(m.date);
    const diff = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
    return diff > 30;
  });

  // Pass this to MembersListModal
  const handleMemberClick = (member: Member) => {
    setSelectedMember(member);
    setShowDetailsModal(true);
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

  return (
    <div className="dashboard-root">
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
          <button className="nav-btn active">Dashboard</button>
          <button className="nav-btn" onClick={() => navigate('/members')}>Members</button>
          <button className="nav-btn" onClick={handleLogout}>Logout</button>
        </nav>
      </aside>
      <main
        className="dashboard-main"
        style={{
          background: "url('/dashboard-bg.jpg') no-repeat center center fixed",
          backgroundSize: "cover",
          minHeight: "100vh"
        }}
      >
        <div className="dashboard-cards">
          <div className="dashboard-card joined" onClick={() => setShowAddModal(true)} style={{ cursor: 'pointer' }}>
            <div className="card-icon">👥</div>
            <div className="card-title">Joined Members</div>
          </div>
          <div className="dashboard-card monthly" onClick={() => setShowMonthlyModal(true)} style={{ cursor: 'pointer' }}>
            <div className="card-icon">📈</div>
            <div className="card-title">Monthly Joined</div>
          </div>
          <div className="dashboard-card expiring3" onClick={() => setShowExpiring3Modal(true)} style={{ cursor: 'pointer' }}>
            <div className="card-icon">⏰</div>
            <div className="card-title">Expiring within 3 days</div>
          </div>
          <div className="dashboard-card expiring7" onClick={() => setShowExpiring7Modal(true)} style={{ cursor: 'pointer' }}>
            <div className="card-icon">⏰</div>
            <div className="card-title">Expiring within 4-7 days</div>
          </div>
          <div className="dashboard-card expired" onClick={() => setShowExpiredModal(true)} style={{ cursor: 'pointer' }}>
            <div className="card-icon">❗</div>
            <div className="card-title">Expired</div>
          </div>
          <div className="dashboard-card inactive" onClick={() => setShowInactiveModal(true)} style={{ cursor: 'pointer' }}>
            <div className="card-icon">⛔</div>
            <div className="card-title">InActive members</div>
          </div>
        </div>
        <footer className="dashboard-footer">
          Contact Developer for any Technical Error at <b>+917295086518</b>
        </footer>
        <AddMemberModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onRegister={handleRegister}
        />
        <MembersListModal
          isOpen={showMonthlyModal}
          onClose={() => setShowMonthlyModal(false)}
          title="Monthly Joined Members"
          members={monthlyMembers}
          onMemberClick={handleMemberClick}
        />
        <MembersListModal
          isOpen={showExpiring3Modal}
          onClose={() => setShowExpiring3Modal(false)}
          title="Expiring within 3 days"
          members={expiring3Members}
          onMemberClick={handleMemberClick}
        />
        <MembersListModal
          isOpen={showExpiring7Modal}
          onClose={() => setShowExpiring7Modal(false)}
          title="Expiring within 4-7 days"
          members={expiring7Members}
          onMemberClick={handleMemberClick}
        />
        <MembersListModal
          isOpen={showExpiredModal}
          onClose={() => setShowExpiredModal(false)}
          title="Expired Members"
          members={expiredMembers}
          onMemberClick={handleMemberClick}
        />
        <MembersListModal
          isOpen={inactiveMembers.length > 0 && showInactiveModal}
          onClose={() => setShowInactiveModal(false)}
          title="Inactive Members"
          members={inactiveMembers}
          onMemberClick={handleMemberClick}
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

export default Dashboard; 