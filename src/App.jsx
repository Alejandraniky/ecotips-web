import { useState, useEffect } from 'react';
import './App.css';

const sections = {
  reciclaje: {
    title: 'Reciclaje',
    icon: '♻️',
    color: 'from-green-400 to-emerald-500',
    content: 'Reciclar ayuda a reducir la contaminación, conservar recursos y proteger el medio ambiente.',
    tips: [
      'Separa plásticos por tipo (PET, HDPE, etc.)',
      'Enjuaga los envases antes de reciclarlos',
      'El vidrio se puede reciclar infinitamente',
      'Evita mezclar diferentes tipos de materiales',
      'Busca centros de reciclaje especializados para electrónicos'
    ],
    impact: 'Reciclando 1 tonelada de papel saves 17 árboles',
    difficulty: 'Fácil'
  },
  agua: {
    title: 'Ahorro de Agua',
    icon: '💧',
    color: 'from-blue-400 to-cyan-500',
    content: 'El agua es un recurso limitado. Pequeñas acciones diarias pueden generar un gran impacto.',
    tips: [
      'Cierra la llave mientras te cepillas los dientes',
      'Toma duchas más cortas (máximo 5 minutos)',
      'Repara fugas inmediatamente',
      'Recolecta agua de lluvia para regar plantas',
      'Usa lavavajillas solo con carga completa'
    ],
    impact: 'Puedes ahorrar hasta 200 litros diarios',
    difficulty: 'Muy fácil'
  },
  energia: {
    title: 'Ahorro de Energía',
    icon: '⚡',
    color: 'from-yellow-400 to-orange-500',
    content: 'Reducir el consumo energético disminuye tu huella de carbono y tus gastos.',
    tips: [
      'Desconecta aparatos en standby',
      'Usa bombillas LED (consumen 80% menos)',
      'Aprovecha la luz natural durante el día',
      'Configura tu termostato inteligentemente',
      'Usa electrodomésticos eficientes clase A+++'
    ],
    impact: 'Reduce hasta 30% tu factura eléctrica',
    difficulty: 'Fácil'
  },
  compost: {
    title: 'Compostaje',
    icon: '🍃',
    color: 'from-emerald-400 to-green-600',
    content: 'Transforma tus desechos orgánicos en nutrientes valiosos para el suelo.',
    tips: [
      'Mezcla desechos verdes (frutas) con marrones (hojas)',
      'Mantén la humedad adecuada',
      'Voltea la mezcla regularmente',
      'Evita carnes, lácteos y aceites',
      'El proceso toma entre 2-6 meses'
    ],
    impact: 'Reduce 30% de tus residuos domésticos',
    difficulty: 'Intermedio'
  }
};

const achievements = [
  { id: 1, title: 'Eco Novato', description: 'Exploraste tu primer consejo', icon: '🌱' },
  { id: 2, title: 'Eco Curioso', description: 'Visitaste 3 secciones diferentes', icon: '🌿' },
  { id: 3, title: 'Eco Experto', description: 'Exploraste todas las secciones', icon: '🌳' },
  { id: 4, title: 'Eco Maestro', description: 'Completaste todos los consejos', icon: '🏆' }
];

