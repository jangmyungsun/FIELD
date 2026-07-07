export default function EntryCard({ log, admin = false, onEdit, onDelete, onToggle }) {
  return (
    <div className="entry">
      <div className="entry-head">
        <div className="entry-date">{log.date}</div>
        <div>
          <span className="pace">{log.pace}</span>{' '}
          <span className="badge">{log.is_public ? 'public' : 'private'}</span>
        </div>
      </div>

      <div className="entry-grid">
        <div className="block">
          <p className="block-title">State</p>
          <p>Weather — {log.state?.weather || ''}</p>
          <p>Temp — {log.state?.temperature || ''}</p>
          <p>Weight — {log.state?.weight || ''}</p>
          <p>Mood — {log.state?.mood || ''}</p>
          <p>Breath — {log.state?.breath || ''}</p>
          <p>Energy — {log.state?.energy || ''}</p>
          <p>Focus — {log.state?.focus || ''}</p>
        </div>

        <div className="block">
          <p className="block-title">Nourishment</p>
          <p>Breakfast — {log.nourishment?.breakfast || ''}</p>
          <p>Lunch — {log.nourishment?.lunch || ''}</p>
          <p>Dinner — {log.nourishment?.dinner || ''}</p>
          <p>Snack — {log.nourishment?.snack || ''}</p>
          <p>Water — {log.nourishment?.water || ''}</p>
          <p>Coffee — {log.nourishment?.coffee || ''}</p>
        </div>

        <div className="block">
          <p className="block-title">Body</p>
          {(log.body || []).map((item) => <p key={item}>{item}</p>)}
        </div>

        <div className="block">
          <p className="block-title">Work</p>
          <p>{log.work?.time || ''}{log.work?.project ? ` — ${log.work.project}` : ''}</p>
          {(log.work?.items || []).map((item) => <p key={item}>{item}</p>)}
        </div>

        <div className="block">
          <p className="block-title">Learning</p>
          {(log.learning || []).map((item) => <p key={item}>{item}</p>)}
        </div>

        <div className="block">
          <p className="block-title">Tomorrow</p>
          {(log.tomorrow || []).map((item) => <p key={item}>{item}</p>)}
        </div>

        <div className="block full">
          <p className="block-title">Observation</p>
          <p>{log.observation || ''}</p>
        </div>

        <div className="block full">
          <p className="block-title">Alignment</p>
          <p>{log.alignment || ''}</p>
        </div>

        {admin && (
          <div className="block full actions">
            <button onClick={() => onEdit(log)}>Edit</button>
            <button onClick={() => onToggle(log)}>{log.is_public ? 'Make Private' : 'Make Public'}</button>
            <button onClick={() => onDelete(log)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
}
