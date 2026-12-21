const Button = (props) => {
  const { className = "", type = "button", children, onClick } = props;
  return (
    <button className={`button ${className}`} type={type} onClick={onClick}>
      {children}
    </button>
  );
};
//children - это все что находится между открывающимся и закрывающим тегом компонента

export default Button;
