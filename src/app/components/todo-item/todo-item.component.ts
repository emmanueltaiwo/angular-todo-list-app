import { Component, input, output, signal } from '@angular/core';
import { Todo } from '../../model/todo.type';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Check, SquarePen } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-todo-item',
  imports: [CommonModule, LucideAngularModule, FormsModule],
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
        @if (todo().completed) {
        <lucide-angular [img]="Check" [size]="15"></lucide-angular>
        }
      </div>

      <div class="flex flex-1 flex-col gap-1">
        @if (selectedTodoToEditId().length){
        <div class="flex items-center gap-3 flex-wrap w-full">
          <input
            [(ngModel)]="newTodoTitle"
            type="text"
            placeholder="Update todo title"
            class="flex-1 min-w-[180px] rounded-xl border border-indigo-200/70 bg-white px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
          />

          <button
            (click)="saveUpdatedTodoTitle()"
            type="button"
            class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-indigo-400/40 transition hover:-translate-y-0.5 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 cursor-pointer"
          >
            <lucide-angular [img]="Check" [size]="15"></lucide-angular>
          </button>
        </div>
        } @if (!selectedTodoToEditId().length){
        <div class="flex items-center gap-3 flex-wrap">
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

          <button
            (click)="selectTodoToEdit(todo())"
            type="button"
            class="cursor-pointer"
          >
            <lucide-angular [img]="SquarePen" [size]="15"></lucide-angular>
          </button>
        </div>
        }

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
  updateTodoTitle = output<Todo>();

  newTodoTitle = signal('');
  selectedTodoToEditId = signal('');

  selectTodoToEdit(todo: Todo) {
    this.selectedTodoToEditId.set(todo.id);
    this.newTodoTitle.set(todo.title);
  }

  saveUpdatedTodoTitle() {
    const trimmedTitle = this.newTodoTitle().trim();

    if (!trimmedTitle.length) {
      return;
    }

    this.updateTodoTitle.emit({
      ...this.todo(),
      title: trimmedTitle,
    });

    this.selectedTodoToEditId.set('');
    this.newTodoTitle.set('');
  }

  readonly Check = Check;
  readonly SquarePen = SquarePen;
}
