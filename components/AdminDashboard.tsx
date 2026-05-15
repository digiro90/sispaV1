import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { AcademicPlan } from '../types';
import { Download, Search, LogOut, FileText, User as UserIcon, Calendar, BookOpen, Trash2, Eye } from 'lucide-react';

interface AdminDashboardProps {
    onLogout: () => void;
    onDownloadPlan: (plan: AcademicPlan) => void;
    onViewPlan: (plan: AcademicPlan) => void;
}

export default function AdminDashboard({ onLogout, onDownloadPlan, onViewPlan }: AdminDashboardProps) {
    const [teachers, setTeachers] = useState<any[]>([]);
    const [plans, setPlans] = useState<AcademicPlan[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Fetch teachers from Supabase
            const { data: teachersData, error: teachersError } = await supabase.from('teachers').select('*');
            if (teachersError) throw teachersError;

            // Fetch plans from Supabase
            const { data: plansData, error: plansError } = await supabase.from('academic_plans').select('*');
            if (plansError) throw plansError;

            if (teachersData) setTeachers(teachersData);
            if (plansData) {
                 const parsedPlans = plansData.map(p => ({
                    ...p.content,
                    id: p.id,
                    userId: p.user_id,
                    lastModified: p.last_modified
                }));
                setPlans(parsedPlans);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            alert("Error al cargar los datos del sistema.");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId: string) => {
        if (!confirm("¿Estás seguro de eliminar este usuario? Se eliminarán también todos sus planes asociados.")) return;

        try {
            // Delete plans first in Supabase
            const { error: plansError } = await supabase.from('academic_plans').delete().eq('user_id', userId);
            if (plansError) throw plansError;

            // Delete user in Supabase
            const { error: userError } = await supabase.from('teachers').delete().eq('code', userId);
            if (userError) throw userError;

            // Update local state
            setTeachers(prev => prev.filter(t => t.code !== userId));
            setPlans(prev => prev.filter(p => p.userId !== userId));

            // Also cleanup localStorage
            const allPlans = JSON.parse(localStorage.getItem('academicPlans') || '[]');
            localStorage.setItem('academicPlans', JSON.stringify(allPlans.filter((p: AcademicPlan) => p.userId !== userId)));
            
            const allUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            localStorage.setItem('registeredUsers', JSON.stringify(allUsers.filter((u: any) => u.code !== userId)));

            alert("Usuario eliminado correctamente.");
        } catch (error) {
            console.error("Error deleting user:", error);
            alert("Error al eliminar el usuario.");
        }
    };

    const filteredTeachers = teachers.filter(t => 
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        t.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getTeacherPlans = (teacherCode: string) => {
        return plans.filter(p => p.userId === teacherCode);
    };

    return (
        <div className="min-h-screen bg-slate-100 font-sans">
            {/* Navbar */}
            <nav className="bg-slate-900 shadow-md border-b border-slate-800 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm">
                                <FileText className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">Panel de Administrador</span>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-white">Administrador</p>
                                <div className="flex items-center justify-end gap-1 text-xs text-slate-400">
                                    <span className="bg-blue-900 px-2 py-0.5 rounded text-blue-200 border border-blue-800">ADM</span>
                                </div>
                            </div>
                            <div className="h-8 w-px bg-slate-700 mx-2 hidden sm:block"></div>
                            <button 
                                onClick={onLogout}
                                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                            >
                                <LogOut className="h-4 w-4" />
                                <span className="hidden sm:inline">Salir</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500 uppercase">Docentes Registrados</p>
                                <p className="text-3xl font-black text-slate-900">{teachers.length}</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-lg text-blue-700">
                                <UserIcon className="w-8 h-8" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500 uppercase">Planes Globales</p>
                                <p className="text-3xl font-black text-slate-900">{plans.length}</p>
                            </div>
                            <div className="p-3 bg-emerald-100 rounded-lg text-emerald-700">
                                <FileText className="w-8 h-8" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search */}
                <div className="mb-8">
                    <div className="relative">
                        <Search className="absolute top-3.5 left-4 text-slate-400 w-5 h-5" />
                        <input 
                            type="text" 
                            placeholder="Buscar docente por nombre o código SIS..." 
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-slate-900"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Teachers List */}
                <div className="space-y-6">
                    {loading ? (
                        <div className="text-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
                            <p className="mt-4 text-slate-500">Cargando datos...</p>
                        </div>
                    ) : filteredTeachers.length > 0 ? (
                        filteredTeachers.map((teacher) => {
                            const teacherPlans = getTeacherPlans(teacher.code);
                            return (
                                <div key={teacher.code} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold">
                                                {teacher.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-900">{teacher.name}</h3>
                                                <div className="flex items-center gap-3 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1"><UserIcon className="w-3 h-3" /> {teacher.code}</span>
                                                    <span className="hidden sm:inline">•</span>
                                                    <span className="truncate max-w-[200px]">{teacher.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                                                {teacherPlans.length} Planes
                                            </div>
                                            <button 
                                                onClick={() => handleDeleteUser(teacher.code)}
                                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                                title="Eliminar Usuario"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div className="p-6">
                                        {teacherPlans.length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                                {teacherPlans.map(plan => (
                                                    <div key={plan.id} className="border border-slate-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-md transition-all bg-white group">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase border border-slate-200">
                                                                {plan.sigla || 'S/N'}
                                                            </span>
                                                            <div className="flex items-center gap-1">
                                                                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                                                    <Calendar className="w-3 h-3" />
                                                                    {new Date(plan.lastModified).toLocaleDateString()}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <h4 className="font-bold text-slate-800 text-sm mb-1 line-clamp-2" title={plan.subject}>
                                                            {plan.subject || "Sin Asignatura"}
                                                        </h4>
                                                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                                                            <BookOpen className="w-3 h-3" />
                                                            <span className="truncate">{plan.career || "Carrera no esp."}</span>
                                                        </div>
                                                        
                                                        <div className="flex gap-2">
                                                            <button 
                                                                onClick={() => onViewPlan(plan)}
                                                                className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-100 transition-all font-bold text-xs"
                                                                title="Ver Plan"
                                                            >
                                                                <Eye className="w-3.5 h-3.5" />
                                                                Ver
                                                            </button>
                                                            <button 
                                                                onClick={() => onDownloadPlan(plan)}
                                                                className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-100 transition-all font-bold text-xs"
                                                                title="Descargar PDF"
                                                            >
                                                                <Download className="w-3.5 h-3.5" />
                                                                PDF
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-slate-400 italic text-center py-4">Este docente no tiene planes registrados.</p>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="text-center py-12 bg-white rounded-xl border border-slate-200 border-dashed">
                            <p className="text-slate-500">No se encontraron docentes con ese criterio de búsqueda.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
