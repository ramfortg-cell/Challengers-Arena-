import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { Rubric, Document, AgeCategory } from '../../types';
import { 
  Plus, 
  Search, 
  FileText, 
  Download, 
  Filter,
  Lock,
  ChevronRight,
  Library
} from 'lucide-react';

export default function Documents() {
  const { profile, isAdmin } = useAuth();
  const [rubrics, setRubrics] = useState<Rubric[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedRubric, setSelectedRubric] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Initial rubrics (as per specs if none exist)
  const initialRubrics = ['Bible', 'Curriculum', 'Histoire', 'Sciences', 'Géographie', 'Littérature', 'Art', 'Sport', 'Technologie', 'Civisme', 'Musique', 'Mathématiques', 'Nature'];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const rubricSnap = await getDocs(collection(db, 'rubrics'));
      let fetchedRubrics = rubricSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rubric));
      
      if (fetchedRubrics.length === 0 && isAdmin) {
        // Bootstrap rubrics if admin first time
        for (const name of initialRubrics) {
            await addDoc(collection(db, 'rubrics'), { name, description: `Rubrique ${name}` });
        }
        const newSnap = await getDocs(collection(db, 'rubrics'));
        fetchedRubrics = newSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rubric));
      }
      setRubrics(fetchedRubrics);

      // Fetch documents for user category
      const docQuery = query(
        collection(db, 'documents'),
        where('ageCategory', '==', profile?.ageCategory)
      );
      const docSnap = await getDocs(docQuery);
      setDocuments(docSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Document)));

    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'rubrics/documents');
    } finally {
      setLoading(false);
    }
  };

  const filteredRubrics = rubrics.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const rubricDocs = selectedRubric 
    ? documents.filter(d => d.rubricId === selectedRubric)
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter">Stockage de documents</h1>
          <p className="text-xs opacity-50 uppercase tracking-widest font-bold">
            Catégorie : {profile?.ageCategory === 'CAT_1' ? '9-14 ans' : '15-22 ans'}
          </p>
        </div>
        {isAdmin && (
          <button className="orange-button flex items-center gap-2 text-sm">
            <Plus size={18} />
            AJOUTER UN DOCUMENT
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Rubrics List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30" size={16} />
            <input
              type="text"
              placeholder="Rechercher une rubrique..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:border-accent-orange outline-none"
            />
          </div>

          <div className="glass-panel overflow-hidden">
            <div className="p-3 bg-white/5 border-b border-white/10 text-[10px] font-bold uppercase tracking-widest opacity-50">
              Rubriques ({filteredRubrics.length})
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              {filteredRubrics.map((rubric) => (
                <button
                  key={rubric.id}
                  onClick={() => setSelectedRubric(rubric.id)}
                  className={`w-full text-left p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 ${
                    selectedRubric === rubric.id ? 'bg-accent-orange/10 border-l-4 border-l-accent-orange' : ''
                  }`}
                >
                  <span className="text-sm font-bold">{rubric.name}</span>
                  <ChevronRight size={16} className="opacity-30" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Documents Content */}
        <div className="lg:col-span-2">
          {selectedRubric ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-accent-orange mb-4">
                <Filter size={16} />
                <h2 className="text-xl font-black uppercase tracking-tight">
                  {rubrics.find(r => r.id === selectedRubric)?.name}
                </h2>
              </div>

              {rubricDocs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rubricDocs.map((doc) => (
                    <div key={doc.id} className="glass-panel p-4 flex flex-col justify-between hover:border-white/40 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-white/5 rounded-lg text-accent-orange">
                          <FileText size={24} />
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 bg-white/10 rounded uppercase">
                          {doc.type}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold mb-1 truncate">{doc.title}</h4>
                        <p className="text-[10px] opacity-40 uppercase mb-4">Ajouté le {new Date(doc.createdAt?.seconds * 1000).toLocaleDateString()}</p>
                        <a 
                          href={doc.url} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-2 bg-white/5 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
                        >
                          <Download size={14} />
                          Télécharger
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass-panel p-12 text-center">
                  <FileText size={48} className="mx-auto mb-4 opacity-20" />
                  <p className="text-sm opacity-50 font-bold uppercase tracking-widest">Aucun document dans cette rubrique</p>
                  {isAdmin && (
                    <p className="text-[10px] opacity-30 mt-2">Utilisez le bouton "Ajouter" pour enrichir la bibliothèque.</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center opacity-30 py-20 bg-black/10 rounded-xl border-2 border-dashed border-white/5">
              <Library size={64} className="mb-4" />
              <p className="text-sm font-bold uppercase tracking-widest">Sélectionnez une rubrique pour voir les documents</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
