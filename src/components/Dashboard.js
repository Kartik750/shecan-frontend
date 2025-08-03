import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ user }) => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, [user]);

    const fetchDashboardData = async () => {
        try {
            const response = await axios.get(`/api/dashboard/${user.id}`);
            setDashboardData(response.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            // Use user data as fallback
            setDashboardData(user);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="container">
                <div className="card">
                    <p>Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (!dashboardData) {
        return (
            <div className="container">
                <div className="card">
                    <p>Error loading dashboard data.</p>
                </div>
            </div>
        );
    }

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Welcome back, {dashboardData.name}! 👋</h2>
                <p>Here's your impact summary</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>{formatCurrency(dashboardData.donationsRaised)}</h3>
                    <p>Total Donations Raised</p>
                </div>

                <div className="stat-card">
                    <h3>{dashboardData.referralCode}</h3>
                    <p>Your Referral Code</p>
                </div>

                <div className="stat-card">
                    <h3>{dashboardData.rewards?.filter(r => r.unlocked).length || 0}</h3>
                    <p>Rewards Unlocked</p>
                </div>
            </div>

            <div className="card">
                <h3>Your Referral Code</h3>
                <div style={{
                    background: '#f8f9fa',
                    padding: '15px',
                    borderRadius: '8px',
                    fontFamily: 'monospace',
                    fontSize: '18px',
                    textAlign: 'center',
                    border: '2px dashed #007bff'
                }}>
                    {dashboardData.referralCode}
                </div>
                <p style={{ marginTop: '10px', textAlign: 'center', color: '#666' }}>
                    Share this code with others to track your referrals!
                </p>
            </div>

            <div className="card">
                <h3>Rewards & Unlockables</h3>
                <div className="rewards-grid">
                    {dashboardData.rewards?.map(reward => (
                        <div
                            key={reward.id}
                            className={`reward-card ${reward.unlocked ? 'unlocked' : 'locked'}`}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <h4 style={{ margin: 0 }}>{reward.name}</h4>
                                <span className={`reward-status ${reward.unlocked ? 'unlocked' : 'locked'}`}>
                                    {reward.unlocked ? 'Unlocked' : 'Locked'}
                                </span>
                            </div>
                            <p style={{ margin: 0, color: '#666' }}>{reward.description}</p>
                            {!reward.unlocked && (
                                <p style={{ margin: '10px 0 0 0', fontSize: '14px', color: '#dc3545' }}>
                                    🔒 Keep raising donations to unlock this reward!
                                </p>
                            )}
                            {reward.unlocked && (
                                <p style={{ margin: '10px 0 0 0', fontSize: '14px', color: '#28a745' }}>
                                    ✅ Congratulations! You've earned this reward.
                                </p>
                            )}
                        </div>
                    )) || (
                            <p>No rewards data available.</p>
                        )}
                </div>
            </div>

            <div className="card">
                <h3>Quick Stats</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#007bff' }}>Current Goal</h4>
                        <p style={{ margin: 0, fontSize: '18px' }}>$50,000</p>
                    </div>
                    <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#28a745' }}>Progress</h4>
                        <p style={{ margin: 0, fontSize: '18px' }}>
                            {Math.round((dashboardData.donationsRaised / 50000) * 100)}%
                        </p>
                    </div>
                    <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#ffc107' }}>Remaining</h4>
                        <p style={{ margin: 0, fontSize: '18px' }}>
                            {formatCurrency(50000 - dashboardData.donationsRaised)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