function App() {
  const [active, setActive] = useState(null);
  const [visitedSections, setVisitedSections] = useState(new Set());
  const [completedTips, setCompletedTips] = useState(new Set());
  const [unlockedAchievements, setUnlockedAchievements] = useState(new Set());
  const [showAchievement, setShowAchievement] = useState(null);

  useEffect(() => {
    if (active && !visitedSections.has(active)) {
      setVisitedSections(new Set([...visitedSections, active]));
    }
  }, [active, visitedSections]);

  useEffect(() => {
    // Check achievements
    const visited = visitedSections.size;
    const completed = completedTips.size;
    
    if (visited >= 1 && !unlockedAchievements.has(1)) {
      unlockAchievement(1);
    }
    if (visited >= 3 && !unlockedAchievements.has(2)) {
      unlockAchievement(2);
    }
    if (visited >= 4 && !unlockedAchievements.has(3)) {
      unlockAchievement(3);
    }
    if (completed >= 15 && !unlockedAchievements.has(4)) {
      unlockAchievement(4);
    }
  }, [visitedSections, completedTips, unlockedAchievements]);

  const unlockAchievement = (id) => {
    setUnlockedAchievements(new Set([...unlockedAchievements, id]));
    setShowAchievement(id);
    setTimeout(() => setShowAchievement(null), 3000);
  };

  const toggleTip = (sectionKey, tipIndex) => {
    const tipId = `${sectionKey}-${tipIndex}`;
    const newCompleted = new Set(completedTips);
    
    if (completedTips.has(tipId)) {
      newCompleted.delete(tipId);
    } else {
      newCompleted.add(tipId);
    }
    
    setCompletedTips(newCompleted);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Muy fácil': return 'text-green-600 bg-green-100';
      case 'Fácil': return 'text-blue-600 bg-blue-100';
      case 'Intermedio': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getProgress = () => {
    const totalTips = Object.keys(sections).reduce((acc, key) => acc + sections[key].tips.length, 0);
    const completed = completedTips.size;
    return Math.round((completed / totalTips) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
            EcoTips 🌱
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Pequeñas acciones, gran impacto ambiental
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${getProgress()}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500">Progreso: {getProgress()}% completado</p>
        </div>

        {/* Achievement Notification */}
        {showAchievement && (
          <div className="fixed top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 rounded-lg shadow-lg z-50 transform animate-bounce">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="font-bold">¡Logro Desbloqueado!</p>
                <p className="text-sm">{achievements.find(a => a.id === showAchievement)?.title}</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-3xl">✅</span>
              <div>
                <p className="text-2xl font-bold text-gray-800">{completedTips.size}</p>
                <p className="text-sm text-gray-600">Tips Completados</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🍃</span>
              <div>
                <p className="text-2xl font-bold text-gray-800">{visitedSections.size}</p>
                <p className="text-sm text-gray-600">Secciones Exploradas</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🏆</span>
              <div>
                <p className="text-2xl font-bold text-gray-800">{unlockedAchievements.size}</p>
                <p className="text-sm text-gray-600">Logros Desbloqueados</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌍</span>
              <div>
                <p className="text-2xl font-bold text-gray-800">{getProgress()}%</p>
                <p className="text-sm text-gray-600">Impacto Eco</p>
              </div>
            </div>
          </div>
        </div>

        {!active ? (
          <div>
            {/* Main Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {Object.keys(sections).map((key) => {
                const section = sections[key];
                const isVisited = visitedSections.has(key);
                
                return (
                  <button
                    key={key}
                    onClick={() => setActive(key)}
                    className={`group relative overflow-hidden bg-gradient-to-br ${section.color} text-white p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${isVisited ? 'ring-2 ring-yellow-400' : ''}`}
                  >
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
                    <div className="relative z-10">
                      <div className="text-5xl mb-3">{section.icon}</div>
                      <h3 className="text-xl font-bold mb-2">{section.title}</h3>
                      <div className="flex items-center justify-center gap-1 text-sm opacity-75">
                        <span>→</span>
                        <span>Explorar</span>
                      </div>
                      {isVisited && (
                        <div className="absolute top-2 right-2 text-yellow-300 text-2xl">
                          ✅
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Achievements Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">🏆</span>
                Logros Ambientales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      unlockedAchievements.has(achievement.id)
                        ? 'border-yellow-400 bg-yellow-50 scale-105'
                        : 'border-gray-200 bg-gray-50 opacity-50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <h3 className="font-bold text-sm mb-1">{achievement.title}</h3>
                      <p className="text-xs text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className={`bg-gradient-to-r ${sections[active].color} text-white p-8`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{sections[active].icon}</div>
                  <div>
                    <h2 className="text-3xl font-bold">{sections[active].title}</h2>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${getDifficultyColor(sections[active].difficulty)} text-opacity-80`}>
                      {sections[active].difficulty}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setActive(null)}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all text-2xl"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-8">
              <div className="mb-6">
                <p className="text-lg text-gray-700 mb-4">{sections[active].content}</p>
                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-800">
                    💡 Impacto: {sections[active].impact}
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4 text-gray-800">Consejos Prácticos:</h3>
              <div className="space-y-3">
                {sections[active].tips.map((tip, index) => {
                  const tipId = `${active}-${index}`;
                  const isCompleted = completedTips.has(tipId);
                  
                  return (
                    <div
                      key={index}
                      className={`flex items-center gap-3 p-4 rounded-lg transition-all cursor-pointer hover:shadow-md ${
                        isCompleted 
                          ? 'bg-green-50 border-2 border-green-200' 
                          : 'bg-gray-50 border-2 border-gray-100 hover:border-gray-200'
                      }`}
                      onClick={() => toggleTip(active, index)}
                    >
                      <button className="flex-shrink-0">
                        {isCompleted ? (
                          <span className="text-green-500 text-xl">✅</span>
                        ) : (
                          <div className="w-6 h-6 border-2 border-gray-300 rounded-full hover:border-green-400 transition-colors"></div>
                        )}
                      </button>
                      <p className={`flex-1 ${isCompleted ? 'text-green-800 line-through' : 'text-gray-700'}`}>
                        {tip}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setActive(null)}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-6 rounded-lg font-medium hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105"
                >
                  Volver a EcoTips
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;