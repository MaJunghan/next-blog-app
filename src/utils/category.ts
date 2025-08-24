export function mapCategoryLabel(code?: string) {
  switch (code) {
    case 'TREND':
      return '트렌드';
    case 'TIP':
      return '운영 팁';
    case 'GUIDE':
      return '올라가이드';
    case 'NEWS':
      return '올라소식';
    case 'EXPERIENCE':
      return '고객사례';
    default:
      return '전체';
  }
}
