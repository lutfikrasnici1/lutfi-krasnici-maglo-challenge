"use client";

import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { WorkingCapital } from "@/app/types/working-capital.type";
import currency from "currency.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export const WorkingCapitalChart = ({
  chartData,
}: {
  chartData: WorkingCapital | undefined;
}) => {
  const { yAxisMax, data } = useMemo(() => {
    const labels = chartData?.data.map((item) => item.month);
    const incomeData = chartData?.data.map((item) => item.income);
    const expenseData = chartData?.data.map((item) => item.expense);
    const maxValue = Math.max(...(incomeData ?? []), ...(expenseData ?? []));
    const yAxisMax = Math.ceil(maxValue / 10000) * 10000;
    const data = {
      labels,
      datasets: [
        {
          label: "Income",
          data: incomeData,
          borderColor: "#14b8a6",
          backgroundColor: "#14b8a6",
        },
        {
          label: "Expenses",
          data: expenseData,
          borderColor: "#a3e635",
          backgroundColor: "#a3e635",
        },
      ],
    };
    return { labels, incomeData, expenseData, maxValue, yAxisMax, data };
  }, [chartData?.data]);

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        backgroundColor: "#F3F6F8",
        titleColor: "#1B212D",
        bodyColor: "#1B212D",
        borderWidth: 0,
        padding: {
          x: 10,
          y: 6,
        },
        displayColors: false,
        caretSize: 0,
        callbacks: {
          title: () => "",
          label: (context) => {
            return currency(context?.parsed?.y ?? 0, {
              symbol: chartData?.currency === "TRY" ? "₺" : chartData?.currency,
            }).format({});
          },
        },
      },
    },
    interaction: {
      mode: "nearest" as const,
      intersect: false,
    },
    elements: {
      line: {
        tension: 0.4,
        borderWidth: 3,
      },
      point: {
        radius: 0,
        hoverRadius: 6,
        hoverBorderColor: "#fff",
        hoverBorderWidth: 2,
      },
    },
    scales: {
      x: {
        grid: {
          display: true,
          color: "#f1f5f9",
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#94a3b8",
          font: {
            size: 12,
          },
        },
      },
      y: {
        min: 0,
        max: yAxisMax,
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#94a3b8",
          font: {
            size: 12,
          },
          callback: (value: number | string) => {
            const numValue =
              typeof value === "number" ? value : Number.parseFloat(value);
            if (numValue === 0) return "0";
            return `${(numValue / 1000).toFixed(0)}K`;
          },
        },
      },
    },
  };

  return (
    <div className="rounded-2xl bg-white px-6 py-4 border border-gray-2">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-semibold text-slate-900">
          Working Capital
        </h2>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />
              <span className="text-sm text-slate-700">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-lime-400" />
              <span className="text-sm text-slate-700">Expenses</span>
            </div>
          </div>
        </div>
      </div>

      <div className="h-80">
        <Line options={options} data={data} />
      </div>
    </div>
  );
};
