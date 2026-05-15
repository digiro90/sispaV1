import React, { useState } from 'react';
import { User, AcademicPlan, EMPTY_PLAN } from '../types';
import { Eye, EyeOff, Lock, User as UserIcon, Key, FileText, ArrowRight, Mail, Phone, Smartphone, Database } from 'lucide-react';
import { UMSS_TEACHERS } from '../data/umssData';
import { supabase } from '../supabaseClient';
import { PDF_DATA } from '../src/data/pdfData';

interface AuthProps {
  onLogin: (user: User) => void;
}

export default function Auth({ onLogin }: AuthProps) {
  // Login State
  const [loginCode, setLoginCode] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  // Recovery State
  const [showRecovery, setShowRecovery] = useState(false);
  const [recCode, setRecCode] = useState('');
  const [recRecoveryInput, setRecRecoveryInput] = useState('');

  // Register State
  const [showRegister, setShowRegister] = useState(false);
  const [regName, setRegName] = useState('');
  const [regCode, setRegCode] = useState('');
  const [regCell, setRegCell] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRecoveryCode, setRegRecoveryCode] = useState('');

  const handleSeedData = async () => {
      if (!confirm("¿Importar datos del PDF a la base de datos? Esto puede tardar unos segundos.")) return;
      
      setIsSeeding(true);
      let successCount = 0;
      let errorCount = 0;

      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const allPlans = JSON.parse(localStorage.getItem('academicPlans') || '[]');

      for (const teacher of PDF_DATA) {
          // 1. Insert Teacher into Supabase
          const { error: teacherError } = await supabase
              .from('teachers')
              .upsert({
                  code: teacher.code,
                  name: teacher.name,
                  email: teacher.email,
                  password: teacher.code, // Default password
                  recovery_code: teacher.code,
                  cellphone: teacher.cellphone,
                  phone: teacher.phone,
                  institutional_email: teacher.email
              });

          if (teacherError) {
              console.error(`Error inserting teacher ${teacher.name}:`, teacherError);
              errorCount++;
              continue;
          }

          // 1.5 Add to Local Storage if not exists
          if (!registeredUsers.find((u: User) => u.code === teacher.code)) {
              registeredUsers.push({
                  code: teacher.code,
                  name: teacher.name,
                  email: teacher.email,
                  password: teacher.code,
                  recoveryCode: teacher.code,
                  cellphone: teacher.cellphone || '',
                  phone: teacher.phone || '',
                  institutionalEmail: teacher.email
              });
          }

          // 2. Insert Plans for Teacher in Supabase
          if (teacher.subjects && teacher.subjects.length > 0) {
              for (const subject of teacher.subjects) {
                  const planId = `${teacher.code}-${subject.subject.replace(/\s+/g, '-').toUpperCase()}-${subject.group || 'U'}`;
                  
                  // Check if plan already exists in localStorage
                  if (allPlans.find((p: AcademicPlan) => p.id === planId)) continue;

                  // Create a basic plan structure
                  const newPlan: AcademicPlan = {
                      ...EMPTY_PLAN,
                      id: planId,
                      userId: teacher.code,
                      lastModified: Date.now(),
                      teacherName: teacher.name,
                      email: teacher.email || '',
                      phone: teacher.phone || '',
                      cellphone: teacher.cellphone || '',
                      subject: subject.subject,
                      group: subject.group || '',
                      level: subject.level || '',
                      hoursPerWeek: subject.workload || '',
                      generalObjectives: subject.objectives || '',
                      career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL", // Default based on PDF
                      sisCode: teacher.code // Using teacher code as placeholder if subject code missing
                  };

                  const { error: planError } = await supabase
                      .from('academic_plans')
                      .upsert({
                          id: planId,
                          user_id: teacher.code,
                          content: newPlan,
                          last_modified: Date.now(),
                          subject: subject.subject
                      });
                  
                  if (planError) {
                      console.error(`Error inserting plan for ${teacher.name}:`, planError);
                  }

                  allPlans.push(newPlan);
              }
          }
          successCount++;
      }

      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      localStorage.setItem('academicPlans', JSON.stringify(allPlans));

      setIsSeeding(false);
      alert(`Importación completada.\nDocentes procesados: ${successCount}\nErrores: ${errorCount}`);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check for Admin Login (Case Insensitive for username)
    if (loginCode.toUpperCase() === 'ADM' && loginPass === 'ADM123') {
        const adminUser: User = {
            name: "Administrador",
            code: "ADM",
            email: "admin@umss.edu.bo",
            password: "ADM",
            recoveryCode: "ADM"
        };
        onLogin(adminUser);
        return;
    }

    // Check against Supabase
    // First check if user exists (case insensitive)
    const { data: teacher, error } = await supabase
      .from('teachers')
      .select('*')
      .ilike('code', loginCode)
      .single();

    if (teacher) {
        // User exists, check password
        if (teacher.password === loginPass) {
            onLogin({
                name: teacher.name,
                code: teacher.code,
                email: teacher.email,
                password: teacher.password,
                recoveryCode: teacher.recovery_code,
                cellphone: teacher.cellphone,
                phone: teacher.phone,
                institutionalEmail: teacher.institutional_email
            });
            return;
        } else {
            alert("Contraseña incorrecta.");
            return;
        }
    }

    // Check localStorage for registered users
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const regUser = registeredUsers.find((u: User) => u.code.toLowerCase() === loginCode.toLowerCase());

    if (regUser) {
        if (regUser.password === loginPass) {
            onLogin(regUser);
            return;
        } else {
            alert("Contraseña incorrecta.");
            return;
        }
    }

    alert("Usuario no encontrado.");
  };

  const handleGuestLogin = () => {
      const guestUser: User = {
          name: "Docente Invitado",
          email: "invitado@umss.edu.bo",
          code: "INVITADO",
          password: "",
          recoveryCode: ""
      };
      onLogin(guestUser);
  };

  const handleRegister = async (e: React.FormEvent) => {
      e.preventDefault();
      
      // Check if exists in Supabase
      const { data: existingTeacher } = await supabase
        .from('teachers')
        .select('code')
        .ilike('code', regCode)
        .single();

      if (existingTeacher) {
          alert("El código SIS ya está registrado.");
          return;
      }

      // Insert into Supabase
      const { error } = await supabase
        .from('teachers')
        .insert([
            {
                code: regCode,
                name: regName,
                email: regEmail,
                password: regPassword, 
                recovery_code: regRecoveryCode,
                cellphone: regCell,
                phone: regPhone,
                institutional_email: regEmail
            }
        ]);

      if (error) {
          console.error('Error registering:', error);
          alert("Error al registrar el usuario. Intente nuevamente.");
          return;
      }

      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const newUser: User = {
          code: regCode,
          name: regName,
          email: regEmail,
          password: regPassword, 
          recoveryCode: regRecoveryCode,
          cellphone: regCell,
          phone: regPhone,
          institutionalEmail: regEmail
      };

      registeredUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

      alert("Registro exitoso. Ahora puede ingresar con su Código SIS y contraseña.");
      setShowRegister(false);
  };

  const handleRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check Supabase
    const { data: teacher } = await supabase
        .from('teachers')
        .select('*')
        .ilike('code', recCode)
        .single();

    if (teacher) {
        if (teacher.recovery_code === recRecoveryInput) {
            alert(`Su contraseña es: ${teacher.password}`);
            setShowRecovery(false);
        } else {
            alert("Código de recuperación incorrecto.");
        }
        return;
    }
    
    // Check localStorage
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const regUser = registeredUsers.find((u: User) => u.code.toLowerCase() === recCode.toLowerCase());
    if (regUser) {
        if (regUser.recoveryCode === recRecoveryInput) {
            alert(`Su contraseña es: ${regUser.password}`);
            setShowRecovery(false);
        } else {
            alert("Código de recuperación incorrecto.");
        }
    } else {
        alert("Código SIS no encontrado en la base de datos.");
    }
  };

  if (showRegister) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-200 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-slate-300">
                <div className="text-center">
                    <h2 className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight">Registro de Docente</h2>
                    <p className="mt-1 text-sm text-slate-500">Complete sus datos para el llenado automático</p>
                </div>
                <form className="mt-8 space-y-4" onSubmit={handleRegister}>
                    <div>
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Nombre Completo</label>
                        <div className="relative">
                            <UserIcon className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                            <input type="text" required className="pl-10 block w-full border-slate-400 rounded-lg py-2 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm shadow-sm" placeholder="Ej: Juan Perez" value={regName} onChange={e => setRegName(e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Código SIS Docente</label>
                        <div className="relative">
                            <Key className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                            <input type="text" required className="pl-10 block w-full border-slate-400 rounded-lg py-2 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm shadow-sm" placeholder="Ej: 200901234" value={regCode} onChange={e => setRegCode(e.target.value)} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Celular</label>
                            <div className="relative">
                                <Smartphone className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                                <input type="text" required className="pl-10 block w-full border-slate-400 rounded-lg py-2 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm shadow-sm" placeholder="Ej: 70712345" value={regCell} onChange={e => setRegCell(e.target.value)} />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Teléfono</label>
                            <div className="relative">
                                <Phone className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                                <input type="text" className="pl-10 block w-full border-slate-400 rounded-lg py-2 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm shadow-sm" placeholder="Ej: 4251234" value={regPhone} onChange={e => setRegPhone(e.target.value)} />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Correo Institucional</label>
                        <div className="relative">
                            <Mail className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                            <input type="email" required className="pl-10 block w-full border-slate-400 rounded-lg py-2 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm shadow-sm" placeholder="Ej: docente@umss.edu.bo" value={regEmail} onChange={e => setRegEmail(e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Contraseña</label>
                        <div className="relative">
                            <Lock className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                            <input type="password" required className="pl-10 block w-full border-slate-400 rounded-lg py-2 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm shadow-sm" placeholder="Contraseña segura" value={regPassword} onChange={e => setRegPassword(e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Código de Recuperación</label>
                        <div className="relative">
                            <Key className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                            <input type="text" required className="pl-10 block w-full border-slate-400 rounded-lg py-2 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm shadow-sm" placeholder="Código para recuperar contraseña" value={regRecoveryCode} onChange={e => setRegRecoveryCode(e.target.value)} />
                        </div>
                    </div>

                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-md transform transition hover:-translate-y-0.5 mt-6">
                        Registrarse
                    </button>
                    <div className="text-center mt-4">
                        <button type="button" onClick={() => setShowRegister(false)} className="text-sm font-bold text-blue-900 hover:text-blue-700">Volver al inicio</button>
                    </div>
                </form>
            </div>
        </div>
      );
  }

  if (showRecovery) {
     return (
        <div className="min-h-screen flex items-center justify-center bg-slate-200 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-slate-300">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center border border-blue-200">
                         <Key className="h-6 w-6 text-blue-900" />
                    </div>
                    <h2 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">Recuperar Cuenta</h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleRecovery}>
                    <div className="rounded-md shadow-sm space-y-4">
                        <div className="relative">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Código SIS</label>
                            <div className="relative">
                                <UserIcon className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                                <input type="text" required className="pl-10 block w-full border-slate-400 rounded-lg py-3 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm transition-all shadow-sm" placeholder="Ingrese su código SIS" value={recCode} onChange={e => setRecCode(e.target.value)} />
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Código de Recuperación</label>
                            <div className="relative">
                                <Key className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                                <input type="text" required className="pl-10 block w-full border-slate-400 rounded-lg py-3 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 sm:text-sm transition-all shadow-sm" placeholder="Ingrese su código de recuperación" value={recRecoveryInput} onChange={e => setRecRecoveryInput(e.target.value)} />
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-md transform transition hover:-translate-y-0.5">
                        Recuperar Contraseña
                    </button>
                    <div className="text-center">
                        <button type="button" onClick={() => setShowRecovery(false)} className="text-sm font-bold text-blue-900 hover:text-blue-700">Volver al inicio</button>
                    </div>
                </form>
            </div>
        </div>
     );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-200 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-2xl border border-slate-300 relative overflow-hidden">
        {/* UMSS Accent Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-900 to-red-700"></div>
        
        <div className="text-center">
          <div className="mx-auto h-20 w-20 bg-blue-900 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 mb-4 border-2 border-white">
             <span className="text-white font-black text-2xl tracking-tighter">UMSS</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 tracking-tight">
            Planificación Académica
          </h2>
          <p className="mt-1 text-sm font-bold text-red-700 uppercase tracking-wider">
            Facultad de Arquitectura y Ciencias del Hábitat
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Código SIS (Usuario)</label>
                <div className="relative">
                  <UserIcon className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                  <input
                    type="text"
                    required
                    className="pl-10 block w-full border-slate-400 rounded-lg py-3 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 font-medium sm:text-sm transition-all shadow-sm"
                    placeholder="Ej: 200900176"
                    value={loginCode}
                    onChange={(e) => setLoginCode(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1 block pl-1">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute top-3 left-3 text-slate-600 w-5 h-5" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    className="pl-10 block w-full border-slate-400 rounded-lg py-3 focus:ring-blue-900 focus:border-blue-900 bg-white text-slate-900 font-medium sm:text-sm transition-all shadow-sm"
                    placeholder="Su código SIS"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute top-3 right-3 text-slate-500 hover:text-blue-900">
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <div className="text-sm">
                <button type="button" onClick={() => setShowRecovery(true)} className="font-bold text-blue-900 hover:text-blue-700">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-700 shadow-lg transform transition hover:-translate-y-0.5"
            >
              Ingresar
            </button>
        </form>

        <div className="mt-6 border-t border-slate-200 pt-6">
            <button 
                onClick={() => setShowRegister(true)}
                className="w-full flex justify-center items-center py-3 px-4 border border-slate-300 text-sm font-bold rounded-lg text-slate-700 bg-slate-50 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 shadow-sm transition-colors"
            >
                Registrarse <ArrowRight className="w-4 h-4 ml-2" />
            </button>
        </div>
        
        <p className="text-center text-xs text-slate-400 mt-4">
            Sistema DGyCV - UMSS © <span onClick={handleGuestLogin} className="cursor-default hover:text-slate-500 transition-colors">2026</span>
        </p>
        
        <div className="absolute bottom-2 right-2">
            <button 
                onClick={handleSeedData} 
                disabled={isSeeding}
                className="p-1 text-slate-300 hover:text-blue-900 transition-colors"
                title="Importar Datos PDF"
            >
                <Database className={`w-4 h-4 ${isSeeding ? 'animate-spin' : ''}`} />
            </button>
        </div>
      </div>
    </div>
  );
}