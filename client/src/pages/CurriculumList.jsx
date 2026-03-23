import React, { useEffect, useState } from 'react';
import { Search, Filter, BookOpen, Building2, Calendar } from 'lucide-react';
import api from '../utils/api';

const CurriculumList = () => {
    const [curricula, setCurricula] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchCurricula = async () => {
            try {
                const res = await api.get('/curricula');
                setCurricula(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchCurricula();
    }, []);

    const filteredCurricula = curricula.filter(item => {
        const term = searchTerm.toLowerCase();
        return (
            item.title.toLowerCase().includes(term) ||
            item.department.toLowerCase().includes(term) ||
            (item.createdBy?.name || '').toLowerCase().includes(term)
        );
    });

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Loading curricula...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="md:flex md:items-center md:justify-between mb-8">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate">
                        Model Curricula Repository
                    </h2>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-6 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="Search by title, subject, or institute..."
                    />
                </div>
            </div>

            {/* List */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCurricula.length > 0 ? (
                    filteredCurricula.map((item) => (
                        <div key={item._id} className="bg-white overflow-hidden shadow rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="px-4 py-5 sm:p-6">
                                <div className="flex items-center mb-4">
                                    <div className="flex-shrink-0 bg-indigo-100 rounded-md p-3">
                                        <BookOpen className="h-6 w-6 text-indigo-600" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium leading-6 text-slate-900">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-slate-500">
                                            {item.department} • Sem {item.semester}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center text-sm text-slate-500">
                                    <Building2 className="flex-shrink-0 mr-1.5 h-4 w-4 text-slate-400" />
                                    {item.createdBy?.name || 'Unknown Institute'}
                                </div>
                                <div className="mt-2 flex items-center text-sm text-slate-500">
                                    <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-slate-400" />
                                    Version: {item.version}
                                </div>
                            </div>
                            <div className="bg-slate-50 px-4 py-4 sm:px-6 border-t border-slate-200">
                                <div className="flex justify-end">
                                    <button
                                        onClick={() => window.location.href = `/curriculum/${item._id}`}
                                        className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                                    >
                                        View Details →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-3 text-center py-12 text-slate-500">
                        No curricula found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
};

export default CurriculumList;
