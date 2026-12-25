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

function normalizeWorkMode(value) {
    const mode = String(value || "").toLowerCase();

    if (mode === "remote" || mode === "work from home") {
        return "Remote";
    }

    if (
        mode === "onsite" ||
        mode === "on-site" ||
        mode === "office"
    ) {
        return "On-site";
    }

    if (mode === "hybrid") {
        return "Hybrid";
    }

    return "Not Specified";
}

function DashboardCharts({
    employees = [],
    attendanceSummary = null
}) {
    // Department totals are calculated from actual employee records.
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

    // Work mode totals are calculated from employee records.
    const workModeData = useMemo(() => {
        const counts = {};

        employees.forEach((employee) => {
            const mode = normalizeWorkMode(employee.workMode);
            counts[mode] = (counts[mode] || 0) + 1;
        });

        return Object.entries(counts).map(([name, value]) => ({
            name,
            value
        }));
    }, [employees]);

    // Attendance values are shown only when supplied by the backend.
    const attendanceData = useMemo(() => {
        if (!attendanceSummary) {
            return [];
        }

        const present = Number(attendanceSummary.present ?? 0);
        const onLeave = Number(
            attendanceSummary.onLeave ??
            attendanceSummary.on_leave ??
            0
        );

        return [
            { name: "Present", value: present },
            { name: "On Leave", value: onLeave }
        ];
    }, [attendanceSummary]);

    const hasDepartmentData = departmentData.length > 0;
    const hasWorkModeData = workModeData.length > 0;
    const hasAttendanceData = attendanceData.some(
        (item) => item.value > 0
    );

    return (
        <section className="dashboard-charts-section">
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

                {/* Department distribution */}
                <article className="dashboard-chart-card">
                    <div className="dashboard-chart-card-heading">
                        <div>
                            <h3>Department Distribution</h3>
                            <p>Employees in each department</p>
                        </div>
                    </div>

                    {hasDepartmentData ? (
                        <div className="dashboard-chart-area">
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={departmentData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="45%"
                                        innerRadius={58}
                                        outerRadius={88}
                                        paddingAngle={3}
                                    >
                                        {departmentData.map((entry, index) => (
                                            <Cell
                                                key={entry.name}
                                                fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}
                                    </Pie>

                                    <Tooltip />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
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

                {/* Work mode */}
                <article className="dashboard-chart-card">
                    <div className="dashboard-chart-card-heading">
                        <div>
                            <h3>Work Mode</h3>
                            <p>Employee workplace distribution</p>
                        </div>
                    </div>

                    {hasWorkModeData ? (
                        <div className="dashboard-chart-area">
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart
                                    data={workModeData}
                                    margin={{
                                        top: 12,
                                        right: 12,
                                        left: -18,
                                        bottom: 5
                                    }}
                                >
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                    />
                                    <XAxis
                                        dataKey="name"
                                        tick={{ fontSize: 11 }}
                                    />
                                    <YAxis
                                        allowDecimals={false}
                                        tick={{ fontSize: 11 }}
                                    />
                                    <Tooltip />
                                    <Bar
                                        dataKey="value"
                                        name="Employees"
                                        fill="#3978d5"
                                        radius={[7, 7, 0, 0]}
                                        barSize={42}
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

                {/* Attendance */}
                <article className="dashboard-chart-card dashboard-attendance-card">
                    <div className="dashboard-chart-card-heading">
                        <div>
                            <h3>Attendance Overview</h3>
                            <p>Present employees and employees on leave</p>
                        </div>
                    </div>

                    {hasAttendanceData ? (
                        <div className="dashboard-chart-area">
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={attendanceData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="45%"
                                        innerRadius={58}
                                        outerRadius={88}
                                        paddingAngle={4}
                                    >
                                        <Cell fill="#16a085" />
                                        <Cell fill="#e5a13c" />
                                    </Pie>

                                    <Tooltip />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="dashboard-chart-empty">
                            <span className="dashboard-chart-empty-icon">
                                <i className="chart-empty-dot" />
                            </span>
                            <strong>Attendance data unavailable</strong>
                            <p>
                                Connect the attendance API to display
                                present and on-leave statistics.
                            </p>
                        </div>
                    )}
                </article>

            </div>
        </section>
    );
}

export default DashboardCharts;