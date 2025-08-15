package com.ssafy.backend.repository;

import com.ssafy.backend.common.enums.Source;
import com.ssafy.backend.entity.Problem;
import java.time.LocalDateTime;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProblemRepository extends JpaRepository<Problem,Long> {

    // 오늘 만들어진 AI 문제 조회 -> todo; 임시로 creatorId를 -1L로 둠
    Optional<Problem> findBySourceAndCreatorIdAndCreatedAtBetween(Source source, long l, LocalDateTime startOfDay, LocalDateTime endOfDay);
}
