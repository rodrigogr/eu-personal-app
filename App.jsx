const ExerciseCard = ({ exercise, workoutId, index }) => {
  const isCompleted = completedExercises[`${workoutId}-${index}`];
  
  // AQUI ESTÁ A CORREÇÃO DO PASSO 5️⃣:
  const currentExerciseName = getCurrentExerciseName(workoutId, index, exercise.nome);
  const gif = getExerciseGif(currentExerciseName);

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
              {getCurrentExerciseName(workoutId, index, exercise.nome)}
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
                <p className="text-sm text-muted-foreground mb-2">Alternativas:</p>
                <div className="flex flex-wrap gap-2">
                  {exercise.alternativas.map((alt, i) => (
                    <Button
                      key={i}
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-2"
                      onClick={() => selectAlternative(workoutId, index, alt)}
                    >
                      {alt}
                    </Button>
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
                      <DialogTitle>{getCurrentExerciseName(workoutId, index, exercise.nome)}</DialogTitle>
                      <DialogDescription>
                        Demonstração da execução correta
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center">
                      <img 
                        src={gif} 
                        alt={`Execução ${getCurrentExerciseName(workoutId, index, exercise.nome)}`}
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