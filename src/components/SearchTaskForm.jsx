import Field from "./Field";

const SearchTaskForm = (props) => {
  const { setSearchQuery, SearchQuery } = props;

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
        value={SearchQuery}
        onInput={(event) => setSearchQuery(event.target.value)} //перехватывать каждую букву, которую вводит пользователь, и отправлять её в память React, чтобы код всегда знал, что прямо сейчас написано в поле.
      />
    </form>
  );
};

//Так же надо отключить браузерное обновление страницы для того чтобы наша фильтрация правильно работала и поведение было безопасным
//и чтобы фильтрация работала верно на лету

export default SearchTaskForm;
