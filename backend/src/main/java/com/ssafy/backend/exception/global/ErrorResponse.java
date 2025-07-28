package com.ssafy.backend.exception.global;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * 에러 발생 시 전용 응답 클래스
 * ResponseWrapper와 별도로 에러에 특화된 구조 제공
 *
 */
@Getter
@AllArgsConstructor
public class ErrorResponse {
    /** HTTP 상태 코드 (400, 401, 404, 500 등) */
    private int statusCode;

    /** 에러 타입 구분용 코드 ( UNAUTHORIZED, NOT_FOUND 등) */
    private String errorCode;

    /** 사용자에게 보여줄 친화적인 에러 메시지 */
    private String message;
}
