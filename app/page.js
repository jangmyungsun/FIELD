"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { getStats } from '../lib/utils';
import EntryCard from '../components/EntryCard';

export default function Home() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    supabase.from('field_logs').select('*').eq('is_public', true).order('date', { ascending: false })
      .then(({ data }) => setLogs(data || []));
  }, []);

  const stats = getStats(logs);

  return (
    <>
      <section className="grid four">
        <div className="panel"><p className="label">Completion</p><div className="big">{stats.completion}%</div><p className="muted">{stats.days}/30 days</p></div>
        <div className="panel"><p className="label">Momentum</p><div className="big">{stats.avgMomentum}%</div></div>
        <div className="panel"><p className="label">Pace</p><div className="big">{stats.dominantPace}</div></div>
        <div className="panel"><p className="label">Work</p><div className="big">{stats.workHours.toFixed(1)}h</div></div>
      </section>

      <section className="panel">
        <h2>Public Field</h2>
        {logs.slice(0, 3).map((log) => <EntryCard key={log.id} log={log} />)}
        {!logs.length && <p className="muted">No public entries yet.</p>}
      </section>
    </>
  );
}
