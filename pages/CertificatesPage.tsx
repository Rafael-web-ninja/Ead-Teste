
import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { MOCK_COURSES } from '../constants';

const CertificatesPage: React.FC = () => {
  // Filter completed courses to mock certificates
  const certificates = MOCK_COURSES.filter(c => c.status === 'Completed');

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
            <h1 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em]">Meus Certificados</h1>
            <p className="text-[#9dabb9] text-base mt-1">Visualize e baixe seus certificados de conclusão.</p>
        </div>

        {certificates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certificates.map(cert => (
                    <div key={cert.id} className="bg-[#1c2127] rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-colors group">
                        <div className="h-40 bg-[#283039] relative flex items-center justify-center p-8">
                            {/* Certificate Preview Mock */}
                            <div className="w-full h-full bg-white border-4 border-double border-gray-300 p-2 shadow-lg flex flex-col items-center justify-center text-center">
                                <span className="material-symbols-outlined text-yellow-500 text-3xl mb-1">workspace_premium</span>
                                <div className="text-[8px] text-gray-800 font-serif uppercase tracking-widest mb-1">Certificado de Conclusão</div>
                                <div className="text-[6px] text-gray-500">Concedido a Ana Clara</div>
                                <div className="text-[5px] text-gray-400 mt-1">Pelo curso de {cert.title}</div>
                            </div>
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                <button className="bg-white text-black p-2 rounded-full hover:scale-110 transition-transform" title="Visualizar">
                                    <span className="material-symbols-outlined text-xl">visibility</span>
                                </button>
                                <button className="bg-primary text-white p-2 rounded-full hover:scale-110 transition-transform" title="Baixar PDF">
                                    <span className="material-symbols-outlined text-xl">download</span>
                                </button>
                            </div>
                        </div>
                        <div className="p-4 flex flex-col gap-2">
                            <h3 className="text-white font-bold text-lg leading-tight">{cert.title}</h3>
                            <div className="flex items-center gap-2 text-[#9dabb9] text-sm">
                                <span className="material-symbols-outlined text-base">calendar_month</span>
                                <span>Concluído em 15 Out, 2024</span>
                            </div>
                            <div className="flex items-center gap-2 text-[#9dabb9] text-sm">
                                <span className="material-symbols-outlined text-base">timer</span>
                                <span>{cert.duration}</span>
                            </div>
                            <button className="mt-2 w-full flex items-center justify-center gap-2 border border-white/10 rounded-lg py-2 text-sm font-medium text-white hover:bg-white/5 transition-colors">
                                <span className="material-symbols-outlined text-base">share</span>
                                Compartilhar no LinkedIn
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
             <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-[#1c2127] p-6 rounded-full mb-4">
                    <span className="material-symbols-outlined text-4xl text-[#9dabb9]">workspace_premium</span>
                </div>
                <h3 className="text-white text-xl font-bold mb-2">Nenhum certificado ainda</h3>
                <p className="text-[#9dabb9] max-w-md mx-auto">Conclua cursos para ganhar certificados e demonstrar suas habilidades.</p>
            </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CertificatesPage;
