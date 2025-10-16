import { Component, OnInit } from '@angular/core';
import { AdminService, Admin } from './admin.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Admin Management';
  admins: Admin[] = [];
  adminForm: Admin = this.emptyAdmin();
  isEditing = false;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.getAllAdmins();
  }

  getAllAdmins(): void {
    this.adminService.getAllAdmins().subscribe((data) => (this.admins = data));
  }

  emptyAdmin(): Admin {
    return {
      adminName: '',
      email: '',
      phoneNumber: '',
      username: '',
      password: '',
      role: '',
      department: '',
      address: '',
      city: '',
      country: ''
    };
  }

  editAdmin(admin: Admin): void {
    this.isEditing = true;
    this.adminForm = { ...admin };
  }

  deleteAdmin(id?: number): void {
    if (id && confirm('Are you sure to delete this admin?')) {
      this.adminService.deleteAdmin(id).subscribe(() => this.getAllAdmins());
    }
  }

  submitForm(): void {
    if (this.isEditing && this.adminForm.id) {
      this.adminService.updateAdmin(this.adminForm.id, this.adminForm).subscribe(() => {
        this.resetForm();
        this.getAllAdmins();
      });
    } else {
      this.adminService.addAdmin(this.adminForm).subscribe(() => {
        this.resetForm();
        this.getAllAdmins();
      });
    }
  }

  resetForm(): void {
    this.adminForm = this.emptyAdmin();
    this.isEditing = false;
  }
}
