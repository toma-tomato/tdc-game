package com.ssafy.backend.repository;

import com.ssafy.backend.entity.ProblemInfo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProblemInfoRepository extends JpaRepository<ProblemInfo, Long> {

    Optional<ProblemInfo> findByProblemId(Long problemId);
}
