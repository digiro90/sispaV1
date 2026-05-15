import React, { useState, useRef, useEffect } from 'react';
import { AcademicPlan, DidacticUnit, EMPTY_PLAN, User, ScheduleRow, UnitActivity, UnitContent, BibliographyItem } from '../types';
import { Plus, Trash2, Save, Download, Upload, ArrowLeft, Eye, Edit3, Printer, X, EyeOff, FileDown, AlertTriangle, BookOpen, Clock, CheckCircle, Info, LogOut, List, Layers, Percent, Calendar as CalendarIcon, ChevronDown, ChevronUp, Search, GraduationCap } from 'lucide-react';
import { exportPlanToExcel, parseExcelToPlan, downloadTemplate } from '../services/excelService';
import { PlanPreview } from './PlanPreview';
import { UMSS_SUBJECTS } from '../data/umssData';

interface PlanEditorProps {
  user: User;
  initialPlan?: AcademicPlan | null;
  onSave: (plan: AcademicPlan, shouldExit?: boolean) => void;
  onBack: () => void;
  onLogout: () => void;
}

// --- HIGH CONTRAST STYLES ---
const btnBase = "flex items-center justify-center font-bold rounded-lg transition-all active:scale-95 shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-offset-2 text-sm tracking-wide border-2";

const btnPrimary = `${btnBase} bg-blue-700 text-white hover:bg-blue-800 focus:ring-blue-400 border-blue-900`;
const btnSecondary = `${btnBase} bg-white text-slate-800 border-slate-400 hover:bg-slate-100 focus:ring-slate-400 hover:border-slate-600`;
const btnSuccess = `${btnBase} bg-emerald-600 text-white hover:bg-emerald-700 border-emerald-800 focus:ring-emerald-500`;
const btnDanger = `${btnBase} bg-white text-red-700 border-red-300 hover:bg-red-50 focus:ring-red-500 hover:border-red-500`;
const btnGhost = "p-2 text-slate-600 hover:text-blue-900 hover:bg-blue-100 rounded-lg transition-colors border border-transparent hover:border-blue-200";

// Inputs with thicker borders and clear focus states
const inputBase = "w-full px-4 py-3 border-2 rounded-lg text-sm font-semibold text-slate-900 transition-all shadow-sm focus:border-blue-700 focus:ring-4 focus:ring-blue-100 outline-none";
const inputEnabled = `bg-white border-slate-300 hover:border-blue-400 placeholder-slate-400 focus:bg-white`;
const inputDisabled = "bg-slate-100 border-slate-300 text-slate-500 cursor-not-allowed";

const labelBase = "block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2 ml-1";

// --- CALENDAR DATA & LOGIC ---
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

// Vibrant Unit Colors
const UNIT_COLORS = [
    '#dbeafe', // blue-100
    '#dcfce7', // green-100
    '#fae8ff', // fuchsia-100
    '#ffedd5', // orange-100
    '#fce7f3', // pink-100
    '#ccfbf1', // teal-100
    '#fef9c3', // yellow-100
    '#e0e7ff', // indigo-100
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

const getDayClass = (year: number, month: number, day: number, unitMap: Record<string, number>) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (HOLIDAYS.includes(dateStr)) return "bg-red-600 text-white font-black border border-red-800";
    const other = OTHER_EVENTS.find(e => dateStr >= e.start && dateStr <= e.end);
    if (other) {
        if (other.type === 'start') return "bg-emerald-200 text-emerald-900 font-bold border border-emerald-400";
        if (other.type === 'end') return "bg-red-200 text-red-900 font-bold border border-red-400";
        if (other.type === 'break') return "bg-slate-200 text-slate-600 font-bold border border-slate-400 diagonal-stripes"; 
    }
    const exam = EXAM_DATES.find(e => dateStr >= e.range.start && dateStr <= e.range.end);
    if (exam) {
        if (exam.type === 'workshop') return "bg-violet-200 text-violet-900 font-bold border border-violet-400";
        if (exam.type === 'second_instance') return "bg-rose-200 text-rose-900 font-bold border border-rose-400";
        return "bg-amber-200 text-amber-900 font-bold border border-amber-400";
    }
    if (unitMap[dateStr] !== undefined) {
        const colorIdx = unitMap[dateStr] % UNIT_COLORS.length;
        return `unit-marker-${colorIdx}`; 
    }
    return "bg-white text-slate-600 hover:bg-slate-50";
};

