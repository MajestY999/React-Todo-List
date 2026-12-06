const Button = (props) => {
  const { className = "", type = "button", children } = props;
  return (
    <button className={`button ${className}`} type={type}>
      {children}
    </button>
  );
};
//children - это все что находится между открывающимся и закрывающим тегом компонента

export default Button;
