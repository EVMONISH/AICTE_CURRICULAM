import React, { useEffect, useState } from 'react';
import { FileText, Plus, CheckCircle, Clock, XCircle, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                const res = await api.get('/submissions/my');
                setSubmissions(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        if (isAuthenticated) {
            fetchSubmissions();
        }
    }, [isAuthenticated]);

    if (!isAuthenticated) {
        return <div className="p-8 text-center bg-yellow-50 text-yellow-800">Please log in to view dashboard.</div>;
    }

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Loading your submissions...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="md:flex md:items-center md:justify-between mb-8">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate">
                        Institute Dashboard
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Track your curriculum adoption and mapping status.
                    </p>
                </div>
                <div className="mt-4 flex md:mt-0 md:ml-4">
                    <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        onClick={() => navigate('/curricula')}
                    >
                        <Plus className="-ml-1 mr-2 h-5 w-5" />
                        Browse AICTE Curriculums
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <div className="px-4 py-5 sm:px-6 border-b border-slate-200">
                    <h3 className="text-lg leading-6 font-medium text-slate-900">My Submissions</h3>
                </div>
                <ul className="divide-y divide-slate-200">
                    {submissions.length > 0 ? (
                        submissions.map((item) => (
                            <li key={item._id}>
                                <div className="px-4 py-4 sm:px-6 hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-indigo-600 truncate">
                                                {item.curriculum?.title || 'Unknown Curriculum'}
                                            </p>
                                            <div className="flex mt-2 items-center">
                                                <p className="text-sm text-slate-500 mr-4">
                                                    Submitted: {new Date(item.createdAt).toLocaleDateString()}
                                                </p>
                                                <a
                                                    href={item.fileUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center text-sm text-slate-500 hover:text-indigo-600"
                                                >
                                                    <FileText className="h-4 w-4 mr-1" /> View PDF
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <div className="flex items-center space-x-2">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                                    ${item.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                                        item.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'}`}>
                                                    {item.status === 'Approved' && <CheckCircle className="h-3 w-3 mr-1" />}
                                                    {item.status === 'Rejected' && <XCircle className="h-3 w-3 mr-1" />}
                                                    {item.status === 'Pending' && <Clock className="h-3 w-3 mr-1" />}
                                                    {item.status === 'Under Review' && <Eye className="h-3 w-3 mr-1" />}
                                                    {item.status}
                                                </span>
                                            </div>
                                            {item.feedback && (
                                                <p className="text-xs text-slate-500 italic max-w-xs text-right">
                                                    Feedback: {item.feedback}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))
                    ) : (
                        <li className="px-4 py-12 text-center text-slate-500">
                            You haven't submitted any curriculum mappings yet.
                            <br />
                            Go to "Browse AICTE Curriculums" to select and upload.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;
