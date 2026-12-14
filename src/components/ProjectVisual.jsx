const visualContent = {
  student: {
    app: 'Student records',
    section: 'Directory',
    nav: ['Overview', 'Students', 'Courses'],
  },
  banking: {
    app: 'Digital banking',
    section: 'Accounts',
    nav: ['Overview', 'Accounts', 'Transfers'],
  },
  payroll: {
    app: 'Payroll workspace',
    section: 'Payroll',
    nav: ['Overview', 'Employees', 'Payroll'],
  },
  career: {
    app: 'Career tracker',
    section: 'Applications',
    nav: ['Overview', 'Companies', 'Calendar'],
  },
}

function ProjectVisual({ kind, title }) {
  const content = visualContent[kind]

  return (
    <div
      className={`project-mockup project-mockup-${kind}`}
      role="img"
      aria-label={`Illustrative interface concept for ${title}, not a project screenshot`}
    >
      <div className="mockup-topbar">
        <span className="mockup-window-dot" />
        <span className="mockup-window-dot" />
        <span className="mockup-window-dot" />
        <span className="mockup-topbar-title">{content.app}</span>
        <span className="mockup-concept-label">Illustrative interface</span>
      </div>
      <div className="mockup-layout">
        <aside className="mockup-sidebar" aria-hidden="true">
          <span className="mockup-sidebar-brand" />
          {content.nav.map((item, index) => (
            <span className={`mockup-nav-item${index === 1 ? ' is-selected' : ''}`} key={item}>
              <i />{item}
            </span>
          ))}
          <span className="mockup-sidebar-foot" />
        </aside>
        <div className="mockup-main" aria-hidden="true">
          <div className="mockup-heading">
            <div>
              <span className="mockup-eyebrow">{content.app}</span>
              <strong>{content.section}</strong>
            </div>
            <span className="mockup-avatar" />
          </div>

          {kind === 'student' && (
            <>
              <div className="mockup-stat-row">
                <div><small>Student records</small><strong>—</strong><span /></div>
                <div><small>Course groups</small><strong>—</strong><span /></div>
                <div><small>Recent entries</small><strong>—</strong><span /></div>
              </div>
              <div className="mockup-record-table">
                <div className="mockup-table-heading"><i /><i /><i /><i /></div>
                {[0, 1, 2, 3].map((row) => (
                  <div className="mockup-table-row" key={row}>
                    <i /><i /><i /><i />
                  </div>
                ))}
              </div>
            </>
          )}

          {kind === 'banking' && (
            <div className="mockup-banking-layout">
              <div className="mockup-bank-card">
                <small>Account overview</small>
                <strong>₹ &bull;&bull;&bull;&bull;&bull;&bull;</strong>
                <span>ACCOUNT BALANCE</span>
                <i />
              </div>
              <div className="mockup-activity">
                <span className="mockup-block-title">Recent activity</span>
                {[0, 1, 2].map((row) => <i key={row}><b /><em /></i>)}
              </div>
            </div>
          )}

          {kind === 'payroll' && (
            <div className="mockup-payroll-layout">
              <div className="mockup-payroll-summary">
                <small>Payroll summary</small>
                <strong>₹ &bull;&bull;&bull;&bull;&bull;&bull;</strong>
                <span>Salary overview</span>
              </div>
              <div className="mockup-payroll-chart">
                <div><i /><i /><i /><i /><i /><i /><i /></div>
                <span>Payroll overview</span>
              </div>
              <div className="mockup-employee-row"><i /><b /><em /></div>
            </div>
          )}

          {kind === 'career' && (
            <div className="mockup-career-board">
              {['Saved', 'Applied', 'Interview'].map((column) => (
                <div className="mockup-career-column" key={column}>
                  <strong>{column}</strong>
                  <i><b /><em /></i>
                  <i><b /><em /></i>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectVisual
