import { useState, useEffect } from 'react';
import {
  FaHotel,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUser,
  FaLock,
  FaSave,
  FaCheckCircle,
  FaTimes,
} from 'react-icons/fa';
import { useAdmin } from '../../hooks/useAdmin';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminSettings = () => {
  const { admin, apiOk, updateAdminProfile } = useAdmin();
  const [syncTime, setSyncTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    const interval = setInterval(
      () => setSyncTime(new Date().toLocaleString()),
      30000
    );
    return () => clearInterval(interval);
  }, []);

  const [hotelInfo] = useState({
    name: 'South Hotel Tashkent',
    email: 'info@southhotel.uz',
    phone1: '+998 95 510 00 05',
    phone2: '+998 95 002 15 55',
    address: '87 Saadi St., Sergeli district, Tashkent, Uzbekistan',
  });

  const [adminProfile, setAdminProfile] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    phone: admin?.phone || '',
  });

  useEffect(() => {
    if (!admin) return;
    setAdminProfile({
      name: admin.name || '',
      email: admin.email || '',
      phone: admin.phone || '',
    });
  }, [admin]);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(null);

  const normalizePhone = (value) => value?.replace(/[^\d+]/g, '') || '';

  const handleSaveProfile = async () => {
    setSaving(true);
    setSubmitError(null);
    setSubmitSuccess(null);
    try {
      const updated = await updateAdminProfile({
        name: adminProfile.name || undefined,
        email: adminProfile.email || undefined,
        phone: normalizePhone(adminProfile.phone) || undefined,
      });
      setSubmitSuccess('Profil muvaffaqiyatli yangilandi');
      setAdminProfile((prev) => ({
        ...prev,
        name: updated.name,
        email: updated.email,
        phone: updated.phone,
      }));
    } catch (err) {
      setSubmitError('Server bilan bog\'liqda xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    setSaving(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setSubmitError('Yangi parollar mos kelmadi');
      setSaving(false);
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setSubmitError('Yangi parol kamida 6 ta belgidan iborat bo\'lishi kerak');
      setSaving(false);
      return;
    }

    try {
      const data = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/auth/password`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
          },
          body: JSON.stringify({
            currentPassword: passwordForm.currentPassword,
            newPassword: passwordForm.newPassword,
          }),
        }
      ).then((res) => res.json());

      if (data.success) {
        setSubmitSuccess('Parol muvaffaqiyatli o\'zgartirildi');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setSubmitError(data.message || 'Parol o\'zgartirilmadi');
      }
    } catch (err) {
      setSubmitError('Server bilan bog\'liqda xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Settings</h1>
        <p className="text-text-muted">Manage hotel and admin settings</p>
      </div>

      {/* Hotel Information */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <FaHotel className="text-xl text-accent" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">Hotel Information</h2>
            <p className="text-sm text-text-muted">Basic hotel details and contact information</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Hotel Name"
              icon={FaHotel}
              value={hotelInfo.name}
              readOnly
            />
            <Input
              label="Email"
              icon={FaEnvelope}
              value={hotelInfo.email}
              readOnly
            />
            <Input
              label="Phone 1"
              icon={FaPhone}
              value={hotelInfo.phone1}
              readOnly
            />
            <Input
              label="Phone 2"
              icon={FaPhone}
              value={hotelInfo.phone2}
              readOnly
            />
          </div>
          <Input
            label="Address"
            icon={FaMapMarkerAlt}
            value={hotelInfo.address}
            readOnly
          />
        </div>
      </div>

      {/* Admin Profile */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <FaUser className="text-xl text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">Admin Profile</h2>
            <p className="text-sm text-text-muted">Update your profile information</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name"
              icon={FaUser}
              value={adminProfile.name}
              onChange={(e) => setAdminProfile({ ...adminProfile, name: e.target.value })}
              placeholder="Admin ismi"
            />
            <Input
              label="Email"
              icon={FaEnvelope}
              value={adminProfile.email}
              onChange={(e) => setAdminProfile({ ...adminProfile, email: e.target.value })}
              placeholder="admin@southhotel.uz"
            />
            <Input
              label="Phone"
              icon={FaPhone}
              value={adminProfile.phone}
              onChange={(e) => setAdminProfile({ ...adminProfile, phone: e.target.value })}
              placeholder="+998990000000"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button icon={FaSave} onClick={handleSaveProfile} loading={saving} disabled={saving}>
              Saqlash
            </Button>
            {submitSuccess && (
              <span className="text-sm text-green-400">{submitSuccess}</span>
            )}
            {submitError && (
              <span className="text-sm text-red-400">{submitError}</span>
            )}
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
            <FaLock className="text-xl text-red-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">Change Password</h2>
            <p className="text-sm text-text-muted">Update your admin password</p>
          </div>
        </div>

        <div className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            icon={FaLock}
            placeholder="••••••••"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="New Password"
              type="password"
              icon={FaLock}
              placeholder="••••••••"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            />
            <Input
              label="Confirm New Password"
              type="password"
              icon={FaLock}
              placeholder="••••••••"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
            />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="danger" icon={FaLock} onClick={handleChangePassword} loading={saving} disabled={saving}>
              Parolni o'zgartirish
            </Button>
            {submitSuccess && (
              <span className="text-sm text-green-400">{submitSuccess}</span>
            )}
            {submitError && (
              <span className="text-sm text-red-400">{submitError}</span>
            )}
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="glass rounded-2xl border border-border p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">System Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-surface-light border border-border">
            <p className="text-xs text-text-muted mb-1">Version</p>
            <p className="text-sm font-medium text-text-primary">v1.0.0</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-light border border-border">
            <p className="text-xs text-text-muted mb-1">Backend</p>
            <p className="text-sm font-medium text-text-primary">
              {apiOk ? 'Bog\'liq' : 'Bog\'lanishda xatolik'}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-surface-light border border-border">
            <p className="text-xs text-text-muted mb-1">So'nggi yangilash</p>
            <p className="text-sm font-medium text-text-primary">{syncTime}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
