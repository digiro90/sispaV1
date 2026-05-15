import React from 'react';
import { AcademicPlan, DidacticUnit, BibliographyItem } from '../types';

interface PlanPreviewProps {
  plan: AcademicPlan;
}

const extractYear = (text: string): number => {
    const matches = text.match(/\b(19|20)\d{2}\b/g);
    if (matches && matches.length > 0) {
        return parseInt(matches[matches.length - 1]);
    }
    return 0;
};

const sortBibliography = (items: BibliographyItem[]) => {
    return [...items].sort((a, b) => {
        const yearA = extractYear(a.text);
        const yearB = extractYear(b.text);
        return yearB - yearA; // Descending
    });
};

// Reusing calendar logic for preview (simplified)
const EXAM_DATES = [
    { label: "1.º Parcial", date: "4 de mayo al 9 de mayo de 2026", range: { start: '2026-05-04', end: '2026-05-09' }, type: 'standard' },
    { label: "2.º Parcial", date: "6 de julio al 11 de julio de 2026", range: { start: '2026-07-06', end: '2026-07-11' }, type: 'standard' },
    { label: "Evaluación Talleres", date: "10 al 14 de agosto de 2026", range: { start: '2026-08-10', end: '2026-08-14' }, type: 'workshop' },
    { label: "3.º Parcial", date: "22 de septiembre al 28 de septiembre de 2026", range: { start: '2026-09-22', end: '2026-09-28' }, type: 'standard' },
    { label: "Examen Final (Anual)", date: "9 de noviembre al 14 de noviembre de 2026", range: { start: '2026-11-09', end: '2026-11-14' }, type: 'standard' },
    { label: "Segunda Instancia", date: "30 de noviembre al 5 de diciembre de 2026", range: { start: '2026-11-30', end: '2026-12-05' }, type: 'second_instance' },
    { label: "Evaluación Talleres", date: "7 al 11 de diciembre de 2026", range: { start: '2026-12-07', end: '2026-12-11' }, type: 'workshop' }
];

const OTHER_EVENTS = [
    { start: '2026-03-09', end: '2026-03-09', label: 'Inicio Gestión', type: 'start' },
    { start: '2026-07-27', end: '2026-08-08', label: 'Vacaciones de Invierno', type: 'break' },
    { start: '2026-08-10', end: '2026-08-10', label: 'Reinicio de Clases', type: 'start' },
    { start: '2026-12-31', end: '2026-12-31', label: 'Fin Gestión', type: 'end' },
];

const HOLIDAYS = [
    '2026-01-01', // Año Nuevo
    '2026-01-23', // Día del Estado Plurinacional (Trasladado)
    '2026-02-16', // Carnaval
    '2026-02-17', // Carnaval
    '2026-04-03', // Viernes Santo
    '2026-05-01', // Día del Trabajo
    '2026-06-04', // Corpus Christi
    '2026-06-05', // Feriado Adicional (Corpus)
    '2026-06-06', // Día del Maestro
    '2026-06-22', // Año Nuevo Andino (Trasladado)
    '2026-08-06', // Día de la Independencia
    '2026-08-07', // Feriado Adicional (Independencia)
    '2026-09-14', // Efeméride de Cochabamba
    '2026-11-02', // Día de Todos los Difuntos
    '2026-12-25', // Navidad
];

const UNIT_COLORS = [
    '#dbeafe', // blue-100 (Unit 1)
    '#dcfce7', // green-100 (Unit 2)
    '#fae8ff', // fuchsia-100 (Unit 3)
    '#ffedd5', // orange-100 (Unit 4)
    '#fce7f3', // pink-100 (Unit 5)
    '#ccfbf1', // teal-100 (Unit 6)
    '#fef9c3', // yellow-100 (Unit 7)
    '#e0e7ff', // indigo-100 (Unit 8)
];

