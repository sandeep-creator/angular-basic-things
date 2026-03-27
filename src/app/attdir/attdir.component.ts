import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attdir',
  imports: [CommonModule,FormsModule],
  templateUrl: './attdir.component.html',
  styleUrl: './attdir.component.css'
})
export class AttdirComponent {
  addDivClsss:string='';
  vheckValue:boolean=false;
  fnChangebtn(cls:string) {
    this.addDivClsss = cls;
  }

}
