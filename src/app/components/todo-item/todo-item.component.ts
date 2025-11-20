import { Component, input, output } from '@angular/core';
import { Todo } from '../../model/todo.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-item',
  imports: [CommonModule],
  template: `
    <li
      class="flex flex-col sm:flex-row sm:items-start gap-4 rounded-2xl border px-4 sm:px-5 py-4 shadow-inner w-full"
      [ngClass]="
        todo().completed
          ? 'border-emerald-200/80 bg-emerald-50/70 shadow-emerald-100'
          : 'border-slate-200/70 bg-linear-to-br from-white via-slate-50 to-slate-100 shadow-slate-200'
      "
    >
      <div
        class="mt-1 flex h-5 w-5 items-center justify-center rounded-full border-2 text-xs font-semibold"
        [ngClass]="
          todo().completed
            ? 'border-emerald-400 bg-emerald-100 text-emerald-600'
            : 'border-slate-300 text-slate-400'
        "
      >
        @if (todo().completed) { &check; }
      </div>

      <div class="flex flex-1 flex-col gap-1">
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <p
            class="text-base font-semibold font-['Indie_Flower'] transition-colors"
            [ngClass]="
              todo().completed
                ? 'text-slate-500 line-through'
                : 'text-slate-900'
            "
          >
            {{ todo().title }}
          </p>
        </div>

        <span
          class="text-xs font-medium uppercase tracking-wide text-slate-400"
        >
          Created {{ todo().createdAt | date : 'MMM d, y, h:mm a' }}
        </span>
      </div>
      <div
        class="flex flex-wrap gap-2 w-full sm:w-auto sm:flex-col sm:items-end"
      >
        @if (!todo().completed) {
        <button
          (click)="this.updateTodoStatus.emit(todo())"
          class="rounded-full border border-emerald-400 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600 transition hover:bg-emerald-50 cursor-pointer"
        >
          Mark Done
        </button>

        } @if (todo().completed) {
        <button
          (click)="this.updateTodoStatus.emit(todo())"
          class="rounded-full border border-emerald-400 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600 transition hover:bg-emerald-50 cursor-pointer"
        >
          Mark Not Done
        </button>
        }

        <button
          (click)="this.deleteTodo.emit(todo())"
          class="rounded-full border border-red-400 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-600 hover:text-rose-600  hover:bg-red-50 cursor-pointer"
        >
          Delete
        </button>
      </div>
    </li>
  `,
})
export class TodoItemComponent {
  todo = input.required<Todo>();
  deleteTodo = output<Todo>();
  updateTodoStatus = output<Todo>();
}
