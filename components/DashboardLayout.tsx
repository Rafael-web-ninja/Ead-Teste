
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    return location.pathname === path ? 'bg-primary/20 text-primary' : 'text-white hover:bg-white/10';
  };

  return (
    <div className="relative flex min-h-screen w-full font-display bg-background-light dark:bg-background-dark">
      {/* SideNavBar */}
      <aside className="hidden lg:flex h-screen w-64 flex-col bg-[#111418] p-4 sticky top-0 border-r border-white/5">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 py-4 px-2">
            <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDD62kKN8elp0fjatDS8f7Rwc1WgCXqM74ZQdScQVmACDVTlw9dT8hALXCzzbMKRIAPziAxDgFsZvL7meB0-ZsLnwZQgf1Oivf4q9XHqzL1KiH1GosDGoVeX5PAYk0rG6drwuDJmpf5s4OTy7NU_uzuJYekzMIugfR9E-eynfQRb_bYajw9FmJzIb1kg1VjUWYXJXkcHg0bLwGFauN7owiTkTUvY_1nG237Nr-SJtp48xRRXhpJrjOKx9B5okCRynwa8W28uNzp3dM")' }}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-white text-base font-medium leading-normal">Ana Clara</h1>
              <p className="text-[#9dabb9] text-sm font-normal leading-normal">aluno@email.com</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2">
            <Link to="/dashboard" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/dashboard')}`}>
              <span className="material-symbols-outlined">dashboard</span>
              <p className="text-sm font-medium leading-normal">Dashboard</p>
            </Link>
            <Link to="/dashboard/courses" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/dashboard/courses')}`}>
              <span className="material-symbols-outlined">school</span>
              <p className="text-sm font-medium leading-normal">Meus Cursos</p>
            </Link>
            <Link to="/dashboard/certificates" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/dashboard/certificates')}`}>
              <span className="material-symbols-outlined">workspace_premium</span>
              <p className="text-sm font-medium leading-normal">Certificados</p>
            </Link>
            <Link to="/dashboard/profile" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/dashboard/profile')}`}>
              <span className="material-symbols-outlined">person</span>
              <p className="text-sm font-medium leading-normal">Perfil</p>
            </Link>
            <Link to="/dashboard/help" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/dashboard/help')}`}>
              <span className="material-symbols-outlined">help_center</span>
              <p className="text-sm font-medium leading-normal">Ajuda</p>
            </Link>
          </nav>
        </div>
        <div className="mt-auto">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#9dabb9] hover:bg-white/10 hover:text-white transition-colors duration-200">
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium leading-normal">Sair</p>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* TopNavBar */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-4 sm:px-10 py-4 sticky top-0 bg-background-dark/95 backdrop-blur-sm z-20">
            {/* Mobile Menu Toggle (Visible only on small screens) */}
             <div className="lg:hidden flex items-center mr-4">
                <button className="text-white">
                    <span className="material-symbols-outlined">menu</span>
                </button>
            </div>

          <div className="flex items-center gap-8 flex-1">
            <label className="flex flex-col min-w-40 !h-10 w-full sm:w-80">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-[#9dabb9] flex border-none bg-[#283039] items-center justify-center pl-4 rounded-l-lg border-r-0">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-full placeholder:text-[#9dabb9] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Buscar..." />
              </div>
            </label>
          </div>
          <div className="flex justify-end gap-6 items-center">
            <button className="relative flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-transparent text-[#9dabb9] hover:text-white transition-colors duration-200 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
              <span className="material-symbols-outlined text-2xl">notifications</span>
              <div className="absolute top-1.5 right-2 w-2.5 h-2.5 bg-primary rounded-full border-2 border-background-dark"></div>
            </button>
            <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 cursor-pointer" 
                onClick={() => navigate('/dashboard/profile')}
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCw8Dzuix4Eedygr0wJ21AYETDW7m48_nL7aSCJZMKvvfEib2vXUyXwSXidAvApH_dCEmEs6AmXYp0N1npFcmWSzHrZ8d0DXiyYUjczZcxQDGe_ReLLHNYApn2SgFWe_rdb5Wb1lIlYhf_KC0LiFl2EyR4Cn6CYctJawovtUpE1aj859XfhUUglbyvOHOTSPL5qb6qgwdJZtNDfZniG67OXuBoaDGhV3x2gXGXNuC82YKeNVy3IC-Yv-ecwYenGel6778ornKSu78Q")' }}
            ></div>
          </div>
        </header>

        <div className="p-4 sm:p-10">
            {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
