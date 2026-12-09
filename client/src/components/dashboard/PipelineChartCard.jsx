import React from 'react';
import { STAGE_COLORS } from '../../utils/stages';

export default function PipelineChartCard({ stats }) {
  const dynamicStages = Array.isArray(stats?.pipelineStages) && stats.pipelineStages.length > 0
    ? stats.pipelineStages.map((st) => ({
        key: st.key,
        name: st.title,
        value: st.count || 0,
        color: (STAGE_COLORS[st.color] || STAGE_COLORS.blue).dot
      }))
    : null;

  const pipeline = stats?.pipeline || {};
  const stages = dynamicStages || [
    { key: 'new_lead', name: 'New Opportunity', value: pipeline.newLeads || 0, color: 'bg-blue-500' },
    { key: 'contacted', name: 'Contacted', value: pipeline.contacted || 0, color: 'bg-indigo-500' },
    { key: 'interested', name: 'Negotiation', value: pipeline.interested || 0, color: 'bg-purple-500' },
    { key: 'approved', name: 'Approved', value: pipeline.approved || 0, color: 'bg-emerald-500' }
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col w-full mt-6">
      <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-[16px] font-bold text-slate-900 tracking-tight">
          Pipeline Snapshot
        </h3>
      </div>

      <div className="px-6 py-6 w-full flex flex-wrap items-center justify-between gap-y-6">
        {stages.map((stage, idx) => (
          <React.Fragment key={stage.key || stage.name}>
            <div className="flex flex-col items-center flex-1 min-w-[110px] group">
              <span className="text-[24px] font-black text-slate-900 leading-none group-hover:text-indigo-600 transition-colors">
                {stage.value}
              </span>
              <div className="flex items-center gap-2 mt-3">
                <span className={`w-2 h-2 rounded-full ${stage.color} shadow-sm shrink-0`}></span>
                <span className="text-[12px] font-semibold text-slate-500 uppercase tracking-widest text-center">
                  {stage.name}
                </span>
              </div>
            </div>
            {idx < stages.length - 1 && (
              <div className="hidden sm:block w-8 lg:w-12 h-px bg-slate-200 mt-[-20px]"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
