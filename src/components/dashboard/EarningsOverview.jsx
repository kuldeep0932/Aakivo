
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

function EarningsOverview() {

    const [activePeriod, setActivePeriod] = useState("30D");

    const periods = ["7D", "30D", "90D", "1Y"];

    const chartData = {
        "7D": {
            values: [12, 18, 15, 28, 24, 38, 45],
            labels: ["Nov 24", "Nov 25", "Nov 26", "Nov 27", "Nov 28", "Nov 29", "Nov 30"],
            total: "₹45,000"
        },
        "30D": {
            values: [12, 18, 25, 35, 28, 25, 22, 34, 42, 32, 33, 44, 42, 50],
            labels: ["Nov 1", "Nov 8", "Nov 15", "Nov 22", "Nov 30"],
            total: "₹45,000"
        },
        "90D": {
            values: [15, 22, 19, 32, 28, 38, 34, 45, 42, 55, 48, 62, 58, 70],
            labels: ["Sep 1", "Sep 20", "Oct 10", "Nov 1", "Nov 30"],
            total: "₹1,25,000"
        },
        "1Y": {
            values: [10, 18, 15, 28, 25, 35, 30, 42, 38, 52, 47, 65],
            labels: ["Dec", "Feb", "Apr", "Jun", "Aug", "Oct", "Nov"],
            total: "₹5,40,000"
        }
    };

    const currentData = chartData[activePeriod];

    // Prepare chart data with matching labels
    const formattedData = currentData.values.map((value, index) => ({
        name: currentData.labels.length === currentData.values.length
            ? currentData.labels[index]
            : currentData.labels[
                Math.round(
                    (index / (currentData.values.length - 1)) *
                    (currentData.labels.length - 1)
                )
            ],
        earnings: value * 1000
    }));

    return (
        <div className="dashboard-earnings-card">

            {/* Header */}
            <div className="dashboard-earnings-header">

                <div className="dashboard-earnings-title">
                    <i className="fas fa-chart-bar"></i>
                    <h3>Earnings Overview</h3>
                </div>

                {/* Period Filters */}
                <div className="dashboard-earnings-filters">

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
            <div className="dashboard-earnings-chart">

                <ResponsiveContainer width="100%" height={240}>

                    <AreaChart
                        data={formattedData}
                        margin={{
                            top: 15,
                            right: 10,
                            left: 0,
                            bottom: 5
                        }}
                    >

                        <defs>
                            <linearGradient
                                id="earningsGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#8B20F5"
                                    stopOpacity={0.20}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#8B20F5"
                                    stopOpacity={0.01}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={true}
                            stroke="#E7E3EF"
                        />

                        <XAxis
                            dataKey="name"
                            tick={{ fontSize: 12, fill: "#777184" }}
                            axisLine={false}
                            tickLine={false}
                            interval="preserveStartEnd"
                        />

                        <YAxis
                            tickFormatter={(value) => `₹${value / 1000}k`}
                            domain={[0, 75000]}
                            ticks={[0, 20000, 40000, 60000]}
                            tick={{ fontSize: 12, fill: "#777184" }}
                            axisLine={false}
                            tickLine={false}
                            width={55}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `₹${Number(value).toLocaleString("en-IN")}`,
                                "Earnings"
                            ]}
                            contentStyle={{
                                border: "1px solid #E7E3EF",
                                borderRadius: "10px",
                                boxShadow: "0 5px 15px rgba(11, 5, 33, 0.08)"
                            }}
                            labelStyle={{
                                color: "#252033",
                                fontWeight: 600
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="earnings"
                            stroke="#8B20F5"
                            strokeWidth={3}
                            fill="url(#earningsGradient)"
                            activeDot={{
                                r: 6,
                                fill: "#8B20F5",
                                stroke: "#FFFFFF",
                                strokeWidth: 2
                            }}
                            dot={false}
                        />

                    </AreaChart>

                </ResponsiveContainer>

            </div>

            {/* Total Earnings */}
            <div className="dashboard-earnings-total">
                <span>Total Earnings</span>
                <strong>{currentData.total}</strong>
            </div>

        </div>
    );
}

export default EarningsOverview;
