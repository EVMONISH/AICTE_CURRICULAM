import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Plus, Trash, ArrowLeft } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const EditCurriculum = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user, isAuthenticated } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        department: '',
        semester: '',
        isPublic: false,
        subjects: []
    });

    useEffect(() => {
        if (isAuthenticated && user?.role !== 'admin') {
            alert('Access Denied: Admins Only');
            navigate('/dashboard');
        }
    }, [isAuthenticated, user, navigate]);

    const [currentSubject, setCurrentSubject] = useState({
        name: '',
        code: '',
        credits: '',
        hours: ''
    });

    useEffect(() => {
        const fetchCurriculum = async () => {
            try {
                const res = await api.get(`/curricula/${id}`);
                setFormData(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                alert('Failed to fetch curriculum details');
                navigate('/dashboard');
            }
        };
        fetchCurriculum();
    }, [id, navigate]);

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubjectChange = (e) => {
        setCurrentSubject({ ...currentSubject, [e.target.name]: e.target.value });
    };

    const addSubject = () => {
        if (!currentSubject.name || !currentSubject.code) return;
        setFormData({
            ...formData,
            subjects: [...formData.subjects, currentSubject]
        });
        setCurrentSubject({ name: '', code: '', credits: '', hours: '' });
    };

    const removeSubject = (index) => {
        const newSubjects = formData.subjects.filter((_, i) => i !== index);
        setFormData({ ...formData, subjects: newSubjects });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put(`/curricula/${id}`, formData);
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            alert('Failed to update curriculum');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6 flex items-center justify-between">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center text-slate-600 hover:text-slate-900"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Edit Curriculum</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                {/* Basic Info */}
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-4">
                        <label htmlFor="title" className="block text-sm font-medium text-slate-700">Curriculum Title</label>
                        <div className="mt-1">
                            <input
                                type="text"
                                name="title"
                                id="title"
                                required
                                value={formData.title}
                                onChange={handleChange}
                                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-slate-300 rounded-md p-2 border"
                            />
                        </div>
                    </div>

                    <div className="sm:col-span-3">
                        <label htmlFor="department" className="block text-sm font-medium text-slate-700">Department</label>
                        <div className="mt-1">
                            <input
                                type="text"
                                name="department"
                                id="department"
                                required
                                value={formData.department}
                                onChange={handleChange}
                                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-slate-300 rounded-md p-2 border"
                            />
                        </div>
                    </div>

                    <div className="sm:col-span-3">
                        <label htmlFor="semester" className="block text-sm font-medium text-slate-700">Semester</label>
                        <div className="mt-1">
                            <input
                                type="number"
                                name="semester"
                                id="semester"
                                required
                                min="1"
                                max="8"
                                value={formData.semester}
                                onChange={handleChange}
                                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-slate-300 rounded-md p-2 border"
                            />
                        </div>
                    </div>

                    <div className="sm:col-span-6">
                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input
                                    id="isPublic"
                                    name="isPublic"
                                    type="checkbox"
                                    checked={formData.isPublic}
                                    onChange={handleChange}
                                    className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-slate-300 rounded"
                                />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="isPublic" className="font-medium text-slate-700">Make Public</label>
                                <p className="text-slate-500">Allow other institutes to view this curriculum.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subjects Section */}
                <div className="border-t border-slate-200 pt-8">
                    <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4">Subjects</h3>

                    <div className="bg-slate-50 p-4 rounded-lg mb-4 grid grid-cols-1 gap-4 sm:grid-cols-5 items-end">
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-medium text-slate-500 uppercase">Subject Name</label>
                            <input
                                type="text"
                                name="name"
                                value={currentSubject.name}
                                onChange={handleSubjectChange}
                                className="mt-1 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md p-1.5 border"
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <label className="block text-xs font-medium text-slate-500 uppercase">Code</label>
                            <input
                                type="text"
                                name="code"
                                value={currentSubject.code}
                                onChange={handleSubjectChange}
                                className="mt-1 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md p-1.5 border"
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <label className="block text-xs font-medium text-slate-500 uppercase">Credits</label>
                            <input
                                type="number"
                                name="credits"
                                value={currentSubject.credits}
                                onChange={handleSubjectChange}
                                className="mt-1 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md p-1.5 border"
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <button
                                type="button"
                                onClick={addSubject}
                                className="w-full inline-flex justify-center items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                <Plus className="h-4 w-4 mr-1" /> Add
                            </button>
                        </div>
                    </div>

                    {formData.subjects.length > 0 && (
                        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                            <table className="min-w-full divide-y divide-slate-300">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900">Code</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">Subject</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">Credits</th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                            <span className="sr-only">Delete</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {formData.subjects.map((subject, index) => (
                                        <tr key={index}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900">{subject.code}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{subject.name}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{subject.credits}</td>
                                            <td className="whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                                <button
                                                    type="button"
                                                    onClick={() => removeSubject(index)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    <Trash className="h-4 w-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="pt-5 border-t border-slate-200">
                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="bg-white py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default EditCurriculum;
