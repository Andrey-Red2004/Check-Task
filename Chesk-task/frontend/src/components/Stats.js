function Stats({ tasks }) {
    const pendingTasks = tasks.filter(task => task.status === 'pending').length;
    const completedTasks = tasks.filter(task => task.status === 'completed').length;
    const totalTasks = tasks.length;
    
    return (
        <div className="stats">
            <div className="stat-card">
                <div className="stat-number">{totalTasks}</div>
                <div className="stat-label">Total de tareas</div>
            </div>
            <div className="stat-card">
                <div className="stat-number">{pendingTasks}</div>
                <div className="stat-label">Pendientes</div>
            </div>
            <div className="stat-card">
                <div className="stat-number">{completedTasks}</div>
                <div className="stat-label">Completadas</div>
            </div>
        </div>
    );
}
