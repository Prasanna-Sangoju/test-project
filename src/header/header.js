import "./header.css";
function header() {
    const appStyle= { backgroundColor: "purple", textAlign: "center" };
    return <h1 style={appStyle} className="header">Learning React-JS is very Simple</h1>;
}

export default header;