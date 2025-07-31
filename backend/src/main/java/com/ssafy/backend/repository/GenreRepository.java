package com.ssafy.backend.repository;

import com.ssafy.backend.entity.Genre;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface GenreRepository extends JpaRepository<Genre, Long> {
    Optional<Genre> findByName(String name);

    @Query("SELECT g.name " +
            "FROM ProblemGenre pg " +
            "JOIN Genre g ON pg.genreId = g.id " +
            "WHERE pg.problemId = :problemId")
    List<String> findGenresByProblemId(@Param("problemId") Long problemId);
}
