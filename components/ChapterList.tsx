import React from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';
import { Chapter } from '../types';

interface ChapterListProps {
  onSelectChapter: (prompt: string) => void;
}

const chapters: Chapter[] = [
  {
    id: 'c1',
    title: 'Français Scientifique',
    description: 'Définitions, précision et rigueur',
    prompt: 'Explique-moi les piliers du français scientifique selon le chapitre 1.'
  },
  {
    id: 'c2',
    title: 'Vocabulaire & Racines',
    description: 'Racines grecques/latines et verbes clés',
    prompt: 'Aide-moi à comprendre les racines grecques essentielles du chapitre 2.'
  },
  {
    id: 'c3',
    title: 'Logique & Résumé',
    description: 'Syllogismes et méthodologie du résumé',
    prompt: 'Comment rédiger un résumé scientifique selon la méthode en 5 étapes ?'
  },
  {
    id: 'c5',
    title: 'Philosophie des Sciences',
    description: 'Hypothèse, Théorie, Loi, Induction',
    prompt: 'Quelle est la différence entre hypothèse, théorie et loi ?'
  },
  {
    id: 'c6',
    title: 'Histoire Littéraire',
    description: 'Les 8 périodes et auteurs majeurs',
    prompt: 'Fais-moi un résumé des auteurs indispensables du DAEU.'
  },
  {
    id: 'c11',
    title: 'Débat & Oral',
    description: 'Structure du débat académique',
    prompt: 'Quelles sont les règles du débat académique ?'
  }
];

export const ChapterList: React.FC<ChapterListProps> = ({ onSelectChapter }) => {
  return (
    <div className="space-y-2 p-4">
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Programme DAEU B
      </h3>
      {chapters.map((chapter) => (
        <button
          key={chapter.id}
          onClick={() => onSelectChapter(chapter.prompt)}
          className="w-full group flex items-start p-3 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200 border border-transparent hover:border-slate-100 text-left"
        >
          <div className="mt-1 mr-3 text-indigo-600">
            <BookOpen size={18} />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-slate-700 group-hover:text-indigo-700">
              {chapter.title}
            </h4>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {chapter.description}
            </p>
          </div>
          <ChevronRight size={16} className="mt-1 text-slate-300 group-hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      ))}
    </div>
  );
};