
import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { MOCK_COURSES } from '../constants';
import { useNavigate } from 'react-router-dom';

const MyCoursesPage: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | 'In Progress' | 'Completed'>('All');
  
  // Filter courses that have progress (mocking enrolled courses)
  const myCourses = MOCK_COURSES.filter(c => c.progress !== undefined);
  
  const filteredCourses = filter === 'All' 
    ? myCourses 
    : myCourses.filter(c => c.status === filter);

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em]">Meus Cursos</h1>
                <p className="text-[#9dabb9] text-base mt-1">Gerencie seu aprendizado e acompanhe seu progresso.</p>
            </div>
            {/* Filter Tabs */}
            <div className="bg-[#1c2127] p-1 rounded-lg flex">
                {['All', 'In Progress', 'Completed'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${filter === f ? 'bg-[#283039] text-white shadow-sm' : 'text-[#9dabb9] hover:text-white'}`}
                    >
                        {f === 'All' ? 'Todos' : f === 'In Progress' ? 'Em Andamento' : 'Concluídos'}
                    </button>
                ))}
            </div>
        </div>

        {filteredCourses.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {filteredCourses.map(course => (
               <div key={course.id} className="flex flex-col gap-4 rounded-xl bg-[#1c2127] p-4 shadow-[0_0_4px_rgba(0,0,0,0.1)] border border-white/5 hover:border-white/10 transition-colors">
                 <div 
                   className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg relative group cursor-pointer" 
                   onClick={() => navigate(`/course/${course.id}`)}
                   style={{ backgroundImage: `url("${course.image}")` }}
                 >
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                        <span className="material-symbols-outlined text-white text-4xl">play_circle</span>
                    </div>
                 </div>
                 <div className="flex flex-col gap-3 px-1 flex-grow">
                   <div className="flex items-start justify-between gap-2">
                        <h3 className="text-white text-base font-bold leading-tight">{course.title}</h3>
                        <span className="material-symbols-outlined text-[#9dabb9] cursor-pointer hover:text-white">more_vert</span>
                   </div>
                   <p className="text-sm text-[#9dabb9] line-clamp-2">{course.description}</p>
                   
                   <div className="w-full mt-auto pt-2">
                     <div className="flex justify-between items-center mb-1">
                       <p className={`text-xs font-bold uppercase tracking-wider ${course.status === 'Completed' ? 'text-green-400' : 'text-primary'}`}>
                           {course.status === 'Completed' ? 'Concluído' : 'Em Andamento'}
                       </p>
                       <p className="text-xs text-white font-medium">{course.progress}%</p>
                     </div>
                     <div className="w-full bg-gray-700 rounded-full h-1.5">
                       <div className={`h-1.5 rounded-full ${course.status === 'Completed' ? 'bg-green-400' : 'bg-primary'}`} style={{ width: `${course.progress}%` }}></div>
                     </div>
                   </div>
                 </div>
                 <button 
                   onClick={() => navigate(`/course/${course.id}`)}
                   className="w-full flex cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#283039] text-white text-sm font-medium hover:bg-[#3a4450] transition-colors border border-white/5">
                   {course.status === 'Completed' ? 'Rever Curso' : 'Continuar Estudando'}
                 </button>
               </div>
             ))}
           </div>
        ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-[#1c2127] p-6 rounded-full mb-4">
                    <span className="material-symbols-outlined text-4xl text-[#9dabb9]">school</span>
                </div>
                <h3 className="text-white text-xl font-bold mb-2">Nenhum curso encontrado</h3>
                <p className="text-[#9dabb9] max-w-md mx-auto">Não encontramos cursos com este status. Explore nosso catálogo para começar algo novo.</p>
                <button onClick={() => navigate('/courses')} className="mt-6 px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors">
                    Explorar Cursos
                </button>
            </div>
        )}
       
      </div>
    </DashboardLayout>
  );
};

export default MyCoursesPage;
