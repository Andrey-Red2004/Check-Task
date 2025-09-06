function App() {
    const [tasks] = React.useState(sampleTasks);
    
    return (
        <div className="container">
            <Header />
            <Stats tasks={tasks} />
            <AddTaskForm />
            <TaskList tasks={tasks} />
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));
