function NavView(props) {
  return (
    <nav>
      <a href="/"
      onClick={(e)=>{
        e.preventDefault();
        props.onChangeMode("list");
      }}>목록</a>&nbsp;&nbsp;

      <a href="/" onClick={(e)=>{
        e.preventDefault();
        props.onChangeMode("edit");
      }}>수정</a>&nbsp;&nbsp;

      <a href="/" onClick={(e)=>{
        e.preventDefault();
        if(window.confirm("정말 삭제하시겠습니까?")) {
          props.onChangeMode("delete");
        }
      }}>삭제</a>
    </nav>
  )
}
export default NavView;