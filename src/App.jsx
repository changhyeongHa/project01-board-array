import { useState } from "react"
import NavList from "./components/navigation/NavList"
import NavView from "./components/navigation/NavView"
import NavWrite from "./components/navigation/NavWrite"
import NavEdit from "./components/navigation/NavEdit"
import ArticleList from "./components/article/ArticleList"
import ArticleView from "./components/article/ArticleView"
import ArticleWrite from "./components/article/ArticleWrite"
import ArticleEdit from "./components/article/ArticleEdit"


function Header(props) {
  return (
    <header>
      <h2>{props.title}</h2>
    </header>
  )
}

function App() {
  
  const [boardData, setBoardData] = useState([
    {
      no: 1,
      title: "오늘은 리액트 공부하는 날",
      writer: "하창형",
      date: "2025-12-30",
      contents: "리액트 너무 재밌다"
    },
    {
      no: 2,
      title: "오늘은 리액트 복습하는 날",
      writer: "김철수",
      date: "2025-12-31",
      contents: "리액트 너무 어려워"
    },
    {
      no: 3,
      title: "오늘은 리액트 마무리하는 날",
      writer: "이영희",
      date: "2026-01-01",
      contents: "리액트 너무 신기해"
    }
  ])
  const [mode, setMode] = useState("list");
  const [no, setNo] = useState(null);
  let articleComp, navComp, titleVar, selectRow;

  if (mode === "list") {
    titleVar = "게시판-목록";
    navComp = (<NavList onChangeMode={()=>{
      setMode("write");
    }}></NavList>
    )
    articleComp = (<ArticleList boardData = {boardData}
    onChangeMode={(no)=>{
      setNo(no);
      setMode("view");
    }}></ArticleList>
    )
  } else if (mode === "view") {
    titleVar = "게시판-열람";
    navComp = (<NavView onChangeMode={(pmode)=>{
      setMode(pmode);
    }}></NavView>
    )
    for(let i=0; i<boardData.length; i++) {
      if(boardData[i].no === no) {
        selectRow = boardData[i];
        break;
      }
    }
    articleComp = <ArticleView selectRow={selectRow}></ArticleView>
  } else if (mode === "write") {
    titleVar = "게시판-쓰기";
    navComp = (<NavWrite onChangeMode={()=>{
      setMode("list");
    }}></NavWrite>
    )
    articleComp = <ArticleWrite></ArticleWrite>
  } else if (mode === "delete") {
    let newBoardData = [];
    for(let i=0; i<boardData.length; i++) {
      if(boardData[i].no !== no) {
        newBoardData.push(boardData[i]);
      }
    }
    setBoardData(newBoardData);
    setMode("list");
  } else if (mode === "edit") {
    titleVar = "게시판-수정";
    navComp = (<NavEdit onChangeMode={()=>{
      setMode("list");
    }}
    onBack={()=>{
      setMode("view");
    }}></NavEdit>
    )
    for(let i=0; i<boardData.length; i++) {
      if(boardData[i].no === no) {
        selectRow = boardData[i];
        break;
      }
    }
    articleComp = <ArticleEdit selectRow={selectRow}></ArticleEdit>
  }

  return (
    <>
      <Header title={titleVar}/>
      {navComp}
      {articleComp}
    </>
  )
}

export default App