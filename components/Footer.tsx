import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gray-100 dark:bg-black/20 border-t border-gray-200/10 dark:border-white/10 mt-auto">
      <div className="w-full px-4 py-8 md:px-10 lg:px-20 xl:px-40">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-600 dark:text-gray-400">© 2024 EAD Platform. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary text-sm" href="#">
              Termos
            </a>
            <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary text-sm" href="#">
              Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;