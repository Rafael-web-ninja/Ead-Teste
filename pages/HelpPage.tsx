
import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const HelpPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em] mb-2">Central de Ajuda</h1>
        <p className="text-[#9dabb9] mb-8">Como podemos ajudar você hoje?</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: FAQ */}
            <div className="flex flex-col gap-6">
                <h2 className="text-white text-xl font-bold">Dúvidas Frequentes</h2>
                <div className="space-y-4">
                    <details className="group bg-[#1c2127] rounded-xl border border-white/5 open:border-primary/50 transition-colors">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-medium text-white">
                            <span>Como emito meu certificado?</span>
                            <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-[#9dabb9]">expand_more</span>
                        </summary>
                        <div className="px-4 pb-4 text-[#9dabb9] text-sm border-t border-white/5 pt-3">
                            Após completar 100% das aulas de um curso, o certificado ficará disponível automaticamente na página "Certificados" do seu dashboard. Você poderá baixar em PDF ou compartilhar.
                        </div>
                    </details>
                    <details className="group bg-[#1c2127] rounded-xl border border-white/5 open:border-primary/50 transition-colors">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-medium text-white">
                            <span>O acesso aos cursos é vitalício?</span>
                            <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-[#9dabb9]">expand_more</span>
                        </summary>
                        <div className="px-4 pb-4 text-[#9dabb9] text-sm border-t border-white/5 pt-3">
                            Sim! Uma vez que você adquire um curso, o acesso é seu para sempre, incluindo futuras atualizações que o instrutor possa adicionar.
                        </div>
                    </details>
                    <details className="group bg-[#1c2127] rounded-xl border border-white/5 open:border-primary/50 transition-colors">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-medium text-white">
                            <span>Posso pedir reembolso?</span>
                            <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-[#9dabb9]">expand_more</span>
                        </summary>
                        <div className="px-4 pb-4 text-[#9dabb9] text-sm border-t border-white/5 pt-3">
                            Oferecemos uma garantia de 30 dias incondicional. Se você não estiver satisfeito com o curso, entre em contato conosco e devolveremos 100% do seu dinheiro.
                        </div>
                    </details>
                    <details className="group bg-[#1c2127] rounded-xl border border-white/5 open:border-primary/50 transition-colors">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-medium text-white">
                            <span>Como tiro dúvidas com o instrutor?</span>
                            <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-[#9dabb9]">expand_more</span>
                        </summary>
                        <div className="px-4 pb-4 text-[#9dabb9] text-sm border-t border-white/5 pt-3">
                            Cada aula possui uma seção de comentários onde você pode postar suas dúvidas. Os instrutores e a comunidade respondem regularmente.
                        </div>
                    </details>
                </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="flex flex-col gap-6">
                <h2 className="text-white text-xl font-bold">Fale Conosco</h2>
                <div className="bg-[#1c2127] rounded-xl p-6 border border-white/5">
                    <p className="text-[#9dabb9] text-sm mb-6">Não encontrou o que procurava? Envie uma mensagem para nossa equipe de suporte.</p>
                    <form className="space-y-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[#9dabb9]">Assunto</label>
                            <select className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3">
                                <option>Problema Técnico</option>
                                <option>Financeiro</option>
                                <option>Dúvida sobre Curso</option>
                                <option>Outros</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[#9dabb9]">Mensagem</label>
                            <textarea rows={5} className="bg-[#283039] border border-transparent focus:border-primary focus:ring-0 rounded-lg text-white px-4 py-3 resize-none" placeholder="Descreva seu problema ou dúvida..."></textarea>
                        </div>
                        <button className="w-full bg-primary text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors">
                            Enviar Mensagem
                        </button>
                    </form>
                    <div className="mt-6 pt-6 border-t border-white/5 flex flex-col gap-2">
                         <div className="flex items-center gap-3 text-[#9dabb9] text-sm">
                            <span className="material-symbols-outlined text-primary">mail</span>
                            <span>suporte@eadplatform.com</span>
                         </div>
                         <div className="flex items-center gap-3 text-[#9dabb9] text-sm">
                            <span className="material-symbols-outlined text-primary">call</span>
                            <span>0800 123 4567</span>
                         </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HelpPage;
