
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const rideData = [
  { day: "Mon", rides: 35 },
  { day: "Tue", rides: 48 },
  { day: "Wed", rides: 40 },
  { day: "Thu", rides: 65 },
  { day: "Fri", rides: 55 },
  { day: "Sat", rides: 80 },
  { day: "Sun", rides: 70 },
];

const RideActivityChart = () => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm m-10 mr-12 ml-12">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Ride Activity
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Weekly ride overview
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={rideData}>
            <defs>
              <linearGradient
                id="rideGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="rides"
              stroke="#059669"
              strokeWidth={3}
              fill="url(#rideGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RideActivityChart;
