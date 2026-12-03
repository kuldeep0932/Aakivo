
import { useState } from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

function CampaignPerformance() {

    const [activePeriod, setActivePeriod] = useState("30D");

    const periods = ["7D", "30D", "90D", "1Y"];

    const campaignData = {
        "7D": [
            { date: "Mon", reach: 1200 },
            { date: "Tue", reach: 1800 },
            { date: "Wed", reach: 1500 },
            { date: "Thu", reach: 2600 },
            { date: "Fri", reach: 2200 },
            { date: "Sat", reach: 3400 },
            { date: "Sun", reach: 4000 }
        ],
        "30D": [
            { date: "Nov 1", reach: 12000 },
            { date: "Nov 5", reach: 18000 },
            { date: "Nov 10", reach: 15000 },
            { date: "Nov 15", reach: 28000 },
            { date: "Nov 20", reach: 24000 },
            { date: "Nov 25", reach: 38000 },
            { date: "Nov 30", reach: 45000 }
        ],
        "90D": [
            { date: "Sep", reach: 18000 },
            { date: "Mid Sep", reach: 25000 },
            { date: "Oct", reach: 22000 },
            { date: "Mid Oct", reach: 35000 },
            { date: "Nov", reach: 42000 },
            { date: "End Nov", reach: 55000 }
        ],
        "1Y": [
            { date: "Jan", reach: 12000 },
            { date: "Mar", reach: 18000 },
            { date: "May", reach: 25000 },
            { date: "Jul", reach: 22000 },
            { date: "Sep", reach: 38000 },
            { date: "Nov", reach: 55000 }
        ]
    };

    return (
        <div className="campaign-performance-card">

            {/* Header */}
            <div className="campaign-performance-header">

                <div className="campaign-performance-title">
                    <i className="fas fa-chart-line"></i>
                    <h3>Campaign Performance</h3>
                </div>

                <div className="campaign-performance-filters">
                    {periods.map((period) => (
                        <button
                            key={period}
                            type="button"
                            className={activePeriod === period ? "active" : ""}
                            onClick={() => setActivePeriod(period)}
                        >
                            {period}
                        </button>
                    ))}
                </div>

            </div>

            {/* Chart */}
            <div className="campaign-performance-chart">

                <ResponsiveContainer width="100%" height={280}>
                    <AreaChart
                        data={campaignData[activePeriod]}
                        margin={{
                            top: 15,
                            right: 10,
                            left: 0,
                            bottom: 0
                        }}
                    >

                        <defs>
                            <linearGradient
                                id="campaignGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="var(--color-primary)"
                                    stopOpacity={0.25}
                                />
                                <stop
                                    offset="100%"
                                    stopColor="var(--color-primary)"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="var(--color-border-light)"
                            vertical={true}
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                            tickFormatter={(value) => `${value / 1000}k`}
                        />

                        <Tooltip
                            formatter={(value) => [
                                Number(value).toLocaleString("en-IN"),
                                "Campaign Reach"
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="reach"
                            stroke="var(--color-primary)"
                            strokeWidth={3}
                            fill="url(#campaignGradient)"
                            activeDot={{ r: 6 }}
                        />

                    </AreaChart>
                </ResponsiveContainer>

            </div>

        </div>
    );
}

export default CampaignPerformance;
