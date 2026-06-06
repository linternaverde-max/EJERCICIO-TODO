/**
 * EJERCICIO PRÁCTICO: GESTIÓN DE ELEMENTOS EN LA INTERFAZ
 * 
 * Sigue las instrucciones marcado con // TODO para completar la lógica de la aplicación.
 * Esta aplicación te enseñará cómo seleccionar, modificar, añadir y borrar elementos
 * del DOM, así como reaccionar a eventos del usuario.
 */

// 1. ESTADO DE LA APLICACIÓN
// Aquí guardaremos las tareas. Cada tarea tendrá: id (número), text (string), completed (booleano), priority (string)
let todos = [];

// 2. SELECCIÓN DE ELEMENTOS DEL DOM
// TODO: Tarea 1.1 y 1.2: Selecciona los elementos HTML necesarios utilizando document.getElementById o document.querySelector
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const prioritySelect = document.getElementById('priority-select');
const todoList = document.getElementById('todo-list');
const taskCounter = document.getElementById('task-counter');
const emptyState = document.getElementById('empty-state');
const listFooter = document.getElementById('list-footer');
const btnClearCompleted = document.getElementById('btn-clear-completed');
const btnClearAll = document.getElementById('btn-clear-all');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all'; // Puede ser: 'all', 'pending', 'completed'

// 3. INICIALIZAR LA APLICACIÓN
document.addEventListener('DOMContentLoaded', () => {
  cargarDeLocalStorage();
  inicializarEventos();
  render();
});

// 4. CONFIGURAR ESCUCHADORES DE EVENTOS
function inicializarEventos() {
  // TODO: Tarea 4.3: Agrega un escuchador de eventos para el envío (submit) del formulario 'todoForm'
  todoForm.addEventListener('submit', (e) => {
    // 1. Prevenir el comportamiento por defecto del formulario (recarga de página)
    e.preventDefault();
    
    // 2. Llamar a la función para añadir la tarea
    addTodo();
  });

  // TODO: Tarea 4.1: Escucha el clic del botón 'btnClearAll' para borrar todas las tareas
  btnClearAll.addEventListener('click', () => {
    if (confirm('¿Estás seguro de que deseas borrar todas las tareas?')) {
      todos = [];
      guardarEnLocalStorage();
      render();
    }
  });

  // TODO: Tarea 4.1: Escucha el clic del botón 'btnClearCompleted' para borrar tareas completadas
  btnClearCompleted.addEventListener('click', () => {
    todos = todos.filter(todo => !todo.completed);
    guardarEnLocalStorage();
    render();
  });

  // TODO: Tarea 1.3 y 4.1: Escucha el clic en los botones de filtrado (filterBtns)
  // Tip: Utiliza filterBtns.forEach(btn => btn.addEventListener('click', ...))
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // 1. Quitar la clase 'active' de todos los botones de filtro
      filterBtns.forEach(b => b.classList.remove('active'));
      
      // 2. Agregar la clase 'active' al botón cliqueado
      e.target.classList.add('active');
      
      // 3. Cambiar el filtro actual (el valor del atributo data-filter)
      currentFilter = e.target.getAttribute('data-filter');
      
      // 4. Volver a renderizar la lista
      render();
    });
  });

  // TODO: Tarea 6.1 (Avanzado): Delegación de Eventos en la lista 'todoList'
  // En lugar de añadir eventos a cada elemento individual, escuchamos clics en el contenedor padre
  todoList.addEventListener('click', (e) => {
    // A. Si se hace clic en la papelera o el botón de borrar
    const deleteBtn = e.target.closest('.btn-delete');
    if (deleteBtn) {
      const id = parseInt(deleteBtn.getAttribute('data-id'));
      deleteTodo(id);
    }

    // B. Si se hace clic en el checkbox
    const checkbox = e.target.closest('.todo-checkbox');
    if (checkbox) {
      const id = parseInt(checkbox.getAttribute('data-id'));
      toggleTodo(id);
    }
  });
}