const CalendarMonth: React.FC<{ year: number, month: number, unitMap: Record<string, number> }> = ({ year, month, unitMap }) => {
    const date = new Date(year, month, 1);
    const monthName = date.toLocaleString('es-ES', { month: 'long' });
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = date.getDay() === 0 ? 6 : date.getDay() - 1; 

    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} className="h-6"></div>);
    for (let i = 1; i <= daysInMonth; i++) {
        const cls = getDayClass(year, month, i, unitMap);
        let style = {};
        if (cls.startsWith('unit-marker-')) {
            const idx = parseInt(cls.split('-')[2]);
            style = { backgroundColor: UNIT_COLORS[idx], color: '#1e293b', fontWeight: '700', border: '1px solid rgba(0,0,0,0.2)' };
        }
        days.push(<div key={i} className={`h-6 flex items-center justify-center text-[10px] rounded-sm cursor-default ${!cls.startsWith('unit-marker-') ? cls : ''}`} style={style}>{i}</div>);
    }

    return (
        <div className="border-2 border-slate-300 rounded-lg overflow-hidden bg-white shadow-md">
            <div className="bg-slate-100 text-center py-1 border-b-2 border-slate-300">
                <span className="text-xs font-black text-slate-800 uppercase">{monthName}</span>
            </div>
            <div className="grid grid-cols-7 gap-px bg-slate-300 p-px">
                {['L','M','M','J','V','S','D'].map((d, i) => (
                    <div key={i} className="bg-white text-[9px] text-center font-black text-slate-600 py-0.5">{d}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-0.5 p-1 bg-slate-50">
                {days}
            </div>
        </div>
    );
};

const Calendar2026: React.FC<{ units: DidacticUnit[] }> = ({ units }) => {
    const months = Array.from({ length: 10 }, (_, i) => i + 2); // Mar-Dec
    const unitMap = createDateToUnitMap(units);
    
    return (
        <div className="mt-4">
            <div className="flex flex-wrap gap-4 mb-6 justify-center text-xs border-b-2 border-slate-200 pb-4 bg-white p-3 rounded-lg shadow-sm border">
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-200 border-2 border-emerald-400 rounded-sm"></div><span className="font-bold text-slate-800">Inicio/Reinicio</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-slate-200 border-2 border-slate-400 rounded-sm"></div><span className="font-bold text-slate-800">Vacaciones</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-amber-200 border-2 border-amber-400 rounded-sm"></div><span className="font-bold text-slate-800">Exámenes</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-violet-200 border-2 border-violet-400 rounded-sm"></div><span className="font-bold text-slate-800">Talleres</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-rose-200 border-2 border-rose-400 rounded-sm"></div><span className="font-bold text-slate-800">2da Instancia</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-red-600 border-2 border-red-800 rounded-sm"></div><span className="font-bold text-slate-800">Feriados</span></div>
                {units.length > 0 && (
                    <div className="flex items-center gap-2 ml-2 pl-2 border-l-2 border-slate-300">
                        <span className="font-black text-slate-900">UNIDADES:</span>
                        {units.map((u, i) => (
                            <div key={u.id} className="flex items-center gap-1" title={u.name}>
                                <div className="w-4 h-4 rounded-full border border-slate-300 shadow-sm" style={{backgroundColor: UNIT_COLORS[i % 8]}}></div>
                                <span className="text-[10px] font-bold text-slate-600">{i+1}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {months.map(m => <CalendarMonth key={m} year={2026} month={m} unitMap={unitMap} />)}
            </div>
        </div>
    );
};

const SectionTitle = ({ title, num }: { title: string; num: string }) => (
  <div className="flex items-center space-x-4 mb-8 mt-12 pb-3 border-b-4 border-blue-900">
    <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-900 text-white font-black text-lg shadow-lg">
      {num.replace('.', '')}
    </span>
    <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">{title}</h2>
  </div>
);

const InputField = ({ label, value, onChange, placeholder = "", type = "text", className = "", readOnly = false }: any) => (
  <div className={`group ${className}`}>
    <label className={labelBase}>{label}</label>
    <input
      type={type}
      readOnly={readOnly}
      className={`${inputBase} ${readOnly ? inputDisabled : inputEnabled}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      spellCheck={true}
      lang="es"
    />
  </div>
);

const SelectField = ({ label, value, onChange, options, className = "" }: any) => (
  <div className={`group ${className}`}>
    <label className={labelBase}>{label}</label>
    <div className="relative">
        <select
        className={`${inputBase} ${inputEnabled} appearance-none pr-10`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        >
            {options.map((opt: {value: string, label: string}) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-500">
            <ChevronDown className="w-5 h-5" />
        </div>
    </div>
  </div>
);

const TextAreaField = ({ label, value, onChange, rows = 4, className = "" }: any) => (
  <div className={`group mb-8 ${className}`}>
    <label className={labelBase}>{label}</label>
    <textarea
      className={`${inputBase} ${inputEnabled} resize-y min-h-[120px]`}
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={true}
      lang="es"
    />
  </div>
);

// Week options generator
const getWeekOptions = (maxWeeks: number) => {
    if (maxWeeks <= 0) return [{ value: '0', label: 'Sin semanas disponibles' }];
    return Array.from({length: maxWeeks}, (_, i) => ({ 
        value: (i + 1).toString(), 
        label: `${i + 1} Semana${i === 0 ? '' : 's'}` 
    }));
};

const partialOptions = [
    { value: 'Primer Parcial', label: 'Primer Parcial' },
    { value: 'Segundo Parcial', label: 'Segundo Parcial' },
    { value: 'Tercer Parcial', label: 'Tercer Parcial' },
    { value: 'Cuarto Parcial', label: 'Cuarto Parcial' },
];

// --- BIBLIOGRAPHY HELPERS ---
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

const BibliographyList = ({ items, onAdd, onRemove, placeholder }: { items: BibliographyItem[], onAdd: (text: string) => void, onRemove: (id: string) => void, placeholder?: string }) => {
    const [text, setText] = useState('');
    return (
        <div className="bg-slate-50 border-2 border-slate-300 rounded-lg p-5">
            <div className="flex gap-3 mb-4">
                <input 
                    type="text" 
                    className={`${inputBase} ${inputEnabled} border-slate-300`}
                    placeholder={placeholder || "Añadir referencia bibliográfica (Ej: Autor. (Año). Título...)"}
                    value={text}
                    onChange={e => setText(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            if(text.trim()) { onAdd(text); setText(''); }
                        }
                    }}
                />
                <button onClick={() => { if(text.trim()) { onAdd(text); setText(''); } }} className={`${btnSecondary} px-4 border-2 bg-slate-200 hover:bg-white`}>
                    <Plus className="w-6 h-6 text-slate-700" />
                </button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {items.length > 0 ? items.map(item => (
                    <div key={item.id} className="flex justify-between items-start bg-white p-3 rounded-lg border border-slate-300 text-sm shadow-sm font-medium hover:border-blue-300 transition-colors">
                        <span className="text-slate-800">{item.text}</span>
                        <button onClick={() => onRemove(item.id)} className="text-slate-400 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded ml-2 flex-shrink-0">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                )) : (
                    <p className="text-xs text-slate-400 font-bold uppercase text-center py-4 border-2 border-dashed border-slate-300 rounded-lg">Sin bibliografía registrada</p>
                )}
            </div>
        </div>
    );
};

export default function PlanEditor({ user, initialPlan, onSave, onBack, onLogout }: PlanEditorProps) {
  const [plan, setPlan] = useState<AcademicPlan>(() => {
      const p = initialPlan || {
        ...EMPTY_PLAN,
        teacherName: user.name, 
        sisCode: user.code,     
        email: user.institutionalEmail || user.email,
        phone: user.phone || '',
        cellphone: user.cellphone || '',
        id: Math.random().toString(36).substr(2, 9),
        userId: user.code,
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL" // Set default career
      };
      
      // Migration Logic for Legacy Data
      const migratedUnits = p.units.map(u => ({
          ...u,
          bibliography: Array.isArray(u.bibliography) 
            ? u.bibliography 
            : (u.bibliography ? [{ id: Math.random().toString(36).substr(2, 9), text: u.bibliography as unknown as string }] : [])
      }));

      const migratedGeneralBib = Array.isArray(p.generalBibliography)
        ? p.generalBibliography
        : (p.generalBibliography ? [{ id: Math.random().toString(36).substr(2, 9), text: p.generalBibliography as unknown as string }] : []);

      return { ...p, units: migratedUnits, generalBibliography: migratedGeneralBib, career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL" };
  });
  
  // Ignore internal database as requested
  const availableSubjects: any[] = []; 
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [editingActivityId, setEditingActivityId] = useState<string | null>(null);
  const [editingUnitId, setEditingUnitId] = useState<string | null>(null);
  const [newContentText, setNewContentText] = useState('');
  const [newActivity, setNewActivity] = useState<{
      type: 'Supervisada'|'Autónoma', desc: string, hours: string, relatedContentId: string, evaluationType: 'Diagnóstica' | 'Formativa' | 'Sumativa', percentage: string, activityCategory: 'Interacción' | 'Investigación' | ''
  }>({
      type: 'Supervisada', desc: '', hours: '', relatedContentId: '', evaluationType: 'Formativa', percentage: '', activityCategory: ''
  });

  if (!plan.scheduleRows) {
      setPlan(p => ({ ...p, scheduleRows: [{ day: '', time: '', classroom: '' }] }));
  }
  
  const [showPreview, setShowPreview] = useState(window.innerWidth >= 1024);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth < 1024) { /* Keep preference */ } };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-save logic
  useEffect(() => {
      const autoSave = async () => {
          console.log("Auto-saving...");
          try {
              await onSave(plan, false); // Auto-save should NOT exit
              setLastSaved(new Date());
          } catch (error) {
              console.error("Auto-save failed:", error);
          }
      };

      // Initial save on mount (creation)
      autoSave();

      // Interval for periodic save (every 2 minutes)
      const intervalId = setInterval(autoSave, 120000);

      return () => clearInterval(intervalId);
  }, [plan, onSave]); // Re-run if plan changes to ensure latest state is captured by closure, though onSave might be stable. 
  // Optimization: In a real app, we might want to debounce this or check if plan actually changed.
  // For now, saving every 2 mins regardless of change is simple and robust.

  const handleChange = (field: keyof AcademicPlan, value: any) => setPlan(prev => ({ ...prev, [field]: value }));

  const calculateCredits = (weeklyHours: number) => {
      const annualAcademicHours = weeklyHours * 40;
      const annualClockHours = annualAcademicHours * 0.75;
      const credits = annualClockHours / 30;
      return (Math.floor(credits) + (credits % 1 > 0.5 ? 1 : 0)).toString();
  };

  const getUnitTotalPercentage = (unit: DidacticUnit, excludeActivityId?: string) => {
      return unit.activities.filter(a => a.id !== excludeActivityId).reduce((sum, a) => sum + (parseFloat(a.percentage || '0') || 0), 0);
  };

  const getPartialTotalPercentage = (partialName: string, excludeActivityId?: string) => {
      return plan.units
          .filter(u => (u.partial || 'Primer Parcial') === partialName)
          .reduce((total, u) => {
              const unitTotal = u.activities
                  .filter(a => a.id !== excludeActivityId)
                  .reduce((sum, a) => sum + (parseFloat(a.percentage || '0') || 0), 0);
              return total + unitTotal;
          }, 0);
  };

  const getPartialUnitsTotalPercentage = (partialName: string, excludeUnitId?: string) => {
      return plan.units
          .filter(u => (u.partial || 'Primer Parcial') === partialName && u.id !== excludeUnitId)
          .reduce((sum, u) => sum + (parseFloat(u.unitPercentage || '0') || 0), 0);
  };
  
  const handleSaveWrapper = (shouldExit: boolean = false) => {
      // Validate Partials
      const partials: string[] = Array.from(new Set(plan.units.map(u => u.partial || 'Primer Parcial')));
      const invalidPartials = partials.filter(p => {
          // Check if unit percentages sum to 100
          const totalUnits = getPartialUnitsTotalPercentage(p);
          return Math.abs(totalUnits - 100) > 0.1;
      });

      if (invalidPartials.length > 0) {
          setAlertMessage(`Atención: La suma de los porcentajes de las unidades en los siguientes parciales no es 100%: ${invalidPartials.join(', ')}. Por favor ajuste los valores.`);
          return;
      }
      
      // Also check activities within units match unit percentage
      const invalidUnits = plan.units.filter(u => {
          const unitTotal = getUnitTotalPercentage(u);
          const unitTarget = parseFloat(u.unitPercentage || '0');
          return Math.abs(unitTotal - unitTarget) > 0.1;
      });

      if (invalidUnits.length > 0) {
          setAlertMessage(`Atención: Las actividades de las siguientes unidades no suman el porcentaje asignado a la unidad (${invalidUnits.map(u => u.name || 'Sin nombre').join(', ')}).`);
          return;
      }

      onSave(plan, shouldExit);
  };

  const handleHoursWeekChange = (val: string) => {
      const num = parseFloat(val);
      if (!isNaN(num)) {
          setPlan(prev => ({
              ...prev, hoursPerWeek: val, hoursPerMonth: (num * 4).toString(), hoursPerYear: (num * 40).toString(), academicCredits: calculateCredits(num)
          }));
      } else {
           setPlan(prev => ({ ...prev, hoursPerWeek: val }));
      }
  };

  const validateAutonomousHours = (unit: DidacticUnit, proposedActivity?: UnitActivity, isUpdate: boolean = false) => {
      let currentTotal = unit.activities.filter(a => a.type === 'Autónoma').filter(a => isUpdate ? a.id !== editingActivityId : true).reduce((sum, a) => sum + (parseFloat(a.hours) || 0), 0);
      if (proposedActivity && proposedActivity.type === 'Autónoma') currentTotal += (parseFloat(proposedActivity.hours) || 0);
      const hoursPerWeek = parseFloat(plan.hoursPerWeek) || 0;
      const durationWeeks = parseFloat(unit.duration) || 0;
      const maxAutoHours = (hoursPerWeek * durationWeeks) / 2;
      if (durationWeeks > 0 && hoursPerWeek > 0 && currentTotal > maxAutoHours) {
          setAlertMessage(`Está excediendo la carga horaria autónoma recomendable (${maxAutoHours} hrs para esta unidad).`);
          return false;
      }
      return true;
  };

  const handleUnitChange = (id: string, field: keyof DidacticUnit, value: any) => {
    if (field === 'duration') {
        const unit = plan.units.find(u => u.id === id);
        if (unit) validateAutonomousHours({ ...unit, duration: value });
    }
    
    if (field === 'unitPercentage') {
        const unit = plan.units.find(u => u.id === id);
        if (unit) {
            const partialName = unit.partial || 'Primer Parcial';
            const currentPartialTotal = getPartialUnitsTotalPercentage(partialName, id);
            const newValue = parseFloat(value || '0');
            
            if (currentPartialTotal + newValue > 100) {
                setAlertMessage(`La suma de los porcentajes de las unidades del ${partialName} excedería el 100% (Total actual: ${currentPartialTotal}%, Nuevo: ${newValue}%). Ajuste los valores.`);
                return;
            }
        }
    }

    if (field === 'partial') {
        // Check if moving to this partial would exceed 100%
        const unit = plan.units.find(u => u.id === id);
        if (unit) {
             const targetPartial = value;
             const unitPercentage = parseFloat(unit.unitPercentage || '0');
             const targetPartialTotal = getPartialUnitsTotalPercentage(targetPartial); // Don't exclude self as self is not yet in target partial (or is it? partial field is changing)
             // Actually, getPartialUnitsTotalPercentage filters by partial name. Since we haven't updated state yet, the unit is still in the OLD partial.
             // So getPartialUnitsTotalPercentage(targetPartial) returns sum of units CURRENTLY in target partial.
             
             if (targetPartialTotal + unitPercentage > 100) {
                 setAlertMessage(`No se puede mover la unidad al ${targetPartial} porque la suma de porcentajes excedería el 100%.`);
                 return;
             }
        }
    }

    setPlan(prev => ({ ...prev, units: prev.units.map(u => u.id === id ? { ...u, [field]: value } : u) }));
  };

  const addContentToUnit = (unitId: string) => {
      if (!newContentText.trim()) return;
      const newItem: UnitContent = { id: Math.random().toString(36).substr(2, 9), text: newContentText };
      const unit = plan.units.find(u => u.id === unitId);
      if(unit) {
          handleUnitChange(unitId, 'content', [...(Array.isArray(unit.content) ? unit.content : []), newItem]);
          setNewContentText('');
      }
  };

  const removeContentFromUnit = (unitId: string, contentId: string) => {
      const unit = plan.units.find(u => u.id === unitId);
      if(unit && Array.isArray(unit.content)) handleUnitChange(unitId, 'content', unit.content.filter(c => c.id !== contentId));
  };

  const prepareEditActivity = (unit: DidacticUnit, activity: UnitActivity) => {
      setEditingActivityId(activity.id); setEditingUnitId(unit.id);
      setNewActivity({
          type: activity.type, desc: activity.description, hours: activity.hours, relatedContentId: activity.relatedContentId || '', evaluationType: activity.evaluationType || 'Formativa', percentage: activity.percentage || '', activityCategory: activity.activityCategory || ''
      });
  };

  const cancelEditActivity = () => {
      setEditingActivityId(null); setEditingUnitId(null);
      setNewActivity({ type: 'Supervisada', desc: '', hours: '', relatedContentId: '', evaluationType: 'Formativa', percentage: '', activityCategory: '' });
  };

  const handleNewActivityChange = (field: string, value: any) => {
      let updated = { ...newActivity, [field]: value };
      if (field === 'evaluationType' && value === 'Diagnóstica') updated.percentage = '0';
      setNewActivity(updated);
  };

  const addOrUpdateActivity = (unitId: string) => {
      if (!newActivity.desc.trim()) return;
      const unit = plan.units.find(u => u.id === unitId); if(!unit) return;
      const isUpdate = !!editingActivityId;

      // Validation: Check Unit Total
      const unitPercentageLimit = parseFloat(unit.unitPercentage || '0');
      const newPercentage = parseFloat(newActivity.percentage || '0');

      if (newPercentage > 0) {
          if (unitPercentageLimit <= 0) {
               setAlertMessage("Debe asignar un porcentaje (valor) a la unidad antes de agregar actividades evaluables.");
               return;
          }

          const currentUnitTotal = getUnitTotalPercentage(unit, isUpdate ? editingActivityId! : undefined);
          
          if (currentUnitTotal + newPercentage > unitPercentageLimit) {
              setAlertMessage(`La suma de actividades de esta unidad excedería el porcentaje asignado a la unidad (${unitPercentageLimit}%). Total actual: ${currentUnitTotal}%, Nuevo: ${newPercentage}%.`);
              return;
          }
      }

      const activityPayload: UnitActivity = {
          id: isUpdate ? editingActivityId! : Math.random().toString(36).substr(2, 9),
          type: newActivity.type, description: newActivity.desc, hours: newActivity.type === 'Autónoma' ? newActivity.hours : '',
          relatedContentId: newActivity.relatedContentId, evaluationType: newActivity.evaluationType, percentage: newActivity.percentage,
          activityCategory: newActivity.activityCategory as 'Interacción' | 'Investigación' | undefined
      };

      if (validateAutonomousHours(unit, activityPayload, isUpdate)) {
          setPlan(prev => ({
              ...prev, units: prev.units.map(u => u.id === unitId ? (isUpdate ? { ...u, activities: u.activities.map(a => a.id === editingActivityId ? activityPayload : a) } : { ...u, activities: [...(u.activities || []), activityPayload] }) : u)
          }));
          cancelEditActivity(); 
      }
  };

  const removeActivity = (unitId: string, activityId: string) => {
       if (editingActivityId === activityId) cancelEditActivity();
       setPlan(prev => ({ ...prev, units: prev.units.map(u => u.id === unitId ? { ...u, activities: u.activities.filter(a => a.id !== activityId) } : u) }));
  };

  const addBibliographyToUnit = (unitId: string, text: string) => {
      const unit = plan.units.find(u => u.id === unitId);
      if(unit) {
          const newItem: BibliographyItem = { id: Math.random().toString(36).substr(2, 9), text };
          handleUnitChange(unitId, 'bibliography', [...unit.bibliography, newItem]);
      }
  };

  const removeBibliographyFromUnit = (unitId: string, itemId: string) => {
      const unit = plan.units.find(u => u.id === unitId);
      if(unit) {
          handleUnitChange(unitId, 'bibliography', unit.bibliography.filter(i => i.id !== itemId));
      }
  };

  const addGeneralBibliography = (text: string) => {
      const newItem: BibliographyItem = { id: Math.random().toString(36).substr(2, 9), text };
      setPlan(prev => ({ ...prev, generalBibliography: [...prev.generalBibliography, newItem] }));
  };

  const removeGeneralBibliography = (itemId: string) => {
      setPlan(prev => ({ ...prev, generalBibliography: prev.generalBibliography.filter(i => i.id !== itemId) }));
  };

  const addUnit = () => {
    if (plan.units.length >= 8) { setAlertMessage("Ha alcanzado el límite máximo de 8 unidades didácticas."); return; }
    const usedWeeks = plan.units.reduce((acc, u) => acc + parseInt(u.duration || '0'), 0);
    if (usedWeeks >= 40) { setAlertMessage("Ha alcanzado el límite máximo de 40 semanas académicas."); return; }

    const newUnit: DidacticUnit = {
      id: Math.random().toString(36).substr(2, 9), name: '', duration: '1', partial: 'Primer Parcial', objective: '', content: [], methodology: '', evaluation: '', bibliography: [], activities: [] 
    };
    setPlan(prev => ({ ...prev, units: [...prev.units, newUnit] }));
  };

  const removeUnit = (id: string) => setPlan(prev => ({ ...prev, units: prev.units.filter(u => u.id !== id) }));
  
  const updateSchedule = (index: number, field: keyof ScheduleRow, value: string) => {
      const newRows = [...(plan.scheduleRows || [])]; newRows[index] = { ...newRows[index], [field]: value };
      setPlan(prev => ({ ...prev, scheduleRows: newRows }));
  };

  const updateScheduleTime = (index: number, type: 'start' | 'end', value: string) => {
      const newRows = [...(plan.scheduleRows || [])];
      const parts = (newRows[index].time || '').split('-').map(s => s.trim());
      const newTime = (type === 'start' ? value : parts[0] || '') + ' - ' + (type === 'end' ? value : parts[1] || '');
      newRows[index] = { ...newRows[index], time: newTime.replace(/^- | -$/g, '') };
      setPlan(prev => ({ ...prev, scheduleRows: newRows }));
  };

  const getScheduleTimeParts = (timeStr: string) => {
      const parts = (timeStr || '').split('-').map(s => s.trim());
      return { start: parts[0] || '', end: parts[1] || '' };
  };
  
  const addScheduleRow = () => { if (plan.scheduleRows.length < 3) setPlan(prev => ({ ...prev, scheduleRows: [...prev.scheduleRows, { day: '', time: '', classroom: '' }] })); };
  const removeScheduleRow = (index: number) => setPlan(prev => ({ ...prev, scheduleRows: plan.scheduleRows.filter((_, i) => i !== index) }));

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const parsed = await parseExcelToPlan(e.target.files[0]);
        setPlan(prev => ({ ...prev, ...parsed, id: prev.id, userId: prev.userId }));
        alert("Plan importado correctamente.");
      } catch (err) { console.error(err); alert("Error al importar el archivo Excel."); }
    }
  };

  const printPDF = () => { window.print(); };
  const downloadPDF = () => {
      const element = document.getElementById('plan-preview'); if (!element) return;
      setIsGeneratingPdf(true);
      const opt = { margin: [15, 15, 15, 15], filename: `Plan_Global_${plan.subject || 'Documento'}.pdf`, image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 2, useCORS: true, letterRendering: true }, jsPDF: { unit: 'mm', format: 'letter', orientation: 'portrait' }, pagebreak: { mode: ['avoid-all', 'css', 'legacy'] } };
      const html2pdf = (window as any).html2pdf;
      if (typeof html2pdf === 'function') { html2pdf().set(opt).from(element).save().then(() => setIsGeneratingPdf(false)).catch((err: any) => { console.error(err); setIsGeneratingPdf(false); alert("Error al generar el PDF."); });
      } else { alert("La librería PDF no está cargada. Intente imprimir."); setIsGeneratingPdf(false); }
  };

  const totalAutonomousHours = plan.units.reduce((total, unit) => {
      return total + (unit.activities || [])
          .filter(a => a.type === 'Autónoma')
          .reduce((sum, a) => sum + (parseFloat(a.hours) || 0), 0);
  }, 0);
  
  const autonomousCredits = totalAutonomousHours * 0.25;
  const baseCredits = parseFloat(plan.academicCredits) || 0;
  const totalCredits = baseCredits + autonomousCredits;

  return (
    <div className="flex flex-col h-screen bg-slate-100 overflow-hidden font-sans print:h-auto print:overflow-visible">
        
        {/* Alert */}
        {alertMessage && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full animate-bounce-in border-l-8 border-amber-500">
                    <div className="flex items-start">
                        <AlertTriangle className="h-8 w-8 text-amber-500 flex-shrink-0" />
                        <div className="ml-4">
                            <h3 className="text-xl font-black text-slate-900">Atención</h3>
                            <div className="mt-2 text-sm text-slate-700 font-bold">{alertMessage}</div>
                            <button
                                type="button"
                                className="mt-6 w-full inline-flex justify-center rounded-lg border border-transparent shadow-md px-4 py-3 bg-amber-600 text-base font-black text-white hover:bg-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-300 sm:text-sm transition-all"
                                onClick={() => setAlertMessage(null)}
                            >
                                ENTENDIDO
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Top Bar - HIGH CONTRAST */}
        <header className="bg-white border-b-2 border-slate-300 shadow-sm z-10 flex-none px-6 py-4 flex items-center justify-between print:hidden">
             <div className="flex items-center gap-4">
                <button onClick={onBack} className={btnGhost}>
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">Editor de Plan</h1>
                    <div className="flex flex-col">
                        <p className="text-xs text-slate-500 font-bold uppercase hidden sm:block">
                            {plan.subject ? `Editando: ${plan.subject}` : 'Creando nuevo documento'}
                        </p>
                        {lastSaved && (
                            <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                Guardado: {lastSaved.toLocaleTimeString()}
                            </p>
                        )}
                    </div>
                </div>
             </div>
             
             <div className="flex items-center gap-3">
                 <button 
                    onClick={() => setShowPreview(!showPreview)} 
                    className={`px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-bold transition-all border-2 shadow-sm ${showPreview ? 'bg-blue-100 text-blue-900 border-blue-300' : 'text-slate-700 border-slate-300 hover:bg-slate-100'}`}
                 >
                    {showPreview ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    <span className="hidden xl:inline">{showPreview ? "OCULTAR VISTA" : "VISTA PREVIA"}</span>
                 </button>

                 <div className="h-10 w-px bg-slate-300 mx-2 hidden md:block"></div>

                <div className="hidden md:flex gap-3">
                    <button onClick={downloadTemplate} className={`${btnSecondary} px-4 py-2.5`}>
                        <Download className="w-5 h-5 mr-2 text-slate-600" /> Plantilla
                    </button>
                    <input type="file" ref={fileInputRef} className="hidden" accept=".xlsx, .xls" onChange={handleFileUpload} />
                    <button onClick={() => fileInputRef.current?.click()} className={`${btnSecondary} px-4 py-2.5`}>
                        <Upload className="w-5 h-5 mr-2 text-slate-600" /> Importar
                    </button>
                    
                     <div className="flex bg-white rounded-lg shadow-md border-2 border-slate-300 p-0.5">
                        <button onClick={printPDF} className="flex items-center px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 rounded transition-all">
                            <Printer className="w-5 h-5 mr-2" /> Imprimir
                        </button>
                        <div className="w-0.5 bg-slate-300 my-1 mx-1"></div>
                        <button onClick={downloadPDF} disabled={isGeneratingPdf} className="flex items-center px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 rounded transition-all">
                            <FileDown className="w-5 h-5 mr-2" /> {isGeneratingPdf ? '...' : 'PDF'}
                        </button>
                    </div>

                    <button onClick={() => exportPlanToExcel(plan)} className={`${btnSuccess} px-4 py-2.5`}>
                        <Download className="w-5 h-5 mr-2" /> Excel
                    </button>
                    <button onClick={() => handleSaveWrapper(false)} className={`${btnPrimary} px-6 py-2.5 shadow-blue-200`}>
                        <Save className="w-5 h-5 mr-2" /> GUARDAR
                    </button>
                </div>
                
                 <div className="h-10 w-px bg-slate-300 mx-2 hidden md:block"></div>

                 <button 
                    onClick={onLogout}
                    className="p-2.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
                    title="Cerrar Sesión"
                 >
                    <LogOut className="w-6 h-6" />
                 </button>
             </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden print:overflow-visible print:h-auto print:block">
            {/* Editor Pane */}
            <div className={`
                flex-1 overflow-y-auto p-6 md:p-12 transition-all duration-300 print:hidden scroll-smooth bg-slate-100
                ${showPreview ? 'hidden lg:block lg:w-1/2' : 'block w-full max-w-5xl mx-auto'} 
            `}>
                <div className="space-y-10 pb-40">
                    
                    {/* Identification Card */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-t-8 border-blue-900 border-x border-b border-slate-300 relative">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-slate-100">
                             <div className="p-3 bg-blue-100 rounded-lg text-blue-900"><GraduationCap className="w-6 h-6" /></div>
                             <h2 className="text-xl font-black text-slate-800 uppercase">I. Identificación Académica</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <InputField label="Carrera" value={plan.career} onChange={() => {}} readOnly={true} className="bg-slate-50" />
                            
                            {/* Auto-fill Dropdown (Hidden/Ignored as per request) */}
                            {availableSubjects.length > 0 ? (
                                <div className="group">
                                    <label className={labelBase + " text-blue-800"}>ASIGNATURA (SELECCIONAR)</label>
                                    <div className="relative">
                                        <select
                                            className={`${inputBase} ${inputEnabled} appearance-none pr-10 font-bold text-blue-900 border-blue-200 focus:border-blue-600 focus:ring-blue-100`}
                                            value={plan.subject && plan.group ? `${plan.subject}-${plan.group}` : ""}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (!val) return;
                                                const selected = availableSubjects.find(s => `${s.subject}-${s.group}` === val);
                                                if (selected) {
                                                    setPlan(prev => ({
                                                        ...prev,
                                                        subject: selected.subject,
                                                        career: selected.career,
                                                        group: selected.group,
                                                        sigla: selected.sigla,
                                                        level: selected.level,
                                                        prerequisites: selected.prerequisites,
                                                        hoursPerWeek: selected.workload,
                                                        hoursPerMonth: ((parseFloat(selected.workload)||0)*4).toString(),
                                                        hoursPerYear: ((parseFloat(selected.workload)||0)*40).toString(),
                                                        academicCredits: calculateCredits(parseFloat(selected.workload)||0),
                                                        generalObjectives: selected.objectives,
                                                        email: selected.email,
                                                        phone: selected.phone,
                                                        cellphone: selected.cellphone,
                                                        address: selected.address,
                                                    }));
                                                }
                                            }}
                                        >
                                            <option value="" disabled>-- Seleccionar Asignatura Asignada --</option>
                                            {availableSubjects.map((s: any, i: number) => (
                                                <option key={i} value={`${s.subject}-${s.group}`}>
                                                    {s.subject} (Gr. {s.group})
                                                </option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                                            <ChevronDown className="h-5 w-5 text-blue-800" />
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-bold text-blue-600 mt-1.5 flex items-center gap-1"><Info className="w-3 h-3"/> Completará carrera, grupo, carga horaria y objetivos generales automáticamente.</p>
                                </div>
                            ) : (
                                <InputField label="Asignatura" value={plan.subject} onChange={(v: string) => handleChange('subject', v)} placeholder="Ej: Diseño Urbano I" />
                            )}

                            <InputField label="Grupo" value={plan.group} onChange={(v: string) => handleChange('group', v)} placeholder="Ej: 01" />
                            <InputField label="Sigla" value={plan.sigla} onChange={(v: string) => handleChange('sigla', v)} placeholder="Ej: ARQ-101" />
                            <InputField label="Código SIS (Docente)" value={plan.sisCode} onChange={(v: string) => handleChange('sisCode', v)} />
                            
                            <SelectField 
                                label="Nivel" 
                                value={plan.level} 
                                onChange={(v: string) => handleChange('level', v)} 
                                options={[
                                    { value: '', label: 'Seleccionar...' },
                                    { value: 'PRIMER AÑO', label: 'PRIMER AÑO' },
                                    { value: 'SEGUNDO AÑO', label: 'SEGUNDO AÑO' },
                                    { value: 'TERCER AÑO', label: 'TERCER AÑO' },
                                    { value: 'CUARTO AÑO', label: 'CUARTO AÑO' },
                                    { value: 'QUINTO AÑO', label: 'QUINTO AÑO' }
                                ]}
                            />
                            
                            <InputField className="md:col-span-1" label="Pre-requisitos" value={plan.prerequisites} onChange={(v: string) => handleChange('prerequisites', v)} placeholder="Ninguno" />
                        </div>
                        
                        {/* Schedule Section */}
                        <div className="mt-8 pt-8 border-t-2 border-slate-200">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded">Horarios y Aulas</h3>
                                {plan.scheduleRows.length < 3 && (
                                    <button onClick={addScheduleRow} className={`${btnPrimary} px-3 py-1.5 text-xs shadow-none`}>
                                        <Plus className="w-4 h-4 mr-1" /> AÑADIR HORARIO
                                    </button>
                                )}
                            </div>
                            <div className="space-y-4">
                                {plan.scheduleRows.map((row, idx) => {
                                    const { start, end } = getScheduleTimeParts(row.time);
                                    return (
                                        <div key={idx} className="flex flex-col sm:flex-row gap-4 items-end bg-slate-50 p-5 rounded-lg border-2 border-slate-200 hover:border-blue-300 transition-colors">
                                            <div className="w-full sm:w-1/4">
                                                <label className={labelBase}>DÍA</label>
                                                <div className="relative">
                                                    <select
                                                        className={`${inputBase} ${inputEnabled} appearance-none`}
                                                        value={row.day}
                                                        onChange={e => updateSchedule(idx, 'day', e.target.value)}
                                                    >
                                                        <option value="">Seleccionar...</option>
                                                        {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'].map(d => (
                                                            <option key={d} value={d}>{d}</option>
                                                        ))}
                                                    </select>
                                                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-500 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div className="flex-1 grid grid-cols-2 gap-4 w-full">
                                                <div>
                                                    <label className={labelBase}>ENTRADA</label>
                                                    <input type="text" className={`${inputBase} ${inputEnabled}`} value={start} onChange={e => updateScheduleTime(idx, 'start', e.target.value)} placeholder="10:30" />
                                                </div>
                                                <div>
                                                    <label className={labelBase}>SALIDA</label>
                                                    <input type="text" className={`${inputBase} ${inputEnabled}`} value={end} onChange={e => updateScheduleTime(idx, 'end', e.target.value)} placeholder="12:00" />
                                                </div>
                                            </div>
                                            <div className="w-full sm:w-1/4">
                                                <label className={labelBase}>AULA</label>
                                                <input type="text" className={`${inputBase} ${inputEnabled}`} value={row.classroom} onChange={e => updateSchedule(idx, 'classroom', e.target.value)} placeholder="604" />
                                            </div>
                                            {plan.scheduleRows.length > 1 && (
                                                <button onClick={() => removeScheduleRow(idx)} className="p-3 text-red-500 hover:text-white hover:bg-red-500 rounded-lg transition-all border-2 border-red-100 hover:border-red-600 self-end sm:mb-0.5">
                                                    <X className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Credits Section */}
                         <div className="mt-8 pt-8 border-t-2 border-slate-200">
                            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 bg-slate-100 px-3 py-1 rounded inline-block">Carga Horaria y Créditos</h3>
                            <div className="bg-blue-50/50 p-6 rounded-xl border-2 border-blue-100 space-y-6">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    <InputField label="Semanal" value={plan.hoursPerWeek} onChange={handleHoursWeekChange} className="bg-white" placeholder="0" type="number" />
                                    <InputField label="Mensual (x4)" value={plan.hoursPerMonth} onChange={(v:string) => handleChange('hoursPerMonth', v)} className="bg-white" readOnly />
                                    <InputField label="Anual (x40)" value={plan.hoursPerYear} onChange={(v:string) => handleChange('hoursPerYear', v)} className="bg-white" readOnly />
                                    <InputField label="Créditos (Base)" value={plan.academicCredits} onChange={(v: string) => handleChange('academicCredits', v)} className="bg-white font-black text-blue-800 border-blue-200" readOnly />
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t-2 border-blue-200 border-dashed">
                                    <div className="md:col-span-2">
                                         <InputField label="Horas Aprendizaje Autónomo (Total)" value={totalAutonomousHours.toString()} readOnly className="bg-white" />
                                    </div>
                                    <InputField label="Créditos Autónomos" value={autonomousCredits.toFixed(2)} readOnly className="bg-white" />
                                    
                                    <div className="relative">
                                        <InputField label="Total Créditos" value={totalCredits.toFixed(2)} readOnly className="bg-white font-black text-emerald-800 border-emerald-200 ring-2 ring-emerald-50" />
                                        <div className="absolute top-8 right-3 pointer-events-none">
                                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-8 pt-8 border-t-2 border-slate-200">
                            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 bg-slate-100 px-3 py-1 rounded inline-block">Contacto Docente</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField label="Nombre" value={plan.teacherName} onChange={(v: string) => handleChange('teacherName', v)} readOnly />
                                <InputField label="Email" value={plan.email} onChange={(v: string) => handleChange('email', v)} />
                                <InputField label="Teléfono" value={plan.phone} onChange={(v: string) => handleChange('phone', v)} />
                                <InputField label="Celular" value={plan.cellphone} onChange={(v: string) => handleChange('cellphone', v)} />
                                <InputField label="Dirección" value={plan.address} onChange={(v: string) => handleChange('address', v)} className="md:col-span-2" />
                            </div>
                        </div>
                    </div>

                    {/* General Text Sections */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-slate-200">
                         <SectionTitle num="II." title="Justificación" />
                         <TextAreaField label="Descripción General" value={plan.justification} onChange={(v: string) => handleChange('justification', v)} />
                         
                         <SectionTitle num="III." title="Propósitos" />
                         <TextAreaField label="Propósitos Generales" value={plan.purposes} onChange={(v: string) => handleChange('purposes', v)} />

                         <SectionTitle num="IV." title="Objetivos" />
                         <TextAreaField label="Objetivos Generales" value={plan.generalObjectives} onChange={(v: string) => handleChange('generalObjectives', v)} />
                    </div>

                    {/* Units */}
                    <div className="space-y-8">
                        <SectionTitle num="V." title="Unidades Didácticas" />
                        
                        {plan.units.map((unit, index) => {
                            const contentList: UnitContent[] = Array.isArray(unit.content) 
                                ? unit.content 
                                : unit.content ? [{id: 'legacy', text: unit.content}] : [];

                            const currentPercentage = getUnitTotalPercentage(unit);
                            const editingPercentage = editingUnitId === unit.id && newActivity.percentage 
                                ? parseFloat(newActivity.percentage) 
                                : 0;
                            const displayedPercentage = editingUnitId === unit.id 
                                ? getUnitTotalPercentage(unit, editingActivityId || undefined) + editingPercentage
                                : currentPercentage;

                            // Calculate available weeks for this specific unit
                            // 40 - (Total used by others)
                            const usedByOthers = plan.units.reduce((acc, u) => acc + (u.id !== unit.id ? parseInt(u.duration || '0') : 0), 0);
                            const availableForThis = Math.max(0, 40 - usedByOthers);

                            return (
                            <div key={unit.id} className="bg-white border-2 border-slate-300 rounded-xl p-8 shadow-md relative hover:shadow-xl transition-all group overflow-hidden">
                                <div className="absolute top-0 left-0 w-2 h-full bg-slate-200" style={{backgroundColor: UNIT_COLORS[index % UNIT_COLORS.length].replace('100', '400')}}></div>
                                
                                <div className="flex justify-between items-center mb-8 pl-4 border-b-2 border-slate-100 pb-4">
                                    <span className="inline-block px-4 py-1.5 text-sm font-black rounded-lg uppercase tracking-wide border-2 shadow-sm" style={{backgroundColor: UNIT_COLORS[index % UNIT_COLORS.length], borderColor: 'rgba(0,0,0,0.1)', color: '#1e293b'}}>
                                        UNIDAD {index + 1}
                                    </span>
                                    <button onClick={() => removeUnit(unit.id)} className="text-slate-400 hover:text-red-600 transition-colors p-2.5 rounded-lg hover:bg-red-50 border-2 border-transparent hover:border-red-200">
                                        <Trash2 className="w-6 h-6" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-12 gap-4 mb-8 items-start">
                                    <InputField 
                                        className="col-span-12 md:col-span-5" 
                                        label="Nombre de la Unidad" 
                                        value={unit.name} 
                                        onChange={(v: string) => handleUnitChange(unit.id, 'name', v)} 
                                        placeholder="Nombre descriptivo" 
                                    />
                                    <SelectField 
                                        className="col-span-12 md:col-span-3" 
                                        label="Parcial" 
                                        value={unit.partial || 'Primer Parcial'} 
                                        onChange={(v: string) => handleUnitChange(unit.id, 'partial', v)} 
                                        options={partialOptions} 
                                    />
                                    <SelectField 
                                        className="col-span-6 md:col-span-2" 
                                        label="Duración" 
                                        value={unit.duration} 
                                        onChange={(v: string) => handleUnitChange(unit.id, 'duration', v)} 
                                        options={getWeekOptions(availableForThis)} 
                                    />
                                    <InputField 
                                        className="col-span-6 md:col-span-2" 
                                        label="Valor (%)" 
                                        value={unit.unitPercentage || ''} 
                                        onChange={(v: string) => handleUnitChange(unit.id, 'unitPercentage', v)} 
                                        placeholder="Ej: 30" 
                                        type="number"
                                    />
                                </div>
                                <TextAreaField rows={2} label="Objetivo de Unidad" value={unit.objective} onChange={(v: string) => handleUnitChange(unit.id, 'objective', v)} />
                                
                                <div className="mb-8">
                                    <label className={labelBase}>Contenido Temático</label>
                                    <div className="bg-slate-50 border-2 border-slate-300 rounded-lg p-5">
                                        <div className="flex gap-3 mb-4">
                                            <input 
                                                type="text" 
                                                className={`${inputBase} ${inputEnabled} border-slate-300`}
                                                placeholder="Añadir tema o subtema..."
                                                value={newContentText}
                                                onChange={e => setNewContentText(e.target.value)}
                                                spellCheck={true}
                                                lang="es"
                                                onKeyDown={e => {
                                                    if (e.key === 'Enter') {
                                                        e.preventDefault();
                                                        addContentToUnit(unit.id);
                                                    }
                                                }}
                                            />
                                            <button onClick={() => addContentToUnit(unit.id)} className={`${btnSecondary} px-4 border-2 bg-slate-200 hover:bg-white`}>
                                                <Plus className="w-6 h-6 text-slate-700" />
                                            </button>
                                        </div>
                                        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                                            {contentList.length > 0 ? contentList.map(item => (
                                                <div key={item.id} className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-300 text-sm shadow-sm font-medium hover:border-blue-300 transition-colors">
                                                    <span className="text-slate-800">{item.text}</span>
                                                    <button onClick={() => removeContentFromUnit(unit.id, item.id)} className="text-slate-400 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )) : (
                                                <p className="text-xs text-slate-400 font-bold uppercase text-center py-4 border-2 border-dashed border-slate-300 rounded-lg">Sin contenido registrado</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="bg-white p-6 rounded-xl border-2 border-slate-300 mb-8 shadow-inner bg-slate-50/50">
                                    <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-slate-200">
                                        <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                                            <BookOpen className="w-5 h-5 text-blue-900" /> Actividades de Aprendizaje
                                        </h4>
                                        <div className={`text-xs font-black px-4 py-2 rounded-lg border-2 shadow-sm ${displayedPercentage === parseFloat(unit.unitPercentage || '0') && parseFloat(unit.unitPercentage || '0') > 0 ? 'bg-green-100 text-green-800 border-green-300' : 'bg-amber-100 text-amber-800 border-amber-300'}`}>
                                            TOTAL UNIDAD: {displayedPercentage}% / {unit.unitPercentage || '0'}%
                                        </div>
                                    </div>

                                    <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg flex items-start shadow-sm">
                                        <Info className="w-5 h-5 text-blue-700 mr-3 flex-shrink-0 mt-0.5" />
                                        <p className="text-xs text-blue-900 font-bold leading-relaxed">
                                            Importante: Las actividades autónomas no deben tener más del 50% de las horas semana.
                                        </p>
                                    </div>
                                    
                                    <div className="space-y-4 mb-8">
                                        {unit.activities?.length > 0 ? unit.activities.map((act) => (
                                            <div key={act.id} className="flex flex-col bg-white p-4 rounded-lg border-2 border-slate-200 shadow-sm hover:border-blue-300 transition-all">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-4 flex-1">
                                                        <div className="flex flex-col gap-1">
                                                            <span className={`text-[10px] font-black px-3 py-1.5 rounded uppercase tracking-wide border w-fit ${act.type === 'Supervisada' ? 'bg-blue-100 text-blue-900 border-blue-200' : 'bg-purple-100 text-purple-900 border-purple-200'}`}>
                                                                {act.type === 'Supervisada' ? 'Aula' : 'Autónoma'}
                                                            </span>
                                                            {act.activityCategory && (
                                                                <span className="text-[9px] font-black px-2 py-1 rounded uppercase tracking-wide border w-fit bg-indigo-100 text-indigo-900 border-indigo-200">
                                                                    {act.activityCategory}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <span className="text-sm font-bold text-slate-800">{act.description}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button onClick={() => prepareEditActivity(unit, act)} className={btnGhost} title="Editar Actividad">
                                                            <Edit3 className="w-4 h-4" />
                                                        </button>
                                                        <button onClick={() => removeActivity(unit.id, act.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200" title="Eliminar Actividad">
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-700 font-medium">
                                                    {act.type === 'Autónoma' && act.hours && (
                                                        <span className="bg-slate-100 px-3 py-1 rounded-md border border-slate-300 flex items-center">
                                                            <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-500"/> {act.hours}h
                                                        </span>
                                                    )}
                                                    {act.evaluationType && (
                                                        <span className="bg-orange-50 text-orange-800 px-3 py-1 rounded-md border border-orange-200 flex items-center">
                                                            <Layers className="w-3.5 h-3.5 mr-1.5" /> {act.evaluationType}
                                                        </span>
                                                    )}
                                                    {act.percentage && (
                                                        <span className="bg-green-50 text-green-800 px-3 py-1 rounded-md border border-green-200 flex items-center font-black">
                                                            <Percent className="w-3.5 h-3.5 mr-1.5" /> {act.percentage}%
                                                        </span>
                                                    )}
                                                    {act.relatedContentId && (
                                                        <span className="bg-blue-50 text-blue-900 px-3 py-1 rounded-md border border-blue-200 flex items-center truncate max-w-[250px]">
                                                            <List className="w-3.5 h-3.5 mr-1.5" /> 
                                                            {contentList.find(c => c.id === act.relatedContentId)?.text || 'Contenido eliminado'}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        )) : (
                                            <div className="text-center py-6 border-2 border-dashed border-slate-300 rounded-lg text-slate-400 text-sm font-bold uppercase">
                                                No hay actividades registradas
                                            </div>
                                        )}
                                    </div>

                                    <div className={`bg-white p-6 rounded-xl border-2 shadow-lg transition-all ${editingUnitId === unit.id ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-300'}`}>
                                        {editingUnitId === unit.id && (
                                            <div className="mb-5 text-sm font-black text-blue-900 uppercase flex justify-between items-center border-b-2 border-blue-100 pb-3">
                                                <span className="flex items-center gap-2"><Edit3 className="w-4 h-4"/> Editando Actividad</span>
                                                <button onClick={cancelEditActivity} className="text-red-600 hover:text-red-800 text-xs font-bold hover:underline bg-red-50 px-2 py-1 rounded">CANCELAR</button>
                                            </div>
                                        )}
                                        
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                            <div>
                                                <label className={labelBase}>TIPO</label>
                                                <div className="relative">
                                                    <select 
                                                        className={`${inputBase} ${inputEnabled} appearance-none`}
                                                        value={editingUnitId === unit.id ? newActivity.type : (editingUnitId ? 'Supervisada' : newActivity.type)}
                                                        onChange={(e) => handleNewActivityChange('type', e.target.value)}
                                                        disabled={editingUnitId !== null && editingUnitId !== unit.id}
                                                    >
                                                        <option value="Supervisada">Supervisada</option>
                                                        <option value="Autónoma">Autónoma</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-500 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className={labelBase}>CATEGORÍA</label>
                                                <div className="relative">
                                                    <select 
                                                        className={`${inputBase} ${inputEnabled} appearance-none`}
                                                        value={editingUnitId === unit.id ? newActivity.activityCategory : (editingUnitId ? '' : newActivity.activityCategory)}
                                                        onChange={(e) => handleNewActivityChange('activityCategory', e.target.value)}
                                                        disabled={editingUnitId !== null && editingUnitId !== unit.id}
                                                    >
                                                        <option value="">-- Ninguna --</option>
                                                        <option value="Interacción">Interacción</option>
                                                        <option value="Investigación">Investigación</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-500 pointer-events-none" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className={labelBase}>CONTENIDO RELACIONADO</label>
                                                 <div className="relative">
                                                    <select 
                                                        className={`${inputBase} ${inputEnabled} appearance-none`}
                                                        value={editingUnitId === unit.id ? newActivity.relatedContentId : (editingUnitId ? '' : newActivity.relatedContentId)}
                                                        onChange={(e) => handleNewActivityChange('relatedContentId', e.target.value)}
                                                        disabled={editingUnitId !== null && editingUnitId !== unit.id}
                                                    >
                                                        <option value="">-- Seleccionar --</option>
                                                        {contentList.map(c => <option key={c.id} value={c.id}>{c.text}</option>)}
                                                    </select>
                                                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-500 pointer-events-none" />
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="mb-6">
                                             <label className={labelBase}>DESCRIPCIÓN</label>
                                             <input 
                                                type="text" 
                                                className={`${inputBase} ${inputEnabled}`}
                                                placeholder="Ej: Análisis de casos..."
                                                value={editingUnitId === unit.id ? newActivity.desc : (editingUnitId ? '' : newActivity.desc)}
                                                onChange={(e) => handleNewActivityChange('desc', e.target.value)}
                                                disabled={editingUnitId !== null && editingUnitId !== unit.id}
                                                spellCheck={true}
                                                lang="es"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                                             <div className="md:col-span-1">
                                                <label className={labelBase}>EVALUACIÓN</label>
                                                 <div className="relative">
                                                    <select 
                                                        className={`${inputBase} ${inputEnabled} appearance-none`}
                                                        value={editingUnitId === unit.id ? newActivity.evaluationType : (editingUnitId ? 'Formativa' : newActivity.evaluationType)}
                                                        onChange={(e) => handleNewActivityChange('evaluationType', e.target.value)}
                                                        disabled={editingUnitId !== null && editingUnitId !== unit.id}
                                                    >
                                                        <option value="Diagnóstica">Diagnóstica</option>
                                                        <option value="Formativa">Formativa</option>
                                                        <option value="Sumativa">Sumativa</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-500 pointer-events-none" />
                                                </div>
                                            </div>
                                             <div className="md:col-span-1">
                                                <label className={labelBase}>PORCENTAJE (%)</label>
                                                <input 
                                                    type="number" 
                                                    className={`${inputBase} ${
                                                        (editingUnitId === unit.id ? newActivity.evaluationType : (editingUnitId ? 'Formativa' : newActivity.evaluationType)) === 'Diagnóstica'
                                                            ? inputDisabled
                                                            : inputEnabled
                                                    }`}
                                                    placeholder="0"
                                                    value={editingUnitId === unit.id ? newActivity.percentage : (editingUnitId ? '' : newActivity.percentage)}
                                                    onChange={(e) => handleNewActivityChange('percentage', e.target.value)}
                                                    disabled={(editingUnitId !== null && editingUnitId !== unit.id) || (editingUnitId === unit.id ? newActivity.evaluationType : (editingUnitId ? 'Formativa' : newActivity.evaluationType)) === 'Diagnóstica'}
                                                />
                                            </div>
                                            {(editingUnitId === unit.id ? newActivity.type : (editingUnitId ? 'Supervisada' : newActivity.type)) === 'Autónoma' && (
                                                <div className="md:col-span-1">
                                                     <label className={labelBase}>HORAS</label>
                                                     <input 
                                                        type="number" 
                                                        className={`${inputBase} ${inputEnabled}`}
                                                        placeholder="Hrs"
                                                        value={editingUnitId === unit.id ? newActivity.hours : (editingUnitId ? '' : newActivity.hours)}
                                                        onChange={(e) => handleNewActivityChange('hours', e.target.value)}
                                                        disabled={editingUnitId !== null && editingUnitId !== unit.id}
                                                    />
                                                </div>
                                            )}
                                            <div className="md:col-span-1">
                                                <button 
                                                    onClick={() => addOrUpdateActivity(unit.id)}
                                                    disabled={editingUnitId !== null && editingUnitId !== unit.id}
                                                    className={`${editingUnitId === unit.id ? btnPrimary : 'bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg shadow-md w-full h-[50px] flex items-center justify-center border-2 border-slate-900'}`}
                                                >
                                                    {editingUnitId === unit.id ? <span className="text-sm font-bold">ACTUALIZAR</span> : <Plus className="w-6 h-6" />}
                                                </button>
                                            </div>
                                        </div>
                                         {/* EVALUATION HELPER TEXT */}
                                        <div className="mt-4 text-[10px] bg-slate-100 border border-slate-300 rounded p-3 text-slate-600 leading-tight grid grid-cols-1 md:grid-cols-3 gap-2">
                                            <p><strong className="text-slate-900 block uppercase">Diagnóstica:</strong> Inicio de periodo (0%).</p>
                                            <p><strong className="text-slate-900 block uppercase">Formativa:</strong> Trabajos, tareas, etc.</p>
                                            <p><strong className="text-slate-900 block uppercase">Sumativa:</strong> Exámenes parciales.</p>
                                        </div>
                                    </div>
                                </div>

                                <TextAreaField rows={2} label="Metodología" value={unit.methodology} onChange={(v: string) => handleUnitChange(unit.id, 'methodology', v)} />
                                <TextAreaField rows={2} label="Evaluación" value={unit.evaluation} onChange={(v: string) => handleUnitChange(unit.id, 'evaluation', v)} />
                                
                                <div className="mb-0">
                                    <label className={labelBase}>Bibliografía Específica</label>
                                    <BibliographyList 
                                        items={unit.bibliography} 
                                        onAdd={(text) => addBibliographyToUnit(unit.id, text)} 
                                        onRemove={(id) => removeBibliographyFromUnit(unit.id, id)} 
                                    />
                                </div>
                            </div>
                        )})}

                         {plan.units.length === 0 && (
                            <div className="text-center py-20 bg-white rounded-xl border-4 border-dashed border-slate-300">
                                <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                                    <BookOpen className="w-8 h-8" />
                                </div>
                                <h3 className="text-lg font-black text-slate-800">No tienes unidades creadas</h3>
                                <p className="text-slate-500 text-sm mb-6 font-bold">Comienza agregando la primera unidad didáctica.</p>
                            </div>
                        )}

                        <div className="flex justify-center pt-6">
                            <button onClick={addUnit} className={`${btnPrimary} px-8 py-4 w-full md:w-auto text-base shadow-xl`}>
                                <Plus className="w-6 h-6 mr-2" /> AÑADIR NUEVA UNIDAD
                            </button>
                        </div>
                    </div>

                    {/* Footer Sections */}
                     <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-slate-200 space-y-10">
                         <SectionTitle num="VI." title="Evaluación General" />
                         
                         <TextAreaField label="Sistema de Evaluación (Descripción General)" value={plan.evaluationSystem} onChange={(v: string) => handleChange('evaluationSystem', v)} />
                         
                         <div className="mt-6 bg-slate-50 border-2 border-slate-300 rounded-xl p-8 shadow-inner">
                            <h4 className="text-sm font-black text-slate-800 mb-6 flex items-center gap-3 uppercase tracking-wide">
                                <Layers className="w-5 h-5 text-blue-800" /> Resumen de Evaluación
                            </h4>
                            
                            {(Array.from(new Set(plan.units.map(u => u.partial || 'Primer Parcial'))) as string[]).sort().map(partialName => {
                                const evalTypeWeight = (type?: string) => {
                                    if(type === 'Diagnóstica') return 0;
                                    if(type === 'Formativa') return 1;
                                    if(type === 'Sumativa') return 2;
                                    return 3;
                                };

                                const activitiesInPartial = plan.units
                                    .filter(u => (u.partial || 'Primer Parcial') === partialName)
                                    .flatMap((u, idx) => u.activities.map(a => ({...a, unitName: u.name || `Unidad`})))
                                    .filter(a => a.evaluationType)
                                    .sort((a, b) => evalTypeWeight(a.evaluationType) - evalTypeWeight(b.evaluationType));
                                
                                if (activitiesInPartial.length === 0) return null;

                                const partialTotal = activitiesInPartial.reduce((sum, a) => sum + (parseFloat(a.percentage || '0') || 0), 0);
                                
                                return (
                                    <div key={partialName} className="mb-8 last:mb-0 bg-white border border-slate-300 rounded-lg overflow-hidden shadow-sm">
                                        <h5 className="text-xs font-black text-white bg-slate-800 uppercase px-4 py-2 border-b border-slate-900">{partialName}</h5>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-slate-100 text-slate-700 text-xs">
                                                        <th className="p-3 border-b border-slate-300 font-black uppercase">Actividad</th>
                                                        <th className="p-3 border-b border-slate-300 font-black uppercase">Unidad</th>
                                                        <th className="p-3 border-b border-slate-300 font-black uppercase">Tipo</th>
                                                        <th className="p-3 border-b border-slate-300 text-right font-black uppercase">%</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {activitiesInPartial.map((activity, i) => (
                                                        <tr key={i} className="border-b border-slate-100 hover:bg-blue-50">
                                                            <td className="p-3 font-bold text-slate-900">{activity.description}</td>
                                                            <td className="p-3 text-xs font-semibold text-slate-600">{activity.unitName}</td>
                                                            <td className="p-3">
                                                                <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider 
                                                                    ${activity.evaluationType === 'Diagnóstica' ? 'bg-slate-200 text-slate-700' : 
                                                                    activity.evaluationType === 'Formativa' ? 'bg-blue-200 text-blue-900' : 'bg-emerald-200 text-emerald-900'}`}>
                                                                    {activity.evaluationType}
                                                                </span>
                                                            </td>
                                                            <td className="p-3 text-right font-black text-slate-900 text-base">{activity.percentage || 0}%</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                                <tfoot>
                                                    <tr className="bg-slate-50 font-black text-slate-900 border-t-2 border-slate-300">
                                                        <td colSpan={3} className="p-3 text-right uppercase text-xs tracking-wider">TOTAL {partialName}</td>
                                                        <td className="p-3 text-right text-lg">{partialTotal}%</td>
                                                    </tr>
                                                </tfoot>
                                            </table>
                                        </div>
                                    </div>
                                );
                            })}
                            
                            {plan.units.flatMap(u => u.activities).filter(a => a.evaluationType).length === 0 && (
                                <p className="text-center text-slate-400 font-bold italic py-6 border-2 border-dashed border-slate-300 rounded-lg">No hay actividades de evaluación registradas.</p>
                            )}
                         </div>

                         <SectionTitle num="VII." title="Cronograma" />
                         <div className="relative">
                            <label className={labelBase}>Cronograma Académico 2026</label>
                            <Calendar2026 units={plan.units} />
                            <div className="mt-8">
                                <TextAreaField label="Notas Adicionales del Cronograma" value={plan.schedule} onChange={(v: string) => handleChange('schedule', v)} rows={2} />
                            </div>
                         </div>

                         <SectionTitle num="VIII." title="Disposiciones" />
                         <TextAreaField label="Disposiciones Generales" value={plan.generalDispositions} onChange={(v: string) => handleChange('generalDispositions', v)} />

                         <SectionTitle num="IX." title="Bibliografía" />
                         
                         <div className="mb-8">
                            <label className={labelBase}>Bibliografía General (Adicional)</label>
                            <BibliographyList 
                                items={plan.generalBibliography} 
                                onAdd={addGeneralBibliography} 
                                onRemove={removeGeneralBibliography} 
                            />
                         </div>

                         <div className="bg-slate-50 border-2 border-slate-300 rounded-xl p-8 shadow-inner">
                            <h4 className="text-sm font-black text-slate-800 mb-6 flex items-center gap-3 uppercase tracking-wide">
                                <BookOpen className="w-5 h-5 text-blue-800" /> Bibliografía Unificada y Ordenada
                            </h4>
                            <p className="text-xs text-slate-500 mb-4 font-bold">
                                Esta lista combina la bibliografía general y la específica de todas las unidades, ordenada automáticamente por año (más reciente a más antiguo).
                            </p>
                            <div className="space-y-2">
                                {sortBibliography([
                                    ...plan.generalBibliography,
                                    ...plan.units.flatMap(u => u.bibliography)
                                ]).map((item, i) => (
                                    <div key={i} className="flex gap-3 text-sm text-slate-700 border-b border-slate-200 pb-2 last:border-0">
                                        <span className="font-bold text-slate-400 select-none">{i + 1}.</span>
                                        <span>{item.text}</span>
                                    </div>
                                ))}
                                {plan.generalBibliography.length === 0 && plan.units.every(u => u.bibliography.length === 0) && (
                                    <p className="text-center text-slate-400 italic py-4">No hay bibliografía registrada.</p>
                                )}
                            </div>
                         </div>
                    </div>
                </div>
            </div>

            {/* Preview Pane */}
            <div className={`
                flex-1 bg-slate-300 overflow-y-auto p-4 md:p-8 border-l-4 border-slate-400 shadow-inner relative print:block print:w-full print:border-none print:p-0 print:bg-white print:overflow-visible print:h-auto
                ${showPreview ? 'block lg:w-1/2' : 'hidden'} 
            `}>
                <div className="max-w-[21.59cm] mx-auto shadow-2xl transition-transform origin-top scale-95 lg:scale-100 print:scale-100 print:max-w-none print:mx-0 print:shadow-none">
                    <PlanPreview plan={plan} />
                </div>
            </div>
        </div>
    </div>
  );
}