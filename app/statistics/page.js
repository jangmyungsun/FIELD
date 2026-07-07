"use client";

import { useEffect, useRef, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { getStats, parseNumber } from '../../lib/utils';

export default function StatisticsPage() {
  const [logs, setLogs] = useState([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    supabase.from('field_logs').select('*').eq('is_public', true).order('date', { ascending: true })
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
      ctx.fillText('No data yet.', 32, 56);
      return;
    }

    function plot(values, label, yMax, row) {
      ctx.beginPath();
      ctx.strokeStyle = row ? 'rgba(33,31,27,.45)' : '#211f1b';
      ctx.lineWidth = row ? 1.5 : 2;

      values.forEach((v, i) => {
        if (v == null) return;
        const x = 45 + i * ((w - 90) / Math.max(1, values.length - 1));
        const y = h - 45 - (v / yMax) * (h - 90);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });

      ctx.stroke();
      ctx.fillStyle = row ? 'rgba(33,31,27,.55)' : '#211f1b';
      ctx.font = '12px monospace';
      ctx.fillText(label, 45, 24 + row * 18);
    }

    plot(logs.map((log) => Number(log.state?.energy) || null), 'Energy', 10, 0);

    const weights = logs.map((log) => parseNumber(log.state?.weight));
    const valid = weights.filter((v) => v != null);
    if (valid.length) {
      const min = Math.min(...valid);
      const max = Math.max(...valid);
      const range = Math.max(1, max - min);
      plot(weights.map((v) => v == null ? null : ((v - min) / range) * 10), 'Weight (relative)', 10, 1);
    }
  }, [logs]);

  const stats = getStats(logs);

  return (
    <>
      <section className="grid four">
        <div className="panel"><p className="label">Completion</p><div className="big">{stats.completion}%</div></div>
        <div className="panel"><p className="label">Momentum</p><div className="big">{stats.avgMomentum}%</div></div>
        <div className="panel"><p className="label">Work</p><div className="big">{stats.workHours.toFixed(1)}h</div></div>
        <div className="panel"><p className="label">Entries</p><div className="big">{logs.length}</div></div>
      </section>

      <section className="panel">
        <h2>Energy / Weight Trend</h2>
        <canvas ref={canvasRef} width="920" height="430" />
      </section>
    </>
  );
}
