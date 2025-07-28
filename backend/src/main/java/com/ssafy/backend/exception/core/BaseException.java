package com.ssafy.backend.exception.core;

import com.ssafy.backend.exception.annotation.ErrorInfo;

/**
 * 모든 커스텀 예외의 기본 클래스
 *
 * 이 클래스를 상속받은 예외는 @ErrorInfo 어노테이션의 정보를
 * GlobalExceptionHandler에서 자동으로 처리합니다.
 *
 */
public abstract class BaseException extends RuntimeException {

    /**
     * 기본 생성자
     * @param message 예외 메시지
     */
    public BaseException(String message) {
        super(message);
    }

    /**
     * 원인 예외와 함께 생성
     * @param message 예외 메시지
     * @param cause 원인 예외
     */
    public BaseException(String message, Throwable cause) {
        super(message, cause);
    }

    /**
     * 어노테이션 정보 반환
     * @return @ErrorInfo 어노테이션 정보 (없으면 null)
     */
    public ErrorInfo getErrorInfo() {
        return this.getClass().getAnnotation(ErrorInfo.class);
    }

    /**
     * HTTP 상태 코드 반환
     * @return HTTP 상태 코드
     */
    public int getHttpStatus() {
        ErrorInfo info = getErrorInfo();
        return info != null ? info.status().value() : 500;
    }

    /**
     * 에러 코드 반환
     * @return 비즈니스 에러 코드
     */
    public String getErrorCode() {
        ErrorInfo info = getErrorInfo();
        return info != null ? info.errorCode() : "UNKNOWN_ERROR";
    }

    /**
     * 기본 메시지 반환
     * @return 기본 에러 메시지
     */
    public String getDefaultMessage() {
        ErrorInfo info = getErrorInfo();
        return info != null ? info.message() : "서버 내부 오류가 발생했습니다.";
    }
}