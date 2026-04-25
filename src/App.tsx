/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ClipboardCheck, 
  Key, 
  Printer, 
  Download, 
  Calculator, 
  FileText,
  School,
  ChevronRight,
  ListOrdered
} from 'lucide-react';
import { examData } from './data/examData';
import { QuestionType } from './types';

type Tab = 'questions' | 'blueprint' | 'keys';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('questions');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 print:bg-white">
      {/* Navigation Header - Hidden on Print */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2 text-white shadow-lg shadow-blue-200">
              <Calculator size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">MathGen SD</h1>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Bank Soal Kelas VI</p>
            </div>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['questions', 'blueprint', 'keys'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-lg ${
                  activeTab === tab 
                    ? 'text-blue-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white rounded-lg"
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab === 'questions' && <BookOpen size={16} />}
                  {tab === 'blueprint' && <ListOrdered size={16} />}
                  {tab === 'keys' && <Key size={16} />}
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-4 py-2 text-sm font-semibold shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
            >
              <Printer size={16} />
              <span>Cetak</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-8 print:p-0">
        <AnimatePresence mode="wait">
          {activeTab === 'questions' && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-12"
            >
              {/* Exam Header */}
              <div className="text-center space-y-2 border-b-2 border-slate-900 pb-6">
                <h2 className="text-2xl font-black uppercase tracking-tight">{examData.title}</h2>
                <h3 className="text-xl font-bold text-slate-700 uppercase">{examData.subject}</h3>
                <div className="flex justify-center gap-8 text-sm font-semibold text-slate-600">
                  <div className="flex items-center gap-2">
                    <School size={16} />
                    <span>Kelas: {examData.grade}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} />
                    <span>Waktu: {examData.timeLimit}</span>
                  </div>
                </div>
              </div>

              {/* Multiple Choice Section */}
              <section>
                <div className="mb-6 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-600" />
                  <h4 className="text-lg font-bold">I. Pilihan Ganda</h4>
                </div>
                <div className="space-y-6">
                  {examData.questions
                    .filter((q) => q.type === QuestionType.MULTIPLE_CHOICE)
                    .map((q, idx) => (
                      <div key={q.id} className="group flex gap-4">
                        <span className="font-bold text-slate-400 min-w-[1.5rem]">{idx + 1}.</span>
                        <div className="space-y-3">
                          <p className="font-medium text-slate-800 leading-relaxed">{q.text}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                            {q.options?.map((opt, optIdx) => (
                              <div key={optIdx} className="flex items-center gap-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-xs font-bold text-slate-500 bg-white">
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span className="text-sm font-medium text-slate-600">{opt}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </section>

              {/* Fill-in Section */}
              <section className="pt-8 border-t border-slate-200">
                <div className="mb-6 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-600" />
                  <h4 className="text-lg font-bold">II. Isian Singkat</h4>
                </div>
                <div className="space-y-6">
                  {examData.questions
                    .filter((q) => q.type === QuestionType.FILL_IN)
                    .map((q, idx) => (
                      <div key={q.id} className="flex gap-4">
                        <span className="font-bold text-slate-400 min-w-[1.5rem]">{idx + 21}.</span>
                        <p className="font-medium text-slate-800 leading-relaxed">{q.text}</p>
                      </div>
                    ))}
                </div>
              </section>

              {/* Essay Section */}
              <section className="pt-8 border-t border-slate-200">
                <div className="mb-6 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-600" />
                  <h4 className="text-lg font-bold">III. Essai</h4>
                </div>
                <div className="space-y-8">
                  {examData.questions
                    .filter((q) => q.type === QuestionType.ESSAY)
                    .map((q, idx) => (
                      <div key={q.id} className="flex gap-4">
                        <span className="font-bold text-slate-400 min-w-[1.5rem]">{idx + 31}.</span>
                        <div className="space-y-4 flex-1">
                          <p className="font-medium text-slate-800 leading-relaxed">{q.text}</p>
                          <div className="h-32 w-full border border-slate-200 bg-white/50 rounded-lg print:border-slate-300" />
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'blueprint' && (
            <motion.div
              key="blueprint"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold uppercase">Kisi-kisi Instrumen Ujian</h2>
                <p className="text-slate-500 font-medium">Matematika SD Kelas VI Kurikulum 2013/Merdeka</p>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="border-b border-slate-200 px-6 py-4 font-bold text-slate-900">No</th>
                      <th className="border-b border-slate-200 px-6 py-4 font-bold text-slate-900">Kompetensi</th>
                      <th className="border-b border-slate-200 px-6 py-4 font-bold text-slate-900">Indikator Soal</th>
                      <th className="border-b border-slate-200 px-6 py-4 font-bold text-slate-900">Nomor Soal</th>
                      <th className="border-b border-slate-200 px-6 py-4 font-bold text-slate-900">Level</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {examData.blueprint.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-500">{item.id}</td>
                        <td className="px-6 py-4 font-bold text-slate-800">{item.competence}</td>
                        <td className="px-6 py-4 text-slate-600">{item.indicator}</td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex flex-wrap gap-1">
                            {item.questionNumbers.map(n => (
                              <span key={n} className="inline-flex rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                                {n}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            item.level === 'L3' ? 'bg-orange-100 text-orange-600' :
                            item.level === 'L2' ? 'bg-blue-100 text-blue-600' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {item.level}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'keys' && (
            <motion.div
              key="keys"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold uppercase">Kunci Jawaban & Pembahasan</h2>
                <p className="text-slate-500 font-medium">Pedoman Penilaian Ujian Matematika</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* PG Keys */}
                <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    Kunci Pilihan Ganda
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {examData.questions
                      .filter(q => q.type === QuestionType.MULTIPLE_CHOICE)
                      .map((q, idx) => (
                        <div key={q.id} className="flex justify-between items-center rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                          <span className="text-xs font-bold text-slate-400">{idx + 1}.</span>
                          <span className="font-black text-blue-600">{q.answer}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Isian Keys */}
                <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    Kunci Isian
                  </h3>
                  <div className="space-y-2">
                    {examData.questions
                      .filter(q => q.type === QuestionType.FILL_IN)
                      .map((q, idx) => (
                        <div key={q.id} className="flex gap-4 items-center rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                          <span className="text-xs font-bold text-slate-400">{idx + 21}.</span>
                          <span className="font-bold text-slate-800">{q.answer}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* Essay Keys */}
              <div className="space-y-4 pt-4">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  Kunci Essai & Skor
                </h3>
                <div className="space-y-4">
                  {examData.questions
                    .filter(q => q.type === QuestionType.ESSAY)
                    .map((q, idx) => (
                      <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
                          <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Soal No. {idx + 31}</span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase text-slate-500">Maks. 5 Poin</span>
                        </div>
                        <p className="mb-4 text-sm font-bold text-slate-500 italic">Pembahasan:</p>
                        <p className="text-slate-800 font-medium leading-relaxed bg-slate-50 p-4 rounded-lg">{q.answer}</p>
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mx-auto max-w-5xl border-t border-slate-200 px-6 py-8 text-center text-slate-400 print:hidden">
        <p className="text-sm uppercase tracking-widest font-bold">© 2026 MathGen SD - xphonesegah7</p>
      </footer>
    </div>
  );
}
