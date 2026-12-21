import Field from "./Field";
import Button from "./Button";
const AddTaskForm = (props) => {
  const { addTask, newTaskTitle, setNewTaskTitle, newTaskInputRef } = props;

  const onSubmit = (event) => {
    event.preventDefault(); //Будет отменять стандартное браузерное поведение из за чего не будет перезагружаться страница и после уже него будем вызывать функцию для добавления новой задачи
    addTask(); //если просто в тупую написать addTask в onSubmit будет просто резкое обновление и не бует сохраняться наша сообщение в консоль
  };
  return (
    <form className="todo__form" onSubmit={onSubmit}>
      <Field
        className="todo__field"
        label="New task title"
        id="new-task"
        value={newTaskTitle}
        onInput={(event) => {
          setNewTaskTitle(event.target.value);
        }}
        ref={newTaskInputRef}
      />
      <Button type="submit">Add</Button>
    </form>
  );
};
//children - это все что находится между открывающимся и закрывающим тегом компонента
export default AddTaskForm;
