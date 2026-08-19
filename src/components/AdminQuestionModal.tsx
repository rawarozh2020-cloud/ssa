import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Plus, Edit2, Save, Sparkles, Check, Trash2 } from 'lucide-react';
import { CategoryId, Question } from '../types';
import { CATEGORIES } from '../data/questionsData';
import { sounds } from '../utils/audio';

interface AdminQuestionModalProps {
  questions: Question[];
  onUpdateQuestion: (updatedQuestion: Question) => void;
  onClose: () => void;
}

export const AdminQuestionModal: React.FC<AdminQuestionModalProps> = ({
  questions,
  onUpdateQuestion,
  onClose,
}) => {
  const [selectedCat, setSelectedCat] = useState<CategoryId>('computer');
  const [editingQId, setEditingQId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Question>>({});

  const filteredQuestions = questions.filter((q) => q.categoryId === selectedCat);

  const handleStartEdit = (q: Question) => {
    sounds.playClick();
    setEditingQId(q.id);
    setFormData(JSON.parse(JSON.stringify(q)));
  };

  const handleSave = () => {
    if (!formData.id || !formData.questionText) return;
    sounds.playCorrect();
    onUpdateQuestion(formData as Question);
    setEditingQId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-slate-900 border-2 border-cyan-400 rounded-3xl max-w-3xl w-full p-6 text-white shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-3">
          <div>
            <h2 className="text-xl font-black text-white">بەڕێوەبردنی پرسیارەکان • معهد العلم</h2>
            <p className="text-xs text-cyan-300">دەستکاریکردن یان نوێکردنەوەی ناوەڕۆکی پرسیارەکان</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-3 border-b border-slate-800 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                sounds.playClick();
                setSelectedCat(cat.id);
                setEditingQId(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCat === cat.id
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat.name} ({cat.nameKurdish})
            </button>
          ))}
        </div>

        {/* Questions List & Editor */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
          {filteredQuestions.map((q) => {
            const isEditing = editingQId === q.id;

            if (isEditing) {
              return (
                <div
                  key={q.id}
                  className="bg-slate-950 p-4 rounded-2xl border-2 border-amber-400 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400">پرسیاری {q.questionNumber}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-1 px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-bold text-white"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>پاشەکەوتکردن</span>
                      </button>
                      <button
                        onClick={() => setEditingQId(null)}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs text-slate-300"
                      >
                        پەشیمانبوونەوە
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400">دەقی پرسیار:</label>
                    <input
                      type="text"
                      dir="rtl"
                      value={formData.questionText || ''}
                      onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                      <div key={opt}>
                        <label className="text-[11px] text-slate-400">هەڵبژاردەی {opt}:</label>
                        <input
                          type="text"
                          dir="rtl"
                          value={formData.options?.[opt] || ''}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              options: { ...formData.options!, [opt]: e.target.value },
                            })
                          }
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white mt-0.5"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <div>
                      <label className="text-xs text-slate-400 ml-2">وەڵامی دروست:</label>
                      <select
                        value={formData.correctOption}
                        onChange={(e) =>
                          setFormData({ ...formData, correctOption: e.target.value as 'A' | 'B' | 'C' | 'D' })
                        }
                        className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-amber-300 font-bold"
                      >
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="D">D</option>
                      </select>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={q.id}
                className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 flex items-center justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded-full bg-blue-900 text-cyan-300 font-mono text-xs flex items-center justify-center font-bold">
                      {q.questionNumber}
                    </span>
                    <span dir="rtl" className="text-sm font-bold text-slate-200">
                      {q.questionText}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mr-7">
                    <span>وەڵامی ڕاست: <strong className="text-emerald-400">{q.correctOption} ({q.options[q.correctOption]})</strong></span>
                    <span>•</span>
                    <span>{q.points} خاڵ</span>
                  </div>
                </div>

                <button
                  onClick={() => handleStartEdit(q)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white transition-colors"
                  title="دەستکاری"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 pt-3 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm"
          >
            داخستن
          </button>
        </div>
      </motion.div>
    </div>
  );
};
