import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../interfaces/project';
import { Observable, map, shareReplay, tap } from 'rxjs';
import { PortfolioProjectService } from '../portfolio-project.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.sass'
})
export class ProjectComponent implements OnInit{

constructor(private route: ActivatedRoute, private portfolioService: PortfolioProjectService) { }

project$: Observable<Project | undefined> | undefined;
project: Project | undefined;

ngOnInit(): void {
    console.log('Project component initialized');
    this.project$ = this.route.paramMap.pipe(map(param => {
      return this.portfolioService.projects.find(project => project.id === param.get('id'));
    }));
}

}
