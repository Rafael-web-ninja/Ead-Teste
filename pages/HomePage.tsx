import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseCard from '../components/CourseCard';
import { MOCK_COURSES } from '../constants';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  // Get first 4 courses for display
  const featuredCourses = MOCK_COURSES.slice(0, 4);

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <div className="@container">
          {/* Hero Section */}
          <div className="flex flex-col gap-6 px-4 py-10 md:px-10 lg:px-20 xl:px-40 @[480px]:gap-8 @[864px]:flex-row @[864px]:py-20">
            <div className="flex flex-col gap-6 @[480px]:min-w-[400px] @[480px]:gap-8 @[864px]:justify-center">
              <div className="flex flex-col gap-2 text-left">
                <h1 className="text-black dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                  Transforme sua carreira com nossos cursos online
                </h1>
                <h2 className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">
                  Aprenda com especialistas do mercado, no seu ritmo e de qualquer lugar. Comece sua jornada de aprendizado hoje mesmo.
                </h2>
              </div>
              <button 
                onClick={() => navigate('/courses')}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] hover:bg-primary/90 transition-colors">
                <span className="truncate">Explore nossos cursos</span>
              </button>
            </div>
            <div 
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl @[480px]:h-auto @[480px]:min-w-[400px] @[864px]:w-full" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD0ChHZlILkWS-XgU6ZTusXD-waeIJb6IuQoJ2E1wVPeoY30dQn_KH6NG-oNWvD6EaC5MAz3K7yq9PlFL8omTf_gepfR1H94MeaBxHOY_W2lo_99CP8vnBFa58f6HqgGqyYcn6P7g8Jsm5n8H25-y4XPTFLssmi_pxNk9dhGpItfCKGBndXU--wFqJ97RmBCvx4MRYj04r94pRw1Dy47d_u-csIVDcZKo5yxjxDMDGODhSJ3jFp71FcYscfqYAobPLtIY4ahcVtGrg")' }}
            ></div>
          </div>

          {/* Featured Courses */}
          <div className="px-4 md:px-10 lg:px-20 xl:px-40 py-10">
            <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-6">Cursos em Destaque</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="flex flex-col gap-10 px-4 md:px-10 lg:px-20 xl:px-40 py-10 @container">
            <div className="flex flex-col gap-4">
              <h1 className="text-black dark:text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                Por que estudar conosco?
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal max-w-[720px]">
                Oferecemos uma plataforma completa para você alcançar seus objetivos profissionais com flexibilidade e qualidade.
              </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-0">
              <div className="flex flex-1 gap-3 rounded-xl border border-gray-200/10 dark:border-white/10 bg-white dark:bg-white/5 p-4 flex-col">
                <div className="text-primary">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-black dark:text-white text-base font-bold leading-tight">Aprenda no seu ritmo</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Acesse as aulas quando e onde quiser, adaptando os estudos à sua rotina.</p>
                </div>
              </div>
              <div className="flex flex-1 gap-3 rounded-xl border border-gray-200/10 dark:border-white/10 bg-white dark:bg-white/5 p-4 flex-col">
                <div className="text-primary">
                  <span className="material-symbols-outlined">workspace_premium</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-black dark:text-white text-base font-bold leading-tight">Certificado de Conclusão</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Receba um certificado reconhecido para comprovar suas novas habilidades.</p>
                </div>
              </div>
              <div className="flex flex-1 gap-3 rounded-xl border border-gray-200/10 dark:border-white/10 bg-white dark:bg-white/5 p-4 flex-col">
                <div className="text-primary">
                  <span className="material-symbols-outlined">school</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-black dark:text-white text-base font-bold leading-tight">Professores especialistas</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Conte com a orientação de profissionais experientes e atuantes no mercado.</p>
                </div>
              </div>
            </div>
          </div>

           {/* Testimonials */}
           <div className="px-4 md:px-10 lg:px-20 xl:px-40 py-10">
            <div className="flex flex-col items-center gap-4 text-center">
              <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">O que nossos alunos dizem</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl">Depoimentos de quem já transformou a carreira com a nossa plataforma.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {/* Review 1 */}
              <div className="flex flex-col gap-4 rounded-xl border border-gray-200/10 dark:border-white/10 bg-white dark:bg-white/5 p-6">
                <div className="flex items-center gap-4">
                  <img className="h-12 w-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1uc-U80opR-TtaDi1lQ3gOP3frP-AiBQJTcyLw9hKFm4aPHtqNRcHybIqKiGsu1Pdz42IWz9LQJuJYGTP5A3UeeBNg3zGNAdJZSvcyU7gQ8FNFU1y_sueQu1RmmV3BXLiIat0muxnVFRTeBGS2TqPDDEGYvC_lPlgkC1Hcn-rETelyIVnJBxyUwbMtB2v5LRQCU3E1JD95djUxnStKA1F0nltcZfPgzmYB2fCCE8KW0DZsPL2zh4o4lDhC6keBnC_n1b7XAZ79qo" alt="Ana Silva" />
                  <div>
                    <h3 className="text-black dark:text-white font-bold">Ana Silva</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Aluna de Marketing Digital</p>
                  </div>
                </div>
                <p className="text-gray-800 dark:text-gray-300 italic">"A flexibilidade dos horários foi essencial para eu conseguir conciliar o trabalho com os estudos. O conteúdo é incrível e os professores são muito atenciosos!"</p>
              </div>
              {/* Review 2 */}
              <div className="flex flex-col gap-4 rounded-xl border border-gray-200/10 dark:border-white/10 bg-white dark:bg-white/5 p-6">
                <div className="flex items-center gap-4">
                  <img className="h-12 w-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC-OBCz8cTRxE04g7B4EIOL0QIFqJD86i6RJrMBoiXk1WgHqvCwp9a24M5MCVrc67Iy0XarLrgQtSpKDEEqMGzp51LST_6AUCJ_-udkfevCGSKtYuMnI54hVhRBZ-ptkC619VuDbexrI-2YPccmMtSig3v7mHoM4KzftzH0uu3_5OP8Us5n18IaftHkdHg2a_0RHXLtJ8iryMVOn8eYTQG2wNNyV-j00VzvuEPoQJiE1_s1bQuFehqWXCjW2b2yKi7gyNIeptcdEE" alt="Bruno Costa" />
                  <div>
                    <h3 className="text-black dark:text-white font-bold">Bruno Costa</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Aluno de Desenvolvimento Web</p>
                  </div>
                </div>
                <p className="text-gray-800 dark:text-gray-300 italic">"Consegui meu primeiro emprego como desenvolvedor graças ao curso. A abordagem prática e os projetos reais fizeram toda a diferença no meu portfólio."</p>
              </div>
              {/* Review 3 */}
              <div className="flex flex-col gap-4 rounded-xl border border-gray-200/10 dark:border-white/10 bg-white dark:bg-white/5 p-6">
                <div className="flex items-center gap-4">
                  <img className="h-12 w-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT2qA0-ffdtSozVggEKEpBqscl72hI3BaGH3E6p44SXFYe50DXEvEoDjrTqkRR6XsvY1YlTOD5IH5Zs2P0ecKyu-fOhGiWgq_Grad-wxPMpejG6gvtYdJUDAjrZZ03IMYwY_IW4Z9DBdRCr83bekIw9fwepAa4HW14H5VZpsOLiZoLQ-giuIZkIZmANeYrYucWU6qTYohFgtr2Myhj62dAD0_xbtTq3xmCwmIrNkaMM05PuchwtFgR1xiLAbCmQMJQI1lMyLsAEX4" alt="Carla Martins" />
                  <div>
                    <h3 className="text-black dark:text-white font-bold">Carla Martins</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Aluna de UX/UI Design</p>
                  </div>
                </div>
                <p className="text-gray-800 dark:text-gray-300 italic">"A plataforma é muito intuitiva e o suporte da comunidade de alunos é fantástico. Aprendi muito e me sinto confiante para atuar na área de UX/UI."</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="px-4 md:px-10 lg:px-20 xl:px-40 pb-10">
            <div className="rounded-xl bg-primary/10 dark:bg-primary/20 flex flex-col items-center gap-4 p-8 my-10 text-center">
              <h2 className="text-black dark:text-white text-3xl font-bold">Pronto para começar?</h2>
              <p className="text-gray-800 dark:text-gray-300 max-w-xl">Junte-se a milhares de alunos e dê o próximo passo na sua carreira. Cadastre-se agora e explore todo o nosso catálogo de cursos.</p>
              <button 
                onClick={() => navigate('/auth')}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] mt-2 hover:bg-primary/90 transition-colors">
                <span className="truncate">Comece a aprender agora</span>
              </button>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;