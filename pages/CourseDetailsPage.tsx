import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useParams, Link } from 'react-router-dom';
import { MOCK_COURSES, REVIEWS } from '../constants';

const CourseDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  // Fallback to first course if id not found or matches none, for demo purposes
  const course = MOCK_COURSES.find(c => c.id === id) || MOCK_COURSES[2];

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="w-full flex-grow">
        <div className="w-full px-4 py-8 md:px-10 lg:px-20 xl:px-40">
          {/* Breadcrumbs */}
          <div className="mb-6 flex flex-wrap gap-2">
            <Link to="/" className="text-sm font-medium text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Home</Link>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">/</span>
            <Link to="/courses" className="text-sm font-medium text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Cursos</Link>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">/</span>
            <span className="text-sm font-medium text-gray-800 dark:text-white">{course.title}</span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
            {/* Main Content Column */}
            <div className="lg:col-span-2">
              {/* HeaderImage */}
              <div className="mb-6">
                <div 
                    className="bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-xl min-h-[320px] relative" 
                    style={{ backgroundImage: `url("${course.image}")` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="p-6 relative z-10">
                    <h1 className="text-white text-3xl font-bold leading-tight tracking-tight md:text-4xl">{course.title}</h1>
                  </div>
                </div>
              </div>

              {/* ActionsBar */}
              <div className="mb-8 flex flex-wrap justify-start gap-4">
                <div className="flex items-center gap-3 rounded-lg bg-gray-100 p-3 dark:bg-white/10">
                  <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{course.duration}</p>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-gray-100 p-3 dark:bg-white/10">
                  <span className="material-symbols-outlined text-primary text-2xl">school</span>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">Com certificado</p>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-gray-100 p-3 dark:bg-white/10">
                  <span className="material-symbols-outlined text-primary text-2xl">all_inclusive</span>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">Acesso vitalício</p>
                </div>
              </div>

              {/* BodyText */}
              <div className="space-y-8">
                <div className="rounded-xl border border-gray-200/80 bg-white p-6 dark:border-gray-700/50 dark:bg-background-dark">
                  <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">Descrição do Curso</h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Um curso completo para quem deseja iniciar na carreira de {course.category}. Abordamos desde a lógica básica até a construção de projetos reais para o seu portfólio.
                    {course.description}
                  </p>
                </div>

                {/* Curriculum */}
                <div className="rounded-xl border border-gray-200/80 bg-white p-6 dark:border-gray-700/50 dark:bg-background-dark">
                  <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Currículo do Curso</h2>
                  <div className="space-y-3">
                    <details className="group rounded-lg bg-gray-50 p-4 dark:bg-white/5" open>
                      <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-gray-800 dark:text-gray-100">
                        Módulo 1: Fundamentos
                        <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                      </summary>
                      <ul className="mt-4 space-y-2 border-t border-gray-200 pt-3 dark:border-gray-700">
                        <li className="flex items-center justify-between text-gray-600 dark:text-gray-300">
                          <div className="flex items-center gap-3"><span className="material-symbols-outlined text-base">play_circle</span><span>Introdução</span></div><span className="text-xs">45 min</span>
                        </li>
                        <li className="flex items-center justify-between text-gray-600 dark:text-gray-300">
                          <div className="flex items-center gap-3"><span className="material-symbols-outlined text-base">play_circle</span><span>Conceitos Básicos</span></div><span className="text-xs">1h 15min</span>
                        </li>
                      </ul>
                    </details>
                    <details className="group rounded-lg bg-gray-50 p-4 dark:bg-white/5">
                      <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-gray-800 dark:text-gray-100">
                        Módulo 2: Avançando
                        <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                      </summary>
                      <ul className="mt-4 space-y-2 border-t border-gray-200 pt-3 dark:border-gray-700">
                        <li className="flex items-center justify-between text-gray-600 dark:text-gray-300">
                          <div className="flex items-center gap-3"><span className="material-symbols-outlined text-base">play_circle</span><span>Prática</span></div><span className="text-xs">50 min</span>
                        </li>
                      </ul>
                    </details>
                  </div>
                </div>

                {/* Instructor Profile */}
                <div className="rounded-xl border border-gray-200/80 bg-white p-6 dark:border-gray-700/50 dark:bg-background-dark">
                  <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Instrutor</h2>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    <img className="h-20 w-20 rounded-full object-cover" src={course.instructorAvatar} alt={course.instructorName} />
                    <div>
                      <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">{course.instructorName}</h3>
                      <p className="text-sm text-primary">Desenvolvedor Sênior & Educador</p>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Com mais de 10 anos de experiência, liderando projetos inovadores e ensinando milhares de alunos.</p>
                    </div>
                  </div>
                </div>

                {/* Student Reviews */}
                <div className="rounded-xl border border-gray-200/80 bg-white p-6 dark:border-gray-700/50 dark:bg-background-dark">
                  <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Avaliações dos Alunos</h2>
                  <div className="mb-4 flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-amber-500">4.8</span>
                    <div className="flex text-amber-500">
                       {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">(1.240 avaliações)</span>
                  </div>
                  <div className="space-y-4">
                    {REVIEWS.map(review => (
                        <div key={review.id} className="border-t border-gray-200 pt-4 dark:border-gray-700">
                        <div className="flex items-center gap-2">
                          <div className="flex text-amber-500">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="material-symbols-outlined !text-base" style={{ fontVariationSettings: `'FILL' ${i < Math.floor(review.rating) ? 1 : 0}` }}>star</span>
                            ))}
                          </div>
                          <p className="font-semibold text-sm text-gray-800 dark:text-gray-100">{review.name}</p>
                        </div>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Sidebar Card */}
            <aside className="lg:sticky top-24 h-fit">
              <div className="rounded-xl border border-gray-200/80 bg-white p-6 shadow-sm dark:border-gray-700/50 dark:bg-background-dark">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{course.price}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Pagamento único</p>
                <button className="mt-4 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold tracking-wide transition-colors hover:bg-primary/90">
                  <span className="truncate">Inscreva-se Agora</span>
                </button>
                <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">Garantia de 30 dias para reembolso</p>
                <div className="mt-6 border-t border-gray-200 pt-6 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">Este curso inclui:</h3>
                  <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">ondemand_video</span><span>{course.duration} de vídeo sob demanda</span></li>
                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">description</span><span>25 artigos e recursos</span></li>
                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">devices</span><span>Acesso no celular e na TV</span></li>
                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">workspace_premium</span><span>Certificado de conclusão</span></li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CourseDetailsPage;