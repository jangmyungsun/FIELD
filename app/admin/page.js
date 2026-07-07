"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import EntryCard from '../../components/EntryCard';
import LogForm from '../../components/LogForm';

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [logs, setLogs] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const { data } = await supabase.auth.getSession();
    setSession(data.session);

    if (data.session) {
      const { data: rows } = await supabase.from('field_logs').select('*').order('date', { ascending: false });
      setLogs(rows || []);
    }
  };

  useEffect(() => { load(); }, []);

  const save = async (payload) => {
    if (!session) return;

    if (editing) {
      const { error } = await supabase.from('field_logs').update(payload).eq('id', editing.id);
      if (error) alert(error.message);
    } else {
      const { error } = await supabase.from('field_logs').insert({ ...payload, user_id: session.user.id });
      if (error) alert(error.message);
    }

    setEditing(null);
    await load();
  };

  const remove = async (log) => {
    if (!confirm('Delete this entry?')) return;
    await supabase.from('field_logs').delete().eq('id', log.id);
    await load();
  };

  const toggle = async (log) => {
    await supabase.from('field_logs').update({ is_public: !log.is_public }).eq('id', log.id);
    await load();
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'FIELD_all_logs.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!session) {
    return (
      <section className="panel">
        <h2>Admin</h2>
        <p className="muted">Please log in first.</p>
      </section>
    );
  }

  return (
    <>
      <section className="panel">
        <h2>{editing ? 'Edit Entry' : 'Today'}</h2>
        <LogForm initial={editing} onSubmit={save} />
      </section>

      <section className="panel">
        <div className="actions">
          <button onClick={exportJSON}>Export All JSON</button>
        </div>
      </section>

      <section className="panel">
        <h2>Admin Archive</h2>
        {logs.map((log) => (
          <EntryCard key={log.id} log={log} admin onEdit={setEditing} onDelete={remove} onToggle={toggle} />
        ))}
      </section>
    </>
  );
}
