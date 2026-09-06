import { useState, useEffect, useMemo } from 'react';
import {
  FaConciergeBell,
  FaUtensils,
  FaCoffee,
  FaLanguage,
  FaParking,
  FaCar,
  FaShieldAlt,
  FaTshirt,
  FaWifi,
  FaUsers,
  FaBuilding,
  FaDumbbell,
  FaPlus,
  FaEdit,
  FaTrash,
  FaToggleOn,
  FaToggleOff,
  FaSave,
  FaSearch,
} from 'react-icons/fa';
import { services } from '../../data/services';
import { useLang } from '../../hooks/useLang';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';

const ICON_MAP = {
  FaConciergeBell,
  FaUtensils,
  FaCoffee,
  FaLanguage,
  FaParking,
  FaCar,
  FaShieldAlt,
  FaTshirt,
  FaWifi,
  FaUsers,
  FaBuilding,
  FaDumbbell,
};

const DEFAULT_ICONS = {
  FaConciergeBell,
  FaUtensils,
  FaCoffee,
  FaLanguage,
  FaParking,
  FaCar,
  FaShieldAlt,
  FaTshirt,
  FaWifi,
  FaUsers,
  FaBuilding,
  FaDumbbell,
};

const DEFAULT_FACILITIES = services.map((s) => ({
  id: String(s.id),
  icon: s.icon,
  title: {
    uz: s.title.uz,
    ru: s.title.ru,
    en: s.title.en,
  },
  description: {
    uz: s.description.uz,
    ru: s.description.ru,
    en: s.description.en,
  },
  enabled: true,
  createdAt: new Date().toISOString(),
}));

