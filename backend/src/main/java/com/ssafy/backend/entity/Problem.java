package com.ssafy.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "problems")
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class Problem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "problem_id")
    private Long id;

    @Column(name = "creator_id", nullable = false)
    private Long creatorId;

    @Column(nullable = false, length = 50)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String answer;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;


    /**
     * 새로운 Problem 인스턴스를 생성합니다.
     *
     * @param creatorId 문제를 생성한 사용자의 ID.
     * @param title 문제의 제목.
     * @param content 문제의 내용.
     * @param answer 문제에 대한 정답.
     * @param createdAt 문제 생성 일시.
     */

    @Builder
    public Problem(Long creatorId, String title, String content, String answer, LocalDateTime createdAt) {
        this.creatorId = creatorId;
        this.title = title;
        this.content = content;
        this.answer = answer;
        this.createdAt = createdAt;
    }
}

