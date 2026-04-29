import { useState, useEffect } from 'react';

const REQUIRED = ['firstName', 'lastName', 'email', 'phone', 'age', 'gender', 'role'];

const INITIAL = {
  firstName: '', lastName: '', email: '', phone: '', age: '',
  gender: '', role: '', image: '',
  address: { address: '', city: '', state: '', country: '' },
  company: { name: '', department: '', title: '' },
};

function flattenUser(user) {
  if (!user) return INITIAL;
  return {
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    phone: user.phone || '',
    age: user.age || '',
    gender: user.gender || '',
    role: user.role || '',
    image: user.image || '',
    address: {
      address: user.address?.address || '',
      city: user.address?.city || '',
      state: user.address?.state || '',
      country: user.address?.country || '',
    },
    company: {
      name: user.company?.name || '',
      department: user.company?.department || '',
      title: user.company?.title || '',
    },
  };
}

export default function UserFormModal({ user, onSave, onClose, loading }) {
  const isEdit = Boolean(user);
  const [form, setForm] = useState(() => flattenUser(user));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(flattenUser(user));
    setErrors({});
  }, [user]);

  const set = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const setNested = (group, field, val) => {
    setForm(prev => ({ ...prev, [group]: { ...prev[group], [field]: val } }));
  };

  const validate = () => {
    const errs = {};
    REQUIRED.forEach(f => {
      if (!form[f] || String(form[f]).trim() === '') errs[f] = 'Required';
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Invalid email';
    }
    if (form.age && (isNaN(form.age) || form.age < 1 || form.age > 120)) {
      errs.age = 'Enter a valid age';
    }
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({ ...form, age: Number(form.age) });
  };

  const F = ({ name, label, type = 'text', half }) => (
    <div className={`form-group${half ? '' : ' full'}`}>
      <label className="form-label">
        {label}
        {REQUIRED.includes(name) && <span className="required">*</span>}
      </label>
      <input
        className={`form-input${errors[name] ? ' error' : ''}`}
        type={type}
        value={form[name]}
        onChange={e => set(name, e.target.value)}
        placeholder={label}
      />
      {errors[name] && <span className="form-error">⚠ {errors[name]}</span>}
    </div>
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{isEdit ? 'Edit User' : 'Add New User'}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="form-grid">
            {/* Basic */}
            <div className="section-label full" style={{ gridColumn: '1 / -1' }}>Basic Info</div>

            <div className="form-group">
              <label className="form-label">First Name <span className="required">*</span></label>
              <input className={`form-input${errors.firstName ? ' error' : ''}`} value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="First name" />
              {errors.firstName && <span className="form-error">⚠ {errors.firstName}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Last Name <span className="required">*</span></label>
              <input className={`form-input${errors.lastName ? ' error' : ''}`} value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Last name" />
              {errors.lastName && <span className="form-error">⚠ {errors.lastName}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email <span className="required">*</span></label>
              <input className={`form-input${errors.email ? ' error' : ''}`} type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@example.com" />
              {errors.email && <span className="form-error">⚠ {errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Phone <span className="required">*</span></label>
              <input className={`form-input${errors.phone ? ' error' : ''}`} value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+1 000 000 0000" />
              {errors.phone && <span className="form-error">⚠ {errors.phone}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Age <span className="required">*</span></label>
              <input className={`form-input${errors.age ? ' error' : ''}`} type="number" min="1" max="120" value={form.age} onChange={e => set('age', e.target.value)} placeholder="Age" />
              {errors.age && <span className="form-error">⚠ {errors.age}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Gender <span className="required">*</span></label>
              <select className={`form-select${errors.gender ? ' error' : ''}`} value={form.gender} onChange={e => set('gender', e.target.value)}>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {errors.gender && <span className="form-error">⚠ {errors.gender}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Role <span className="required">*</span></label>
              <select className={`form-select${errors.role ? ' error' : ''}`} value={form.role} onChange={e => set('role', e.target.value)}>
                <option value="">Select role</option>
                <option value="admin">Admin</option>
                <option value="moderator">Moderator</option>
                <option value="user">User</option>
              </select>
              {errors.role && <span className="form-error">⚠ {errors.role}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Profile Image URL</label>
              <input className="form-input" value={form.image} onChange={e => set('image', e.target.value)} placeholder="https://..." />
            </div>

            {/* Address */}
            <div className="section-label" style={{ gridColumn: '1 / -1' }}>Address</div>

            <div className="form-group full">
              <label className="form-label">Address Line</label>
              <input className="form-input" value={form.address.address} onChange={e => setNested('address', 'address', e.target.value)} placeholder="Street address" />
            </div>

            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-input" value={form.address.city} onChange={e => setNested('address', 'city', e.target.value)} placeholder="City" />
            </div>

            <div className="form-group">
              <label className="form-label">State</label>
              <input className="form-input" value={form.address.state} onChange={e => setNested('address', 'state', e.target.value)} placeholder="State" />
            </div>

            <div className="form-group full">
              <label className="form-label">Country</label>
              <input className="form-input" value={form.address.country} onChange={e => setNested('address', 'country', e.target.value)} placeholder="Country" />
            </div>

            {/* Company */}
            <div className="section-label" style={{ gridColumn: '1 / -1' }}>Company</div>

            <div className="form-group full">
              <label className="form-label">Company Name</label>
              <input className="form-input" value={form.company.name} onChange={e => setNested('company', 'name', e.target.value)} placeholder="Company name" />
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
              <input className="form-input" value={form.company.department} onChange={e => setNested('company', 'department', e.target.value)} placeholder="Department" />
            </div>

            <div className="form-group">
              <label className="form-label">Title / Position</label>
              <input className="form-input" value={form.company.title} onChange={e => setNested('company', 'title', e.target.value)} placeholder="Job title" />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Create User'}
          </button>
        </div>
      </div>
    </div>
  );
}
