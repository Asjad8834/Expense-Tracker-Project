import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser, getCurrentUser } from "../api/authApi";
import "../styles/Dashboard.css";

import { getSubscriptions } from "../api/subscriptionApi";
import { getExpenses } from "../api/expenseApi";

import ProfilePhoto from "../components/ProfilePhoto";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {

  // ================================
  // STATE
  // ================================

  const navigate = useNavigate();

  const [subscriptions, setSubscriptions] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const [user, setUser] = useState(null);

  const [loadingSubscriptions, setLoadingSubscriptions] = useState(true);
  const [loadingExpenses, setLoadingExpenses] = useState(true);


  // ================================
  // FETCH SUBSCRIPTIONS
  // ================================

  useEffect(() => {

    const fetchSubscriptions = async () => {

      try {

        const response = await getSubscriptions();

        console.log("Subscriptions from backend:", response);

        setSubscriptions(response.data || []);

      } catch (error) {

        console.log(
          "Failed to fetch subscriptions:",
          error.response?.data || error
        );

      } finally {

        setLoadingSubscriptions(false);

      }

    };

    fetchSubscriptions();

  }, []);

  // Fetcher Current Logged In user
  useEffect(() => {
  const fetchCurrentUser = async () => {
    try {
      const response = await getCurrentUser();

      console.log("Current user:", response);

      setUser(response.user);
    } catch (error) {
      console.log(
        "Failed to fetch current user:",
        error.response?.data || error
      );
    }
  };

  fetchCurrentUser();
}, []);


  // ================================
  // FETCH EXPENSES
  // ================================

  useEffect(() => {

    const fetchExpenses = async () => {

      try {

        const response = await getExpenses();

        console.log("Expenses from backend:", response);

        setExpenses(response.data || []);

      } catch (error) {

        console.log(
          "Failed to fetch expenses:",
          error.response?.data || error
        );

      } finally {

        setLoadingExpenses(false);

      }

    };

    fetchExpenses();

  }, []);


  // ================================
  // CALCULATE TOTAL AMOUNTS
  // ================================

  const totalSubscriptionAmount = subscriptions.reduce(
    (total, subscription) => {
      return total + Number(subscription.amount || 0);
    },
    0
  );


  const totalExpenseAmount = expenses.reduce(
    (total, expense) => {
      return total + Number(expense.amount || 0);
    },
    0
  );


  const totalSpending =
    totalSubscriptionAmount + totalExpenseAmount;


  // ================================
  // FINANCIAL CHART DATA
  // ================================

  const financialData = [
    {
      name: "Subscriptions",
      value: totalSubscriptionAmount,
    },
    {
      name: "Expenses",
      value: totalExpenseAmount,
    },
  ];


  // ================================
  // CHART COLORS
  // ================================

  const COLORS = [
    "#f59e0b",
    "#8b5cf6",
  ];


  // ================================
  // LOADING
  // ================================

  const loading =
    loadingSubscriptions || loadingExpenses;


  // ================================
  // FORMAT CURRENCY
  // ================================

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  //=================================
  // Log Out
  //================================
  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      console.log(
        "Logout failed:",
        error.response?.data || error
      );
    }
  };


  // ================================
  // RENDER
  // ================================

  return (

    <div className="dashboard-container">

      {/* ================================
          SIDEBAR
      ================================= */}

      <aside className="dashboard-sidebar">

        <div className="sidebar-logo">
          <h2>Spendly</h2>
        </div>

        <nav className="sidebar-nav">

          <button className="nav-item active">
            Dashboard
          </button>

          <button className="nav-item">
            Subscriptions
          </button>

          <button className="nav-item">
            Expenses
          </button>

          <button className="nav-item">
            Settings
          </button>

        </nav>

      </aside>


      {/* ================================
          MAIN AREA
      ================================= */}

      <main className="dashboard-main">


        {/* ================================
            TOPBAR
        ================================= */}

        <header className="dashboard-topbar">

          <div>

            <h1>
              Dashboard
            </h1>

            <p>
              Welcome back. Here's an overview of your finances.
            </p>

          </div>


          <div className="user-section">

            <span className="user-name">
                {user?.name}
            </span>

            <ProfilePhoto
                user={user}
                setUser={setUser}
            />

            <button
                className="logout-button"
                onClick={handleLogout}
            >
                Logout
            </button>

        </div>

        </header>


        {/* ================================
            DASHBOARD CONTENT
        ================================= */}

        <section className="dashboard-content">


          {/* ================================
              SUMMARY CARDS
          ================================= */}

          <div className="summary-cards">


            <div className="summary-card spending-card">

              <span className="card-label">
                Total Spending
              </span>

              <h2>
                {formatCurrency(totalSpending)}
              </h2>

              <p>
                Subscriptions + Expenses
              </p>

            </div>


            <div className="summary-card subscription-card">

              <span className="card-label">
                Active Subscriptions
              </span>

              <h2>
                {subscriptions.length}
              </h2>

              <p>
                Currently active
              </p>

            </div>


            <div className="summary-card upcoming-card">

              <span className="card-label">
                Total Expenses
              </span>

              <h2>
                {formatCurrency(totalExpenseAmount)}
              </h2>

              <p>
                {expenses.length} recorded expenses
              </p>

            </div>


            <div className="summary-card savings-card">

              <span className="card-label">
                Subscription Spending
              </span>

              <h2>
                {formatCurrency(totalSubscriptionAmount)}
              </h2>

              <p>
                Across all subscriptions
              </p>

            </div>

          </div>


          {/* ================================
              MAIN DASHBOARD GRID
          ================================= */}

          <div className="dashboard-grid">


            {/* ================================
                FINANCIAL CHART
            ================================= */}

            <div className="dashboard-card subscription-chart-card">

              <div className="card-header">

                <div>

                  <h2>
                    Spending Breakdown
                  </h2>

                  <p>
                    Subscriptions vs Expenses
                  </p>

                </div>


                <span className="total-subscriptions">
                  {formatCurrency(totalSpending)} Total
                </span>

              </div>


              <div className="chart-container">

                {loading ? (

                  <div className="chart-message">

                    <strong>
                      Loading spending data...
                    </strong>

                  </div>

                ) : totalSpending === 0 ? (

                  <div className="chart-message">

                    <strong>
                      No spending data yet
                    </strong>

                    <span>
                      Add a subscription or expense to see your spending breakdown.
                    </span>

                  </div>

                ) : (

                  <>

                    <ResponsiveContainer
                      width="100%"
                      height={280}
                    >

                      <PieChart>

                        <Pie
                          data={financialData}
                          cx="50%"
                          cy="50%"
                          innerRadius={75}
                          outerRadius={110}
                          paddingAngle={4}
                          dataKey="value"
                        >

                          {financialData.map(
                            (entry, index) => (

                              <Cell
                                key={`cell-${index}`}
                                fill={
                                  COLORS[index]
                                }
                              />

                            )
                          )}

                        </Pie>


                        <Tooltip
                          formatter={(value) =>
                            formatCurrency(Number(value))
                          }
                        />

                      </PieChart>

                    </ResponsiveContainer>


                    {/* Center of Donut */}

                    <div className="chart-center">

                      <span>
                        Total
                      </span>

                      <strong>
                        {formatCurrency(totalSpending)}
                      </strong>

                      <small>
                        Spending
                      </small>

                    </div>

                  </>

                )}

              </div>


              {/* ================================
                  CHART LEGEND
              ================================= */}

              {!loading &&
                totalSpending > 0 && (

                  <div className="chart-legend">

                    {financialData.map(
                      (item, index) => (

                        <div
                          className="legend-item"
                          key={item.name}
                        >

                          <span
                            className="legend-dot"
                            style={{
                              backgroundColor:
                                COLORS[index],
                            }}
                          ></span>


                          <span className="legend-name">
                            {item.name}
                          </span>


                          <span className="legend-value">
                            {formatCurrency(item.value)}
                          </span>

                        </div>

                      )
                    )}

                  </div>

                )}

            </div>


            {/* ================================
                RECENT EXPENSES
            ================================= */}

            <div className="dashboard-card recent-expenses-card">

              <div className="card-header">

                <div>

                  <h2>
                    Recent Expenses
                  </h2>

                  <p>
                    Your latest transactions
                  </p>

                </div>


                <button className="view-all-button">
                  View All
                </button>

              </div>


              <div className="expense-list">
                {loadingExpenses ? (
                  <div className="chart-message">
                    <strong>Loading expenses...</strong>
                  </div>
                ) : expenses.length === 0 ? (
                  <div className="chart-message">
                    <strong>No expenses yet</strong>
                    <span>Add an expense to see your recent transactions.</span>
                  </div>
                ) : (
                  expenses.slice(0, 4).map((expense, index) => {
                    const expenseName = expense.description || "Expense";

                    const iconClasses = [
                      "netflix",
                      "spotify",
                      "amazon",
                      "notion",
                    ];

                    const iconClass = iconClasses[index % iconClasses.length];

                    return (
                      <div className="expense-item" key={expense._id}>
                        <div className={`expense-icon ${iconClass}`}>
                          {expenseName.charAt(0).toUpperCase()}
                        </div>

                        <div className="expense-info">
                          <strong>{expenseName}</strong>
                          <span>{expense.category}</span>
                        </div>

                        <div className="expense-amount">
                          -₹{Number(expense.amount || 0).toLocaleString("en-IN")}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

            </div>

          </div>


          {/* ================================
              UPCOMING PAYMENTS
          ================================= */}

          <div className="dashboard-card upcoming-payments-card">

            <div className="card-header">

              <div>

                <h2>
                  Upcoming Payments
                </h2>

                <p>
                  Subscriptions renewing soon
                </p>

              </div>

            </div>


            <div className="upcoming-list">


              <div className="upcoming-item">

                <div className="upcoming-service">

                  <div className="service-icon netflix">
                    N
                  </div>

                  <div>

                    <strong>
                      Netflix
                    </strong>

                    <span>
                      Entertainment
                    </span>

                  </div>

                </div>


                <div className="payment-date">

                  <span>
                    Dec 3
                  </span>

                  <strong>
                    ₹649
                  </strong>

                </div>

              </div>


              <div className="upcoming-item">

                <div className="upcoming-service">

                  <div className="service-icon spotify">
                    S
                  </div>

                  <div>

                    <strong>
                      Spotify
                    </strong>

                    <span>
                      Entertainment
                    </span>

                  </div>

                </div>


                <div className="payment-date">

                  <span>
                    Dec 5
                  </span>

                  <strong>
                    ₹119
                  </strong>

                </div>

              </div>


              <div className="upcoming-item">

                <div className="upcoming-service">

                  <div className="service-icon notion">
                    N
                  </div>

                  <div>

                    <strong>
                      Notion
                    </strong>

                    <span>
                      Productivity
                    </span>

                  </div>

                </div>


                <div className="payment-date">

                  <span>
                    Dec 8
                  </span>

                  <strong>
                    ₹280
                  </strong>

                </div>

              </div>

            </div>

          </div>

        </section>

      </main>

    </div>

  );
}

export default Dashboard;
