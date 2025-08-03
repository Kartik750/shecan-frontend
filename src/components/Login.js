import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Login = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post('/api/login', {
                email: formData.email
            });

            if (response.data.success) {
                onLogin(response.data.user);
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Quick login buttons for demo
    const quickLogin = (email) => {
        setFormData({ ...formData, email });
        axios.post('/api/login', { email })
            .then(response => {
                if (response.data.success) {
                    onLogin(response.data.user);
                }
            })
            .catch(error => console.error('Quick login error:', error));
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '400px', margin: '50px auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Login</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email:</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password:</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="btn" disabled={loading} style={{ width: '100%' }}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
                </div>

                <div style={{ borderTop: '1px solid #ddd', paddingTop: '20px' }}>
                    <p style={{ textAlign: 'center', marginBottom: '10px', fontSize: '14px' }}>
                        Quick Demo Login:
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <button
                            className="btn btn-secondary"
                            onClick={() => quickLogin('john@example.com')}
                            style={{ width: '100%' }}
                        >
                            Login as John Doe
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={() => quickLogin('jane@example.com')}
                            style={{ width: '100%' }}
                        >
                            Login as Jane Smith
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={() => quickLogin('sarah@example.com')}
                            style={{ width: '100%' }}
                        >
                            Login as Sarah Wilson
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
