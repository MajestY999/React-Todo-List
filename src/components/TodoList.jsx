import TodoItem from "./TodoItem";

const TodoList = (props) => {
  const {
    tasks = [],
    onDeleteTaskButtonClick,
    filtredTasks,
    onTaskCompleteChange, //title, id, isDone
    firstInCompleteTaskRef,
    firstInCompleteTaskId,
  } = props;
  const hasTasks = tasks.length > 0;
  const isEmptyFiltredTasks = filtredTasks?.length === 0; //? проверка на то чтобы наш filtredTasks на нуль так как он в своей логике может быть нуль

  if (!hasTasks) {
    return <div className="todo__empty-message">There are not tasks yet</div>;
  }
  if (hasTasks && isEmptyFiltredTasks) {
    return <div className="todo__empty-message">Tasks not found</div>;
  }
  return (
    <ul className="todo__list">
      {(filtredTasks ?? tasks).map((task) => {
        // так мы проверим на то чтобы наш фильтр не был равен нулю то отрендерим наши  отфильтрованные задачи если нет то просто tasks
        return (
          <TodoItem
            className="todo__item"
            key={task.id}
            {...task}
            ref={
              task.id === firstInCompleteTaskId ? firstInCompleteTaskRef : null
            }
            onDeleteTaskButtonClick={onDeleteTaskButtonClick}
            onTaskCompleteChange={onTaskCompleteChange}
          />
        );
      })}
    </ul>
  );
};
export default TodoList;
