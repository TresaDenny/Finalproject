import React from "react";

const toneClass = {
  good: "bg-emerald-50 text-emerald-800",
  neutral: "bg-white text-gray-900",
  bad: "bg-red-50 text-red-800",
} as const;

type Tone = keyof typeof toneClass;

type Props = {
  title: string;
  value: React.ReactNode;
  tone?: Tone;
};

const KPIcard: React.FC<Props> = ({ title, value, tone = "neutral" }) => {
  return (
    <div className={`rounded-md p-4 shadow ${toneClass[tone]}`}>
      <div className="text-sm font-medium">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </div>
  );
};

export default KPIcard;