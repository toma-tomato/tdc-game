package com.ssafy.backend.repository;

import com.ssafy.backend.entity.ProblemLike;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProblemLikeRepository extends JpaRepository<ProblemLike, Long> {

    // 특정 사용자가 특정 문제에 좋아요를 눌렀는지 확인
    Optional<ProblemLike> findByUserIdAndProblemId(Long userId, Long problemId);

    // 특정 사용자가 특정 문제에 좋아요를 눌렀는지 boolean 반환
    boolean existsByUserIdAndProblemId(Long userId, Long problemId);

    // 좋아요 수 카운트
    Long  countByProblemId(Long problemId);

    // 특정 사용자가 좋아요한 문제 ID 리스트 조회
    @Query("SELECT pl.problemId FROM ProblemLike pl WHERE pl.userId = :userId")
    List<Long> findProblemIdsByUserId(@Param("userId") Long userId);
}
