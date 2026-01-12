
import React, { useState, useEffect } from 'react';
import { User, UserRole, ProtocolTemplates } from './types';
import { INITIAL_USER } from './services/mockData';
import PatientHome from './views/PatientHome';
import ProfessionalDashboard from './views/ProfessionalDashboard';
import AdminDashboard from './views/AdminDashboard';
import LoginView from './views/LoginView';
import AnamnesisView from './views/AnamnesisView';

const DEFAULT_TEMPLATES: ProtocolTemplates = {
  training: "Sua Rotina Semanal de treino:\n• Segunda-feira: Treino focado com progressão de carga.\n• Terça-feira: Cardio moderado/pesado (40-50 minutos).\n• Quarta-feira: Descanso ativo ou treino técnico.\n• Quinta-feira: Descanso total dos treinos de musculação.\n• Sexta-feira: Treino de membros superiores completo.\n• Sábado: Treino de membros inferiores.\n• Domingo: Descanso ou caminhada leve.",
  nutrition: "Rotina Diária Nutricional:\n• 06h30 – 07h00: Despertar e Primeira refeição.\n• 09h30 – 10h00: Lanche estratégico.\n• 12h30 – 13h30: Almoço equilibrado.\n• 16h00: Refeição Pré-Treino para máxima energia.\n• 20h30 – 21h00: Ceia / Jantar de recuperação.",
  hydration: "Hidratação Estratégica:\n• 06h00: Despertar. Hidratação imediata (500 ml de água).\n• Ao longo do dia: Manter fluxo constante.\n• Meta calculada conforme seu peso corporal atual.",
  sleep: "Recuperação Neural:\n• Dormir entre 6-8h por noite é essencial.\n• Ambiente totalmente escuro para produção de melatonina.\n• Evite telas no mínimo 1h antes de ir dormir."
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'login' | 'anamnesis' | 'main'>('login');
  const [protocolTemplates, setProtocolTemplates] = useState<ProtocolTemplates>(() => {
    const saved = localStorage.getItem('ep_health_global_protocols');
    return saved ? JSON.parse(saved) : DEFAULT_TEMPLATES;
  });

  const handleUpdateTemplates = (newTemplates: ProtocolTemplates) => {
    setProtocolTemplates(newTemplates);
    localStorage.setItem('ep_health_global_protocols', JSON.stringify(newTemplates));
  };

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    setView('main');
  };

  const handleRegister = (userData: Partial<User>) => {
    const newUser: User = {
      ...INITIAL_USER,
      ...userData,
      id: `u-${Date.now()}`,
      level: 1,
      xp: 0,
      xpMax: 1000,
    } as User;

    setUser(newUser);
    
    if (newUser.role === UserRole.PATIENT) {
      setView('anamnesis');
    } else {
      setView('main');
    }
  };

  const handleCompleteAnamnesis = (data: any) => {
    if (user) {
      setUser({ ...user, anamnesisData: data });
    }
    setView('main');
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col items-center justify-center">
      {view === 'login' && <LoginView onLogin={handleLogin} onRegister={handleRegister} />}
      
      {view === 'anamnesis' && user && (
        <AnamnesisView onComplete={handleCompleteAnamnesis} />
      )}

      {view === 'main' && user && (
        user.role === UserRole.ADMIN ? (
          <AdminDashboard user={user} onLogout={handleLogout} />
        ) : user.role === UserRole.PATIENT ? (
          <PatientHome 
            user={user} 
            onUpdateUser={setUser} 
            onLogout={handleLogout} 
            protocolTemplates={protocolTemplates} 
          />
        ) : (
          <ProfessionalDashboard 
            user={user} 
            onLogout={handleLogout} 
            protocolTemplates={protocolTemplates}
            onUpdateTemplates={handleUpdateTemplates}
          />
        )
      )}
    </div>
  );
};

export default App;
