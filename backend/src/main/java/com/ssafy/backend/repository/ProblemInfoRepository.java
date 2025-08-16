package com.ssafy.backend.repository;

import com.ssafy.backend.entity.ProblemInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProblemInfoRepository extends JpaRepository<ProblemInfo, Long> {
    
    @Modifying(clearAutomatically = true)
    @Query("UPDATE ProblemInfo p SET p.likes = p.likes + 1 WHERE p.id = :problemId")
    void incrementLikes(@Param("problemId") Long problemId);
}
