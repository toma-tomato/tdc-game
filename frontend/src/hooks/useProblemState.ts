// 현재 지정된 문제 정보
import { create } from "zustand";
import { combine } from "zustand/middleware";

const useProblemState = create(
  combine({}, (set) => ({

  })),
)

export default useProblemState;