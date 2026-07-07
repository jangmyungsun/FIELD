"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import EntryCard from '../../components/EntryCard';

export default function ArchivePage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    supabase.from('field_logs').select('*').eq('is_public', true).order('date', { ascending: false })
      .then(({ data }) => setLogs(data || []));
  }, []);

  return (
    <section className="panel">
      <h2>Archive</h2>
      {logs.map((log) => <EntryCard key={log.id} log={log} />)}
      {!logs.length && <p className="muted">No public entries yet.</p>}
    </section>
  );
}
