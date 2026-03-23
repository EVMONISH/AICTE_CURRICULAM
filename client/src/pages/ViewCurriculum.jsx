import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Building2, Calendar, Clock, GraduationCap, Upload } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import UploadSubmission from '../components/UploadSubmission';

const ViewCurriculum = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const [curriculum, setCurriculum] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showUploadModal, setShowUploadModal] = useState(false);

    useEffect(() => {
        const fetchCurriculum = async () => {
            try {
                const res = await api.get(`/curricula/${id}`);
                setCurriculum(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchCurriculum();
    }, [id]);

    if (loading) return <div className="p-8 text-center text-slate-500">Loading...</div>;
    if (!curriculum) return <div className="p-8 text-center text-red-500">Curriculum not found</div>;

    const isInstitute = isAuthenticated && user?.role === 'institute';

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-slate-600 hover:text-slate-900 mb-6"
            >
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </button>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-6 py-8 border-b border-slate-200 bg-slate-50">
                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">{curriculum.title}</h1>
                            <div className="mt-2 flex items-center text-slate-500">
                                <Building2 className="h-5 w-5 mr-2" />
                                <span className="mr-4">{curriculum.department}</span>
                                <GraduationCap className="h-5 w-5 mr-2" />
                                <span>Semester {curriculum.semester}</span>
                            </div>
                        </div>
                        <div className="text-right text-sm text-slate-500">
                            <p>Version {curriculum.version}</p>
                            <p className="mt-1">{new Date(curriculum.updatedAt).toLocaleDateString()}</p>
                        </div>
                    </div>

                    {/* Action Button for Institute */}
                    {isInstitute && (
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => setShowUploadModal(true)}
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                <Upload className="-ml-1 mr-2 h-5 w-5" />
                                Submit Mapping
                            </button>
                        </div>
                    )}
                </div>

                <div className="px-6 py-6">
                    <h3 className="text-lg font-medium text-slate-900 mb-4">Subjects</h3>

                    {curriculum.subjects && curriculum.subjects.length > 0 ? (
                        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                            <table className="min-w-full divide-y divide-slate-300">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900">Code</th>
                                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">Subject Name</th>
                                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">Credits</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {curriculum.subjects.map((subject, index) => (
                                        <tr key={index}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900">{subject.code}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{subject.name}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{subject.credits}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-slate-500 italic">No subjects listed.</p>
                    )}
                </div>
            </div>

            {showUploadModal && (
                <UploadSubmission
                    curriculumId={id}
                    onClose={() => setShowUploadModal(false)}
                    onSuccess={() => {
                        alert('Submission Successful!');
                        navigate('/dashboard');
                    }}
                />
            )}
        </div>
    );
};

export default ViewCurriculum;
