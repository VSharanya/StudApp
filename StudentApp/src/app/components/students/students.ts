import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './students.html',
  styleUrls: ['./students.css']
})
export class StudentsComponent implements OnInit {

  students: WritableSignal<any[]> = signal([]);

  name = '';
  classNo = '';
  section = '';

  editId: number | null = null;
  editName = '';
  editClass = '';
  editSection = '';

  constructor(private service: StudentService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.service.getStudents().subscribe((data: any[]) => {
      this.students.set(data);
    });
  }

  add() {
    const student = {
      name: this.name,
      class: this.classNo,
      section: this.section
    };

    this.service.addStudent(student).subscribe(() => {
      this.loadStudents();
      this.name = this.classNo = this.section = '';
    });
  }

  edit(s: any) {
    this.editId = s.id;
    this.editName = s.name;
    this.editClass = s.class;
    this.editSection = s.section;
  }

  update() {
    if (this.editId === null) return;

    const student = {
      name: this.editName,
      class: this.editClass,
      section: this.editSection
    };

    this.service.updateStudent(this.editId, student).subscribe(() => {
      this.editId = null;
      this.loadStudents();
    });
  }

  cancel() {
    this.editId = null;
  }

  delete(id: number) {
    this.service.deleteStudent(id).subscribe(() => {
      this.loadStudents();
    });
  }
}
