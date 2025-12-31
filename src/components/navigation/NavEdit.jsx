function NavEdit(props) {
  return (
    <nav>
      <a href="/"onClick={(e)=>{
        e.preventDefault();
        props.onBack()
      }}>뒤로</a> &nbsp;&nbsp;

      <a href="/" onClick={(e)=>{
        e.preventDefault();
        props.onChangeMode();
      }}>목록</a>
    </nav>
  )
}