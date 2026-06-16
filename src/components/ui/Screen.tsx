import type { ReactNode } from 'react';
import { ScrollView, View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = ViewProps & {
  children: ReactNode;
  scroll?: boolean;
};

export function Screen({ children, scroll = true, className, ...rest }: ScreenProps) {
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      {scroll ? (
        <ScrollView
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className={className} {...rest}>
            {children}
          </View>
        </ScrollView>
      ) : (
        <View className={`flex-1 ${className ?? ''}`} {...rest}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}
