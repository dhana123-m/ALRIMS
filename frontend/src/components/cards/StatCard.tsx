import { ReactNode } from "react";

interface Props {
  title: string;
  value: string;
  color: string;
  icon: ReactNode;
}

export default function StatCard({
  title,
  value,
  color,
  icon,
}: Props) {
  return (
    <div
      className="
      bg-[#101B33]
      rounded-xl
      p-5
      border
      border-slate-700
      hover:border-blue-500
      transition
      shadow-lg"
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-400">

            {title}

          </p>

          <h2
            className={`text-3xl font-bold mt-3 ${color}`}
          >
            {value}
          </h2>

        </div>

        <div className="text-blue-400">

          {icon}

        </div>

      </div>
    </div>
  );
}