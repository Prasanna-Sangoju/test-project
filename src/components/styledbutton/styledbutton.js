import './styledbutton.css';
function styledbutton(props) {
    const {text,onClick} = props;

    return <button className="styledbutton" onClick={onClick}>{text}</button>;
}

export default styledbutton;