import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis } from 'recharts';

const data = [
  { subject: 'Relaxation', A: 100, fullMark: 100 },
  { subject: 'Sommeil', A: 90, fullMark: 100 },
  { subject: 'Digestion', A: 85, fullMark: 100 },
  { subject: 'Énergie', A: 95, fullMark: 100 },
  { subject: 'Stress', A: 90, fullMark: 100 },
  { subject: 'Circulation', A: 80, fullMark: 100 },
];

const BenefitChart: React.FC = () => {
  return (
    <div className="w-full h-[300px] bg-white rounded-xl p-4">
      <h3 className="text-center text-sage-800 font-serif text-lg mb-2">Les Bienfaits Globaux</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#c5d8c5" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#426042', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Réflexologie"
            dataKey="A"
            stroke="#567b56"
            strokeWidth={2}
            fill="#9cb99c"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BenefitChart;
