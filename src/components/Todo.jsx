import { useState, useEffect, useRef } from "react";
import AddTaskForm from "./AddTaskForm";
import SearchTaskForm from "./SearchTaskForm";
import TodoInfo from "./TodoInfo";
import TodoList from "./TodoList";
import Button from "./Button";

const Todo = () => {
  const [tasks, setTasks] = useState(
    () => {
      const savedTasks = localStorage.getItem("tasks");
      if (savedTasks) {
        return JSON.parse(savedTasks);
      }
      return [
        { id: "task-1", title: "Купить молоко", isDone: false },
        { id: "task-2", title: "Погладить кота", isDone: true },
      ];
    },

    //выполняет еще до момента первого рендера то есть больше эфективно чем  пологаться на useEffect с пустым массивом зависимостей который отработает после обновления  рендера
  );

  //Внутри скобок написано первоначальное значение до того момента как мы будем что-либо менять там
  //tasks текущее  значение , а setTasks функция с которой будет обновляться  наши данные tasks
  //нельзя просто так менять переменную на прямую, так как это будет работа не верно
  //и вызывать в теле функции как в нашем случае или внутри само функции хуков. Но и нельзя вызывать функции внтури условий или циклов или функций.
  //и нельзя использовать в разметке. потому тчо они будут вызываться в одном и том же порядке при рендере в том числе
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const newTaskInputRef = useRef(null);
  const firstInCompleteTaskRef = useRef(null);
  const firstInCompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id;
  const [searchQuery, setSearchQuery] = useState("");

  const deleteAllTasks = () => {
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
      tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, isDone };
        }
        return task;
      }),
    );
  };

  // const fiterTasks = (query) => {
  //   console.log(`Поиск: ${query}`);
  // };

  const addTask = () => {
    // const newTaskTitle = newTaskInputRef.current.value;
    if (newTaskTitle.trim().length > 0) {
      const newTask = {
        id: crypto.randomUUID() ?? Date.now().toString(),
        title: newTaskTitle,
        isDone: false,
      };
      setTasks([...tasks, newTask]); //это функция, которая принимает новое значение и говорит React: «Замени старое значение tasks на вот это новое и перерисуй компонент».
      setNewTaskTitle(""); //обновление поля ввода(очищение) после добавления задачи
      //Нужно выполнить сброс нашейго поискового запроса в фильтрации
      // newTaskInputRef.current.value = "";
      setSearchQuery("");
      newTaskInputRef.current.focus();
    }

    // console.log("newTaskInputRef", newTaskInputRef);
  };
  //реакт запускает каждый(но с ноября 2025 нельзя вызывать внутри стейт хук эффект, говорю как не ламков а я ) useEffect  миниум 1 без разницы изменяются ли значения зависимостей или нет.
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks)); //lacalStorage данные можно хранить только в виде строк
  }, [tasks]);
  useEffect(() => {
    newTaskInputRef.current.focus(); //сначала  реакт отрисует весь компонент и только потом отрабоатет весь код и точно не будет null
  }, []);

  // const renderCount = useRef(null);
  // useEffect(() => {
  //   renderCount.current++;
  //   console.log(`Компонент Todo отрендерился ${renderCount.current} раз(а)`);
  // }); //без второго аргумента  эффект срабатывает после каждого рендера с пустым массивом он сработал только при первом рендере и счетчик был 1 раз рендерен
  const clearSearchQuery = searchQuery.trim().toLowerCase(); //Обрезание от пробелов по бокам запроса в поиск
  const filtredTasks =
    clearSearchQuery.length > 0
      ? tasks.filter(({ title }) =>
          title.toLowerCase().includes(clearSearchQuery),
        )
      : null; //ноль для того чтобы если наша длинна чистого запроса ноль в filtred tasks, все обнулялось

  return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm
        addTask={addTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
        newTaskInputRef={newTaskInputRef}
      />
      <SearchTaskForm
        setSearchQuery={setSearchQuery}
        searchQuery={searchQuery}
      />
      <TodoInfo
        total={tasks.length}
        done={tasks.filter(({ isDone }) => isDone).length}
        onDeleteAllButtonClick={deleteAllTasks}
      />
      <Button
        onClick={() =>
          firstInCompleteTaskRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Show first incomplete task
      </Button>
      <TodoList
        tasks={tasks}
        firstInCompleteTaskRef={firstInCompleteTaskRef}
        firstInCompleteTaskId={firstInCompleteTaskId}
        onDeleteTaskButtonClick={deleteTask}
        onTaskCompleteChange={toggleTaskComplete}
        filtredTasks={filtredTasks}
      />
    </div>
  );
};
export default Todo;
