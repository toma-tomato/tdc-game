import { v4 as uuidv4 } from "uuid";

/**
 * 게스트 ID 생성
 */
export const generateGuestId = (): string => {
  return `guest_${uuidv4()}`;
};

/**
 * 로컬스토리지에서 기존 게스트 ID 가져오기 또는 새로 생성
 */
export const getOrCreateGuestId = (): string => {
  const existingGuestId = localStorage.getItem("guestId");

  if (existingGuestId) {
    return existingGuestId;
  }

  const newGuestId = generateGuestId();
  localStorage.setItem("guestId", newGuestId);
  return newGuestId;
};

/**
 * 게스트 데이터 정리
 */
export const clearGuestData = (): void => {
  localStorage.removeItem("guestId");
  localStorage.removeItem("guestNickname");
};
