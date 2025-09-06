function TaskItem({ task }) {
    const getPriorityClass = (priority) => {
        return `task-priority priority-${priority}`;
    };
    
    const getStatusClass = (status) => {
        return `task-status status-${status}`;
    };
    
    const getStatusText = (status) => {
        const statusMap = {
            'pending': 'Pendiente',
            'progress': 'En progreso',
            'completed': 'Completada'
        };
        return statusMap[status] || status;
    };
    
    const getPriorityText = (priority) => {
        const priorityMap = {
            'low': 'Baja',
            'medium': 'Media',
            'high': 'Alta'
        };
        return priorityMap[priority] || priority;
    };
    
    return (
        <div className="task-item">
            <input 
                type="checkbox" 
                className="task-checkbox"
                checked={task.status === 'completed'}
                onChange={() => {}}
            />
            <div className="task-content">
                <div className="task-title">{task.title}</div>
                <div className="task-description">{task.description}</div>
                <div className="task-meta">
                    <span className={getPriorityClass(task.priority)}>
                        {getPriorityText(task.priority)}
                    </span>
                    <span className={getStatusClass(task.status)}>
                        {getStatusText(task.status)}
                    </span>
                    <span>📅 {task.dueDate}</span>
                    <span>🏷️ {task.category}</span>
                </div>
            </div>
            <div className="task-actions">
                <button className="btn-small">✏️ Editar</button>
                <button className="btn-small">🗑️ Eliminar</button>
            </div>
        </div>
    );
}
