import { useAuth } from "../context/AuthContext";
export default function Settings() {
  const { user, logout } = useAuth();
  return (
    <>
      <div className="greet-row"><div><h1>Settings</h1><p className="muted">Manage your account & preferences</p></div></div>
      <div className="mid-grid">
        <div className="card">
          <h3>Profile</h3>
          <label className="fld">Name<input defaultValue={user?.name}/></label>
          <label className="fld">Role<input defaultValue={user?.role} disabled/></label>
          <button className="btn primary sm" style={{marginTop:12}}>Save Changes</button>
        </div>
        <div className="card">
          <h3>Security</h3>
          <label className="fld">New Password<input type="password" placeholder="••••••"/></label>
          <p className="muted small">2FA: <b>Enabled ✓</b></p>
          <button className="btn primary sm" style={{marginTop:12}}>Update Password</button>
        </div>
        <div className="card">
          <h3>Preferences</h3>
          <label className="widget-toggle"><input type="checkbox" defaultChecked/> Email notifications</label>
          <label className="widget-toggle"><input type="checkbox" defaultChecked/> Real-time updates</label>
          <button className="btn sm" style={{marginTop:12}} onClick={logout}>↩ Log out</button>
        </div>
      </div>
    </>
  );
}