
import { useMemo, useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function BrandPaymentsBilling() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showInvoiceModal, setShowInvoiceModal] = useState(null);
    const [paymentMethods, setPaymentMethods] = useState([
        {
            id: 1,
            name: "HDFC Bank",
            type: "Bank Account",
            details: "**** **** **** 4582",
            icon: "fas fa-university",
            primary: true
        },
        {
            id: 2,
            name: "UPI",
            type: "UPI ID",
            details: "saanjhikalam@okhdfcbank",
            icon: "fas fa-mobile-alt",
            primary: false
        },
        {
            id: 3,
            name: "Visa Card",
            type: "Credit Card",
            details: "**** **** **** 4521",
            icon: "fab fa-cc-visa",
            primary: false
        }
    ]);

    const [transactions, setTransactions] = useState([
        {
            id: 1,
            invoice: "AAK-INV-2026-001",
            description: "Summer Fashion Campaign",
            creator: "Ananya Sharma",
            date: "20 Dec 2026",
            amount: 12000,
            method: "HDFC Bank",
            status: "Paid",
            type: "Campaign Payment"
        },
        {
            id: 2,
            invoice: "AAK-INV-2026-002",
            description: "Product Launch Promotion",
            creator: "Rahul Verma",
            date: "18 Dec 2026",
            amount: 18000,
            method: "UPI",
            status: "Pending",
            type: "Campaign Payment"
        },
        {
            id: 3,
            invoice: "AAK-INV-2026-003",
            description: "Beauty & Lifestyle Promotion",
            creator: "Priya Kapoor",
            date: "15 Dec 2026",
            amount: 15000,
            method: "Visa Card",
            status: "Paid",
            type: "Campaign Payment"
        },
        {
            id: 4,
            invoice: "AAK-INV-2026-004",
            description: "Aakivo Premium Subscription",
            creator: "Aakivo",
            date: "10 Dec 2026",
            amount: 2999,
            method: "HDFC Bank",
            status: "Paid",
            type: "Subscription"
        },
        {
            id: 5,
            invoice: "AAK-INV-2026-005",
            description: "Winter Collection Campaign",
            creator: "Simran Kaur",
            date: "08 Dec 2026",
            amount: 8500,
            method: "UPI",
            status: "Failed",
            type: "Campaign Payment"
        },
        {
            id: 6,
            invoice: "AAK-INV-2026-006",
            description: "Fitness Product Promotion",
            creator: "Rohan Mehta",
            date: "05 Dec 2026",
            amount: 10000,
            method: "HDFC Bank",
            status: "Paid",
            type: "Campaign Payment"
        }
    ]);

    const formatPrice = (amount) =>
        `₹${Number(amount).toLocaleString("en-IN")}`;

    const totalSpent = transactions
        .filter(item => item.status === "Paid")
        .reduce((total, item) => total + item.amount, 0);

    const outstanding = transactions
        .filter(item => item.status === "Pending")
        .reduce((total, item) => total + item.amount, 0);

    const pendingCount = transactions.filter(
        item => item.status === "Pending"
    ).length;

    const filteredTransactions = useMemo(() => {
        return transactions.filter(item => {
            const matchesSearch =
                item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.invoice.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.creator.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesFilter =
                activeFilter === "All" || item.status === activeFilter;

            return matchesSearch && matchesFilter;
        });
    }, [transactions, searchTerm, activeFilter]);

    const handlePayment = (transaction) => {
        if (!window.confirm(
            `Confirm payment of ${formatPrice(transaction.amount)} for ${transaction.description}?`
        )) return;

        setTransactions(previous =>
            previous.map(item =>
                item.id === transaction.id
                    ? { ...item, status: "Paid" }
                    : item
            )
        );

        setSelectedTransaction(null);
        setShowInvoiceModal(null);
        alert("Payment marked as completed successfully.");
    };

    const handleDownloadInvoice = (transaction) => {
        setShowInvoiceModal(transaction);
    };

    const handlePrintInvoice = () => {
        window.print();
    };

    const handleSetPrimary = (id) => {
        setPaymentMethods(previous =>
            previous.map(method => ({
                ...method,
                primary: method.id === id
            }))
        );
    };

    const handleRemoveMethod = (id) => {
        if (paymentMethods.length === 1) {
            alert("You must keep at least one payment method.");
            return;
        }

        if (!window.confirm("Are you sure you want to remove this payment method?")) {
            return;
        }

        setPaymentMethods(previous => {
            const updated = previous.filter(method => method.id !== id);

            if (!updated.some(method => method.primary)) {
                updated[0].primary = true;
            }

            return [...updated];
        });
    };

    const getStatusClass = (status) => {
        return status.toLowerCase();
    };

    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />

                <section className="brand-billing-section">

                    <div className="brand-billing-container">

                        {/* Page Heading */}
                        <div className="brand-billing-heading creator-profile-heading">

                            <div>
                                <h2>Payments & Billing</h2>
                                <p>
                                    Manage your payments, track transactions,
                                    download invoices and monitor outstanding balances.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => window.print()}
                            >
                                <i className="fas fa-download"></i>
                                Download Statement
                            </button>

                        </div>

                        {/* Financial Overview */}
                        <div className="brand-billing-stats">

                            <div className="brand-billing-stat-card">

                                <div className="brand-billing-stat-top">
                                    <div className="brand-billing-stat-icon purple">
                                        <i className="fas fa-wallet"></i>
                                    </div>
                                    <span className="brand-billing-stat-label">
                                        Lifetime
                                    </span>
                                </div>

                                <p>Total Amount Spent</p>
                                <h3>{formatPrice(totalSpent)}</h3>
                                <span>Successfully paid transactions</span>

                            </div>

                            <div className="brand-billing-stat-card">

                                <div className="brand-billing-stat-top">
                                    <div className="brand-billing-stat-icon orange">
                                        <i className="fas fa-clock"></i>
                                    </div>
                                    <span className="brand-billing-stat-label">
                                        Due
                                    </span>
                                </div>

                                <p>Outstanding Balance</p>
                                <h3>{formatPrice(outstanding)}</h3>
                                <span>{pendingCount} pending payments</span>

                            </div>

                            <div className="brand-billing-stat-card">

                                <div className="brand-billing-stat-top">
                                    <div className="brand-billing-stat-icon green">
                                        <i className="fas fa-check-circle"></i>
                                    </div>
                                </div>

                                <p>Completed Payments</p>
                                <h3>
                                    {transactions.filter(
                                        item => item.status === "Paid"
                                    ).length.toString().padStart(2, "0")}
                                </h3>
                                <span>Successful transactions</span>

                            </div>

                            <div className="brand-billing-stat-card">

                                <div className="brand-billing-stat-top">
                                    <div className="brand-billing-stat-icon blue">
                                        <i className="fas fa-file-invoice"></i>
                                    </div>
                                </div>

                                <p>Total Transactions</p>
                                <h3>
                                    {transactions.length.toString().padStart(2, "0")}
                                </h3>
                                <span>All recorded transactions</span>

                            </div>

                        </div>

                        {/* Outstanding Balance */}
                        <div className="brand-billing-outstanding">

                            <div className="brand-billing-outstanding-left">

                                <div className="brand-billing-outstanding-icon">
                                    <i className="fas fa-exclamation-circle"></i>
                                </div>

                                <div>
                                    <h3>Outstanding Payments</h3>
                                    <p>
                                        Review and complete your pending campaign payments.
                                    </p>
                                </div>

                            </div>

                            <div className="brand-billing-outstanding-right">

                                <h3>{formatPrice(outstanding)}</h3>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    disabled={outstanding === 0}
                                    onClick={() => {
                                        const pending = transactions.filter(
                                            item => item.status === "Pending"
                                        );

                                        if (pending.length === 1) {
                                            handlePayment(pending[0]);
                                        } else if (pending.length > 1) {
                                            setActiveFilter("Pending");
                                            document.getElementById(
                                                "brand-billing-transactions"
                                            )?.scrollIntoView({
                                                behavior: "smooth"
                                            });
                                        }
                                    }}
                                >
                                    Review Payments
                                    <i className="fas fa-arrow-right"></i>
                                </button>

                            </div>

                        </div>

                        {/* Transaction History */}
                        <div
                            className="brand-billing-transactions-card"
                            id="brand-billing-transactions"
                        >

                            <div className="brand-billing-card-heading">

                                <div>
                                    <h3>Transaction History</h3>
                                    <p>
                                        View and manage all your payment records.
                                    </p>
                                </div>

                                <span>
                                    {filteredTransactions.length} Transactions
                                </span>

                            </div>

                            {/* Toolbar */}
                            <div className="brand-billing-toolbar">

                                <div className="brand-billing-search">

                                    <i className="fas fa-search"></i>

                                    <input
                                        type="text"
                                        placeholder="Search by campaign or invoice..."
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                    />

                                    {searchTerm && (
                                        <button
                                            type="button"
                                            onClick={() => setSearchTerm("")}
                                        >
                                            <i className="fas fa-times"></i>
                                        </button>
                                    )}

                                </div>

                                <div className="brand-billing-filters">

                                    {["All", "Paid", "Pending", "Failed"].map(
                                        filter => (
                                            <button
                                                key={filter}
                                                type="button"
                                                className={
                                                    activeFilter === filter
                                                        ? "active"
                                                        : ""
                                                }
                                                onClick={() =>
                                                    setActiveFilter(filter)
                                                }
                                            >
                                                {filter}
                                            </button>
                                        )
                                    )}

                                </div>

                            </div>

                            {/* Transactions Table */}
                            <div className="brand-billing-table-wrapper">

                                <table className="brand-billing-table">

                                    <thead>
                                        <tr>
                                            <th>Transaction</th>
                                            <th>Invoice ID</th>
                                            <th>Date</th>
                                            <th>Payment Method</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {filteredTransactions.map(item => (

                                            <tr key={item.id}>

                                                <td>
                                                    <div className="brand-billing-transaction-info">

                                                        <div className="brand-billing-transaction-icon">
                                                            <i className={
                                                                item.type === "Subscription"
                                                                    ? "fas fa-crown"
                                                                    : "fas fa-bullhorn"
                                                            }></i>
                                                        </div>

                                                        <div>
                                                            <strong>{item.description}</strong>
                                                            <span>{item.creator}</span>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="brand-billing-invoice-id">
                                                        {item.invoice}
                                                    </span>
                                                </td>

                                                <td>{item.date}</td>

                                                <td>
                                                    <span className="brand-billing-method">
                                                        <i className="fas fa-credit-card"></i>
                                                        {item.method}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong className="brand-billing-amount">
                                                        {formatPrice(item.amount)}
                                                    </strong>
                                                </td>

                                                <td>
                                                    <span className={`brand-billing-status ${getStatusClass(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="brand-billing-actions">

                                                        <button
                                                            type="button"
                                                            title="View Transaction"
                                                            onClick={() =>
                                                                setSelectedTransaction(item)
                                                            }
                                                        >
                                                            <i className="fas fa-eye"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            title="Download Invoice"
                                                            onClick={() =>
                                                                handleDownloadInvoice(item)
                                                            }
                                                        >
                                                            <i className="fas fa-file-download"></i>
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                                {filteredTransactions.length === 0 && (
                                    <div className="brand-billing-empty">
                                        <i className="fas fa-receipt"></i>
                                        <h4>No transactions found</h4>
                                        <p>
                                            Try changing your search or status filter.
                                        </p>
                                    </div>
                                )}

                            </div>

                            <div className="brand-billing-table-footer">
                                Showing {filteredTransactions.length} of {transactions.length} transactions
                            </div>

                        </div>

                        {/* Payment Methods */}
                        <div className="brand-billing-payment-card">

                            <div className="brand-billing-card-heading">

                                <div>
                                    <h3>Payment Methods</h3>
                                    <p>
                                        Manage your saved payment methods.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="brand-billing-add-method"
                                    onClick={() => setShowPaymentModal(true)}
                                >
                                    <i className="fas fa-plus"></i>
                                    Add Payment Method
                                </button>

                            </div>

                            <div className="brand-billing-payment-list">

                                {paymentMethods.map(method => (

                                    <div
                                        className="brand-billing-payment-item"
                                        key={method.id}
                                    >

                                        <div className="brand-billing-payment-icon">
                                            <i className={method.icon}></i>
                                        </div>

                                        <div className="brand-billing-payment-info">
                                            <strong>{method.name}</strong>
                                            <span>{method.type} • {method.details}</span>
                                        </div>

                                        {method.primary && (
                                            <span className="brand-billing-primary">
                                                Primary
                                            </span>
                                        )}

                                        {!method.primary && (
                                            <button
                                                type="button"
                                                className="brand-billing-make-primary"
                                                onClick={() =>
                                                    handleSetPrimary(method.id)
                                                }
                                            >
                                                Make Primary
                                            </button>
                                        )}

                                        <button
                                            type="button"
                                            className="brand-billing-remove"
                                            title="Remove payment method"
                                            onClick={() =>
                                                handleRemoveMethod(method.id)
                                            }
                                        >
                                            <i className="fas fa-trash-alt"></i>
                                        </button>

                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* Billing Information */}
                        <div className="brand-billing-info-card">

                            <div className="brand-billing-card-heading">
                                <div>
                                    <h3>Billing Information</h3>
                                    <p>
                                        Business details used for your billing records.
                                    </p>
                                </div>
                            </div>

                            <div className="brand-billing-info-grid">

                                <div>
                                    <span>Business Name</span>
                                    <strong>Saanjhi Kalam</strong>
                                </div>

                                <div>
                                    <span>Account Type</span>
                                    <strong>Brand Account</strong>
                                </div>

                                <div>
                                    <span>Billing Email</span>
                                    <strong>info@saanjhikalam.com</strong>
                                </div>

                                <div>
                                    <span>Billing Country</span>
                                    <strong>India</strong>
                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* Transaction Details Modal */}
                {selectedTransaction && (

                    <div
                        className="brand-billing-modal-overlay"
                        onClick={() => setSelectedTransaction(null)}
                    >

                        <div
                            className="brand-billing-modal"
                            onClick={e => e.stopPropagation()}
                        >

                            <div className="brand-billing-modal-header">
                                <div>
                                    <span>TRANSACTION DETAILS</span>
                                    <h3>{selectedTransaction.description}</h3>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedTransaction(null)}
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>

                            <div className="brand-billing-modal-amount">
                                <span>Transaction Amount</span>
                                <h2>{formatPrice(selectedTransaction.amount)}</h2>
                                <span className={`brand-billing-status ${getStatusClass(selectedTransaction.status)}`}>
                                    {selectedTransaction.status}
                                </span>
                            </div>

                            <div className="brand-billing-modal-grid">

                                <div>
                                    <span>Invoice ID</span>
                                    <strong>{selectedTransaction.invoice}</strong>
                                </div>

                                <div>
                                    <span>Transaction Date</span>
                                    <strong>{selectedTransaction.date}</strong>
                                </div>

                                <div>
                                    <span>Creator / Recipient</span>
                                    <strong>{selectedTransaction.creator}</strong>
                                </div>

                                <div>
                                    <span>Payment Method</span>
                                    <strong>{selectedTransaction.method}</strong>
                                </div>

                                <div>
                                    <span>Transaction Type</span>
                                    <strong>{selectedTransaction.type}</strong>
                                </div>

                            </div>

                            <div className="brand-billing-modal-footer">

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => setSelectedTransaction(null)}
                                >
                                    Close
                                </button>

                                {selectedTransaction.status === "Pending" && (
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={() =>
                                            handlePayment(selectedTransaction)
                                        }
                                    >
                                        Pay Now
                                        <i className="fas fa-arrow-right"></i>
                                    </button>
                                )}

                            </div>

                        </div>

                    </div>

                )}

                {/* Invoice Modal */}
                {showInvoiceModal && (

                    <div
                        className="brand-billing-modal-overlay"
                        onClick={() => setShowInvoiceModal(null)}
                    >

                        <div
                            className="brand-billing-invoice-modal"
                            onClick={e => e.stopPropagation()}
                        >

                            <div className="brand-billing-invoice-heading">
                                <div>
                                    <span>AAKIVO</span>
                                    <h2>Payment Invoice</h2>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowInvoiceModal(null)}
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>

                            <div className="brand-billing-invoice-number">
                                <div>
                                    <span>Invoice Number</span>
                                    <strong>{showInvoiceModal.invoice}</strong>
                                </div>

                                <div>
                                    <span>Invoice Date</span>
                                    <strong>{showInvoiceModal.date}</strong>
                                </div>
                            </div>

                            <div className="brand-billing-invoice-details">

                                <div>
                                    <span>Billed To</span>
                                    <strong>Saanjhi Kalam</strong>
                                    <p>Brand Account, India</p>
                                </div>

                                <div>
                                    <span>Payment For</span>
                                    <strong>{showInvoiceModal.description}</strong>
                                    <p>Recipient: {showInvoiceModal.creator}</p>
                                </div>

                            </div>

                            <div className="brand-billing-invoice-total">
                                <span>Total Amount</span>
                                <h2>{formatPrice(showInvoiceModal.amount)}</h2>
                            </div>

                            <div className="brand-billing-invoice-status">
                                <span>Payment Status</span>
                                <strong>{showInvoiceModal.status}</strong>
                            </div>

                            <div className="brand-billing-invoice-actions">

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => setShowInvoiceModal(null)}
                                >
                                    Close
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handlePrintInvoice}
                                >
                                    <i className="fas fa-download"></i>
                                    Print / Save Invoice
                                </button>

                            </div>

                        </div>

                    </div>

                )}

                {/* Add Payment Method Modal */}
                {showPaymentModal && (

                    <div
                        className="brand-billing-modal-overlay"
                        onClick={() => setShowPaymentModal(false)}
                    >

                        <div
                            className="brand-billing-modal"
                            onClick={e => e.stopPropagation()}
                        >

                            <div className="brand-billing-modal-header">
                                <div>
                                    <span>PAYMENT SETTINGS</span>
                                    <h3>Add Payment Method</h3>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowPaymentModal(false)}
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>

                            <form
                                className="brand-billing-add-form"
                                onSubmit={e => {
                                    e.preventDefault();

                                    const formData = new FormData(e.currentTarget);
                                    const type = formData.get("type");
                                    const details = formData.get("details");

                                    const newMethod = {
                                        id: Date.now(),
                                        name: type === "UPI" ? "UPI Account" :
                                            type === "Bank Account" ? "Bank Account" : "Card",
                                        type,
                                        details,
                                        icon: type === "UPI"
                                            ? "fas fa-mobile-alt"
                                            : type === "Bank Account"
                                                ? "fas fa-university"
                                                : "fas fa-credit-card",
                                        primary: paymentMethods.length === 0
                                    };

                                    setPaymentMethods(previous => [
                                        ...previous,
                                        newMethod
                                    ]);

                                    setShowPaymentModal(false);
                                    alert("Payment method added.");
                                }}
                            >

                                <label>Payment Method</label>

                                <select name="type" required>
                                    <option value="">Select method</option>
                                    <option value="Bank Account">Bank Account</option>
                                    <option value="UPI">UPI</option>
                                    <option value="Credit Card">Credit Card</option>
                                </select>

                                <label>Account Details</label>

                                <input
                                    type="text"
                                    name="details"
                                    placeholder="Enter account name or masked details"
                                    required
                                />

                                <p className="brand-billing-security-note">
                                    <i className="fas fa-shield-alt"></i>
                                    This is a frontend demonstration. Do not enter real banking credentials or card details.
                                </p>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    Add Payment Method
                                    <i className="fas fa-arrow-right"></i>
                                </button>

                            </form>

                        </div>

                    </div>

                )}

            </main>

        </div>
    );
}

export default BrandPaymentsBilling;
