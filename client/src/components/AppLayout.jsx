import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Icon from "./Icon";

const navSections = [
  {
    title: "Overview",
    links: [{ to: "/dashboard", label: "Dashboard", icon: "home" }],
  },
  {
    title: "Skills",
    links: [
      { to: "/skills", label: "Explore Skills", icon: "search" },
      { to: "/my-skills", label: "My Skills", icon: "layers" },
      { to: "/create-skill", label: "Create Skill Offer", icon: "plus" },
    ],
  },
  {
    title: "Sessions",
    links: [
      { to: "/send-request", label: "Send Request", icon: "send" },
      { to: "/sent-requests", label: "Sent Requests", icon: "outbox" },
      { to: "/received-requests", label: "Received Requests", icon: "inbox" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/transaction-history", label: "Transactions", icon: "clock" },
      { to: "/profile", label: "Profile", icon: "user" },
    ],
  },
];

function AppLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <Icon name="swap" size={18} />
          </span>
          <span className="brand-name">SkillSwap</span>
        </div>

        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div className="nav-section" key={section.title}>
              <p className="nav-section-title">{section.title}</p>
              {section.links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `nav-link${isActive ? " active" : ""}`
                  }
                >
                  <Icon name={link.icon} />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <button className="nav-link logout-link" onClick={handleLogout}>
          <Icon name="logout" />
          <span>Logout</span>
        </button>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
