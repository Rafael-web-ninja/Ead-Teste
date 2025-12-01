import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      <div className="flex flex-1 justify-center">
        <div className="flex flex-col w-full flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
            {/* Left Panel */}
            <div 
              className="relative hidden md:flex flex-col justify-end p-12 bg-cover bg-center" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC5I9uKY1cq8ZUEkRjMWs6S06VfKHiFbRoky2rk5ujjwyS_qhAmIyQwUiOUG7dPbJEc9AxMd0eJekmm_vXOJ80vop1OY9gJUO2z43bO-VJK9cAfDmCqTRA3ZiViGg-vpp_gSqH0mdsSlcR5AdeVNbW8l9Va1UpenSHTbKmheCH_ETpAbBMYKRkhoaE0wgfMtCNB9Mvo_YlXsw98r3AD-ABoXV9m4eyRtO2FKOoYMXl4t8kje2138dRB7cpZKaT1RUBTSm1CgyS9Vis")' }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10">
                <div className="mb-4 flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                  <span className="material-symbols-outlined text-white text-4xl">school</span>
                  <span className="text-white text-2xl font-bold">EAD Platform</span>
                </div>
                <h1 className="text-white tracking-light text-[32px] font-bold leading-tight">O seu futuro começa aqui.</h1>
                <p className="text-white/80 mt-2 text-lg">Acesse um mundo de conhecimento e transforme sua carreira.</p>
              </div>
            </div>
            
            {/* Right Panel */}
            <div className="flex flex-col justify-center py-12 px-6 sm:px-12 lg:px-16 bg-background-light dark:bg-background-dark">
              <div className="w-full max-w-md mx-auto">
                <div className="flex flex-col items-center md:hidden mb-8 cursor-pointer" onClick={() => navigate('/')}>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="material-symbols-outlined text-gray-800 dark:text-white text-4xl">school</span>
                    <span className="text-gray-800 dark:text-white text-2xl font-bold">EAD Platform</span>
                  </div>
                </div>

                {/* SegmentedButtons (Tab) */}
                <div className="flex mb-8">
                  <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-gray-200 dark:bg-[#283039] p-1">
                    <button 
                      onClick={() => setMode('login')}
                      className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal transition-colors ${mode === 'login' ? 'bg-white dark:bg-[#111418] shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-[#9dabb9]'}`}
                    >
                      <span className="truncate">Entrar</span>
                    </button>
                    <button 
                      onClick={() => setMode('signup')}
                      className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal transition-colors ${mode === 'signup' ? 'bg-white dark:bg-[#111418] shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-[#9dabb9]'}`}
                    >
                      <span className="truncate">Criar Conta</span>
                    </button>
                  </div>
                </div>

                {/* Form */}
                <div>
                  <h1 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-left">
                    {mode === 'login' ? 'Bem-vindo(a) de volta!' : 'Crie sua conta'}
                  </h1>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                    {mode === 'signup' && (
                        <div className="flex flex-col">
                        <label className="flex flex-col flex-1">
                            <p className="text-gray-800 dark:text-white text-base font-medium leading-normal pb-2">Nome Completo</p>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#3b4754] bg-white dark:bg-[#1c2127] focus:border-primary h-14 placeholder:text-gray-400 dark:placeholder:text-[#9dabb9] p-[15px] text-base font-normal leading-normal transition-colors" placeholder="Seu nome" type="text" />
                        </label>
                        </div>
                    )}
                    <div className="flex flex-col">
                      <label className="flex flex-col flex-1">
                        <p className="text-gray-800 dark:text-white text-base font-medium leading-normal pb-2">Email</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#3b4754] bg-white dark:bg-[#1c2127] focus:border-primary h-14 placeholder:text-gray-400 dark:placeholder:text-[#9dabb9] p-[15px] text-base font-normal leading-normal transition-colors" placeholder="seuemail@exemplo.com" type="email" />
                      </label>
                    </div>
                    <div className="flex flex-col">
                      <label className="flex flex-col flex-1">
                        <div className="flex justify-between items-center pb-2">
                          <p className="text-gray-800 dark:text-white text-base font-medium leading-normal">Senha</p>
                          {mode === 'login' && <a className="text-sm font-medium text-primary hover:underline" href="#">Esqueceu sua senha?</a>}
                        </div>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#3b4754] bg-white dark:bg-[#1c2127] focus:border-primary h-14 placeholder:text-gray-400 dark:placeholder:text-[#9dabb9] p-[15px] text-base font-normal leading-normal transition-colors" placeholder="Sua senha" type="password" />
                      </label>
                    </div>
                    <div>
                      <button className="flex w-full justify-center rounded-lg bg-primary px-3 py-4 text-base font-semibold leading-6 text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors" type="submit">
                        {mode === 'login' ? 'Entrar na Plataforma' : 'Criar Conta'}
                      </button>
                    </div>
                  </form>
                  
                  <div className="mt-8">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="bg-background-light dark:bg-background-dark px-2 text-gray-500 dark:text-gray-400">Ou entre com</span>
                      </div>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-4">
                      <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 dark:border-[#3b4754] bg-white dark:bg-[#1c2127] px-3 py-3.5 text-gray-800 dark:text-white shadow-sm hover:bg-gray-50 dark:hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 0a10 10 0 100 20 10 10 0 000-20zM2.81 6.51A8 8 0 0110 2a7.95 7.95 0 014.88 1.68l-1.3 1.3A6 6 0 0010 4a5.96 5.96 0 00-4.9 2.51l-2.29-2.3zm14.38 6.98A8 8 0 0110 18a7.95 7.95 0 01-4.88-1.68l1.3-1.3A6 6 0 0010 16a5.96 5.96 0 004.9-2.51l2.29 2.3z" fillRule="evenodd"></path></svg>
                        <span className="text-sm font-semibold leading-6">Google</span>
                      </button>
                      <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 dark:border-[#3b4754] bg-white dark:bg-[#1c2127] px-3 py-3.5 text-gray-800 dark:text-white shadow-sm hover:bg-gray-50 dark:hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 0a10 10 0 100 20 10 10 0 000-20zM7 5a3 3 0 013-3h3a3 3 0 013 3v10a3 3 0 01-3 3h-3a3 3 0 01-3-3V5z" fillRule="evenodd"></path></svg>
                        <span className="text-sm font-semibold leading-6">Facebook</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;