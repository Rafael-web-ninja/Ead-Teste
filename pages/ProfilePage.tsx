
import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const ProfilePage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em] mb-8">Meu Perfil</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column: Avatar & Basic Info */}
            <div className="md:col-span-1 flex flex-col gap-6">
                <div className="bg-[#1c2127] rounded-xl p-6 border border-white/5 flex flex-col items-center text-center">
                    <div className="relative mb-4">
                        <div 
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-32 border-4 border-[#283039]" 
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDD62kKN8elp0fjatDS8f7Rwc1WgCXqM74ZQdScQVmACDVTlw9dT8hALXCzzbMKRIAPziAxDgFsZvL7meB0-ZsLnwZQgf1Oivf4q9XHqzL1KiH1GosDGoVeX5PAYk0rG6drwuDJmpf5s4OTy7NU_uzuJYekzMIugfR9E-eynfQRb_bYajw9FmJzIb1kg1VjUWYXJXkcHg0bLwGFauN7owiTkTUvY_1nG237Nr-SJtp48xRRXhpJrjOKx9B5okCRynwa8W28uNzp3dM")' }}
                        ></div>
                        <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors shadow-lg">
                            <span className="material-symbols-outlined text-xl">edit</span>
                        </button>
                    </div>
                    <h2 className="text-white text-xl font-bold">Ana Clara</h2>
                    <p className="text-[#9dabb9]">aluno@email.com</p>
                    <div className="mt-6 w-full flex flex-col gap-2">
                         <div className="flex justify-between text-sm">
                            <span className="text-[#9dabb9]">Membro desde</span>
                            <span className="text-white">Jan 2024</span>
                         </div>
                         <div className="flex justify-between text-sm">
                            <span className="text-[#9dabb9]">Cursos Inscritos</span>
                            <span className="text-white">3</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Forms */}
            <div className="md:col-span-2 flex flex-col gap-8">
                {/* Personal Information */}
                <div className="bg-[#1c2127] rounded-xl p-6 border border-white/5">
                    <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">person</span>
                        Informações Pessoais
                    </h3>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#9dabb9]">Nome</label>
                                <input type="text" defaultValue="Ana" className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#9dabb9]">Sobrenome</label>
                                <input type="text" defaultValue="Clara" className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[#9dabb9]">Email</label>
                            <input type="email" defaultValue="aluno@email.com" className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3" />
                        </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[#9dabb9]">Biografia</label>
                            <textarea rows={3} className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3 resize-none" placeholder="Conte um pouco sobre você..."></textarea>
                        </div>
                        <div className="flex justify-end">
                            <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors">
                                Salvar Alterações
                            </button>
                        </div>
                    </form>
                </div>

                {/* Password Change */}
                <div className="bg-[#1c2127] rounded-xl p-6 border border-white/5">
                    <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">lock</span>
                        Segurança
                    </h3>
                     <form className="space-y-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[#9dabb9]">Senha Atual</label>
                            <input type="password" className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#9dabb9]">Nova Senha</label>
                                <input type="password" className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#9dabb9]">Confirmar Nova Senha</label>
                                <input type="password" className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3" />
                            </div>
                        </div>
                         <div className="flex justify-end">
                            <button className="bg-[#283039] text-white border border-white/10 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-[#3a4450] transition-colors">
                                Atualizar Senha
                            </button>
                        </div>
                     </form>
                </div>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
