// 필터와 관련된 타입 정의입니다.
// 난이도, 장르(태그)

export interface FilterState {
  difficulties: ('easy' | 'normal' | 'hard')[];
  genres: string[];
  questionTypes: ('existing' | 'custom')[];
  searchQuery: string;
}

export interface FilterOptions {
  difficulties: Array<{
    value: 'easy' | 'normal' | 'hard';
    label: string;
    icon: string;
  }>;
  genres: Array<{
    value: string;
    label: string;
  }>;
  questionTypes: Array<{
    value: 'existing' | 'custom';
    label: string;
  }>;
}