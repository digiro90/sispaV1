import React from 'react';
import { User, AcademicPlan } from '../types';
import { Plus, FileText, Edit, Trash, LogOut, Calendar, User as UserIcon, BookOpen, Download } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onCreatePlan: () => void;
  onEditPlan: (plan: AcademicPlan) => void;
  plans: AcademicPlan[];
  onDeletePlan: (id: string) => void;
  onDownloadCover: (plan: AcademicPlan) => void;
}

export default function Dashboard({ user, onLogout, onCreatePlan, onEditPlan, plans, onDeletePlan, onDownloadCover }: DashboardProps) {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-900 p-1.5 rounded-lg shadow-sm">
                 <FileText className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight hidden md:block">Sistema de Planificación DGyCV - UMSS</span>
              <span className="text-xl font-bold text-slate-800 tracking-tight md:hidden">DGyCV - UMSS</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">{user.name}</p>
                <div className="flex items-center justify-end gap-1 text-xs text-slate-500">
                   <UserIcon className="w-3 h-3" />
                   <span>{user.code}</span>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all"
                title="Cerrar Sesión"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Mis Planificaciones</h2>
            <p className="text-slate-500 mt-1">Gestiona tus planes globales y unidades didácticas.</p>
          </div>
          <button 
            onClick={onCreatePlan}
            className="flex items-center px-5 py-2.5 bg-blue-900 text-white rounded-lg shadow-md hover:bg-blue-800 hover:shadow-lg transition-all transform hover:-translate-y-0.5 font-semibold text-sm"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nuevo Plan
          </button>
        </div>

        {plans.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-200 border-dashed">
            <div className="mx-auto h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900">No tienes planes creados</h3>
            <p className="mt-1 text-slate-500 max-w-sm mx-auto">Comienza creando una nueva planificación académica para organizar tu gestión.</p>
            <button 
                onClick={onCreatePlan}
                className="mt-6 px-4 py-2 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
            >
                Crear el primero
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.id} className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 flex flex-col h-full">
                {/* Visual Header */}
                <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 relative p-6 flex flex-col justify-between group-hover:from-blue-900 group-hover:to-slate-900 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <FileText className="w-24 h-24 text-white transform rotate-12 translate-x-4 -translate-y-4" />
                    </div>
                    
                    <div className="relative z-10">
                        <span className="inline-block px-2 py-1 bg-white/10 backdrop-blur-sm rounded text-[10px] font-bold text-white uppercase tracking-wider mb-2 border border-white/10">
                            {plan.sigla || 'SIN CÓDIGO'}
                        </span>
                        <h3 className="text-white font-bold text-lg leading-tight line-clamp-2" title={plan.subject}>
                            {plan.subject || "Sin Asignatura"}
                        </h3>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-grow flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-slate-600">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <BookOpen className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-400 uppercase">Carrera</span>
                            <span className="text-sm font-medium line-clamp-1" title={plan.career}>{plan.career || "No especificada"}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-slate-600">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <UserIcon className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-400 uppercase">Grupo</span>
                            <span className="text-sm font-medium">{plan.group || "N/A"}</span>
                        </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Modificado: {new Date(plan.lastModified).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>

                {/* Actions Footer */}
                <div className="bg-slate-50 p-4 border-t border-slate-100 flex gap-2">
                    <button 
                        onClick={() => onEditPlan(plan)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium text-sm shadow-sm"
                    >
                        <Edit className="w-4 h-4" />
                        Editar
                    </button>
                    <button 
                        onClick={() => onDownloadCover(plan)}
                        className="p-2 bg-white border border-slate-200 text-emerald-600 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all shadow-sm"
                        title="Descargar Carátula"
                    >
                        <Download className="w-4 h-4" />
                    </button>
                    <button 
                        onClick={() => onDeletePlan(plan.id)}
                        className="p-2 bg-white border border-slate-200 text-slate-400 rounded-lg hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all shadow-sm"
                        title="Eliminar"
                    >
                        <Trash className="w-4 h-4" />
                    </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}