function ButtonEvent() {

    const handleClick = (e) => e.target.textContent = "OUCH! 🤕";

    return (<button className="button" onClick={(e) => handleClick(e)}>Click me 😀</button>);
}
export default ButtonEvent