import React, { useState, useEffect } from 'react';
// @ts-ignore
import html2pdf from 'html2pdf.js';
import { User, AcademicPlan } from './types';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import PlanEditor from './components/PlanEditor';
import { PlanCover } from './components/PlanCover';
import AdminDashboard from './components/AdminDashboard';
import { PlanPreview } from './components/PlanPreview';
import { supabase } from './supabaseClient';
import { X } from 'lucide-react';

// NOTE: In a real app, this should rely on a real backend API.
// We are simulating persistence using localStorage.

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'dashboard' | 'editor' | 'admin'>('dashboard');
  const [currentPlan, setCurrentPlan] = useState<AcademicPlan | null>(null);
  const [plans, setPlans] = useState<AcademicPlan[]>([]);
  const [downloadingPlan, setDownloadingPlan] = useState<AcademicPlan | null>(null);
  const [downloadingFullPlan, setDownloadingFullPlan] = useState<AcademicPlan | null>(null);
  const [viewingPlan, setViewingPlan] = useState<AcademicPlan | null>(null);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      if (user.code === 'ADM') {
          setView('admin');
      }
    }
  }, []);

  useEffect(() => {
    // Load plans for the user
    const loadPlans = async () => {
        if (currentUser && currentUser.code !== 'ADM') {
            // Try Supabase first
            const { data: supabasePlans, error } = await supabase
                .from('academic_plans')
                .select('*')
                .eq('user_id', currentUser.code);
            
            if (supabasePlans && !error) {
                const parsedPlans = supabasePlans.map(p => ({
                    ...p.content,
                    id: p.id, // Ensure ID matches
                    userId: p.user_id,
                    lastModified: p.last_modified
                }));
                setPlans(parsedPlans);
            } else {
                // Fallback to localStorage
                const allPlans = JSON.parse(localStorage.getItem('academicPlans') || '[]');
                const userPlans = allPlans.filter((p: AcademicPlan) => p.userId === currentUser.code);
                setPlans(userPlans);
            }
        }
    };
    loadPlans();
  }, [currentUser, view]); // Reload when view changes (e.g. back from editor)

  useEffect(() => {
    if (downloadingPlan) {
        const element = document.getElementById('plan-cover-to-print');
        if (element) {
            const opt: any = {
                margin: 0,
                filename: `caratula-${downloadingPlan.subject || 'plan'}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
            };
            html2pdf().set(opt).from(element).save().then(() => {
                setDownloadingPlan(null);
            });
        }
    }
  }, [downloadingPlan]);

  useEffect(() => {
    if (downloadingFullPlan) {
        const element = document.getElementById('full-plan-to-print');
        if (element) {
             const opt: any = {
                margin: 0.5,
                filename: `plan-global-${downloadingFullPlan.subject || 'plan'}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
                pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
            };
            html2pdf().set(opt).from(element).save().then(() => {
                setDownloadingFullPlan(null);
            });
        }
    }
  }, [downloadingFullPlan]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (user.code === 'ADM') {
        setView('admin');
    } else {
        setView('dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setView('dashboard');
  };

  const handleCreatePlan = () => {
    setCurrentPlan(null);
    setView('editor');
  };

  const handleEditPlan = (plan: AcademicPlan) => {
    setCurrentPlan(plan);
    setView('editor');
  };

  const handleDownloadCover = (plan: AcademicPlan) => {
    setDownloadingPlan(plan);
  };

  const handleDownloadFullPlan = (plan: AcademicPlan) => {
      setDownloadingFullPlan(plan);
  };

  const handleViewPlan = (plan: AcademicPlan) => {
      setViewingPlan(plan);
  };

  const handleSavePlan = async (plan: AcademicPlan, shouldExit: boolean = true) => {
    // Save to Supabase
    const { error } = await supabase
        .from('academic_plans')
        .upsert({
            id: plan.id,
            user_id: currentUser?.code,
            content: plan,
            last_modified: Date.now(),
            subject: plan.subject
        });

    if (error) {
        console.error('Error saving to Supabase:', error);
        alert('Error al guardar en la nube. Se guardará localmente.');
    }

    // Save to localStorage (Backup)
    const allPlans = JSON.parse(localStorage.getItem('academicPlans') || '[]');
    // Remove old version if exists
    const otherPlans = allPlans.filter((p: AcademicPlan) => p.id !== plan.id);
    // Add updated version
    const updatedPlans = [...otherPlans, { ...plan, lastModified: Date.now() }];
    
    localStorage.setItem('academicPlans', JSON.stringify(updatedPlans));
    
    if (shouldExit) {
        setView('dashboard');
    }
  };

  const handleDeletePlan = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar este plan?")) {
        // Delete from Supabase
        await supabase
            .from('academic_plans')
            .delete()
            .eq('id', id);

        // Delete from localStorage
        const allPlans = JSON.parse(localStorage.getItem('academicPlans') || '[]');
        const updatedPlans = allPlans.filter((p: AcademicPlan) => p.id !== id);
        localStorage.setItem('academicPlans', JSON.stringify(updatedPlans));
        
        // Update state
        setPlans(prev => prev.filter(p => p.id !== id));
    }
  };

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  if (view === 'admin') {
      return (
          <>
            <AdminDashboard 
                onLogout={handleLogout} 
                onDownloadPlan={handleDownloadFullPlan} 
                onViewPlan={handleViewPlan}
            />
            {downloadingFullPlan && (
                <div style={{ position: 'absolute', top: -9999, left: -9999 }}>
                    <div id="full-plan-to-print">
                        <PlanPreview plan={downloadingFullPlan} />
                    </div>
                </div>
            )}
            {viewingPlan && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl relative">
                        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center z-10">
                            <h3 className="text-lg font-bold text-slate-800">Vista Previa: {viewingPlan.subject}</h3>
                            <button 
                                onClick={() => setViewingPlan(null)}
                                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-slate-800 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="p-6 bg-slate-100">
                            <PlanPreview plan={viewingPlan} />
                        </div>
                    </div>
                </div>
            )}
          </>
      );
  }

  if (view === 'editor') {
    return (
      <PlanEditor 
        user={currentUser} 
        initialPlan={currentPlan} 
        onSave={handleSavePlan}
        onBack={() => setView('dashboard')}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <>
        <Dashboard 
        user={currentUser} 
        onLogout={handleLogout}
        onCreatePlan={handleCreatePlan}
        onEditPlan={handleEditPlan}
        plans={plans}
        onDeletePlan={handleDeletePlan}
        onDownloadCover={handleDownloadCover}
        />
        {downloadingPlan && (
            <div style={{ position: 'absolute', top: -9999, left: -9999 }}>
                <div id="plan-cover-to-print">
                    <PlanCover plan={downloadingPlan} />
                </div>
            </div>
        )}
    </>
  );
}

export default App;