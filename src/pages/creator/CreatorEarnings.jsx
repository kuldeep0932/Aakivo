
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

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function CreatorEarnings() {

    const [activePeriod, setActivePeriod] = useState("30D");
    const [withdrawAmount, setWithdrawAmount] = useState("");

    // Payment Method States
    const [paymentMethods, setPaymentMethods] = useState([
        {
            id: 1,
            icon: "fas fa-university",
            name: "Bank Account",
            details: "HDFC Bank •••• 4582",
            primary: true,
            accountHolder: "Kuldeep Singh",
            bankName: "HDFC Bank",
            accountNumber: "4582",
            ifsc: "HDFC0001234"
        },
        {
            id: 2,
            icon: "fas fa-mobile-alt",
            name: "UPI ID",
            details: "kuldeep@okhdfcbank",
            primary: false,
            upiId: "kuldeep@okhdfcbank"
        }
    ]);

    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentType, setPaymentType] = useState("bank");
    const [editingMethod, setEditingMethod] = useState(null);
    const [activeMenu, setActiveMenu] = useState(null);
    const [showTransactions, setShowTransactions] = useState(false);

    const [paymentForm, setPaymentForm] = useState({
        accountHolder: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        upiId: ""
    });

    const periods = ["7D", "30D", "90D", "1Y"];

    const earningsData = {
        "7D": [
            { date: "Mon", earnings: 2500 },
            { date: "Tue", earnings: 4200 },
            { date: "Wed", earnings: 3200 },
            { date: "Thu", earnings: 5800 },
            { date: "Fri", earnings: 4500 },
            { date: "Sat", earnings: 7200 },
            { date: "Sun", earnings: 6500 }
        ],
        "30D": [
            { date: "Nov 1", earnings: 4500 },
            { date: "Nov 5", earnings: 7500 },
            { date: "Nov 10", earnings: 6000 },
            { date: "Nov 15", earnings: 11000 },
            { date: "Nov 20", earnings: 8500 },
            { date: "Nov 25", earnings: 13500 },
            { date: "Nov 30", earnings: 16000 }
        ],
        "90D": [
            { date: "Sep", earnings: 18000 },
            { date: "Mid Sep", earnings: 25000 },
            { date: "Oct", earnings: 22000 },
            { date: "Mid Oct", earnings: 35000 },
            { date: "Nov", earnings: 42000 },
            { date: "Mid Nov", earnings: 48000 },
            { date: "End Nov", earnings: 55000 }
        ],
        "1Y": [
            { date: "Jan", earnings: 18000 },
            { date: "Mar", earnings: 25000 },
            { date: "May", earnings: 32000 },
            { date: "Jul", earnings: 28000 },
            { date: "Sep", earnings: 45000 },
            { date: "Nov", earnings: 55000 }
        ]
    };

    const transactions = [
        {
            id: 1,
            brand: "Glow Beauty",
            campaign: "Instagram Reel Promotion",
            date: "08 Dec 2026",
            amount: 8000,
            method: "UPI",
            status: "Completed",
            icon: "fab fa-instagram"
        },
        {
            id: 2,
            brand: "Urban Fashion",
            campaign: "Winter Collection",
            date: "06 Dec 2026",
            amount: 12000,
            method: "Bank Transfer",
            status: "Pending",
            icon: "fab fa-instagram"
        },
        {
            id: 3,
            brand: "TechZone India",
            campaign: "Product Review",
            date: "02 Dec 2026",
            amount: 15000,
            method: "UPI",
            status: "Completed",
            icon: "fab fa-youtube"
        },
        {
            id: 4,
            brand: "FitLife Nutrition",
            campaign: "Fitness Promotion",
            date: "28 Nov 2026",
            amount: 6500,
            method: "Bank Transfer",
            status: "Completed",
            icon: "fab fa-facebook-f"
        }
    ];

    const formatPrice = (amount) =>
        `₹${amount.toLocaleString("en-IN")}`;

    // Withdrawal
    const handleWithdraw = (e) => {
        e.preventDefault();

        if (!withdrawAmount || Number(withdrawAmount) <= 0) {
            alert("Please enter a valid withdrawal amount.");
            return;
        }

        if (Number(withdrawAmount) > 32500) {
            alert("Insufficient available balance.");
            return;
        }

        alert("Withdrawal request submitted successfully!");
        setWithdrawAmount("");
    };

    // Open Add Payment Modal
    const openAddPayment = () => {
        setEditingMethod(null);

        setPaymentForm({
            accountHolder: "",
            bankName: "",
            accountNumber: "",
            ifsc: "",
            upiId: ""
        });

        setPaymentType("bank");
        setShowPaymentModal(true);
        setActiveMenu(null);
    };

    // Open Edit Payment Modal
    const openEditPayment = (method) => {
        setEditingMethod(method);

        setPaymentType(
            method.name === "UPI ID" ? "upi" : "bank"
        );

        setPaymentForm({
            accountHolder: method.accountHolder || "",
            bankName: method.bankName || "",
            accountNumber: method.accountNumber || "",
            ifsc: method.ifsc || "",
            upiId: method.upiId || ""
        });

        setShowPaymentModal(true);
        setActiveMenu(null);
    };

    // Save Payment Method
    const handlePaymentSubmit = (e) => {
        e.preventDefault();

        let updatedMethod;

        if (paymentType === "bank") {

            updatedMethod = {
                id: editingMethod?.id || Date.now(),
                icon: "fas fa-university",
                name: "Bank Account",
                details: `${paymentForm.bankName} •••• ${paymentForm.accountNumber.slice(-4)}`,
                accountHolder: paymentForm.accountHolder,
                bankName: paymentForm.bankName,
                accountNumber: paymentForm.accountNumber,
                ifsc: paymentForm.ifsc,
                primary: editingMethod?.primary || paymentMethods.length === 0
            };

        } else {

            updatedMethod = {
                id: editingMethod?.id || Date.now(),
                icon: "fas fa-mobile-alt",
                name: "UPI ID",
                details: paymentForm.upiId,
                upiId: paymentForm.upiId,
                primary: editingMethod?.primary || paymentMethods.length === 0
            };
        }

        if (editingMethod) {

            setPaymentMethods((prev) =>
                prev.map((method) =>
                    method.id === editingMethod.id
                        ? updatedMethod
                        : method
                )
            );

        } else {

            setPaymentMethods((prev) => [
                ...prev,
                updatedMethod
            ]);
        }

        setShowPaymentModal(false);
        setEditingMethod(null);
    };

    // Set Primary Payment Method
    const setPrimaryPayment = (id) => {

        setPaymentMethods((prev) =>
            prev.map((method) => ({
                ...method,
                primary: method.id === id
            }))
        );

        setActiveMenu(null);
    };

    // Remove Payment Method
    const removePayment = (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to remove this payment method?"
        );

        if (!confirmed) return;

        setPaymentMethods((prev) => {
            const remaining = prev.filter(
                (method) => method.id !== id
            );

            if (remaining.length > 0 && !remaining.some((method) => method.primary)) {
                remaining[0].primary = true;
            }

            return remaining;
        });

        setActiveMenu(null);
    };

    return (
        <div className="dashboard-layout">

            <Sidebar role="creator" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
                />

                <section className="creator-earnings-section">

                    <div className="creator-earning-container">

                        {/* Page Heading */}
                        <div className="creator-earnings-heading creator-profile-heading">

                            <div>
                                <h2>My Earnings</h2>

                                <p>
                                    Track your income, manage payments and monitor your financial growth.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => window.print()}
                            >
                                <i className="fas fa-download"></i>
                                Download Report
                            </button>

                        </div>


                        {/* Earnings Summary */}
                        <div className="creator-earnings-stats">

                            <div className="creator-earnings-stat-card">
                                <div className="creator-earnings-stat-top">
                                    <div className="creator-earnings-stat-icon purple">
                                        <i className="fas fa-wallet"></i>
                                    </div>
                                    <span className="creator-earnings-growth">
                                        <i className="fas fa-arrow-up"></i> 12.5%
                                    </span>
                                </div>
                                <p>Total Earnings</p>
                                <h3>₹1,85,000</h3>
                                <span>Lifetime earnings</span>
                            </div>

                            <div className="creator-earnings-stat-card">
                                <div className="creator-earnings-stat-top">
                                    <div className="creator-earnings-stat-icon green">
                                        <i className="fas fa-money-bill-wave"></i>
                                    </div>
                                    <span className="creator-earnings-growth">
                                        <i className="fas fa-arrow-up"></i> 8.2%
                                    </span>
                                </div>
                                <p>Available Balance</p>
                                <h3>₹32,500</h3>
                                <span>Ready to withdraw</span>
                            </div>

                            <div className="creator-earnings-stat-card">
                                <div className="creator-earnings-stat-top">
                                    <div className="creator-earnings-stat-icon orange">
                                        <i className="fas fa-clock"></i>
                                    </div>
                                </div>
                                <p>Pending Payments</p>
                                <h3>₹18,000</h3>
                                <span>Awaiting payment</span>
                            </div>

                            <div className="creator-earnings-stat-card">
                                <div className="creator-earnings-stat-top">
                                    <div className="creator-earnings-stat-icon blue">
                                        <i className="fas fa-calendar-alt"></i>
                                    </div>
                                    <span className="creator-earnings-growth">
                                        <i className="fas fa-arrow-up"></i> 15.3%
                                    </span>
                                </div>
                                <p>This Month</p>
                                <h3>₹45,000</h3>
                                <span>December earnings</span>
                            </div>

                        </div>


                        {/* Chart and Withdrawal */}
                        <div className="creator-earnings-main-grid">

                            {/* Earnings Chart */}
                            <div className="creator-earnings-chart-card">

                                <div className="creator-earnings-card-header">

                                    <div>
                                        <h3>Earnings Overview</h3>
                                        <p>Track your earnings over time</p>
                                    </div>

                                    <div className="creator-earnings-periods">

                                        {periods.map((period) => (
                                            <button
                                                key={period}
                                                type="button"
                                                className={
                                                    activePeriod === period ? "active" : ""
                                                }
                                                onClick={() => setActivePeriod(period)}
                                            >
                                                {period}
                                            </button>
                                        ))}

                                    </div>

                                </div>

                                <div className="creator-earnings-chart">

                                    <ResponsiveContainer width="100%" height="100%">

                                        <AreaChart
                                            data={earningsData[activePeriod]}
                                            margin={{
                                                top: 15,
                                                right: 12,
                                                left: 5,
                                                bottom: 0
                                            }}
                                        >

                                            <defs>
                                                <linearGradient
                                                    id="creatorEarningsGradient"
                                                    x1="0"
                                                    y1="0"
                                                    x2="0"
                                                    y2="1"
                                                >
                                                    <stop
                                                        offset="0%"
                                                        stopColor="#8B20F5"
                                                        stopOpacity={0.22}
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
                                                vertical={false}
                                                stroke="#E7E3EF"
                                            />

                                            <XAxis
                                                dataKey="date"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: "#777184", fontSize: 12 }}
                                                dy={10}
                                            />

                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: "#777184", fontSize: 12 }}
                                                tickFormatter={(value) =>
                                                    `₹${value / 1000}k`
                                                }
                                            />

                                            <Tooltip
                                                formatter={(value) => [
                                                    formatPrice(value),
                                                    "Earnings"
                                                ]}
                                                contentStyle={{
                                                    borderRadius: "10px",
                                                    border: "1px solid #E7E3EF"
                                                }}
                                            />

                                            <Area
                                                type="monotone"
                                                dataKey="earnings"
                                                stroke="#8B20F5"
                                                strokeWidth={3}
                                                fill="url(#creatorEarningsGradient)"
                                                activeDot={{
                                                    r: 6,
                                                    stroke: "#8B20F5",
                                                    strokeWidth: 2,
                                                    fill: "#FFFFFF"
                                                }}
                                            />

                                        </AreaChart>

                                    </ResponsiveContainer>

                                </div>

                            </div>


                            {/* Withdraw Earnings */}
                            <div className="creator-earnings-withdraw-card">

                                <div className="creator-earnings-withdraw-icon">
                                    <i className="fas fa-wallet"></i>
                                </div>

                                <h3>Withdraw Earnings</h3>

                                <p>
                                    Transfer your available earnings directly
                                    to your preferred payment method.
                                </p>

                                <div className="creator-earnings-available">
                                    <span>Available Balance</span>
                                    <h2>₹32,500</h2>
                                </div>

                                <form onSubmit={handleWithdraw}>

                                    <label htmlFor="withdrawAmount">
                                        Withdrawal Amount
                                    </label>

                                    <div className="creator-earnings-input">
                                        <span>₹</span>
                                        <input
                                            id="withdrawAmount"
                                            type="number"
                                            min="1"
                                            max="32500"
                                            placeholder="Enter amount"
                                            value={withdrawAmount}
                                            onChange={(e) =>
                                                setWithdrawAmount(e.target.value)
                                            }
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary request_widraw_btn"
                                    >
                                        Request Withdrawal
                                        <i className="fas fa-arrow-right"></i>
                                    </button>

                                </form>

                                <small>
                                    <i className="fas fa-shield-alt"></i>
                                    Secure payments through Aakivo
                                </small>

                            </div>

                        </div>


                        {/* Recent Transactions */}
                        <div className="creator-earnings-transactions-card">

                            <div className="creator-earnings-card-header">

                                <div>
                                    <h3>Recent Transactions</h3>
                                    <p>Keep track of your latest payments</p>
                                </div>

                                <button
                                    type="button"
                                    className="creator-earnings-view-all"
                                    onClick={() => setShowTransactions(true)}
                                >
                                    View All
                                    <i className="fas fa-arrow-right"></i>
                                </button>

                            </div>

                            <div className="creator-earnings-table-wrapper">

                                <table className="creator-earnings-table">

                                    <thead>
                                        <tr>
                                            <th>Brand & Campaign</th>
                                            <th>Date</th>
                                            <th>Payment Method</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {transactions.map((item) => (
                                            <tr key={item.id}>

                                                <td>
                                                    <div className="creator-earnings-brand">

                                                        <div className="creator-earnings-brand-icon">
                                                            <i className={item.icon}></i>
                                                        </div>

                                                        <div>
                                                            <strong>{item.brand}</strong>
                                                            <span>{item.campaign}</span>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>{item.date}</td>

                                                <td>
                                                    <span className="creator-earnings-method">
                                                        <i className="fas fa-credit-card"></i>
                                                        {item.method}
                                                    </span>
                                                </td>

                                                <td className="creator-earnings-amount">
                                                    {formatPrice(item.amount)}
                                                </td>

                                                <td>
                                                    <span className={`creator-earnings-status ${item.status.toLowerCase()}`}>
                                                        {item.status}
                                                    </span>
                                                </td>

                                            </tr>
                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>


                        {/* Payment Methods */}
                        <div className="creator-earnings-payment-card">

                            <div className="creator-earnings-card-header">

                                <div>
                                    <h3>Payment Methods</h3>
                                    <p>Manage where you receive your earnings</p>
                                </div>

                                <button
                                    type="button"
                                    className="creator-earnings-add-payment"
                                    onClick={openAddPayment}
                                >
                                    <i className="fas fa-plus"></i>
                                    Add Method
                                </button>

                            </div>

                            <div className="creator-earnings-payment-list">

                                {paymentMethods.map((method) => (

                                    <div
                                        className="creator-earnings-payment-item"
                                        key={method.id}
                                    >

                                        <div className="creator-earnings-payment-icon">
                                            <i className={method.icon}></i>
                                        </div>

                                        <div className="creator-earnings-payment-info">
                                            <strong>{method.name}</strong>
                                            <span>{method.details}</span>
                                        </div>

                                        {method.primary && (
                                            <span className="creator-earnings-primary">
                                                Primary
                                            </span>
                                        )}

                                        <div className="creator-earnings-menu-wrapper">

                                            <button
                                                type="button"
                                                className="creator-earnings-payment-edit"
                                                aria-label={`Payment options for ${method.name}`}
                                                onClick={() =>
                                                    setActiveMenu(
                                                        activeMenu === method.id
                                                            ? null
                                                            : method.id
                                                    )
                                                }
                                            >
                                                <i className="fas fa-ellipsis-v"></i>
                                            </button>

                                            {activeMenu === method.id && (

                                                <div className="creator-earnings-payment-menu">

                                                    <button
                                                        type="button"
                                                        onClick={() => openEditPayment(method)}
                                                    >
                                                        <i className="fas fa-pen"></i>
                                                        Edit Details
                                                    </button>

                                                    {!method.primary && (
                                                        <button
                                                            type="button"
                                                            onClick={() => setPrimaryPayment(method.id)}
                                                        >
                                                            <i className="fas fa-star"></i>
                                                            Set as Primary
                                                        </button>
                                                    )}

                                                    <button
                                                        type="button"
                                                        className="delete"
                                                        onClick={() => removePayment(method.id)}
                                                    >
                                                        <i className="fas fa-trash-alt"></i>
                                                        Remove Method
                                                    </button>

                                                </div>

                                            )}

                                        </div>

                                    </div>

                                ))}

                                {paymentMethods.length === 0 && (
                                    <p>No payment methods added yet.</p>
                                )}

                            </div>

                        </div>

                    </div>

                </section>

            </main>


            {/* ADD / EDIT PAYMENT METHOD MODAL */}
            {showPaymentModal && (

                <div
                    className="creator-earnings-modal-overlay"
                    onClick={() => setShowPaymentModal(false)}
                >

                    <div
                        className="creator-earnings-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="creator-earnings-modal-header">

                            <div>
                                <h3>
                                    {editingMethod ? "Edit Payment Method" : "Add Payment Method"}
                                </h3>

                                <p>
                                    Manage your preferred payment details.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowPaymentModal(false)}
                            >
                                <i className="fas fa-times"></i>
                            </button>

                        </div>


                        {!editingMethod && (
                            <div className="creator-earnings-payment-tabs">

                                <button
                                    type="button"
                                    className={paymentType === "bank" ? "active" : ""}
                                    onClick={() => setPaymentType("bank")}
                                >
                                    <i className="fas fa-university"></i>
                                    Bank Account
                                </button>

                                <button
                                    type="button"
                                    className={paymentType === "upi" ? "active" : ""}
                                    onClick={() => setPaymentType("upi")}
                                >
                                    <i className="fas fa-mobile-alt"></i>
                                    UPI ID
                                </button>

                            </div>
                        )}


                        <form
                            className="creator-earnings-payment-form"
                            onSubmit={handlePaymentSubmit}
                        >

                            {paymentType === "bank" ? (

                                <>
                                    <div className="creator-earnings-form-group">
                                        <label>Account Holder Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter account holder name"
                                            value={paymentForm.accountHolder}
                                            onChange={(e) =>
                                                setPaymentForm({
                                                    ...paymentForm,
                                                    accountHolder: e.target.value
                                                })
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="creator-earnings-form-group">
                                        <label>Bank Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter bank name"
                                            value={paymentForm.bankName}
                                            onChange={(e) =>
                                                setPaymentForm({
                                                    ...paymentForm,
                                                    bankName: e.target.value
                                                })
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="creator-earnings-form-group">
                                        <label>Account Number</label>
                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="Enter account number"
                                            value={paymentForm.accountNumber}
                                            onChange={(e) =>
                                                setPaymentForm({
                                                    ...paymentForm,
                                                    accountNumber: e.target.value
                                                })
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="creator-earnings-form-group">
                                        <label>IFSC Code</label>
                                        <input
                                            type="text"
                                            placeholder="Enter IFSC code"
                                            value={paymentForm.ifsc}
                                            onChange={(e) =>
                                                setPaymentForm({
                                                    ...paymentForm,
                                                    ifsc: e.target.value.toUpperCase()
                                                })
                                            }
                                            required
                                        />
                                    </div>
                                </>

                            ) : (

                                <div className="creator-earnings-form-group">
                                    <label>UPI ID</label>
                                    <input
                                        type="text"
                                        placeholder="example@upi"
                                        value={paymentForm.upiId}
                                        onChange={(e) =>
                                            setPaymentForm({
                                                ...paymentForm,
                                                upiId: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </div>

                            )}

                            <div className="creator-earnings-modal-actions">

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => setShowPaymentModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    {editingMethod ? "Save Changes" : "Add Payment Method"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}


            {/* ALL TRANSACTIONS MODAL */}
            {showTransactions && (

                <div
                    className="creator-earnings-modal-overlay"
                    onClick={() => setShowTransactions(false)}
                >

                    <div
                        className="creator-earnings-modal creator-earnings-transactions-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="creator-earnings-modal-header">

                            <div>
                                <h3>All Transactions</h3>
                                <p>View your complete payment history.</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowTransactions(false)}
                            >
                                <i className="fas fa-times"></i>
                            </button>

                        </div>

                        <div className="creator-earnings-table-wrapper">

                            <table className="creator-earnings-table">

                                <thead>
                                    <tr>
                                        <th>Brand & Campaign</th>
                                        <th>Date</th>
                                        <th>Payment Method</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {transactions.map((item) => (
                                        <tr key={item.id}>

                                            <td>
                                                <div className="creator-earnings-brand">
                                                    <div className="creator-earnings-brand-icon">
                                                        <i className={item.icon}></i>
                                                    </div>

                                                    <div>
                                                        <strong>{item.brand}</strong>
                                                        <span>{item.campaign}</span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>{item.date}</td>

                                            <td>{item.method}</td>

                                            <td className="creator-earnings-amount">
                                                {formatPrice(item.amount)}
                                            </td>

                                            <td>
                                                <span className={`creator-earnings-status ${item.status.toLowerCase()}`}>
                                                    {item.status}
                                                </span>
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>

                        </div>

                        <div className="creator-earnings-modal-actions">
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => setShowTransactions(false)}
                            >
                                Close
                            </button>
                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default CreatorEarnings;
