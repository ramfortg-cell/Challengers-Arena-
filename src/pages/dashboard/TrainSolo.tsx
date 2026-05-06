import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  collection, 
  query, 
  where, 
  getDocs,
  limit 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { Rubric, Question } from '../../types';
import { 
  Trophy, 
  Timer, 
  CheckCircle2, 
  XCircle, 
  Play, 
  ArrowRight,
  RotateCcw
} from 'lucide-react';

export default function TrainSolo() {
  const { profile } = useAuth();
  const [rubrics, setRubrics] = useState<Rubric[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'FINISHED'>('IDLE');
  const [selectedRubric, setSelectedRubric] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);
  const [feedback, setFeedback] = useState<'CORRECT' | 'WRONG' | null>(null);

  useEffect(() => {
    fetchRubrics();
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'PLAYING' && timeLeft > 0 && !feedback) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'PLAYING' && !feedback) {
      handleAnswer(''); // Time out
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, feedback]);

  const fetchRubrics = async () => {
    try {
      const snap = await getDocs(collection(db, 'rubrics'));
      setRubrics(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rubric)));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'rubrics');
    } finally {
      setLoading(false);
    }
  };

  const startTraining = async () => {
    if (!selectedRubric) return;
    setLoading(true);
    try {
      const qQuery = query(
        collection(db, 'questions'),
        where('rubricId', '==', selectedRubric),
        where('ageCategory', '==', profile?.ageCategory),
        limit(10)
      );
      const snap = await getDocs(qQuery);
      let fetchedQuestions = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Question));
      
      // Seed data if empty (simplified for demo)
      if (fetchedQuestions.length === 0) {
        fetchedQuestions = [
          { 
            id: 'mock1', rubricId: selectedRubric, ageCategory: profile?.ageCategory!, 
            text: 'Quelle est la capitale de la France ?', answer: 'Paris', 
            options: ['Lyon', 'Marseille', 'Paris', 'Bordeaux'] 
          },
          { 
            id: 'mock2', rubricId: selectedRubric, ageCategory: profile?.ageCategory!, 
            text: 'Combien font 7 x 8 ?', answer: '56', 
            options: ['48', '54', '56', '64'] 
          },
        ];
      }

      setQuestions(fetchedQuestions);
      setGameState('PLAYING');
      setCurrentQuestionIndex(0);
      setScore(0);
      setTimeLeft(30);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'questions');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answer: string) => {
    const isCorrect = answer.toLowerCase().trim() === questions[currentQuestionIndex].answer.toLowerCase().trim();
    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('CORRECT');
    } else {
      setFeedback('WRONG');
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(i => i + 1);
        setTimeLeft(30);
      } else {
        setGameState('FINISHED');
      }
    }, 1500);
  };

  if (gameState === 'IDLE') {
    return (
      <div className="max-w-md mx-auto space-y-8">
        <div className="text-center">
          <div className="inline-flex p-4 bg-accent-orange/10 rounded-full mb-6 text-accent-orange">
            <Trophy size={48} />
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tighter mb-2">Entraînement individuel</h1>
          <p className="text-sm opacity-50 font-bold uppercase tracking-widest">Préparez-vous à l'arène</p>
        </div>

        <div className="glass-panel p-8 space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest mb-2 opacity-70 italic">Sélectionnez une rubrique</label>
            <select 
              value={selectedRubric} 
              onChange={(e) => setSelectedRubric(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent-orange transition-colors"
            >
              <option value="" disabled className="bg-royal-blue">Choisir...</option>
              {rubrics.map(r => (
                <option key={r.id} value={r.id} className="bg-royal-blue">{r.name}</option>
              ))}
            </select>
          </div>

          <div className="p-4 bg-white/5 rounded-lg border border-white/5 text-[10px] space-y-2 opacity-70">
            <div className="flex justify-between">
              <span>NIVEAU D'ACCÈS :</span>
              <span className="text-accent-orange font-bold uppercase">{profile?.ageCategory === 'CAT_1' ? '9-14 ans' : '15-22 ans'}</span>
            </div>
            <div className="flex justify-between">
              <span>FORMAT :</span>
              <span>10 QUESTIONS / 30S CHACUNE</span>
            </div>
          </div>

          <button
            onClick={startTraining}
            disabled={!selectedRubric || loading}
            className="orange-button w-full flex items-center justify-center gap-2"
          >
            {loading ? 'CHARGEMENT...' : <><Play size={18} /> DÉMARRER</>}
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'FINISHED') {
    return (
      <div className="max-w-md mx-auto text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="glass-panel p-12 flex flex-col items-center">
          <Trophy size={64} className="text-accent-orange mb-6" />
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">SCORE FINAL</h2>
          <div className="text-7xl font-black text-accent-orange mb-8">
            {score}<span className="text-2xl text-white/30">/10</span>
          </div>
          <div className="p-4 bg-white/5 rounded-xl w-full mb-8">
            <div className="text-xs font-bold opacity-40 uppercase tracking-widest mb-1">Précision</div>
            <div className="text-xl font-bold">{(score/10)*100}%</div>
          </div>
          <div className="flex flex-col w-full gap-3">
             <button onClick={startTraining} className="orange-button flex items-center justify-center gap-2">
                <RotateCcw size={18} /> REFAIRE L'ENTRAÎNEMENT
             </button>
             <button onClick={() => setGameState('IDLE')} className="w-full py-3 bg-white/5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
                Changer de rubrique
             </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-accent-orange/20 border border-accent-orange/30 rounded text-accent-orange text-xs font-bold">
            QUESTION {currentQuestionIndex + 1}/10
          </div>
          <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest">
            {rubrics.find(r => r.id === selectedRubric)?.name}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Timer size={18} className={timeLeft < 10 ? 'text-red-400 animate-pulse' : 'text-accent-orange'} />
          <span className={`text-xl font-black ${timeLeft < 10 ? 'text-red-400' : ''}`}>
            {timeLeft}s
          </span>
        </div>
      </div>

      <div className="glass-panel p-8 md:p-12 min-h-[200px] flex items-center justify-center text-center relative overflow-hidden">
        {feedback && (
          <div className={`absolute inset-0 z-10 flex items-center justify-center backdrop-blur-sm animate-in fade-in duration-300 ${
            feedback === 'CORRECT' ? 'bg-green-500/10' : 'bg-red-500/10'
          }`}>
            {feedback === 'CORRECT' ? (
              <div className="flex flex-col items-center animate-in zoom-in duration-300">
                <CheckCircle2 size={64} className="text-green-500 mb-2" />
                <span className="text-green-400 font-bold uppercase tracking-widest">CORRECT</span>
              </div>
            ) : (
              <div className="flex flex-col items-center animate-in zoom-in duration-300">
                <XCircle size={64} className="text-red-500 mb-2" />
                <span className="text-red-400 font-bold uppercase tracking-widest">INCORRECT</span>
                <span className="text-[10px] opacity-70 mt-2">La réponse était : {currentQ?.answer}</span>
              </div>
            )}
          </div>
        )}
        <h2 className="text-2xl md:text-3xl font-bold leading-tight">{currentQ?.text}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQ?.options?.map((opt, idx) => (
          <button
            key={idx}
            disabled={!!feedback}
            onClick={() => handleAnswer(opt)}
            className="glass-panel p-4 text-left hover:border-accent-orange hover:bg-white/5 transition-all flex items-center justify-between group"
          >
            <span className="text-sm font-medium">{opt}</span>
            <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-accent-orange" />
          </button>
        ))}
        {!currentQ?.options && (
          <div className="col-span-full">
            <input 
              type="text" 
              placeholder="Saisissez votre réponse..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-lg outline-none focus:border-accent-orange transition-colors"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAnswer((e.target as HTMLInputElement).value);
              }}
            />
          </div>
        )}
      </div>

      <div className="pt-8 flex justify-between items-center opacity-30 text-[10px] font-bold uppercase tracking-[0.2em]">
        <span>SCORE : {score}</span>
        <span>TEMPS MOYEN : 12S</span>
        <span>RUBRIQUE : {rubrics.find(r => r.id === selectedRubric)?.name}</span>
      </div>
    </div>
  );
}
