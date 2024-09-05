package com.ppa.portfolioservice.project;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Date;
import java.util.List;

@Service
public class ProjectService {
    public List<Project> getProjects() {

        return List.of(
                new Project(
                        1L,
                        2L,
                        "Placeholder Project",
                        "ARCHIVED",
                        "ShortDesc",
                        "Normal description is here",
                        List.of("url1", "url2"),
                        List.of("id", "id2"),
                        List.of("tag1", "tag2"),
                        Date.from(Instant.now()),
                        Date.from(Instant.now())
                )
        );
    }
}
