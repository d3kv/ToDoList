import { useState } from 'react'
import './App.css'


function TodoList({ elementList = [] , onDeletePress }) {

  if(
    !elementList.length
  ){
    return <h1 className='MensajeVacio'>No hay elementos en la lista</h1>
  }

  return (
    <ul>
      {
        elementList.map((element) => (
          <TodoListElement key={element.id} element={element} onDeletePress={onDeletePress}/>
        ))
      }
    </ul>
  )

}

function TodoListElement({ element, onDeletePress }) {

  function onClickHandler(event) {
    onDeletePress(element.id)
  }


  return (
    <>
      <li>{element.title}</li>
      <button onClick={onClickHandler}>X</button>
    </>
  )
}

function TodoInput({ onSubmit }) {

  let [ text , setText ] = useState("")

  function onKeyDown(event) {

    if (event.key === 'Enter') {
      onSubmit(event.target.value)
    }
  }

  return <input type="text" onKeyDown={onKeyDown} />
}


function App() {

  const [todoElements, setTodoElements] = useState([]);

  function createTodoElement(elementText) {
    console.log("Elemento creado: " + elementText)
    setTodoElements([...todoElements, { id: todoElements.length + 1, title: elementText }])
  }

  function deleteElement(id) {
    
    let filteredList = todoElements.filter((element => {
      return element.id !== id;
    }))

    setTodoElements(filteredList)
  }

  return (
    <div>
      <h1>TODO LIST: </h1>
      <TodoInput onSubmit={createTodoElement} />
      <TodoList elementList={todoElements} onDeletePress={deleteElement} />
    </div>
  )

}

export default App