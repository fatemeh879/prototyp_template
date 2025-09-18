import type { Ref } from 'vue';
import { createContext } from 'reka-ui';

export { default as Command } from '@/ui/command/Command.vue';
export { default as CommandDialog } from '@/ui/command/CommandDialog.vue';
export { default as CommandEmpty } from '@/ui/command/CommandEmpty.vue';
export { default as CommandGroup } from '@/ui/command/CommandGroup.vue';
export { default as CommandInput } from '@/ui/command/CommandInput.vue';
export { default as CommandItem } from '@/ui/command/CommandItem.vue';
export { default as CommandList } from '@/ui/command/CommandList.vue';
export { default as CommandSeparator } from '@/ui/command/CommandSeparator.vue';
export { default as CommandShortcut } from '@/ui/command/CommandShortcut.vue';

export const [useCommand, provideCommandContext] = createContext<{
  allItems: Ref<Map<string, string>>;
  allGroups: Ref<Map<string, Set<string>>>;
  filterState: {
    search: string;
    filtered: { count: number; items: Map<string, number>; groups: Set<string> };
  };
}>('Command');

export const [useCommandGroup, provideCommandGroupContext] = createContext<{
  id?: string;
}>('CommandGroup');
