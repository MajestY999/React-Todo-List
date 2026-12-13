import Field from "./Field";

const SearchTaskForm = (props) => {
  const { onSearchInput } = props;

  return (
    <form
      className="todo__form"
      onSubmit={(event) => event.preventDefault()} //отключает авто обновление страницы во время нажатия формы
    >
      <Field
        className="todo__field"
        label="Search task"
        id="search-task"
        type="search"
        onInput={(event) => onSearchInput(event.target.value)}
      />
    </form>
  );
};

//Так же надо отключить браузерное обновление страницы для того чтобы наша фильтрация правильно работала и поведение было безопасным
//и чтобы фильтрация работала верно на лету

export default SearchTaskForm;
