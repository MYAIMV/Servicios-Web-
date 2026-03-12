function Button({type, action, text = "Wihooo"}) {

  return (
    <button className={type === "primary" ?
        "button-primary" : "button-secondary"
      }

    onClick={action ? action : () => alert("Wihooo")}
    >
      {text}
    </button>
  );
}

export default Button;