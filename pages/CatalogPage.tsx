import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseCard from '../components/CourseCard';
import { MOCK_COURSES } from '../constants';

const CatalogPage: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="w-full px-4 py-8 md:px-10 lg:px-20 xl:px-40">
          {/* PageHeading */}
          <div className="mb-8">
            <div className="flex flex-col gap-2">
              <p className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white">Explore Nossos Cursos</p>
              <p className="text-base font-normal text-gray-500 dark:text-gray-400">Encontre o curso perfeito para impulsionar sua carreira.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {/* Sidebar with Filters */}
            <aside className="col-span-1 lg:col-span-1">
              <div className="sticky top-24 rounded-xl border border-gray-200/80 bg-white p-4 dark:border-white/10 dark:bg-background-dark/50">
                {/* SearchBar */}
                <div className="mb-4">
                  <label className="flex w-full flex-col">
                    <div className="relative flex h-11 w-full flex-1 items-stretch">
                      <div className="text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2">
                        <span className="material-symbols-outlined">search</span>
                      </div>
                      <input className="form-input h-full w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-300 bg-transparent pl-10 text-base text-gray-800 placeholder:text-gray-400 focus:border-primary focus:ring-primary dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500" placeholder="Buscar por curso..." />
                    </div>
                  </label>
                </div>
                {/* SectionHeader for Filters */}
                <h3 className="px-1 pb-2 pt-2 text-lg font-bold leading-tight tracking-tight text-gray-900 dark:text-white">Filtros</h3>
                {/* Accordions for Filters */}
                <div className="flex flex-col">
                  <details className="group flex flex-col border-t border-gray-200 py-2 dark:border-gray-700" open>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Categorias</p>
                      <div className="text-gray-600 transition-transform group-open:rotate-180 dark:text-gray-400">
                        <span className="material-symbols-outlined">expand_more</span>
                      </div>
                    </summary>
                    <div className="space-y-2 pb-2 pt-1">
                      {['Desenvolvimento Web', 'Design Gráfico', 'Marketing Digital', 'Data Science'].map((cat, i) => (
                         <label key={i} className="flex items-center space-x-2">
                         <input type="checkbox" className="form-checkbox h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-700" />
                         <span className="text-sm text-gray-600 dark:text-gray-400">{cat}</span>
                       </label>
                      ))}
                    </div>
                  </details>
                  <details className="group flex flex-col border-t border-gray-200 py-2 dark:border-gray-700">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Nível de Dificuldade</p>
                      <div className="text-gray-600 transition-transform group-open:rotate-180 dark:text-gray-400">
                        <span className="material-symbols-outlined">expand_more</span>
                      </div>
                    </summary>
                    <div className="space-y-2 pb-2 pt-1">
                      {['Iniciante', 'Intermediário', 'Avançado'].map((level, i) => (
                         <label key={i} className="flex items-center space-x-2">
                         <input type="radio" name="difficulty" className="form-radio h-4 w-4 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-700" />
                         <span className="text-sm text-gray-600 dark:text-gray-400">{level}</span>
                       </label>
                      ))}
                    </div>
                  </details>
                </div>
                <div className="mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4 dark:border-gray-700">
                  <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                    <span className="truncate">Aplicar Filtros</span>
                  </button>
                  <button className="flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-transparent px-4 text-sm font-medium text-primary ring-1 ring-inset ring-primary/50 transition-colors hover:bg-primary/10">
                    <span className="truncate">Limpar Tudo</span>
                  </button>
                </div>
              </div>
            </aside>
            {/* Main Content Area with Courses */}
            <div className="col-span-1 lg:col-span-3">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Mostrando <span className="font-bold text-gray-800 dark:text-white">{MOCK_COURSES.length}</span> de <span className="font-bold text-gray-800 dark:text-white">48</span> cursos</p>
                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-sm text-gray-600 dark:text-gray-400">Ordenar por:</label>
                  <select id="sort" className="form-select h-9 rounded-lg border-gray-300 bg-white text-sm focus:border-primary focus:ring-primary dark:border-gray-700 dark:bg-background-dark dark:text-white">
                    <option>Mais Populares</option>
                    <option>Mais Recentes</option>
                    <option>Melhor Avaliados</option>
                  </select>
                </div>
              </div>
              {/* Course Card Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {MOCK_COURSES.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
              </div>
              {/* Pagination */}
              <nav aria-label="Pagination" className="mt-8 flex items-center justify-center">
                <ul className="inline-flex items-center -space-x-px">
                  <li>
                    <a href="#" className="ml-0 flex h-9 items-center justify-center rounded-l-lg border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-background-dark/50 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Anterior</a>
                  </li>
                  <li>
                    <a href="#" className="flex h-9 items-center justify-center border border-gray-300 bg-primary/20 px-3 font-semibold leading-tight text-primary dark:border-gray-700 dark:bg-primary/20">1</a>
                  </li>
                  <li>
                    <a href="#" className="flex h-9 items-center justify-center border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-background-dark/50 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">2</a>
                  </li>
                  <li>
                    <a href="#" className="flex h-9 items-center justify-center border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-background-dark/50 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">3</a>
                  </li>
                  <li>
                    <a href="#" className="flex h-9 items-center justify-center rounded-r-lg border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-background-dark/50 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Próximo</a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CatalogPage;