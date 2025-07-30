import { useFilter } from '@/hooks/useFilter';
import type { FilterState } from '@/types/filter';

const questionFilterFunction = (question: Question, filters: FilterState): boolean => {
  // 난이도 필터
  if (filters.difficulties.length > 0 && !filters.difficulties.includes(question.difficulty)) {
    return false;
  }

  // 장르 필터
  if (filters.genres.length > 0) {
    const hasMatchingGenre = question.genres.some(genre => filters.genres.includes(genre));
    if (!hasMatchingGenre) return false;
  }

  // 검색어 필터
  if (filters.searchQuery.trim() !== '') {
    const query = filters.searchQuery.toLowerCase();
    const searchableText = [
      question.title,
      question.content,
      ...question.genres
    ].join(' ').toLowerCase();
    
    if (!searchableText.includes(query)) return false;
  }

  return true;
};