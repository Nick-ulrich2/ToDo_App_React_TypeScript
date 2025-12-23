import { Trash } from "lucide-react";

// Creation de l'enumeration
type Priority = "Urgente" | "Moyenne" | "Basse";

// Creation d'un type 
type Todo = {
  id : number;
  text : string;
  priority : Priority //Priority ici est une enumeration 
}

type Props = {
    todo : Todo
    onDelete : () => void
    isSelected : boolean
    onToggleSelect: (id: number)=> void
}

const TodoItem = ({todo, isSelected, onToggleSelect, onDelete}: Props) => {
    return(
        <div>
            <li className="p-3">
                <div className="flex justify-between items-center">
                    <div className="items-center flex gap-2">
                        <input 
                            type="checkbox"  
                            className="checkbox checkbox-primary checkbox-sm"
                            checked={isSelected} 
                            onChange={() => onToggleSelect(todo.id)} 
                        />
                        <span className="font-bold text-md">
                            <span>{todo.text}</span>
                            <span 
                                className={`badge badge-sm badge-soft 
                                    ${todo.priority === "Urgente" 
                                    ? "badge-error" 
                                    : todo.priority === "Moyenne"
                                        ? "badge-warning"
                                        : "badge-success"}`}>
                                {todo.priority}
                            </span>
                        </span>
                    </div>
                    <button
                        onClick={onDelete}
                        className="btn btn-error btn-sm btn-soft"
                    >
                        <Trash className="w-4 h-4"/>
                    </button>
                </div>
            </li> 
        </div>
    )
}

export default TodoItem;