const createDateToUnitMap = (units: DidacticUnit[]) => {
    const map: Record<string, number> = {};
    let currentWeekStart = new Date('2026-03-09');
    const breakStart = new Date('2026-07-27');
    const breakEnd = new Date('2026-08-08');

    units.forEach((unit, index) => {
        const duration = parseInt(unit.duration || '0');
        for (let w = 0; w < duration; w++) {
            for (let d = 0; d < 6; d++) {
                const day = new Date(currentWeekStart);
                day.setDate(day.getDate() + d);
                const dateStr = day.toISOString().split('T')[0];
                map[dateStr] = index;
            }
            currentWeekStart.setDate(currentWeekStart.getDate() + 7);
            if (currentWeekStart.getTime() >= breakStart.getTime() && currentWeekStart.getTime() <= breakEnd.getTime()) {
                currentWeekStart.setDate(currentWeekStart.getDate() + 14);
            }
        }
    });
    return map;
};

const getDayStyle = (year: number, month: number, day: number, unitMap: Record<string, number>) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    // 0. Check Holidays (High Priority)
    if (HOLIDAYS.includes(dateStr)) {
        return { backgroundColor: '#dc2626', color: 'white', fontWeight: 'bold' };
    }

    // Breaks
    const other = OTHER_EVENTS.find(e => dateStr >= e.start && dateStr <= e.end);
    if (other) {
        if (other.type === 'start') return { backgroundColor: '#dcfce7', color: '#166534', fontWeight: 'bold' };
        if (other.type === 'end') return { backgroundColor: '#fee2e2', color: '#991b1b', fontWeight: 'bold' };
        if (other.type === 'break') return { backgroundColor: '#e2e8f0', color: '#64748b', fontWeight: 'bold', backgroundImage: 'linear-gradient(45deg, #cbd5e1 25%, transparent 25%, transparent 50%, #cbd5e1 50%, #cbd5e1 75%, transparent 75%, transparent)', backgroundSize: '10px 10px' };
    }

    // Exams
    const exam = EXAM_DATES.find(e => dateStr >= e.range.start && dateStr <= e.range.end);
    if (exam) {
        if (exam.type === 'workshop') return { backgroundColor: '#ddd6fe', color: '#4c1d95', fontWeight: 'bold' };
        if (exam.type === 'second_instance') return { backgroundColor: '#fecdd3', color: '#881337', fontWeight: 'bold' };
        return { backgroundColor: '#fef3c7', color: '#92400e', fontWeight: 'bold' };
    }

    // Units
    if (unitMap[dateStr] !== undefined) {
        const colorIdx = unitMap[dateStr] % UNIT_COLORS.length;
        return { backgroundColor: UNIT_COLORS[colorIdx], color: '#1e293b', fontWeight: 'bold' };
    }

    return {};
};

const PreviewCalendarMonth: React.FC<{ year: number, month: number, unitMap: Record<string, number> }> = ({ year, month, unitMap }) => {
    const date = new Date(year, month, 1);
    const monthName = date.toLocaleString('es-ES', { month: 'long' });
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = date.getDay() === 0 ? 6 : date.getDay() - 1;

    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(<div key={`e-${i}`}></div>);
    for (let i = 1; i <= daysInMonth; i++) {
        const style = getDayStyle(year, month, i, unitMap);
        days.push(
            <div key={i} style={{ ...style, border: '1px solid #d1d5db', textAlign: 'center', fontSize: '8px', padding: '1px' }}>
                {i}
            </div>
        );
    }

    return (
        <div style={{ border: '1px solid #9ca3af', marginBottom: '8px', breakInside: 'avoid' }}>
            <div style={{ backgroundColor: '#f3f4f6', textAlign: 'center', fontSize: '10px', fontWeight: 'bold', padding: '2px', textTransform: 'uppercase', borderBottom: '1px solid #9ca3af' }}>
                {monthName}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', padding: '2px' }}>
                {['L','M','M','J','V','S','D'].map((d, i) => (
                    <div key={i} style={{ textAlign: 'center', fontSize: '8px', color: '#6b7280', fontWeight: 'bold' }}>{d}</div>
                ))}
                {days}
            </div>
        </div>
    );
};

