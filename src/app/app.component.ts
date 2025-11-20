import { Component, inject, signal } from '@angular/core';
import { AddTodoComponent } from './components/add-todo/add-todo.component';
import { TodoItemComponent } from './components/todo-item/todo-item.component';
import { Todo } from './model/todo.type';
import { TodoStorageService } from './services/todo-storage.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-root',
  imports: [AddTodoComponent, TodoItemComponent, LucideAngularModule],
  template: `
    <main
      class="w-full min-h-screen px-4 py-8 sm:px-10 lg:px-14 flex justify-center bg-slate-100"
    >
      <section
        class="bg-white/95 p-4 sm:p-5 w-full max-w-2xl h-fit rounded-3xl flex flex-col gap-5 shadow-2xl shadow-slate-200"
      >
        <h1
          class="text-blue-800 text-3xl sm:text-4xl font-bold text-center font-['Story_Script']"
        >
          TodoList App
        </h1>

        <app-add-todo (addTodo)="createNewTodo($event)" />

        @if (todoItems().length === 0) {
        <div
          class="rounded-3xl border border-dashed border-slate-200/80 bg-slate-50/70 px-6 py-10 text-center text-slate-500 flex flex-col items-center gap-3 shadow-inner shadow-white w-full max-w-md mx-auto"
        >
          <div
            class="text-sm font-semibold uppercase tracking-wide text-slate-400"
          >
            Empty List
          </div>
          <p class="text-lg sm:text-xl font-semibold text-slate-600">
            Nothing to do yet
          </p>
          <p class="text-sm text-slate-400 max-w-xs">
            Add your first task above to start keeping track of everything in
            one place.
          </p>
        </div>
        }

        <ul class="flex flex-col gap-4 sm:gap-5 w-full">
          @for (todo of todoItems(); track todo.id) {
          <app-todo-item
            [todo]="todo"
            (deleteTodo)="deleteTodo($event)"
            (updateTodoStatus)="updateTodoStatus($event)"
            (updateTodoTitle)="updateTodoTitle($event)"
          />
          }
        </ul>
      </section>
    </main>
  `,
})
export class AppComponent {
  todoStorageService = inject(TodoStorageService);
  todoValue = signal('');
  todoItems = signal<Array<Todo>>([]);

  ngOnInit() {
    this.todoItems.set(this.todoStorageService.getTodos());
  }

  createNewTodo(todo: string) {
    if (!todo.length) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: todo,
      createdAt: new Date().toISOString(),
      completed: false,
    };

    this.todoItems.set(
      [newTodo, ...this.todoItems()].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    );

    this.todoStorageService.saveTodos(this.todoItems());
  }

  deleteTodo(selectedTodo: Todo) {
    this.todoItems.update((items) => {
      return items.filter((todo) => todo.id !== selectedTodo.id);
    });

    this.todoStorageService.saveTodos(this.todoItems());
  }

  updateTodoStatus(selectedTodo: Todo) {
    this.todoItems.update((items) => {
      return items.map((todo) => {
        if (todo.id === selectedTodo.id) {
          return { ...todo, completed: !todo.completed };
        }

        return todo;
      });
    });

    this.todoStorageService.saveTodos(this.todoItems());
  }

  updateTodoTitle(selectedTodo: Todo) {
    this.todoItems.update((items) => {
      return items.map((todo) => {
        if (todo.id === selectedTodo.id) {
          return { ...todo, title: selectedTodo.title };
        }

        return todo;
      });
    });

    this.todoStorageService.saveTodos(this.todoItems());
  }
}