const AdminFacilities = () => {
  const { lang } = useLang();
  const [facilities, setFacilities] = useState(DEFAULT_FACILITIES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    titleUz: '',
    titleRu: '',
    titleEn: '',
    descriptionUz: '',
    descriptionRu: '',
    descriptionEn: '',
    icon: 'FaConciergeBell',
    enabled: true,
  });
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);

  const loadFacilities = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/facilities`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
          },
        }
      ).then((res) => res.json());

      if (data.success) {
        setFacilities(data.facilities);
      } else {
        throw new Error(data.message || 'Ma\'lumotlar yuklanmadi');
      }
    } catch (err) {
      if (err.message !== 'Failed to fetch') {
        setError(err.message);
      }
      setFacilities(DEFAULT_FACILITIES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFacilities();
  }, []);

  const filteredFacilities = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return facilities;
    return facilities.filter((f) => {
      const title =
        f.title?.[lang] ||
        f.title?.uz ||
        f.title?.en ||
        '';
      const description =
        f.description?.[lang] ||
        f.description?.uz ||
        f.description?.en ||
        '';
      return title.toLowerCase().includes(term) || description.toLowerCase().includes(term);
    });
  }, [facilities, search, lang]);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      titleUz: '',
      titleRu: '',
      titleEn: '',
      descriptionUz: '',
      descriptionRu: '',
      descriptionEn: '',
      icon: 'FaConciergeBell',
      enabled: true,
    });
    setSaveMessage(null);
    setShowForm(true);
  };

  const openEdit = (facility) => {
    setEditingId(facility.id);
    setForm({
      titleUz: facility.title?.uz || '',
      titleRu: facility.title?.ru || '',
      titleEn: facility.title?.en || '',
      descriptionUz: facility.description?.uz || '',
      descriptionRu: facility.description?.ru || '',
      descriptionEn: facility.description?.en || '',
      icon: facility.icon || 'FaConciergeBell',
      enabled: facility.enabled !== false,
    });
    setSaveMessage(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setSaveMessage(null);
  };

  const saveFacility = async () => {
    if (!form.titleUz.trim() || !form.titleRu.trim() || !form.titleEn.trim()) {
      setSaveMessage({ type: 'error', text: 'Barcha tillardagi nomini kiriting' });
      return;
    }

    setSaving(true);
    setSaveMessage(null);
    try {
      const payload = {
        id: editingId || undefined,
        title_uz: form.titleUz,
        title_ru: form.titleRu,
        title_en: form.titleEn,
        description_uz: form.descriptionUz,
        description_ru: form.descriptionRu,
        description_en: form.descriptionEn,
        icon: form.icon,
        enabled: form.enabled ? 'true' : 'false',
      };

      const method = editingId ? 'PUT' : 'POST';
      const url = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/facilities${
        editingId ? `/${editingId}` : ''
      }`;

      const data = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
        },
        body: JSON.stringify(payload),
      }).then((res) => res.json());

      if (data.success) {
        const updated = data.facility || data.facilities?.[0];
        if (editingId) {
          setFacilities((prev) =>
            prev.map((f) => (f.id === editingId ? { ...f, ...updated } : f))
          );
        } else {
          setFacilities((prev) => [
            ...prev,
            {
              id: updated.id || String(prev.length + 1),
              ...updated,
              enabled: updated.enabled !== false,
            },
          ]);
        }
        setSaveMessage({ type: 'success', text: editingId ? 'Xizmat yangilandi' : 'Xizmat qo\'shildi' });
        closeForm();
      } else {
        throw new Error(data.message || 'Saqlashda xatolik');
      }
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message || 'Server bilan bog\'liqda xatolik' });
    } finally {
      setSaving(false);
    }
  };

  const toggleFacility = async (facility) => {
    try {
      const data = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/facilities/${facility.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
          },
          body: JSON.stringify({ enabled: facility.enabled !== false ? 'false' : 'true' }),
        }
      ).then((res) => res.json());

      if (data.success) {
        setFacilities((prev) =>
          prev.map((f) =>
            f.id === facility.id ? { ...f, enabled: data.facility?.enabled !== false } : f
          )
        );
      } else {
        throw new Error(data.message || 'Status o\'zgartirilmadi');
      }
    } catch (err) {
      setError(err.message || 'Server bilan bog\'liqda xatolik');
    }
  };

  const confirmDelete = async (facility) => {
    if (!confirm('Bu xizmatni o\'chirmoqchimisiz?')) return;
    try {
      const data = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/facilities/${facility.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
          },
        }
      ).then((res) => res.json());

      if (data.success) {
        setFacilities((prev) => prev.filter((f) => f.id !== facility.id));
        setSaveMessage({ type: 'success', text: 'Xizmat o\'chirildi' });
      } else {
        throw new Error(data.message || 'O\'chirishda xatolik');
      }
    } catch (err) {
      setError(err.message || 'Server bilan bog\'liqda xatolik');
    }
  };

  const IconComponent = ICON_MAP[form.icon] || FaConciergeBell;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Facilities Management</h1>
          <p className="text-text-muted">Manage hotel facilities and services</p>
        </div>
        <Button icon={FaPlus} onClick={openCreate}>
          Add Facility
        </Button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-sm text-red-400">
          {error}
        </div>
      )}

      {saveMessage && (
        <div
          className={`p-4 rounded-2xl border text-sm ${
            saveMessage.type === 'success'
              ? 'bg-green-500/10 border-green-500/30 text-green-400'
              : 'bg-red-500/10 border-red-500/30 text-red-400'
          }`}
        >
          {saveMessage.text}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass rounded-2xl border border-border p-4">
          <p className="text-sm text-text-muted mb-1">Total Facilities</p>
          <p className="text-3xl font-bold text-text-primary">{facilities.length}</p>
        </div>
        <div className="glass rounded-2xl border border-border p-4">
          <p className="text-sm text-text-muted mb-1">Active</p>
          <p className="text-3xl font-bold text-green-400">
            {facilities.filter((f) => f.enabled !== false).length}
          </p>
        </div>
        <div className="glass rounded-2xl border border-border p-4">
          <p className="text-sm text-text-muted mb-1">Disabled</p>
          <p className="text-3xl font-bold text-red-400">
            {facilities.filter((f) => f.enabled === false).length}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="relative max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search facilities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
          />
        </div>
        <p className="mt-4 text-sm text-text-muted">
          Showing {filteredFacilities.length} of {facilities.length} facilities
        </p>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-12 text-text-muted">Yüklenmoqda...</div>
        ) : filteredFacilities.length === 0 ? (
          <div className="col-span-full text-center py-12 text-text-muted">Xizmatlar topilmadi</div>
        ) : (
          filteredFacilities.map((facility) => {
            const Icon = ICON_MAP[facility.icon] || FaConciergeBell;
            return (
              <div
                key={facility.id}
                className="glass rounded-2xl border border-border p-6 hover:border-accent/30 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                      facility.enabled !== false
                        ? 'from-green-500/20 to-emerald-500/20'
                        : 'from-gray-500/20 to-gray-500/20'
                    } flex items-center justify-center`}
                  >
                    <Icon className="text-xl text-accent" />
                  </div>
                  <button
                    onClick={() => toggleFacility(facility)}
                    className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-light transition-colors"
                    title={facility.enabled !== false ? 'O\'chirish' : 'Yoqish'}
                  >
                    {facility.enabled !== false ? <FaToggleOn className="text-green-400" /> : <FaToggleOff className="text-red-400" />}
                  </button>
                </div>

                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {facility.title?.[lang] || facility.title?.uz || facility.title?.en || 'Facility'}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                  {facility.description?.[lang] ||
                    facility.description?.uz ||
                    facility.description?.en ||
                    'Description'}
                </p>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-medium border ${
                        facility.enabled !== false
                          ? 'bg-green-500/10 text-green-400 border-green-500/30'
                          : 'bg-red-500/10 text-red-400 border-red-500/30'
                      }`}
                    >
                      {facility.enabled !== false ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(facility)}
                      className="p-2 rounded-lg bg-surface-light text-text-muted hover:text-accent transition-colors"
                      title="Tahrirlash"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => confirmDelete(facility)}
                      className="p-2 rounded-lg bg-surface-light text-text-muted hover:text-red-400 transition-colors"
                      title="O'chirish"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Edit/Create Modal */}
      {showForm && (
        <Modal isOpen={showForm} onClose={closeForm} title={editingId ? 'Edit Facility' : 'Add Facility'} size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Nom (UZ)"
                value={form.titleUz}
                onChange={(e) => setForm({ ...form, titleUz: e.target.value })}
                placeholder="O'zbekcha nom"
              />
              <Input
                label="Nom (RU)"
                value={form.titleRu}
                onChange={(e) => setForm({ ...form, titleRu: e.target.value })}
                placeholder="Русский название"
              />
              <Input
                label="Nom (EN)"
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                placeholder="English name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Isharat (UZ)"
                value={form.descriptionUz}
                onChange={(e) => setForm({ ...form, descriptionUz: e.target.value })}
                placeholder="O'zbekcha tavsif"
              />
              <Input
                label="Isharat (RU)"
                value={form.descriptionRu}
                onChange={(e) => setForm({ ...form, descriptionRu: e.target.value })}
                placeholder="Описание на русском"
              />
              <Input
                label="Description (EN)"
                value={form.descriptionEn}
                onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
                placeholder="English description"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Icon"
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                placeholder="React icon nomi (masalan: FaCoffee)"
              />
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-sm text-text-secondary">
                  <input
                    type="checkbox"
                    checked={form.enabled}
                    onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
                    className="w-4 h-4 rounded border-border bg-surface text-accent focus:ring-accent/30"
                  />
                  Active
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="text-sm text-text-muted">
                Icon:{' '}
                <span className="text-accent font-mono">{form.icon}</span>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" onClick={closeForm}>
                  Bekor qilish
                </Button>
                <Button icon={FaSave} onClick={saveFacility} loading={saving} disabled={saving}>
                  {editingId ? 'Yangilash' : 'Qo\'shish'}
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminFacilities;
