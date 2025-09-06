function TaskList({ tasks }) {
    return (
        <div className="task-list">
            <h2>📋 Lista de Tareas</h2>
            {tasks.length === 0 ? (
                <p>No hay tareas disponibles. ¡Añade tu primera tarea!</p>
            ) : (
                tasks.map(task => (
                    <TaskItem key={task.id} task={task} />
                ))
            )}
        </div>
    );
}
