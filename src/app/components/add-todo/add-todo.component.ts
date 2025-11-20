import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, PlusIcon } from 'lucide-angular';

@Component({
  selector: 'app-add-todo',
  imports: [FormsModule, LucideAngularModule],
  template: `
    <div
      class="flex flex-col gap-3 sm:flex-row sm:items-center rounded-2xl border border-slate-200/70 bg-white/80 p-3 shadow-lg shadow-slate-200 backdrop-blur"
    >
      <input
        [(ngModel)]="todoValue"
        type="text"
        placeholder="What needs to get done?"
        class="w-full rounded-xl border border-transparent bg-slate-100/60 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-200"
      />

      <button
        (click)="createTodo()"
        type="button"
        class="inline-flex w-full justify-center sm:w-auto sm:justify-start items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 cursor-pointer"
      >
        <lucide-angular [img]="PlusIcon" class="text-lg"></lucide-angular>
        Add
      </button>
    </div>
  `,
})
export class AddTodoComponent {
  todoValue = signal('');
  addTodo = output<string>();

  readonly PlusIcon = PlusIcon;

  createTodo() {
    this.addTodo.emit(this.todoValue());

    this.todoValue.set('');
  }
}
