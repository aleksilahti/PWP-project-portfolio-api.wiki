import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioProjectService } from '../portfolio-project.service';
import { ProjectCardComponent } from './project-card/project-card.component';
import { Project } from '../interfaces/project';
import { MatChipsModule } from '@angular/material/chips';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-portfolio-project-list',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, MatChipsModule, FooterComponent],
  templateUrl: './portfolio-project-list.component.html',
  styleUrl: './portfolio-project-list.component.sass'
})



export class PortfolioProjectListComponent {
  constructor(readonly projectService: PortfolioProjectService,){}

  public projects: Project[] = [];
  public availableFilters: string[] = ['Finished', 'On hold', 'Active', 'Inactive' ];
  public selectedFilters: string[] = [];
  private projectCache: Project[] = [];

  ngOnInit(): void {
    this.projects = this.projectService.getProjects();
    this.projectCache = this.projects;
    this.availableFilters = this.availableFilters.concat(this.parseFilters(this.projectCache));
  };
  
  private parseFilters(projects:Project[]): string[] {
    let availableFilters: string[] = [];
    projects.forEach(project => {
      project.tags?.forEach(tag => {
        if(!(availableFilters.some(f => f === tag))) {
          availableFilters.push(tag)
          console.log(availableFilters);
        }
      });
    });
    return availableFilters;
  }

  public filterIsSelected(filter:string): boolean{
    if(this.selectedFilters.some(f => f === filter)){
      return true;
    }
    return false;
  }

  public toggleFilter(filter:string): void {
    if(this.filterIsSelected(filter)){
      this.removeFilter(filter);
    } else {
      this.addFilter(filter);
    }
    this.filterProjects();
  }

  public addFilter(filter:string): void{
    this.filterIsSelected(filter) === false ? this.selectedFilters.push(filter) : console.log("Filter already exists");
  };

  private removeFilter(filter:string) {
    console.log("Removing filter: " + filter)
    let index = this.selectedFilters.indexOf(filter);
    this.selectedFilters.splice(index, 1);
  }

  private filterProjects() {
    console.log("Filtering projects")
    console.log(this.selectedFilters);
    console.log(this.selectedFilters.length === 0)
    let projects: Project[] = [];
    if(this.selectedFilters.length === 0){
      this.projects = this.projectCache
      return;
    }
    for(let filter of this.selectedFilters){
      this.projectCache.forEach((project) => {
        if(!projects.includes(project)){
          if(project.tags?.some(f => f === filter) || project.status === filter){
            projects.push(project)
          };
        }
      });
    }
    this.projects = projects;
  }

  



}
