import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

// Creation de l'enumeration
type Priority = "Urgente" | "Moyenne" | "Basse";

// Creation d'un type 
type Todo = {
  id : number;
  text : string;
  priority : Priority //Priority ici est une enumeration 
}

function App() {

  const [input, setInput] = useState("");
  const [priority, setPriority] = useState<Priority>("Moyenne")

  const savedTodos = localStorage.getItem("todos") // Recuperer l'element todos
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [] // S'il y a quelque chose de stocke, on le recupere, on le transforme en format json sinon on retourne un tableau vide 
  const [todos, setTodos] = useState<Todo[]>(initialTodos) // un tableau de todos vide
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  // useEffect permet de mettre a jour automatiquement l'etat
  // Il execute un bout de code avant que le composant ne s'affiche
  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos)) // Rend les valeurs permanentes dans le locallStorage
  }, [todos])

  function addTodo(){
  
    // trim permet de savoir si l'input contient quelque chose different des espaces ou du vide
    if(input.trim() == ""){
      return;
    }

    const newTodo : Todo={
      id : Date.now(),
      text : input.trim(),
      priority : priority
    }

    const newTodos = [newTodo, ...todos] // on cree un nouveau todo, on y insere le nouveau todo et on y ajoute les elements qui etaient deja dans todos 
    setTodos(newTodos) // on modifie donc l'etat en affichant / generant la nouvelle liste de taches
    
    // Reinitialiser les inputs a leurs valeurs initiales
    setInput("");
    setPriority("Moyenne");
  }

  let filteredTodos : Todo[] = []

  if(filter == "Tous"){
    filteredTodos = todos
  } else {
    filteredTodos = todos.filter((todo) => todo.priority == filter)
  }

  const urgentCount = todos.filter((t) => t.priority === "Urgente").length
  const mediumCount = todos.filter((t) => t.priority === "Moyenne").length
  const lowCount = todos.filter((t) => t.priority === "Basse").length
  const totalCount = todos.length

  function deleteTodo(id: number){
    const newTodos = todos.filter((todo) => todo.id !== id)
    setTodos(newTodos)
  }

  // Nous creons un tableau qui contient des valeurs uniques
  // Cette collection a pour interet l'utilisation de fonctions predefinies
  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set())

  function toggleSelectTodo(id: number){
    const newSelected = new Set(selectedTodos)
    if(newSelected.has(id)){
      newSelected.delete(id)
    }
    else{
      newSelected.add(id)
    }
    setSelectedTodos(newSelected)
  }

  function finishSelected(){
    const newTodos = todos.filter((todo) => {
      if(selectedTodos.has(todo.id)){
        return false;
      } else{
        return true
      }
    })

    setTodos(newTodos)
    setSelectedTodos(new Set())
  }

  return (
    <div className="flex justify-center">

      {/* Cette div contiendra la todo et la liste des taches */}
        {/* flex-col : flex-direction column
          gap-4 : espace de 4 entre les elements 
          rounded-2xl: arrondir les bords
        */}
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">

          {/* Creation du formulaire */}
          <div className="flex gap-4">
            <input 
              type="text"
              className="input w-full" /* input, select viennent de daisyUI */
              placeholder="Ajoutez une tache"
              value={input} 
              onChange={(e)=>setInput(e.target.value)}
            />
            <select
              className="select w-full"
              value={priority}
              onChange={(e)=>setPriority(e.target.value as Priority)} // cette ligne permet de preciser que l'element que le onChange recevra sera de type Priority
            >
              <option value="Urgente">Urgente</option>
              <option value="Moyenne">Moyenne</option>
              <option value="Basse">Basse</option>
            </select>
            <button 
              className="btn btn-primary"
              onClick={addTodo} // permet d'interagir avec l'utilisateur
            >Ajouter</button>
          </div>

          {/* space-y-2 : permet d'avoir des espaces entre les elements qui seront a l'interieur
              flex-1 : prendre le reste de l'espace qui sera a l'interieur
              h-fit: permet de definir la hauteur d'un element pour qu'elle s'adapte automatiquement au contenu  
          */}
          <div className="space-y-2 flex-1 h-fit">
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-4">
                <button
                  className={`btn btn-soft ${filter === "Tous" ? "btn-primary" : ""}`}
                  onClick={()=> setFilter("Tous")}
                >
                  Tous ({totalCount})
                </button>
                <button
                  className={`btn btn-soft ${filter === "Urgente" ? "btn-primary" : ""}`}
                  onClick={()=> setFilter("Urgente")}
                >
                  Urgente ({urgentCount})
                </button>
                <button
                  className={`btn btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
                  onClick={()=> setFilter("Moyenne")}
                >
                  Moyenne ({mediumCount})
                </button>
                <button
                  className={`btn btn-soft ${filter === "Basse" ? "btn-primary" : ""}`}
                  onClick={()=> setFilter("Basse")}
                >
                  Basse ({lowCount})
                </button>
              </div>
              <button
                  onClick={finishSelected}
                  className="btn btn-primary"
                  disabled={selectedTodos.size == 0}
                >
                  Finir la selection ({selectedTodos.size})
              </button>
            </div>
            {filteredTodos.length > 0 ? (
              <ul className="divide-y divide-primary/20">
                { // map permet d'iterer sur chaque element du tableau
                  filteredTodos.map((todo) => (
                    // Dans un map il est important de preciser un key
                    <li key={todo.id}>
                      <TodoItem 
                        todo={todo}
                        onToggleSelect={toggleSelectTodo}
                        onDelete={() => deleteTodo(todo.id)}
                        isSelected={selectedTodos.has(todo.id)} // has permet de tester si cela se trouve dans la collection que l'on a cree
                      />
                    </li>
                  ))}
              </ul>
            ):
            (
              <div className="flex flex-col justify-center items-center p-5">
                <div>
                  <Construction className="w-40 h-40 text-primary" strokeWidth={1} />
                </div>
                <p className="text-sm">Aucune tache pour ce filtre</p>
              </div>
            )}
          </div>
      </div>
    </div>
  )
}

export default App
