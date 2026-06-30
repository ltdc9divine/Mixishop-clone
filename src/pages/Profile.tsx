import AccountLayout from '../components/account/AccountLayout';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { user } = useApp();
  if (!user) return null;

  return (
    <AccountLayout title="Thông tin tài khoản" breadcrumbLabel="Thông tin tài khoản">
      <div className="form-signup clearfix">
        <fieldset className="form-group">
          <label>Họ</label>
          <input type="text" className="form-control form-control-lg" value={user.lastName} readOnly />
        </fieldset>
        <fieldset className="form-group">
          <label>Tên</label>
          <input type="text" className="form-control form-control-lg" value={user.firstName} readOnly />
        </fieldset>
        <fieldset className="form-group">
          <label>Email</label>
          <input type="email" className="form-control form-control-lg" value={user.email} readOnly />
        </fieldset>
        <fieldset className="form-group">
          <label>Số điện thoại</label>
          <input type="text" className="form-control form-control-lg" value={user.phone} readOnly />
        </fieldset>
      </div>
    </AccountLayout>
  );
}
