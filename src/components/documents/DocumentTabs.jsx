export default function DocumentTabs({ tabs, activeTab, onChange }) {
  return (
    <nav className="document-tabs" aria-label="Odjeljci dokumenata">
      <ul className="document-tabs-list">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <button
              type="button"
              className={`document-tab ${activeTab === tab.id ? 'document-tab--active' : ''}`}
              onClick={() => onChange(tab.id)}
              aria-current={activeTab === tab.id ? 'true' : undefined}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
