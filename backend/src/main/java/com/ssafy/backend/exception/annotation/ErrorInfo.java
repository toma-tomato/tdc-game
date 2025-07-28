package com.ssafy.backend.exception.annotation;

import org.springframework.http.HttpStatus;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * 커스텀 예외의 메타데이터를 정의하는 어노테이션
 */
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface ErrorInfo {

    /**
     * HTTP 상태 코드
     * @return HTTP 상태 코드 (기본값: 500)
     */
    HttpStatus status() default HttpStatus.INTERNAL_SERVER_ERROR;

    /**
     * 비즈니스 에러 코드 (프론트엔드에서 에러 구분용)
     * @return 에러 코드 (기본값: "UNKNOWN_ERROR")
     */
    String errorCode() default "UNKNOWN_ERROR";

    /**
     * 기본 에러 메시지 (사용자에게 보여질 메시지)
     * @return 기본 메시지 (기본값: "서버 내부 오류가 발생했습니다.")
     */
    String message() default "서버 내부 오류가 발생했습니다.";
}