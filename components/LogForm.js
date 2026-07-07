"use client";

import { useState } from 'react';

const blank = {
  date: new Date().toISOString().slice(0, 10),
  pace: 'Normal',
  state: { weather: '', temperature: '', weight: '', mood: '', breath: '', energy: '', focus: '' },
  nourishment: { breakfast: '', lunch: '', dinner: '', snack: '', water: '', coffee: '' },
  body: [],
  work: { time: '', project: '', items: [] },
  learning: [],
  observation: '',
  alignment: '',
  tomorrow: [],
  is_public: false,
};

function toLines(text) {
  return text.split('\n').map((x) => x.trim()).filter(Boolean);
}

function fromLines(arr) {
  return (arr || []).join('\n');
}

export default function LogForm({ initial, onSubmit }) {
  const [form, setForm] = useState(initial || blank);

  const update = (path, value) => {
    setForm((prev) => {
      const next = structuredClone(prev);
      const keys = path.split('.');
      let target = next;
      keys.slice(0, -1).forEach((key) => { target = target[key]; });
      target[keys.at(-1)] = value;
      return next;
    });
  };

  const submit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      body: Array.isArray(form.body) ? form.body : toLines(form.body),
      learning: Array.isArray(form.learning) ? form.learning : toLines(form.learning),
      tomorrow: Array.isArray(form.tomorrow) ? form.tomorrow : toLines(form.tomorrow),
      work: {
        ...form.work,
        items: Array.isArray(form.work.items) ? form.work.items : toLines(form.work.items),
      },
    });
  };

  return (
    <form onSubmit={submit}>
      <div className="grid two">
        <label>Date <input type="date" value={form.date} onChange={(e) => update('date', e.target.value)} /></label>
        <label>Today's Pace
          <select value={form.pace} onChange={(e) => update('pace', e.target.value)}>
            {['Recovery', 'Slow', 'Normal', 'Deep Work', 'Exploration'].map((pace) => <option key={pace}>{pace}</option>)}
          </select>
        </label>
      </div>

      <h3>Morning Calibration</h3>
      <div className="grid three">
        <label>Weather <input value={form.state.weather} onChange={(e) => update('state.weather', e.target.value)} /></label>
        <label>Body Temperature <input value={form.state.temperature} onChange={(e) => update('state.temperature', e.target.value)} /></label>
        <label>Weight <input value={form.state.weight} onChange={(e) => update('state.weight', e.target.value)} /></label>
        <label>Mood <input value={form.state.mood} onChange={(e) => update('state.mood', e.target.value)} /></label>
        <label>Breath <input value={form.state.breath} onChange={(e) => update('state.breath', e.target.value)} /></label>
        <label>Energy <input type="number" value={form.state.energy} onChange={(e) => update('state.energy', e.target.value)} /></label>
        <label>Focus <input value={form.state.focus} onChange={(e) => update('state.focus', e.target.value)} /></label>
      </div>

      <h3>Nourishment</h3>
      <div className="grid three">
        <label>Breakfast <input value={form.nourishment.breakfast} onChange={(e) => update('nourishment.breakfast', e.target.value)} /></label>
        <label>Lunch <input value={form.nourishment.lunch} onChange={(e) => update('nourishment.lunch', e.target.value)} /></label>
        <label>Dinner <input value={form.nourishment.dinner} onChange={(e) => update('nourishment.dinner', e.target.value)} /></label>
        <label>Snack <input value={form.nourishment.snack} onChange={(e) => update('nourishment.snack', e.target.value)} /></label>
        <label>Water <input value={form.nourishment.water} onChange={(e) => update('nourishment.water', e.target.value)} /></label>
        <label>Coffee <input value={form.nourishment.coffee} onChange={(e) => update('nourishment.coffee', e.target.value)} /></label>
      </div>

      <h3>Body</h3>
      <textarea value={Array.isArray(form.body) ? fromLines(form.body) : form.body} onChange={(e) => update('body', e.target.value)} />

      <h3>Work</h3>
      <div className="grid two">
        <label>Work Time <input value={form.work.time} onChange={(e) => update('work.time', e.target.value)} /></label>
        <label>Project <input value={form.work.project} onChange={(e) => update('work.project', e.target.value)} /></label>
      </div>
      <textarea value={Array.isArray(form.work.items) ? fromLines(form.work.items) : form.work.items} onChange={(e) => update('work.items', e.target.value)} />

      <h3>Learning</h3>
      <textarea value={Array.isArray(form.learning) ? fromLines(form.learning) : form.learning} onChange={(e) => update('learning', e.target.value)} />

      <h3>Observation</h3>
      <textarea value={form.observation} onChange={(e) => update('observation', e.target.value)} />

      <h3>Alignment</h3>
      <textarea value={form.alignment} onChange={(e) => update('alignment', e.target.value)} />

      <h3>Tomorrow</h3>
      <textarea value={Array.isArray(form.tomorrow) ? fromLines(form.tomorrow) : form.tomorrow} onChange={(e) => update('tomorrow', e.target.value)} />

      <label>
        <input type="checkbox" checked={form.is_public} onChange={(e) => update('is_public', e.target.checked)} />
        Public
      </label>

      <div className="actions">
        <button className="primary" type="submit">Save Entry</button>
      </div>
    </form>
  );
}
