"use client";

import { useEffect, useRef, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

export default function RhizomePage() {
  const [logs, setLogs] = useState([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    supabase.from('field_logs').select('*').eq('is_public', true).order('date', { ascending: false })
      .then(({ data }) => setLogs(data || []));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (!logs.length) {
      ctx.fillStyle = '#766f64';
      ctx.font = '15px monospace';
      ctx.fillText('No public data yet.', 32, 56);
      return;
    }

    const nodes = {};
    const edges = [];
    const edgeWeight = {};

    function add(name, group) {
      if (!name) return null;
      const label = String(name).trim();
      if (!label) return null;
      const key = `${group}:${label}`;
      if (!nodes[key]) nodes[key] = { key, name: label, group, weight: 0 };
      nodes[key].weight += 1;
      return key;
    }

    function edge(a, b) {
      if (!a || !b) return;
      const key = `${a}->${b}`;
      edgeWeight[key] = (edgeWeight[key] || 0) + 1;
      edges.push([a, b]);
    }

    logs.forEach((log) => {
      const d = add(log.date, 'date');
      const p = add(log.pace, 'pace');
      edge(d, p);

      ['weather', 'mood', 'breath', 'focus', 'weight', 'temperature'].forEach((key) => {
        edge(d, add(log.state?.[key], 'state'));
      });

      (log.body || []).forEach((item) => edge(p, add(item, 'body')));
      if (log.work?.project) edge(d, add(log.work.project, 'work'));
      (log.work?.items || []).forEach((item) => edge(d, add(item, 'work')));
      (log.learning || []).forEach((item) => edge(d, add(item, 'learning')));
      ['breakfast', 'lunch', 'dinner', 'snack'].forEach((key) => edge(d, add(log.nourishment?.[key], 'food')));
    });

    const list = Object.values(nodes).slice(0, 90);
    const groups = ['date', 'pace', 'state', 'body', 'food', 'work', 'learning'];

    list.forEach((node, i) => {
      const gx = Math.max(0, groups.indexOf(node.group));
      node.x = 60 + gx * ((w - 120) / (groups.length - 1));
      node.y = 45 + ((i * 47 + gx * 33) % (h - 90));
    });

    edges.forEach(([a, b]) => {
      const n1 = list.find((node) => node.key === a);
      const n2 = list.find((node) => node.key === b);
      if (!n1 || !n2) return;

      ctx.strokeStyle = 'rgba(33,31,27,.18)';
      ctx.lineWidth = Math.min(5, edgeWeight[`${a}->${b}`] || 1);
      ctx.beginPath();
      ctx.moveTo(n1.x, n1.y);
      const mx = (n1.x + n2.x) / 2;
      ctx.bezierCurveTo(mx, n1.y, mx, n2.y, n2.x, n2.y);
      ctx.stroke();
    });

    list.forEach((node) => {
      const r = 4 + Math.min(10, node.weight * 1.3);
      ctx.beginPath();
      ctx.fillStyle = node.group === 'date' ? '#211f1b' : 'rgba(33,31,27,.58)';
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#211f1b';
      ctx.font = node.group === 'date' ? '12px monospace' : '10px monospace';
      const label = node.name.length > 22 ? node.name.slice(0, 22) + '…' : node.name;
      ctx.fillText(label, node.x + r + 5, node.y + 4);
    });
  }, [logs]);

  return (
    <section className="panel">
      <h2>Rhizome Map</h2>
      <canvas ref={canvasRef} width="960" height="580" />
    </section>
  );
}
