function App() {
    const [tasks] = React.useState(sampleTasks);
    
    return (
        <div className="container">
            <Header />
            <Stats tasks={tasks} />
            <AddTaskForm />
            <TaskList tasks={tasks} onDelete={handleDeleteTask} onEdit={handleEditTask} />
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));
