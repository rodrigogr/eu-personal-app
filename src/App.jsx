import React, { useState, useEffect } from 'react';
import './App.css';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Progress } from './components/ui/progress';
import { Dumbbell, Timer, Target, Trophy, Play, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import exerciciosData from './assets/exercicios_estruturados.json';

// Mapeamento de GIFs para exercícios
const exerciseGifs = {
  'Supino reto': '/src/assets/gifs/supino_reto.gif',
  'Agachamento smith': '/src/assets/gifs/agachamento_smith.gif',
  'Remada curvada (barra)': '/src/assets/gifs/remada_curvada.gif',
  'Desenvolvimento de ombros': '/src/assets/gifs/desenvolvimento_ombros.gif',
  'Leg press 45°': '/src/assets/gifs/leg_press.gif',
  'Rosca direta (barra)': '/src/assets/gifs/rosca_biceps.gif'
};

function App() {
  const [activeWorkout, setActiveWorkout] = useState('A');
  const [completedExercises, setCompletedExercises] = useState({});
  const [workoutProgress, setWorkoutProgress] = useState({});
  const [selectedExercise, setSelectedExercise] = useState(null);

  // Carregar progresso do localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('workoutProgress');
    if (savedProgress) {
      setWorkoutProgress(JSON.parse(savedProgress));
    }
    const savedCompleted = localStorage.getItem('completedExercises');
    if (savedCompleted) {
      setCompletedExercises(JSON.parse(savedCompleted));
    }
  }, []);

  // Salvar progresso no localStorage
  useEffect(() => {
    localStorage.setItem('workoutProgress', JSON.stringify(workoutProgress));
    localStorage.setItem('completedExercises', JSON.stringify(completedExercises));
  }, [workoutProgress, completedExercises]);

  const toggleExerciseComplete = (workoutId, exerciseIndex) => {
    const key = `${workoutId}-${exerciseIndex}`;
    setCompletedExercises(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getWorkoutProgress = (workoutId) => {
    const workout = exerciciosData.treinos[workoutId];
    const totalExercises = workout.exercicios.length;
    const completedCount = workout.exercicios.filter((_, index) => 
      completedExercises[`${workoutId}-${index}`]
    ).length;
    return Math.round((completedCount / totalExercises) * 100);
  };

  const getExerciseGif = (exerciseName) => {
    // Buscar GIF baseado no nome do exercício
    const matchingKey = Object.keys(exerciseGifs).find(key => 
      exerciseName.toLowerCase().includes(key.toLowerCase()) ||
      key.toLowerCase().includes(exerciseName.toLowerCase())
    );
    return matchingKey ? exerciseGifs[matchingKey] : null;
  };

  const ExerciseCard = ({ exercise, workoutId, index }) => {
    const isCompleted = completedExercises[`${workoutId}-${index}`];
    const gif = getExerciseGif(exercise.nome);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <Card className={`transition-all duration-300 hover:shadow-lg ${isCompleted ? 'bg-green-50 border-green-200' : ''}`}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Dumbbell className="h-5 w-5 text-blue-600" />
                {exercise.nome}
              </CardTitle>
              <Button
                variant={isCompleted ? "default" : "outline"}
                size="sm"
                onClick={() => toggleExerciseComplete(workoutId, index)}
                className={isCompleted ? "bg-green-600 hover:bg-green-700" : ""}
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                {isCompleted ? 'Feito' : 'Marcar'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex gap-4">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Target className="h-3 w-3" />
                  {exercise.series} séries
                </Badge>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Timer className="h-3 w-3" />
                  {exercise.repeticoes} reps
                </Badge>
              </div>
              
              {exercise.alternativas.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Alternativas:</p>
                  <div className="flex flex-wrap gap-1">
                    {exercise.alternativas.map((alt, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {alt}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {exercise.observacoes && (
                <p className="text-sm text-blue-600 bg-blue-50 p-2 rounded">
                  💡 {exercise.observacoes}
                </p>
              )}

              <div className="flex gap-2">
                {gif && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Play className="h-4 w-4 mr-1" />
                        Ver Execução
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>{exercise.nome}</DialogTitle>
                        <DialogDescription>
                          Demonstração da execução correta
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex justify-center">
                        <img 
                          src={gif} 
                          alt={`Execução ${exercise.nome}`}
                          className="max-w-full h-auto rounded-lg"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  const WorkoutSummary = ({ workoutId, workout }) => {
    const progress = getWorkoutProgress(workoutId);
    
    return (
      <Card className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Trophy className="h-6 w-6 text-blue-600" />
            Treino {workoutId} - {workout.nome}
          </CardTitle>
          <CardDescription className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Descanso: {workoutId === 'D' ? exerciciosData.configuracoes.descanso_bracos : exerciciosData.configuracoes.descanso_geral}
            </span>
            <span className="flex items-center gap-1">
              <Target className="h-4 w-4" />
              {workout.exercicios.length} exercícios
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progresso do treino</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            💪 Eu Meu Personal Training
          </h1>
          <p className="text-lg text-muted-foreground">
            Seus treinos ABCD de musculação organizados e sempre acessíveis
          </p>
        </motion.div>

        {/* Tabs dos Treinos */}
        <Tabs value={activeWorkout} onValueChange={setActiveWorkout} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            {Object.keys(exerciciosData.treinos).map((workoutId) => (
              <TabsTrigger 
                key={workoutId} 
                value={workoutId}
                className="flex items-center gap-2"
              >
                <Dumbbell className="h-4 w-4" />
                Treino {workoutId}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(exerciciosData.treinos).map(([workoutId, workout]) => (
            <TabsContent key={workoutId} value={workoutId}>
              <WorkoutSummary workoutId={workoutId} workout={workout} />
              
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
                <AnimatePresence>
                  {workout.exercicios.map((exercise, index) => (
                    <ExerciseCard
                      key={index}
                      exercise={exercise}
                      workoutId={workoutId}
                      index={index}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 p-6 bg-white rounded-lg shadow-sm"
        >
          <p className="text-sm text-muted-foreground">
            🏋️‍♂️ Desenvolvido por Personal Trainer especialista em musculação
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Sempre acessível no seu notebook ou celular
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