export const PlanPreview: React.FC<PlanPreviewProps> = ({ plan }) => {
  const scheduleRows = plan.scheduleRows && plan.scheduleRows.length > 0 
    ? plan.scheduleRows 
    : [{day:'', time:'', classroom:''}];
  
  const unitMap = createDateToUnitMap(plan.units);

  const totalAutonomousHours = plan.units.reduce((total, unit) => {
      return total + (unit.activities || [])
          .filter(a => a.type === 'Autónoma')
          .reduce((sum, a) => sum + (parseFloat(a.hours) || 0), 0);
  }, 0);
  
  const autonomousCredits = totalAutonomousHours * 0.25;
  const baseCredits = parseFloat(plan.academicCredits) || 0;
  const totalCredits = baseCredits + autonomousCredits;

  return (
    <div className="bg-white p-8 shadow-sm border border-gray-200 min-h-[27.94cm] w-full text-xs leading-relaxed text-gray-900 font-sans print:shadow-none print:border-none print:p-0" id="plan-preview">
        <style>{`
            @media print {
                @page { size: letter; margin: 1.5cm; }
                html, body { 
                    height: auto !important; 
                    overflow: visible !important; 
                    background: white;
                }
                #plan-preview, #plan-preview * { 
                    visibility: visible; 
                }
                #plan-preview { 
                    position: absolute; 
                    left: 0; 
                    top: 0; 
                    width: 100%; 
                    margin: 0; 
                    padding: 0;
                }
                .break-inside-avoid { 
                    page-break-inside: avoid; 
                    break-inside: avoid;
                }
                .break-after-page {
                    page-break-after: always;
                    break-after: page;
                }
            }
        `}</style>

        {/* --- I. IDENTIFICACIÓN --- */}
        <div className="mb-6 border-2 border-gray-900">
            <div className="bg-gray-200 px-3 py-1 font-bold border-b border-gray-900 text-sm print:bg-gray-200 print:print-color-adjust-exact">I. IDENTIFICACIÓN.</div>
            
            <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-3 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">CARRERA:</div>
                <div className="col-span-9 px-2 py-1 uppercase bg-white">{plan.career}</div>
            </div>
            
            <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-3 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">ASIGNATURA:</div>
                <div className="col-span-5 px-2 py-1 border-r border-gray-900 uppercase bg-white">{plan.subject}</div>
                <div className="col-span-2 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">GRUPO:</div>
                <div className="col-span-2 px-2 py-1 uppercase bg-white">{plan.group}</div>
            </div>
            
            <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-2 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">SIGLA:</div>
                <div className="col-span-2 px-2 py-1 border-r border-gray-900 uppercase bg-white">{plan.sigla}</div>
                <div className="col-span-2 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">COD (SIS):</div>
                <div className="col-span-2 px-2 py-1 border-r border-gray-900 uppercase bg-white">{plan.sisCode}</div>
                <div className="col-span-2 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">NIVEL:</div>
                <div className="col-span-2 px-2 py-1 uppercase bg-white">{plan.level}</div>
            </div>

            <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-3 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">PRE-REQUISITOS:</div>
                <div className="col-span-9 px-2 py-1 uppercase bg-white">{plan.prerequisites}</div>
            </div>

            {/* Coordination Area */}
            <div className="flex border-b border-gray-900">
                <div className="w-[41.66%] border-r border-gray-900 flex flex-col">
                    <div className="font-bold text-center border-b border-gray-900 py-1 bg-gray-50 print:bg-gray-50">ÁREA DE COORDINACIÓN CURRICULAR</div>
                    <div className="flex flex-grow">
                        <div className="w-1/2 border-r border-gray-900 text-center py-2 font-bold text-[10px] flex items-center justify-center">VERTICAL</div>
                        <div className="w-1/2 text-center py-2 font-bold text-[10px] flex items-center justify-center">HORIZONTAL</div>
                    </div>
                </div>
                
                <div className="w-[58.33%] flex flex-col">
                    <div className="flex border-b border-gray-900">
                        <div className="w-1/3 font-bold text-center border-r border-gray-900 py-1 bg-gray-50 print:bg-gray-50">DIA</div>
                        <div className="w-1/3 font-bold text-center border-r border-gray-900 py-1 bg-gray-50 print:bg-gray-50">HORARIO</div>
                        <div className="w-1/3 font-bold text-center py-1 bg-gray-50 print:bg-gray-50">AULA</div>
                    </div>
                    
                    <div className="flex-grow flex flex-col">
                        {scheduleRows.map((row, idx) => (
                            <div key={idx} className={`flex flex-grow ${idx < scheduleRows.length - 1 ? 'border-b border-gray-900' : ''}`}>
                                <div className="w-1/3 text-center border-r border-gray-900 py-2 uppercase flex items-center justify-center">{row.day}</div>
                                <div className="w-1/3 text-center border-r border-gray-900 py-2 uppercase flex items-center justify-center">{row.time}</div>
                                <div className="w-1/3 text-center py-2 uppercase flex items-center justify-center">{row.classroom}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            {/* Carga Horaria & Credits */}
            <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-3 font-bold px-2 py-4 border-r border-gray-900 flex items-center justify-center text-center bg-gray-50 print:bg-gray-50">
                    CARGA<br/>HORARIA<br/>GRUPO
                </div>
                <div className="col-span-9">
                    <div className="grid grid-cols-3 border-b border-gray-900">
                        <div className="text-center font-bold border-r border-gray-900 py-1 bg-gray-50 print:bg-gray-50">SEMANA</div>
                        <div className="text-center font-bold border-r border-gray-900 py-1 bg-gray-50 print:bg-gray-50">MES</div>
                        <div className="text-center font-bold py-1 bg-gray-50 print:bg-gray-50">AÑO</div>
                    </div>
                    <div className="grid grid-cols-3">
                        <div className="text-center border-r border-gray-900 py-2">{plan.hoursPerWeek}</div>
                        <div className="text-center border-r border-gray-900 py-2">{plan.hoursPerMonth}</div>
                        <div className="text-center py-2">{plan.hoursPerYear}</div>
                    </div>
                </div>
            </div>
             <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-3 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">CRÉDITOS (BASE):</div>
                <div className="col-span-3 px-2 py-1 uppercase bg-white border-r border-gray-900">{plan.academicCredits}</div>
                <div className="col-span-3 font-bold px-2 py-1 border-r border-gray-900 bg-white flex items-center">HORAS AUTÓNOMAS:</div>
                <div className="col-span-3 px-2 py-1 uppercase bg-white">{totalAutonomousHours} hrs ({autonomousCredits.toFixed(2)} cred)</div>
            </div>
             <div className="grid grid-cols-12 border-b border-gray-900 bg-gray-100 print:bg-gray-100">
                <div className="col-span-3 font-bold px-2 py-1 border-r border-gray-900 flex items-center">TOTAL CRÉDITOS:</div>
                <div className="col-span-9 px-2 py-1 uppercase font-black">{totalCredits.toFixed(2)}</div>
            </div>

            {/* Teacher Info */}
            <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-4 font-bold px-2 py-1 border-r border-gray-900 bg-white">NOMBRE DEL DOCENTE:</div>
                <div className="col-span-8 px-2 py-1 uppercase bg-white font-bold">{plan.teacherName}</div>
            </div>
            <div className="grid grid-cols-12 border-b border-gray-900">
                <div className="col-span-3 font-bold px-2 py-1 border-r border-gray-900 bg-white">DIRECCIÓN:</div>
                <div className="col-span-9 px-2 py-1 uppercase bg-white">{plan.address}</div>
            </div>
            <div className="grid grid-cols-12">
                <div className="col-span-2 font-bold px-2 py-1 border-r border-gray-900 bg-white">TELÉFONO:</div>
                <div className="col-span-4 px-2 py-1 border-r border-gray-900 bg-white">{plan.phone} / {plan.cellphone}</div>
                <div className="col-span-2 font-bold px-2 py-1 border-r border-gray-900 bg-white">E-MAIL:</div>
                <div className="col-span-4 px-2 py-1 bg-white">{plan.email}</div>
            </div>
        </div>

        {/* Standard Sections II, III, IV */}
        {[
            { id: 'II', title: 'JUSTIFICACIÓN GENERAL', content: plan.justification },
            { id: 'III', title: 'PROPÓSITOS GENERALES', content: plan.purposes },
            { id: 'IV', title: 'OBJETIVOS GENERALES', content: plan.generalObjectives },
        ].map((section) => (
             <div key={section.id} className="mb-6 border-2 border-gray-900 break-inside-avoid">
                <div className="bg-gray-200 px-3 py-1 font-bold border-b border-gray-900 text-sm print:bg-gray-200 print:print-color-adjust-exact uppercase">
                    {section.id}. {section.title}
                </div>
                <div className="p-3 text-justify whitespace-pre-line bg-white">
                    {section.content || 'Sin contenido...'}
                </div>
            </div>
        ))}

        {/* V. Unidades */}
        <div className="mb-6 border-2 border-gray-900">
             <div className="bg-gray-200 px-3 py-1 font-bold border-b border-gray-900 text-sm print:bg-gray-200 print:print-color-adjust-exact uppercase break-after-avoid">
                V. DESARROLLO DE UNIDADES DIDÁCTICAS
            </div>
            {plan.units.map((unit, idx) => (
                <div key={unit.id} className="border-b border-gray-900 last:border-0 break-inside-avoid">
                    <div className="grid grid-cols-12 border-b border-gray-900 bg-gray-50 print:bg-gray-50">
                        <div className="col-span-8 px-2 py-1 font-bold flex items-center gap-2">
                            <span>NOMBRE DE LA UNIDAD {idx + 1}:</span>
                            <span className="uppercase font-normal">{unit.name}</span>
                            <div style={{width: '10px', height: '10px', backgroundColor: UNIT_COLORS[idx % UNIT_COLORS.length], border: '1px solid #ccc'}}></div>
                        </div>
                        <div className="col-span-4 px-2 py-1 border-l border-gray-900 font-bold text-center bg-gray-100 uppercase text-[10px] flex flex-col items-center justify-center">
                            <span>{unit.partial || 'Primer Parcial'}</span>
                            {unit.unitPercentage && <span className="text-[9px] mt-0.5">({unit.unitPercentage}%)</span>}
                        </div>
                    </div>
                     <div className="grid grid-cols-12 border-b border-gray-900 bg-gray-50 print:bg-gray-50">
                        <div className="col-span-12 px-2 py-1 font-bold">DURACIÓN EN SEMANAS: <span className="font-normal">{unit.duration} Semana(s)</span></div>
                    </div>
                    
                    <div className="p-2 border-b border-gray-900">
                        <div className="font-bold mb-1">OBJETIVOS DE LA UNIDAD:</div>
                        <div className="whitespace-pre-line text-justify pl-4">{unit.objective}</div>
                    </div>

                    <div className="p-2 border-b border-gray-900">
                        <div className="font-bold mb-1">CONTENIDO:</div>
                        {Array.isArray(unit.content) ? (
                            <ul className="list-disc pl-8">
                                {unit.content.map((c) => (
                                    <li key={c.id}>{c.text}</li>
                                ))}
                            </ul>
                        ) : (
                            <div className="whitespace-pre-line pl-4">{unit.content}</div>
                        )}
                    </div>

                    {/* Activities */}
                    <div className="grid grid-cols-12 border-b border-gray-900">
                        <div className="col-span-3 border-r border-gray-900 p-2 flex items-center justify-center font-bold text-center bg-gray-200 print:bg-gray-200">
                            ACTIVIDADES DE APRENDIZAJE
                        </div>
                        <div className="col-span-9">
                            <div className="border-b border-gray-900">
                                <div className="bg-gray-100 print:bg-gray-100 px-2 py-1 border-b border-gray-900 font-bold text-xs">
                                    ACTIVIDADES SUPERVISADAS (EN AULA):
                                </div>
                                <div className="text-justify p-2 pl-4">
                                    {unit.activities?.filter(a => a.type === 'Supervisada').length > 0 ? (
                                        <ul className="list-disc pl-4 space-y-1">
                                            {unit.activities.filter(a => a.type === 'Supervisada').map(act => (
                                                <li key={act.id}>{act.description}</li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="text-gray-400 italic"> - </span>
                                    )}
                                </div>
                            </div>
                            <div>
                                <div className="bg-gray-100 print:bg-gray-100 px-2 py-1 border-b border-gray-900 font-bold text-xs">
                                    ACTIVIDADES AUTÓNOMAS (FUERA DEL AULA):
                                </div>
                                <div className="text-justify p-2 pl-4">
                                     {unit.activities?.filter(a => a.type === 'Autónoma').length > 0 ? (
                                        <ul className="list-disc pl-4 space-y-1">
                                            {unit.activities.filter(a => a.type === 'Autónoma').map(act => (
                                                <li key={act.id}>
                                                    {act.description} 
                                                    {act.hours && <span className="font-bold ml-1">({act.hours} hrs)</span>}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="text-gray-400 italic"> - </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-12">
                        <div className="col-span-3 border-r border-gray-900 p-2 flex items-center justify-center font-bold text-center bg-gray-200 print:bg-gray-200">
                            METODOLOGÍA Y EVALUACIÓN
                        </div>
                        <div className="col-span-9">
                            <div className="border-b border-gray-900">
                                <div className="bg-gray-100 print:bg-gray-100 px-2 py-1 border-b border-gray-900 font-bold text-xs">
                                    TÉCNICAS PREDOMINANTES:
                                </div>
                                <div className="whitespace-pre-line text-justify p-2 pl-4">{unit.methodology}</div>
                            </div>
                            <div className="border-b border-gray-900">
                                <div className="bg-gray-100 print:bg-gray-100 px-2 py-1 border-b border-gray-900 font-bold text-xs">
                                    EVALUACIÓN DE LA UNIDAD:
                                </div>
                                <div className="whitespace-pre-line text-justify p-2 pl-4">{unit.evaluation}</div>
                            </div>
                             <div>
                                <div className="bg-gray-100 print:bg-gray-100 px-2 py-1 border-b border-gray-900 font-bold text-xs">
                                    BIBLIOGRAFÍA ESPECÍFICA:
                                </div>
                                {Array.isArray(unit.bibliography) && unit.bibliography.length > 0 ? (
                                    <ul className="list-disc pl-8 p-2">
                                        {unit.bibliography.map((item, i) => (
                                            <li key={i} className="text-justify">{item.text}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="whitespace-pre-line text-justify p-2 pl-4">
                                        {typeof unit.bibliography === 'string' ? unit.bibliography : 'Sin bibliografía específica.'}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            {plan.units.length === 0 && (
                <div className="p-4 text-center text-gray-500 italic">No hay unidades registradas.</div>
            )}
        </div>

        {/* VI. Evaluación General */}
        <div className="mb-6 border-2 border-gray-900 break-inside-avoid">
            <div className="bg-gray-200 px-3 py-1 font-bold border-b border-gray-900 text-sm print:bg-gray-200 print:print-color-adjust-exact uppercase">
                VI. EVALUACIÓN
            </div>
            <div className="p-3 text-justify whitespace-pre-line bg-white">
                {plan.evaluationSystem || 'Sin descripción general...'}
                
                <div className="mt-4 border border-gray-900 text-xs">
                     {Array.from(new Set(plan.units.map(u => u.partial || 'Primer Parcial'))).sort().map((partialName, pIdx, arr) => {
                         const evalTypeWeight = (type?: string) => {
                             if(type === 'Diagnóstica') return 0;
                             if(type === 'Formativa') return 1;
                             if(type === 'Sumativa') return 2;
                             return 3;
                         };

                         const activitiesInPartial = plan.units
                            .filter(u => (u.partial || 'Primer Parcial') === partialName)
                            .flatMap((u) => u.activities.map(a => ({...a, unitName: u.name, unitPercentage: u.unitPercentage})))
                            .filter(a => a.evaluationType)
                            .sort((a, b) => evalTypeWeight(a.evaluationType) - evalTypeWeight(b.evaluationType));

                         if (activitiesInPartial.length === 0) return null;
                         
                         const partialTotal = activitiesInPartial.reduce((sum, a) => sum + (parseFloat(a.percentage || '0') || 0), 0);

                         return (
                             <div key={partialName} className={pIdx < arr.length -1 ? 'border-b-2 border-gray-900' : ''}>
                                <div className="bg-gray-100 print:bg-gray-100 font-bold border-b border-gray-900 py-1 px-2 uppercase text-center">
                                    {partialName}
                                </div>
                                <div className="grid grid-cols-12 bg-gray-50 print:bg-gray-50 font-bold border-b border-gray-900 text-center text-[10px]">
                                    <div className="col-span-5 py-1 border-r border-gray-900">Actividad Evaluativa</div>
                                    <div className="col-span-3 py-1 border-r border-gray-900">Unidad</div>
                                    <div className="col-span-2 py-1 border-r border-gray-900">Tipo</div>
                                    <div className="col-span-2 py-1">Ponderación</div>
                                </div>
                                {activitiesInPartial.map((act, i) => (
                                    <div key={i} className="grid grid-cols-12 border-b border-gray-900 last:border-b-0">
                                        <div className="col-span-5 py-1 px-2 border-r border-gray-900 flex items-center">{act.description}</div>
                                        <div className="col-span-3 py-1 px-2 border-r border-gray-900 text-center flex flex-col items-center justify-center">
                                            <span>{act.unitName}</span>
                                            {act.unitPercentage && <span className="text-[8px] text-gray-500">({act.unitPercentage}%)</span>}
                                        </div>
                                        <div className="col-span-2 py-1 px-2 border-r border-gray-900 text-center flex items-center justify-center">{act.evaluationType}</div>
                                        <div className="col-span-2 py-1 px-2 text-center flex items-center justify-center font-bold">{act.percentage || 0}%</div>
                                    </div>
                                ))}
                                <div className="grid grid-cols-12 font-bold border-b border-gray-900 bg-gray-100 print:bg-gray-100">
                                    <div className="col-span-10 py-1 px-2 border-r border-gray-900 text-right uppercase">Total {partialName}</div>
                                    <div className="col-span-2 py-1 px-2 text-center">{partialTotal}%</div>
                                </div>
                             </div>
                         );
                     })}

                     {plan.units.flatMap(u => u.activities).filter(a => a.evaluationType).length === 0 && (
                         <div className="p-2 text-center text-gray-400 italic">No hay actividades ponderadas registradas.</div>
                    )}
                </div>
            </div>
        </div>

        {/* VII. Cronograma - NOW VISUAL */}
        <div className="mb-6 border-2 border-gray-900 break-inside-avoid">
            <div className="bg-gray-200 px-3 py-1 font-bold border-b border-gray-900 text-sm print:bg-gray-200 print:print-color-adjust-exact uppercase">
                VII. CRONOGRAMA ACADÉMICO
            </div>
            <div className="p-3 bg-white">
                {/* Visual Calendar */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', marginBottom: '12px' }}>
                    {Array.from({ length: 10 }, (_, i) => i + 2).map(m => (
                        <PreviewCalendarMonth key={m} year={2026} month={m} unitMap={unitMap} />
                    ))}
                </div>
                
                {/* Legend for Print */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '10px', marginBottom: '12px', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#dcfce7', border: '1px solid #22c55e' }}></div><span>Inicio</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#e2e8f0', border: '1px solid #94a3b8' }}></div><span>Vacaciones</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#fef3c7', border: '1px solid #f59e0b' }}></div><span>Exámenes</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#ddd6fe', border: '1px solid #7c3aed' }}></div><span>Talleres</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#fecdd3', border: '1px solid #e11d48' }}></div><span>2da Instancia</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#dc2626', border: '1px solid #991b1b' }}></div><span>Feriados</span></div>
                    {plan.units.map((u, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <div style={{ width: '8px', height: '8px', backgroundColor: UNIT_COLORS[i % 8], border: '1px solid #ccc' }}></div>
                            <span>Unidad {i+1}</span>
                        </div>
                    ))}
                </div>

                {/* Explicit Dates List */}
                <div style={{ border: '1px solid #9ca3af', padding: '8px', marginBottom: '8px' }}>
                    <div style={{ fontWeight: 'bold', borderBottom: '1px solid #e5e7eb', marginBottom: '4px', paddingBottom: '2px' }}>FECHAS DE EXÁMENES Y DESCANSO</div>
                    {EXAM_DATES.map((exam, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                            <span style={{ fontWeight: 'bold' }}>{exam.label}:</span>
                            <span>{exam.date}</span>
                        </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px', borderTop: '1px dashed #ccc', paddingTop: '2px' }}>
                        <span style={{ fontWeight: 'bold' }}>Vacaciones de invierno:</span>
                        <span>Del lunes 27 de julio al sábado 8 de agosto de 2026</span>
                    </div>
                    {/* NEW DATES */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px', borderTop: '1px dashed #ccc', paddingTop: '2px' }}>
                        <span style={{ fontWeight: 'bold' }}>Defensas de Proyecto Final:</span>
                        <span>14 al 22 de diciembre de 2026</span>
                    </div>
                </div>

                <div className="whitespace-pre-line text-justify border-t border-gray-200 pt-2 mt-2 text-[10px] text-gray-500">
                    {plan.schedule}
                </div>
            </div>
        </div>

        {/* VIII. Disposiciones */}
        <div className="mb-6 border-2 border-gray-900 break-inside-avoid">
            <div className="bg-gray-200 px-3 py-1 font-bold border-b border-gray-900 text-sm print:bg-gray-200 print:print-color-adjust-exact uppercase">
                VIII. DISPOSICIONES GENERALES
            </div>
            <div className="p-3 text-justify whitespace-pre-line bg-white">
                {plan.generalDispositions || 'Sin contenido...'}
            </div>
        </div>

        {/* IX. Bibliografía */}
        <div className="mb-6 border-2 border-gray-900 break-inside-avoid">
            <div className="bg-gray-200 px-3 py-1 font-bold border-b border-gray-900 text-sm print:bg-gray-200 print:print-color-adjust-exact uppercase">
                IX. BIBLIOGRAFÍA
            </div>
            <div className="p-3 bg-white">
                {(() => {
                    const allBib: BibliographyItem[] = [
                        ...(Array.isArray(plan.generalBibliography) ? plan.generalBibliography : (plan.generalBibliography ? [{id:'gen', text: plan.generalBibliography}] : [])),
                        ...plan.units.flatMap(u => Array.isArray(u.bibliography) ? u.bibliography : (u.bibliography ? [{id:`u${u.id}`, text: u.bibliography}] : []))
                    ];
                    
                    if (allBib.length === 0) return <div className="text-justify whitespace-pre-line">Sin bibliografía registrada.</div>;

                    const sortedBib = sortBibliography(allBib);

                    return (
                        <ul className="list-decimal pl-8 space-y-1">
                            {sortedBib.map((item, i) => (
                                <li key={i} className="text-justify pl-1">{item.text}</li>
                            ))}
                        </ul>
                    );
                })()}
            </div>
        </div>

        {/* SIGNATURE SECTION */}
        <div className="mt-24 break-inside-avoid flex flex-col items-center justify-center text-center">
            <div className="w-64 border-t border-black mb-2"></div>
            <p className="font-bold uppercase">{plan.teacherName || "Nombre del Docente"}</p>
            <p className="text-sm">Docente de la asignatura de {plan.subject || "Asignatura"}</p>
        </div>
    </div>
  );
};