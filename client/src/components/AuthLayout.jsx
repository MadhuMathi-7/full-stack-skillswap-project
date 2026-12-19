import Icon from "./Icon";

function AuthLayout({ children }) {
  return (
    <div className="auth-container">
      <aside className="auth-aside">
        <div className="brand">
          <span className="brand-mark">
            <Icon name="swap" size={18} />
          </span>
          <span className="brand-name">SkillSwap</span>
        </div>

        <div>
          <h2>
            Exchange skills. Share knowledge. <span>Earn time.</span>
          </h2>
          <p>
            A time-based skill exchange platform. Teach what you know,
            learn what you need. No money involved.
          </p>

          <ul className="auth-points">
            <li>
              <span className="point-icon"><Icon name="layers" /></span>
              Offer the skills you can teach
            </li>
            <li>
              <span className="point-icon"><Icon name="send" /></span>
              Request sessions from other learners
            </li>
            <li>
              <span className="point-icon"><Icon name="clock" /></span>
              Earn and spend hours, tracked in a ledger
            </li>
          </ul>
        </div>

        <p className="auth-aside-footer">
          Every new member starts with 2 free hours.
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-card">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
