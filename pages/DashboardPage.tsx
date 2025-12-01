
import React from 'react';
import { MOCK_COURSES } from '../constants';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const progressCourses = MOCK_COURSES.filter(c => c.progress !== undefined);
  const completedCount = progressCourses.filter(c => c.status === 'Completed').length;
  const inProgressCount = progressCourses.filter(c => c.status === 'In Progress').length;
  const totalProgress = 66; // Hardcoded from visual

  return (
    <DashboardLayout>
      {/* PageHeading */}
      <div className="flex flex-wrap justify-between gap-3 mb-6">
        <div className="flex min-w-72 flex-col gap-2">
          <p className="text-white text-4xl font-bold leading-tight tracking-[-0.033em]">Bem-vinda de volta, Ana!</p>
          <p className="text-[#9dabb9] text-base font-normal leading-normal">Continue de onde você parou e explore seus cursos.</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Continue Watching Card */}
          <div className="flex flex-col gap-4">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Continue seus estudos</h2>
            <div className="flex flex-col md:flex-row items-stretch justify-between gap-6 rounded-xl bg-[#1c2127] p-6 shadow-[0_0_4px_rgba(0,0,0,0.1)]">
              <div className="flex flex-[2_2_0px] flex-col gap-4 justify-between">
                <div className="flex flex-col gap-2">
                  <p className="text-[#9dabb9] text-sm font-medium">UI/UX Design Avançado</p>
                  <p className="text-white text-xl font-bold leading-tight">Aula 05: Princípios de Prototipagem</p>
                  <p className="text-[#9dabb9] text-sm font-normal leading-normal">Você está quase lá! Continue aprendendo sobre como criar protótipos interativos e eficazes.</p>
                </div>
                <div className="w-full">
                  <div className="w-full bg-gray-600 rounded-full h-2.5 mb-2">
                    <div className="bg-primary h-2.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-sm text-[#9dabb9]">75% concluído</p>
                </div>
                <button onClick={() => navigate('/course/5')} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold leading-normal w-fit hover:bg-primary/90 transition-colors duration-200">
                  <span className="truncate">Continuar de onde parei</span>
                </button>
              </div>
              <div 
                className="w-full md:w-56 h-48 md:h-auto bg-center bg-no-repeat aspect-square bg-cover rounded-lg flex-1" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDzHeSZA428gWQKzpE6u_CPGMcrusqnAWT-sAONyilASp6ywWriryfBdwK5zsRNhuoB6OVJfd9PVp_i-tKiQFk7n84R-YYe74cnphS7QV0-RdIuYKNW6get9wjTPupto1eMegwDA3yazzfJw9NQi-7pdyHIYFtSEVRqC7l0fX88dLgrV0VLuDPNynC7ZcLF1svYK8izZzu4TL0VRQBZMgS42cQetpNRzLkV7z3wm8yla7bgcCuKfxuDBDE3aYNuwmwisJOjcrdbKrc")' }}
              ></div>
            </div>
          </div>

          {/* My Courses Grid */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Meus Cursos</h2>
                <Link to="/dashboard/courses" className="text-primary text-sm font-bold hover:underline">Ver todos</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {progressCourses.slice(0, 2).map(course => (
                <div key={course.id} className="flex flex-col gap-4 rounded-xl bg-[#1c2127] p-4 shadow-[0_0_4px_rgba(0,0,0,0.1)]">
                  <div 
                    className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" 
                    style={{ backgroundImage: `url("${course.image}")` }}
                  ></div>
                  <div className="flex flex-col gap-3 px-1 flex-grow">
                    <h3 className="text-white text-base font-bold leading-tight">{course.title}</h3>
                    <div className="w-full mt-auto">
                      <div className="flex justify-between items-center mb-1">
                        <p className={`text-sm font-medium ${course.status === 'Completed' ? 'text-green-400' : 'text-primary'}`}>
                            {course.status === 'Completed' ? 'Concluído' : 'Em Andamento'}
                        </p>
                        <p className="text-sm text-[#9dabb9]">{course.progress}%</p>
                      </div>
                      <div className="w-full bg-gray-600 rounded-full h-2">
                        <div className={`h-2 rounded-full ${course.status === 'Completed' ? 'bg-green-400' : 'bg-primary'}`} style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate(`/course/${course.id}`)}
                    className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#283039] text-white text-sm font-medium leading-normal hover:bg-[#3a4450] transition-colors duration-200">
                    <span className="truncate">Acessar Curso</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          {/* Progress Overview */}
          <div className="flex flex-col gap-4">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Seu Progresso</h2>
            <div className="flex flex-col gap-6 rounded-xl bg-[#1c2127] p-6 shadow-[0_0_4px_rgba(0,0,0,0.1)]">
              <div className="relative w-40 h-40 mx-auto">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#283039" strokeWidth="3"></path>
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#137fec" strokeDasharray={`${totalProgress}, 100`} strokeLinecap="round" strokeWidth="3"></path>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">{totalProgress}%</span>
                  <span className="text-sm text-[#9dabb9]">Geral</span>
                </div>
              </div>
              <div className="flex flex-col gap-4 text-center">
                <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-[#283039]">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <span className="text-[#9dabb9]">Cursos Concluídos</span>
                  </div>
                  <span className="font-bold text-white">{completedCount}</span>
                </div>
                <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-[#283039]">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="text-[#9dabb9]">Cursos em Andamento</span>
                  </div>
                  <span className="font-bold text-white">{inProgressCount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* My Certificates */}
          <div className="flex flex-col gap-4">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Certificados</h2>
            <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-[#1c2127] p-6 text-center shadow-[0_0_4px_rgba(0,0,0,0.1)]">
              <span className="material-symbols-outlined text-5xl text-yellow-400">workspace_premium</span>
              <p className="text-white text-lg font-bold">Você possui 1 certificado!</p>
              <p className="text-[#9dabb9] text-sm">Continue estudando para desbloquear mais conquistas e certificados.</p>
              <button 
                onClick={() => navigate('/dashboard/certificates')}
                className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 text-primary text-sm font-medium leading-normal hover:bg-primary/30 transition-colors duration-200">
                <span className="truncate">Ver meus certificados</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
