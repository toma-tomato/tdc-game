package com.ssafy.backend.repository;

import com.ssafy.backend.common.enums.Source;
import com.ssafy.backend.entity.Problem;
import java.time.LocalDateTime;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProblemRepository extends JpaRepository<Problem,Long> {

    // 오늘 만들어진 AI 문제가 있는지 확인
    boolean existsBySourceAndCreatedAtBetween(Source source, LocalDateTime startOfDay, LocalDateTime endOfDay);
}
