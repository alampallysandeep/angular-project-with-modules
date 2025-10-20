import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { TaskComponent } from "./task/task.component";
import { NewTaskComponent } from "./new-task/new-task.component";
import { TasksComponent } from "./tasks.component";
import { ShareModule } from "../shared/share.module";


@NgModule({
    declarations: [TasksComponent,TaskComponent,NewTaskComponent],
    exports: [TasksComponent],
    imports: [CommonModule,ShareModule,FormsModule],
})
export class TasksModule {}