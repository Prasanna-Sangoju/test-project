function section(props) {
    console.log('section props',props)
    const {title, children} = props;
    return (
        <>
        <section>
        <h2 className="margin-vertical-10">{title}</h2>
        {children}
        </section>
        </>
      );
}

export default section;