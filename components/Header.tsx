
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
        Transcrição de Áudio com IA
      </h1>
      <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
        Faça o upload de um arquivo de áudio e obtenha a transcrição em Português do Brasil de forma rápida e precisa.
      </p>
    </header>
  );
};

export default Header;
