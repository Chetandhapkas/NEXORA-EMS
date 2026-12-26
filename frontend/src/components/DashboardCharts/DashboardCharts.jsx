
import React, { useMemo } from "react";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

import "./DashboardCharts.css";

const COLORS = [
    "#3978d5",
    "#16a085",
    "#8b6bd6",
    "#e5a13c",
    "#e16b75",
    "#39a6b8",
    "#718096"
];

// Get department name from employee data
function getDepartmentName(employee) {

    if (
        employee.department &&
        typeof employee.department === "object"
    ) {
        return (
            employee.department.departmentName ||
            employee.department.name ||
            "Not Assigned"
        );
    }

    return (
        employee.departmentName ||
        employee.department ||
        "Not Assigned"
    );
}

// Normalize backend work mode values
function normalizeWorkMode(value) {

    const mode = String(value || "")
        .trim()
        .toUpperCase();

    if (mode === "REMOTE" || mode === "WORK FROM HOME") {
        return "Remote";
    }

    if (
        mode === "ON_SITE" ||
        mode === "ONSITE" ||
        mode === "ON-SITE" ||
        mode === "OFFICE"
    ) {
        return "On-site";
    }

    if (mode === "HYBRID") {
        return "Hybrid";
    }

    return "Not Specified";
}

function DashboardCharts({ employees = [] }) {

    // Department distribution
    const departmentData = useMemo(() => {

        const counts = {};

        employees.forEach((employee) => {

            const department = getDepartmentName(employee);

            if (department !== "Not Assigned") {
                counts[department] = (counts[department] || 0) + 1;
            }

        });

        return Object.entries(counts).map(([name, value]) => ({
            name,
            value
        }));

    }, [employees]);

    // Work mode distribution
    const workModeData = useMemo(() => {

        const counts = {
            "On-site": 0,
            "Remote": 0,
            "Hybrid": 0,
            "Not Specified": 0
        };

        employees.forEach((employee) => {

            const mode = normalizeWorkMode(employee.workMode);

            counts[mode] = (counts[mode] || 0) + 1;

        });

        return Object.entries(counts)
            .filter(([, value]) => value > 0)
            .map(([name, value]) => ({
                name,
                value
            }));

    }, [employees]);

    const hasDepartmentData = departmentData.length > 0;

    const hasWorkModeData = workModeData.length > 0;

    return (

        <section className="dashboard-charts-section">

            {/* Section heading */}
            <div className="dashboard-charts-heading">

                <div>
                    <span className="dashboard-chart-eyebrow">
                        ANALYTICS
                    </span>

                    <h2>Workforce Insights</h2>

                    <p>
                        Employee distribution and workplace overview.
                    </p>
                </div>

            </div>

            <div className="dashboard-charts-grid">

                {/* Department Distribution */}
                <article className="dashboard-chart-card">

                    <div className="dashboard-chart-card-heading">
                        <div>
                            <h3>Department Distribution</h3>
                            <p>Employees across departments</p>
                        </div>

                        <span className="dashboard-chart-count">
                            {employees.length} Employees
                        </span>
                    </div>

                    {hasDepartmentData ? (

                        <div className="dashboard-chart-area">

                            <ResponsiveContainer width="100%" height="100%">

                                <PieChart>

                                    <Pie
                                        data={departmentData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="45%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={3}
                                    >

                                        {departmentData.map((entry, index) => (
                                            <Cell
                                                key={entry.name}
                                                fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}

                                    </Pie>

                                    <Tooltip
                                        formatter={(value) => [
                                            `${value} Employees`,
                                            "Total"
                                        ]}
                                    />

                                    <Legend
                                        verticalAlign="bottom"
                                        align="center"
                                        iconType="circle"
                                        height={35}
                                    />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    ) : (

                        <div className="dashboard-chart-empty">
                            <span className="dashboard-chart-empty-icon">
                                <i className="chart-empty-dot" />
                            </span>

                            <strong>No department data</strong>

                            <p>
                                Department statistics will appear when
                                employee records are available.
                            </p>
                        </div>

                    )}

                </article>

                {/* Work Mode Distribution */}
                <article className="dashboard-chart-card">

                    <div className="dashboard-chart-card-heading">
                        <div>
                            <h3>Work Mode</h3>
                            <p>Employee workplace distribution</p>
                        </div>

                        <span className="dashboard-chart-count">
                            {employees.length} Employees
                        </span>
                    </div>

                    {hasWorkModeData ? (

                        <div className="dashboard-chart-area">

                            <ResponsiveContainer width="100%" height="100%">

                                <BarChart
                                    data={workModeData}
                                    margin={{
                                        top: 15,
                                        right: 15,
                                        left: 0,
                                        bottom: 5
                                    }}
                                    barCategoryGap="30%"
                                >

                                    <CartesianGrid
                                        stroke="#edf1f7"
                                        strokeDasharray="4 4"
                                        vertical={false}
                                    />

                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{
                                            fill: "#718096",
                                            fontSize: 11
                                        }}
                                    />

                                    <YAxis
                                        allowDecimals={false}
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{
                                            fill: "#718096",
                                            fontSize: 11
                                        }}
                                    />

                                    <Tooltip
                                        formatter={(value) => [
                                            `${value} Employees`,
                                            "Total"
                                        ]}
                                        cursor={{
                                            fill: "#f3f7fc"
                                        }}
                                    />

                                    <Bar
                                        dataKey="value"
                                        name="Employees"
                                        fill="#3978d5"
                                        radius={[7, 7, 0, 0]}
                                        barSize={48}
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                    ) : (

                        <div className="dashboard-chart-empty">
                            <span className="dashboard-chart-empty-icon">
                                <i className="chart-empty-dot" />
                            </span>

                            <strong>Work mode data unavailable</strong>

                            <p>
                                Work mode statistics will appear when
                                employee records include this information.
                            </p>
                        </div>

                    )}

                </article>

            </div>

        </section>
    );
}

export default DashboardCharts;
