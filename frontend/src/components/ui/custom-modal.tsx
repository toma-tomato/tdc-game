import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "./button";
import { X } from "lucide-react";

interface CustomModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  width?: string | number;
  height?: string | number;
  showCloseButton?: boolean;
  showCancelButton?: boolean;
  onCancel?: () => void;
  cancelText?: string;
}

const CustomModal = ({
  isOpen,
  onClose,
  title,
  children,
  width = 1400,
  height = "90vh",
  showCloseButton = true,
  showCancelButton = false,
  onCancel,
  cancelText = "취소",
}: CustomModalProps) => {
  // ESC 키로 모달 닫기
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden"; // 스크롤 방지
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // width와 height를 CSS 스타일로 변환
  const modalStyle = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  };

  return createPortal(
    <>
      {/* 배경 오버레이 */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

      {/* 모달 컨텐츠 */}
      <div
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-lg shadow-xl overflow-hidden"
        style={modalStyle}
      >
        {/* 헤더 */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold">{title}</h2>
          {showCloseButton && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="flex items-center gap-2"
            >
              <X size={20} />
            </Button>
          )}
        </div>

        {/* 컨텐츠 */}
        <div className="p-6 space-y-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          {children}
        </div>

        {/* 하단 버튼들 */}
        {showCancelButton && (
          <div className="flex justify-end p-6 border-t">
            <Button variant="ghost" onClick={onCancel || onClose}>
              {cancelText}
            </Button>
          </div>
        )}
      </div>
    </>,
    document.body
  );
};

export default CustomModal;
