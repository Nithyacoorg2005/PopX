import "./Account.css";
import { useLocation } from "react-router-dom";
import { FiCamera } from "react-icons/fi"; // camera icon

function Account() {
  const location = useLocation();
  const formData = location.state || {}; // data from signup

  return (
    <div  className="account-app">
      <div className="account-card">
        <h2>Account Settings</h2>

        <div className="profile-section">
          <div className="profile-pic-wrapper">
            <img
              src="https://images.pexels.com/photos/573299/pexels-photo-573299.jpeg" // replace with real profile
              alt="Profile"
              className="profile-pic"
            />
            <div className="edit-icon">
              <FiCamera />
            </div>
          </div>

          <div className="profile-info">
            <h3>{formData.fullName || "Nithyashree Front End Developer CS"}</h3>
            <p className="email">{formData.email || "sureshch9695@gmail.com"}</p>
          </div>
        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </div>
    </div>
  );
}

export default Account;
