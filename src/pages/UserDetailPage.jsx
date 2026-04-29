import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchUser } from '../utils/api';
import Avatar from '../components/Avatar';
import Badge from '../components/Badge';

function InfoItem({ label, value }) {
  return (
    <div className="info-item">
      <div className="info-label">{label}</div>
      <div className="info-value">{value || '—'}</div>
    </div>
  );
}

export default function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchUser(id)
      .then(setUser)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="page-container">
      <div className="back-btn" style={{ cursor: 'default' }}>Loading user…</div>
      <div className="detail-grid">
        <div className="detail-sidebar">
          <div className="detail-card profile-card">
            <div className="skeleton" style={{ width: 100, height: 100, borderRadius: '50%', margin: '0 auto 1rem' }} />
            <div className="skeleton skeleton-text" style={{ width: 160, margin: '0 auto 0.5rem' }} />
            <div className="skeleton skeleton-text" style={{ width: 100, margin: '0 auto' }} />
          </div>
        </div>
        <div>
          {[1,2,3].map(i => (
            <div key={i} className="detail-card" style={{ marginBottom: '1rem' }}>
              <div className="skeleton skeleton-text" style={{ width: 140, marginBottom: '1rem' }} />
              <div className="info-grid">
                {[1,2,3,4].map(j => (
                  <div key={j}>
                    <div className="skeleton skeleton-text" style={{ width: 80, marginBottom: '0.4rem' }} />
                    <div className="skeleton skeleton-text" style={{ width: 140 }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="page-container">
      <div className="error-banner">⚠ {error}</div>
      <button className="btn btn-secondary" onClick={() => navigate('/')}>← Back to Users</button>
    </div>
  );

  if (!user) return null;

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back to Users
      </button>

      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h1 className="page-title">{user.firstName} {user.lastName}</h1>
          <p className="page-subtitle">{user.email}</p>
        </div>
        <Badge label={user.role} />
      </div>

      <div className="detail-grid">
        {/* Sidebar */}
        <div className="detail-sidebar">
          <div className="detail-card profile-card">
            <Avatar
              src={user.image}
              name={`${user.firstName} ${user.lastName}`}
              size={100}
            />
            <div className="profile-name" style={{ marginTop: '1rem' }}>
              {user.firstName} {user.lastName}
            </div>
            <div className="profile-role">{user.company?.title || user.role}</div>
            <Badge label={user.role} />
          </div>

          <div className="detail-card">
            <div className="section-title">📞 Contact</div>
            <div className="detail-fields">
              <InfoItem label="Email" value={user.email} />
              <InfoItem label="Phone" value={user.phone} />
              <InfoItem label="Username" value={user.username} />
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="detail-main">
          {/* Basic Info */}
          <div className="detail-card">
            <div className="section-title">👤 Basic Information</div>
            <div className="info-grid">
              <InfoItem label="First Name" value={user.firstName} />
              <InfoItem label="Last Name" value={user.lastName} />
              <InfoItem label="Age" value={user.age} />
              <InfoItem label="Gender" value={user.gender} />
              <InfoItem label="Date of Birth" value={user.birthDate} />
              <InfoItem label="University" value={user.university} />
              <InfoItem label="Blood Group" value={user.bloodGroup} />
              <InfoItem label="Height" value={user.height ? `${user.height} cm` : null} />
              <InfoItem label="Weight" value={user.weight ? `${user.weight} kg` : null} />
              <InfoItem label="Eye Color" value={user.eyeColor} />
            </div>
          </div>

          {/* Address */}
          <div className="detail-card">
            <div className="section-title">📍 Address Information</div>
            <div className="info-grid">
              <InfoItem label="Street" value={user.address?.address} />
              <InfoItem label="City" value={user.address?.city} />
              <InfoItem label="State" value={user.address?.state} />
              <InfoItem label="Country" value={user.address?.country} />
              <InfoItem label="Postal Code" value={user.address?.postalCode} />
            </div>
          </div>

          {/* Company */}
          <div className="detail-card">
            <div className="section-title">🏢 Company Information</div>
            <div className="info-grid">
              <InfoItem label="Company" value={user.company?.name} />
              <InfoItem label="Department" value={user.company?.department} />
              <InfoItem label="Title" value={user.company?.title} />
              <InfoItem label="City" value={user.company?.address?.city} />
            </div>
          </div>

          {/* Bank / Additional */}
          <div className="detail-card">
            <div className="section-title">ℹ️ Additional Information</div>
            <div className="info-grid">
              <InfoItem label="Role" value={user.role} />
              <InfoItem label="Domain" value={user.domain} />
              <InfoItem label="IP Address" value={user.ip} />
              <InfoItem label="MAC Address" value={user.macAddress} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
