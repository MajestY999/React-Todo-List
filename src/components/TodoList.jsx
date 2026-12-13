import TodoItem from "./TodoItem";

const TodoList = (props) => {
  const {
    tasks = [],
    onDeleteTaskButtonClick,
    onTaskCompleteChange, //title, id, isDone
  } = props;
  const hasTasks = true;

  if (!hasTasks) {
    return <div className="todo__empty-message"></div>;
  }
  return (
    <ul className="todo__list">
      {tasks.map((task) => {
        return (
          <TodoItem
            className="todo__item"
            key={task.id}
            {...task}
            onDeleteTaskButtonClick={onDeleteTaskButtonClick}
            // id={task.id}
            // title={task.title}
            // isDone={task.isDone}
            onTaskCompleteChange={onTaskCompleteChange}
          />
        );
      })}
    </ul>
  );
};
export default TodoList;
