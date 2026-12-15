import { useState } from "react";
import AddTaskForm from "./AddTaskForm";
import SearchTaskForm from "./SearchTaskForm";
import TodoInfo from "./TodoInfo";
import TodoList from "./TodoList";

const Todo = () => {
  const [tasks, setTasks] = useState([
    { id: "task-1", title: "Купить молоко", isDone: false },
    { id: "task-2", title: "Погладить кота", isDone: true },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  //tasks текущее  значение , а setTasks функция с которой будет обновляться  наши данные tasks
  //нельзя просто так менять переменную на прямую, так как это будет работа не верно
  //и вызывать в теле функции как в нашем случае или внутри само функции хуков. Но и нельзя вызывать функции внтури условий или циклов или функций.
  //и нельзя использовать в разметке. потому тчо они будут вызываться в одном и том же порядке при рендере в том числе
  const deleteAllTasks = () => {
    // console.log("Удаляем все задачи!");
    const isComfirmed = confirm("Are you sure you want to delete all?");

    if (isComfirmed) {
      setTasks([]); //То есть при удалении всех задач нажимая на кнопку мы делаеем так что возращает пустой массив данных
    }
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const toggleTaskComplete = (taskId, isDone) => {
  setTasks(
    tasks.map(task => {
      if(task.id ===taskId)
      {
        return {...task, isDone}
      }return task
    })
  )
  };

  const fiterTasks = (query) => {
    console.log(`Поиск: ${query}`);
  };

  const addTask = () => {
    if (newTaskTitle.trim().length > 0) {
      const newTask = {
        id: crypto.randomUUID() ?? Date.now().toString(),
        title: newTaskTitle,
        isDone: false,
      };
      setTasks([...tasks, newTask]); //для обновления state переменной  setTasks.
      setNewTaskTitle("");
    }
  };

  return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm
        addTask={addTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
      />
      <SearchTaskForm onSearchInput={fiterTasks} />
      <TodoInfo
        total={tasks.length}
        done={tasks.filter(({ isDone }) => isDone).length}
        onDeleteAllButtonClick={deleteAllTasks}
      />
      <TodoList
        tasks={tasks}
        onDeleteTaskButtonClick={deleteTask}
        onTaskCompleteChange={toggleTaskComplete}
      />
    </div>
  );
};
export default Todo;
