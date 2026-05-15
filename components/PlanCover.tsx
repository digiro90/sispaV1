import React from 'react';
import { AcademicPlan } from '../types';

interface PlanCoverProps {
  plan: AcademicPlan;
}

export const PlanCover: React.FC<PlanCoverProps> = ({ plan }) => {
  return (
    <div className="min-h-[27.94cm] w-[21.59cm] relative flex flex-col justify-between p-12 bg-white mx-auto print:mx-0 print:w-full print:h-full">
        {/* Header */}
        <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-12">
            <img src="https://i.ibb.co/4ZcL3Mps/escudo-01.png" alt="UMSS Logo" className="h-24 object-contain" referrerPolicy="no-referrer" />
            <div className="text-center flex flex-col items-center justify-center">
                <h2 className="font-bold text-lg leading-tight">UNIVERSIDAD MAYOR DE SAN SIMÓN</h2>
                <h3 className="font-medium text-base leading-tight">Facultad de Arquitectura y Ciencias del Hábitat</h3>
                <h1 className="font-bold text-xl mt-2 leading-tight">PLAN GLOBAL</h1>
                <p className="font-medium text-base">Gestión 2026</p>
            </div>
            <img src="https://i.ibb.co/QF9rPpdX/image-removebg-preview-1.png" alt="Faculty Logo" className="h-24 object-contain" referrerPolicy="no-referrer" />
        </div>

        {/* Body */}
        <div className="flex-grow flex flex-col items-center justify-center text-center gap-8">
            <h1 className="text-4xl font-black uppercase max-w-2xl leading-tight">
                {plan.subject || "NOMBRE DE LA ASIGNATURA"}
            </h1>
            
            <div className="flex flex-col items-center gap-2">
                <h2 className="text-2xl font-bold text-blue-900 uppercase tracking-wide">PLAN GLOBAL</h2>
                <h2 className="text-4xl font-bold text-slate-900">2026</h2>
            </div>

            <div className="my-8">
                    <img src="https://i.ibb.co/9kd7k83C/image-removebg-preview.png" alt="Center Logo" className="h-48 w-48 object-contain" referrerPolicy="no-referrer" />
            </div>

            <div className="flex flex-col items-center gap-1">
                <h3 className="text-xl font-bold text-blue-900 uppercase tracking-wide">
                    {plan.career || "CARRERA"}
                </h3>
                <p className="text-lg font-bold text-slate-600">FACH - UMSS</p>
            </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center flex flex-col gap-8">
            <p className="font-medium text-lg">{plan.teacherName || "Nombre del Docente"}</p>
            <p className="text-sm text-slate-500">Cochabamba, {new Date().toLocaleString('es-ES', { month: 'long' })} del 2026</p>
        </div>
    </div>
  );
};
