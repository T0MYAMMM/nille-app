import { Ionicons } from '@expo/vector-icons';
import {
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

import { colors } from '@/theme';
import { cn } from '@/utils/cn';

type SearchInputProps = TextInputProps & {
  className?: string;
};

export function SearchInput({ className, ...rest }: SearchInputProps) {
  return (
    <View
      className={cn(
        'h-12 flex-row items-center gap-2 rounded-full bg-surface-muted px-4',
        className,
      )}
    >
      <Ionicons name="search-outline" size={18} color={colors.surface.inkMuted} />
      <TextInput
        accessibilityLabel="Search"
        placeholderTextColor={colors.surface.inkMuted}
        className="flex-1 text-surface-ink"
        style={{ fontFamily: 'Inter_400Regular', fontSize: 15 }}
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode="while-editing"
        returnKeyType="search"
        {...rest}
      />
    </View>
  );
}
