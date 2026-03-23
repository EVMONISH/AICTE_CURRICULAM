import React, { useEffect, useState } from 'react';
import { Shield, BookOpen, CheckCircle, XCircle, FileText, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user, isAuthenticated, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('curricula'); // 'curricula' or 'reviews'
    const [submissions, setSubmissions] = useState([]);
    const [allCurricula, setAllCurricula] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated || user?.role !== 'admin') {
                navigate('/admin/login');
            }
        }
    }, [isAuthenticated, user, authLoading, navigate]);

    useEffect(() => {
        const fetchData = async () => {
            if (user?.role !== 'admin') return; // Avoid fetching if not admin yet

            try {
                const [subsRes, currRes] = await Promise.all([
                    api.get('/submissions/admin/all'),
                    api.get('/curricula/all')
                ]);
                setSubmissions(subsRes.data);
                setAllCurricula(currRes.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch admin data", err);
                setLoading(false);
            }
        };

        if (isAuthenticated && user?.role === 'admin') {
            fetchData();
        }
    }, [isAuthenticated, user]);

    const handleUpdateStatus = async (id, status, feedback = '') => {
        try {
            const res = await api.put(`/submissions/${id}`, { status, feedback });
            setSubmissions(submissions.map(sub => sub._id === id ? res.data : sub));
        } catch (err) {
            alert('Failed to update status');
        }
    };

    if (authLoading || loading) return <div className="p-8 text-center text-slate-500">Loading Dashboard...</div>;

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Admin Header */}
            <div className="bg-slate-900 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <Shield className="h-8 w-8 text-indigo-500" />
                        <span className="text-xl font-bold text-white tracking-wide">AICTE ADMIN</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setActiveTab('curricula')}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'curricula' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'}`}
                        >
                            Curriculums
                        </button>
                        <button
                            onClick={() => setActiveTab('reviews')}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'reviews' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'}`}
                        >
                            Review Submissions
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {activeTab === 'curricula' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-slate-900">Manage Curriculums</h2>
                            <button
                                onClick={() => navigate('/create-curriculum')}
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                            >
                                <BookOpen className="ml-[-4px] mr-2 h-5 w-5" />
                                Create New Model
                            </button>
                        </div>

                        <div className="bg-white shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-slate-200">
                                {allCurricula.map((item) => (
                                    <li key={item._id} className="px-6 py-4 hover:bg-slate-50 flex items-center justify-between">
                                        <div>
                                            <p className="text-lg font-medium text-indigo-600 truncate">{item.title}</p>
                                            <p className="text-sm text-slate-500">{item.department} | Sem {item.semester} | v{item.version}</p>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${item.isPublic ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {item.isPublic ? 'Published' : 'Draft'}
                                            </span>
                                            <button
                                                onClick={() => navigate(`/edit-curriculum/${item._id}`)}
                                                className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                                            >
                                                Edit
                                            </button>
                                        </div>
                                    </li>
                                ))}
                                {allCurricula.length === 0 && <li className="px-6 py-8 text-center text-slate-500">No curriculums found.</li>}
                            </ul>
                        </div>
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-slate-900">Pending Reviews</h2>
                        <div className="grid gap-6">
                            {submissions.length === 0 ? (
                                <p className="text-slate-500">No submissions to review.</p>
                            ) : (
                                submissions.map((sub) => (
                                    <div key={sub._id} className="bg-white px-6 py-5 rounded-lg shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:justify-between sm:items-start space-y-4 sm:space-y-0">
                                        <div>
                                            <h3 className="text-lg font-medium text-slate-900">{sub.institute?.name} ({sub.institute?.instituteCode})</h3>
                                            <p className="text-sm text-slate-500 mb-2">Mapped for: <span className="font-semibold">{sub.curriculum?.title}</span></p>
                                            <a
                                                href={sub.fileUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-900 bg-indigo-50 px-3 py-1 rounded"
                                            >
                                                <FileText className="h-4 w-4 mr-1" /> View PDF
                                            </a>
                                            <p className="text-xs text-slate-400 mt-2">Submitted: {new Date(sub.createdAt).toLocaleDateString()}</p>

                                            {sub.feedback && (
                                                <p className="mt-2 text-sm text-slate-600 bg-slate-50 p-2 rounded"><strong>Feedback:</strong> {sub.feedback}</p>
                                            )}
                                        </div>

                                        <div className="flex flex-col items-end space-y-3">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium 
                                                ${sub.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                                    sub.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                        'bg-yellow-100 text-yellow-800'}`}>
                                                {sub.status}
                                            </span>

                                            {sub.status === 'Pending' && (
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => {
                                                            const feedback = prompt('Rejection Reason / Feedback (Optional):');
                                                            if (feedback !== null) handleUpdateStatus(sub._id, 'Rejected', feedback);
                                                        }}
                                                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200"
                                                    >
                                                        <X className="h-3 w-3 mr-1" /> Reject
                                                    </button>
                                                    <button
                                                        onClick={() => handleUpdateStatus(sub._id, 'Approved', 'Approved')}
                                                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200"
                                                    >
                                                        <Check className="h-3 w-3 mr-1" /> Approve
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
