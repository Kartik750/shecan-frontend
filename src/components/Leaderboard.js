import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Leaderboard = () => {
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    const fetchLeaderboard = async () => {
        try {
            const response = await axios.get('/api/leaderboard');
            setLeaderboard(response.data);
        } catch (error) {
            console.error('Error fetching leaderboard:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    };

    const getRankClass = (rank) => {
        if (rank === 1) return 'rank-1';
        if (rank === 2) return 'rank-2';
        if (rank === 3) return 'rank-3';
        return '';
    };

    const getRankEmoji = (rank) => {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return `#${rank}`;
    };

    if (loading) {
        return (
            <div className="container">
                <div className="card">
                    <p>Loading leaderboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="card">
                <h2>🏆 Leaderboard</h2>
                <p>See how all interns are performing in their fundraising efforts!</p>
            </div>

            <div className="card">
                <h3>Top Fundraisers</h3>

                {leaderboard.length > 0 ? (
                    <>
                        {/* Top 3 Podium Display */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                            gap: '20px',
                            marginBottom: '30px'
                        }}>
                            {leaderboard.slice(0, 3).map((user) => (
                                <div
                                    key={user.rank}
                                    style={{
                                        background: user.rank === 1 ? 'linear-gradient(135deg, #ffd700, #ffed4e)' :
                                            user.rank === 2 ? 'linear-gradient(135deg, #c0c0c0, #e8e8e8)' :
                                                'linear-gradient(135deg, #cd7f32, #daa520)',
                                        color: user.rank <= 3 ? '#333' : 'white',
                                        padding: '20px',
                                        borderRadius: '12px',
                                        textAlign: 'center',
                                        border: '2px solid',
                                        borderColor: user.rank === 1 ? '#ffd700' :
                                            user.rank === 2 ? '#c0c0c0' :
                                                '#cd7f32'
                                    }}
                                >
                                    <div style={{ fontSize: '2em', marginBottom: '10px' }}>
                                        {getRankEmoji(user.rank)}
                                    </div>
                                    <h4 style={{ margin: '0 0 10px 0' }}>{user.name}</h4>
                                    <p style={{ margin: '0 0 5px 0', fontSize: '18px', fontWeight: 'bold' }}>
                                        {formatCurrency(user.donationsRaised)}
                                    </p>
                                    <p style={{ margin: 0, fontSize: '14px', opacity: 0.8 }}>
                                        Code: {user.referralCode}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Full Leaderboard Table */}
                        <table className="leaderboard-table">
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Name</th>
                                    <th>Donations Raised</th>
                                    <th>Referral Code</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaderboard.map((user) => (
                                    <tr key={user.rank} className={getRankClass(user.rank)}>
                                        <td>
                                            <strong>{getRankEmoji(user.rank)}</strong>
                                        </td>
                                        <td>{user.name}</td>
                                        <td>{formatCurrency(user.donationsRaised)}</td>
                                        <td>
                                            <code style={{
                                                background: '#f8f9fa',
                                                padding: '4px 8px',
                                                borderRadius: '4px',
                                                fontSize: '14px'
                                            }}>
                                                {user.referralCode}
                                            </code>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                ) : (
                    <p>No leaderboard data available.</p>
                )}
            </div>

            <div className="card">
                <h3>📊 Leaderboard Stats</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px'
                }}>
                    <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#007bff' }}>Total Participants</h4>
                        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
                            {leaderboard.length}
                        </p>
                    </div>
                    <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#28a745' }}>Total Raised</h4>
                        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
                            {formatCurrency(leaderboard.reduce((sum, user) => sum + user.donationsRaised, 0))}
                        </p>
                    </div>
                    <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#ffc107' }}>Average</h4>
                        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
                            {leaderboard.length > 0 ?
                                formatCurrency(leaderboard.reduce((sum, user) => sum + user.donationsRaised, 0) / leaderboard.length) :
                                '$0'
                            }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
