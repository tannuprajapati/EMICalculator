import React, { useState } from "react";
import calculateEMI from "../utils/calculateEMI";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";


function EmiCalculator() {

    const [fieldErrors, setFieldErrors] = useState({});
    const [amount, setAmount] = useState("");
    const [interest, setInterest] = useState("");
    const [tenure, setTenure] = useState("");

    const [result, setResult] = useState(null);



    // Calculate EMI
    const handleCalculate = () => {
        const principal = Number(amount);
        const rate = Number(interest);
        const months = Number(tenure);

        const errors = {};

        // Required field validation
        if (amount.trim() === "") {
            errors.amount = "Loan amount is required.";
        } else if (!Number.isFinite(principal) || principal <= 0) {
            errors.amount = "Enter a valid loan amount.";
        } else if (principal > 100000000) {
            errors.amount = "Maximum loan amount is ₹10 crore.";
        }

        if (interest.trim() === "") {
            errors.interest = "Interest rate is required.";
        } else if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
            errors.interest = "Enter a rate between 0% and 100%.";
        }

        if (tenure.trim() === "") {
            errors.tenure = "Loan tenure is required.";
        } else if (!Number.isFinite(months) || !Number.isInteger(months) || months < 1 || months > 600) {
            errors.tenure = "Enter whole months between 1 and 600.";
        }

        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            setResult(null);
            return;
        }

        const emi = calculateEMI(principal, rate, months);

        if (!Number.isFinite(emi)) {
            setResult(null);
            return;
        }

        const totalPayment = emi * months;
        const totalInterest = totalPayment - principal;

        setResult({
            emi,
            totalInterest,
            totalPayment
        });
    };

    // Format currency in Indian Rupees
    const formatCurrency = (value) => {
        return value.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    const handleReset = () => {
        setAmount("");
        setInterest("");
        setTenure("");
        setResult(null);
        setFieldErrors({});
    };

    const chartData = result
        ? [
            {
                name: "Principal Amount",
                value: Number(amount)
            },
            {
                name: "Total Interest",
                value: result.totalInterest
            }
        ]
        : [];

    const COLORS = ["#2563eb", "#f59e0b"];

    return (
        <div className="app-container">
            <div className="calculator-card">

                {/* Header */}
                <div className="header">
                    <h1>Loan EMI Calculator</h1>
                    <p>
                        Calculate your monthly loan payments easily.
                    </p>
                </div>

                {/* Input Form */}
                <div className="form-group">

                    <label htmlFor="amount">Loan Amount (₹)</label>

                    <input
                        id="amount"
                        type="number"
                        className={fieldErrors.amount ? "input-error" : ""}
                        placeholder="Enter loan amount"
                        value={amount}
                        onChange={(e) => {
                            setAmount(e.target.value);
                            setFieldErrors(prev => ({ ...prev, amount: "" }));
                            setResult(null);
                        }}
                    />

                    {fieldErrors.amount && (
                        <span className="field-error">{fieldErrors.amount}</span>
                    )}

                    <label htmlFor="interest">
                        Annual Interest Rate (%)
                    </label>

                    <input
                        id="interest"
                        className={fieldErrors.interest ? "input-error" : ""}
                        type="number"
                        placeholder="Enter interest rate"
                        value={interest}
                        onChange={(e) => {
                            setInterest(e.target.value);
                            setFieldErrors(prev => ({ ...prev, interest: "" }));
                            setResult(null);
                        }}
                    />

                    {fieldErrors.interest && (
                        <span className="field-error">{fieldErrors.interest}</span>
                    )}

                    <label htmlFor="tenure">
                        Loan Tenure (Months)
                    </label>

                    <input
                        id="tenure"
                        className={fieldErrors.tenure ? "input-error" : ""}
                        type="number"
                        placeholder="Enter tenure"
                        value={tenure}
                        onChange={(e) => {
                            setTenure(e.target.value);
                            setFieldErrors(prev => ({ ...prev, tenure: "" }));
                            setResult(null);
                        }}
                    />

                    {fieldErrors.tenure && (
                        <span className="field-error">{fieldErrors.tenure}</span>
                    )}

                    <div className="button-group">
                        <button
                            className="calculate-btn"
                            onClick={handleCalculate}
                        >
                            Calculate EMI <span>→</span>
                        </button>

                        <button
                            className="reset-btn"
                            type="button"
                            onClick={handleReset}
                        >
                            <span>↻</span> Reset
                        </button>
                    </div>

                </div>

                {/* Calculation Results */}

                {result && (
                    <div className="result-section" aria-live="polite">

                        <p className="result-label">Your Monthly EMI</p>

                        <h2>
                            ₹{formatCurrency(result.emi)}
                        </h2>

                        <div className="result-details">

                            <div className="result-row">
                                <span>Total Interest</span>
                                <strong>
                                    ₹{formatCurrency(result.totalInterest)}
                                </strong>
                            </div>

                            <div className="result-row">
                                <span>Total Payment</span>
                                <strong>
                                    ₹{formatCurrency(result.totalPayment)}
                                </strong>
                            </div>

                        </div>

                        <div className="chart-section">
                            <h3>Loan Breakdown</h3>

                            <ResponsiveContainer width="100%" height={280}>
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="45%"
                                        innerRadius={55}
                                        outerRadius={90}
                                        paddingAngle={4}
                                        dataKey="value"
                                        nameKey="name"
                                        label={({ percent }) =>
                                            `${(percent * 100).toFixed(1)}%`
                                        }
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={COLORS[index]}
                                            />
                                        ))}
                                    </Pie>

                                    <Tooltip
                                        formatter={(value) => [
                                            `₹${Number(value).toLocaleString("en-IN", {
                                                maximumFractionDigits: 2
                                            })}`,
                                            "Amount"
                                        ]}
                                    />

                                    <Legend verticalAlign="bottom" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <p className="result-note">
                            * This is an estimated EMI. Actual loan terms may vary.
                        </p>

                    </div>
                )}



            </div>
        </div>
    );
}

export default EmiCalculator;