// 5. AÑADIR UNA NUEVA TAREA
function addTodo() {
  const text = todoInput.value.trim();
  if (text === '') return;

  // TODO: Tarea 5.1: Crea un objeto para la nueva tarea
  const newTodo = {
    id: Date.now(), // ID único basado en el tiempo
    text: text,
    completed: false,
    priority: prioritySelect.value
  };

  // TODO: Agrega la nueva tarea al inicio de la lista de tareas 'todos'
  todos.unshift(newTodo);

  // TODO: Guarda el estado actualizado en LocalStorage
  guardarEnLocalStorage();

  // TODO: Limpia el input del texto y restablécelo
  todoInput.value = '';
  todoInput.focus();

  // TODO: Vuelve a dibujar (renderizar) la interfaz
  render();
}

// 6. CAMBIAR EL ESTADO DE UNA TAREA (COMPLETADA / PENDIENTE)
function toggleTodo(id) {
  // TODO: Modifica el elemento en la lista 'todos' cuyo id coincida, invirtiendo su propiedad 'completed'
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });

  // Guarda en LocalStorage y renderiza de nuevo
  guardarEnLocalStorage();
  render();
}

// 7. ELIMINAR UNA TAREA
function deleteTodo(id) {
  // TODO: Tarea 5.3: Filtra la lista 'todos' para remover la tarea que tenga el ID indicado
  todos = todos.filter(todo => todo.id !== id);

  // Guarda en LocalStorage y renderiza de nuevo
  guardarEnLocalStorage();
  render();
}

// 8. RENDERIZAR LA INTERFAZ (Dibujar los elementos en pantalla)
function render() {
  // 1. Limpiar el contenido actual de la lista
  todoList.innerHTML = '';

  // 2. Filtrar tareas según el filtro seleccionado
  let filteredTodos = todos;
  if (currentFilter === 'pending') {
    filteredTodos = todos.filter(todo => !todo.completed);
  } else if (currentFilter === 'completed') {
    filteredTodos = todos.filter(todo => todo.completed);
  }

  // 3. Tarea 5.2: Inyectar elementos dinámicos
  if (filteredTodos.length === 0) {
    // Si no hay tareas, muestra la pantalla de lista vacía
    emptyState.classList.remove('hidden');
    listFooter.classList.add('hidden');
  } else {
    // Ocultar pantalla vacía y mostrar barra de acciones
    emptyState.classList.add('hidden');
    listFooter.classList.remove('hidden');

    // TODO: Tarea 5.2: Recorrer 'filteredTodos' y crear el código HTML para cada tarea
    filteredTodos.forEach(todo => {
      // A. Crear el nodo de elemento de lista 'li'
      const li = document.createElement('li');
      
      // B. Asignar clases de CSS (si está completada, añade la clase 'completed')
      li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

      // C. Construir el HTML interno (Checkbox, Texto, Etiqueta de prioridad y Botón Eliminar)
      li.innerHTML = `
        <div class="todo-content">
          <label class="checkbox-container">
            <input type="checkbox" class="todo-checkbox" data-id="${todo.id}" ${todo.completed ? 'checked' : ''}>
            <span class="checkmark"></span>
          </label>
          <span class="todo-text">${escapeHTML(todo.text)}</span>
          <span class="priority-tag priority-${todo.priority}" title="Prioridad ${todo.priority}"></span>
        </div>
        <button class="btn-delete" data-id="${todo.id}" aria-label="Eliminar tarea">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      `;

      // D. Añadir el elemento creado a la lista contenedora en el DOM (todoList)
      todoList.appendChild(li);
    });
  }

  // 4. Actualizar el contador de tareas en la cabecera
  const pendingCount = todos.filter(todo => !todo.completed).length;
  taskCounter.textContent = `${pendingCount} pendiente${pendingCount !== 1 ? 's' : ''}`;
}

// 9. PERSISTENCIA EN EL NAVEGADOR
function guardarEnLocalStorage() {
  // TODO: Tarea 6.3: Guarda la lista 'todos' convertida a texto JSON en LocalStorage
  localStorage.setItem('ejercicio_todos', JSON.stringify(todos));
}

function cargarDeLocalStorage() {
  // TODO: Tarea 6.3: Recupera la lista desde LocalStorage e inicializa la variable 'todos'
  const savedTodos = localStorage.getItem('ejercicio_todos');
  if (savedTodos) {
    try {
      todos = JSON.parse(savedTodos);
    } catch (e) {
      todos = [];
    }
  }
}

// Utilidad para limpiar el texto ingresado y evitar inyección de código (Seguridad)
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
