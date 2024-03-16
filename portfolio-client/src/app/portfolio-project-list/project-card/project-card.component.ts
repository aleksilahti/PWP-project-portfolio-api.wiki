import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../interfaces/project';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'project-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, MatTooltipModule, MatIconModule, RouterModule],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.sass'
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  @Input({ required: false }) filters: string[] = [];
  @Output() filterEvent = new EventEmitter<string>();

  constructor(private router: Router) {}

  toggleFilter(filter: string): void {
    this.filterEvent.emit(filter);
  }

  navigateToProjectPage() {
    console.log('Navigating to project page' + this.project.id);
    this.router.navigate(['/projects', this.project.id]);
  }
}
