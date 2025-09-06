function AddTaskForm() {
    return (
        <div className="add-task-form">
            <h2>➕ Añadir Nueva Tarea</h2>
            <form>
                <div className="form-group">
                    <label>Título de la tarea</label>
                    <input 
                        type="text" 
                        placeholder="Ej: Completar informe mensual"
                        defaultValue=""
                    />
                </div>
                <div className="form-group">
                    <label>Descripción</label>
                    <textarea 
                        placeholder="Describe los detalles de la tarea..."
                        rows="3"
                        defaultValue=""
                    ></textarea>
                </div>
                <div className="form-group">
                    <label>Prioridad</label>
                    <select defaultValue="medium">
                        <option value="low">Baja</option>
                        <option value="medium">Media</option>
                        <option value="high">Alta</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Fecha límite</label>
                    <input type="date" />
                </div>
                <div className="form-group">
                    <label>Categoría</label>
                    <select defaultValue="general">
                        <option value="trabajo">Trabajo</option>
                        <option value="personal">Personal</option>
                        <option value="desarrollo">Desarrollo</option>
                        <option value="general">General</option>
                    </select>
                </div>
                <button type="button" className="btn">
                    Añadir Tarea
                </button>
            </form>
        </div>
    );
}
