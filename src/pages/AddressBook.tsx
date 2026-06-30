import { useState } from 'react';
import AccountLayout from '../components/account/AccountLayout';
import { useApp } from '../context/AppContext';

export default function AddressBook() {
  const { addresses, addAddress, removeAddress } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    isDefault: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(form);
    setShowForm(false);
    setForm({
      firstName: '',
      lastName: '',
      phone: '',
      address: '',
      city: '',
      district: '',
      isDefault: false,
    });
  };

  return (
    <AccountLayout title="Sổ địa chỉ" breadcrumbLabel="Sổ địa chỉ">
      {addresses.length === 0 && !showForm && (
        <p className="mb-3">Bạn chưa có địa chỉ nào.</p>
      )}
      {addresses.map((a) => (
        <div key={a.id} className="address-block border-bottom pb-3 mb-3">
          <p className="mb-1">
            <strong>
              {a.lastName} {a.firstName}
            </strong>
            {a.isDefault && <span className="badge badge-primary ml-2">Mặc định</span>}
          </p>
          <p className="mb-1">{a.address}</p>
          <p className="mb-1">
            {a.district}, {a.city}
          </p>
          <p className="mb-1">{a.phone}</p>
          <button type="button" className="btn-link-style text-danger border-0 bg-transparent p-0" onClick={() => removeAddress(a.id)}>
            Xóa
          </button>
        </div>
      ))}
      {!showForm ? (
        <button type="button" className="btn btn-style" onClick={() => setShowForm(true)}>
          Thêm địa chỉ mới
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="form-signup clearfix mt-3">
          <div className="row">
            <div className="col-md-6">
              <fieldset className="form-group">
                <label>Họ</label>
                <input className="form-control" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
              </fieldset>
            </div>
            <div className="col-md-6">
              <fieldset className="form-group">
                <label>Tên</label>
                <input className="form-control" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
              </fieldset>
            </div>
            <div className="col-md-12">
              <fieldset className="form-group">
                <label>Số điện thoại</label>
                <input className="form-control" required pattern="\d+" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </fieldset>
            </div>
            <div className="col-md-12">
              <fieldset className="form-group">
                <label>Địa chỉ</label>
                <input className="form-control" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </fieldset>
            </div>
            <div className="col-md-6">
              <fieldset className="form-group">
                <label>Quận/Huyện</label>
                <input className="form-control" required value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} />
              </fieldset>
            </div>
            <div className="col-md-6">
              <fieldset className="form-group">
                <label>Tỉnh/Thành phố</label>
                <input className="form-control" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </fieldset>
            </div>
            <div className="col-md-12">
              <label className="custom-checkbox">
                <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
                {' '}Đặt làm địa chỉ mặc định
              </label>
            </div>
          </div>
          <div className="mt-3">
            <button type="submit" className="btn btn-style mr-2">
              Lưu địa chỉ
            </button>
            <button type="button" className="btn btn-link-style" onClick={() => setShowForm(false)}>
              Hủy
            </button>
          </div>
        </form>
      )}
    </AccountLayout>
  );
}
