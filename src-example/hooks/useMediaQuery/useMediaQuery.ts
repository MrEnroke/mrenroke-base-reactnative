import { useWindowDimensions } from 'react-native';

type Breakpoint = 'sm' | 'md' | 'lg';

const BREAKPOINTS: Record<Breakpoint, number> = {
  sm: 480,
  md: 768,
  lg: 1024,
};

export default function useMediaQuery(breakpoint: Breakpoint): boolean {
  const { width } = useWindowDimensions();
  return width >= BREAKPOINTS[breakpoint];
}
