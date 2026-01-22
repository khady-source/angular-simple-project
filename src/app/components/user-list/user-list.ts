import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  loading = true;
  error = '';

  constructor(private userService: UserService) {}
  ngOnInit(): void {
    this.fetchUsers();
  }

  
  fetchUsers() {
    
    this.userService.getUsers().subscribe({
      next: data => {
        console.log('Données reçues :', data);
        this.users = data;
        this.loading = false;
      },
      error: err => {
        console.error('Erreur HTTP', err);
        this.error = 'Erreur lors du chargement';
        this.loading = false;
      }
    });
  }
}
