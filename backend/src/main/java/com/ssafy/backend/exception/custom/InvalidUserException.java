package com.ssafy.backend.exception.custom;

import com.ssafy.backend.exception.annotation.ErrorInfo;
import com.ssafy.backend.exception.core.BaseException;
import org.springframework.http.HttpStatus;

/**
 * 사용자 인증 관련 예외
 *
 * 사용 예시:
 * - 존재하지 않는 사용자 ID로 접근
 * - 권한이 없는 사용자의 리소스 접근
 * - 사용자 정보 검증 실패
 */
@ErrorInfo(
        status = HttpStatus.UNAUTHORIZED,
        errorCode = "INVALID_USER",
        message = "유효하지 않은 사용자입니다."
)
public class InvalidUserException extends BaseException {

    public InvalidUserException(String message) {
        super(message);
    }

    public InvalidUserException(String message, Throwable cause) {
        super(message, cause);
    }

    // 자주 사용되는 케이스들을 위한 정적 팩토리 메서드
    public static InvalidUserException userNotFound() {
        return new InvalidUserException("사용자를 찾을 수 없습니다.");
    }

    public static InvalidUserException accessDenied() {
        return new InvalidUserException("해당 리소스에 접근 권한이 없습니다.");
    }

    public static InvalidUserException userNotFound(int userId) {
        return new InvalidUserException("사용자를 찾을 수 없습니다. ID: " + userId);
    }
}